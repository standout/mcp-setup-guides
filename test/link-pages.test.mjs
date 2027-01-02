import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

const root = "https://standout.github.io/mcp-setup-guides/";
const script = (await readFile(new URL("../dist/assets/guide.js", import.meta.url), "utf8")) +
  "\n" + (await readFile(new URL("../dist/assets/link-builder.js", import.meta.url), "utf8"));
const clients = ["chatgpt", "claude", "copilot", "cursor", "grok"];
const sample = { product_name: 'Example <b> & " Å {{service_name}}', service_name: "Example API", app_url: "https://example.com/account?x=a%26b", mcp_url: "https://example.com/mcp?foo=bar&x=y" };
const load = async (path, params = {}) => {
  const html = await readFile(new URL("../dist/" + path, import.meta.url), "utf8");
  const url = new URL(path, root);
  url.search = new URLSearchParams(params);
  const dom = new JSDOM(html, { runScripts: "outside-only", url });
  dom.window.eval(script);
  return dom;
};
const paramsOf = href => Object.fromEntries(new URL(href).searchParams);
function update(dom, name, value) {
  const input = dom.window.document.querySelector("#link-builder").elements.namedItem(name);
  input.value = value;
  input.dispatchEvent(new dom.window.Event("input", { bubbles: true }));
}

test("Main built index generates direct and product setup links for both languages", async () => {
  const dom = await load("index.html");
  const doc = dom.window.document;
  assert.equal(doc.querySelector("#link-builder").hidden, false);
  assert.equal(doc.querySelector("#guide-status").hidden, true);
  assert.equal(doc.querySelector("[data-client]"), null);
  assert.equal(new URL(doc.querySelector("#generated-link").value).pathname, "/mcp-setup-guides/v1/en/index.html");
  for (const [key, value] of Object.entries(sample)) update(dom, key, value);
  for (const locale of ["en", "sv"]) {
    update(dom, "locale", locale);
    for (const destination of ["index", ...clients]) {
      update(dom, "destination", destination);
      const href = doc.querySelector("#generated-link").value;
      assert.equal(new URL(href).pathname, `/mcp-setup-guides/v1/${locale}/${destination}.html`);
      assert.deepEqual(paramsOf(href), sample);
      assert.equal(doc.querySelector("#open-link").href, href);
      assert.equal(doc.querySelector("#copy-link").disabled, false);
    }
  }
  for (const bad of ["http://example.com", "javascript:alert(1)", "https://user:pass@example.com/"]) {
    update(dom, "app_url", bad);
    assert.equal(doc.querySelector("#generated-link").value, "");
    assert.equal(doc.querySelector("#open-link").hasAttribute("href"), false);
    assert.equal(doc.querySelector("#copy-link").disabled, true);
  }
  dom.window.close();
});

test("Localized landing pages safely preserve public parameters for each client and language switch", async () => {
  for (const locale of ["en", "sv"]) {
    const dom = await load(`v1/${locale}/index.html`, { ...sample, unknown: "not-forwarded" });
    const doc = dom.window.document;
    assert.equal(doc.documentElement.lang, locale);
    assert.ok(doc.querySelector("h1").textContent.includes(sample.product_name));
    assert.equal(doc.querySelector("h1 b"), null);
    assert.ok(doc.title.includes(sample.product_name));
    assert.ok(doc.querySelector("#product-landing p").textContent.includes(sample.service_name));
    assert.equal(doc.querySelector("#guide-status").hidden, true);
    for (const client of clients) {
      const link = doc.querySelector(`a[data-client="${client}"]`);
      assert.equal(new URL(link.href).pathname, `/mcp-setup-guides/v1/${locale}/${client}.html`);
      assert.deepEqual(paramsOf(link.href), sample);
    }
    const switcher = doc.querySelector("[data-language]");
    assert.equal(new URL(switcher.href).pathname, `/mcp-setup-guides/v1/${locale === "en" ? "sv" : "en"}/index.html`);
    assert.deepEqual(paramsOf(switcher.href), sample);
    dom.window.close();
  }
});

test("Landing reports missing, duplicate and unsafe values without forwarding their content", async () => {
  const params = new URLSearchParams({ ...sample, mcp_url: "javascript:alert(1)", unknown: "no" });
  params.append("app_url", "https://example.org/");
  const dom = await load("v1/sv/index.html", params);
  const doc = dom.window.document;
  assert.equal(doc.querySelector("#guide-status").hidden, false);
  assert.match(doc.querySelector("#guide-status").textContent, /app_url, mcp_url/);
  assert.deepEqual(paramsOf(doc.querySelector("[data-client]").href), {
    product_name: sample.product_name, service_name: sample.service_name,
  });
  assert.equal(doc.querySelector("main img"), null);
  dom.window.close();
  const empty = await load("v1/en/index.html");
  assert.deepEqual(paramsOf(empty.window.document.querySelector("[data-client]").href), {});
  empty.window.close();
});

test("Copy action uses clipboard and handles unavailable clipboard", async () => {
  const dom = await load("index.html");
  const doc = dom.window.document;
  let copied;
  Object.defineProperty(dom.window.navigator, "clipboard", { configurable: true, value: {
    writeText: async value => { copied = value; }
  }});
  doc.querySelector("#copy-link").click();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(copied, doc.querySelector("#generated-link").value);
  assert.equal(doc.querySelector("#link-status").textContent, "Link copied.");
  Object.defineProperty(dom.window.navigator, "clipboard", { value: undefined });
  doc.querySelector("#copy-link").click();
  assert.equal(doc.activeElement, doc.querySelector("#generated-link"));
  assert.equal(doc.querySelector("#generated-link").selectionEnd, copied.length);
  assert.match(doc.querySelector("#link-status").textContent, /Link selected/);
  dom.window.close();
});

test("Builder and landing only forward URLs whose normalized length is valid at the destination", async () => {
  const prefix = "https://example.com/";
  const atLimit = prefix + "å".repeat(338);
  const tooLong = prefix + "å".repeat(400);
  const normalized = new URL(atLimit).href;
  assert.equal(normalized.length, 2048);
  assert.ok(tooLong.length < 2048);
  assert.ok(new URL(tooLong).href.length > 2048);

  const builder = await load("index.html");
  const document = builder.window.document;
  update(builder, "destination", "chatgpt");
  update(builder, "mcp_url", tooLong);
  assert.equal(document.querySelector("#generated-link").value, "");
  assert.equal(document.querySelector("#copy-link").disabled, true);
  assert.equal(document.querySelector("#open-link").hasAttribute("href"), false);
  update(builder, "mcp_url", atLimit);
  const direct = paramsOf(document.querySelector("#generated-link").value);
  assert.equal(direct.mcp_url, normalized);
  const guide = await load("v1/en/chatgpt.html", direct);
  assert.equal(guide.window.document.querySelector("#guide-status").hidden, true);
  assert.ok(guide.window.document.querySelector("pre").textContent.includes(normalized));
  builder.window.close();
  guide.window.close();

  const landing = await load("v1/sv/index.html", { ...sample, app_url: tooLong, mcp_url: atLimit });
  const doc = landing.window.document;
  assert.match(doc.querySelector("#guide-status").textContent, /app_url/);
  const forwarded = paramsOf(doc.querySelector("[data-client=chatgpt]").href);
  assert.equal(forwarded.app_url, undefined);
  assert.equal(forwarded.mcp_url, normalized);
  const chosen = await load("v1/sv/chatgpt.html", forwarded);
  assert.match(chosen.window.document.querySelector("#guide-status").textContent, /app_url/);
  assert.doesNotMatch(chosen.window.document.querySelector("#guide-status").textContent, /mcp_url/);
  assert.ok(chosen.window.document.querySelector("pre").textContent.includes(normalized));
  landing.window.close();
  chosen.window.close();
});
