'use client';

import { useEffect, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { GA_MEASUREMENT_ID, isProductionAnalyticsHost, getSiteEdition } from '@/lib/analytics';

export default function GoogleAnalytics() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPath = useRef('');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isProd = isProductionAnalyticsHost();
    const isDebug = searchParams?.get('debug_mode') === 'true';

    // Disable GA4 if not on production domain and not in debug mode
    if (!isProd && !isDebug) {
      window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
      return;
    } else {
      // Re-enable if on production or debug mode
      window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
    }

    const searchStr = searchParams?.toString();
    const currentPath = pathname + (searchStr ? `?${searchStr}` : '');

    // Prevent duplicate event dispatches for identical paths
    if (lastTrackedPath.current === currentPath) return;
    lastTrackedPath.current = currentPath;

    if (typeof window.gtag === 'function') {
      const pageLocation = window.location.href;
      const siteEdition = getSiteEdition();

      // Configure user property / parameters for regional segmentation
      window.gtag('set', 'user_properties', {
        site_edition: siteEdition,
      });

      // Send explicit page_view event for Next.js SPA navigation
      window.gtag('event', 'page_view', {
        page_title: document.title,
        page_location: pageLocation,
        page_path: currentPath,
        hostname: window.location.hostname,
        site_edition: siteEdition,
        send_to: GA_MEASUREMENT_ID,
        ...(isDebug ? { debug_mode: true } : {}),
      });

      if (isDebug) {
        console.log('[GA4:Debug] page_view dispatched:', {
          currentPath,
          pageLocation,
          siteEdition,
          hostname: window.location.hostname,
        });
      }
    }
  }, [pathname, searchParams]);

  return null;
}
