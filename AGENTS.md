# Інструкції для агентів

- Не створюй гілки. Працюй і коміть напряму в `main`, доки користувач прямо не попросить інакше.
- `skills/predok/references/` — методичка скіла, згенерована з бази знань сайту (`pnpm skill:manual` у репозиторії сайту, workflow `skill-manual.yml` там комітить її сюди). Руками не правити: правка йде в базу знань.
- `skills/predok/scripts/kit/` і `skills/predok/scripts/fan-chart/` — спільні модулі HTML-звітів, **скопійовані** з публічного репозиторію `solvek/predok-commons` (`src/reports/`) за тегом, записаним у `commons.json` (`source.ref`). Копію пише `scripts/commons.sh` (`--check` звіряє, `--latest` піднімає тег до найновішого); workflow `commons.yml` робить це раз на добу й на запит, а `skill.yml` на кожному пуші перевіряє, що копія дорівнює тегу. Руками не правити: правка йде в `predok-commons`, там новий тег, тут `scripts/commons.sh --latest`. Не скопійовані й правляться тут: `skills/predok/scripts/scan-region/` і все інше в плагіні.
- Версія плагіна — в усіх маніфестах разом (`scripts/check-versions.sh`; `package.json` — один з них).
