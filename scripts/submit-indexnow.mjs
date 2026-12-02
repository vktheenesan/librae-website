// scripts/submit-indexnow.mjs — Submit all canonical URLs to Microsoft Bing via IndexNow
import https from 'node:https';

const INDEXNOW_KEY = 'c83a1b094e5a9f2b8e7c1d3f9a24e6b1';
const KEY_LOCATION = 'https://librae.work/c83a1b094e5a9f2b8e7c1d3f9a24e6b1.txt';

const URLS = [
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

async function submitIndexNow(endpoint, host, key, keyLocation, urlList) {
  const payload = JSON.stringify({
    host,
    key,
    keyLocation,
    urlList,
  });

  return new Promise((resolve, reject) => {
    const url = new URL(endpoint);
    const options = {
      hostname: url.hostname,
      path: url.pathname,
      method: 'POST',
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Content-Length': Buffer.byteLength(payload),
      },
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        resolve({
          statusCode: res.statusCode,
          statusMessage: res.statusMessage,
          body: data,
        });
      });
    });

    req.on('error', (e) => reject(e));
    req.write(payload);
    req.end();
  });
}

async function run() {
  console.log('=== Librae AI Labs — IndexNow Microsoft Bing Submission ===');
  console.log(`Key: ${INDEXNOW_KEY}`);
  console.log(`Key Location: ${KEY_LOCATION}`);
  console.log(`Total URLs to submit: ${URLS.length}\n`);

  try {
    const res = await submitIndexNow(
      'https://api.indexnow.org/indexnow',
      'librae.work',
      INDEXNOW_KEY,
      KEY_LOCATION,
      URLS
    );

    console.log(`Status Code: ${res.statusCode} (${res.statusMessage})`);
    if (res.statusCode === 200 || res.statusCode === 202) {
      console.log('SUCCESS: All URLs successfully submitted to IndexNow (Bing, Yandex, Naver, Seznam).');
    } else {
      console.log(`Response: ${res.body}`);
    }
  } catch (err) {
    console.error('Submission error:', err.message);
  }
}

run();
