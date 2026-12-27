<p align="center">
  <img src="icons/icon128.png" width="96" height="96" alt="e-Okul+ Logo" />
</p>

<h1 align="center">e-Okul+</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Version-2.12.6-2563EB" alt="Version 2.12.6" />
  <img src="https://img.shields.io/badge/Manifest-V3-0EA5E9" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Edge%20%2F%20Chrome-Extension-0078D7?logo=microsoftedge&logoColor=white" alt="Edge / Chrome" />
</p>

<p align="center">
  <a href="README.md"><img src="https://img.shields.io/badge/Dil-Türkçe-E30A17?style=for-the-badge" alt="Türkçe" /></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/Language-English-2563EB?style=for-the-badge" alt="English" /></a>
</p>

---

A **Manifest V3** browser extension that speeds up grade entry, exam/project dates, library management, reading logs, report remarks, photos, and class lists on e-Okul.

## Installation

Download or clone this repository, enable **Developer Mode** on the Edge/Chrome extensions page, and load the repository root folder using **Load unpacked**.

## Directory Structure

- `src/core/` — Shared runtime, menu data, and bridge scripts
- `src/background/` — Service worker background scripts
- `src/popup/` — Browser action popup UI
- `src/panel/` — In-page e-Okul panel shell and menu
- `src/books/` — Library and reading log tools
- `src/students/` — Student and class list tools
- `src/grades/` — Grades, participation, behavior, and exam/project dates
- `src/remarks/` — Report card remark tools
- `src/social/` — Social events and social-emotional skills
- `src/photo/` — ID photo preparation and upload tools
- `tests/` — Unit tests (`node --test tests/sync-background.test.cjs`)
- `docs/` — Setup and photo usage guides
- `icons/` — Extension icons (`16`, `32`, `48`, `128` px)
- `vendor/` — Third-party libraries and license files
