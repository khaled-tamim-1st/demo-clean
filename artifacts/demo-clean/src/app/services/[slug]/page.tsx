import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import {
  ShieldCheck,
  Check,
  PhoneCall,
  MessageCircle,
  Clock,
  MapPin,
  Sparkles,
  ArrowLeft,
  CalendarCheck,
  ShieldAlert,
  Bug,
  Rat,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqAccordion from '@/components/FaqAccordion';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import PriorityDistricts from '@/components/PriorityDistricts';
import { servicesData, getServiceBySlug, getAllServiceSlugs } from '@/data/services';
import { articlesData } from '@/data/articles';

import { COMPANY_INFO } from '@/data/company';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllServiceSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: 'الخدمة غير موجودة' };
  }

  return {
    title: `شركة ${service.title} بالكويت`,
    description: service.metaDescription,
    keywords: service.metaKeywords,
    openGraph: {
      title: `شركة ${service.title} بالكويت | ديمو كلين`,
      description: service.metaDescription,
      url: `https://democleankw.com/services/${service.slug}`,
      images: ['/og-image.jpg'],
    },
    alternates: {
      canonical: `https://democleankw.com/services/${service.slug}`,
    },
  };
}

const serviceIcons: Record<string, React.ReactNode> = {
  cockroaches: <Bug size={32} />,
  bedbugs: <ShieldAlert size={32} />,
  termites: <ShieldAlert size={32} />,
  rodents: <Rat size={32} />,
  'preventive-spraying': <CalendarCheck size={32} />,
  disinfection: <Sparkles size={32} />,
  'gecko-control': <ShieldAlert size={32} />,
};

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `https://democleankw.com/services/${service.slug}#service`,
    serviceType: service.title,
    provider: {
      '@type': 'LocalBusiness',
      name: COMPANY_INFO.name,
      telephone: COMPANY_INFO.phoneIntl,
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'مدينة الكويت',
        addressCountry: 'KW',
      },
    },
    areaServed: {
      '@type': 'Country',
      name: 'Kuwait',
    },
    description: service.fullDescription,
    offers: {
      '@type': 'Offer',
      price: service.priceStartingFrom.replace(/[^0-9]/g, '') || '25',
      priceCurrency: 'KWD',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <Breadcrumbs
        items={[
          { label: 'خدماتنا', href: '/services' },
          { label: service.title },
        ]}
      />

      {/* Hero */}
      <section className="page-header" dir="rtl">
        <div className="container">
          <div className="page-header-content">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(169, 205, 125, 0.2)', color: '#bee58f', display: 'grid', placeItems: 'center' }}>
                {serviceIcons[service.slug] || <ShieldCheck size={28} />}
              </div>
              <span className="eyebrow" style={{ color: '#bee58f' }}>
                {service.badge} · كفالة خطية
              </span>
            </div>
            <h1>{service.title}</h1>
            <p>{service.subtitle}</p>

            <div className="page-header-meta">
              <span>
                <Clock size={16} /> مواعيد وصول حسب الجدولة
              </span>
              <span>
                <ShieldCheck size={16} /> ضمان خطي: {service.guaranteeMonths} شهور
              </span>
              <span>
                <Sparkles size={16} /> السعر يبدأ من {service.priceStartingFrom}
              </span>
            </div>


            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '26px', flexWrap: 'wrap' }}>
              <a
                href={COMPANY_INFO.phoneTel}
                className="button-primary"
                style={{ background: '#b5dd84', color: '#1e4663', borderColor: '#b5dd84' }}
              >
                <PhoneCall size={16} />
                <span>حجز الخدمة هاتفياً ({COMPANY_INFO.phone})</span>
              </a>
              <a
                href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent(
                  `مرحباً ديمو كلين، أود الاستفسار عن خدمة ${service.title} وتحديد موعد زيارة.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
              >
                <MessageCircle size={16} />
                <span>استفسار عبر واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="section" style={{ background: '#f6f5ef' }} dir="rtl">
        <div className="container content-sidebar-layout">
          <div>
            {/* Description */}
            <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
              <span className="eyebrow">عن الخدمة ومواصفاتها</span>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: '12px 0 16px', color: '#1b3f5a' }}>
                عن خدمة {service.title}
              </h2>
              <p style={{ color: '#546363', lineHeight: 2.1, fontSize: '15px', margin: 0 }}>
                {service.fullDescription}
              </p>

              {/* Pests Covered */}
              <div style={{ marginTop: '24px', paddingTop: '20px', borderTop: '1px solid #edf0e6' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#1e4663', marginBottom: '12px' }}>
                  الآفات والأنواع المستهدفة بالمعالجة:
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {service.pestsCovered.map((pest, i) => (
                    <span
                      key={i}
                      style={{
                        background: '#edf3e6',
                        color: '#4a8232',
                        padding: '6px 14px',
                        borderRadius: '999px',
                        fontSize: '12px',
                        fontWeight: 600,
                        border: '1px solid #c9dec0',
                      }}
                    >
                      ✓ {pest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Deep content: service-specific sections */}
            {service.deepContent && service.deepContent.length > 0 && (
              <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
                {service.deepContent.map((sec, i) => (
                  <div key={i} style={{ marginTop: i === 0 ? 0 : '26px', paddingTop: i === 0 ? 0 : '22px', borderTop: i === 0 ? 'none' : '1px solid #edf0e6' }}>
                    <h2 style={{ fontSize: '21px', fontWeight: 700, margin: '0 0 12px', color: '#1b3f5a', lineHeight: 1.6 }}>
                      {sec.heading}
                    </h2>
                    {sec.paragraphs.map((par, j) => (
                      <p key={j} style={{ color: '#546363', lineHeight: 2.1, fontSize: '15px', margin: j === 0 ? 0 : '14px 0 0' }}>
                        {par}
                      </p>
                    ))}
                  </div>
                ))}
              </div>
            )}

            {service.sources && service.sources.length > 0 && (
              <div style={{ margin: '-12px 0 28px', fontSize: '12.5px', color: '#6f7e77', lineHeight: 1.9 }}>
                <span style={{ fontWeight: 700, color: '#1e4663' }}>المصادر: </span>
                {service.sources.map((src, i) => (
                  <span key={i}>
                    <a href={src.url} target="_blank" rel="noopener noreferrer" style={{ color: '#44662d', textDecoration: 'underline' }}>{src.label}</a>
                    {i < service.sources!.length - 1 ? ' · ' : ''}
                  </span>
                ))}
              </div>
            )}

            {/* Features */}
            <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
              <span className="eyebrow">لماذا ديمو كلين؟</span>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: '12px 0 18px', color: '#1b3f5a' }}>
                ما تشمله خدمة {service.title}
              </h2>
              <div style={{ display: 'grid', gap: '14px' }}>
                {service.features.map((feat, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: '#e5efd8', color: '#559a35', display: 'grid', placeItems: 'center', flex: 'none', marginTop: '2px' }}>
                      <Check size={13} />
                    </div>
                    <span style={{ fontSize: '14px', color: '#536361', lineHeight: 1.8 }}>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4-Step Process */}
            <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
              <span className="eyebrow">مراحل التنفيذ</span>
              <h2 style={{ fontSize: '24px', fontWeight: 700, margin: '12px 0 20px', color: '#1b3f5a' }}>
                كيف ننفذ الخدمة خطوة بخطوة؟
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {service.process.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '44px 1fr',
                      gap: '16px',
                      padding: '16px',
                      background: '#fafaf6',
                      borderRadius: '8px',
                      border: '1px solid #e9ede1',
                    }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        background: '#1e4663',
                        color: '#b5dd84',
                        borderRadius: '50%',
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 700,
                        fontSize: '14px',
                      }}
                    >
                      {p.step}
                    </div>
                    <div>
                      <h3 style={{ fontSize: '16px', fontWeight: 700, margin: '0 0 6px', color: '#1e4663' }}>
                        {p.title}
                      </h3>
                      <p style={{ margin: 0, fontSize: '13px', color: '#687774', lineHeight: 1.85 }}>
                        {p.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Guarantee Box */}
            <div
              style={{
                background: 'linear-gradient(135deg, #1e4663 0%, #20455f 100%)',
                color: '#f5f3ec',
                padding: '28px',
                borderRadius: '10px',
                marginBottom: '28px',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '50%',
                  background: 'rgba(169,205,125,.2)',
                  color: '#b5dd84',
                  display: 'grid',
                  placeItems: 'center',
                  flex: 'none',
                }}
              >
                <ShieldCheck size={32} />
              </div>
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: 700, margin: '0 0 6px', color: '#b5dd84' }}>
                  مدة الكفالة
                </h3>
                <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.8, color: 'rgba(245,243,236,.85)' }}>
                  {service.guaranteeText}{' '}
                  <Link href="/services#shared" style={{ color: '#b5dd84', textDecoration: 'underline' }}>الشروط والتفاصيل</Link>
                </p>
              </div>
            </div>

            {/* Related services: contextual links between services */}
            {service.related && service.related.length > 0 && (
              <div style={{ background: '#fff', padding: '28px 32px', borderRadius: '10px', border: '1px solid #e2e4db', marginBottom: '28px' }}>
                <h2 style={{ fontSize: '19px', fontWeight: 700, margin: '0 0 14px', color: '#1b3f5a' }}>
                  خدمات ذات صلة
                </h2>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {service.related.map((relSlug) => {
                    const rel = servicesData.find((x) => x.slug === relSlug);
                    if (!rel) return null;
                    return (
                      <li key={relSlug} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                        <ArrowLeft size={15} style={{ color: '#559a35', flex: 'none', marginTop: '4px' }} />
                        <span style={{ fontSize: '14px', color: '#536361', lineHeight: 1.85 }}>
                          <Link href={`/services/${rel.slug}`} style={{ color: '#296142', fontWeight: 700 }}>{rel.title}</Link>
                          {' '}— {rel.shortDescription}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {/* Service FAQs */}
            <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db' }}>
              <span className="eyebrow">أسئلة شائعة</span>
              <h2 style={{ fontSize: '22px', fontWeight: 700, margin: '12px 0 20px', color: '#1b3f5a' }}>
                أسئلة شائعة حول {service.title}
              </h2>
              <FaqAccordion items={service.faqs} includeSchema={true} />
              <p style={{ margin: '20px 0 0', fontSize: '13.5px', color: '#5c6966', lineHeight: 1.9 }}>
                أسئلة الكفالة والسلامة والتغطية والحجز مشتركة بين كل الخدمات، وجمعناها في مكان واحد:{' '}
                <Link href="/services#shared" style={{ color: '#296142', fontWeight: 700 }}>ما ينطبق على خدماتنا</Link>.
              </p>
            </div>

            {/* Related Blog Articles */}
            {articlesData.filter((a) => a.relatedServices.includes(service.slug)).length > 0 && (
              <div style={{ background: '#fff', padding: '32px', borderRadius: '10px', border: '1px solid #e2e4db', marginTop: '28px' }}>
                <span className="eyebrow">المدونة والإرشادات</span>
                <h2 style={{ fontSize: '22px', fontWeight: 700, margin: '12px 0 20px', color: '#1b3f5a' }}>
                  مقالات ذات صلة بخدمة {service.title}
                </h2>
                <div style={{ display: 'grid', gap: '16px', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
                  {articlesData.filter((a) => a.relatedServices.includes(service.slug)).map((article) => (
                    <Link key={article.slug} href={`/blog/${article.slug}`} style={{ display: 'block', padding: '16px', background: '#f9fafa', borderRadius: '8px', textDecoration: 'none', border: '1px solid #e5e8dc' }}>
                      <h3 style={{ fontSize: '15px', color: '#1e4663', margin: '0 0 8px', fontWeight: 700, lineHeight: 1.5 }}>{article.title}</h3>
                      <p style={{ margin: 0, fontSize: '12px', color: '#687774', lineHeight: 1.6 }}>{article.excerpt.substring(0, 80)}...</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside style={{ position: 'sticky', top: '100px' }}>
            {/* Quick booking form */}
            <ContactForm defaultServiceSlug={service.slug} />

            {/* Service coverage locations */}
            <div
              style={{
                marginTop: '24px',
                background: '#fff',
                padding: '24px',
                borderRadius: '10px',
                border: '1px solid #e2e4db',
              }}
            >
              <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 12px', color: '#1e4663' }}>
                المنشآت والمواقع التي نخدمها:
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {service.targetLocations.map((loc, i) => (
                  <li key={i} style={{ fontSize: '13px', color: '#5c6966', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <MapPin size={14} style={{ color: '#559a35' }} />
                    <span>{loc}</span>
                  </li>
                ))}
              </ul>
              <Link href="/coverage" className="inline-link" style={{ fontSize: '12px' }}>
                <span>تغطية جميع محافظات الكويت الست</span>
                <ArrowLeft size={13} />
              </Link>
              
              <div style={{ marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #edf0e6' }}>
                <h5 style={{ fontSize: '13px', fontWeight: 700, margin: '0 0 8px', color: '#1e4663' }}>تغطية الخدمة حسب المحافظة:</h5>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <Link href="/coverage/capital" style={{ fontSize: '11px', background: '#f0f3eb', color: '#44662d', padding: '4px 8px', borderRadius: '4px', textDecoration: 'none' }}>العاصمة</Link>
                  <Link href="/coverage/hawalli" style={{ fontSize: '11px', background: '#f0f3eb', color: '#44662d', padding: '4px 8px', borderRadius: '4px', textDecoration: 'none' }}>حولي</Link>
                  <Link href="/coverage/farwaniya" style={{ fontSize: '11px', background: '#f0f3eb', color: '#44662d', padding: '4px 8px', borderRadius: '4px', textDecoration: 'none' }}>الفروانية</Link>
                  <Link href="/coverage/mubarak-al-kabeer" style={{ fontSize: '11px', background: '#f0f3eb', color: '#44662d', padding: '4px 8px', borderRadius: '4px', textDecoration: 'none' }}>مبارك الكبير</Link>
                  <Link href="/coverage/ahmadi" style={{ fontSize: '11px', background: '#f0f3eb', color: '#44662d', padding: '4px 8px', borderRadius: '4px', textDecoration: 'none' }}>الأحمدي</Link>
                  <Link href="/coverage/jahra" style={{ fontSize: '11px', background: '#f0f3eb', color: '#44662d', padding: '4px 8px', borderRadius: '4px', textDecoration: 'none' }}>الجهراء</Link>
                </div>
              </div>
            </div>

            <PriorityDistricts />

            {/* Other Services */}
            <div
              style={{
                marginTop: '20px',
                background: '#fff',
                padding: '24px',
                borderRadius: '10px',
                border: '1px solid #e2e4db',
              }}
            >
              <h4 style={{ fontSize: '15px', fontWeight: 700, margin: '0 0 14px', color: '#1e4663' }}>
                خدمات مكافحة أخرى:
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {servicesData
                  .filter((s) => s.slug !== service.slug)
                  .map((otherSvc) => (
                    <Link
                      key={otherSvc.slug}
                      href={`/services/${otherSvc.slug}`}
                      style={{
                        padding: '10px 12px',
                        background: '#faf9f5',
                        borderRadius: '6px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        textDecoration: 'none',
                        color: '#1a374b',
                        fontSize: '13px',
                        fontWeight: 600,
                        border: '1px solid #e6e8de',
                      }}
                    >
                      <span>{otherSvc.title}</span>
                      <ArrowLeft size={14} style={{ color: '#559a35' }} />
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
