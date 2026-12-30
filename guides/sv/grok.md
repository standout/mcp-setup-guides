# Anslut {{product_name}} till Grok

Anslut {{product_name}} med serveradressen nedan. Anslutningen körs i molnet och använder ditt eget konto. Du behöver inte installera någon lokal MCP-server.

```text
{{mcp_url}}
```

Följ stegen för att lägga till en egen fjärranslutning med URL. Guiden förutsätter att din server använder OAuth och stöder den automatiska upptäckt och registrering som AI-klienten kräver.

## Förbered ditt konto

Öppna [{{product_name}}]({{app_url}}) och kontrollera att du har åtkomst till {{service_name}} och kan logga in och godkänna anslutningen.

## Kontokrav

Grok dokumenterar anslutningar för alla Grok-användare. Den här guiden gäller Grok i webbläsaren. På Business och Enterprise måste en administratör först lägga till anslutningen för teamet. Det kräver behörigheten Team Read-Write.

## Anslut på eget konto

1. Öppna [Grok Connectors](https://grok.com/connectors) med ditt eget konto.
2. Välj **New Connector → Custom**.
3. Ange `{{mcp_url}}` som MCP-serveradress. Om ett namn efterfrågas använder du `{{product_name}}`.
4. Slutför den begärda OAuth-inloggningen hos {{product_name}} och godkänn åtkomsten.
5. Öppna en konversation och använd verifieringsfrågan längre ned. Grok kan använda den anslutna serverns verktyg när de behövs för frågan.

## Business och Enterprise

### För administratören

1. Logga in i [konsolen](https://console.x.ai) och välj rätt team.
2. Öppna **Grok Business → Connectors**.
3. Välj **Add Connector → Other** och ange `{{mcp_url}}`.
4. Slutför eventuell autentisering och kontrollera att anslutningen finns i teamets lista.

### För medlemmen

Öppna [Grok Connectors](https://grok.com/connectors) i rätt team, välj anslutningen som administratören har lagt till och anslut ditt eget konto hos {{product_name}}. Skapa inte en dubblett. Om anslutningen saknas behöver administratören kontrollera team och behörigheter.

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

- [Grok: connectors](https://docs.x.ai/grok/connectors)
- [Grok: connector management for teams](https://docs.x.ai/grok/connector-management)
