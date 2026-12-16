"use client";

import { useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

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

// A line such as "1,500 EGP · one-time payment": with a coupon, the price in its first part gets the new one beside it.
export function PriceLine({ text, newClassName }) {
    const t = useTranslations("NotionCoursePage.enroll");
    const coupon = useCoupon();
    const [price, ...rest] = text.split(" · ");
    const number = price.match(/\d[\d,.]*/)?.[0];
    if (!coupon || !number) return text;

    const tail = rest.length ? ` · ${rest.join(" · ")}` : "";
    if (coupon.finalCents <= 0) {
        return (
            <>
                <Old>{price}</Old> <New className={newClassName}>{t("form.coupon.free")}</New>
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
export function BigPrice() {
    const t = useTranslations("NotionCoursePage.enroll");
    const coupon = useCoupon();
    const free = coupon && coupon.finalCents <= 0;
    return (
        <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
            {coupon && (
                <span className="pb-1 text-[34px] font-medium leading-none text-neutral-400">
                    <Old className=""><bdi dir="ltr">{money(coupon.priceCents)}</bdi></Old>
                </span>
            )}
            <span className="text-[64px] font-semibold leading-none text-main">
                {coupon && <span className="sr-only">{t("newPrice")} </span>}
                {free ? t("form.coupon.free") : <bdi dir="ltr">{coupon ? money(coupon.finalCents) : t("priceValue")}</bdi>}
            </span>
            {!free && <span className="pb-2 text-lg text-white">{t("priceUnit")}</span>}
        </div>
    );
}
