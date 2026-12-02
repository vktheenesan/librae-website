import { NextResponse } from 'next/server';

const INDEXNOW_KEY = 'c83a1b094e5a9f2b8e7c1d3f9a24e6b1';
const KEY_LOCATION = 'https://librae.work/c83a1b094e5a9f2b8e7c1d3f9a24e6b1.txt';

const PRODUCTION_URLS = [
  'https://librae.work/',
  'https://librae.work/about',
  'https://librae.work/contact',
  'https://librae.work/docs',
  'https://librae.work/compare',
  'https://librae.work/intelligence-overview',
  'https://librae.work/lia',
  'https://librae.work/lato',
  'https://librae.work/lei',
  'https://librae.work/synapse',
  'https://librae.work/orbit-and-aerial',
  'https://librae.work/cahaya',
  'https://librae.work/lenuda',
  'https://librae.work/ganoderma',
  'https://librae.work/truth-and-seal',
  'https://librae.work/computer',
  'https://librae.work/energy',
  'https://librae.work/tara',
  'https://librae.work/india',
  'https://librae.work/kathir',
  'https://librae.work/research',
  'https://librae.work/research/agricultural',
  'https://librae.work/research/formulations',
  'https://librae.work/research/transfer',
  'https://librae.work/research/publications',
  'https://india.librae.work/',
  'https://india.librae.work/kathir',
  'https://india.librae.work/contact',
  'https://lato.librae.work/',
  'https://lato.librae.work/contact',
];

export async function GET(request) {
  return NextResponse.json({
    status: 'ready',
    service: 'IndexNow for Microsoft Bing & Search Engines',
    key: INDEXNOW_KEY,
    keyLocation: KEY_LOCATION,
    totalIndexedUrls: PRODUCTION_URLS.length,
    endpoints: [
      'https://api.indexnow.org/indexnow',
      'https://www.bing.com/indexnow',
    ],
    samplePayload: {
      host: 'librae.work',
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList: PRODUCTION_URLS.slice(0, 5),
    },
  });
}

export async function POST(request) {
  try {
    let customUrls = null;
    try {
      const body = await request.json();
      if (body && Array.isArray(body.urls)) {
        customUrls = body.urls;
      }
    } catch (e) {
      // Use standard list
    }

    const urlList = customUrls || PRODUCTION_URLS;

    const payload = {
      host: 'librae.work',
      key: INDEXNOW_KEY,
      keyLocation: KEY_LOCATION,
      urlList,
    };

    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    return NextResponse.json({
      success: response.ok,
      status: response.status,
      statusText: response.statusText,
      submittedCount: urlList.length,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
