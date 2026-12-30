import type { UtmParams } from '@/lib/utm';

function slug(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Leva a origem da visita para o checkout da Hotmart.
 * O `sck` é o campo que aparece como "Origem" no relatório de vendas.
 */
export function withSaleOrigin(checkoutUrl: string, utms: UtmParams): string {
  const entries = Object.entries(utms);
  if (entries.length === 0) return checkoutUrl;

  const url = new URL(checkoutUrl);
  for (const [key, value] of entries) url.searchParams.set(key, value);

  const origin = [utms.utm_source, utms.utm_campaign, utms.utm_content]
    .map((value) => slug(value ?? ''))
    .filter(Boolean)
    .join('_');
  if (origin) url.searchParams.set('sck', origin);

  return url.toString();
}
