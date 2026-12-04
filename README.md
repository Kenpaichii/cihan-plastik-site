# Cihan Plastik · Tanıtım sitesi

> Bu dosya, projeyi ilk kez gören birinin (ya da bir yapay zekânın) hızlıca anlaması için yazıldı.
> Kardeş proje: **Kenpaichii/cihan-plastik-depo** (özel repo), firmanın iç kullanım stok uygulaması. İkisi bilerek ayrı tutulur.

## Firma

**Cihan Plastik**, Çayeli / Rize'de PVC lambri üreten aile firması (kuruluş 2006; Rize'deki tek PVC lambri üretim tesisi).

- Adres: Sabuncular, Sadrazam Mehmet Ali Paşa Cad. No:109, 53200 Çayeli/Rize
- Çalışma: Pazartesi–Cumartesi 09:00–19:00, Pazar kapalı
- Telefon / WhatsApp: 0544 681 42 61 (Orhan Teker) · Telefon: 0532 693 96 53 (Cihan Teker)
- Ürünler: Altın Meşe, Royal (eski adı Antik Meşe; kodda `antik-mese`), Beyaz Çam, Beyaz Tavan, Kapı Lambrisi, Renkli Pervaz, CRP (içi boş kare PVC profil)

## Site

- **Adres:** https://cihanplastik.tr (GitHub Pages, `main` dalı, kök klasör; alan adı `CNAME` dosyasında)
- Tek sayfalık "showroom" sitesi. Düz HTML/CSS/JS, kurulum ve derleme yok.
- `main`'e her push birkaç dakikada **canlıya** çıkar.

### Dosyalar

```
index.html     Sayfa: açılış (logo animasyonu), Ürünler, Üretim, Yorumlar, Uygulamalar (boşken gizli), Showroom, Ziyaret
               + meta/SEO etiketleri ve LocalBusiness JSON-LD
data.js        Ürün detay içerikleri (window.URUNLER) ve uygulama örnekleri (window.UYGULAMALAR). Boş alanlar sitede görünmez.
style.css      Tasarım ve animasyonlar
main.js        Açılış, WhatsApp linkleri, kaydırma efektleri, ürün detay paneli, arka plan ışık/toz efekti, Google Analytics
img/           Görseller (webp)
sitemap.xml, robots.txt, site.webmanifest, favicon/ikonlar
```

- Ürün kartına tıklayınca **sağdan kayan yan panel** açılır (içerik `data.js`'ten).
- Analytics: GA4 `G-B6QYYSCQ0K`, sadece cihanplastik.tr'de çalışır. Olaylar: `whatsapp_tikla`, `telefon_tikla`, `yol_tarifi_tikla`. Sahibin kendi cihazı `?sahip=1` ile sayımdan çıkarılır.
- SEO hedefi: Rize ve ilçelerinde "PVC lambri" arayan herkes bulsun. "lambiri" yazım hatası sadece meta/şemada var, sayfada görünmez.

## Tasarım ve dil kuralları

- Firmanın Instagram hikâyeleriyle aynı hava: koyu arka plan, sıcak ışık, **altın vurgu**, ince ve aralıklı büyük harf yazı. Slogan: "Doğallığın yeni formu."
- **Fiyat yok.** Ana çağrı: WhatsApp'tan yazın ya da fabrikaya gelin ("Fabrikamıza bekleriz"; "dükkan" denmez).
- Dil premium ve modern. "Fiyat sor", "2006'dan beri" gibi ucuz duran kalıplar istenmiyor.
- Animasyonlar yumuşak, sade, yorucu değil. Zıplayan, uzayan, uçan efektler "ucuz" bulunuyor.
- Kartlarda ok, çizgi, kategori etiketi yok; isim fotoğrafın üstünde, ince çerçeve içinde.

## Çalışma şekli

1. Değişiklik önce **önizleme** olarak sahibe gösterilir.
2. Sahip "Yükle" deyince `main`'e push edilir.
