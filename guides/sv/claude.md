# Anslut {{product_name}} till Claude

Anslut {{product_name}} med serveradressen nedan. Anslutningen körs i molnet och använder ditt eget konto. Du behöver inte installera någon lokal MCP-server.

```text
{{mcp_url}}
```

Följ stegen för att lägga till en egen fjärranslutning med URL. Guiden förutsätter att din server använder OAuth och stöder den automatiska upptäckt och registrering som AI-klienten kräver.

## Förbered ditt konto

Öppna [{{product_name}}]({{app_url}}) och kontrollera att du har åtkomst till {{service_name}} och kan logga in och godkänna anslutningen.

## Kontokrav

Claude dokumenterar egna fjärranslutningar för Free, Pro, Max, Ultra, Team och Enterprise. Free är begränsat till en egen anslutning. Använd webbläsaren för installationen; webbanslutningen når servern från Claudes moln även när du senare använder Claude Desktop.

## Anslut på eget konto

1. Logga in på [Claude](https://claude.ai) och öppna **Customize → Connectors**.
2. Välj **Add → Custom → Web**.
3. Ange `{{product_name}}` som namn och `{{mcp_url}}` som serveradress. Fortsätt till autentiseringsinställningarna.
4. Välj **Sign in now** för inloggning. Under **OAuth client** väljer du **Register automatically**. Använd detta alternativ om servern stöder automatisk klientregistrering.
5. Lägg till anslutningen och slutför inloggningen hos {{product_name}}. Följ det vanliga OAuth-inloggningsflödet.
6. I en konversation öppnar du plusmenyn och aktiverar anslutningen under anslutningarna om den inte redan är aktiv.

## Team och Enterprise

### För ägaren

1. En **Owner** eller **Primary Owner** öppnar organisationens inställningar och sidan för anslutningar.
2. Lägg till en egen webbanslutning med samma namn, URL och automatiska OAuth-registrering som ovan.
3. Gör anslutningen tillgänglig för organisationen och kontrollera eventuella begränsningar för verktyg.

### För medlemmen

Öppna dina anslutningar i Claude, välj den som ägaren har lagt till och logga in hos {{product_name}}. Skapa inte en dubblett. Aktivera anslutningen i konversationen vid behov.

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

- [Claude: custom connectors](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp)
- [Claude: connectors and permissions](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities)
