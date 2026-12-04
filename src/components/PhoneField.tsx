import { useMemo } from "react";
import { COUNTRIES } from "../lib/countries";
import {
  countryName,
  countryOrDefault,
  flagOf,
  formatNational,
  nationalDigits,
  phoneSample,
} from "../lib/phone";

type PhoneFieldProps = {
  countryCode: string;
  digits: string;
  label: string;
  locale: string;
  onCountry: (code: string) => void;
  onChange: (digits: string) => void;
};

// Telegram kabi: davlat tanlanadi, dial kod o'zi qo'yiladi va uzunlik cheklanadi.
export default function PhoneField({
  countryCode,
  digits,
  label,
  locale,
  onCountry,
  onChange,
}: PhoneFieldProps) {
  const country = countryOrDefault(countryCode);

  const options = useMemo(() => {
    const list = COUNTRIES.map((item) => ({
      code: item.code,
      label: `${flagOf(item.code)} ${item.code} · ${countryName(item.code, locale)}`,
    }));
    list.sort((a, b) => a.label.localeCompare(b.label, locale));
    return list;
  }, [locale]);

  return (
    <div className="phone">
      <span className="search-label">{label}</span>
      <div className="phone-row">
        <div className="phone-country">
          <select
            value={country.code}
            aria-label={label}
            onChange={(event) => onCountry(event.target.value)}
          >
            {options.map((option) => (
              <option key={option.code} value={option.code}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <span className="phone-code">{country.dial}</span>
        <input
          className="phone-input"
          inputMode="tel"
          autoComplete="tel-national"
          value={formatNational(digits, country)}
          placeholder={phoneSample(country)}
          onChange={(event) =>
            onChange(nationalDigits(event.target.value, country))
          }
        />
      </div>
    </div>
  );
}
