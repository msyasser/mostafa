// Exchange rates behind the local price on the course page ("about 105 Saudi riyals").
// DISPLAY ONLY: the course is always charged in EGP.
//
// The course page is static and rebuilds itself once a day, so the rates are fetched about once a day
// however many people visit. Source: github.com/fawazahmed0/exchange-api (free, updated daily, CC0: no
// attribution needed). The second address is the project's own backup of the same data.
import { COUNTRY_CURRENCY } from "./courseCurrencies";

const SOURCES = [
    "https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/egp.min.json",
    "https://latest.currency-api.pages.dev/v1/currencies/egp.min.json",
];
const CURRENCIES = [...new Set(["USD", ...Object.values(COUNTRY_CURRENCY)])];

// What 1 EGP was worth on 2027-01-01. Used when every source is down while the site is being built,
// and to refuse an obviously wrong answer.
const FALLBACK = {
    USD: 0.01874, SAR: 0.070274, AED: 0.068822, QAR: 0.068213, KWD: 0.00582,
    BHD: 0.007046, OMR: 0.007205, JOD: 0.013287, IQD: 28.328535, MAD: 0.192776,
    DZD: 2.629164, TND: 0.05887, LYD: 0.122618, TRY: 0.970081, GBP: 0.014763,
    CAD: 0.027019, AUD: 0.028893, CHF: 0.016302, SEK: 0.198649, NOK: 0.187383,
    DKK: 0.132185, MYR: 0.078259, EUR: 0.017731,
};

// A real rate does not triple or drop to a third of the saved one; a broken file might.
const believable = (code, rate) => rate > FALLBACK[code] / 3 && rate < FALLBACK[code] * 3;

async function fetchRates(url) {
    const response = await fetch(url, { next: { revalidate: 86400 }, signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`Exchange rates: HTTP ${response.status}`);
    const { egp } = await response.json();
    const rates = Object.fromEntries(CURRENCIES.map((code) => [code, egp?.[code.toLowerCase()]]));
    if (!CURRENCIES.every((code) => believable(code, rates[code]))) throw new Error("Exchange rates: unexpected answer");
    return rates;
}

// After the build a failure is thrown on purpose: Next.js then keeps serving the last good page,
// with the last good rates, and tries again later.
export async function getCourseRates() {
    let failure;
    for (const url of SOURCES) {
        try {
            return await fetchRates(url);
        } catch (error) {
            failure = error;
        }
    }
    if (process.env.NEXT_PHASE !== "phase-production-build" && process.env.NODE_ENV === "production") throw failure;
    console.warn("Course page uses the saved exchange rates:", failure.message);
    return FALLBACK;
}
