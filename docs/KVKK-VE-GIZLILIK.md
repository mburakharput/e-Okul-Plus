# KVKK, Gizlilik ve Güvenlik İlkeleri (e-Okul+)

**e-Okul+**, 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında veri minimizasyonu ve yerel işleme ilkelerine göre tasarlanmıştır.

## 1. %100 Yerel İşleme (Sıfır Dış Aktarım)
- Eklenti **hiçbir dış sunucuya**, bulut hizmetine, analiz/telemetri servisine veya üçüncü taraf API'ye veri göndermez.
- `manifest.json` içinde yalnızca **`https://e-okul.meb.gov.tr/*`** alan adına erişim izni tanımlıdır.
- Önceki sürümlerdeki harici uygulama köprüsü (`localhost`, `127.0.0.1`, `vercel.app` ve `externally_connectable`) tamamen kaldırılmıştır.

## 2. Fotoğraf İşleme (Çevrimdışı Yapay Zekâ)
- Vesikalık fotoğraf hazırlamada kullanılan yüz algılama ve arka plan ayırma modelleri (`vendor/vision/*.tflite`, `*.wasm`) **eklentinin kendi içinde, tamamen çevrimdışı** çalışır.
- Öğrenci fotoğrafları bilgisayarınızdan dışarı çıkmaz.

## 3. Kullanıcı Onayı ve Güvenli İşlem
- Gelişim düzeyleri, sosyal-duygusal beceriler ve diğer toplu yardımcı araçlar **öğretmen onayı olmadan** e-Okul üzerinde otomatik kayıt/gönderme yapmaz.
- Nihai kayıt işlemi her zaman öğretmenin kontrolünde e-Okul’un kendi **Kaydet** düğmesiyle gerçekleştirilir.

## 4. Geçici Verilerin Temizlenmesi
- Eklenti açılır penceresindeki **“Geçici verileri temizle (KVKK)”** düğmesiyle `chrome.storage.local` içindeki tüm geçici veriler tek tıkla silinebilir.
- Paylaşılan okul bilgisayarlarında işiniz bittiğinde geçici verileri temizlemeniz ve e-Okul oturumunuzu kapatmanız önerilir.
