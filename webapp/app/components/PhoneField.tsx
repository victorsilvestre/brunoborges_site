'use client';

import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { COMMON_COUNTRIES, COUNTRIES, DEFAULT_COUNTRY, getCountry, type Country } from '@/lib/countries';
import { formatPhoneInput, splitDialCode } from '@/lib/phone';

interface PhoneFieldProps {
  id: string;
  value: string;
  /** Sigla do país escolhido. */
  country: string;
  isDark: boolean;
  onChange: (value: string, country: string) => void;
}

const commonCountries = COMMON_COUNTRIES.map(iso => getCountry(iso)!);
const otherCountries = COUNTRIES.filter(({ iso }) => !COMMON_COUNTRIES.includes(iso));

const renderOption = ({ iso, name, dialCode }: Country) => (
  <option key={iso} value={iso}>
    {name} (+{dialCode})
  </option>
);

export function PhoneField({ id, value, country, isDark, onChange }: PhoneFieldProps) {
  const selected = getCountry(country) ?? getCountry(DEFAULT_COUNTRY)!;

  function handleNumberChange(raw: string) {
    const typed = splitDialCode(raw, country);
    const iso = typed?.country.iso ?? country;
    onChange(formatPhoneInput(typed?.national ?? raw, iso), iso);
  }

  return (
    <div
      className={[
        'field-group flex w-full rounded-xl border text-sm transition-all',
        'focus-within:border-[var(--green-border)] focus-within:ring-2 focus-within:ring-[var(--green-dim)]',
        isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-[var(--dark-pure)]',
      ].join(' ')}
    >
      {/* O select nativo fica invisível por cima: no celular abre a lista do próprio aparelho. */}
      <div
        className={[
          'relative flex shrink-0 items-center gap-1 rounded-l-[11px] border-r pl-2.5 pr-1.5 sm:gap-1.5 sm:pl-3 sm:pr-2 transition-colors',
          'has-[select:focus-visible]:bg-[var(--green-dim)]',
          isDark ? 'border-white/10 hover:bg-white/5' : 'border-slate-200 hover:bg-slate-50',
        ].join(' ')}
      >
        <Image
          src={`/images/flags/${selected.iso}.svg`}
          alt=""
          width={21}
          height={14}
          className="h-3.5 w-[21px] rounded-[2px] object-cover ring-1 ring-black/10"
        />
        <span aria-hidden="true" className="tabular-nums">+{selected.dialCode}</span>
        <ChevronDown aria-hidden="true" className="h-3.5 w-3.5 opacity-50" />
        <select
          aria-label="País do WhatsApp"
          value={selected.iso}
          onChange={e => onChange(formatPhoneInput(value.replace(/\D/g, ''), e.target.value), e.target.value)}
          autoComplete="off"
          className="absolute inset-0 h-full w-full cursor-pointer appearance-none bg-white text-[var(--dark-pure)] opacity-0"
        >
          <optgroup label="Mais comuns">{commonCountries.map(renderOption)}</optgroup>
          <optgroup label="Outros países">{otherCountries.map(renderOption)}</optgroup>
        </select>
      </div>
      <input
        id={id}
        type="tel"
        placeholder={selected.iso === 'BR' ? '(11) 99999-9999' : 'Seu número'}
        value={value}
        onChange={e => handleNumberChange(e.target.value)}
        required
        autoComplete="tel"
        className={`min-w-0 flex-1 rounded-r-xl bg-transparent px-2.5 py-3 sm:px-3 outline-none ${
          isDark ? 'placeholder:text-white/30' : 'placeholder:text-slate-400'
        }`}
      />
    </div>
  );
}
