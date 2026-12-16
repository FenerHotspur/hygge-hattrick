# AI_HANDOVER — Hygge Hattrick

> Project: **Hygge Hattrick** · Repository: https://github.com/FenerHotspur/hygge-hattrick · Default branch: `main` · Docs written 2026-12-17 during the GitHub migration.

This file is written for any AI assistant (ChatGPT, Gemini, Claude, …) or human developer taking over. It is self-contained: you do not need previous chat history.

## 1. What the project does
16-bit SNES-style football RPG set in Denmark (Nyhavn, Valby, Frederiksberg, Lyngby/Holte, Brøndby): explore districts, side quests, command-based matches. Two versions: original/ and remake/. Danish, English (+Turkish).

## 2. Technology and architecture (short; details in ARCHITECTURE.md)
HTML5 Canvas + JavaScript single-file builds (build.py → index.html), JSON language files, Android WebView wrappers (Java).

Repository layout:
- original/ — first version: src/*.js (engine, world, match, liga, story, social, …), lang/, docs/GDD.md, android/, build.py
- remake/ — remake: kaynak/src, kaynak/art, kaynak/lang, build.py, pack_game.sh, index.html

## 3. Current status
**Works (as recorded by the project files; re-verify before relying on it):**
- Both versions built and packaged (HTML5/Windows/APK) in Nov 2026

**Does not work / known problems:**
- Not re-tested during migration

## 4. Install, build, run
1. `python original/build.py` or `python remake/kaynak/build.py` → index.html.

## 5. Test
- CI: JS syntax check.

CI: `.github/workflows/ci.yml` (web).

## 6. Next tasks (in order)
1. See original/docs/GDD.md for scope

## 7. Important decisions already taken
- Pure HTML5 Canvas, no engine; texts only in lang/*.json; build checks font coverage (Æ Ø Å)

## 8. Do not change without understanding the dependencies
- APK signing keys (original/android/keys/*.pem) are NOT in the repo — keep them; updates need the same key

## 9. What is NOT in this repository (and why)
- Signing keys, APK/EXE/zip packages

## 10. History
One snapshot commit.

## 11. Rules for whoever continues
- The owner (GitHub: FenerHotspur) makes product decisions; ask before purchases, publishing, deleting, or changing visibility.
- Work on a branch, open a pull request, describe what you tested. Never force-push the default branch.
- Never commit secrets: keystores, passwords, API keys, Plex tokens, `.env` files, `local.properties`.
- Keep this file, PROJECT_STATUS.md and CHANGELOG.md updated in the same pull request as the change.
- A successful command is not proof: re-read/re-run to verify, and write down what was not tested.
