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

| Dosya | Kaynak | Kullanım izni |
|---|---|---|
| `renault-clio-5` | Site sahibinin ilettiği fotoğraf | **Doğrulanmadı** |
| `renault-megane-4-sedan`, `acilis-renault-megane-4-sedan` | Site sahibinin ilettiği fotoğraf | **Doğrulanmadı** |
| `renault-taliant` | Site sahibinin ilettiği fotoğraf | **Doğrulanmadı** |
| `fiat-egea-sedan` | Site sahibinin ilettiği fotoğraf | **Doğrulanmadı** |
| `fiat-egea-cross` | Site sahibinin ilettiği fotoğraf | **Doğrulanmadı** |
| `porsche-cayenne-2012` | [Porsche Cayenne S (92A), Ekim 2011](https://commons.wikimedia.org/wiki/File:Porsche_Cayenne_S_(92A)_%E2%80%93_Frontansicht,_10._Oktober_2011,_W%C3%BClfrath.jpg), M 93 | CC BY-SA 3.0 DE, ticari kullanıma açık |

Site sahibinin ilettiği Renault ve Fiat fotoğrafları üretici tanıtım görsellerine benziyor. Ticari kullanım izni alınmalı veya görseller değiştirilmelidir.

Cayenne fotoğrafının lisansı, fotoğrafçının ve lisansın **sitede** belirtilmesini ister. Bu yüzden Araçlarımız sayfasının altındaki “Fotoğraf kaynakları” bölümünü silmeyin. Bilgi `src/data/araclar.ts` içindeki `fotografKaynaklari` listesinden gelir. Fotoğraf 2012 ile aynı kasadaki (958/92A, makyaj öncesi) bir S modelidir.

Yapılan değişiklikler: arka plan kaldırıldı, tescil plakaları boşaltıldı, zemin gölgesi eklendi. Mégane’da camdaki turuncu yansıma azaltıldı.

## Logo ve yazı tipi

- `public/logo/mutlu-rent-a-car-koyu.svg`: açık zemin için siyah
- `public/logo/mutlu-rent-a-car-acik.svg`: koyu zemin için beyaz
- “MUTLU” harfleri bu proje için dik ve büyük harfle çizildi. “RENT A CAR” satırı Archivo’dan uyarlandı.
- Yazı tipi: [Archivo](https://github.com/Omnibus-Type/Archivo), SIL Open Font License 1.1, ticari kullanıma açık. `public/fonts/` içindeki dosyalar Türkçe karakterleri içerecek şekilde küçültüldü. Lisans metni `public/fonts/OFL.txt`.

## Yayın

Site Cloudflare Workers üzerinde ücretsiz adreste yayınlanır: <https://mutlu-rent-a-car.omerkaradagbm.workers.dev/>

- `main` dalına giren her değişiklik Cloudflare tarafından derlenip canlıya alınır (`npm run build`, ardından `npx wrangler deploy`).
- Diğer dallar için `npx wrangler preview` ile ayrı bir önizleme adresi oluşur. Önizlemeler arama motorlarına kapalıdır.
- Cloudflare ayarları `wrangler.jsonc`, güvenlik ve önbellek başlıkları `public/_headers` dosyasındadır.
- `npx wrangler dev` siteyi derlemeden sonra Cloudflare’deki davranışıyla yerelde açar.
- Özel alan adı alınırsa `astro.config.mjs` içindeki `site` değerini değiştirin. Site haritası, paylaşım bağlantıları ve kanonik adresler buradan gelir.
- Siteyi arama motorlarına kapatmak için `src/data/firma.ts` içinde `yayinda: false` yapın.
- `public/paylasim.jpg`, bağlantı paylaşıldığında görünen 1200×630 görseldir. Mégane fotoğrafı değişirse bunu da yenileyin.

## Açık konu

- [ ] Renault ve Fiat fotoğraflarının ticari kullanım iznini alın veya fotoğrafları değiştirin
