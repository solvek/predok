# Інструкції для агентів

- Не створюй гілки. Працюй і коміть напряму в `main`, доки користувач прямо не попросить інакше.
- `skills/predok/references/` — методичка скіла, згенерована з бази знань сайту (`pnpm skill:manual` у репозиторії сайту, workflow `skill-manual.yml` там комітить її сюди). Руками не правити: правка йде в базу знань.
- `claude-directory/` — плагін для каталогу Anthropic без скриптів, пише `node scripts/build-directory-plugin.mjs`; після ручної зміни скіла чи `.claude-plugin/plugin.json` запустити й закомітити (CI перевіряє).
