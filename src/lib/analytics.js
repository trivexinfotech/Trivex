"use client";
export function trackEvent(eventName, params) {
    if (typeof window === "undefined")
        return;
    try {
        if (typeof window.gtag === "function") {
            window.gtag("event", eventName, params ?? {});
        }
        if (Array.isArray(window.dataLayer)) {
            window.dataLayer.push({
                event: eventName,
                ...(params ?? {}),
            });
        }
        if (typeof window.fbq === "function") {
            if (eventName === "contact_submit") {
                window.fbq("track", "Lead", params ?? {});
            }
            else {
                window.fbq("trackCustom", eventName, params ?? {});
            }
        }
    }
    catch {
        // Never let analytics block user interaction
    }
}
