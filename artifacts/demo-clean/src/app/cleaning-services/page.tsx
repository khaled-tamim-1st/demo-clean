import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Sparkles,
  Home,
  Building2,
  Sofa,
  Flame,
  Droplets,
  ShieldCheck,
  Check,
  ArrowLeft,
  PhoneCall,
  MessageCircle,
  Clock,
  MapPin,
  CheckCircle2,
  Star,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import RelatedGuides from '@/components/RelatedGuides';
import JsonLd from '@/components/JsonLd';
import ContactForm from '@/components/ContactForm';
import { cleaningServicesData } from '@/data/cleaning';
import { COMPANY_INFO } from '@/data/company';

export const metadata: Metadata = {
  title: 'خدمات التنظيف الشامل للمنازل والفلل',
  description: 'خدمات تنظيف منازل وفلل، تنظيف بعد التشطيب، غسيل كنب وسجاد بالبخار، وتنظيف مطاعم بالكويت بمعدات الجلي والبخار ومواد تنظيف مناسبة لكل سطح. اتصل 60770589.',
  keywords: [
    'شركة تنظيف الكويت',
    'تنظيف منازل وفلل بالكويت',
    'غسيل شقق الكويت',
    'تنظيف بعد التشطيب الكويت',
    'غسيل كنب وسجاد بالبخار',
    'تنظيف مطاعم وواجهات الكويت',
    'ديمو كلين للتنظيف ومكافحة الحشرات',
  ],
  alternates: {
    canonical: 'https://democleankw.com/cleaning-services',
  },
  openGraph: {
    title: 'خدمات التنظيف الشامل في الكويت | ديمو كلين للتنظيف ومكافحة الحشرات',
    description: 'تنظيف عميق للفلل والمنازل، غسيل كنب وسجاد، تنظيف بعد التشطيب وتنظيف المطاعم في جميع مناطق الكويت.',
    url: 'https://democleankw.com/cleaning-services',
    images: ['/og-image.jpg'],
  },
};

const cleaningIcons: Record<string, React.ReactNode> = {
  Home: <Home size={28} />,
  Building2: <Building2 size={28} />,
  Sofa: <Sofa size={28} />,
  Flame: <Flame size={28} />,
  Sparkles: <Sparkles size={28} />,
  Droplets: <Droplets size={28} />,
};

export default function CleaningServicesPage() {
  const serviceListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'خدمات التنظيف الشامل - شركة ديمو كلين الكويت',
    description: 'دليل خدمات التنظيف للمنازل والفلل والمفروشات والمنشآت التجارية في الكويت',
    itemListElement: cleaningServicesData.map((svc, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Service',
        name: svc.title,
        description: svc.shortDescription,
        provider: {
          '@type': 'LocalBusiness',
          name: COMPANY_INFO.name,
          telephone: COMPANY_INFO.phoneIntl,
        },
      },
    })),
  };

  return (
    <>
      <JsonLd data={serviceListSchema} />
      <Breadcrumbs items={[{ label: 'خدمات التنظيف' }]} />

      {/* Header Banner */}
      <section className="page-header" dir="rtl">
        <div className="container">
          <div className="page-header-content">
            <span className="eyebrow" style={{ color: '#bee58f' }}>
              ديمو كلين للتنظيف ومكافحة الحشرات
            </span>
            <h1>خدمات التنظيف الشامل في الكويت</h1>
            <p>
              نقدم خدمات النظافة والتعقيم للمنازل، الفلل، المفروشات، والمنشآت التجارية بجميع مناطق الكويت.
            </p>
            <div className="page-header-meta">
              <span><ShieldCheck size={16} /> أجهزة بخار وماكينات جلي</span>
              <span><Check size={16} /> نراجع النتيجة معك بعد الخدمة</span>
              <span><Check size={16} /> نستقبل الطلبات على مدار الساعة بجميع المحافظات</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section" style={{ background: '#f0f7fe' }} dir="rtl">
        <div className="container">
          <div className="section-head text-center" style={{ marginBottom: '40px' }}>
            <span className="eyebrow">أقسام التنظيف</span>
            <h2 className="section-heading">اختر خدمة التنظيف التي تناسب احتياجك</h2>
            <p className="section-copy" style={{ margin: '10px auto 0' }}>
              خدمات تنظيف دقيقة ومفصلة تغطي الفلل والشقق، الأثاث والمفروشات، وعقارات ما بعد التشطيب والمنشآت التجارية.
            </p>
          </div>

          <div className="services-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
            {cleaningServicesData.map((svc) => (
              <div
                key={svc.slug}
                className="service-card"
                style={{
                  background: '#ffffff',
                  borderRadius: '12px',
                  padding: '28px',
                  border: '1px solid #dce2d6',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: '0 4px 18px rgba(24, 53, 75, 0.04)',
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div
                      style={{
                        width: '54px',
                        height: '54px',
                        borderRadius: '12px',
                        background: '#eef4e8',
                        color: '#46782b',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      {cleaningIcons[svc.iconName] || <Sparkles size={28} />}
                    </div>
                    <span
                      style={{
                        fontSize: '11px',
                        fontWeight: 700,
                        background: '#1e4663',
                        color: '#f5f4ed',
                        padding: '4px 10px',
                        borderRadius: '999px',
                      }}
                    >
                      {svc.badge}
                    </span>
                  </div>

                  <h3 style={{ fontSize: '20px', fontWeight: 800, color: '#1b3f5a', marginBottom: '8px' }}>
                    {svc.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: '#687771', lineHeight: '1.7', marginBottom: '16px' }}>
                    {svc.shortDescription}
                  </p>

                  <div style={{ borderTop: '1px dashed #e1e7db', paddingTop: '14px', marginBottom: '18px' }}>
                    <strong style={{ fontSize: '12px', color: '#1e4663', display: 'block', marginBottom: '8px' }}>
                      أبرز المزايا والمعدات:
                    </strong>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {svc.features.slice(0, 3).map((feat, i) => (
                        <li key={i} style={{ fontSize: '12px', color: '#445650', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <CheckCircle2 size={13} style={{ color: '#559a35', flexShrink: 0 }} />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div style={{ borderTop: '1px solid #edf0ea', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: '11px', color: '#4a5550', display: 'block' }}>الأسعار تبدأ من</span>
                    <strong style={{ fontSize: '17px', color: '#1e4663' }}>{svc.priceStartingFrom}</strong>
                  </div>
                  <Link
                    href={`/cleaning-services/${svc.slug}`}
                    className="button-primary"
                    style={{ padding: '8px 16px', fontSize: '13px' }}
                    aria-label={`تفاصيل خدمة ${svc.title}`}
                  >
                    <span>تفاصيل الخدمة</span>
                    <ArrowLeft size={14} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Combined Offer: Cleaning + Pest Control */}
      <section className="section" style={{ background: '#1e4663', color: '#f5f4ed' }} dir="rtl">
        <div className="container">
          <div style={{ maxWidth: '820px', margin: '0 auto', textAlign: 'center' }}>
            <span
              style={{
                display: 'inline-block',
                background: 'rgba(180, 215, 139, 0.2)',
                color: '#bee58f',
                padding: '6px 14px',
                borderRadius: '999px',
                fontSize: '13px',
                fontWeight: 700,
                marginBottom: '14px',
              }}
            >
              باقة ديمو كلين الذهبية المتكاملة
            </span>
            <h2 style={{ fontSize: 'clamp(24px, 3.5vw, 36px)', fontWeight: 800, marginBottom: '16px' }}>
              خدمة مزدوجة: تنظيف شامل + مكافحة ورش وقائي للحشرات
            </h2>
            <p style={{ fontSize: '15px', color: 'rgba(245, 244, 237, 0.85)', lineHeight: '1.9', marginBottom: '28px' }}>
              وفّر وقتك وتكاليفك بحجز موعد واحد يجمع بين التنظيف والتعقيم العميق للفيلا أو الشقة، ورش وقائي محيطي ضد الصراصير والنمل وبق الفراش مع كفالة خطية 6 شهور على أعمال المكافحة.
            </p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <a href={COMPANY_INFO.phoneTel} className="button-primary" style={{ background: '#559a35', borderColor: '#559a35' }}>
                <PhoneCall size={16} />
                <span>اتصل لحجز الباقة: {COMPANY_INFO.phone}</span>
              </a>
              <a
                href={`${COMPANY_INFO.whatsappUrl}?text=${encodeURIComponent('مرحباً ديمو كلين، أود الاستفسار عن باقة التنظيف الشامل مع مكافحة الحشرات.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="button-outline"
                style={{ color: '#25D366', borderColor: '#25D366' }}
              >
                <MessageCircle size={16} />
                <span>محادثة واتساب سريعة</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Service details */}
      <section className="section" style={{ background: '#faf9f4' }} dir="rtl">
        <div className="container">
          <div className="section-head text-center" style={{ marginBottom: '40px' }}>
            <span className="eyebrow">تفاصيل الخدمات</span>
            <h2 className="section-heading">ماذا يشمل كل نوع تنظيف؟</h2>
            <p className="section-copy" style={{ margin: '10px auto 0' }}>
              كل خدمة لها خطواتها وموادها. هذه تفاصيل ما تشمله الخدمة في كل نوع، ومن كل بطاقة تفتح صفحة الخدمة لمعرفة الطريقة كاملة.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
            {cleaningServicesData.map((svc) => (
              <div key={svc.slug} style={{ background: '#fff', border: '1px solid #e1e7db', borderRadius: '12px', padding: '24px' }}>
                <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#1b3f5a', margin: '0 0 6px' }}>{svc.title}</h3>
                <p style={{ fontSize: '13px', color: '#687771', lineHeight: 1.8, margin: '0 0 14px' }}>{svc.subtitle}</p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {svc.features.slice(0, 4).map((f, i) => (
                    <li key={i} style={{ display: 'flex', gap: '8px', fontSize: '13px', color: '#4a5b52', lineHeight: 1.6 }}>
                      <Check size={15} color="#296142" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#296142' }}>يبدأ من {svc.priceStartingFrom}</span>
                  <Link href={`/cleaning-services/${svc.slug}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: 700, color: '#1b3f5a', textDecoration: 'none' }}>
                    تفاصيل الخدمة <ArrowLeft size={13} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cleaning FAQ */}
      <section className="section" style={{ background: '#ffffff' }} dir="rtl">
        <div className="container" style={{ maxWidth: '860px' }}>
          <div className="section-head text-center" style={{ marginBottom: '30px' }}>
            <span className="eyebrow">أسئلة شائعة</span>
            <h2 className="section-heading">أسئلة عن خدمات التنظيف</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {cleaningServicesData
              .flatMap((svc) => svc.faqs.slice(0, 2).map((f) => ({ question: f.question, answer: f.answer })))
              .slice(0, 8)
              .map((f, i) => (
                <div key={i} style={{ background: '#f8faf6', border: '1px solid #e1e7db', borderRadius: '10px', padding: '18px 20px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: 800, color: '#1b3f5a', margin: '0 0 8px' }}>{f.question}</h3>
                  <p style={{ fontSize: '13.5px', color: '#55655d', lineHeight: 1.8, margin: 0 }}>{f.answer}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us for Cleaning */}
      <section className="section" style={{ background: '#ffffff' }} dir="rtl">
        <div className="container">
          <div className="section-head text-center" style={{ marginBottom: '40px' }}>
            <span className="eyebrow">لماذا ديمو كلين؟</span>
            <h2 className="section-heading">معايير عمل واضحة في كل خدمة</h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
            <div style={{ padding: '24px', background: '#f8faf6', borderRadius: '10px', border: '1px solid #e1e7db' }}>
              <div style={{ color: '#4d8030', marginBottom: '12px' }}><Sparkles size={30} /></div>
              <h4 style={{ fontSize: '17px', fontWeight: 700, color: '#1e4663', marginBottom: '8px' }}>ماكينات الجلي وأجهزة البخار</h4>
              <p style={{ fontSize: '13px', color: '#687771', lineHeight: '1.8' }}>
                نستخدم ماكينات جلي الرخام والسيراميك وأجهزة البخار لأعمال الجلي والغسيل العميق.
              </p>
            </div>

            <div style={{ padding: '24px', background: '#f8faf6', borderRadius: '10px', border: '1px solid #e1e7db' }}>
              <div style={{ color: '#4d8030', marginBottom: '12px' }}><ShieldCheck size={30} /></div>
              <h4 style={{ fontSize: '17px', fontWeight: 700, color: '#1e4663', marginBottom: '8px' }}>مواد تنظيف مناسبة</h4>
              <p style={{ fontSize: '13px', color: '#687771', lineHeight: '1.8' }}>
                منظفات ومطهرات مع مراعاة الأثاث والأسطح الحساسة.
              </p>
            </div>

            <div style={{ padding: '24px', background: '#f8faf6', borderRadius: '10px', border: '1px solid #e1e7db' }}>
              <div style={{ color: '#4d8030', marginBottom: '12px' }}><Clock size={30} /></div>
              <h4 style={{ fontSize: '17px', fontWeight: 700, color: '#1e4663', marginBottom: '8px' }}>التزام دقيق بالمواعيد</h4>
              <p style={{ fontSize: '13px', color: '#687771', lineHeight: '1.8' }}>
                فرق عمل منظمة تصلك في الموعد المحدد في أي محافظة من محافظات الكويت.
              </p>
            </div>

            <div style={{ padding: '24px', background: '#f8faf6', borderRadius: '10px', border: '1px solid #e1e7db' }}>
              <div style={{ color: '#4d8030', marginBottom: '12px' }}><Star size={30} /></div>
              <h4 style={{ fontSize: '17px', fontWeight: 700, color: '#1e4663', marginBottom: '8px' }}>مراجعة النتيجة بعد الخدمة</h4>
              <p style={{ fontSize: '13px', color: '#687771', lineHeight: '1.8' }}>
                نراجع النتيجة معك بعد الخدمة ونستقبل ملاحظاتك على أي تفصيلة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="section" style={{ background: '#f0f7fe' }} dir="rtl">
        <div className="container" style={{ maxWidth: '780px' }}>
          <div className="section-head text-center" style={{ marginBottom: '30px' }}>
            <span className="eyebrow">حجز موعد مباشر</span>
            <h2 className="section-heading">اطلب خدمة التنظيف الآن</h2>
            <p className="section-copy" style={{ margin: '10px auto 0' }}>
              اختر نوع التنظيف والمحافظة وسيتواصل معك فريق الخدمة لتأكيد الموعد والتفاصيل.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
      <section className="section" style={{ background: '#faf9f4', paddingTop: 0 }}>
        <div className="container">
          <RelatedGuides fullWidth slugs={['pantry-pests-rice-flour-kuwait', 'german-cockroaches-kitchen-control', 'rodents-prevention-villas-chalets']} />
        </div>
      </section>
    </>
  );
}
