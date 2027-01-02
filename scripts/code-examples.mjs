import { readFile, copyFile, writeFile } from "node:fs/promises";

const examples = [
  ["ruby", "Ruby", "guide.rb", "Save as guide.rb and run ruby guide.rb."],
  ["python", "Python", "guide.py", "Save as guide.py and run python guide.py."],
  ["node", "Node.js", "guide.mjs", "Save as guide.mjs and run node guide.mjs."],
  ["rust", "Rust", "guide.rs", "Create a Cargo binary project, install the listed crates, save as src/main.rs and run cargo run."]
];
const escape = text => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export async function addCodeExamples(output) {
  for (const file of ["code-examples.js", "code-examples.css"]) {
    await copyFile(new URL("../assets/" + file, import.meta.url), new URL("assets/" + file, output));
  }
  const panels = await Promise.all(examples.map(async ([id, label, file, run]) => {
    const source = await readFile(new URL("../examples/" + file, import.meta.url), "utf8");
    return `<div class="code-example-panel" id="example-${id}" data-example-panel>
      <h3>${label}</h3>
      <p>${run}</p>
      <button type="button" class="example-copy" data-example-copy hidden>Copy code</button>
      <pre tabindex="0"><code>${escape(source)}</code></pre>
    </div>`;
  }));
  const section = `<section class="code-examples" id="embed-guides" aria-labelledby="embed-guides-title">
    <h2 id="embed-guides-title">Embed guides in your own app</h2>
    <p>Show installation instructions in your account settings or help center, using your own branding. Fetch the shared Markdown on your server, fill in your four public service details and render it as HTML inside your existing layout.</p>
    <p>The examples use the English Cursor guide to demonstrate Markdown text, links, inline code and JSON configuration. Change the fixed path to another listed provider or to <code>sv</code> for Swedish.</p>
    <div class="example-tabs" aria-label="Programming language" hidden>${examples.map(([id, label]) =>
      `<button type="button" id="example-tab-${id}" data-example-tab="${id}">${label}</button>`).join("")}</div>
    ${panels.join("\n")}
    <p class="example-status" role="status" aria-live="polite"></p>
    <h3>For production</h3>
    <ul>
      <li>Cache successful Markdown responses on the server (for example one hour). On a temporary failure, serve a recent last-known-good template and retry later. If nothing is cached, show a clear unavailable message.</li>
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
