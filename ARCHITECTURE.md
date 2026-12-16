# Architecture — Hygge Hattrick
> Project: **Hygge Hattrick** · Repository: https://github.com/FenerHotspur/hygge-hattrick · Default branch: `main` · Docs written 2026-12-17 during the GitHub migration.

## Stack
HTML5 Canvas + JavaScript single-file builds (build.py → index.html), JSON language files, Android WebView wrappers (Java).

## Components / folders
- original/ — first version: src/*.js (engine, world, match, liga, story, social, …), lang/, docs/GDD.md, android/, build.py
- remake/ — remake: kaynak/src, kaynak/art, kaynak/lang, build.py, pack_game.sh, index.html

## Key decisions
- Pure HTML5 Canvas, no engine; texts only in lang/*.json; build checks font coverage (Æ Ø Å)

## Sensitive areas
- APK signing keys (original/android/keys/*.pem) are NOT in the repo — keep them; updates need the same key
