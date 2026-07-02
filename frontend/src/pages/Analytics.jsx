import { useEffect } from "react";

/**
 * Loads Meta Pixel and Google Analytics only if the corresponding
 * env vars are set to a real ID (not the placeholder value).
 *
 * Configure in /app/frontend/.env:
 *   REACT_APP_META_PIXEL_ID=1234567890
 *   REACT_APP_GA_MEASUREMENT_ID=G-XXXXXXXXXX
 */
export default function Analytics() {
  useEffect(() => {
    const pixelId = process.env.REACT_APP_META_PIXEL_ID;
    const gaId = process.env.REACT_APP_GA_MEASUREMENT_ID;

    if (pixelId && pixelId !== "YOUR_PIXEL_ID" && !window.__mp_loaded) {
      window.__mp_loaded = true;
      (function (f, b, e, v, n, t, s) {
        if (f.fbq) return;
        n = f.fbq = function () {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
        t = b.createElement(e); t.async = true; t.src = v;
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
      })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", pixelId);
      window.fbq("track", "PageView");
    }

    if (gaId && gaId !== "YOUR_GA_ID" && !window.__ga_loaded) {
      window.__ga_loaded = true;
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", gaId, { anonymize_ip: true });
    }
  }, []);

  return null;
}

/**
 * Fires standard conversion events when a lead is submitted successfully.
 * Called by EnquiryModal after the API responds with status=success.
 */
export function trackLead(details = {}) {
  try {
    if (window.fbq) {
      window.fbq("track", "Lead", {
        content_name: "Strategic Partner Enquiry",
        value: 1,
        currency: "INR",
        ...details,
      });
    }
    if (window.gtag) {
      window.gtag("event", "generate_lead", {
        event_category: "engagement",
        event_label: "Strategic Partner Enquiry",
        value: 1,
        ...details,
      });
    }
  } catch (_) { /* no-op */ }
}
