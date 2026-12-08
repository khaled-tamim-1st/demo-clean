import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Bug, ShieldAlert, Rat, Sparkles, CalendarCheck, ShieldCheck, Check, Clock, Award } from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import { servicesData } from '@/data/services';

export const metadata: Metadata = {
  title: 'خدمات مكافحة الحشرات والقوارض بالكويت',
  description: 'دليل خدمات ديمو كلين لمكافحة الحشرات بالكويت: مكافحة الصراصير، علاج بق الفراش بالحرارة، مكافحة النمل الأبيض، وصيد الفئران بكفالة خطية 6 شهور.',
  keywords: [
    'شركة مكافحة حشرات الكويت',
    'مكافحة الصراصير الكويت',
    'علاج بق الفراش',
    'مكافحة النمل الابيض',
    'صيد الفئران والقوارض',
    'رش حشرات الكويت',
    'اسعار مكافحة الحشرات بالكويت',
  ],
  alternates: {
    canonical: 'https://democleankw.com/services',
  },
  openGraph: {
    title: 'خدمات مكافحة الحشرات والقوارض بالكويت | ديمو كلين',
    description: 'دليل خدمات مكافحة الآفات والحشرات من ديمو كلين الكويت مع كفالة 6 شهور خطية.',
    url: 'https://democleankw.com/services',
    type: 'website',
    images: ['/og-image.jpg'],
  },
};

const serviceIcons: Record<string, React.ReactNode> = {
  cockroaches: <Bug size={24} />,
  bedbugs: <ShieldAlert size={24} />,
  termites: <ShieldAlert size={24} />,
  rodents: <Rat size={24} />,
  'preventive-spraying': <CalendarCheck size={24} />,
  disinfection: <Sparkles size={24} />,
  'gecko-control': <ShieldAlert size={24} />,
};

export default function ServicesPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: 'خدماتنا' }]} />

      <section className="page-header" dir="rtl">
        <div className="container">
          <div className="page-header-content">
            <span className="eyebrow" style={{ color: '#bee58f' }}>كفالة 6 شهور خطية على جميع الخدمات</span>
            <h1>خدمات مكافحة الحشرات والقوارض في الكويت</h1>
            <p>
              في ديمو كلين نعاين الحالة ونحدد المعالجة المناسبة. 
              تُختار مواد وطرق المكافحة بما يناسب مناخ الكويت الحار. 
              نرشدك بخطوات واضحة قبل كل معالجة وبعدها.
            </p>
            <div className="page-header-meta" style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <span><ShieldCheck size={16} /> معاينة وتحديد المعالجة المناسبة</span>
              <span><Clock size={16} /> متابعة مجانية</span>
              <span><Award size={16} /> كفالة 6 شهور خطية</span>
              <span><Check size={16} /> أسعار شفافة تبدأ من 20 د.ك</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f0f7fe' }} dir="rtl">
        <div className="container">
          <div className="services-grid-6">
            {servicesData.map((svc, index) => (
              <div
                key={svc.slug}
                className="service-card"
                style={{ background: '#fff' }}
              >
                <span className="service-card-badge">{svc.badge}</span>
                <span className="service-index">0{index + 1} / SERVICE</span>
                <span className="service-icon">
                  {serviceIcons[svc.slug] || <Bug size={24} />}
                </span>
                <h2 style={{ fontSize: '20px', fontWeight: 700, margin: '0 0 10px' }}>{svc.title}</h2>
                <p>{svc.shortDescription}</p>

                <div style={{ margin: '18px 0', borderTop: '1px solid #ebede4', paddingTop: '14px' }}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#436d2c', marginBottom: '8px' }}>
                    أبرز المزايا والبروتوكولات:
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    {svc.features.slice(0, 3).map((f, i) => (
                      <li key={i} style={{ fontSize: '12px', color: '#63706c', display: 'flex', alignItems: 'flex-start', gap: '6px' }}>
                        <Check size={13} style={{ color: '#559a35', flex: 'none', marginTop: '2px' }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-footer">
                  <div>
                    <span style={{ fontSize: '11px', color: '#88948e', display: 'block' }}>السعر التقريبي</span>
                    <span className="service-price">{svc.priceStartingFrom}</span>
                  </div>
                  <Link href={`/services/${svc.slug}`} className="service-arrow">
                    <span>عرض التفاصيل العلمية والأسعار</span>
                    <ArrowLeft size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section" style={{ background: '#faf9f4', paddingTop: 0 }}>
        <div className="container">
          <RelatedGuides fullWidth slugs={['complete-guide-bedbugs-kuwait', 'termites-protection-kuwait-homes', 'rodents-prevention-villas-chalets']} />
        </div>
      </section>
    </>
  );
}
