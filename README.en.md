<p align="center">
  <img src="icons/icon128.png" alt="e-Okul+ Logo" width="96" height="96" />
</p>

<h1 align="center">e-Okul+</h1>

<p align="center">
  <strong>A 100% local Manifest V3 browser extension that speeds up grades, exam/project dates, library, photos, development levels, and class lists on e-Okul.</strong>
</p>

<p align="center">
  <a href="README.md">Türkçe</a> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Version-3.1.2-2563EB" alt="Version 3.1.2" />
  <img src="https://img.shields.io/badge/Manifest-V3-0EA5E9" alt="Manifest V3" />
  <img src="https://img.shields.io/badge/Browser-Chrome%20%26%20Edge-0078D7" alt="Chrome & Edge" />
  <img src="https://img.shields.io/badge/Privacy-100%25%20Local-059669" alt="100% Local" />
  <img src="https://img.shields.io/badge/KVKK-Compliant-4F46E5" alt="KVKK Compliant" />
</p>

---

## Key Features

- **Grade Tools:** Local grade import from Excel (`.xlsx`/`.xls`), Word (`.docx`), and PDF files, bulk class grade export, exam/project dates, and behavior score helpers.
- **Report Remarks & Development Levels:** Term report card remarks, club advisor notes, development level import & reference panel, and social-emotional learning indicator helpers.
- **Offline ID Photo Processing:** Local face detection and background removal (`vendor/vision/`) that places student portraits on a white background, resizes to `133×171` JPEG, and matches them to the roster.
- **Library & Class Lists:** Manage class library books, reading logs, and export class rosters as Excel, Word, or PDF.
- **Optional Safe Pacing Mode:** Toggleable from the popup for 3–7 s spacing between requests, smooth row scrolling, brief rest pauses, and automatic safe stop on session timeout or security code prompts.
- **100% Local & Privacy-First:** Zero data sent to external servers; `manifest.json` only requests access to `https://e-okul.meb.gov.tr/*`.

## Installation

1. Clone or download this repository:
   ```bash
   git clone https://github.com/mburakharput/e-Okul-Plus.git
   ```
2. Open `chrome://extensions` or `edge://extensions` and enable **Developer Mode**.
3. Click **Load unpacked** and select the repository root folder.

## Directory Structure

- `src/core/` — Shared runtime, menu data, and optional `pace.js` pacing controller
- `src/background/` — Service worker background scripts
- `src/popup/` — Browser action popup UI (includes pacing toggle and KVKK clear button)
- `src/panel/` — In-page e-Okul panel shell and menu
- `src/books/` — Library and reading log tools
- `src/students/` — Student and class list tools
- `src/grades/` — Grade import/export, participation, behavior, dates, and development levels
- `src/remarks/` — Report card remark tools
- `src/social/` — Social events and social-emotional skills
- `src/photo/` — Offline ID photo preparation and upload tools
- `tests/` — Unit tests (`node --test tests/*.test.cjs`)
- `docs/` — Setup, photo, and [KVKK / Privacy](docs/KVKK-VE-GIZLILIK.md) guides
- `icons/` — Extension icons (`16`, `32`, `48`, `128` px)
- `vendor/` — Third-party libraries and license files
