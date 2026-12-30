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
    assert.equal(document.querySelector("img"), null);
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
