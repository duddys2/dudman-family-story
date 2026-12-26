# Dudman & Richter Family Story

Live family tree web app: **https://duddys2.github.io/dudman-family-story/**

## Repository Contents

- `index.html` & `.nojekyll` — GitHub Pages login shell for the live interactive family tree (connects to the family Supabase backend for login, live editing, photos, and What's New).
- `app-src/` — Complete source code for the family tree web app (HTML template, CSS, JS modules including tree layout, profile drawer with Czech → English click-to-translate toggle, What's New, photo uploads, and build/sync scripts).
- `data/` — Structured family tree dataset (`people.json` with 331 people, `families.json` with 107 families, and `transcription.md`).
- `archive/milan-richter/` — Milan Richter's Czech genealogy archive (Simona Dudman née Richterová's father's side, 10 generations back to Václav Landa & Dorota Kalinová, married 1706 in Vinařice, Jemníky 7):
  - `20261214 Richter.rodz` & `20261214 Richter konecne.ged` — Ancestry XML project & GEDCOM export
  - `Landa/` — Landa Jemníky sub-project (`Landa.rodz`, `landa.ged`, `landa časová osa.xlsx`)
  - `poznamky/` — Czech parish register transcriptions and research notes (`.docx` & `c.p. Jemníky.pdf`)
  - `tisky/` — Printable family tree charts, posters, and generation lists (`.pdf`, `.txt`, `.xlsx`)
  - `zarazeno/` & `cizi/` — Additional transcribed parish register notes

- media/ — Historical images with attribution shown on person profiles, and historical Jemníky maps (CENIA, ČÚZK, Milan Richter archive).

## Historical Parish, Census & Serf-List Scans (~743 MiB)

All 364 high-resolution historical parish register, census (`sldb`), and serf-list (`soupisy`) scan images from Milan Richter's research are archived as downloadable ZIP files on the GitHub Release:

👉 **[Release: `milan-richter-scans`](https://github.com/duddys2/dudman-family-story/releases/tag/milan-richter-scans)**
