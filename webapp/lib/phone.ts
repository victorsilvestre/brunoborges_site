import { getCountry, getCountryByDialCode, type Country } from './countries';

const DDDS = new Set([
  '11', '12', '13', '14', '15', '16', '17', '18', '19',
  '21', '22', '24', '27', '28',
  '31', '32', '33', '34', '35', '37', '38',
  '41', '42', '43', '44', '45', '46', '47', '48', '49',
  '51', '53', '54', '55',
  '61', '62', '63', '64', '65', '66', '67', '68', '69',
  '71', '73', '74', '75', '77', '79',
  '81', '82', '83', '84', '85', '86', '87', '88', '89',
  '91', '92', '93', '94', '95', '96', '97', '98', '99',
]);

/**
 * Deixa só DDD + número, sem zeros à esquerda e sem o código do país.
 *
 * O 55 também é um DDD (Santa Maria/RS), por isso só é removido quando sobra
 * dígito para ser código do país. Com 12 dígitos e um 9 depois do 55 não dá
 * para saber (DDD 55 com um dígito a mais ou +55 com DDD 9x ainda incompleto),
 * então o número fica como está e a validação pede para conferir.
 */
export function cleanBrazilianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '').replace(/^0+/, '');
  if (!digits.startsWith('55')) return digits;
  const hasCountryCode = digits.length >= 13 || (digits.length === 12 && digits[2] !== '9');
  return hasCountryCode ? digits.slice(2).replace(/^0+/, '') : digits;
}

/** Formata enquanto a pessoa digita: (11) 99999-9999. */
export function maskBrazilianPhone(raw: string): string {
  const cleaned = cleanBrazilianPhone(raw);
  // O 12º dígito fica visível só no caso ambíguo descrito acima.
  const digits = cleaned.slice(0, cleaned.startsWith('559') ? 12 : 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

/**
 * Reconhece um número colado ou preenchido com código do país (+351..., 00351...).
 * `current` é o país já escolhido: vence quando o código é o mesmo (+1 vale para
 * Estados Unidos, Canadá e outros).
 */
export function splitDialCode(raw: string, current: string): { country: Country; national: string } | null {
  const text = raw.trim();
  const hasPlus = text.startsWith('+');
  if (!hasPlus && !text.startsWith('00')) return null;

  const rest = hasPlus ? text.slice(1) : text.slice(2);
  const digits = rest.replace(/\D/g, '');
  for (let length = 1; length <= 3 && length <= digits.length; length++) {
    const dialCode = digits.slice(0, length);
    // "0011..." costuma ser DDD 11 com zeros na frente, não +1.
    if (dialCode === '1' && !hasPlus) return null;
    const chosen = getCountry(current);
    const country = chosen?.dialCode === dialCode ? chosen : getCountryByDialCode(dialCode);
    if (country) {
      // Pula os dígitos do código mantendo a formatação do restante.
      const afterCode = rest.replace(new RegExp(`^\\D*${dialCode.split('').join('\\D*')}`), '');
      return { country, national: afterCode.replace(/^[^\d(]+/, '') };
    }
  }
  return null;
}

/** Valor do campo enquanto a pessoa digita, conforme o país escolhido. */
export function formatPhoneInput(raw: string, iso: string): string {
  // Código do país ainda incompleto ("+3", "003"): deixa digitar até dar para reconhecer.
  if (/^\s*(\+\d{0,2}|0|00\d{0,2})$/.test(raw)) return raw.trim();
  if (iso === 'BR') return maskBrazilianPhone(raw);
  return raw.replace(/[^\d\s().-]/g, '').replace(/^\s+/, '').slice(0, 20);
}

/** Número no formato +55DDDNÚMERO, ou null se não for um telefone brasileiro válido. */
export function toE164Brazil(raw: string): string | null {
  const digits = cleanBrazilianPhone(raw);
  const isMobile = /^\d{2}9\d{8}$/.test(digits);
  // WhatsApp Business aceita telefone fixo.
  const isLandline = /^\d{2}[2-5]\d{7}$/.test(digits);
  if ((!isMobile && !isLandline) || !DDDS.has(digits.slice(0, 2))) return null;
  return `+55${digits}`;
}
