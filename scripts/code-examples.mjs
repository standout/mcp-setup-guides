import { readFile, copyFile, writeFile } from "node:fs/promises";

import hljs from "highlight.js";

hljs.registerLanguage("terminal", () => ({
  contains: [
    { scope: "built_in", match: /^(gem|npm|pip|cargo)\b/ },
    { scope: "keyword", match: /\b(install|add)\b/ },
    { scope: "attr", match: /--[\w-]+/ }
  ]
}));

const examples = [
  ["prompt", "AI prompt", "prompt.txt"],
  ["ruby", "Ruby", "guide.rb", "gem install redcarpet nokogiri sanitize"],
  ["python", "Python", "guide.py", "pip install requests markdown-it-py beautifulsoup4 nh3"],
  ["node", "Node.js", "guide.mjs", "npm install markdown-it jsdom dompurify"],
  ["rust", "Rust", "guide.rs", "cargo add pulldown-cmark regex serde_json url ammonia\ncargo add reqwest --features blocking"]
];

function block(language, label, source) {
  const html = hljs.highlight(source, { language }).value;
  return `<div class="example-block">
    <div class="example-heading"><h3>${label}</h3>
      <button type="button" class="example-copy" data-example-copy aria-live="polite" hidden>Copy ${language === "plaintext" ? "prompt" : language === "terminal" ? "command" : "code"}</button>
    </div>
    <pre tabindex="0"><code class="language-${language}">${html}</code></pre>
  </div>`;
}

export async function addCodeExamples(output) {
  for (const file of ["code-examples.js", "code-examples.css"]) {
    await copyFile(new URL("../assets/" + file, import.meta.url), new URL("assets/" + file, output));
  }
  const panels = await Promise.all(examples.map(async ([id, label, file, install]) => {
    const source = await readFile(new URL("../examples/" + file, import.meta.url), "utf8");
    return `<div class="code-example-panel" id="example-${id}" data-example-panel>
      ${install ? block("terminal", "Terminal", install) : ""}
      ${block(id === "node" ? "javascript" : install ? id : "plaintext", label, source)}
    </div>`;
  }));
  const section = `<section class="code-examples" id="embed-guides" aria-labelledby="embed-guides-title">
    <h2 id="embed-guides-title">Embed guides in your own app</h2>
    <p>Copy the prompt into your AI coding agent or choose a language to integrate the guides yourself.</p>
    <div class="example-tabs" aria-label="Integration method" hidden>${examples.map(([id, label]) =>
      `<button type="button" id="example-tab-${id}" data-example-tab="${id}">${label}</button>`).join("")}</div>
    ${panels.join("\n")}
    <p>Pass <code>product_name</code>, <code>service_name</code>, <code>app_url</code> and <code>mcp_url</code> to the fetch function. It returns HTML for the English Cursor guide. Choose another supported client or language by changing the template URL.</p>
    <h3>For production</h3>
    <ul>
      <li>These examples cache raw Markdown in memory for one fixed URL per process. After one hour, the next request refreshes it. On failure, serve the last successful version and retry on the next request after one minute. Without a cached guide, show a temporary message. For multiple workers or persistence across restarts, use a shared cache keyed by guide URL. Never bundle a separate copy.</li>
      <li>Keep the fetch origin and provider paths allowlisted. Never fetch the configured application or MCP URL as part of rendering. Use the four public values only; never include private endpoints, tokens or other credentials.</li>
      <li>The examples disable raw HTML, insert values as text or JSON strings, validate HTTPS links and sanitize HTML. Render the resulting fragment within your app; do not mark the original Markdown as trusted HTML.</li>
    </ul>
  </section>`;
  const index = new URL("index.html", output);
  const html = await readFile(index, "utf8");
  await writeFile(index, html
    .replace("</head>", '  <link rel="stylesheet" href="assets/code-examples.css">\n  <script src="assets/code-examples.js" defer></script>\n</head>')
    .replace("</main>", section + "\n  </main>"));
}
