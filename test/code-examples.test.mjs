import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

const page = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const script = await readFile(new URL("../dist/assets/code-examples.js", import.meta.url), "utf8");
const languageFiles = ["guide.rb", "guide.py", "guide.mjs", "guide.rs"];
const load = () => new JSDOM(page, { runScripts: "outside-only", url: "https://example.github.io/index.html" });

test("Index code examples match the reusable sources, with local assets and no-script access", async () => {
  const { document } = load().window;
  const section = document.querySelector("#embed-guides");
  assert.ok(section.querySelector("h2").textContent.includes("your own app"));
  assert.ok(document.querySelector("link[href='assets/code-examples.css']"));
  assert.ok(document.querySelector("script[src='assets/code-examples.js'][defer]"));
  assert.equal(document.querySelector(".example-tabs").hidden, true);
  const panels = [...section.querySelectorAll("[data-example-panel]")];
  assert.equal(panels.length, 5);
  const prompt = panels.shift();
  assert.equal(prompt.id, "example-prompt");
  assert.equal(prompt.querySelector("code").textContent,
    await readFile(new URL("../examples/prompt.txt", import.meta.url), "utf8"));
  for (const [index, panel] of panels.entries()) {
    assert.equal(panel.hidden, false);
    const [terminal, code] = panel.querySelectorAll("pre code");
    assert.ok(terminal.querySelector(".hljs-built_in"));
    assert.ok(code.querySelector("span"));
    assert.doesNotMatch(panel.textContent, /guide\.(rb|mjs|py|rs)|main\.rs/);
    assert.equal(code.textContent,
      await readFile(new URL("../examples/" + languageFiles[index], import.meta.url), "utf8"));
    assert.equal(panel.querySelector("button").hidden, true);
  }
  assert.ok(section.querySelectorAll("pre[tabindex='0']").length === 9);
});

test("Tab selection, keyboard navigation and copy operate on the selected source", async () => {
  const { window } = load();
  const { document } = window;
  let copied;
  Object.defineProperty(window.navigator, "clipboard", { value: {
    writeText: async value => { copied = value; }
  }});
  window.eval(script);
  const tabs = [...document.querySelectorAll("[role=tab]")];
  const panels = [...document.querySelectorAll("[role=tabpanel]")];
  const selected = index => {
    assert.deepEqual(tabs.map(tab => tab.getAttribute("aria-selected")), tabs.map((_, i) => String(i === index)));
    assert.deepEqual(tabs.map(tab => tab.tabIndex), tabs.map((_, i) => i === index ? 0 : -1));
    assert.deepEqual(panels.map(panel => panel.hidden), panels.map((_, i) => i !== index));
    assert.equal(tabs[index].getAttribute("aria-controls"), panels[index].id);
    assert.equal(panels[index].getAttribute("aria-labelledby"), tabs[index].id);
  };
  selected(0);
  tabs[1].click();
  selected(1);
  tabs[1].dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowRight" }));
  selected(2);
  assert.equal(document.activeElement, tabs[2]);
  tabs[2].dispatchEvent(new window.KeyboardEvent("keydown", { key: "End" }));
  selected(4);
  tabs[4].dispatchEvent(new window.KeyboardEvent("keydown", { key: "ArrowRight" }));
  selected(0);
  tabs[0].dispatchEvent(new window.KeyboardEvent("keydown", { key: "Home" }));
  selected(0);
  for (const [index, panel] of panels.entries()) {
    tabs[index].click();
    for (const block of panel.querySelectorAll(".example-block")) {
      const button = block.querySelector("button");
      assert.equal(button.hidden, false);
      button.click();
      await new Promise(resolve => setImmediate(resolve));
      assert.equal(copied, block.querySelector("code").textContent);
      assert.equal(button.textContent, "Copied!");
    }
  }
  window.close();
});
