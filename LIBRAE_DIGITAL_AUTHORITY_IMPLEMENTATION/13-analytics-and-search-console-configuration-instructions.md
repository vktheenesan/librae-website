# Programme LIBRAE-DAI-001: Analytics & Search Console Configuration Instructions
**Document ID**: LIBRAE-DAI-DELIV-13  
**Target Environments**: `https://librae.work` · `https://india.librae.work`  
**Execution Branch**: `staging-digital-authority`  

---

## 1. Commercial Conversion Analytics (`lib/analytics.js`)
Librae deployed lightweight commercial conversion telemetry designed specifically to measure machine discoverability, visitor intent, and high-value conversion actions without compromising visitor privacy.

### 1.1 Commercial Event Taxonomy
- `contact_button_click`: Logged when a visitor triggers a general contact modal or navigation link.
- `email_contact_click`: Logged when a visitor clicks an official mailto link (`theenesanvk@librae.work` or `sreebalajisampath@librae.work`).
- `commercial_briefing_request`: Logged when an executive triggers an NDA briefing or deployment sandbox request.
- `form_submission_success`: Logged when a transmission successfully clears `/api/contact` (records interest category and region only; zero form input text).
- `product_page_engagement`: Logged when a visitor spends >15 seconds on an authoritative product page.
- `research_publication_engagement`: Logged when an institutional visitor engages with a technical white paper or research brief.

---

## 2. Privacy Architecture & Zero-PII Guarantee

To ensure compliance with Malaysia's Personal Data Protection Act (PDPA 2010), India's Digital Personal Data Protection Act (DPDP Act 2023), and the EU GDPR:
1. **Client-Side Stripping**: Telemetry calls strip all personal parameters (names, email addresses, phone numbers, free-form text messages).
2. **Server-Side Anonymization (`app/api/telemetry/route.js`)**:
   - IPv4 client addresses are truncated to `/24` (e.g. `192.168.1.123` becomes `192.168.1.0`).
   - IPv6 client addresses are truncated to `/48` prefixes.
   - User-Agent strings are truncated to browser family only.
   - Any accidental PII fields in metadata payloads are automatically purged before database insertion.

---

## 3. Search Engine Verification & Console Configuration

### 3.1 Google Search Console Setup
1. Log in to [Google Search Console](https://search.google.com/search-console).
2. Add Property: `URL prefix` -> `https://librae.work`.
3. Verification: Select **HTML tag**.
4. Retrieve the verification code: `<meta name="google-site-verification" content="YOUR_CODE" />`.
5. Set the environment variable in Vercel/Hosting:
   `NEXT_PUBLIC_GSC_VERIFICATION=YOUR_CODE`
6. Submit Sitemap: Navigate to **Sitemaps** and submit `https://librae.work/sitemap.xml`.

### 3.2 Bing Webmaster Tools Setup
1. Log in to [Bing Webmaster Tools](https://www.bing.com/webmasters).
2. Add Site: Import from GSC or enter `https://librae.work`.
3. Retrieve verification meta tag: `<meta name="msvalidate.01" content="YOUR_BING_CODE" />`.
4. Set the environment variable:
   `NEXT_PUBLIC_BING_VERIFICATION=YOUR_BING_CODE`
5. Submit Sitemap: Submit `https://librae.work/sitemap.xml`.

### 3.3 Google Analytics 4 (GA4) Configuration
1. Create a GA4 property for `https://librae.work`.
2. Retrieve Measurement ID: `G-XXXXXXXXXX`.
3. Set the environment variable:
   `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX`
4. The system will automatically link GA4 events to `gtag('event', ...)` via `lib/analytics.js` while maintaining IP anonymization.
