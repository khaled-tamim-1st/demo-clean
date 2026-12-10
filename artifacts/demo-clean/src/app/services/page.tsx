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
      <section className="section" style={{ background: '#fff' }} id="choose" dir="rtl">
        <div className="container">
          <div style={{ maxWidth: '820px' }}>
            <span className="eyebrow">دليل الاختيار</span>
            <h2 style={{ fontSize: '26px', fontWeight: 800, color: '#1b3f5a', margin: '10px 0 18px' }}>
              كيف تختار الخدمة المناسبة لمشكلتك
            </h2>
            <p style={{ color: '#55655d', fontSize: '14.5px', lineHeight: 2, margin: '0 0 14px' }}>
              الاختيار يبدأ من الآفة التي تراها، لا من اسم الخدمة. إذا رأيت صراصير في المطبخ أو الحمام فالمطلوب مكافحة صراصير. إذا كانت اللدغات تظهر صباحاً على الجلد أو وجدت بقعاً على المرتبة، فالمطلوب فحص بق الفراش. إذا سمعت قرضاً أو رأيت فضلات في المخزن أو خلف الأجهزة، فالمطلوب مكافحة قوارض. وإذا ظهرت أنابيب طينية أو خشب مجوّف في زاوية أو باب، فالمطلوب فحص نمل أبيض. وإذا لم تر شيئاً وتريد منع الدخول قبل بداية الموسم، فالمطلوب رش وقائي.
            </p>
            <p style={{ color: '#55655d', fontSize: '14.5px', lineHeight: 2, margin: '0 0 14px' }}>
              الأسعار تبدأ من 20 د.ك لمكافحة الصراصير في المطبخ، ومن 20 د.ك للرش الوقائي، ومن 25 د.ك لمكافحة القوارض والتعقيم، ومن 35 د.ك للغرفة في بق الفراش، ومن 50 د.ك للنمل الأبيض. الرقم النهائي يُتفق عليه بعد معرفة حجم المكان وعدد نقاط النشاط، وقبل بدء العمل. تفاصيل كل رقم وما يغيّره موجودة في صفحة <Link href="/pest-control-prices" style={{ color: '#296142', fontWeight: 700 }}>قائمة الأسعار</Link>.
            </p>
            <p style={{ color: '#55655d', fontSize: '14.5px', lineHeight: 2, margin: 0 }}>
              وفي الحالات المشتركة، ابدأ بخدمة واحدة: إذا كان المصدر من شبكة الصرف، فمعالجة المطبخ وحده لا تكفي؛ وإذا كان النشاط في أكثر من غرفة، فالمطلوب فحص كل غرفة قبل تحديد السعر. وإذا لم تكن متأكداً من نوع الآفة، أرسل صورة على واتساب ونقول لك ما الذي تحتاجه قبل أي موعد.
            </p>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: '#f0f7fe' }} id="shared" dir="rtl">
        <div className="container">
          <div style={{ maxWidth: '860px' }}>
            <span className="eyebrow">أسئلة مشتركة</span>
            <h2 style={{ fontSize: '24px', fontWeight: 800, color: '#1b3f5a', margin: '10px 0 18px' }}>
              ما ينطبق على خدماتنا
            </h2>
            <p style={{ color: '#55655d', fontSize: '14px', lineHeight: 1.95, margin: '0 0 20px' }}>
              هذه الأسئلة تتكرر مع كل خدمة، فجمعناها هنا مرة واحدة بدل تكرارها في كل صفحة.
            </p>
            <div style={{ display: 'grid', gap: '16px' }}>
              <div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: '#1e4663', margin: '0 0 5px' }}>الكفالة الخطية</h3>
                <p style={{ color: '#55655d', fontSize: '14px', lineHeight: 1.95, margin: 0 }}>
                  العمل الذي ننفذه يُسلَّم بكفالة خطية ومتابعة مجانية خلالها. المدة والشروط تُذكر في عرض السعر قبل التنفيذ، وما تغطيه وما لا تغطيه في <Link href="/faq" style={{ color: '#296142', fontWeight: 700 }}>الأسئلة الشائعة</Link> و<Link href="/pest-control-prices" style={{ color: '#296142', fontWeight: 700 }}>قائمة الأسعار</Link>.
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: '#1e4663', margin: '0 0 5px' }}>السلامة بعد المعالجة</h3>
                <p style={{ color: '#55655d', fontSize: '14px', lineHeight: 1.95, margin: 0 }}>
                  ننصح بإبعاد الأطفال ومرضى الربو والحيوانات الأليفة عن الغرف التي تُعالج أثناء العمل، وتهوية المكان قبل العودة للاستخدام. مدة العودة تُحدد في الزيارة بحسب عدد الغرف.
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: '#1e4663', margin: '0 0 5px' }}>التغطية في الكويت</h3>
                <p style={{ color: '#55655d', fontSize: '14px', lineHeight: 1.95, margin: 0 }}>
                  نغطي محافظات الكويت الست للمنازل والشقق والفلل والمطاعم والمستودعات، والمناطق بالتفصيل في <Link href="/coverage" style={{ color: '#296142', fontWeight: 700 }}>صفحة التغطية</Link>.
                </p>
              </div>
              <div>
                <h3 style={{ fontSize: '15.5px', fontWeight: 700, color: '#1e4663', margin: '0 0 5px' }}>الحجز والمعاينة</h3>
                <p style={{ color: '#55655d', fontSize: '14px', lineHeight: 1.95, margin: 0 }}>
                  اتصل على 60770589 أو أرسل رسالة واتساب على الرقم نفسه. المعاينة مجانية، والسعر يُثبت قبل التنفيذ، وموعد التنفيذ يُحدد بعد موافقتك على العرض.
                </p>
              </div>
            </div>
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
