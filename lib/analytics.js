/**
 * Commercial Conversion Intelligence & Analytics Engine
 * Programme ID: LIBRAE-DAI-001
 * 
 * Complies with GA4 standard event models and zero-PII transmission rules.
 * Dispatches to window.gtag if present, and mirrors to internal /api/telemetry.
 */

'use client';

/**
 * Dispatches custom or standard GA4 events safely
 * @param {string} eventName 
 * @param {Object} params 
 */
export function trackEvent(eventName, params = {}) {
  if (typeof window === 'undefined') return;

  // Clean params to ensure NO PII or sensitive form contents are logged
  const cleanParams = {
    timestamp: new Date().toISOString(),
    page_location: window.location.href,
    page_path: window.location.pathname,
    ...params,
  };

  // Remove potential accidental PII keys
  delete cleanParams.password;
  delete cleanParams.message;
  delete cleanParams.phone;
  delete cleanParams.email;
  delete cleanParams.full_name;

  // 1. Google Analytics 4 (gtag.js)
  if (typeof window.gtag === 'function') {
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
    recipient_type: recipientType, // e.g., 'founder' or 'india_md'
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
