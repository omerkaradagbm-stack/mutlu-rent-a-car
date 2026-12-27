import { firma } from '../data/firma';

// Cloudflare, derlenen dalın adını WORKERS_CI_BRANCH ile verir.
const dal = process.env.WORKERS_CI_BRANCH;

/** Yalnızca ana dalın derlemesi arama motorlarına açıktır, önizlemeler kapalı kalır. */
export const aramayaAcik = firma.yayinda && (!dal || dal === 'main');

export const sayfalar = ['/', '/araclarimiz/', '/hakkimizda/', '/iletisim/'];
