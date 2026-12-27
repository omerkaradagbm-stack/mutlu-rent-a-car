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

Fotoğraflar `src/assets/araclar/` klasöründedir. Değiştirmek için aynı adla yeni dosya koyun. JPG, PNG, WebP veya AVIF olabilir, derleme sırasında boyutlandırılıp sıkıştırılır. Dosya yoksa kartta model adını taşıyan bir yer tutucu görünür.

Kart görselleri 1500×1000 pikseldir ve şeffaf zeminde doğal gölge taşır. Aracın tamamı kadrajda kalmalıdır.

### Görsel kaynakları

Tüm fotoğraflar Wikimedia Commons’tan alındı. Lisansları ticari kullanıma izin verir, ancak fotoğrafçının ve lisansın **sitede** belirtilmesini ister. Bu yüzden Araçlarımız sayfasının altındaki “Fotoğraf kaynakları” bölümünü silmeyin. Bilgiler `src/data/araclar.ts` içindeki `fotografKaynaklari` listesinden gelir, fotoğraf değişirse orayı da güncelleyin.

| Dosya | Özgün fotoğraf | Fotoğrafçı | Lisans |
|---|---|---|---|
| `renault-clio-5` | [2019 Renault Clio Iconic Front](https://commons.wikimedia.org/wiki/File:2019_Renault_Clio_Iconic_Front.jpg) | Vauxford | CC BY-SA 4.0 |
| `renault-megane-4-sedan`, `acilis-renault-megane-4-sedan` | [Renault Megane IV Sedan 1X7A5849](https://commons.wikimedia.org/wiki/File:Renault_Megane_IV_Sedan_1X7A5849.jpg) | Alexander Migl | CC BY-SA 4.0 |
| `renault-taliant` | [2021 Renault Taliant 1.0 Joy](https://commons.wikimedia.org/wiki/File:2021_Renault_Taliant_1.0_Joy_(Turkey)_front_view.png) | Mehmet Akif | CC BY 3.0 |
| `fiat-egea-sedan` | [Fiat Tipo Sedan Facelift 1X7A0412](https://commons.wikimedia.org/wiki/File:Fiat_Tipo_Sedan_Facelift_Leonberg_2022_1X7A0412.jpg) | Alexander Migl | CC BY-SA 4.0 |
| `fiat-egea-cross` | [Fiat Tipo Cross 1X7A0340](https://commons.wikimedia.org/wiki/File:Fiat_Tipo_Cross_1X7A0340.jpg) | Alexander Migl | CC BY-SA 4.0 |
| `porsche-cayenne-2012` | [Porsche Cayenne S (92A), Ekim 2011](https://commons.wikimedia.org/wiki/File:Porsche_Cayenne_S_(92A)_%E2%80%93_Frontansicht,_10._Oktober_2011,_W%C3%BClfrath.jpg) | M 93 | CC BY-SA 3.0 DE |

Yapılan değişiklikler: arka plan kaldırıldı, plakalar ve bayi yazıları boşaltıldı, zemin gölgesi eklendi. Düzenlenmiş görseller özgün lisansıyla paylaşılır.

- Egea, Avrupa’da Fiat Tipo adıyla satılır. Fotoğraflar bu sürüme aittir, kasa aynıdır.
- Taliant görseli bir YouTube videosundan alınmış karedir. Lisansı Commons sayfasındaki beyana dayanır.
- Cayenne fotoğrafı 2012 ile aynı kasadaki (958/92A, makyaj öncesi) bir S modelidir.

## Logo ve yazı tipi

- `public/logo/mutlu-rent-a-car-koyu.svg`: açık zemin için siyah
- `public/logo/mutlu-rent-a-car-acik.svg`: koyu zemin için beyaz
- “MUTLU” harfleri bu proje için dik ve büyük harfle çizildi. “RENT A CAR” satırı Archivo’dan uyarlandı.
- Yazı tipi: [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License 1.1, ticari kullanıma açık. `public/fonts/` içindeki dosyalar Türkçe karakterleri içerecek şekilde küçültüldü. Lisans metni `public/fonts/OFL.txt`.

## Yayından önce

- [ ] Fotoğrafları onaylayın veya kendi araçlarınızın fotoğraflarıyla değiştirin
- [ ] Alan adı belli olunca `astro.config.mjs` dosyasına `site` değerini yazın
- [ ] `src/data/firma.ts` içinde `yayinda: true` yapın. `false` iken tüm sayfalar `noindex` taşır.
