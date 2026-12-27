import type { Arac } from '../data/araclar';
import { firma } from '../data/firma';

export const gorunenAd = ({ model, yil }: Arac) => (yil ? `${model} (${yil})` : model);

const whatsappBaglantisi = (mesaj: string) =>
  `https://wa.me/${firma.whatsapp}?text=${encodeURIComponent(mesaj)}`;

export const genelWhatsapp = whatsappBaglantisi(firma.genelMesaj);

export const aracWhatsapp = (arac: Arac) =>
  whatsappBaglantisi(
    `Merhaba, ${gorunenAd(arac)} (${arac.yakit}, ${arac.vites}) için fiyat ve müsaitlik bilgisi alabilir miyim?`,
  );
