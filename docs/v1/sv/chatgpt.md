# Anslut {{product_name}} till ChatGPT

Anslut {{product_name}} med serveradressen nedan. Anslutningen körs i molnet och använder ditt eget konto. Du behöver inte installera någon lokal MCP-server.

```text
{{mcp_url}}
```

Följ stegen för att lägga till en egen fjärranslutning med URL. Guiden förutsätter att din server använder OAuth och stöder den automatiska upptäckt och registrering som AI-klienten kräver.

## Förbered ditt konto

Öppna [{{product_name}}]({{app_url}}) och kontrollera att du har åtkomst till {{service_name}} och kan logga in och godkänna anslutningen.

## Kontokrav

Använd ChatGPT i webbläsaren. OpenAI dokumenterar egna MCP-anslutningar med läs-/hämtningsbehörighet för Pro och fullständigt MCP-stöd för Business och Enterprise/Edu. Utgå inte från att alla privata abonnemang har samma åtkomst. Om alternativet saknas, kontrollera aktuella kontokrav i källorna nedan.

I Business kan endast administratörer och ägare skapa och publicera egna anslutningar. I Enterprise/Edu kan administratören också ge utvalda medlemmar behörighet att skapa anslutningar. Endast administratörer och ägare publicerar för workspacet.

## Anslut på eget konto

1. Öppna [Pluginer i ChatGPT](https://chatgpt.com/plugins). Kontrollera att du har valt rätt konto eller arbetsyta.
2. Välj **Lägg till → Lägg till en anpassad MCP-server**.
3. Ange `{{product_name}}` i **Namn**. Under **Anslutning**, välj **Server-URL** och ange `{{mcp_url}}`.
4. Behåll **OAuth** under **Autentisering**. Använd automatisk klientregistrering om servern stöder den. Om ett scope efterfrågas under **Avancerade OAuth-inställningar**, följ tjänstens instruktioner.
5. Läs varningen, markera **Jag förstår och vill fortsätta** och välj **Skapa som en plugin**. Slutför inloggningen om du ombeds göra det.
6. Granska de upptäckta verktygen och installera pluginen. Starta en ny konversation och välj den genom att skriva `@`.

Det aktuella Pluginer-flödet kräver inte att Developer Mode aktiveras först.

## Business och Enterprise/Edu

### För administratören

1. Öppna [Admin Console](https://admin.openai.com) och välj rätt arbetsyta. Öppna **Pluginer → Lägg till → Skapa MCP-plugin**.
2. Ange `{{product_name}}` i **Eget namn**. Under **Anslutning**, välj **Server-URL** och ange `{{mcp_url}}` i **URL till MCP-server**. Behåll **OAuth** under **Autentisering** och använd automatisk klientregistrering om servern stöder den.
3. Läs varningen, markera **Jag förstår och vill fortsätta** och välj **Skapa**. Slutför eventuell inloggning med ditt eget konto hos {{product_name}}.
4. Öppna pluginens adminsida, granska **Läsverktyg** och **Skrivverktyg** och prova anslutningen enligt kontrollen nedan. Om pluginen visas som **Privat**, välj **Publicera** när den är redo för teamet och följ granskningsstegen som visas.
5. Öppna **Pluginåtgärder → Dela plugin** och kontrollera **Vem som har åtkomst**. För hela teamet väljer du **Synlig i katalogen för [arbetsytans namn]**. För en begränsad målgrupp använder du **Endast inbjudna** och **Lägg till personer eller grupper**. Alternativet **Alla i den här arbetsytan som har länken** ger åtkomst via pluginens länk utan att lista den i katalogen. Spara ändringen om dialogen ber om det.
6. Kontrollera att pluginen är **Aktiverad**. Under **Tillgänglighet → Arbetsytans standardinställning** väljer du **Tillgänglig** om medlemmarna ska installera själva, eller **Installerad** för installation som standard. Installation ersätter inte medlemmens egen inloggning hos {{product_name}}.

Har du redan skapat pluginen via ditt eget konto i arbetsytan? Öppna den i [Pluginer](https://chatgpt.com/plugins) och välj **Fler åtgärder → Hantera för arbetsytan** för att komma direkt till adminsidan. Fortsätt från steg 4.

Enterprise/Edu kan dessutom styra skapande, installation och appåtkomst med rollbaserade behörigheter. Granska tillåtna verktyg och eventuella rollbegränsningar i er arbetsyta.

Publicering och delning här gäller er arbetsyta. Det lägger inte till {{product_name}} i OpenAI:s publika marknadsplats.

### För medlemmen

1. Välj rätt arbetsyta i ChatGPT och öppna [Pluginer](https://chatgpt.com/plugins).
2. Välj fliken med arbetsytans namn och öppna {{product_name}}, eller använd länken från administratören om pluginen bara delas med en begränsad målgrupp.
3. Installera pluginen om den inte redan är installerad. Slutför din egen inloggning hos {{product_name}} när du ansluter appen.
4. Starta en ny konversation och välj pluginen med `@`. Gör kontrollen nedan.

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

- [OpenAI: custom MCP connections and workspace permissions](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt)
- [OpenAI: connect and test your plugin](https://developers.openai.com/plugins/deploy/connect-chatgpt)
- [OpenAI: admin controls for plugins and apps](https://help.openai.com/en/articles/11509118-admin-controls-security-and-compliance-for-plugins-and-apps)
- [OpenAI: share and publish workspace plugins](https://help.openai.com/en/articles/20001256-plugins-in-chatgpt)
