import Script from "next/script";
import { GA_MEASUREMENT_ID, analyticsEnabled } from "../lib/analytics";

/** Google tag (gtag.js), loaded by both root layouts. Renders nothing outside production. */
export default function Analytics() {
  if (!analyticsEnabled) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gtag-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');`}
      </Script>
    </>
  );
}
