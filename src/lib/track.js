// Site events that are also sent to Meta (Facebook / Instagram ads) as standard events, so ads can
// optimise for them and retarget. Only sent when the Meta Pixel is on (NEXT_PUBLIC_META_PIXEL_ID).
const META_EVENTS = {
    course_notify_signup: "Lead",
    course_checkout_start: "InitiateCheckout",
    course_purchase: "Purchase",
};

// Both Google Analytics and the Meta Pixel are set up lazily (after the page is idle). An event fired on page load
// (a purchase on the thanks page) can come first, so wait for them, up to ~30 s, instead of losing the event.
const RETRY_MS = 300;
const MAX_TRIES = 100;

// Sends a custom event to Google Analytics 4 (and to Meta when it is listed above).
export function track(name, params = {}, options = {}) {
    if (typeof window === "undefined") return;
    sendGoogle(name, params, 0);
    const metaEvent = META_EVENTS[name];
    if (metaEvent) sendMeta(metaEvent, options, 0);
}

// window.gtag is defined by the snippet in the layout, which also queues the "config" command. Google silently
// drops events that are queued before "config", so never push to dataLayer before window.gtag exists.
function sendGoogle(name, params, tries) {
    try {
        if (typeof window.gtag === "function") {
            window.gtag("event", name, params);
        } else if (tries < MAX_TRIES) {
            setTimeout(() => sendGoogle(name, params, tries + 1), RETRY_MS);
        }
    } catch {
        // analytics must never break the page
    }
}

function sendMeta(metaEvent, options, tries) {
    try {
        if (typeof window.fbq === "function") {
            window.fbq("track", metaEvent, { content_name: "notion-course", ...(options.value > 0 ? { value: options.value, currency: options.currency || "EGP" } : {}) }, options.eventId ? { eventID: options.eventId } : undefined);
        } else if (tries < MAX_TRIES) {
            setTimeout(() => sendMeta(metaEvent, options, tries + 1), RETRY_MS);
        }
    } catch {
        // same rule for the Meta Pixel
    }
}
