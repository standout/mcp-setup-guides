const clients = [
  ["chatgpt", "ChatGPT"],
  ["claude", "Claude"],
  ["copilot", "Microsoft 365 Copilot"],
  ["cursor", "Cursor"],
  ["grok", "Grok"],
];

export const linkBuilder = `<section class="link-panel" aria-labelledby="link-title">
  <h2 id="link-title">Example usage: Create a link</h2>
  <p>Share a direct installation guide for a specific AI client, or a branded setup page where your users choose their own client.</p>
  <p id="public-values" class="link-note">Use public service details only. Example values are prefilled. Never include credentials, tokens, private URLs or personal information.</p>
  <form id="link-builder" aria-describedby="public-values" hidden>
    <div class="link-fields">
      <label>Product name<input name="product_name" required maxlength="160" value="Example MCP"></label>
      <label>Service name<input name="service_name" required maxlength="160" value="Example"></label>
      <label>App URL<input name="app_url" type="url" required maxlength="2048" value="https://example.com/account"></label>
      <label>MCP URL<input name="mcp_url" type="url" required maxlength="2048" value="https://example.com/mcp"></label>
      <label>Guide language<select name="locale"><option value="en">English</option><option value="sv">Svenska</option></select></label>
      <label>Destination<select name="destination"><option value="index">Setup page (choose a client)</option>${clients.map(([slug, name]) => `<option value="${slug}">${name} guide</option>`).join("")}</select></label>
    </div>
    <div class="link-result">
      <label for="generated-link">Your link</label>
      <input id="generated-link" type="text" readonly spellcheck="false">
      <div class="link-actions"><button type="button" id="copy-link">Copy link</button><a id="open-link">Open link</a></div>
      <p id="link-status" role="status"></p>
    </div>
  </form>
</section>`;

export function productLanding(locale) {
  const sv = locale === "sv";
  const other = sv ? "en" : "sv";
  return `<section id="product-landing">
    <h1>${sv ? "Kom igång med" : "Get started with"} {{product_name}}</h1>
    <p>${sv ? "Välj AI-klienten du vill ansluta till {{service_name}}." : "Choose the AI client you want to connect to {{service_name}}."}</p>
    <ul class="client-list">${clients.map(([slug, name]) => `<li><a href="${slug}.html" data-client="${slug}">${name}<span aria-hidden="true">→</span></a></li>`).join("")}</ul>
    <p><a href="../${other}/index.html" data-language="${other}" lang="${other}" hreflang="${other}">${sv ? "English" : "Svenska"}</a></p>
  </section>`;
}
