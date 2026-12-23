# predok-plugin

**Українська** · [English](README.en.md) · [Polski](README.pl.md)

Відкритий плагін [predok.ai](https://predok.ai) для ШІ-агентів (Claude Code та
інших харнесів), який допомагає досліджувати родовід і шукати предків, що жили
на території сучасної України та суміжних регіонів.

## Що всередині

| Компонент | Що робить |
|-----------|-----------|
| **Скіл `predok`** | Методичка дослідження родоводу. Методичка лежить у самому скілі (`skills/predok/references/`, англійською) і оновлюється автоматично з кожною зміною бази знань [predok.ai/uk/w](https://predok.ai/uk/w/). |
| **Скіл `auto-rodovid`** (Автородовід) | Будує якомога повніше дерево предків людини з українських земель: гілка за гілкою, покоління за поколінням. Шукає в Предку, визначає потрібні архівні справи, бере вже прочитане із Супряги або читає скани з [Нишпоркою](https://predok.ai/uk/w/reading-scans), записує знайдене в банк [Іменника](https://github.com/solvek/imennyk) й позначає, наскільки певний кожен зв'язок. Також шукає спільних предків двох людей. Нишпорка та Іменник — окремі програми; без них скіл теж працює, але рукописи читає повільніше. |
| **MCP-сервер `predok`** | Сервер `https://api.predok.ai/mcp`, який встановлюється разом із плагіном і дає агенту доступ до бази Предка: люди, події, місця, прізвища, архівні джерела з шифрами й сканами. Агент шукає в ньому записи. |

## Встановлення

Найпростіше: віддай ШІ-асистентові (агенту в терміналі чи чату в ChatGPT, Claude, Gemini) цей промпт, і він сам встановить усе потрібне або крок за кроком проведе тебе:

```
Встанови Predok за інструкцією на https://predok.ai/install
```

Увійти через Google має ти сам: асистент підкаже, що зробити. Нижче ті самі кроки вручну.

### Claude Code

У сесії Claude Code:

```
/plugin marketplace add solvek/predok
/plugin install predok-plugin@predok
```

Друга команда відкриває панель плагіна, де треба обрати, **для кого** його
встановити:

| Варіант | Де діє | Куди записується |
|---------|--------|------------------|
| **Install for you** (user) | у всіх твоїх проєктах на цьому комп'ютері | `~/.claude/settings.json` |
| **Install for all collaborators on this repository** (project) | у цьому репозиторії для всіх, хто з ним працює | `.claude/settings.json` (комітиться в git) |
| **Install for you, in this repo only** (local) | лише в цій теці і лише для тебе | `.claude/settings.local.json` |

Щоб плагін працював тільки в одній теці, запусти Claude Code у ній і обери
**local** (або **project**). Те саме з терміналу:

```bash
claude plugin marketplace add solvek/predok
claude plugin install predok-plugin@predok --scope local
```

Сам маркетплейс (`marketplace add`) — це лише каталог: він нічого не вмикає,
доки плагін не встановлено.

Сервер плагіна підхоплюється не одразу: виконай `/reload-plugins` (або
перезапусти Claude Code), інакше `/mcp` його не покаже.

### Gemini CLI

```bash
gemini extensions install https://github.com/solvek/predok --consent
```

Прапорець `--consent` пропускає запит підтвердження.

### Antigravity

```bash
agy plugin install https://github.com/solvek/predok
```

Команда ставить скіли й MCP-сервер разом для Antigravity CLI і застосунку
Antigravity.

### Codex

Репозиторій — це також плагін Codex: скіл і MCP-сервер ставляться разом.

```bash
codex plugin marketplace add solvek/predok
codex plugin add predok-plugin@predok
```

Або відкрий каталог плагінів (**Plugins**) у Codex, обери маркетплейс
**Predok** і встанови **predok-plugin**. Щоб увімкнути чи вимкнути плагін лише
для одного репозиторію, додай у його `.codex/config.toml`:

```toml
[plugins."predok-plugin@predok"]
enabled = true
```

**Без плагіна, вручну:**

1. MCP-сервер — команди (записують у `~/.codex/config.toml`):

   ```bash
   codex mcp add predok --url https://api.predok.ai/mcp
   codex mcp login predok
   ```

   або вручну в `~/.codex/config.toml`:

   ```toml
   [mcp_servers.predok]
   url = "https://api.predok.ai/mcp"
   ```

2. Скіл — скопіюй теку `skills/predok` у `~/.agents/skills/` (для всіх
   проєктів) або в `.agents/skills/` у корені потрібного репозиторію.

### OpenCode

Для OpenCode V2 репозиторій — це також плагін: сервер і скіл ставляться
однією командою.

```bash
opencode plugin add github:solvek/predok
```

Або вручну в `~/.config/opencode/opencode.json`:

```json
{
  "$schema": "https://opencode.ai/config.json",
  "plugins": ["github:solvek/predok"]
}
```

Якщо сервер `predok` чи скіл `predok` у тебе вже налаштовані вручну, плагін
їх не чіпає.

Без плагіна (і в OpenCode V1):

1. MCP-сервер — команда в теці проєкту (запис у конфіг проєкту) або з
   `--global` (для всіх проєктів):

   ```bash
   opencode mcp add predok --global --url https://api.predok.ai/mcp
   ```

   або вручну в `~/.config/opencode/opencode.json` (глобально) чи
   `opencode.json` у корені проєкту:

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

   У старших версіях OpenCode сервер пишеться прямо в `mcp`, без `servers`.

2. Скіл — скопіюй теку `skills/predok` у `~/.config/opencode/skills/` (для всіх
   проєктів) або в `.opencode/skills/` у корені проєкту.

### Cursor

1. MCP-сервер — файл `~/.cursor/mcp.json` (для всіх проєктів) або
   `.cursor/mcp.json` у корені проєкту (лише для нього):

   ```json
   {
     "mcpServers": {
       "predok": { "url": "https://api.predok.ai/mcp" }
     }
   }
   ```

2. Скіл — додай вміст `skills/predok/SKILL.md` як правило в
   `.cursor/rules/` проєкту, а теки `references/` (методичку), `guides/` і
   `scripts/` зі `skills/predok/` поклади поруч, щоб шляхи з нього вели на файли.

### Claude (застосунок і claude.ai)

Додай Предок як конектор: **Settings → Connectors → Add custom connector**,
URL `https://api.predok.ai/mcp`. Покрокова інструкція —
[predok.ai/uk/help/connector](https://predok.ai/uk/help/connector).

### Інші харнеси

1. Додай MCP-сервер `https://api.predok.ai/mcp` (транспорт Streamable HTTP) у
   файл налаштувань MCP твого харнесу. Здебільшого це JSON такого вигляду —
   назву файлу й точний формат дивись у документації харнесу:

   ```json
   {
     "mcpServers": {
       "predok": { "type": "http", "url": "https://api.predok.ai/mcp" }
     }
   }
   ```

2. Підключи [`skills/predok/SKILL.md`](skills/predok/SKILL.md) як
   скіл, правило або системну інструкцію, якщо харнес таке підтримує, разом
   із теками `references/` (методичка), `guides/` і `scripts/` зі `skills/predok/` поруч.

## Вхід до Предка

MCP-сервер використовує OAuth: вхід через обліковий запис Google. Пошук і
читання рахуються в юнітах; правила юнітів — <https://predok.ai/uk/w/units>.

- **Claude Code:** `/mcp` → `plugin:predok-plugin:predok` (або `predok`, якщо
  сервер додано напряму) → **Authenticate**, увійти в браузері й повернутися в
  термінал.
- **Gemini CLI:** `/mcp auth predok`.
- **Antigravity:** у CLI `/mcp` → `predok-plugin_predok` → **Authenticate**; у
  застосунку вхід відкриється в браузері, коли плагін уперше звернеться до сервера.
- **Codex:** `codex mcp login predok`.
- **OpenCode:** `/mcps` → `predok` або `opencode mcp auth predok`.
- **Інші середовища:** [інструкція з підключення](https://predok.ai/uk/help/agents).

Якщо забудеш — скіл сам підкаже, що робити, коли сервер попросить вхід.

Після входу просто опиши агенту, що знаєш про своїх предків: перший справжній запит і є перевіркою підключення. (Агент, який встановлює плагін за [інструкцією](INSTALL.md), сам нагадає про вхід, не робитиме пробних запитів до бази й спитає, з чого почати дослідження.)

## Використання

Просто опиши агенту, що ти знаєш про своїх предків, і чого хочеш досягти,
наприклад:

> Мій прадід Іван Коваль народився близько 1890 року в селі на Волині. З чого
> почати пошук?

Агент прочитає потрібні розділи методички, складе план пошуку й порадить
джерела, архіви та онлайн-ресурси з посиланнями на predok.ai.

Щоб агент сам добудовував усе дерево, а не відповідав на одне запитання, поклич скіл `auto-rodovid`:

> Зроби родовід методом auto-rodovid. Ось що я вже знаю: …

## Структура репозиторію

```
.claude-plugin/
  plugin.json        маніфест плагіна Claude Code
  marketplace.json   маркетплейс для /plugin marketplace add
.mcp.json            підключення MCP-сервера predok.ai
gemini-extension.json  маніфест розширення Gemini CLI
.antigravity-plugin/  маніфест плагіна Antigravity і README для його маркетплейсу
mcp_config.json      підключення MCP-сервера для Antigravity
plugin.json, mcp.json  маніфест плагіна Codex (Agent Plugins)
.agents/plugins/
  marketplace.json   маркетплейс для codex plugin marketplace add
skills/predok/SKILL.md  скіл: як працювати
skills/predok/references/  методичка (англійська база знань predok.ai); генерується, руками не правити
skills/predok/guides/  правила, які скіл відкриває за потреби (`fan-chart.md` — діаграма достовірності)
skills/predok/assets/AGENTS.md  шаблон інструкцій для теки дослідника (скіл пропонує його в новому проєкті)
skills/predok/scripts/fan-chart/  скрипти віялової діаграми достовірності (Node: `render.mjs`, `from-glx.mjs`, `weigh.mjs`)
skills/predok/scripts/scan-region/  скрипт, що показує фрагмент скана за цитуванням (Node: `region.mjs`)
skills/auto-rodovid/  скіл автородоводу: як працювати, нюанси (`references/nuances.md`), таблиця .xlsx у текст (`scripts/xlsx-dump.mjs`), іконка
docs/                службові документи
scripts/build-skill-zip.sh  збирає dist/predok-skill.zip зі скілом для Claude.ai та MCP і dist/predok-plugin-openai.zip із цілим плагіном для каталогу OpenAI
.github/workflows/   package.yml — пакування архівів і рухомий реліз `skill`; release.yml — реліз на тег версії
```

Кожен пуш у `main` оновлює реліз `skill`: архіви
`https://github.com/solvek/predok/releases/download/skill/predok-skill.zip` (скіл) і `predok-plugin-openai.zip`
(цілий плагін зі скілом без сторінки про браузер Chrome, яку відхиляє перевірка OpenAI, і з MCP) завжди
відповідають `main`. Скіл звідти бере MCP-сервер predok.ai, плагін — каталог плагінів OpenAI. Якщо у версії з `plugin.json` ще немає тегу,
той самий workflow ставить тег на коміт і створює реліз цієї версії (Latest): щоб випустити версію,
досить підняти її в маніфестах (`scripts/check-versions.sh`) і запушити в `main`.

## Внесок

Пропозиції щодо самої методички — на сайті [predok.ai](https://predok.ai).
Пропозиції щодо плагіна — через issues і pull requests у цьому репозиторії.
Основна мова проєкту — українська.

## Ліцензія

[MIT](LICENSE)
