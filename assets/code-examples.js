(() => {
  const section = document.querySelector(".code-examples");
  const tablist = section.querySelector(".example-tabs");
  const tabs = [...section.querySelectorAll("[data-example-tab]")];
  const panels = [...section.querySelectorAll("[data-example-panel]")];
  const status = section.querySelector(".example-status");

  tablist.setAttribute("role", "tablist");
  tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    tab.setAttribute("aria-controls", panels[index].id);
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].querySelector("[data-example-copy]").hidden = false;
  });
  function activate(index, focus = false) {
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === index));
      tab.tabIndex = i === index ? 0 : -1;
      panels[i].hidden = i !== index;
    });
    status.textContent = "";
    if (focus) tabs[index].focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => activate(i));
    tab.addEventListener("keydown", event => {
      const next = {
        ArrowLeft: (i + tabs.length - 1) % tabs.length,
        ArrowRight: (i + 1) % tabs.length,
        Home: 0, End: tabs.length - 1
      }[event.key];
      if (next !== undefined) {
        event.preventDefault();
        activate(next, true);
      }
    });
  });
  section.querySelectorAll("[data-example-copy]").forEach(button => {
    button.addEventListener("click", async () => {
      const code = button.closest("[data-example-panel]").querySelector("code");
      try {
        await navigator.clipboard.writeText(code.textContent);
        status.textContent = "Code copied.";
      } catch {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(code);
        selection.removeAllRanges();
        selection.addRange(range);
        status.textContent = "Code selected. Use your device's copy command.";
      }
    });
  });
  activate(0);
  tablist.hidden = false;
})();
