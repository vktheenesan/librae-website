export const metadata = {
  title: 'Librae LATO | Cyber Threat Observatory & Attack Surface Reconnaissance',
  description:
    'See the threats others have yet to recognize. LATO is Librae\'s cyber threat observatory continuously analyzing covert channels, leaked credentials, and external attack surfaces.',
  keywords: [
    'cyber threat intelligence Malaysia',
    'sovereign threat observatory',
    'advanced persistent threat detection',
    'graph theoretic network defense',
    'attack surface management',
    'LATO Librae',
    'dark web intelligence monitoring',
  ],
  alternates: {
    canonical: 'https://lato.librae.work',
    languages: {
      'en': 'https://librae.work/lato',
    },
  },
  openGraph: {
    title: 'Librae LATO | See the threats others have yet to recognize.',
    description:
      'Continuous cyber threat intelligence and external attack surface observatory for sovereign institutions and critical enterprises.',
    url: 'https://lato.librae.work',
    type: 'website',
  },
};

export default function LatoLayout({ children }) {
  return <>{children}</>;
}
