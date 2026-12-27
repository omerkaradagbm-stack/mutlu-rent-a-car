# Mutlu Rent A Car

Mutlu Rent A Car’ın Türkçe tanıtım sitesi. [Astro](https://astro.build) ile üretilen dört statik sayfadan oluşur: Ana Sayfa, Araçlarımız, Hakkımızda, İletişim.

## Çalıştırma

Node.js 22.23.4 veya üstü gerekir.

```sh
npm install
npm run dev       # geliştirme sunucusu
npm run build     # tür denetimi ve üretim derlemesi
npm run preview   # derlenen siteyi yerelde açar
```

Çıktı klasörü `dist/`. Site, alan adının kökünden sunulacak şekilde hazırlanmıştır.

## Bilgileri güncelleme

**İletişim:** `src/data/firma.ts`. Telefon, WhatsApp, adres, Instagram, harita bağlantıları ve genel WhatsApp mesajı buradan gelir. Numara değişirse `telefon.gorunen`, `telefon.uluslararasi` ve `whatsapp` alanlarının üçünü de güncelleyin.

**Araçlar:** `src/data/araclar.ts`. Her kayıt ayrı bir karttır ve kart mesajı bu alanlardan otomatik oluşur.

- Benzinli ve dizel seçenekleri ayrı kayıt olarak girin.
- Aynı modelin kayıtlarını art arda yazın, sitedeki sıra buradaki sıradır.
- Mevcut `id` değerlerini değiştirmeyin. İleride rezervasyon eklenirse bunlar kullanılacak.
- `yil` alanını yalnızca ziyaretçiye gösterilecekse doldurun.
- Ana sayfadaki kartlar aynı dosyadaki `oneCikanlar` listesinden gelir.

## Araç fotoğrafları

Fotoğrafları aşağıdaki adlarla `src/assets/araclar/` klasörüne koyun. JPG, PNG, WebP veya AVIF olabilir. Derleme sırasında boyutlandırılıp sıkıştırılır. Dosya yoksa kartta model adını taşıyan bir yer tutucu görünür.

| Dosya adı (uzantısız) | Gereken görsel | Durum |
|---|---|---|
| `acilis-renault-megane-4-sedan` | Mégane IV Sedan, ön çapraz, koyu zemine uygun şeffaf PNG, en az 1600 px geniş | Eksik |
| `renault-clio-5` | 5. nesil hatchback | Eksik |
| `renault-megane-4-sedan` | Mégane IV Sedan (hatchback değil) | Eksik |
| `renault-taliant` | Güncel sedan kasa | Eksik |
| `fiat-egea-sedan` | Güncel sedan kasa | Eksik |
| `fiat-egea-cross` | Güncel Cross kasa (Sedan değil) | Eksik |
| `porsche-cayenne-2012` | 2012 model, 958 kasa | Eksik |

Kart görselleri için 3:2 oran, en az 1200 px genişlik, ön çapraz açı, açık nötr fon ve doğal zemin gölgesi kullanın. Aracın tamamı kadrajda kalmalı.

### Görsel kaynakları

Henüz fotoğraf eklenmedi. Eklenen her fotoğraf için kaynak adresini, fotoğrafçıyı ve ticari kullanım lisansını buraya yazın.

## Logo ve yazı tipi

- `public/logo/mutlu-rent-a-car-koyu.svg`: açık zemin için siyah
- `public/logo/mutlu-rent-a-car-acik.svg`: koyu zemin için beyaz
- “MUTLU” harfleri bu proje için dik ve büyük harfle çizildi. “RENT A CAR” satırı Archivo’dan uyarlandı.
- Yazı tipi: [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License 1.1, ticari kullanıma açık. `public/fonts/` içindeki dosyalar Türkçe karakterleri içerecek şekilde küçültüldü. Lisans metni `public/fonts/OFL.txt`.

## Yayından önce

- [ ] Yukarıdaki fotoğrafları ekleyin
- [ ] Alan adı belli olunca `astro.config.mjs` dosyasına `site` değerini yazın
- [ ] `src/data/firma.ts` içinde `yayinda: true` yapın. `false` iken tüm sayfalar `noindex` taşır.
