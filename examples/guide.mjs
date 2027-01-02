// Node.js 26+: npm install markdown-it jsdom dompurify
import MarkdownIt from "markdown-it";
import { JSDOM } from "jsdom";
import createDOMPurify from "dompurify";
import { pathToFileURL } from "node:url";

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

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  // Fetch on the server; cache a successful template before rendering.
  const response = await fetch(templateUrl, {
    redirect: "error", signal: AbortSignal.timeout(5000)
  });
  if (!response.ok) throw Error("Guide unavailable");
  console.log(renderGuide(await response.text(), {
    product_name: "Example MCP",
    service_name: "Example",
    app_url: "https://example.com/account",
    mcp_url: "https://example.com/mcp"
  }));
}
