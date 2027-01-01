"use client";

import { useSyncExternalStore } from "react";
import { useLocale, useTranslations } from "next-intl";
import { localAmount } from "@/src/lib/courseCurrencies";
import { course } from "../_data/course";

// The coupon accepted in the enrollment form, shared with every other price on the page (hero line, big price,
// floating bar). Both numbers come from the platform's coupon/check answer; null means no coupon.
let current = null; // { priceCents, finalCents }
const listeners = new Set();

export function publishCoupon(coupon) {
    current = coupon && coupon.finalCents < coupon.priceCents ? coupon : null;
    listeners.forEach((notify) => notify());
}

const subscribe = (notify) => {
    listeners.add(notify);
    return () => listeners.delete(notify);
};
const useCoupon = () => useSyncExternalStore(subscribe, () => current, () => null);

// Same digits as the prices written in the messages files ("1,500").
const money = (cents) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(cents / 100);

function Old({ children, className = "opacity-70" }) {
    const t = useTranslations("NotionCoursePage.enroll");
    return (
        <>
            <span className="sr-only">{t("oldPrice")} </span>
            <s className={className}>{children}</s>
        </>
    );
}

function New({ children, className = "" }) {
    const t = useTranslations("NotionCoursePage.enroll");
    return (
        <>
            <span className="sr-only"> {t("newPrice")} </span>
            <b className={`font-bold ${className}`}>{children}</b>
        </>
    );
}

// The visitor's country, from the cookie the middleware sets. It does not change while the page is open.
const noSubscription = () => () => {};
const readCountry = () => (document.cookie.match(/(?:^|; )geo_country=([A-Z]{2})/) || [])[1] || "";
const useCountry = () => useSyncExternalStore(noSubscription, readCountry, () => "");
const useInBrowser = () => useSyncExternalStore(noSubscription, () => true, () => false);

// Outside Egypt the main price is in the visitor's own currency: an estimate, the charge is always in EGP.
// -> null in Egypt and for an unknown country, else { now, before } (`before` only with a coupon, `now` null when free).
function useLocalPrice(rates) {
    const locale = useLocale();
    const country = useCountry();
    const coupon = useCoupon();
    const full = localAmount(coupon ? coupon.priceCents / 100 : course.priceEgp, country, rates, locale);
    if (!full) return null;
    return coupon ? { now: localAmount(coupon.finalCents / 100, country, rates, locale), before: full } : { now: full };
}

// A line such as "1,500 EGP · one-time payment": its first part is the price. With a coupon the new price comes beside it.
export function PriceLine({ text, rates, newClassName }) {
    const t = useTranslations("NotionCoursePage.enroll");
    const coupon = useCoupon();
    const local = useLocalPrice(rates);
    const inBrowser = useInBrowser();
    const [price, ...rest] = text.split(" · ");
    const number = price.match(/\d[\d,.]*/)?.[0];
    const tail = rest.length ? ` · ${rest.join(" · ")}` : "";

    const about = ({ number: n, unit }) => t("localApprox", { amount: `${n} ${unit}` });
    if (local && !coupon) return about(local.now) + tail;
    if (!coupon || !number) return inBrowser ? text : <span className="price-wait">{text}</span>;

    if (coupon.finalCents <= 0) {
        return (
            <>
                <Old>{local ? about(local.before) : price}</Old> <New className={newClassName}>{t("form.coupon.free")}</New>
                {tail}
            </>
        );
    }
    if (local) {
        return (
            <>
                <Old>{local.before.number}</Old> <New className={newClassName}>{about(local.now)}</New>
                {tail}
            </>
        );
    }
    const [before, after] = price.split(number);
    return (
        <>
            {before}
            <Old>{money(coupon.priceCents)}</Old> <New className={newClassName}>{money(coupon.finalCents)}</New>
            {after}
            {tail}
        </>
    );
}

// The big price of the enrollment box.
export function BigPrice({ rates }) {
    const t = useTranslations("NotionCoursePage.enroll");
    const coupon = useCoupon();
    const local = useLocalPrice(rates);
    const inBrowser = useInBrowser();
    const free = coupon && coupon.finalCents <= 0;
    const old = coupon && (local ? local.before.number : money(coupon.priceCents));
    const now = local ? local.now?.number : coupon ? money(coupon.finalCents) : t("priceValue");
    return (
        <div className={inBrowser ? "" : "price-wait"}>
            {local && !free && <p className="mb-1 text-base text-neutral-300">{t("localAbout")}</p>}
            <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
                {coupon && (
                    <span className="pb-1 text-[34px] font-medium leading-none text-neutral-400">
                        <Old className=""><bdi dir="ltr">{old}</bdi></Old>
                    </span>
                )}
                <span className="text-[64px] font-semibold leading-none text-main">
                    {coupon && <span className="sr-only">{t("newPrice")} </span>}
                    {free ? t("form.coupon.free") : <bdi dir="ltr">{now}</bdi>}
                </span>
                {!free && <span className="pb-2 text-lg text-white">{local ? local.now.unit : t("priceUnit")}</span>}
            </div>
        </div>
    );
}

// Outside Egypt, under the local price: the exact amount that is charged, in EGP.
export function ChargedInEgp({ rates, className }) {
    const t = useTranslations("NotionCoursePage.enroll");
    const coupon = useCoupon();
    const local = useLocalPrice(rates);
    if (!local?.now) return null;
    const amount = `${money(coupon ? coupon.finalCents : course.priceEgp * 100)} ${t("form.coupon.unit")}`;
    return <p className={className}>{t("charged", { amount })}</p>;
}
