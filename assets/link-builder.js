// The guide's validator is loaded first. Only the four documented parameters
// are forwarded; arbitrary query keys, fragments and invalid values are not.
const publicParameters = ({ values, missing }) => new URLSearchParams(
  keys.filter(key => !missing.includes(key)).map(key => [key, values[key]])
);
const builder = document.querySelector("#link-builder");
const clients = ["index", "chatgpt", "claude", "copilot", "cursor", "grok"];
const languages = ["en", "sv"];
if (builder) {
  const output = document.querySelector("#generated-link");
  const open = document.querySelector("#open-link");
  const copy = document.querySelector("#copy-link");
  const status = document.querySelector("#link-status");
  function updateLink() {
    const form = builder.elements;
    const result = readGuideParameters(new URLSearchParams(
      keys.map(key => [key, form.namedItem(key).value])
    ), false);
    const locale = form.namedItem("locale").value;
    const destination = form.namedItem("destination").value;
    if (result.missing.length || !languages.includes(locale) || !clients.includes(destination)) {
      output.value = "";
      open.removeAttribute("href");
      copy.disabled = true;
      status.textContent = "Enter valid names and public HTTPS URLs without embedded credentials.";
      return;
    }
    const url = new URL(`v1/${locale}/${destination}.html`, location.href);
    url.search = publicParameters(result).toString();
    output.value = url.href;
    open.href = url.href;
    copy.disabled = false;
    status.textContent = "";
  }
  builder.addEventListener("submit", event => event.preventDefault());
  builder.addEventListener("input", updateLink);
  builder.addEventListener("change", updateLink);
  copy.addEventListener("click", async () => {
    const value = output.value;
    try {
      await navigator.clipboard.writeText(value);
      if (output.value === value) status.textContent = "Link copied.";
    } catch {
      output.focus();
      output.select();
      status.textContent = "Link selected. Copy it using your browser or keyboard.";
    }
  });
  builder.hidden = false;
  updateLink();
}
const landing = document.querySelector("#product-landing");
if (landing) {
  const query = publicParameters(readGuideParameters(
    new URLSearchParams(location.search), document.documentElement.lang === "sv"
  )).toString();
  for (const link of landing.querySelectorAll("a[data-client], a[data-language]")) {
    const url = new URL(link.getAttribute("href"), location.href);
    url.search = query;
    link.href = url.href;
  }
}
