# Connect {{product_name}} to Claude

Connect {{product_name}} using the server address below. The connection runs in the cloud and uses your own account. You do not need to install a local MCP server.

```text
{{mcp_url}}
```

Follow the steps to add a custom remote MCP connection by URL. This guide assumes your server uses OAuth and supports the automatic discovery and registration required by the AI client.

## Prepare your account

Open [{{product_name}}]({{app_url}}) and check that you have access to {{service_name}} and are ready to authenticate and authorize the connection.

## Account requirements

Claude documents custom remote connectors for Free, Pro, Max, Ultra, Team, and Enterprise. Free is limited to one custom connector. Set it up in a browser; the web connector reaches the server from Claude's cloud even when you later use Claude Desktop.

## Connect your own account

1. Sign in to [Claude](https://claude.ai) and open **Customize → Connectors**.
2. Select **Add → Custom → Web**.
3. Enter `{{product_name}}` as the name and `{{mcp_url}}` as the server URL. Continue to authentication settings.
4. Choose **Sign in now**. Under **OAuth client**, choose **Register automatically**. Use this option if the server supports automatic client registration.
5. Add the connector and complete {{product_name}} sign-in. Follow the normal OAuth sign-in flow.
6. In a conversation, open the plus menu and enable the connector if it is not already active.

## Team and Enterprise

### For the owner

1. An **Owner** or **Primary Owner** opens the organization's connector settings.
2. Add a custom web connector with the same name, URL, and automatic OAuth registration described above.
3. Make it available to the organization and review any tool restrictions.

### For the member

Open your connectors in Claude, select the one your owner added, and sign in to {{product_name}}. Do not create a duplicate. Enable the connector in the conversation if needed.

Sharing the connection makes it available to the team. Each member still signs in and authorizes their own access. Sharing a connection does not automatically share an administrator's access.

## Check the connection

1. Complete sign-in and review the requested permissions on the service's authentication page. Return to the AI client. Seeing a list of tools does not by itself mean you are signed in.
2. Open a new conversation with the connection or agent enabled and choose an appropriate read-only tool. For example, ask it to retrieve a small piece of information from {{service_name}} without changing anything.
3. Check that the result matches the expected data and account. Do not approve a write operation just to test the connection.

## Troubleshooting

- **Connection missing:** check that you added the correct server URL and enabled the connection in the conversation. In a team, your administrator may need to make it available first.
- **Tools are visible, but sign-in is required:** reconnect through the AI client's authentication flow and complete the required authorization.
- **Unexpected or unavailable data:** open [{{product_name}}]({{app_url}}) and check the account and permissions. If needed, reconnect using the correct account.
- **Menu or permission missing:** check the AI client's current account requirements and ask your administrator to review access and allowed tools.

Never paste passwords, sign-in links, or access tokens into an AI chat. Complete authentication on the designated sign-in page.

## Sources

- [Claude: custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Claude: connectors and permissions](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
