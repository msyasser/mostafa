"use client";

import { useEffect } from "react";
import { track } from "@/src/lib/track";

// Tells GA4 and the Meta Pixel (as "Purchase") that someone landed here after paying, so ads can be measured
// and optimised for real sales. Sent once per payment in a browser tab. Not a sale: a free-coupon enrolment
// (?granted=1), a failed payment (Paymob adds success=false), or opening the page without a Paymob transaction.
export default function PurchaseEvent({ granted }) {
    useEffect(() => {
        if (granted) return;
        // The server also sends this purchase to Meta (Conversions API) with the id pm-<Paymob transaction id>;
        // the same id here makes Meta count the sale once. Paymob adds ?id=<transaction id> to the return link.
        let txn = "", cents = 0;
        try {
            const q = new URLSearchParams(window.location.search);
            txn = q.get("id") || "";
            cents = Number(q.get("amount_cents")) || 0; // the amount Paymob charged, in piasters
            if (q.get("success") === "false") return;
        } catch {
            // no query string
        }
        if (!/^\d{3,20}$/.test(txn)) return;
        const eventId = `pm-${txn}`;
        try {
            if (sessionStorage.getItem("course_purchase_sent") === eventId) return;
            sessionStorage.setItem("course_purchase_sent", eventId);
        } catch {
            // storage blocked: send anyway
        }
        const amount = cents > 0 && cents < 100000000 ? { value: cents / 100, currency: "EGP" } : {};
        track("course_purchase", { place: "thanks_page" }, { eventId, ...amount });
        // GA4's standard event: fills its revenue reports, and GA4 ignores a repeat of the same transaction_id.
        track("purchase", {
            transaction_id: eventId,
            ...amount,
            items: [{ item_id: "notion-course", item_name: "notion-course", quantity: 1, ...(amount.value ? { price: amount.value } : {}) }],
        });
    }, [granted]);
    return null;
}
