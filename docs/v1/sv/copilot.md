# Anslut {{product_name}} till Microsoft 365 Copilot

Anslut {{product_name}} med serveradressen nedan. Anslutningen körs i molnet och använder ditt eget konto. Du behöver inte installera någon lokal MCP-server.

```text
{{mcp_url}}
```

Följ stegen för att lägga till en egen fjärranslutning med URL. Guiden förutsätter att din server använder OAuth och stöder den automatiska upptäckt och registrering som AI-klienten kräver.

## Förbered ditt konto

Öppna [{{product_name}}]({{app_url}}) och kontrollera att du har åtkomst till {{service_name}} och kan logga in och godkänna anslutningen.

## Kontokrav

Den här guiden gäller Microsoft 365 Copilot med en agent skapad i Copilot Studio. Du behöver ett arbets- eller skolkonto, tillgång till en Copilot Studio-miljö och behörighet att skapa agenten. Organisationens licenser, kapacitet och administratörspolicyer avgör vilka användare som kan använda den.

Eget konto betyder här din egen användare i organisationen. Guiden beskriver inte en installation på ett privat konsumentkonto eller i GitHub Copilot. Om organisationen redan har en agent för {{product_name}}, gå direkt till medlemsinstruktionen.

## Skapa och anslut din agent

1. Öppna [Copilot Studio](https://copilotstudio.microsoft.com), välj rätt miljö och skapa en agent med namnet `{{product_name}}`.
2. Öppna agentens verktyg och välj **Tools → Add a tool → New tool → Model Context Protocol**.
3. Ange `{{product_name}}` som servernamn och `{{mcp_url}}` som serveradress. Beskriv servern som åtkomst till {{service_name}}.
4. Välj **OAuth 2.0** och **Dynamic discovery**. Skapa anslutningen och fortsätt. Detta förutsätter att servern stöder dynamisk OAuth-upptäckt och registrering.
5. Skapa en anslutning, logga in hos {{product_name}} och lägg till MCP-verktyget i agenten.
6. Kontrollera verktygets autentisering: välj **End user**. Då använder varje person sitt eget konto. Använd inte agentbyggarens delade inloggning för slutanvändarens åtkomst.
7. Prova agenten i Copilot Studios testpanel med verifieringsfrågan längre ned.

## Använd agenten på ditt eget konto

1. Publicera agenten minst en gång.
2. Öppna kanalinställningarna för Teams och Microsoft Copilot. Aktivera alternativet att göra agenten tillgänglig i Microsoft Copilot och lägg till kanalen.
3. Använd kanalens installationsalternativ för att installera agenten för dig själv.
4. Öppna Microsoft 365 Copilot, välj agenten och slutför din egen inloggning hos {{product_name}} när den efterfrågas.

## Dela med teamet eller organisationen

### För agentbyggaren och administratören

1. Ge avsedda användare eller grupper åtkomst till agenten.
2. Öppna kanalens **Availability options**. Dela med de användare som har åtkomst via installationslänk eller alternativet för teammedlemmar och delade användare.
3. För bred organisationsdistribution väljer du alternativet att visa agenten för organisationen och skickar den till intern administratörsgranskning.

Att publicera agenten ger inte automatiskt alla i organisationen åtkomst. Både delning och organisationens appregler måste tillåta användaren. Distributionen sker inom er organisation och kräver inte att {{product_name}} finns på Microsofts publika marknadsplats.

### För medlemmen

Installera agenten från länken eller organisationens interna agentkatalog. Öppna agenten i Microsoft 365 Copilot och anslut ditt eget konto hos {{product_name}} när inloggningsrutan visas.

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

- [Microsoft: connect an existing MCP server](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent)
- [Microsoft: tools and end-user authentication](https://learn.microsoft.com/en-us/microsoft-copilot-studio/copilot-plugins-enable-admin)
- [Microsoft: publish and share in Microsoft 365](https://learn.microsoft.com/en-us/microsoft-copilot-studio/publication-add-bot-to-microsoft-teams)
