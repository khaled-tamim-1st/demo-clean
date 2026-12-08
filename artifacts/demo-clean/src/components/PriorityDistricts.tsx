import Link from 'next/link';
import { getAllAreasWithGov } from '@/data/locations';

const SLUGS = ['salmiya', 'hawalli-city', 'jabriya', 'farwaniya-city', 'khaitan', 'fahaheel', 'jahra-city', 'sabah-al-salem', 'kaifan', 'qurain'];

export default function PriorityDistricts() {
  const items = getAllAreasWithGov().filter((x) => SLUGS.includes(x.areaSlug));
  return (
    <div
      style={{
        marginTop: '20px',
        background: '#fff',
        padding: '24px',
        borderRadius: '10px',
        border: '1px solid #e2e4db',
      }}
    >
      <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 12px', color: '#1e4663' }}>مناطق نخدمها:</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {items.map(({ govSlug, areaSlug, area }) => (
          <Link
            key={areaSlug}
            href={`/coverage/${govSlug}/${areaSlug}`}
            style={{ fontSize: '11px', background: '#f0f3eb', color: '#44662d', padding: '4px 8px', borderRadius: '4px', textDecoration: 'none' }}
          >
            {area.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
