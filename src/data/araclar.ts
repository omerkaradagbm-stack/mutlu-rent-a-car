// Araç kataloğunun tek kaynağı. Her kayıt sitede ayrı bir karttır.
// Benzinli ve dizel seçenekler ayrı kayıt olarak tutulur, birleştirilmez.
// Sıralama buradaki sıradır: aynı modelin kayıtlarını art arda yazın.

export type Yakit = 'Benzinli' | 'Dizel';
export type Vites = 'Otomatik' | 'Manuel';

export interface Arac {
  /** Kalıcı kart kimliği. İleride rezervasyon için kullanılacak, değiştirmeyin. */
  id: string;
  model: string;
  /** Yalnızca ziyaretçiye gösterilecekse yazın. */
  yil?: number;
  vites: Vites;
  yakit: Yakit;
  /** src/assets/araclar/ içindeki dosyanın uzantısız adı. */
  gorsel: string;
  /** Görselin alternatif metninde kullanılan kasa tanımı. */
  kasa: string;
}

export const araclar: Arac[] = [
  {
    id: 'clio5-benzin',
    model: 'Renault Clio 5',
    vites: 'Otomatik',
    yakit: 'Benzinli',
    gorsel: 'renault-clio-5',
    kasa: 'hatchback',
  },
  {
    id: 'megane4-benzin',
    model: 'Renault Mégane 4 Sedan',
    vites: 'Otomatik',
    yakit: 'Benzinli',
    gorsel: 'renault-megane-4-sedan',
    kasa: 'sedan',
  },
  {
    id: 'megane4-dizel',
    model: 'Renault Mégane 4 Sedan',
    vites: 'Otomatik',
    yakit: 'Dizel',
    gorsel: 'renault-megane-4-sedan',
    kasa: 'sedan',
  },
  {
    id: 'taliant-benzin',
    model: 'Renault Taliant',
    vites: 'Otomatik',
    yakit: 'Benzinli',
    gorsel: 'renault-taliant',
    kasa: 'sedan',
  },
  {
    id: 'egea-sedan-benzin',
    model: 'Fiat Egea Sedan',
    vites: 'Manuel',
    yakit: 'Benzinli',
    gorsel: 'fiat-egea-sedan',
    kasa: 'sedan',
  },
  {
    id: 'egea-sedan-dizel',
    model: 'Fiat Egea Sedan',
    vites: 'Manuel',
    yakit: 'Dizel',
    gorsel: 'fiat-egea-sedan',
    kasa: 'sedan',
  },
  {
    id: 'egea-cross-benzin',
    model: 'Fiat Egea Cross',
    vites: 'Otomatik',
    yakit: 'Benzinli',
    gorsel: 'fiat-egea-cross',
    kasa: 'crossover',
  },
  {
    id: 'egea-cross-dizel',
    model: 'Fiat Egea Cross',
    vites: 'Otomatik',
    yakit: 'Dizel',
    gorsel: 'fiat-egea-cross',
    kasa: 'crossover',
  },
  {
    id: 'cayenne-2012-dizel',
    model: 'Porsche Cayenne',
    yil: 2012,
    vites: 'Otomatik',
    yakit: 'Dizel',
    gorsel: 'porsche-cayenne-2012',
    kasa: 'SUV',
  },
];

/** Ana sayfada gösterilen kartlar. */
export const oneCikanlar = ['clio5-benzin', 'megane4-dizel', 'egea-cross-benzin'];

/**
 * Fotoğrafların zorunlu kaynak bilgisi. Araçlarımız sayfasının altında gösterilir.
 * CC BY-SA lisansı fotoğrafçının ve değişikliğin belirtilmesini ister, silmeyin.
 */
export const fotografKaynaklari = [
  {
    model: 'Renault Clio 5',
    yapan: 'Vauxford',
    dosya: '2019_Renault_Clio_Iconic_Front.jpg',
    lisans: 'CC BY-SA 4.0',
    lisansAdresi: 'https://creativecommons.org/licenses/by-sa/4.0/deed.tr',
  },
  {
    model: 'Renault Mégane 4 Sedan',
    yapan: 'Alexander Migl',
    dosya: 'Renault_Megane_IV_Sedan_1X7A5849.jpg',
    lisans: 'CC BY-SA 4.0',
    lisansAdresi: 'https://creativecommons.org/licenses/by-sa/4.0/deed.tr',
  },
  {
    model: 'Renault Taliant',
    yapan: 'Mehmet Akif',
    dosya: '2021_Renault_Taliant_1.0_Joy_(Turkey)_front_view.png',
    lisans: 'CC BY 3.0',
    lisansAdresi: 'https://creativecommons.org/licenses/by/3.0/deed.tr',
  },
  {
    model: 'Fiat Egea Sedan',
    yapan: 'Alexander Migl',
    dosya: 'Fiat_Tipo_Sedan_Facelift_Leonberg_2022_1X7A0412.jpg',
    lisans: 'CC BY-SA 4.0',
    lisansAdresi: 'https://creativecommons.org/licenses/by-sa/4.0/deed.tr',
  },
  {
    model: 'Fiat Egea Cross',
    yapan: 'Alexander Migl',
    dosya: 'Fiat_Tipo_Cross_1X7A0340.jpg',
    lisans: 'CC BY-SA 4.0',
    lisansAdresi: 'https://creativecommons.org/licenses/by-sa/4.0/deed.tr',
  },
  {
    model: 'Porsche Cayenne (2012)',
    yapan: 'M 93',
    dosya: 'Porsche_Cayenne_S_(92A)_–_Frontansicht,_10._Oktober_2011,_Wülfrath.jpg',
    lisans: 'CC BY-SA 3.0 DE',
    lisansAdresi: 'https://creativecommons.org/licenses/by-sa/3.0/de/deed.en',
  },
].map((kaynak) => ({
  ...kaynak,
  adres: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(kaynak.dosya)}`,
}));
