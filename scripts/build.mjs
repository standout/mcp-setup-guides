import { readFile, writeFile, mkdir, copyFile, rm } from "node:fs/promises";
import MarkdownIt from "markdown-it";
import { linkBuilder, productLanding } from "./link-pages.mjs";
const providers = ["chatgpt", "claude", "copilot", "cursor", "grok"];
const locales = ["en", "sv"];
const md = new MarkdownIt({ html: false, linkify: false });
const sentinel = "https://guide-placeholder.invalid/app-url";
const escape = md.utils.escapeHtml;
const output = new URL("../dist/", import.meta.url);
await rm(output, { force: true, recursive: true });
await mkdir(new URL("assets/", output), { recursive: true });
for (const filename of ["guide.js", "guide.css", "outfit-latin-variable.woff2", "standout-logo-color.svg", "standout-logo-white.svg", "github-mark.svg", "OFL-Outfit.txt", "LICENSE-Octicons.txt"]) {
  await copyFile(new URL("../assets/" + filename, import.meta.url), new URL("assets/" + filename, output));
}
for (const filename of ["link-builder.js", "link-builder.css"]) {
  await copyFile(new URL("../assets/" + filename, import.meta.url), new URL("assets/" + filename, output));
}
const repo = "https://github.com/standout/mcp-setup-guides";
const footer = (lang, prefix, provider) => {
  const sv = lang === "sv";
  const contributionUrl = provider ? `${repo}/edit/main/guides/${lang}/${provider}.md` : `${repo}#contributing`;
  return `<footer class="site-footer">
    <div class="footer-inner">
      <section class="contribute" aria-labelledby="contribute-title">
        <h2 id="contribute-title">${sv ? "Hjälp oss göra guiderna bättre" : "Help make these guides better"}</h2>
        <p>${sv ? "Har du hittat ett gammalt steg, ett fel eller ett bättre sätt att göra något? Ditt bidrag gör det enklare för alla att komma igång med MCP." : "Spotted an outdated step, a mistake or a better way to do something? Your contribution helps everyone get started with MCP."}</p>
        <div class="footer-actions">
          <a class="contribute-button" href="${contributionUrl}">${provider ? (sv ? "Föreslå en ändring" : "Suggest an edit") : (sv ? "Så bidrar du" : "How to contribute")}</a>
          <a href="${repo}/issues/new">${sv ? "Rapportera ett problem" : "Report an issue"}</a>
        </div>
      </section>
      <div class="footer-meta">
        <a class="github-link" href="${repo}"><img src="${prefix}assets/github-mark.svg" width="24" height="24" alt=""> <span>GitHub</span></a>
        ${provider ? `<a href="${provider}.md">Markdown</a>` : ""}
        <a class="standout-link" href="https://www.standout.se/"><picture><source media="(prefers-color-scheme: dark)" srcset="${prefix}assets/standout-logo-white.svg"><img src="${prefix}assets/standout-logo-color.svg" width="148" height="36" alt="Standout"></picture></a>
      </div>
    </div>
  </footer>`;
};
const shell = (lang, title, body, prefix, provider = null, script = true, linkPage = false) => `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
  <title>${escape(title)}</title>
  <link rel="stylesheet" href="${prefix}assets/guide.css">
  ${script ? `<script src="${prefix}assets/guide.js" defer></script>` : ""}
  ${linkPage ? `<link rel="stylesheet" href="${prefix}assets/link-builder.css"><script src="${prefix}assets/link-builder.js" defer></script>` : ""}
</head>
<body>
  <header class="site-header"><div class="header-inner"><a href="${prefix}index.html">MCP Setup Guides</a></div></header>
  <main>
    <p id="guide-status" role="status" hidden></p>
    ${script ? `<noscript><p>${lang === "sv" ? "Aktivera JavaScript för att fylla i tjänstens värden." : "Enable JavaScript to fill in the service details."}</p></noscript>` : ""}
    ${body}
  </main>
  ${footer(lang, prefix, provider)}
</body>
</html>
`.replace(/^[ \t]+$/gm, "");
const index = [];
for (const locale of locales) {
  const dir = new URL("v1/" + locale + "/", output);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), shell(locale,
    locale === "sv" ? "Kom igång med {{product_name}}" : "Get started with {{product_name}}",
    productLanding(locale), "../../", null, true, true));
  for (const provider of providers) {
    const source = await readFile(new URL(`../guides/${locale}/${provider}.md`, import.meta.url), "utf8");
    // Parse only trusted sources, replacing exactly the app URL destination.
    const normalized = source.replaceAll("]({{app_url}})", "](" + sentinel + ")");
    const rendered = md.render(normalized).replaceAll('href="' + sentinel + '"', 'data-guide-href="app_url"');
    const title = source.split("\n")[0].replace(/^# /, "");
    if (rendered.includes("guide-placeholder.invalid")) throw new Error("Unresolved link marker");
    await writeFile(new URL(provider + ".md", dir), source);
    await writeFile(new URL(provider + ".html", dir),
      shell(locale, title, rendered, "../../", provider));
    index.push(`<li><a href="v1/${locale}/${provider}.html">${provider} (${locale})</a> · <a href="v1/${locale}/${provider}.md">Markdown</a></li>`);
  }
}
await writeFile(new URL("index.html", output), shell("en", "MCP Setup Guides",
  "<h1>MCP Setup Guides</h1><p>Remote OAuth MCP setup instructions. Add your service details using URL parameters, or download the Markdown template.</p>" + linkBuilder + "<ul>" + index.join("\n") + "</ul>", "", null, true, true));
await writeFile(new URL(".nojekyll", output), "");
