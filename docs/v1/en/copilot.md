# Connect {{product_name}} to Microsoft 365 Copilot

Connect {{product_name}} using the server address below. The connection runs in the cloud and uses your own account. You do not need to install a local MCP server.

```text
{{mcp_url}}
```

Follow the steps to add a custom remote MCP connection by URL. This guide assumes your server uses OAuth and supports the automatic discovery and registration required by the AI client.

## Prepare your account

Open [{{product_name}}]({{app_url}}) and check that you have access to {{service_name}} and are ready to authenticate and authorize the connection.

## Account requirements

This guide covers Microsoft 365 Copilot with an agent created in Copilot Studio. You need a work or school account, access to a Copilot Studio environment, and permission to create an agent. Your organization's licenses, capacity, and admin policies determine who can use it.

Your own account here means your individual organizational account. This guide does not describe installation on a personal consumer account or in GitHub Copilot. If your organization already has a {{product_name}} agent, go directly to the member instructions.

## Create and connect your agent

1. Open [Copilot Studio](https://copilotstudio.microsoft.com), select the correct environment, and create an agent named `{{product_name}}`.
2. Open the agent's tools and choose **Tools → Add a tool → New tool → Model Context Protocol**.
3. Enter `{{product_name}}` as the server name and `{{mcp_url}}` as the server URL. Describe the server as access to {{service_name}}.
4. Choose **OAuth 2.0** and **Dynamic discovery**. Create the connection and continue. This requires a server that supports dynamic OAuth discovery and registration.
5. Create a connection, sign in to {{product_name}}, and add the MCP tool to the agent.
6. Check tool authentication: choose **End user** so each person uses their own account. Do not use the maker's shared sign-in for end-user access.
7. Try the agent in Copilot Studio's test panel using the verification prompt below.

## Use the agent on your own account

1. Publish the agent at least once.
2. Open channel settings for Teams and Microsoft Copilot. Enable the option to make the agent available in Microsoft Copilot, then add the channel.
3. Use the channel's installation option to install the agent for yourself.
4. Open Microsoft 365 Copilot, select the agent, and complete your own {{product_name}} sign-in when prompted.

## Share with your team or organization

### For the maker and administrator

1. Give the intended users or groups access to the agent.
2. Open the channel's **Availability options**. Share with authorized users through an installation link or the option for teammates and shared users.
3. For wider distribution, choose the organization-wide option and submit the agent for internal administrator review.

Publishing an agent does not automatically give everyone access. Both sharing and organizational app policies must allow the user. Distribution stays within your organization and does not require {{product_name}} to be listed in Microsoft's public marketplace.

### For the member

Install the agent using the link or your organization's internal agent catalog. Open the agent in Microsoft 365 Copilot and connect your own {{product_name}} account when prompted.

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

- [Microsoft: connect an existing MCP server](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent)
- [Microsoft: tools and end-user authentication](https://learn.microsoft.com/en-us/microsoft-copilot-studio/copilot-plugins-enable-admin)
- [Microsoft: publish and share in Microsoft 365](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams)
