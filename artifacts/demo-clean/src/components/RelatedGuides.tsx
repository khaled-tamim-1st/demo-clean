import Link from 'next/link';
import { getLoadedArticles } from '@/data/articles';

export default function RelatedGuides({ fullWidth = false }: { fullWidth?: boolean }) {
  const articles = getLoadedArticles();
  if (articles.length === 0) return null;
  return (
    <div
      style={{
        marginTop: '24px',
        background: '#fff',
        padding: '24px',
        borderRadius: '10px',
        border: '1px solid #e2e4db',
        maxWidth: fullWidth ? '860px' : undefined,
        marginInline: fullWidth ? 'auto' : undefined,
      }}
    >
      <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 12px', color: '#1e4663' }}>أدلة مفيدة من المدونة:</h4>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {articles.map((a) => (
          <li key={a.slug}>
            <Link href={`/blog/${a.slug}`} className="inline-link" style={{ fontSize: '13px' }}>
              {a.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
