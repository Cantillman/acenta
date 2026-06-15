# Canlı Yayına Alma - Acemi Rehberi

Bu rehber, siteyi ilk kez internete koyacak biri için yazıldı. Amaç şu: site herkesin girebildiği bir adreste açılsın, test siparişi alınsın, sonra ödeme sistemi canlıya hazır hale gelsin.

## 1. Önce Mantığı Anla

Bu site sadece `index.html` dosyasından oluşmuyor. Gerçek sipariş almak için arka tarafta çalışan `server.js` dosyası da var.

Yani bu siteyi yayınlarken “statik site” değil, “Node.js web service” olarak yayınlaman gerekir.

## 2. Gerekli Hesaplar

Şunlara ihtiyacın olacak:

- GitHub hesabı
- Render veya Railway hesabı
- Domain hesabı, örneğin Natro, GoDaddy, Turhost, Namecheap
- iyzico veya PayTR hesabı

Başlangıç için en kolay yol: GitHub + Render.

## 3. Bilgisayarındaki Klasör

Yayınlanacak klasör şu:

```text
outputs/e-ticaret-sitesi
```

Bu klasörün içinde şunlar olmalı:

```text
index.html
styles.css
app.js
server.js
package.json
payment-result.html
payment-result.js
data/
```

## 4. GitHub'a Yükleme

1. GitHub'da yeni repo aç.
2. Repo adı örnek: `novamart-site`
3. `outputs/e-ticaret-sitesi` klasörünün içindeki dosyaları bu repoya yükle.
4. `.env` dosyası oluşturduysan GitHub'a yükleme. Gizli anahtarlar orada durur.

Bu projede `.gitignore` dosyası var; `.env` dosyasını otomatik olarak dışarıda tutar.

## 5. Render'da Yayınlama

1. Render hesabına gir.
2. `New` butonuna bas.
3. `Web Service` seç.
4. GitHub reposunu bağla.
5. Ayarları şöyle yap:

```text
Runtime: Node
Build Command: npm install
Start Command: npm start
```

Eğer Render senden root directory isterse ve repoya büyük klasörü komple yüklediysen şunu yaz:

```text
outputs/e-ticaret-sitesi
```

Ama sadece `e-ticaret-sitesi` klasörünün içini repo yaptıysan root directory boş kalabilir.

## 6. İlk Test Yayını

İlk yayında ödeme sağlayıcıyı test modunda bırak:

```text
PAYMENT_PROVIDER=mock
HOST=0.0.0.0
```

Render sana buna benzer bir adres verecek:

```text
https://novamart-site.onrender.com
```

Bu adrese gir. Ürün sepete ekle. Kredi kartı seç. Test ödeme sonucuna gidiyorsa ilk yayın çalışıyor demektir.

## 7. Domain Bağlama

Domain aldığında Render'da `Custom Domain` bölümünden domaini ekle.

Örnek:

```text
www.seninmagazan.com
```

Render sana DNS kayıtları verir. Domain aldığın yerde DNS bölümüne bu kayıtları girersin.

SSL aktif olunca site şu şekilde açılır:

```text
https://www.seninmagazan.com
```

Kredi kartı için `https` şarttır.

## 8. iyzico ile Ödeme Açma

iyzico hesabı açtıktan sonra önce sandbox, yani test bilgilerini kullan.

Render'da Environment Variables bölümüne şunları gir:

```text
HOST=0.0.0.0
PAYMENT_PROVIDER=iyzico
IYZICO_BASE_URL=https://sandbox-api.iyzipay.com
IYZICO_API_KEY=iyzico_test_api_key
IYZICO_SECRET_KEY=iyzico_test_secret_key
PUBLIC_BASE_URL=https://www.seninmagazan.com
DEFAULT_IDENTITY_NUMBER=11111111111
```

Ödeme dönüş adresi:

```text
https://www.seninmagazan.com/api/payments/iyzico/callback
```

Testler başarılı olunca iyzico canlı bilgilerine geçersin.

## 9. Canlı Satıştan Önce Eksikler

Bu haliyle proje yayına hazırlık iskeletidir. Gerçek satışa açmadan önce şu işleri tamamlamak gerekir:

- Siparişleri `data/orders.json` yerine gerçek veritabanına bağlamak.
- Ürün yönetimini sunucu veritabanına bağlamak.
- Fotoğraf ve videoları gerçek depolama alanına yüklemek.
- Admin girişini gerçek kullanıcı sistemiyle korumak.
- KVKK, mesafeli satış sözleşmesi, iade politikası sayfalarını eklemek.
- Fatura ve kargo sürecini belirlemek.

## 10. Kısa Özet

Sıra şu:

1. GitHub'a yükle.
2. Render'da Web Service aç.
3. `PAYMENT_PROVIDER=mock` ile test et.
4. Domain bağla.
5. SSL aktif olsun.
6. iyzico sandbox bağla.
7. Test ödeme yap.
8. Veritabanı ve admin güvenliğini tamamla.
9. Canlı ödeme anahtarlarına geç.

Bu sırayı bozmazsan iş daha sakin ilerler.
