import { parsePhoneNumberFromString, type CountryCode } from 'libphonenumber-js';
import { DEFAULT_COUNTRY, getCountry, type Country } from './countries';
import { splitDialCode, toE164Brazil } from './phone';

/**
 * Converte o telefone para o formato da Brevo (+CÓDIGO NÚMERO, sem espaços).
 * Usado só no servidor, para a biblioteca de telefones não pesar na página.
 *
 * Fora do Brasil confere apenas se o tamanho é possível no país; se o número
 * existe quem decide é a Brevo, que recusa os inválidos.
 */
export function toE164(raw: string, iso: string = DEFAULT_COUNTRY): { country: Country; phone: string | null } | null {
  const chosen = getCountry(iso);
  if (!chosen) return null;

  const typed = splitDialCode(raw, iso);
  const country = typed?.country ?? chosen;
  const national = typed?.national ?? raw;
  if (country.iso === 'BR') return { country, phone: toE164Brazil(national) };

  const parsed = parsePhoneNumberFromString(national, country.iso as CountryCode);
  if (!parsed?.isPossible() || parsed.countryCallingCode !== country.dialCode) return { country, phone: null };
  return { country, phone: parsed.number };
}
