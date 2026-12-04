export const CURRENCY_SYMBOLS: Record<string, string> = {
  AUD: "A$",
  "A$": "A$",
  USD: "$",
  "$": "$",
  CAD: "C$",
  "C$": "C$",
  CNY: "¥",
  RMB: "¥",
  "¥": "¥",
  INR: "₹",
  "₹": "₹",
  EUR: "€",
  "€": "€",
  GBP: "£",
  "£": "£",
  NPR: "Rs.",
  ZAR: "R",
  SAR: "SAR ",
  KWD: "KD ",
  CHF: "CHF ",
  PLN: "zł",
};

export function resolveCurrencySymbol(currency: string | undefined, fallback = "A$"): string {
  if (!currency) return fallback;
  return CURRENCY_SYMBOLS[currency] ?? currency;
}

export function formatMoneyAmount(raw: string | undefined, locale = "en-AU"): string {
  const num = parseFloat((raw || "0").replace(/[^0-9.-]/g, ""));
  if (Number.isNaN(num)) return "0.00";
  return num.toLocaleString(locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
