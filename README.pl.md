# predok-plugin

[Українська](README.md) · [English](README.en.md) · **Polski**

Otwarty plugin [predok.ai](https://predok.ai) dla agentów AI (Claude Code i
innych środowisk), który pomaga badać drzewo genealogiczne i odnajdywać
przodków żyjących na terenie dzisiejszej Ukrainy i regionów sąsiednich.

## Zawartość

| Komponent | Do czego służy |
|-----------|----------------|
| **Skill `predok`** | Metodyka badań genealogicznych. Metodyka jest w samym skillu (`skills/predok/references/`, po angielsku) i aktualizuje się automatycznie przy każdej zmianie bazy wiedzy predok.ai ([angielska](https://predok.ai/en/w/), [ukraińska](https://predok.ai/uk/w/)). Agent odpowiada po polsku. |
| **Skill `auto-rodovid`** (Autorodowód) | Buduje możliwie najpełniejsze drzewo przodków osoby z ziem ukraińskich: gałąź po gałęzi, pokolenie po pokoleniu. Szuka w bazie Predok, ustala potrzebne jednostki archiwalne, bierze gotowe odczyty z Supriahy albo czyta skany za pomocą [Nyshporki](https://predok.ai/en/w/reading-scans), zapisuje znaleziska w banku [Imennyka](https://github.com/solvek/imennyk) i oznacza pewność każdego powiązania. Szuka też wspólnych przodków dwóch osób. Nyshporka i Imennyk to osobne programy; skill działa też bez nich, ale rękopisy czyta wolniej. |
| **Serwer MCP `predok`** | Serwer `https://api.predok.ai/mcp`, instalowany razem z pluginem, daje agentowi dostęp do bazy Predok: osoby, zdarzenia, miejscowości, nazwiska, źródła archiwalne z sygnaturami i skanami. Agent szuka w niej zapisów. |

## Instalacja

Najprościej: daj swojemu asystentowi AI (agentowi w terminalu albo czatowi w ChatGPT, Claude, Gemini) ten prompt, a sam zainstaluje wszystko albo poprowadzi cię krok po kroku:

```
Zainstaluj Predok według instrukcji na https://predok.ai/install
```

Logowanie kontem Google należy do ciebie: asystent podpowie, co zrobić. Te same kroki ręcznie są poniżej.

### Claude Code

W sesji Claude Code:

```
/plugin marketplace add solvek/predok
/plugin install predok-plugin@predok
```

Drugie polecenie otwiera panel pluginu, w którym wybierasz, **dla kogo** go
zainstalować:

| Opcja | Gdzie działa | Gdzie jest zapisany |
|-------|--------------|---------------------|
| **Install for you** (user) | we wszystkich Twoich projektach na tym komputerze | `~/.claude/settings.json` |
| **Install for all collaborators on this repository** (project) | w tym repozytorium, dla wszystkich, którzy nad nim pracują | `.claude/settings.json` (commitowany do git) |
| **Install for you, in this repo only** (local) | tylko w tym folderze i tylko dla Ciebie | `.claude/settings.local.json` |

Aby plugin działał tylko w jednym folderze, uruchom w nim Claude Code i wybierz
**local** (lub **project**). To samo z terminala:

```bash
claude plugin marketplace add solvek/predok
claude plugin install predok-plugin@predok --scope local
```

Sam marketplace (`marketplace add`) to tylko katalog: niczego nie włącza,
dopóki nie zainstalujesz pluginu.

Serwer pluginu nie jest wczytywany od razu: wykonaj `/reload-plugins` (albo
uruchom Claude Code ponownie), inaczej `/mcp` go nie pokaże.

### Gemini CLI

```bash
gemini extensions install https://github.com/solvek/predok --consent
```

Flaga `--consent` pomija pytanie o potwierdzenie.

### Antigravity

```bash
agy plugin install https://github.com/solvek/predok
```

Polecenie instaluje skille i serwer MCP razem, dla Antigravity CLI i aplikacji
Antigravity.

### Codex

Repozytorium jest też pluginem Codex: skill i serwer MCP instalują się razem.

```bash
codex plugin marketplace add solvek/predok
codex plugin add predok-plugin@predok
```

Albo otwórz katalog pluginów (**Plugins**) w Codex, wybierz marketplace
**Predok** i zainstaluj **predok-plugin**. Aby włączyć lub wyłączyć plugin
tylko dla jednego repozytorium, dodaj do jego `.codex/config.toml`:

```toml
[plugins."predok-plugin@predok"]
enabled = true
```

**Bez pluginu, ręcznie:**

1. Serwer MCP — poleceniami (zapisują do `~/.codex/config.toml`):

   ```bash
   codex mcp add predok --url https://api.predok.ai/mcp
   codex mcp login predok
   ```

   lub ręcznie w `~/.codex/config.toml`:

   ```toml
   [mcp_servers.predok]
   url = "https://api.predok.ai/mcp"
   ```

2. Skill — skopiuj folder `skills/predok` do `~/.agents/skills/`
   (wszystkie projekty) lub do `.agents/skills/` w katalogu głównym
   repozytorium.

### OpenCode

W OpenCode V2 repozytorium jest też wtyczką: serwer i skill instaluje się
jednym poleceniem.

```bash
opencode plugin add github:solvek/predok
```

Albo ręcznie w `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["github:solvek/predok"]
}
```

Jeśli serwer `predok` lub skill `predok` masz już skonfigurowane ręcznie,
wtyczka ich nie zmienia.

Bez wtyczki (oraz w OpenCode V1):

1. Serwer MCP — polecenie w folderze projektu (zapis do konfiguracji projektu)
   lub z `--global` (wszystkie projekty):

   ```bash
   opencode mcp add predok --global --url https://api.predok.ai/mcp
   ```

   lub ręcznie w `~/.config/opencode/opencode.json` (globalnie) albo
   `opencode.json` w katalogu głównym projektu:

   ```json
   {
     "$schema": "https://opencode.ai/config.json",
     "mcp": {
       "servers": {
         "predok": { "type": "remote", "url": "https://api.predok.ai/mcp" }
       }
     }
   }
   ```

   W starszych wersjach OpenCode serwer wpisuje się bezpośrednio w `mcp`, bez
   `servers`.

2. Skill — skopiuj folder `skills/predok` do `~/.config/opencode/skills/`
   (wszystkie projekty) lub do `.opencode/skills/` w katalogu głównym projektu.

### Cursor

1. Serwer MCP — plik `~/.cursor/mcp.json` (wszystkie projekty) lub
   `.cursor/mcp.json` w katalogu głównym projektu (tylko ten projekt):

   ```json
   {
     "mcpServers": {
       "predok": { "url": "https://api.predok.ai/mcp" }
     }
   }
   ```

2. Skill — dodaj treść `skills/predok/SKILL.md` jako regułę w
   `.cursor/rules/` projektu, a foldery `references/` (metodykę), `guides/` i
   `scripts/` z `skills/predok/` połóż obok, aby ścieżki prowadziły do plików.

### Claude (aplikacja i claude.ai)

Dodaj Predok jako konektor: **Settings → Connectors → Add custom connector**,
URL `https://api.predok.ai/mcp`. Instrukcja krok po kroku (po angielsku):
[predok.ai/en/help/connector](https://predok.ai/en/help/connector).

### Inne środowiska

1. Dodaj serwer MCP `https://api.predok.ai/mcp` (transport Streamable HTTP) do
   pliku ustawień MCP swojego środowiska. Zwykle jest to JSON w takiej postaci —
   nazwę pliku i dokładny format sprawdź w dokumentacji środowiska:

   ```json
   {
     "mcpServers": {
       "predok": { "type": "http", "url": "https://api.predok.ai/mcp" }
     }
   }
   ```

2. Dodaj [`skills/predok/SKILL.md`](skills/predok/SKILL.md) jako
   skill, regułę lub instrukcję systemową, jeśli środowisko to obsługuje, razem
   z folderami `references/` (metodyka), `guides/` i `scripts/` z `skills/predok/` obok.

## Logowanie do Predok

Serwer MCP korzysta z OAuth: logujesz się kontem Google. Wyszukiwanie i odczyt są liczone w
jednostkach (units); zasady: <https://predok.ai/en/w/units>.

- **Claude Code:** `/mcp` → `plugin:predok-plugin:predok` (lub `predok`, jeśli
  serwer dodano bezpośrednio) → **Authenticate**, zaloguj się w przeglądarce i
  wróć do terminala.
- **Gemini CLI:** `/mcp auth predok`.
- **Antigravity:** w CLI `/mcp` → `predok-plugin_predok` → **Authenticate**; w
  aplikacji logowanie otworzy się w przeglądarce, gdy plugin pierwszy raz połączy się z serwerem.
- **Codex:** `codex mcp login predok`.
- **OpenCode:** `/mcps` → `predok` lub `opencode mcp auth predok`.
- **Inne środowiska:** [instrukcja podłączenia](https://predok.ai/en/help/agents) (po angielsku).

Jeśli zapomnisz, skill sam podpowie, co zrobić, gdy serwer poprosi o logowanie.

## Użycie

Opisz agentowi, co wiesz o swoich przodkach i czego szukasz, na przykład:

> Mój pradziadek Iwan Kowal urodził się około 1890 roku we wsi na Wołyniu.
> Od czego zacząć?

Agent przeczyta odpowiednie rozdziały metodyki, przygotuje plan poszukiwań i
zaproponuje źródła, archiwa oraz zasoby internetowe z odnośnikami do
predok.ai.

Aby agent sam rozbudowywał całe drzewo, a nie odpowiadał na jedno pytanie, przywołaj skill `auto-rodovid`:

> Zbuduj moje drzewo przodków metodą auto-rodovid. Oto co już wiem: …

## Struktura repozytorium

```
.claude-plugin/
  plugin.json        manifest pluginu Claude Code
  marketplace.json   marketplace dla /plugin marketplace add
.mcp.json            konfiguracja serwera MCP predok.ai
gemini-extension.json  manifest rozszerzenia Gemini CLI
.antigravity-plugin/  manifest pluginu Antigravity i README dla jego marketplace
mcp_config.json      konfiguracja serwera MCP dla Antigravity
plugin.json, mcp.json  manifest pluginu Codex (Agent Plugins)
.agents/plugins/
  marketplace.json   marketplace dla codex plugin marketplace add
skills/predok/SKILL.md  skill: jak pracować
skills/predok/references/  metodyka (angielska baza wiedzy predok.ai); generowana, nie edytować ręcznie
skills/predok/guides/  zasady, które skill otwiera w razie potrzeby (`fan-chart.md`: wykres wiarygodności)
skills/predok/assets/AGENTS.md  szablon instrukcji dla folderu badacza (skill proponuje go w nowym projekcie)
skills/predok/scripts/fan-chart/  skrypty wykresu wachlarzowego wiarygodności (Node: `render.mjs`, `from-glx.mjs`, `weigh.mjs`)
skills/predok/scripts/scan-region/  skrypt pokazujący fragment skanu za cytowaniem (Node: `region.mjs`)
skills/auto-rodovid/  skill autorodowodu: jak pracować, niuanse (`references/nuances.md`), tabela .xlsx jako tekst (`scripts/xlsx-dump.mjs`), ikona
docs/                dokumenty wewnętrzne
scripts/build-skill-zip.sh  buduje dist/predok-skill.zip ze skillem dla Claude.ai i MCP oraz dist/predok-plugin-openai.zip z całym pluginem dla katalogu OpenAI
.github/workflows/   package.yml — budowanie archiwów i ruchome wydanie `skill`; release.yml — wydanie na tag wersji
```

Każdy push do `main` aktualizuje wydanie `skill`: archiwa
`https://github.com/solvek/predok/releases/download/skill/predok-skill.zip` (skill) i `predok-plugin-openai.zip`
(cały plugin ze skillem bez strony o przeglądarce Chrome, którą odrzuca skan OpenAI, i z serwerem MCP) zawsze
odpowiadają `main`. Serwer MCP predok.ai pobiera stamtąd skill, katalog pluginów OpenAI — plugin. Gdy wersja z `plugin.json` nie ma jeszcze
tagu, ten sam workflow taguje commit i tworzy wydanie tej wersji (Latest): aby wydać wersję, wystarczy
podnieść ją w manifestach (`scripts/check-versions.sh`) i wypchnąć do `main`.

## Współpraca

Uwagi do samej metodyki zgłaszaj na [predok.ai](https://predok.ai). Uwagi do
pluginu — przez issues i pull requesty w tym repozytorium. Głównym językiem
projektu jest ukraiński.

## Licencja

[MIT](LICENSE)
