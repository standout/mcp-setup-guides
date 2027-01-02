import MarkdownIt from "markdown-it";
import { JSDOM } from "jsdom";
import createDOMPurify from "dompurify";

const templateUrl = "https://standout.github.io/mcp-setup-guides/v1/en/cursor.md";
const marker = /\{\{(product_name|service_name|app_url|mcp_url)\}\}/g;
const placeholder = "https://guide-placeholder.invalid/app-url";

export function renderGuide(template, values) {
  values = { ...values };
  for (const key of ["product_name", "service_name", "app_url", "mcp_url"]) {
    const value = values[key];
    if (!value || value !== value.trim() || /[\x00-\x1f\x7f]/.test(value) ||
        value.length > (key.endsWith("_url") ? 2048 : 160)) throw Error("Invalid " + key);
    if (key.endsWith("_url")) {
      const url = new URL(value);
      if (!value.startsWith("https://") || url.username || url.password ||
          value.includes("\\") || !url.hostname) throw Error("Invalid URL");
      values[key] = url.href;
    }
  }

  const markdown = new MarkdownIt({ html: false, linkify: false });
  const html = markdown.render(template.replaceAll("]({{app_url}})", "](" + placeholder + ")"));
  const { window } = new JSDOM(html);
  const { document } = window;
  const walker = document.createTreeWalker(document.body, window.NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const json = node.parentElement.closest("code.language-json");
    node.nodeValue = node.nodeValue.replace(marker, (_, key) =>
      json ? JSON.stringify(values[key]).slice(1, -1) : values[key]);
  }
  for (const link of document.querySelectorAll("a[href]")) {
    if (link.getAttribute("href") === placeholder) link.href = values.app_url;
  }
  const clean = createDOMPurify(window).sanitize(document.body.innerHTML);
  window.close();
  return clean;
}

async function download() {
  const response = await fetch(templateUrl, {
    redirect: "error", signal: AbortSignal.timeout(5000)
  });
  if (response.status !== 200) throw Error("Guide unavailable");
  return new TextDecoder("utf-8", { fatal: true }).decode(await response.arrayBuffer());
}

export function guideCache(load, now = () => performance.now()) {
  let template, pending, retryAt = 0;
  async function refresh() {
    try {
      const text = await load();
      if (!text.startsWith("# ") || !text.includes("{{mcp_url}}")) {
        throw Error("Invalid guide");
      }
      template = text;
      retryAt = now() + 3_600_000;
    } catch {
      retryAt = now() + 60_000;
    }
  }
  return async () => {
    if (now() >= retryAt) {
      pending ??= refresh().finally(() => { pending = undefined; });
      await pending;
    }
    return template;
  };
}

const cachedGuide = guideCache(download);

export async function fetchGuide(values) {
  const template = await cachedGuide();
  return template ? renderGuide(template, values) : "Guide temporarily unavailable.";
}
