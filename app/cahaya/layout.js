export const metadata = {
  title: 'CAHAYA | Desktop Spatial Intelligence & Air-Gapped Earth Observation',
  description:
    'See your world differently. Decide with greater intelligence. Air-gapped desktop GIS fusing orbital radar and multispectral satellite telemetry on local silicon with zero cloud egress.',
  keywords: [
    'desktop GIS software',
    'satellite earth observation software',
    'air-gapped spatial intelligence',
    'Sentinel-1 SAR analysis',
    'sovereign land registry GIS',
    'CAHAYA Librae',
    'offline satellite imagery processing',
  ],
  alternates: {
    canonical: 'https://librae.work/cahaya',
  },
  openGraph: {
    title: 'Librae CAHAYA | See your world differently. Decide with greater intelligence.',
    description:
      'Air-gapped desktop GIS and orbital radar analytics platform engineered for national land governance, defense, and plantation surveying.',
    url: 'https://librae.work/cahaya',
    type: 'website',
  },
};

export default function CahayaLayout({ children }) {
  return children;
}
