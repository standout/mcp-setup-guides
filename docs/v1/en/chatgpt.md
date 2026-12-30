# Connect {{product_name}} to ChatGPT

Connect {{product_name}} using the server address below. The connection runs in the cloud and uses your own account. You do not need to install a local MCP server.

```text
{{mcp_url}}
```

Follow the steps to add a custom remote MCP connection by URL. This guide assumes your server uses OAuth and supports the automatic discovery and registration required by the AI client.

## Prepare your account

Open [{{product_name}}]({{app_url}}) and check that you have access to {{service_name}} and are ready to authenticate and authorize the connection.

## Account requirements

Use ChatGPT in a browser. OpenAI documents custom MCP connections with read/fetch access for Pro and full MCP support for Business and Enterprise/Edu. Do not assume every personal plan has the same access. If the option is missing, check the current account requirements in the sources below.

Only admins and owners can create and publish custom connections in Business. Enterprise/Edu admins can also authorize selected members to create connections. Only admins and owners publish for the workspace.

## Connect your own account

1. Open [ChatGPT Plugins](https://chatgpt.com/plugins). Check that you have selected the correct account or workspace.
2. Select **Add → Add custom MCP server**.
3. Enter `{{product_name}}` under **Name**. Under **Connection**, choose **Server URL** and enter `{{mcp_url}}`.
4. Keep **OAuth** under **Authentication**. Use automatic client registration if supported by your server. If **Advanced OAuth settings** requests a scope, follow your service's instructions.
5. Review the warning, select **I understand and want to continue**, and choose **Create as a plugin**. Complete sign-in when prompted.
6. Review the discovered tools and install the plugin. Start a new conversation and select it by typing `@`.

The current Plugins flow does not require enabling Developer Mode first.

## Business and Enterprise/Edu

### For the administrator

1. Open [Admin Console](https://admin.openai.com) and select the correct workspace. Open **Plugins → Add → Create MCP plugin**.
2. Enter `{{product_name}}` under **Custom name**. Under **Connection**, choose **Server URL** and enter `{{mcp_url}}` in **MCP server URL**. Keep **OAuth** under **Authentication** and use automatic client registration if supported by your server.
3. Review the warning, select **I understand and want to continue**, and choose **Create**. Complete any sign-in with your own {{product_name}} account.
4. Open the plugin's admin page, review its **Read tools** and **Write tools**, and test the connection using the check below. If the plugin is marked **Private**, select **Publish** when it is ready for your team and follow the review steps shown.
5. Open **Plugin actions → Share plugin** and check **Who has access**. For the whole team, choose **Visible in workspace directory**; the option includes your workspace's name. For a limited audience, use **Only those invited** and **Add people or groups**. **Anyone in this workspace with the link** provides access through the plugin link without listing it in the directory. Save the change if prompted.
6. Check that the plugin is **Enabled**. Under **Availability → Workspace default**, choose **Available** for members to install it themselves, or **Installed** for installation by default. Installation does not replace each member's own {{product_name}} sign-in.

Already created the plugin through your own account in the workspace? Open it in [Plugins](https://chatgpt.com/plugins) and select **More actions → Manage for workspace** to go directly to its admin page. Continue from step 4.

Enterprise/Edu can additionally control creation, installation, and app access through role-based permissions. Review the allowed tools and any role restrictions in your workspace.

Publishing and sharing here apply to your workspace. They do not add {{product_name}} to OpenAI's public marketplace.

### For the member

1. Select the correct workspace in ChatGPT and open [Plugins](https://chatgpt.com/plugins).
2. Select the tab with your workspace's name and open {{product_name}}, or use the administrator's link if the plugin is shared with a limited audience.
3. Install the plugin if it is not already installed. Complete your own {{product_name}} sign-in when connecting the app.
4. Start a new conversation and select the plugin with `@`. Run the check below.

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

- [OpenAI: custom MCP connections and workspace permissions](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)
- [OpenAI: connect and test your plugin](https://developers.openai.com/plugins/deploy/connect-chatgpt)
- [OpenAI: admin controls for plugins and apps](https://help.openai.com/en/articles/11509118-admin-controls-security-and-compliance-for-plugins-and-apps)
- [OpenAI: share and publish workspace plugins](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)
