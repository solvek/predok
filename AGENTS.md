# Інструкції для агентів

- Не створюй гілки. Працюй і коміть напряму в `main`, доки користувач прямо не попросить інакше.
- `skills/predok/references/` — методичка скіла, згенерована з бази знань сайту (`pnpm skill:manual` у репозиторії сайту, workflow `skill-manual.yml` там комітить її сюди). Руками не правити: правка йде в базу знань.
- `skills/predok/scripts/kit/` і `skills/predok/scripts/fan-chart/` — спільні модулі HTML-звітів, **згенеровані** з репозиторію сайту (`packages/shared/src/reports/`, команда `pnpm skill:scripts`, workflow `shared-copy.yml` там; маніфест цілей `packages/shared/targets.json`). Це `kit/*` (з `kit/README.md` бібліотеки) і в `fan-chart/` файли `render.mjs`, `from-glx.mjs`, `weigh.mjs`, `page.mjs`, `kind.mjs`, `i18n.mjs`, `template.html`. Руками не правити: правка йде в репозиторій сайту (джерело правди), інакше наступна генерація її затре. Не згенеровані й правляться тут: `skills/predok/scripts/scan-region/` і все інше в плагіні.
- Версія плагіна — в усіх маніфестах разом (`scripts/check-versions.sh`; `package.json` — один з них).
