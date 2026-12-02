/**
 * Commercial Conversion Intelligence & Analytics Engine
 * Programme ID: LIBRAE-DAI-001 / LIBRAE-GA4
 * 
 * Complies with GA4 standard event models and zero-PII transmission rules.
 * Dispatches to window.gtag if present, and mirrors to internal /api/telemetry.
 */

'use client';

export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-2NBMCP7ZZN';

/**
 * Checks if current runtime is a production environment
 * Excludes localhost, 127.0.0.1, and vercel preview builds unless explicit debug is requested
 */
export function isProductionAnalyticsHost() {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return host === 'librae.work' ||
         host === 'india.librae.work' ||
         host === 'lato.librae.work' ||
         (host.endsWith('.librae.work') && !host.includes('preview'));
}

/**
 * Determines regional site edition based on current hostname
 */
export function getSiteEdition() {
  if (typeof window === 'undefined') return 'global';
  const host = window.location.hostname;
  if (host.startsWith('india.') || host.includes('india.librae.work')) return 'india';
  if (host.startsWith('lato.') || host.includes('lato.librae.work')) return 'lato';
  return 'global';
}

/**
 * Dispatches custom or standard GA4 events safely with zero PII
 * @param {string} eventName 
 * @param {Object} params 
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  const isProd = isProductionAnalyticsHost();
  const isDebug = new URLSearchParams(window.location.search).get('debug_mode') === 'true';

  // Clean params to ensure NO PII or sensitive form contents are logged
  const cleanParams = {
    timestamp: new Date().toISOString(),
    page_location: window.location.href,
    page_path: window.location.pathname,
    hostname: window.location.hostname,
    site_edition: getSiteEdition(),
    ...params,
  };

  // Remove potential accidental PII keys
  delete cleanParams.password;
  delete cleanParams.message;
  delete cleanParams.phone;
  delete cleanParams.email;
  delete cleanParams.full_name;
  delete cleanParams.name;
  delete cleanParams.company_name;

  if (isDebug) {
    cleanParams.debug_mode = true;
    console.log(`[Analytics:Debug] Dispatching "${eventName}":`, cleanParams);
  }

  // 1. Google Analytics 4 (gtag.js)
  // Only dispatch to GA4 on production hosts or when explicit debug_mode is active
  if ((isProd || isDebug) && typeof window.gtag === 'function') {
    try {
      window.gtag('event', eventName, cleanParams);
    } catch (err) {
      console.warn('[Analytics] gtag dispatch failed:', err);
    }
  }

  // 2. Internal Sovereign Telemetry Endpoint
  try {
    fetch('/api/telemetry', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: eventName,
        domain: 'conversion_funnel',
        metadata: cleanParams,
      }),
    }).catch(() => {});
  } catch (err) {
    // Silent fail for offline/air-gapped resilience
  }
}

// ── Specific Commercial Conversion Handlers ─────────────────────────────────

/**
 * Triggered when a visitor clicks a primary contact or CTA button
 */
export function trackContactClick(buttonLocation, ctaLabel) {
  trackEvent('contact_button_click', {
    button_location: buttonLocation,
    cta_label: ctaLabel,
    conversion_type: 'commercial_intent',
  });
}

/**
 * Triggered when a direct email link is initiated
 */
export function trackEmailClick(recipientType, destinationEmail) {
  trackEvent('email_contact_click', {
    recipient_type: recipientType, // 'founder' | 'india_md' | 'general'
    domain_target: destinationEmail.split('@')[1] || 'librae.work',
    conversion_type: 'direct_inquiry',
  });
}

/**
 * Triggered when an executive briefing or assessment is requested
 */
export function trackBriefingRequest(productOrDomain, sourcePage) {
  trackEvent('commercial_briefing_request', {
    product: productOrDomain,
    source_page: sourcePage,
    conversion_type: 'executive_briefing',
  });
}

/**
 * Triggered upon successful form dispatch (No PII)
 */
export function trackFormSubmissionSuccess(formType, jurisdiction = 'MY') {
  trackEvent('form_submission_success', {
    form_type: formType,
    jurisdiction: jurisdiction,
    conversion_type: 'qualified_lead',
  });
}

/**
 * Triggered when a product page reaches significant engagement depth
 */
export function trackProductEngagement(productName, timeSpentSeconds) {
  trackEvent('product_page_engagement', {
    product_name: productName,
    engagement_time_sec: timeSpentSeconds,
  });
}

/**
 * Triggered when reading a research publication or white paper
 */
export function trackPublicationEngagement(publicationSlug, readingProgressPercent) {
  trackEvent('research_publication_engagement', {
    publication_slug: publicationSlug,
    reading_progress: readingProgressPercent,
  });
}

/**
 * Triggered when an outbound link to the LATO portal/dashboard is clicked
 */
export function trackLatoDashboardClick(sourcePage = 'lato_page') {
  trackEvent('lato_dashboard_outbound_click', {
    source_page: sourcePage,
    destination: 'https://lato.librae.work',
    conversion_type: 'product_launch',
  });
}

/**
 * Triggered when an India directorate or KATHIR business inquiry is initiated
 */
export function trackIndiaInquiry(inquiryType, sourcePage = 'india_directorate') {
  trackEvent('india_inquiry_intent', {
    inquiry_type: inquiryType,
    source_page: sourcePage,
    jurisdiction: 'IN',
    conversion_type: 'regional_directorate',
  });
}

/**
 * Triggered when an outbound LinkedIn link is clicked
 */
export function trackLinkedInClick(profileTarget, profileUrl) {
  trackEvent('linkedin_profile_click', {
    profile_target: profileTarget, // 'founder' | 'corporate' | 'india_md'
    destination_url: profileUrl,
    conversion_type: 'entity_verification',
  });
}

/**
 * Triggered when an executive dossier, benchmark report or whitepaper is downloaded
 */
export function trackDocumentDownload(documentName, fileUrl) {
  trackEvent('document_download', {
    document_name: documentName,
    file_url: fileUrl,
    conversion_type: 'asset_download',
  });
}

/**
 * Triggered on BAYU assistant interaction (Anonymous, Zero Conversation Content, Zero PII)
 */
export function trackBayuInteraction(interactionType, meta = {}) {
  trackEvent('bayu_interaction', {
    interaction_type: interactionType, // 'session_start' | 'message_sent' | 'minimize'
    message_count: meta.message_count || 1,
    source: meta.source || 'website_widget',
    // Zero conversation text, zero inputs, zero PII
  });
}

/**
 * Extracts and records campaign UTM parameters
 */
export function captureUtmAttribution() {
  if (typeof window === 'undefined') return {};
  const params = new URLSearchParams(window.location.search);
  const utmData = {
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_term: params.get('utm_term'),
    utm_content: params.get('utm_content'),
    referrer: document.referrer || 'direct',
  };

  // Only return if at least one UTM or external referrer exists
  if (utmData.utm_source || utmData.referrer !== 'direct') {
    return utmData;
  }
  return null;
}
