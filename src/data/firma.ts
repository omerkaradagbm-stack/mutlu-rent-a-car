// Firma ve iletişim bilgilerinin tek kaynağı.

const haritaHedefi =
  'MUTLU+RENTAL%2C+Bah%C3%A7elievler%2C+Tun%C3%A7dal+Y%C3%BCzatl%C4%B1+Sk.+No%3A29%2C+34100+Bah%C3%A7elievler%2F%C4%B0stanbul';
const haritaKimligi = 'ChIJFSygPuO7yhQRIkz6MnOBGTg';

export const firma = {
  ad: 'Mutlu Rent A Car',

  // false iken bütün sayfalar arama motorlarına kapalıdır (noindex).
  yayinda: false,

  adres: {
    sokak: 'Bahçelievler Mahallesi, Tunçdal Yüzatlı Sokak No: 29',
    postaKodu: '34100',
    ilce: 'Bahçelievler',
    il: 'İstanbul',
  },

  telefon: {
    gorunen: '0543 627 21 28',
    uluslararasi: '+905436272128',
  },

  // wa.me adresinde kullanılan biçim: başında + olmadan, boşluksuz.
  whatsapp: '905436272128',
  genelMesaj:
    'Merhaba, İstanbul’da araç kiralamak istiyorum. Fiyat ve teslimat hakkında bilgi alabilir miyim?',

  instagram: {
    kullanici: '@mutlurental',
    adres: 'https://www.instagram.com/mutlurental/',
  },

  harita: {
    ac: `https://www.google.com/maps/search/?api=1&query=${haritaHedefi}&query_place_id=${haritaKimligi}`,
    yolTarifi: `https://www.google.com/maps/dir/?api=1&destination=${haritaHedefi}&destination_place_id=${haritaKimligi}`,
  },
} as const;
