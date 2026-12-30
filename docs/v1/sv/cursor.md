# Anslut {{product_name}} till Cursor

Anslut {{product_name}} med serveradressen nedan. Anslutningen körs i molnet och använder ditt eget konto. Du behöver inte installera någon lokal MCP-server.

```text
{{mcp_url}}
```

Följ stegen för att lägga till en egen fjärranslutning med URL. Guiden förutsätter att din server använder OAuth och stöder den automatiska upptäckt och registrering som AI-klienten kräver.

## Förbered ditt konto

Öppna [{{product_name}}]({{app_url}}) och kontrollera att du har åtkomst till {{service_name}} och kan logga in och godkänna anslutningen.

## Kontokrav

Använd ett Cursor-konto med tillgång till Cloud Agents och en konfigurerad miljö för agenten. För delade servrar behöver en teamadministratör konfigurera anslutningen. Följ organisationens regler om tillåtna MCP-servrar.

Molnvägen nedan gör anslutningen tillgänglig för Cloud Agents utan att Cursor behöver vara öppet på din dator. En konfiguration som bara läggs i editorn blir inte automatiskt en molnanslutning.

## Anslut dina Cloud Agents

1. Öppna [Cursor Agents](https://cursor.com/agents) och välj rätt konto eller team.
2. Öppna MCP-menyn och lägg till en egen server.
3. Välj HTTP, ange namnet `{{product_name}}` och URL:en `{{mcp_url}}`.
4. Spara och slutför OAuth-inloggningen hos {{product_name}} när Cursor ber om den. Använd det automatiska registrerings- och inloggningsflödet om det stöds; lägg inte in någon åtkomsttoken i guiden.
5. Aktivera servern för din molnagent och använd verifieringsfrågan längre ned.

## Team

### För administratören

Öppna **Dashboard → Plugins & MCPs** och lägg till en delad HTTP-server med samma URL. Kontrollera teamets regler och verktygsbegränsningar. Servern kan också kopplas till teamets interna marketplace för installation i editorn och andra Cursor-klienter; det är skilt från en publik marknadsplatslistning.

### För medlemmen

Välj den delade servern i Cloud Agents och genomför din egen OAuth-inloggning. OAuth är individuell även för teamservrar. Skapa inte en separat server om administratören redan har gjort den tillgänglig.

## Alternativ: anslut i Cursor-editorn

För lokal användning av editorn kan du lägga till följande server i `~/.cursor/mcp.json` för ditt konto, eller i projektets `.cursor/mcp.json` för projektet:

```json
{
  "mcpServers": {
    "{{product_name}}": {
      "url": "{{mcp_url}}"
    }
  }
}
```

Lägg in posten i den befintliga `mcpServers`-sektionen om filen redan innehåller servrar. Ersätt inte andra anslutningar. Öppna MCP-inställningarna i Cursor, aktivera servern och slutför inloggningen. Även här körs själva MCP-servern på distans, men denna konfiguration gäller editorn och ersätter inte molninstallationen ovan.

Att dela anslutningen gör den tillgänglig för teamet. Varje medlem loggar ändå in och godkänner sin egen åtkomst. Delningen ger inte automatiskt åtkomst via administratörens konto.

## Kontrollera att anslutningen fungerar

1. Slutför inloggningen och granska de begärda behörigheterna på tjänstens inloggningssida. Återvänd till AI-klienten. Att verktyg syns betyder inte i sig att du är inloggad.
2. Öppna en ny konversation med anslutningen eller agenten aktiverad och välj ett lämpligt läsverktyg. Be till exempel om en liten uppgift från {{service_name}} utan att ändra någonting.
3. Kontrollera att resultatet stämmer med förväntade uppgifter och konto. Godkänn inte en skrivåtgärd bara för att testa anslutningen.

## Om något inte fungerar

- **Anslutningen saknas:** kontrollera att du har lagt till rätt serveradress och aktiverat anslutningen i konversationen. I ett team kan administratören först behöva göra den tillgänglig.
- **Verktyg syns, men inloggning krävs:** anslut på nytt via AI-klientens inloggningsflöde och godkänn åtkomsten.
- **Oväntade eller otillgängliga uppgifter:** öppna [{{product_name}}]({{app_url}}) och kontrollera konto och behörigheter. Anslut vid behov på nytt med rätt konto.
- **Du saknar rätt meny eller behörighet:** kontrollera AI-klientens aktuella kontokrav och be din administratör kontrollera åtkomst och tillåtna verktyg.

Klistra aldrig in lösenord, inloggningslänkar eller åtkomsttoken i AI-chatten. Slutför inloggningen på den avsedda inloggningssidan.

## Källor

- [Cursor: Cloud Agent capabilities](https://cursor.com/docs/cloud-agent/capabilities)
- [Cursor: MCP configuration and OAuth](https://cursor.com/docs/mcp)
