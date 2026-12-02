import { NextResponse } from 'next/server';

/**
 * Anonymizes an IP address to preserve privacy under PDPA, DPDP, and GDPR
 * IPv4: zeroes out the last octet (e.g. 192.168.1.123 -> 192.168.1.0)
 * IPv6: zeroes out the interface identifiers (keeps /48 prefix)
 */
function anonymizeIp(ip) {
  if (!ip || ip === 'unknown') return '0.0.0.0';
  if (ip.includes('.')) {
    const parts = ip.split('.');
    if (parts.length === 4) {
      return `${parts[0]}.${parts[1]}.${parts[2]}.0`;
    }
  }
  if (ip.includes(':')) {
    const parts = ip.split(':');
    return parts.slice(0, 3).join(':') + '::0';
  }
  return '0.0.0.0';
}

/**
 * Sanitizes incoming metadata to ensure zero PII (Personally Identifiable Information)
 * is recorded in telemetry tables.
 */
function sanitizeMetadata(metadata = {}) {
  const clean = { ...metadata };
  // Blacklist any potentially personal or sensitive fields
  const piiKeys = [
    'name', 'full_name', 'first_name', 'last_name',
    'email', 'phone', 'telephone', 'mobile',
    'message', 'body', 'content', 'notes',
    'password', 'token', 'secret', 'auth',
    'national_id', 'ic', 'nric', 'aadhaar',
  ];

  for (const key of Object.keys(clean)) {
    const lowerKey = key.toLowerCase();
    if (piiKeys.some((pii) => lowerKey.includes(pii))) {
      delete clean[key];
    }
  }
  return clean;
}

export async function POST(request) {
  try {
    const { action, domain = 'website', computeSeconds = 0, dataVolumeMb = 0, creditsConsumed = 0, metadata = {} } = await request.json();

    if (!action) {
      return NextResponse.json({ error: 'Action is required' }, { status: 400 });
    }

    const supabaseUrl = process.env.BAYU_SUPABASE_URL;
    const supabaseKey = process.env.BAYU_SUPABASE_SERVICE_ROLE_KEY || process.env.BAYU_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.warn('Telemetry bypassed: BAYU Supabase credentials not found in env');
      return NextResponse.json({ success: true, warning: 'Supabase env not configured' });
    }

    // Extract coarse location / anonymized client headers
    const rawIp = request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || '127.0.0.1';
    const primaryIp = rawIp.split(',')[0].trim();
    const anonymizedIp = anonymizeIp(primaryIp);
    const country = request.headers.get('x-vercel-ip-country') || request.headers.get('cf-ipcountry') || 'global';
    const userAgent = (request.headers.get('user-agent') || 'unknown').slice(0, 200);

    const safeMetadata = {
      ...sanitizeMetadata(metadata),
      client_region: country,
      anonymized_network: anonymizedIp,
      ua_snippet: userAgent.split(' ')[0], // Only family, not detailed identifier
    };

    const supabaseHeaders = {
      'apikey': supabaseKey,
      'Authorization': `Bearer ${supabaseKey}`,
      'Content-Type': 'application/json',
      'Prefer': 'return=representation'
    };

    const insertUrl = `${supabaseUrl}/rest/v1/telemetry_log`;
    const response = await fetch(insertUrl, {
      method: 'POST',
      headers: supabaseHeaders,
      body: JSON.stringify({
        action,
        domain,
        compute_seconds: computeSeconds,
        data_volume_mb: dataVolumeMb,
        credits_consumed: creditsConsumed,
        metadata: safeMetadata
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error('Failed to log telemetry event to Supabase:', errText);
      return NextResponse.json({ error: 'Failed to record event', details: errText }, { status: 502 });
    }

    const result = await response.json();
    return NextResponse.json({ success: true, data: result });
  } catch (error) {
    console.error('Error in telemetry API route:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
