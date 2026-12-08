import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  MapPin,
  Clock,
  ShieldCheck,
  PhoneCall,
  MessageCircle,
  ArrowLeft,
  Check,
  Building,
  AlertCircle,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import ContactForm from '@/components/ContactForm';
import RelatedGuides from '@/components/RelatedGuides';
import JsonLd from '@/components/JsonLd';
import {
  getGovernorateBySlug,
  getAreaBySlug,
  getAllAreasWithGov,
  isIndexableArea,
  isLiveArea,
} from '@/data/locations';
import { servicesData } from '@/data/services';
import { COMPANY_INFO } from '@/data/company';

interface Props {
  params: Promise<{ governorate: string; area: string }>;
}

export async function generateStaticParams() {
  const allAreas = getAllAreasWithGov();
  return allAreas.map(({ govSlug, areaSlug }) => ({
    governorate: govSlug,
    area: areaSlug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { governorate: govSlug, area: areaSlug } = await params;
  const area = getAreaBySlug(govSlug, areaSlug);

  if (!area) {
    return { title: 'المنطقة غير موجودة' };
  }

  return {
    title: area.metaTitle || `مكافحة حشرات ${area.name}`,
    description: area.metaDescription,
    keywords: [
      `مكافحة حشرات ${area.name}`,
      `رش حشرات ${area.name}`,
      `شركة مكافحة حشرات ${area.name}`,
      `رش صراصير ${area.name}`,
      `مكافحة بق الفراش في ${area.name}`,
      `مكافحة حشرات ${area.governorateName}`,
    ],
    openGraph: {
      title: `مكافحة حشرات ${area.name} | ديمو كلين`,
      description: area.metaDescription,
      url: `https://democleankw.com/coverage/${area.governorateSlug}/${area.slug}`,
      images: ['/og-image.jpg'],
    },
    alternates: {
      // Removed areas 301 to the governorate page, so the canonical points there too.
      canonical: isLiveArea(area.slug)
        ? `https://democleankw.com/coverage/${area.governorateSlug}/${area.slug}`
        : `https://democleankw.com/coverage/${area.governorateSlug}`,
    },
    // Only districts with their own written content are indexed. The rest stay live and
    // crawlable (follow: true) but out of the index, so the thin pages do not compete
    // with the eight real ones or with the governorate pages.
    robots: isIndexableArea(area.slug)
      ? { index: true, follow: true }
      : { index: false, follow: true },
  };
}

export default async function AreaDetailPage({ params }: Props) {
  const { governorate: govSlug, area: areaSlug } = await params;
  const gov = getGovernorateBySlug(govSlug);
  const area = getAreaBySlug(govSlug, areaSlug);

  if (!gov || !area) {
    notFound();
  }

  const localAreaSchema = {
    '@context': 'https://schema.org',
    '@type': 'PestControl',
    name: `ديمو كلين - ${area.name}`,
    description: area.description,
    telephone: COMPANY_INFO.phoneIntl,
    image: 'https://democleankw.com/og-image.jpg',
    priceRange: 'KWD 20 - KWD 150',
    address: {
      '@type': 'PostalAddress',
      addressLocality: area.name,
      addressRegion: gov.name,
      addressCountry: 'KW',
    },
    areaServed: {
      '@type': 'City',
      name: area.name,
      containedInPlace: {
        '@type': 'AdministrativeArea',
        name: gov.name,
      },
    },
    url: `https://democleankw.com/coverage/${gov.slug}/${area.slug}`,
  };

  const otherAreasInGov = gov.areas.filter((a) => a.slug !== area.slug && isLiveArea(a.slug));

  return (
    <>
      <JsonLd data={localAreaSchema} />
      <Breadcrumbs
        items={[
          { label: 'نطاق التغطية', href: '/coverage' },
          { label: gov.name, href: `/coverage/${gov.slug}` },
          { label: area.name },
        ]}
      />

      {/* Hero */}
      <section className="page-header" dir="rtl">
        <div className="container">
          <div className="page-header-content">
            <span className="eyebrow" style={{ color: '#bee58f' }}>
              محافظة {gov.name} · منطقة {area.name}
            </span>
            <h1>{area.title}</h1>
            <p>{area.description}</p>

            <div className="page-header-meta">
              <span><Clock size={16} /> سرعة الوصول لمنطقة {area.name}: {area.responseTime}</span>
              <span><ShieldCheck size={16} /> كفالة 6 شهور خطية</span>
              <span><MapPin size={16} /> نخدم منطقة {area.name}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
              <a
                href={COMPANY_INFO.phoneTel}
                className="button-primary"
                style={{ background: '#b5dd84', color: '#1e4663', borderColor: '#b5dd84' }}
              >
                <PhoneCall size={16} />
                <span>اتصل بفني منطقة {area.name}: {COMPANY_INFO.phone}</span>
              </a>
              <a
                href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
                  `مرحباً ديمو كلين، أود طلب خدمة مكافحة حشرات في منطقة ${area.name} بمحافظة ${gov.name}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <MessageCircle size={16} />
                <span>طلب حجز موعد عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="section" style={{ background: '#f6f5ef' }} dir="rtl">
        <div className="container content-sidebar-layout">
          <div>
            {/* Area Details & Protocols */}
            <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
              <span className="eyebrow">تفاصيل المنطقة</span>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: '12px 0 16px', color: '#1b3f5a' }}>
                خدمات مكافحة الحشرات في {area.name}
              </h2>
              {area.intro && area.intro.length > 0 ? (
                area.intro.map((para, i) => (
                  <p key={i} style={{ color: '#546363', lineHeight: 2.1, fontSize: '15px', margin: i === 0 ? 0 : '14px 0 0' }}>
                    {para}
                  </p>
                ))
              ) : (
                <p style={{ color: '#546363', lineHeight: 2.1, fontSize: '15px', margin: 0 }}>
                  تتميز منطقة {area.name} بخصوصيتها المعمارية والسكنية ضمن محافظة {gov.name}. نوفر لسكان ومؤسسات {area.name} حلول مكافحة مبنية على طبيعة المنشآت؛ سواء كانت فللاً سكنية تتطلب حماية للحدائق والسرداب وشبكات الصرف، أو شققاً وبنايات استثمارية تحتاج لمعالجة متخصصة للبق والصراصير بدون مغادرة المكان وبأعلى درجات الكفاءة.
                </p>
              )}

              {area.sections && area.sections.map((sec, si) => (
                <div key={si} style={{ marginTop: '26px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 10px', color: '#1b3f5a' }}>{sec.heading}</h3>
                  {sec.paragraphs.map((para, pi) => (
                    <p key={pi} style={{ color: '#546363', lineHeight: 2.1, fontSize: '15px', margin: pi === 0 ? 0 : '12px 0 0' }}>
                      {para}
                    </p>
                  ))}
                </div>
              ))}

              {area.faq && area.faq.length > 0 && (
                <div style={{ marginTop: '28px', paddingTop: '20px', borderTop: '1px solid #edf0e6' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 12px', color: '#1b3f5a' }}>أسئلة شائعة في {area.name}</h3>
                  {area.faq.map((f, fi) => (
                    <div key={fi} style={{ marginBottom: '14px' }}>
                      <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 6px', color: '#1e4663' }}>{f.question}</h4>
                      <p style={{ color: '#546363', lineHeight: 2, fontSize: '14px', margin: 0 }}>{f.answer}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Contextual Services Links */}
              <div style={{ marginTop: '24px' }}>
                <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 12px', color: '#1b3f5a' }}>أهم خدماتنا المتاحة لمنطقة {area.name}:</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {(area.serviceLinks && area.serviceLinks.length > 0
                    ? servicesData.filter((s) => area.serviceLinks!.includes(s.slug))
                    : servicesData.slice(0, 5)
                  ).map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} style={{ background: '#f5f7f2', padding: '8px 16px', borderRadius: '20px', fontSize: '13px', color: '#385527', textDecoration: 'none', border: '1px solid #dce4d3', fontWeight: 600 }}>
                      {s.title}
                    </Link>
                  ))}
                </div>
              </div>

              {area.guideSlug && (
                <div style={{ marginTop: '24px' }}>
                  <RelatedGuides slugs={[area.guideSlug]} title={`اقرأ أيضاً عن ${area.name}`} />
                </div>
              )}

              {area.sources && area.sources.length > 0 && (
                <div style={{ marginTop: '24px', paddingTop: '18px', borderTop: '1px solid #edf0e6' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 10px', color: '#1e4663' }}>مصادر معلومات {area.name}:</h3>
                  <ul style={{ margin: 0, padding: '0 18px 0 0', color: '#546363', lineHeight: 2, fontSize: '13px' }}>
                    {area.sources.map((src, i) => (
                      <li key={i} style={{ marginBottom: '6px' }}>
                        <a href={src.url} target="_blank" rel="noopener" style={{ color: '#436d2b', textDecoration: 'underline' }}>
                          {src.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Landmarks Served */}
              {area.landmarks.length > 0 && (
                <div style={{ marginTop: '22px', paddingTop: '18px', borderTop: '1px solid #edf0e6' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 700, color: '#1e4663', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Building size={16} style={{ color: '#559a35' }} />
                    <span>معالم معروفة في {area.name}:</span>
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {area.landmarks.map((landmark, i) => (
                      <span
                        key={i}
                        style={{
                          background: '#f4f7ef',
                          color: '#466f2f',
                          padding: '5px 12px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          fontWeight: 600,
                          border: '1px solid #d2e0cb',
                        }}
                      >
                        {landmark}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Key Features in Area */}
            <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
              <span className="eyebrow">تفاصيل الخدمة في {area.name}</span>
              <h2 style={{ fontSize: '22px', fontWeight: 700, margin: '12px 0 18px', color: '#1b3f5a' }}>
                ما تشمله الخدمة في {area.name}
              </h2>
              <div style={{ display: 'grid', gap: '14px' }}>
                {area.keyFeatures.map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#e5efd8', color: '#559a35', display: 'grid', placeItems: 'center', flex: 'none', marginTop: '2px' }}>
                      <Check size={13} />
                    </div>
                    <span style={{ fontSize: '14px', color: '#536361', lineHeight: 1.8 }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Common Pests in Area */}
            <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
              <span className="eyebrow">الآفات الأكثر انتشاراً</span>
              <h2 style={{ fontSize: '22px', fontWeight: 700, margin: '12px 0 16px', color: '#1b3f5a' }}>
                أنواع الحشرات الشائعة في {area.name}
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {area.commonPests.map((pest, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '8px 14px',
                      background: '#fff9ed',
                      borderRadius: '6px',
                      border: '1px solid #f6d89b',
                      fontSize: '13px',
                      color: '#92400e',
                      fontWeight: 600,
                    }}
                  >
                    <AlertCircle size={15} />
                    <span>{pest}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Other Areas in Governorate */}
            {otherAreasInGov.length > 0 && (
              <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db' }}>
                <span className="eyebrow">مناطق قريبة</span>
                <h2 style={{ fontSize: '22px', fontWeight: 700, margin: '12px 0 16px', color: '#1b3f5a' }}>
                  مناطق أخرى نغطيها في محافظة {gov.name}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                  {otherAreasInGov.map((otherArea) => (
                    <Link
                      key={otherArea.slug}
                      href={`/coverage/${gov.slug}/${otherArea.slug}`}
                      style={{
                        padding: '12px 14px',
                        background: '#fbfaf6',
                        borderRadius: '6px',
                        border: '1px solid #e5e8dc',
                        textDecoration: 'none',
                        color: '#1a374b',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        fontSize: '13px',
                        fontWeight: 600,
                      }}
                    >
                      <span>منطقة {otherArea.name}</span>
                      <ArrowLeft size={13} style={{ color: '#559a35' }} />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {otherAreasInGov.length === 0 && (
              <div style={{ marginTop: '22px', paddingTop: '18px', borderTop: '1px solid #edf0e6' }}>
                <span className="eyebrow">تغطية المحافظة</span>
                <p style={{ color: '#546363', lineHeight: 2, fontSize: '14px', margin: '10px 0 12px' }}>
                  نغطي مناطق أخرى في محافظة {gov.name}. تفاصيل التغطية كاملة في صفحة المحافظة.
                </p>
                <Link
                  href={`/coverage/${gov.slug}`}
                  style={{ fontSize: '13px', fontWeight: 600, color: '#436d2b', textDecoration: 'underline' }}
                >
                  صفحة محافظة {gov.name}
                </Link>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside style={{ position: 'sticky', top: '100px' }}>
            <ContactForm defaultGovernorateSlug={gov.slug} />

            {/* Quick Call Box */}
            <div
              style={{
                marginTop: '24px',
                background: 'linear-gradient(135deg, #1e4663 0%, #20455f 100%)',
                color: '#fff',
                padding: '24px',
                borderRadius: '10px',
                textAlign: 'center',
              }}
            >
              <h4 style={{ fontSize: '17px', fontWeight: 700, margin: '0 0 8px', color: '#b5dd84' }}>
                هل تحتاج فني مكافحة في {area.name} الآن؟
              </h4>
              <p style={{ margin: '0 0 16px', fontSize: '12px', color: 'rgba(255,255,255,.8)', lineHeight: 1.8 }}>
                نستقبل طلبات {gov.name} على مدار الساعة.
              </p>
              <a
                href={COMPANY_INFO.phoneTel}
                className="button-primary"
                style={{ width: '100%', background: '#b5dd84', color: '#1e4663', borderColor: '#b5dd84' }}
              >
                <PhoneCall size={15} />
                <span>اتصل الآن: {COMPANY_INFO.phone}</span>
              </a>
            </div>

            {/* Recommended Services for this Area */}
            <div
              style={{
                marginTop: '20px',
                background: '#fff',
                padding: '24px',
                borderRadius: '10px',
                border: '1px solid #e2e4db',
              }}
            >
              <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 12px', color: '#1e4663' }}>
                خدمات المكافحة في {area.name}:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {servicesData.slice(0, 4).map((s) => (
                  <Link
                    key={s.slug}
                    href={`/services/${s.slug}`}
                    style={{
                      padding: '8px 12px',
                      background: '#f9f9f5',
                      borderRadius: '6px',
                      textDecoration: 'none',
                      color: '#1a374b',
                      fontSize: '13px',
                      fontWeight: 600,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span>{s.title}</span>
                    <span style={{ fontSize: '11px', color: '#559a35' }}>{s.priceStartingFrom}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
