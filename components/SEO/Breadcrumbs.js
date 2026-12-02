import Link from 'next/link';

export default function Breadcrumbs({ items }) {
  if (!items || items.length === 0) return null;

  const breadcrumbListSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url.startsWith('http') ? item.url : `https://librae.work${item.url}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
      />
      <nav aria-label="Breadcrumb" style={{ padding: '12px 0', fontSize: '0.85rem' }}>
        <ol style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: '8px',
          listStyle: 'none',
          padding: 0,
          margin: 0,
          color: '#64748B',
        }}>
          {items.map((item, index) => {
            const isLast = index === items.length - 1;
            return (
              <li key={item.url} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                {index > 0 && <span style={{ color: '#475569' }}>/</span>}
                {isLast ? (
                  <span aria-current="page" style={{ color: '#38BDF8', fontWeight: 600 }}>
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.url}
                    style={{ color: '#94A3B8', textDecoration: 'none', transition: 'color 0.2s ease' }}
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
