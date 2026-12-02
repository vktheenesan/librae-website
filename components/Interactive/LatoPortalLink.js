'use client';

import { trackLatoDashboardClick } from '@/lib/analytics';

export default function LatoPortalLink({ children, style, sourcePage = 'lato_page' }) {
  return (
    <a
      href="https://lato.librae.work"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLatoDashboardClick(sourcePage)}
      style={style}
    >
      {children}
    </a>
  );
}
