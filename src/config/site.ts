export type PackageKey = 'starter' | 'bisnis' | 'pro';

export interface PackageInfo {
  name: string;
  ribbonLabel: string;
  price: string;
}

export const PACKAGE_INFO: Record<PackageKey, PackageInfo> = {
  starter: {
    name: 'Starter',
    ribbonLabel: 'Contoh Paket Starter',
    price: 'Harga Perintis Rp 700.000',
  },
  bisnis: {
    name: 'Bisnis',
    ribbonLabel: 'Contoh Paket Bisnis',
    price: 'Harga Perintis Rp 1.500.000',
  },
  pro: {
    name: 'Profesional',
    ribbonLabel: 'Contoh Paket Profesional',
    price: 'Harga Perintis Rp 2.500.000',
  },
};

export const ACTIVE_PACKAGE: PackageKey = 'pro';

export const SHOW_DEMO_RIBBON = true;

export const ALLOW_INDEXING = false;

export const SITE_URL = 'https://REPLACE-ME.netlify.app';

export const MAPS_EMBED_URL =
  'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1sPekalongan,+Jawa+Tengah!6i13';

export const WHATSAPP_NUMBER = '6285640066619';

export const DEFAULT_WA_MESSAGE = `Halo, saya tertarik melihat contoh website SMA Nusa Cendekia (Paket ${PACKAGE_INFO[ACTIVE_PACKAGE].name}) dari Mizumoto Creative Studio.`;

export function buildWhatsAppUrl(message: string = DEFAULT_WA_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildContactWhatsAppMessage(
  name: string,
  whatsapp: string,
  message: string,
): string {
  const packageName = PACKAGE_INFO[ACTIVE_PACKAGE].name;
  return `Halo, saya ${name.trim()} (WA: ${whatsapp.trim()}). ${message.trim()} (dikirim dari contoh website SMA Nusa Cendekia, Paket ${packageName}).`;
}
