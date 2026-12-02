import { buildIndiaEntitySchema } from '@/lib/entity-authority';

export const metadata = {
  title: 'Librae AI Labs India | DPIIT Recognized Deep-Tech Directorate · StartupTN Grant Awardee',
  description:
    'Librae AI Labs Private Limited — Sovereign technology directorate in Tamil Nadu, India. Recognized by DPIIT (DIPP196884), StartupTN grant awardee, collaborating with TNAU on computational agronomy and AVP / ATP Coimbatore on transdermal biophysics.',
  keywords: [
    'Librae AI Labs India',
    'Librae India',
    'DPIIT recognized deep tech',
    'DIPP196884',
    'StartupTN grant awardee',
    'Tamil Nadu Agricultural University AI',
    'AVP Coimbatore biophysics',
    'ATP Coimbatore transdermal modeling',
    'KATHIR agronomy engine',
    'sovereign computing India',
  ],
  alternates: {
    canonical: 'https://india.librae.work',
    languages: {
      'en-IN': 'https://india.librae.work',
      'en': 'https://librae.work/india',
    },
  },
  openGraph: {
    title: 'Librae AI Labs India | Sovereign Deep-Tech & Computational Sciences',
    description:
      'DPIIT recognized deep-tech enterprise and StartupTN grant awardee engineering sovereign compute and computational biophysics.',
    url: 'https://india.librae.work',
    type: 'website',
    images: [
      {
        url: 'https://librae.work/media/india_lab.jpeg',
        width: 1200,
        height: 630,
        alt: 'Librae AI Labs India Directorate & Computational Laboratory',
      },
    ],
  },
};

export default function IndiaLayout({ children }) {
  const indiaSchema = buildIndiaEntitySchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(indiaSchema) }}
      />
      {children}
    </>
  );
}
