"use client";

import { useSyncExternalStore } from "react";
import Script from "next/script";
import Link from "next/link";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { Button } from "@/components/ui/button";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";

const HAS_ANY_TRACKING = Boolean(GA_ID || GTM_ID || META_PIXEL_ID);
const CONSENT_KEY = "trivex_analytics_consent";
const CONSENT_EVENT = "trivex-consent-change";

function subscribeConsent(callback) {
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function getConsentSnapshot() {
  try {
    const saved = window.localStorage.getItem(CONSENT_KEY);
    if (saved === "granted" || saved === "denied") return saved;
  } catch {
    // ignore storage errors
  }
  return "unknown";
}

export function AnalyticsProvider() {
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    () => "ssr"
  );

  if (!HAS_ANY_TRACKING) return null;

  function updateConsent(next) {
    try {
      window.localStorage.setItem(CONSENT_KEY, next);
      window.dispatchEvent(new Event(CONSENT_EVENT));
    } catch {
      // ignore storage errors
    }
  }

  return (
    <>
      {consent === "granted" && GA_ID ? <GoogleAnalytics gaId={GA_ID} /> : null}
      {consent === "granted" && GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}

      {consent === "granted" && META_PIXEL_ID ? (
        <Script id="trivex-meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID.replace(/'/g, "")}');fbq('track','PageView');`}
        </Script>
      ) : null}

      {consent === "unknown" ? (
        <aside
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 z-40 max-w-sm folded-plane-glass chamfer-tr border border-ink/15 p-4 shadow-xl"
        >
          <p className="text-xs leading-relaxed text-ink">
            We use optional analytics cookies only with your permission to see
            which pages help visitors.{" "}
            <Link
              href="/privacy-policy"
              className="font-semibold text-blue-ink underline underline-offset-2"
            >
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Button size="sm" onClick={() => updateConsent("granted")}>
              Accept
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => updateConsent("denied")}
            >
              Decline
            </Button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
