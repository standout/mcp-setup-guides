import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { JSDOM } from "jsdom";

const values = {
  product_name: 'Example <b> "& {{service_name}} ` (test)',
  service_name: "Example API [details]",
  app_url: "https://example.com/account?foo=(a)&x=y",
  mcp_url: "https://example.com/mcp?foo=bar&x=y"
};
const providers = ["chatgpt", "claude", "copilot", "cursor", "grok"];
const fixtures = [];
for (const locale of ["en", "sv"]) for (const provider of providers) {
  const template = await readFile(new URL(`../guides/${locale}/${provider}.md`, import.meta.url), "utf8");
  fixtures.push([template + '\n<img src=x onerror=alert(1)>\n\n[bad](javascript:alert(1))\n', values]);
}
const validCount = fixtures.length;
for (const invalid of ["javascript:alert(1)", "http://example.com", "https://user:pass@example.com/", "https://example.com\\evil", " https://example.com", "https://", "https://example.com:foo"]) {
  fixtures.push([fixtures[0][0], { ...values, app_url: invalid }]);
}
fixtures.push([fixtures[0][0], { ...values, product_name: "Example\nnew line" }]);

const language = process.argv[2];
let result;
if (language === "node") {
  const { renderGuide } = await import("../examples/guide.mjs");
  result = fixtures.map(([template, values]) => {
    try { return renderGuide(template, values); } catch { return null; }
  });
} else {
  const [command, ...args] = {
    python: [process.env.EXAMPLE_PYTHON || "python", "example-tests/check.py"],
    ruby: ["ruby", "example-tests/check.rb"],
    rust: [process.env.EXAMPLE_RUST_BINARY || "target/debug/check-guide"]
  }[language];
  const run = spawnSync(command, args, { input: JSON.stringify(fixtures), encoding: "utf8", maxBuffer: 2 * 1024 * 1024 });
  assert.equal(run.status, 0, run.stderr || run.error?.message);
  result = JSON.parse(run.stdout);
}
assert.equal(result.length, fixtures.length);
for (let i = 0; i < validCount; i++) {
  const doc = new JSDOM(result[i]).window.document;
  assert.ok(doc.querySelector("h1").textContent.includes(values.product_name), `Heading ${i}`);
  assert.equal(doc.querySelector("h1 b"), null);
  assert.equal(doc.querySelector("img, script, [onerror]"), null);
  assert.equal(doc.querySelector('a[href^="javascript:"]'), null);
  assert.ok([...doc.querySelectorAll("a[href]")].some(link => link.href === values.app_url && link.textContent === values.product_name));
  assert.ok(doc.querySelector("pre").textContent.includes(values.mcp_url));
  assert.ok(doc.body.textContent.includes(values.service_name));
  assert.ok([...doc.querySelectorAll("code")].some(code => code.textContent === values.mcp_url));
  if (providers[i % providers.length] === "cursor") {
    const json = [...doc.querySelectorAll("pre code")].find(code => code.textContent.includes("mcpServers"));
    assert.equal(JSON.parse(json.textContent).mcpServers[values.product_name].url, values.mcp_url);
  }
}
assert.deepEqual(result.slice(validCount), Array(fixtures.length - validCount).fill(null));
console.log(`${language}: ${validCount} templates and ${fixtures.length - validCount} invalid configurations passed`);
