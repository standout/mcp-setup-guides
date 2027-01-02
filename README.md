# MCP setup guides

Reusable Swedish and English instructions for adding a remote OAuth MCP server to ChatGPT, Claude, Microsoft 365 Copilot, Cursor or Grok. The guides cover individual installation, organizational sharing, authentication and safe read-only verification. They do not describe service-specific account creation, licensing, data models or permissions.

## License

The project's original code and guides are available under the [MIT License](LICENSE), including for commercial use and modification. Standout's logos and brand identifiers are excluded; see [license scope and brand permissions](LICENSE-SCOPE.txt). Third-party materials retain their own licenses. The published build includes both notices, and redistributions must retain the applicable notices.

Contributions intentionally submitted for inclusion in the project are licensed under the same MIT terms for code and guides; contributors retain copyright in their own contributions.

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

Edit both Swedish and English versions in `guides/{locale}/{provider}.md`; those files are the only content source. The build outputs equivalent Markdown and HTML into `dist/v1/`, with a static index and local assets. GitHub Actions runs tests and builds the static artifact on each pull request and push. On the main branch it uploads the artifact and deploys it to GitHub Pages; generated files are not committed. The Pages source is configured to GitHub Actions. The versioned URLs and the four placeholder names constitute the integration contract; incompatible changes should use a new version path.

When provider instructions change, verify the linked official documentation and update the two language versions together. Keep the provider's end-user and administrator setup distinct.

## Contributing

Help keep the guides useful as AI clients change. From any HTML guide, use **Suggest an edit** to propose a change to that exact Markdown source, or **Report an issue** for a step that needs attention. Contributions to both language versions are particularly welcome.

- Check the current provider's official documentation and verify the steps.
- Edit the Markdown source, not generated HTML; keep the four placeholders and their escaping rules intact.
- Use only fictional examples. Never include credentials, private URLs or customer information.
- Run `npm ci --ignore-scripts` and `npm test` before opening a pull request.

The shared HTML shell and styles live in `scripts/build.mjs` and `assets/guide.css`. The Standout palette comes from [Standout's website](https://www.standout.se/). Both logo variants use the original [three-color SVG](https://www.standout.se/images/standout-logo-color.svg); only the wordmark changes from ink to white in dark mode, with the three symbol colors unchanged. Outfit is distributed under the [SIL Open Font License](assets/OFL-Outfit.txt), and the GitHub mark is from [Primer Octicons](https://github.com/primer/octicons), with its [MIT license](assets/LICENSE-Octicons.txt). These assets are served locally with the built site. The Markdown endpoints are unchanged.
