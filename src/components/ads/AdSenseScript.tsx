import Script from 'next/script';
import { adsenseClientId, adsenseEnabled } from '@/lib/env';

/** Carrega o script do AdSense apenas quando a conta estiver configurada e habilitada. */
export function AdSenseScript() {
  if (!adsenseEnabled) return null;
  return (
    <Script
      id="adsbygoogle-init"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClientId}`}
    />
  );
}
