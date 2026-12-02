# İsmail Oral — Kişisel Portfolyo Sitesi (Cloudflare Pages)

Bu proje, **Cloudflare Pages** üzerinde sıfır yapılandırma (zero-build) ile anında yayınlanmak üzere hazırlanmış modern, hızlı ve responsive bir statik portfolyo sitesidir.

## Dosya Yapısı
- `index.html`: Ana sayfa yapısı (Hakkımda, Yetenekler, Filtrelenebilir Projeler, Etkileşimli CLI Terminal, İletişim)
- `assets/css/style.css`: Modern koyu tema, glassmorphism kartlar ve responsive grid tasarımı
- `assets/js/main.js`: Proje kategori filtreleme, scroll animasyonları ve etkileşimli terminal mantığı
- `_headers`: Cloudflare Pages güvenlik başlıkları ve önbellekleme (cache) kuralları
- `_redirects`: Özel 404 yönlendirme kuralı

## Cloudflare Pages'e Yükleme Adımları
1. **Direct Upload (Sürükle-Bırak) ile:**
   - Cloudflare Dashboard -> **Workers & Pages** -> **Create application** -> **Pages** -> **Direct Upload** yolunu izleyin.
   - Bu ZIP dosyasının içindeki dosyaları (kök dizinde `index.html` olacak şekilde) sürükleyip bırakın ve **Deploy site** butonuna tıklayın.
2. **GitHub Entegrasyonu ile:**
   - Dosyaları bir GitHub deposuna yükleyin.
   - Cloudflare Pages üzerinde **Import an existing Git repository** seçeneğini seçin.
   - **Build command** alanını boş bırakın, **Build output directory** alanını `/` olarak ayarlayıp yayınlayın.
