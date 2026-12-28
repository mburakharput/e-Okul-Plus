<p align="center">
  <img src="icons/icon128.png" alt="e-Okul+ Logo" width="96" height="96" />
</p>

<h1 align="center">e-Okul+</h1>

<p align="center">
  <strong>e-Okul üzerinde not, sınav/proje tarihleri, kitaplık, fotoğraf, gelişim düzeyi ve sınıf listesi işlemlerini %100 yerel hızlandıran Manifest V3 tarayıcı eklentisi.</strong>
</p>

<p align="center">
  <a href="README.md"><img src="docs/readme-assets/tr.svg" width="24" height="16" alt="" />&nbsp; Türkçe</a> · <a href="README.en.md"><img src="docs/readme-assets/gb.svg" width="24" height="16" alt="" />&nbsp; English</a>
</p>

<p align="center">
  <img src="docs/badges/version.svg" alt="Version 3.1.10" />
  <img src="docs/badges/manifest.svg" alt="Manifest V3" />
  <img src="docs/badges/browser.svg" alt="Chrome &amp; Edge" />
  <img src="docs/badges/privacy.svg" alt="100% Local" />
  <img src="docs/badges/kvkk.svg" alt="KVKK Compliant" />
</p>

---

## Öne Çıkan Özellikler

- **Not İşlemleri:** Excel (`.xlsx`/`.xls`), Word (`.docx`) ve PDF dosyalarından yerel not içe aktarma, seçili sınıfların Türkçe notlarını toplu dışa aktarma, sınav/proje tarihleri ve davranış notları araçları.
- **Karne ve Gelişim Araçları:** Dönemlik karne görüşleri, sosyal kulüp danışman görüşleri, gelişim düzeyleri (dosyadan içe aktarma ve referans paneli) ve sosyal-duygusal öğrenme göstergeleri için öğretmen onaylı yardımcılar.
- **Çevrimdışı Fotoğraf Hazırlama:** Tarayıcı içinde çevrimdışı çalışan yüz algılama ve arka plan temizleme (`vendor/vision/`) ile vesikalık fotoğrafları beyaz fona alma, `133×171` JPEG boyutlandırma ve eşleştirme.
- **Okuduğu Kitaplar ve Sınıf Listesi:** Sınıf kitaplığı ekleme/düzenleme/toplu silme, okuma kayıtlarını yönetme ve sınıf listelerini Excel, Word veya PDF olarak dışa aktarma.
- **Opsiyonel Güvenli Hız / Bekleme Modu:** Açılır penceredeki anahtar açıldığında istekler arası 3–7 sn bekleme, yumuşak satır kaydırma, kısa dinlenme molaları ve güvenlik kodu / oturum sonu algılandığında güvenli durdurma.
- **%100 Yerel ve KVKK Uyumlu:** Hiçbir veri dış sunuculara gönderilmez; `manifest.json` yalnızca `https://e-okul.meb.gov.tr/*` iznine sahiptir.

## Kurulum

1. Bu depoyu indirin veya klonlayın:
   ```bash
   git clone https://github.com/mburakharput/e-Okul-Plus.git
   ```
2. Chrome (`chrome://extensions`) veya Edge (`edge://extensions`) uzantılar sayfasında **Geliştirici Modu**nu açın.
3. **Paketlenmemiş öğe yükle** seçeneğiyle depo kök klasörünü seçin.

## Klasör Yapısı

- `src/core/` — Ortak altyapı, menü verisi ve opsiyonel `pace.js` hız/bekleme yöneticisi
- `src/background/` — Arka plan service worker betikleri
- `src/popup/` — Eklenti açılır penceresi (hız modu anahtarı ve KVKK temizleme düğmesi dahil)
- `src/panel/` — e-Okul içi yan panel ve menü
- `src/books/` — Kitaplık ve okuma araçları
- `src/students/` — Öğrenci ve sınıf listesi araçları
- `src/grades/` — Not içe/dışa aktarma, etkinlik, davranış, sınav tarihleri ve gelişim düzeyleri
- `src/remarks/` — Karne görüşü araçları
- `src/social/` — Sosyal etkinlikler ve sosyal-duygusal beceriler
- `src/photo/` — Çevrimdışı vesikalık fotoğraf hazırlama ve yükleme araçları
- `tests/` — Birim testleri (`node --test tests/*.test.cjs`)
- `docs/` — Kurulum, fotoğraf ve [KVKK / Gizlilik](docs/KVKK-VE-GIZLILIK.md) kılavuzları
- `icons/` — Eklenti simgeleri (`16`, `32`, `48`, `128` px)
- `vendor/` — Üçüncü taraf kütüphaneler ve lisans dosyaları
