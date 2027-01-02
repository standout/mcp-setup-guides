import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
const providers = ["chatgpt", "claude", "copilot", "cursor", "grok"];
const locales = ["en", "sv"];
const script = await readFile(new URL("../assets/guide.js", import.meta.url), "utf8");
const fixture = { product_name: 'Example <b> "& {{service_name}}', service_name: "Example API", app_url: "https://example.com/account", mcp_url: "https://example.com/mcp?foo=bar&x=y" };
const load = async (locale, provider, params) => {
  const html = await readFile(new URL(`../dist/v1/${locale}/${provider}.html`, import.meta.url), "utf8");
  const dom = new JSDOM(html, { runScripts: "outside-only", url: "https://example.github.io/guide?" + new URLSearchParams(params) });
  dom.window.eval(script);
  return dom;
};
for (const locale of locales) for (const provider of providers) {
  test(`${locale}/${provider}: raw Markdown, links, literal values and code`, async () => {
    const source = await readFile(new URL(`../guides/${locale}/${provider}.md`, import.meta.url), "utf8");
    const exported = await readFile(new URL(`../dist/v1/${locale}/${provider}.md`, import.meta.url), "utf8");
    assert.equal(exported, source);
    for (const key of Object.keys(fixture)) assert.ok(source.includes("{{" + key + "}}"));
    const { document } = (await load(locale, provider, fixture)).window;
    assert.ok(document.querySelector("h1").textContent.includes(fixture.product_name));
    assert.equal(document.querySelector("h1 b"), null);
    assert.ok(document.querySelector("pre").textContent.includes(fixture.mcp_url));
    assert.equal(document.querySelector("[data-guide-href]").href, fixture.app_url);
    assert.equal(document.querySelector("#guide-status").hidden, true);
    assert.ok([...document.querySelectorAll("a[href]")].some(link => link.href.startsWith("https://") && link.hostname !== "example.com"));
    if (provider === "cursor") {
      const config = JSON.parse(document.querySelector("code.language-json").textContent);
      assert.equal(config.mcpServers[fixture.product_name].url, fixture.mcp_url);
    }
    const empty = (await load(locale, provider, {})).window.document;
    assert.equal(empty.querySelector("#guide-status").hidden, false);
    assert.equal(empty.querySelector("[data-guide-href]").hasAttribute("href"), false);
    assert.ok(empty.querySelector("pre").textContent.includes("{{mcp_url}}"));
  });
}
test("Unsafe or duplicate URLs are not used; hostile names stay text", async () => {
  for (const value of ["javascript:alert(1)", "data:text/html,hi", "http://example.com", "https://user:pass@example.com/", "https://example.com\\evil", " https://example.com"]) {
    const { document } = (await load("en", "chatgpt", { product_name: "<img src=x onerror=alert(1)>", service_name: "X", app_url: value, mcp_url: value })).window;
    assert.equal(document.querySelector("main img"), null);
    assert.ok(document.querySelector("h1").textContent.includes("<img"));
    assert.equal(document.querySelector("[data-guide-href]").hasAttribute("href"), false);
    assert.ok(document.querySelector("pre").textContent.includes("{{mcp_url}}"));
    assert.equal(document.querySelector("#guide-status").hidden, false);
  }
  const params = new URLSearchParams(fixture);
  params.append("app_url", "https://evil.example");
  const { document } = (await load("sv", "cursor", params)).window;
  assert.equal(document.querySelector("[data-guide-href]").hasAttribute("href"), false);
});

test("Every HTML page has a localized shared footer and local design assets", async () => {
  const repo = "https://github.com/standout/mcp-setup-guides";
  for (const locale of locales) for (const provider of providers) {
    const { document } = (await load(locale, provider, fixture)).window;
    const footer = document.querySelector("footer");
    assert.ok(footer.querySelector('a[href="' + repo + '"] img[src="../../assets/github-mark.svg"]'));
    const logo = footer.querySelector('a[href="https://www.standout.se/"] picture');
    assert.equal(logo.querySelector("img").alt, "Standout");
    assert.equal(logo.querySelector("img").getAttribute("src"), "../../assets/standout-logo-color.svg");
    assert.equal(logo.querySelector("source").getAttribute("media"), "(prefers-color-scheme: dark)");
    assert.equal(logo.querySelector("source").getAttribute("srcset"), "../../assets/standout-logo-white.svg");
    assert.equal(footer.querySelector(".contribute-button").href, repo + "/edit/main/guides/" + locale + "/" + provider + ".md");
    assert.equal(footer.querySelector(".contribute-button").textContent, locale === "sv" ? "Föreslå en ändring" : "Suggest an edit");
    assert.ok(footer.querySelector('a[href="' + repo + '/issues/new"]'));
    assert.ok(footer.querySelector('a[href="' + provider + '.md"]'));
    assert.ok(document.querySelector('meta[http-equiv="Content-Security-Policy"]').content.includes("font-src 'self'"));
    assert.ok(document.querySelector('meta[http-equiv="Content-Security-Policy"]').content.includes("img-src 'self'"));
    assert.equal(document.querySelector('meta[name=referrer]').content, "no-referrer");
  }
  const doc = new JSDOM(await readFile(new URL("../dist/index.html", import.meta.url), "utf8")).window.document;
  assert.equal(doc.querySelector(".contribute-button").href, repo + "#contributing");
  assert.ok(doc.querySelector('footer img[src="assets/github-mark.svg"]'));
  assert.ok(doc.querySelector('footer picture img[src="assets/standout-logo-color.svg"]'));
  assert.ok(doc.querySelector('footer source[media="(prefers-color-scheme: dark)"][srcset="assets/standout-logo-white.svg"]'));
  assert.ok(doc.querySelector('link[href="assets/guide.css"]'));
  for (const file of ["outfit-latin-variable.woff2", "github-mark.svg", "standout-logo-color.svg", "standout-logo-white.svg", "OFL-Outfit.txt", "LICENSE-Octicons.txt"]) {
    assert.ok((await readFile(new URL("../dist/assets/" + file, import.meta.url))).length > 0);
  }
  const css = await readFile(new URL("../dist/assets/guide.css", import.meta.url), "utf8");
  assert.match(css, /font-family: Outfit/);
  assert.match(css, /#603e42/);
  assert.match(css, /#e42337/);
});

test("Standout uses the original three symbol colors in both logo variants", async () => {
  const light = await readFile(new URL("../dist/assets/standout-logo-color.svg", import.meta.url), "utf8");
  const dark = await readFile(new URL("../dist/assets/standout-logo-white.svg", import.meta.url), "utf8");
  const colors = source => [...new Set([...source.matchAll(/fill:rgb\(([^)]+)\);/g)].map(match => match[1]))].sort();
  assert.deepEqual(colors(light), ["170,46,59", "228,35,55", "29,28,28", "95,61,65"]);
  assert.deepEqual(colors(dark), ["170,46,59", "228,35,55", "255,255,255", "95,61,65"]);
  assert.equal(dark, light.replaceAll("fill:rgb(29,28,28);", "fill:rgb(255,255,255);"));
});

test("The published site includes the project license and brand scope", async () => {
  for (const filename of ["LICENSE", "LICENSE-SCOPE.txt"]) {
    const source = await readFile(new URL("../" + filename, import.meta.url), "utf8");
    const exported = await readFile(new URL("../dist/" + filename, import.meta.url), "utf8");
    assert.equal(exported, source);
  }
  for (const locale of locales) for (const provider of providers) {
    const { document } = (await load(locale, provider, fixture)).window;
    const link = document.querySelector('footer a[href="../../LICENSE-SCOPE.txt"]');
    assert.equal(link.textContent, locale === "sv" ? "Licens" : "License");
  }
  const doc = new JSDOM(await readFile(new URL("../dist/index.html", import.meta.url), "utf8")).window.document;
  assert.equal(doc.querySelector('footer a[href="LICENSE-SCOPE.txt"]').textContent, "License");
});
