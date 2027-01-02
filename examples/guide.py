from threading import Lock
from time import monotonic
import json
import re
from urllib.parse import urlsplit
import requests
from markdown_it import MarkdownIt
from bs4 import BeautifulSoup
import nh3

TEMPLATE_URL = "https://standout.github.io/mcp-setup-guides/v1/en/cursor.md"
MARKER = re.compile(r"\{\{(product_name|service_name|app_url|mcp_url)\}\}")
PLACEHOLDER = "https://guide-placeholder.invalid/app-url"


def render_guide(template, values):
    for key in ("product_name", "service_name", "app_url", "mcp_url"):
        value = values[key]
        is_url = key.endswith("_url")
        if (not value or value != value.strip() or re.search(r"[\x00-\x1f\x7f]", value)
                or len(value) > (2048 if is_url else 160)):
            raise ValueError(f"Invalid {key}")
        if is_url:
            url = urlsplit(value)
            if (not value.startswith("https://") or not url.hostname
                    or url.port == 0
                    or url.username is not None or url.password is not None
                    or re.search(r"[\s\\<>]", value)):
                raise ValueError("Invalid URL")

    normalized = template.replace("]({{app_url}})", f"]({PLACEHOLDER})")
    html = MarkdownIt("commonmark", {"html": False, "linkify": False}).render(normalized)
    soup = BeautifulSoup(html, "html.parser")
    for node in soup.find_all(string=True):
        is_json = node.find_parent("code", class_="language-json") is not None
        node.replace_with(MARKER.sub(
            lambda m: json.dumps(values[m[1]], ensure_ascii=False)[1:-1]
            if is_json else values[m[1]], str(node)))
    for link in soup.find_all("a", href=PLACEHOLDER):
        link["href"] = values["app_url"]
    return nh3.clean(str(soup), attributes={"a": {"href", "title"}, "code": {"class"}})


def download():
    response = requests.get(TEMPLATE_URL, timeout=5, allow_redirects=False)
    if response.status_code != 200:
        raise ValueError("Guide unavailable")
    return response.content.decode("utf-8")


class GuideCache:
    def __init__(self):
        self.lock = Lock()
        self.template = None
        self.retry_at = 0

    def get(self, load, now=monotonic):
        with self.lock:
            if now() >= self.retry_at:
                try:
                    text = load()
                    if not text.startswith("# ") or "{{mcp_url}}" not in text:
                        raise ValueError("Invalid guide")
                except (requests.RequestException, ValueError):
                    self.retry_at = now() + 60
                else:
                    self.template = text
                    self.retry_at = now() + 3600
            return self.template


cache = GuideCache()


def fetch_guide(values):
    template = cache.get(download)
    return render_guide(template, values) if template else "Guide temporarily unavailable."
