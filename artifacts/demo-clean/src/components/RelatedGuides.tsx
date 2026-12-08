import Link from 'next/link';
import { getArticleBySlug } from '@/data/articles';

/**
 * Contextual links to a small set of guides, chosen per page.
 * Deliberately not a sitewide list: only the guides that match the page's topic.
 */
export default function RelatedGuides({
  slugs,
  fullWidth = false,
  title = 'اقرأ أيضًا',
}: {
  slugs: string[];
  fullWidth?: boolean;
  title?: string;
}) {
  const articles = slugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is NonNullable<ReturnType<typeof getArticleBySlug>> => Boolean(a))
    .slice(0, 3);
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
      <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 12px', color: '#1e4663' }}>{title}</h4>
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
