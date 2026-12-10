export const metadata = {
  title: 'Technical Documentation | Librae AI Labs',
  description:
    'Read Librae technical requirements, offline installation notes, security information and published system documents.',
  keywords: [
    'Librae technical documentation',
    'CAHAYA offline installation',
    'air-gapped geospatial software documentation',
    'Librae system requirements',
  ],
  alternates: {
    canonical: 'https://librae.work/docs',
  },
  openGraph: {
    title: 'Technical Documentation | Librae AI Labs',
    description:
      'System requirements, offline installation notes and technical documents from Librae AI Labs.',
    url: 'https://librae.work/docs',
    type: 'website',
  },
};

export default function DocsLayout({ children }) {
  return children;
}
