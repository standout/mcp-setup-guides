# Connect {{product_name}} to Cursor

Connect {{product_name}} using the server address below. The connection runs in the cloud and uses your own account. You do not need to install a local MCP server.

```text
{{mcp_url}}
```

Follow the steps to add a custom remote MCP connection by URL. This guide assumes your server uses OAuth and supports the automatic discovery and registration required by the AI client.

## Prepare your account

Open [{{product_name}}]({{app_url}}) and check that you have access to {{service_name}} and are ready to authenticate and authorize the connection.

## Account requirements

Use a Cursor account with access to Cloud Agents and a configured agent environment. A team administrator must configure shared servers. Follow your organization's policies for allowed MCP servers.

The cloud setup below makes the connection available to Cloud Agents without keeping Cursor open on your computer. An editor-only configuration does not automatically become a cloud connection.

## Connect your Cloud Agents

1. Open [Cursor Agents](https://cursor.com/agents) and select the correct account or team.
2. Open the MCP menu and add a custom server.
3. Choose HTTP, enter `{{product_name}}` as the name, and use `{{mcp_url}}` as the URL.
4. Save and complete {{product_name}} OAuth sign-in when Cursor requests it. Use the automatic registration and sign-in flow when supported; do not add an access token to the guide.
5. Enable the server for your cloud agent and use the verification prompt below.

## Teams

### For the administrator

Open **Dashboard → Plugins & MCPs** and add a shared HTTP server with the same URL. Review team policies and tool restrictions. The server can also be linked to the team's internal marketplace for installation in the editor and other Cursor clients; this is separate from a public marketplace listing.

### For the member

Select the shared server in Cloud Agents and complete your own OAuth sign-in. OAuth is individual even for team servers. Do not create another server if your administrator has already made it available.

## Alternative: connect in the Cursor editor

For local editor use, add the following server to `~/.cursor/mcp.json` for your account, or the project's `.cursor/mcp.json` for that project:

```json
{
  "mcpServers": {
    "{{product_name}}": {
      "url": "{{mcp_url}}"
    }
  }
}
```

Merge the entry into the existing `mcpServers` section if the file already contains servers. Do not replace other connections. Open Cursor's MCP settings, enable the server, and complete sign-in. The MCP server itself still runs remotely, but this configuration applies to the editor and does not replace the cloud setup above.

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

- [Cursor: Cloud Agent capabilities](https://cursor.com/docs/cloud-agent/capabilities)
- [Cursor: MCP configuration and OAuth](https://cursor.com/docs/mcp)
