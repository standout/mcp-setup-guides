import { readFile, writeFile, mkdir, copyFile, rm } from "node:fs/promises";
import MarkdownIt from "markdown-it";
const providers = ["chatgpt", "claude", "copilot", "cursor", "grok"];
const locales = ["en", "sv"];
const md = new MarkdownIt({ html: false, linkify: false });
const sentinel = "https://guide-placeholder.invalid/app-url";
const escape = md.utils.escapeHtml;
const output = new URL("../dist/", import.meta.url);
await rm(output, { force: true, recursive: true });
await mkdir(new URL("assets/", output), { recursive: true });
for (const filename of ["guide.js", "guide.css"]) {
  await copyFile(new URL("../assets/" + filename, import.meta.url), new URL("assets/" + filename, output));
}
const shell = (lang, title, body, prefix, footer = "", script = true) => `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; base-uri 'none'; form-action 'none'">
  <title>${escape(title)}</title>
  <link rel="stylesheet" href="${prefix}assets/guide.css">
  ${script ? `<script src="${prefix}assets/guide.js" defer></script>` : ""}
</head>
<body>
  <header><a href="${prefix}index.html">MCP Setup Guides</a></header>
  <main>
    <p id="guide-status" role="status" hidden></p>
    ${script ? `<noscript><p>${lang === "sv" ? "Aktivera JavaScript för att fylla i tjänstens värden." : "Enable JavaScript to fill in the service details."}</p></noscript>` : ""}
    ${body}
  </main>
  <footer>${footer}</footer>
</body>
</html>
`.replace(/^[ \t]+$/gm, "");
const index = [];
for (const locale of locales) {
  const dir = new URL("v1/" + locale + "/", output);
  await mkdir(dir, { recursive: true });
  for (const provider of providers) {
    const source = await readFile(new URL(`../guides/${locale}/${provider}.md`, import.meta.url), "utf8");
    // Parse only trusted sources, replacing exactly the app URL destination.
    const normalized = source.replaceAll("]({{app_url}})", "](" + sentinel + ")");
    const rendered = md.render(normalized).replaceAll('href="' + sentinel + '"', 'data-guide-href="app_url"');
    const title = source.split("\n")[0].replace(/^# /, "");
    if (rendered.includes("guide-placeholder.invalid")) throw new Error("Unresolved link marker");
    await writeFile(new URL(provider + ".md", dir), source);
    await writeFile(new URL(provider + ".html", dir),
      shell(locale, title, rendered, "../../", `<a href="${provider}.md">Markdown</a>`));
    index.push(`<li><a href="v1/${locale}/${provider}.html">${provider} (${locale})</a> · <a href="v1/${locale}/${provider}.md">Markdown</a></li>`);
  }
}
await writeFile(new URL("index.html", output), shell("en", "MCP Setup Guides",
  "<h1>MCP Setup Guides</h1><p>Remote OAuth MCP setup instructions. Add your service details using URL parameters, or download the Markdown template.</p><ul>" + index.join("\n") + "</ul>", "", "", false));
await writeFile(new URL(".nojekyll", output), "");
