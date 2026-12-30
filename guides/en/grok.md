# Connect {{product_name}} to Grok

Connect {{product_name}} using the server address below. The connection runs in the cloud and uses your own account. You do not need to install a local MCP server.

```text
{{mcp_url}}
```

Follow the steps to add a custom remote MCP connection by URL. This guide assumes your server uses OAuth and supports the automatic discovery and registration required by the AI client.

## Prepare your account

Open [{{product_name}}]({{app_url}}) and check that you have access to {{service_name}} and are ready to authenticate and authorize the connection.

## Account requirements

Grok documents connectors for all Grok users. This guide covers Grok in a browser. On Business and Enterprise, an administrator must first add the connector for the team. This requires Team Read-Write permission.

## Connect your own account

1. Open [Grok Connectors](https://grok.com/connectors) with your own account.
2. Choose **New Connector → Custom**.
3. Enter `{{mcp_url}}` as the MCP server URL. If asked for a name, use `{{product_name}}`.
4. Complete the requested {{product_name}} OAuth sign-in and approve access.
5. Open a conversation and use the verification prompt below. Grok can use the connected server's tools when relevant to your question.

## Business and Enterprise

### For the administrator

1. Sign in to the [console](https://console.x.ai) and select the correct team.
2. Open **Grok Business → Connectors**.
3. Choose **Add Connector → Other** and enter `{{mcp_url}}`.
4. Complete any required authentication and check that the connector appears in the team's list.

### For the member

Open [Grok Connectors](https://grok.com/connectors) in the correct team, select the connector your administrator added, and connect your own {{product_name}} account. Do not create a duplicate. If the connector is missing, ask your administrator to check the team and permissions.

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

- [Grok: connectors](https://docs.x.ai/grok/connectors)
- [Grok: connector management for teams](https://docs.x.ai/grok/connector-management)
