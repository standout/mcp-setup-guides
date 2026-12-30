# MCP setup guides

Reusable Swedish and English instructions for adding a remote OAuth MCP server to ChatGPT, Claude, Microsoft 365 Copilot, Cursor or Grok. The guides cover individual installation, organizational sharing, authentication and safe read-only verification. They do not describe service-specific account creation, licensing, data models or permissions.

## Published formats (v1)

Base URL: https://standout.github.io/mcp-setup-guides/

- Markdown: `v1/{locale}/{provider}.md` (raw UTF-8 template supplied as a static file).
- HTML: `v1/{locale}/{provider}.html` (static page, optionally personalized with query parameters).
- Locales: `en`, `sv`.
- Providers: `chatgpt`, `claude`, `copilot`, `cursor`, `grok` (Copilot means Microsoft 365 Copilot, not GitHub Copilot).

The four exact placeholders and matching HTML query keys are:

| Markdown placeholder | HTML key | Example public value |
| --- | --- | --- |
| `{{product_name}}` | `product_name` | Example MCP |
| `{{service_name}}` | `service_name` | Example |
| `{{app_url}}` | `app_url` | https://example.com/account |
| `{{mcp_url}}` | `mcp_url` | https://example.com/mcp |

For example, construct a branded link using JavaScript:

```js
const guide = new URL("https://standout.github.io/mcp-setup-guides/v1/sv/claude.html");
guide.search = new URLSearchParams({
  product_name: "Example MCP",
  service_name: "Example",
  app_url: "https://example.com/account",
  mcp_url: "https://example.com/mcp"
});
console.log(guide.href);
```

All parameters are optional for previewing a guide; supply all four for a complete installation guide. HTML accepts only absolute HTTPS URLs without embedded credentials, renders names as text, escapes strings within the Cursor JSON example and disables the app link if its value is missing or invalid. Invalid/duplicate parameters are ignored and reported. Unknown parameters are ignored. No credentials, OAuth client IDs/secrets, tokens, private endpoints or personal information should be passed in URLs; query strings may appear in browser history or server logs. There are no tracking scripts, external assets or runtime requests to the configured MCP server.

The Markdown file is a literal template, not an interpolation endpoint. Consumers fetch the file and substitute the four placeholders locally. Use context-appropriate escaping (Markdown text, link destinations, and JSON string literals), validate URLs, disable raw HTML, and sanitize rendered HTML. Add service-specific preparation/verification steps separately if required; OAuth scope names are service-specific and intentionally not included as template parameters.

## Development

Requires Node.js 26 and npm.

```sh
npm ci
npm test
npm run build
```

Edit both Swedish and English versions in `guides/{locale}/{provider}.md`; those files are the only content source. The build outputs equivalent Markdown and HTML into `dist/v1/`, with a static index and local assets. GitHub Pages publishes the generated `docs/` directory on the default branch. Run `npm run prepare-pages` before committing a guide change; this tests and copies the generated artifact to `docs/`. Do not edit the generated files directly. The optional GitHub Actions workflow in `examples/pages.yml` can replace branch-based publishing when workflow administration is available. The versioned URLs and the four placeholder names constitute the integration contract; incompatible changes should use a new version path.

When provider instructions change, verify the linked official documentation and update the two language versions together. Keep the provider's end-user and administrator setup distinct.
