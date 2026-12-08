# Minik Adımlar — İlkokul 1. Sınıf Ders Portalı

İlkokul 1. sınıflar için **Türkçe**, **Matematik** ve **Hayat Bilgisi** ders içeriklerini yayınlayabileceğiniz, kurulum gerektirmeyen modern ve interaktif web sitesi.

## Özellikler

- **3 Temel Ders & Hazır 1. Sınıf Müfredatı:** MEB 1. sınıf kazanımlarına uygun başlangıç konu anlatımları, okuma metinleri, etkinlikler ve çalışma kağıtları.
- **İnteraktif Ses ve Harf Grupları Panosu:** 5 harf grubundaki tüm sesleri tıklayarak Türkçe sesli dinleme ve örnek kelime/hece gösterimi.
- **Sesli Dinle Özelliği:** Okumayı yeni öğrenen 1. sınıf öğrencileri için tüm konu anlatımlarını tarayıcı üzerinden sesli okuma desteği.
- **Yazdırılabilir A4 Çalışma Kağıtları:** Her dersin içindeki **Yazdır** butonu ile doğrudan sınıf/ev ödevi olarak çıktı alma.
- **3 Eğitici Mini Oyun & Yıldız Sistemi:**
  - Türkçe: Hece Birleştirme
  - Matematik: Görsel Toplama & Çıkarma
  - Hayat Bilgisi: Doğru mu, Yanlış mı?
- **İçerik Yayınlama ve Yönetim Paneli:** Sağ üstteki **+ İçerik Yayınla** butonu ile yeni dersler, YouTube videoları, çalışma kağıtları ve mini testler ekleyip düzenleyebilirsiniz.

## Nasıl Kullanılır?

1. Klasördeki `index.html` dosyasına çift tıklayarak tarayıcınızda açabilirsiniz.
2. **+ İçerik Yayınla** panelinden yeni ders içerikleri ekleyebilir, düzenleyebilir veya silebilirsiniz.
3. Eklediğiniz içerikleri internette herkesin görmesi için kalıcı hâle getirmek istediğinizde, paneldeki **Yedekle & Siteye Aktar → `data.js` Olarak İndir** butonuna tıklayın ve inen `data.js` dosyasını bu klasördeki `data.js` ile değiştirin.

## İnternette Ücretsiz Yayınlama

Bu site tamamen statik dosyalardan (`index.html`, `styles.css`, `data.js`, `app.js`) oluştuğu için hiçbir sunucu kurulumu gerektirmez:
- **Netlify Drop:** `app.netlify.com/drop` adresine `birinci-sinif-akademi` klasörünü sürükleyip bırakarak saniyeler içinde yayınlayabilirsiniz.
- **GitHub Pages / Cloudflare Pages:** Klasörü bir depoya yükleyip ücretsiz alan adıyla yayınlayabilirsiniz.
