"use client";

import { useEffect, useState } from "react";
import Script from "next/script";
import Link from "next/link";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID?.trim() || "";
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || "";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";
const HAS_TRACKING = Boolean(GA_ID || GTM_ID || META_PIXEL_ID);
const CONSENT_KEY = "trivex_analytics_consent";

export function AnalyticsBanner() {
  const [consent, setConsent] = useState("loading");

  useEffect(() => {
    if (!HAS_TRACKING) return;
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setConsent(saved === "granted" || saved === "denied" ? saved : "unknown");
    } catch {
      setConsent("unknown");
    }
  }, []);

  if (!HAS_TRACKING) return null;

  function saveChoice(value) {
    setConsent(value);
    try {
      window.localStorage.setItem(CONSENT_KEY, value);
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
          className="fixed bottom-4 left-4 z-40 max-w-sm rounded-xl border border-line bg-paper p-4 shadow-md"
        >
          <p className="text-xs text-body">
            We use optional analytics cookies only with your permission.{" "}
            <Link href="/privacy-policy" className="font-semibold text-blue underline">
              Privacy Policy
            </Link>
          </p>
          <div className="mt-3 flex gap-2">
            <button
              type="button"
              onClick={() => saveChoice("granted")}
              className="rounded-xl bg-blue px-3.5 py-1.5 text-xs font-semibold text-paper"
            >
              Accept
            </button>
            <button
              type="button"
              onClick={() => saveChoice("denied")}
              className="rounded-xl border border-line bg-paper px-3.5 py-1.5 text-xs font-semibold text-navy"
            >
              Decline
            </button>
          </div>
        </aside>
      ) : null}
    </>
  );
}
