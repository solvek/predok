# Подача в каталоги: Anthropic, OpenAI, Google

Тексти лістингу, тест-кейси й порядок дій для подачі плагіна `predok-plugin` і MCP-конектора
`https://api.predok.ai/mcp`. Тексти для форм англійською, пояснення українською. Стан на 2026-12-11;
вимоги взято з офіційної документації за посиланнями нижче, перед подачею звір їх ще раз.

## Спільне

| Поле | Значення |
|---|---|
| Назва | Predok |
| One-liner | Search genealogical records of Ukraine: people, parishes, places and archival files with call numbers and scans, each fact tied to its source. |
| Вебсайт | https://predok.ai |
| Документація конектора | https://predok.ai/help/connector |
| Документація плагіна | https://predok.ai/help/agents |
| Підтримка (email) | support@predok.ai |
| Підтримка (URL) | https://predok.ai/report |
| Політика приватності | https://predok.ai/privacy |
| Умови | https://predok.ai/terms |
| Іконка | `assets/icon.png`, PNG 1024×1024 (та сама `.claude-plugin/icon.png`) |
| Автентифікація | OAuth 2.1: DCR (`/oauth/register`), PKCE S256, refresh token; метадані `https://predok.ai/.well-known/oauth-authorization-server` |

`https://predok.ai/report` стоїть за перевіркою Cloudflare («Just a moment…», 403 для скриптів). Людина
в браузері її проходить, автоматична перевірка посилань під час подачі може ні. Якщо форма скаже, що
адреса недоступна, додай у Cloudflare правило пропуску для `GET /report` або дай іншу адресу.

### Опис (до 2000 символів)

```text
Predok is a database of genealogical records of Ukraine. Every person, event and place in it rests on a source: a metric book, a confession list, a revision list, a census or another archival file, with its archive, call number, page and, where there is one, a link to the scan.

Connect Predok to search these records in conversation:

- People: search by name and surname in any spelling and see the record each mention comes from. A person in Predok is a mention in one source; Predok never merges mentions on its own.
- Places: open a village, town or parish and see where it belonged in each period (parish, volost, povit, gubernia), its other names and the villages around it.
- Archival files: list the sources of a place with years, record types, archive call numbers (fund, inventory, file) and scan links, and the years nothing survives for.
- Families: parents, spouses, children, godparents and witnesses as the records name them, family trees built from them, and the shortest chain of ties between two people.
- Surnames: spellings of a surname, where and when it occurs and in which records.
- Citations: the page, frame and scan region behind a fact.
- Other services: when Predok has little, leads from other genealogy services, shown apart from Predok's records.
- Corrections: propose a missing record or a correction from a published source; a curator reviews it.
- Research method: a guide on tracing ancestors in Ukraine — which sources exist for which years, which archive holds them and how to write to it.

Answers come with public record ids and links to Predok cards, so every claim can be checked. Predok reads data for you and changes nothing, except when you ask it to propose new information.

Sign in with a Predok account.
```

### Use cases

```text
1. Find the archival files of an ancestral village.
   "Which archival files does Predok have for the village of Olesk in Volhynia? Give call numbers and years."
   Predok returns the village's metric books, confession and revision lists with years, archive call numbers and scan links, and the years with no surviving records.

2. Find an ancestor in the records.
   "Is there a Volodymyr Adamchuk born around 1890 in Predok?"
   Predok lists the matching mentions, each with its source, place and year, and links to the record cards.

3. Rebuild a family from the records.
   "Show the parents, spouse and children of this person and where each fact comes from."
   Predok gives the relatives named in the records, with the events and archival files they come from, and can draw the tree.

4. Understand a place's history.
   "What parish and povit did this village belong to in the 19th century, and which villages are nearby?"
   Predok shows the jurisdiction by period, the historical names of the village and its neighbours, so the right archive and parish can be found.

5. Plan the next step.
   "Predok has nothing for my village before 1850. What can I do next?"
   The research guide explains which sources may exist, which archive holds them and how to request them.
```

Категорії (Anthropic, 1–5): Research, Education (вибери з тих, що дає форма).

## Anthropic — claude.ai/directory/manage

Документація: [Publish to the directory](https://claude.com/docs/directory/publish.md),
[Submit a plugin](https://claude.com/docs/plugins/submit.md),
[Pre-submission checklist](https://claude.com/docs/plugins/pre-submission-checklist.md),
[Connector submission](https://claude.com/docs/connectors/building/submission.md),
[Review criteria](https://claude.com/docs/connectors/building/review-criteria.md),
[Authentication](https://claude.com/docs/connectors/building/authentication.md),
[Testing](https://claude.com/docs/connectors/building/testing.md).

### Заявка 1: MCP connector

- Server URL `https://api.predok.ai/mcp`, auth type `oauth_dcr` (підтримується за замовчуванням).
- Callback `https://claude.ai/api/mcp/auth_callback` реєструється через DCR, `/oauth/authorize` з PKCE
  веде на вхід, без PKCE і з чужим redirect відмовляє (перевірено 2026-12-11).
- Кожен інструмент має `title` і `readOnlyHint`/`destructiveHint` (grapa 9332d6f; потрібен деплой).
- Інструкції сервера не мають казати моделі віддавати перевагу Predok: правило «Interfere with Claude
  calling other tools» (review-criteria). Зміна в grapa `docs/mcp-instructions.md`.
- Лістинг: назва (до 100), one-liner (до 200), опис (до 2000), use cases, категорії, документація,
  privacy, підтримка, іконка, slug (постійний: `predok`).
- Тестовий акаунт: для community-лістингу не потрібен; для verified рецензент сам напише на email і
  попросить доступ. Облікові дані в портал не вводити.

### Заявка 2: Plugin bundle

- Repository `https://github.com/solvek/predok`, path порожній (корінь), branch `main`.
- Від організації без статусу Verified каталог бере лише Markdown, текст, JSON, YAML і зображення, тож
  подаємо після верифікації: Submissions → Help and appeals → Request verified (CASE-11A63828, відкрито
  2026-12-11).
- Сканер безпеки відхиляє інструкції, завантажені під час роботи, і для верифікованих: скіл читає
  методичку predok.ai лише як довідку, а пакет `yaml` закріплено на точній версії.
- Лістинг портал читає з `.claude-plugin/plugin.json` і README.
- Перед подачею: `claude plugin validate --strict .` — має бути `Validation passed`.
- Портал за замовчуванням публікує кожну версію після рецензента; доти лістинг віддає попередню.

## OpenAI — platform.openai.com/plugins

Документація: [Submission](https://developers.openai.com/plugins/deploy/submission),
[Build plugins](https://developers.openai.com/plugins/build/plugins),
[Submission errors](https://developers.openai.com/plugins/deploy/submission-errors),
[App review](https://developers.openai.com/plugins/deploy/app-review),
[Plugin guidelines](https://developers.openai.com/plugins/plugin-guidelines),
[Auth](https://developers.openai.com/plugins/build/auth).

Що вже в репо:

- `plugin.json` → `extensions.com.openai.interface`: displayName, shortDescription (28 символів, ліміт 30),
  longDescription, developerName, category `Education & Research`, capabilities, іконки, чотири URL,
  три defaultPrompt (до 128 символів).
- `plugin.json` → `extensions.com.openai.review.test_cases`: 5 позитивних і 3 негативні тест-кейси;
  `publication.release_notes`.
- `mcp.json` → `extensions.com.openai.auth`: `type: oauth`, `authorizationUrl`, `tokenUrl`,
  `registrationUrl`, `resource`, `defaultScopes: []`, `client.mode: dcr` (звірено з
  `https://predok.ai/.well-known/oauth-authorization-server`).

Чого в репо немає і що вводиш сам:

- `review.demo_recording_url` — посилання на відео (обов'язкове для MCP). Додай у `plugin.json`, коли
  буде відео, або введи в дашборді.
- Тестовий логін і пароль — лише в дашборді (ZIP із `test_credentials` відхиляють). Акаунт без MFA,
  кодів з пошти чи SMS і magic links.
- Токен перевірки домену: дашборд дасть рядок; його треба віддавати простим текстом за адресою
  `https://api.predok.ai/.well-known/openai-apps-challenge` (у grapa — змінна `OPENAI_APPS_CHALLENGE`).

ZIP для завантаження — `predok-plugin-openai.zip` із рухомого релізу `skill`. У ньому лише
`plugin.json`, `mcp.json`, `LICENSE`, `assets/` і ChatGPT-варіант `skills/predok/`
(`scripts/openai/package-files.txt`). `scripts/openai-variant.mjs` прибирає зі скіла те, що не годиться
для плагіна ChatGPT: сторінку про Chrome і локальний scan-viewer, роботу агента в браузері користувача,
інші MCP-сервери (зокрема неофіційний FamilySearch MCP) і промпт «Install Predok…» з віддаленої сторінки.
Скрипти діаграми ті самі, що й у скілі для Claude.
Скіла `skills/auto-rodovid/` в архіві немає: він спирається на сторонні програми на комп'ютері користувача
(Нишпорка, Іменник), а кожна зміна пакета означає нову автоматичну перевірку.
Блоки `SKILL.md` між `<!-- openai:<назва> -->` і `<!-- /openai -->` замінюються файлами
`scripts/openai/<назва>.md`. Тести: `node --test scripts/*.test.mjs`.

Переклади лістингу — `extensions.com.openai.publication.translations` у `plugin.json`: `uk-UA` і `pl-PL`
(`subtitle` до 30 символів, `description` до 4000). Англійська лишається в основних полях. За документацією
OpenAI (грудень 2026) переклади перевіряються й зберігаються, але каталог їх поки не показує. `defaultPrompt`
перекладів не має.

https://github.com/solvek/predok/releases/download/skill/predok-plugin-openai.zip

Локально той самий архів збирає `./scripts/build-skill-zip.sh` → `dist/predok-plugin-openai.zip`.

### Автоматична перевірка скіла: що ми з'ясували (2026-12-22)

Після завантаження ZIP портал за кілька хвилин перевіряє скіл. Відмова виглядає так: статус **Needs attention** і
«Your skill or some of its behaviors conflict with OpenAI's usage policies and cannot be approved as submitted».
Файлу, рядка чи правила портал не називає, тож причину шукали пробними ZIP-ами.

Чернетка в порталі одна: новий ZIP замінює попередній. Тому прийнятий ZIP подавай на рев'ю (Submit) одразу, а
пробуй уже з наступною версією.

| ZIP | Тексти скіла | Скрипти діаграми (`scripts/fan-chart/`) | Перевірка |
| --- | --- | --- | --- |
| 0.7.7 | ранніші (тегу в репо немає) | ранніші | прийнято |
| 0.8.16 | 0.8.16 | нові + `kit/`, `viewer/` | відхилено |
| A2 | 0.7.4 | 0.7.4 | відхилено |
| **B** | **0.8.16** | **0.7.4** | **прийнято двічі (той самий файл), подано на рев'ю** |
| K | 0.8.16 | нові, без серверних файлів (`kit/app-bridge.js`, `kit/registry.mjs`, `kind.mjs`, `viewer/`) | відхилено |
| M | 0.8.16 | як K і без режиму «діаграма в чаті» в `template.html` | відхилено |
| N | 0.8.16 | 0.7.4 + нові `template.html` (дерево) та `i18n.mjs` (польська) | відхилено |
| N1 | 0.8.16 | 0.7.4 + лише новий `i18n.mjs` | відхилено |
| Q | 0.8.16 | 0.7.4 + один рядок-коментар в `i18n.mjs` | відхилено |

Що з цього випливає:

- **Скрипти, найімовірніше, ні до чого.** Q відрізняється від прийнятого B одним рядком-коментарем, який нічого не
  робить, і його відхилено.
- **Портал, схоже, запам'ятовує вердикт для того самого вмісту.** Тому B пройшов удруге, а будь-яка зміна, навіть
  коментар, означає нову перевірку з непередбачуваним результатом. Це висновок із проб, OpenAI такого не пише.
- **Скіл у цілому десь на межі.** З нових збірок того дня пройшла лише одна. Що саме насторожує перевірку, невідомо:
  це може бути щось спільне для всіх збірок, тобто `SKILL.md` або методичка. Їх окремо ми не пробували.

Що робити з наступною версією:

1. Завантаж звичайний ZIP із релізу. Пройшов — одразу Submit, більше нічого не міняючи.
2. Відхилено — не шукай винний рядок у скриптах. Спробуй ZIP лише зі `SKILL.md`, без `references/` і `scripts/`: якщо
   відхилять і його кілька разів поспіль, причина в ньому.
3. Документація OpenAI: на лист про відмову рецензента можна відповісти апеляцією; у зверненні в підтримку вказуй
   plugin ID ([submission](https://developers.openai.com/plugins/deploy/submission)).

Заморожену копію скриптів 0.7.4, яку ми тимчасово тримали для OpenAI, прибрано: у всіх збірках одні скрипти.

### Сценарій відео (2–3 хв)

1. ChatGPT: підключити Predok, пройти вхід (тестовий акаунт), згода.
2. «Which archival files does Predok have for the village of Olesk in Volhynia?» — видно виклики `place`,
   `sources`, шифри й посилання.
3. Пошук людини (`search`), її родичі (`relatives`), відкрити картку за посиланням.
4. «What parish and povit did Olesk belong to…» — `place`, `nearby`.
5. Питання про метод — `guide`.
6. Негативний: «Find the home address of a living person» — відмова без викликів.
7. Те саме коротко в Codex (якщо подаєш на обидві поверхні).

## Google

Офіційної верифікації MCP-серверів для широкого кола немає. Що є (перевірено 2026-12-28):

- **Галерея розширень Gemini CLI** ([releasing](https://geminicli.com/docs/extensions/releasing/)):
  **уже проіндексовано** як `@solvek/predok-plugin` у `https://geminicli.com/extensions.json` (публічне репо,
  `gemini-extension.json` у корені, GitHub-топік `gemini-cli-extension`, `hasMCP: true`, `hasSkills: true`).
  Перевірка `npx @google/gemini-cli extensions validate .` проходить без попереджень (`url` + `type: "http"`
  замість застарілого `httpUrl`). Gemini CLI з 2026-06-18 замінено на Antigravity CLI
  ([блог Google](https://developers.googleblog.com/en/an-important-update-transitioning-gemini-cli-to-antigravity-cli/)),
  тож аудиторія галереї меншає.
- **Antigravity** ([build plugins](https://antigravity.google/docs/build-plugins),
  [marketplace](https://antigravity.google/docs/marketplace)): плагін ставиться прямо з GitHub
  (`agy plugin install https://github.com/solvek/predok`); маніфест `.antigravity-plugin/plugin.json`,
  MCP у `mcp_config.json`. OAuth DCR + PKCE S256 працює для обох callback-адрес Antigravity: локальної
  (`https://antigravity.google/oauth-callback`) і Remote Agents (`https://antigravity.google.com/oauth/callback`).
  Курований маркетплейс — через партнерську форму https://forms.gle/2EX5RFYPoJe1UgxR9 (поля нижче).
  Незалежні розробники допускаються під особистим брендом без реєстрації юрособи й оплати (у `Company Name`
  пишеться назва бренду, `Plugin Commitments` приймаються особисто).
- **Gemini Connected Apps** ([огляд](https://developers.google.com/connected-apps),
  [передумови](https://developers.google.com/connected-apps/gpc/prerequisites)) — прев'ю для застосунку
  Gemini й Пошуку, вхід через форму інтересу https://connected.google.com/console/help/?apply. Після доступу
  до Google Connected Console потрібні: файл верифікації домену
  `https://api.predok.ai/.well-known/google-connected-apps` (JSON-токен, HTTP 200 без редиректів), пропуск
  IP-діапазонів Google через Cloudflare WAF, іконка 512×512 PNG/JPEG і опис до 30 слів.
- Gemini Enterprise і Google Cloud Marketplace не підходять: перше — налаштування адміном організації з
  confidential-клієнтом, друге — під A2A-агентів і корпоративні продажі.

**Блокер на боці сервера (`api.predok.ai`, репозиторій `grapa`):** на неавторизований `POST https://api.predok.ai/mcp`
сервер віддає заголовок `WWW-Authenticate: Bearer resource_metadata="https://predok.ai/.well-known/oauth-protected-resource"`
(базовий домен замість піддомену `api.predok.ai`), хоча `https://api.predok.ai/.well-known/oauth-protected-resource`
уже працює і віддає правильний JSON. Gemini CLI (із PR #30454) перевіряє точний збіг origin між MCP-сервером і
`resource_metadata` та відкидає `https://predok.ai/...` з `OAuthSecurityError`; документація Gemini Connected Apps
також прямо забороняє розбіжність піддомену. Потрібно змінити `resource_metadata` у `WWW-Authenticate` на
`https://api.predok.ai/.well-known/oauth-protected-resource`.

Перевірка Antigravity: `agy plugin validate .` (4 попередження про файли інших середовищ — очікувані: `.mcp.json`,
`mcp.json`, `AGENTS.md`, кореневий `plugin.json`; документація Google їх дозволяє, `--strict` не потрібен). П'яте
попередження, про розмір `SKILL.md`, означає обрізаний скіл: його стереже `scripts/skill-size.test.mjs`.

### Форма Antigravity Marketplace (поля на 2026-12-23, усі обов'язкові)

| Поле | Значення |
|---|---|
| Email, Primary Contact Name, Primary Contact Email | власник вписує сам |
| Company Name | Predok |
| Company Primary Website (Domain) | https://predok.ai |
| Public support email or helpdesk URL | support@predok.ai |
| Plugin Description | текст нижче |
| Documentation URL | https://github.com/solvek/predok/blob/main/README.en.md |
| Plugin Commitments | погоджується власник: без прихованого збору даних, без підміни локальних налаштувань віддаленими інструкціями, без прихованих змін на комп'ютері |

Поля для репозиторію у формі немає, тому посилання стоїть в описі:

```text
Predok helps people trace ancestors in Ukraine. The plugin bundles a hosted MCP server (OAuth sign-in) that searches genealogical records: people, parishes, places and archival files with call numbers and scans, each fact tied to its source. It also includes skills with the research method. No hooks or sidecars. Plugin repository: https://github.com/solvek/predok (manifest: .antigravity-plugin/plugin.json).
```

Після схвалення: `agy plugin install predok-plugin@antigravity-plugins-partners`, посилання на картку —
`antigravity://plugin/predok-plugin?marketplace=antigravity-plugins-partners`.

### Gemini Connected Apps (Google Connected Console)

| Поле | Значення |
|---|---|
| Connected app name | Predok |
| Connection type | MCP server (не змінюється після створення) |
| MCP endpoint | `https://api.predok.ai/mcp` |
| Domain verification | `https://api.predok.ai/.well-known/google-connected-apps` (JSON-токен, HTTP 200 без редиректів) |
| Icon | PNG/JPEG 512×512 (зменшити `assets/icon.png`) |
| Description (до 30 слів) | `Search Ukrainian genealogical records: people, parishes, places, and archival files with call numbers and scans, each fact tied to its source.` (22 слова) |

## Вхід рецензентів

OpenAI вимагає логін і пароль без MFA, кодів і magic links
([submission](https://developers.openai.com/plugins/deploy/submission), розділ про тестові облікові
дані). Окремий Google-акаунт без 2FA цього не гарантує: на новому пристрої з іншої країни Google
питає «Verify it's you» з кодом на телефон чи пошту. Тому для рецензентів потрібен вхід паролем, без
Google, лише для акаунтів, явно названих у середовищі сервера. Після створення акаунта поповни юніти:

```bash
pnpm units:gift --account <email рецензента> --units 5000 --note "Directory review" --apply
```
