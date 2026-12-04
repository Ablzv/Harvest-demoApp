import { COUNTRIES } from "./countries";
import type { Country } from "./countries";

export type { Country };

const BY_CODE: Record<string, Country> = Object.fromEntries(
  COUNTRIES.map((country) => [country.code, country]),
);

export const countryOrDefault = (code: string): Country =>
  BY_CODE[code] ?? BY_CODE.UZ;

export const flagOf = (code: string): string =>
  /^[A-Z]{2}$/.test(code)
    ? code.replace(/./g, (letter) =>
        String.fromCodePoint(127397 + letter.charCodeAt(0)),
      )
    : "🌍";

type RegionNameFn = (code: string) => string | undefined;
type DisplayNamesCtor = new (
  locales: string[],
  options: { type: "region" },
) => { of: RegionNameFn };

const makeRegionNames = (locale: string): RegionNameFn | null => {
  const ctor = (Intl as unknown as { DisplayNames?: DisplayNamesCtor })
    .DisplayNames;
  if (!ctor) return null;
  try {
    const names = new ctor([locale], { type: "region" });
    return (code: string) => names.of(code);
  } catch {
    return null;
  }
};

const englishNames = makeRegionNames("en");
const nameCache = new Map<string, RegionNameFn | null>();

// Davlat nomi joriy tilga mos kelmasa — inglizcha, u ham bo'lmasa — kod.
export const countryName = (code: string, locale: string): string => {
  if (!nameCache.has(locale)) nameCache.set(locale, makeRegionNames(locale));
  const localized = nameCache.get(locale)?.(code);
  if (localized) return localized;
  return englishNames?.(code) ?? code;
};

export const nationalDigits = (raw: string, country: Country): string =>
  raw.replace(/\D/g, "").slice(0, country.cap);

export const formatNational = (digits: string, country: Country): string => {
  let rest = digits;
  const parts: string[] = [];
  for (const size of country.groups) {
    if (!rest) break;
    parts.push(rest.slice(0, size));
    rest = rest.slice(size);
  }
  if (rest) parts.push(rest);
  return parts.join(" ");
};

export const isPhoneComplete = (digits: string, country: Country): boolean =>
  country.lens.includes(digits.length);

export const fullPhone = (digits: string, country: Country): string =>
  digits ? `${country.dial} ${formatNational(digits, country)}` : "";

export const phoneSample = (country: Country): string =>
  country.groups.map((size) => "9".repeat(size)).join(" ");
