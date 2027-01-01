// The currency shown to a visitor from each country. Any other country sees US dollars.
// Syria, Lebanon, Sudan and Yemen are left out on purpose (dollars): their official rates can be far from the real ones.
export const COUNTRY_CURRENCY = {
    SA: "SAR", AE: "AED", QA: "QAR", KW: "KWD", BH: "BHD", OM: "OMR", JO: "JOD", IQ: "IQD",
    MA: "MAD", DZ: "DZD", TN: "TND", LY: "LYD",
    TR: "TRY", GB: "GBP", CA: "CAD", AU: "AUD", CH: "CHF", SE: "SEK", NO: "NOK", DK: "DKK", MY: "MYR",
    DE: "EUR", FR: "EUR", IT: "EUR", ES: "EUR", NL: "EUR", BE: "EUR", AT: "EUR", IE: "EUR", PT: "EUR", GR: "EUR", FI: "EUR",
};

// "about" numbers: three digits are enough (3,940 not 3,943.75), small ones keep one decimal (8.7).
function round(amount) {
    if (amount < 20) return Math.round(amount * 10) / 10;
    return amount < 100 ? Math.round(amount) : Number(amount.toPrecision(3));
}

// -> { number: "105", unit: "ريال سعودي" }, or null for Egypt and for an unknown country (they see EGP only).
export function localAmount(egp, country, rates, locale) {
    if (!/^[A-Z]{2}$/.test(country) || country === "EG" || country === "XX" || !(egp > 0)) return null;
    const currency = COUNTRY_CURRENCY[country] || "USD";
    if (!rates?.[currency]) return null;
    const value = round(egp * rates[currency]);
    const parts = new Intl.NumberFormat(locale === "ar" ? "ar-EG-u-nu-latn" : "en-US", {
        style: "currency",
        currency,
        currencyDisplay: "name",
        minimumFractionDigits: 0,
        maximumFractionDigits: value < 20 ? 1 : 0,
    }).formatToParts(value);
    const isUnit = (part) => part.type === "currency";
    // Intl writes some Arabic names in formal case endings ("درهمًا مغربيًا"); the site says "درهم مغربي".
    const unit = parts.filter(isUnit).map((part) => part.value).join("").replace(/ًا(?=\s|$)/g, "");
    const number = parts.filter((part) => !isUnit(part)).map((part) => part.value).join("").trim();
    return { number, unit };
}
