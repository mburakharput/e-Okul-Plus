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

e-Okul üzerinde not, sınav/proje tarihleri, kitaplık, okuma, karne görüşleri, fotoğraf ve sınıf listesi işlemlerini hızlandıran **Manifest V3** tarayıcı eklentisi.

## Kurulum

Bu depoyu indirin (veya `git clone` ile alın), Edge/Chrome uzantılar sayfasında **Geliştirici Modu**nu açıp **Paketlenmemiş öğe yükle** seçeneğiyle depo kök klasörünü seçin.

## Klasör Yapısı

- `src/core/` — Ortak altyapı, menü verisi ve köprü betikleri
- `src/background/` — Arka plan service worker betikleri
- `src/popup/` — Eklenti açılır penceresi
- `src/panel/` — e-Okul içi yan panel ve menü
- `src/books/` — Kitaplık ve okuma araçları
- `src/students/` — Öğrenci ve sınıf listesi araçları
- `src/grades/` — Not, etkinlik, davranış ve sınav/proje tarihleri
- `src/remarks/` — Karne görüşü araçları
- `src/social/` — Sosyal etkinlikler ve sosyal-duygusal beceriler
- `src/photo/` — Vesikalık fotoğraf hazırlama ve yükleme araçları
- `tests/` — Birim testleri (`node --test tests/sync-background.test.cjs`)
- `docs/` — Kurulum ve fotoğraf kullanım kılavuzları
- `icons/` — Eklenti simgeleri (`16`, `32`, `48`, `128` px)
- `vendor/` — Üçüncü taraf kütüphaneler ve lisans dosyaları
