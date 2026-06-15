# NovaMart Canlıya Alma Rehberi

Bu klasör artık sadece statik vitrin değil; gerçek sipariş kaydı ve kredi kartı ödeme yönlendirmesi için küçük bir Node.js sunucusu içerir.

Acemi düzey, adım adım anlatım için önce şu dosyayı oku:

```text
CANLI-YAYIN-ACEMI-REHBERI.md
```

## Çalıştırma

1. Node.js 18 veya üstünü kur.
2. Bu klasörde `.env.example` dosyasını `.env` adıyla kopyala.
3. Geliştirme testi için `PAYMENT_PROVIDER=mock` bırak.
4. Sunucuyu başlat:

```bash
npm start
```

5. Siteyi dosya olarak değil, şu adresle aç:

```text
http://127.0.0.1:8787
```

Canlı hosting üzerinde `HOST=0.0.0.0` kullan.

## Kredi Kartı Ödemesi

Canlı kredi kartı için `.env` içinde şunları doldur:

```text
PAYMENT_PROVIDER=iyzico
IYZICO_BASE_URL=https://sandbox-api.iyzipay.com
IYZICO_API_KEY=...
IYZICO_SECRET_KEY=...
PUBLIC_BASE_URL=https://www.seninmagazan.com
```

Önce sandbox ile test et. Canlıya geçerken iyzico panelinden canlı API bilgilerini alıp `IYZICO_BASE_URL` değerini canlı ortama göre güncelle. `PUBLIC_BASE_URL` mutlaka SSL sertifikalı gerçek `https` domain olmalı; ödeme sonucu bu adrese döner.

Bu uygulama kart numarasını kendi sunucunda saklamaz. Müşteri “Kredi kartı” seçince ödeme sayfası iyzico Checkout Form'a yönlendirilir; ödeme sonucu callback ile siparişe işlenir.

## Dosyalar

- `server.js`: Sipariş API'si, iyzico başlatma/callback ve statik site sunucusu.
- `data/products.json`: Sunucunun fiyat ve stok doğrulaması için kullandığı ürün listesi.
- `data/orders.json`: Gelen sipariş kayıtları.
- `data/settings.json`: Kargo ve kupon ayarları.
- `payment-result.html`: Ödeme sonrası müşteri sonucu.

## Yayına Almadan Önce

- Gerçek domain ve SSL kur.
- iyzico üye işyeri hesabını aç, sandbox testlerini tamamla, canlı API bilgilerini gir.
- `data/orders.json` yerine PostgreSQL, MySQL veya yönetilen bir veritabanı kullan.
- Admin panelini gerçek kullanıcı/rol sistemiyle koru.
- Ürün fotoğraf ve videolarını tarayıcı hafızası yerine sunucu, CDN veya nesne depolama alanına yükle.
- KVKK, mesafeli satış sözleşmesi, iade politikası, ön bilgilendirme formu, fatura ve kargo süreçlerini tamamla.
- Sunucuda `.env` dosyasını herkese açık yapma.

## Resmi Dokümanlar

- iyzico Checkout Form: https://docs.iyzico.com/en/payment-methods/checkoutform
- iyzico Checkout Form initialize/retrieve akışı: https://docs.iyzico.com/en/payment-methods/checkoutform/cf-implementation
- PayTR iFrame API alternatifi: https://dev.paytr.com/iframe-api
