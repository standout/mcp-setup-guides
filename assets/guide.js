const params = new URLSearchParams(location.search);
const keys = ["product_name", "service_name", "app_url", "mcp_url"];
const swedish = document.documentElement.lang === "sv";
function readGuideParameters(params, swedish) {
  const defaults = {
    product_name: swedish ? "din MCP-tjänst" : "your MCP service",
    service_name: swedish ? "din tjänst" : "your service",
    app_url: "{{app_url}}",
    mcp_url: "{{mcp_url}}",
  };
  const values = { ...defaults };
  const missing = [];
  for (const key of keys) {
    const entries = params.getAll(key);
    const input = entries[0];
    if (entries.length !== 1 || !input || input !== input.trim() ||
        /[\x00-\x1f\x7f]/u.test(input) || input.length > 2048) {
      missing.push(key);
      continue;
    }
    if (key.endsWith("_url")) {
      try {
        const url = new URL(input);
        if (!input.startsWith("https://") || url.protocol !== "https:" ||
            !url.hostname || url.username || url.password || input.includes("\\") ||
            url.href.length > 2048) {
          throw new Error("Invalid URL");
        }
        values[key] = url.href;
      } catch {
        missing.push(key);
      }
    } else if (input.length <= 160) {
      values[key] = input;
    } else {
      missing.push(key);
    }
  }
  return { values, missing };
}
const { values, missing } = readGuideParameters(params, swedish);
if (!document.querySelector("#link-builder")) {
  const marker = /\{\{(product_name|service_name|app_url|mcp_url)\}\}/g;
  const replace = (text, json = false) => text.replace(marker, (_, key) =>
    json ? JSON.stringify(values[key]).slice(1, -1) : values[key]);

  // Only process text nodes in the trusted static guide. No dynamic HTML parsing.
  const walker = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    node.nodeValue = replace(node.nodeValue, Boolean(node.parentElement.closest("code.language-json")));
  }
  for (const link of document.querySelectorAll("a[data-guide-href]")) {
    const key = link.dataset.guideHref;
    if (keys.includes(key) && key.endsWith("_url") && !missing.includes(key)) {
      link.href = values[key];
    } else {
      link.removeAttribute("href");
    }
  }
  document.title = replace(document.title);
  if (missing.length) {
    const status = document.querySelector("#guide-status");
    status.textContent = (swedish
      ? "Ej angivna eller ogiltiga värden: "
      : "Missing or invalid values: ") + missing.join(", ");
    status.hidden = false;
  }
}
