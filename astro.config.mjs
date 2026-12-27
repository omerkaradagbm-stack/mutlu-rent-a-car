// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Özel alan adı alınınca yalnızca bu satır değişir.
  site: 'https://mutlu-rent-a-car.omerkaradagbm.workers.dev',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  // Betikler ayrı dosyada kalır, böylece güvenlik politikası satır içi betiğe izin vermez.
  vite: { build: { assetsInlineLimit: 0 } },
});
