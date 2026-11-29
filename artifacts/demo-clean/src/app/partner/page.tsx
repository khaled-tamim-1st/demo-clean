import React from 'react';
import type { Metadata } from 'next';
import Breadcrumbs from '@/components/Breadcrumbs';

export const metadata: Metadata = {
  title: 'شريك التصميم والتطوير: webinOO',
  description: 'موقع ديمو كلين من تصميم وتطوير webinOO، المتخصص في تصميم المواقع وتحسين محركات البحث للأنشطة التجارية في الكويت والخليج.',
  alternates: {
    canonical: 'https://democleankw.com/partner',
  },
  openGraph: {
    title: 'شريك التصميم والتطوير: webinOO | ديمو كلين الكويت',
    description: 'موقع ديمو كلين من تصميم وتطوير webinOO، المتخصص في تصميم المواقع وتحسين محركات البحث في الكويت والخليج.',
    url: 'https://democleankw.com/partner',
    type: 'website',
    images: ['/og-image.jpg'],
  },
};

export default function PartnerPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { label: 'شريك التصميم والتطوير' },
        ]}
      />

      <section className="section" style={{ background: '#f8fafc', padding: '60px 0' }} dir="rtl">
        <div className="container">
          <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', padding: '40px', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
            <h1 style={{ fontSize: '32px', color: '#1e293b', marginBottom: '24px', textAlign: 'center' }}>موقع Demo Clean من تصميم وتطوير webinOO</h1>

            <div style={{ lineHeight: '1.8', color: '#334155', fontSize: '16px' }}>
              <p style={{ marginBottom: '16px' }}>
                موقع ديمو كلين، بصفحات خدماته ومناطق تغطيته، من تصميم وتطوير <a href="https://webinoo.online" style={{ color: '#0f766e', fontWeight: 700 }}>webinOO</a>، مشروع متخصص في تصميم المواقع وتحسين محركات البحث للأنشطة التجارية في الكويت والخليج.
              </p>

              <p style={{ marginBottom: '16px' }}>شمل العمل على هذا الموقع:</p>
              <ul style={{ marginBottom: '16px', paddingRight: '24px', listStyle: 'disc' }}>
                <li style={{ marginBottom: '8px' }}>صفحات مستقلة لكل خدمة من خدمات مكافحة الحشرات: الصراصير، بق الفراش، النمل الأبيض، الفئران والقوارض، الرش الوقائي، التعقيم والتطهير، ومكافحة البريعصي والعقارب، إلى جانب صفحات خدمات التنظيف.</li>
                <li style={{ marginBottom: '8px' }}>صفحات تغطية لمحافظات الكويت الست: العاصمة، حولي، الفروانية، مبارك الكبير، الأحمدي، والجهراء.</li>
                <li style={{ marginBottom: '8px' }}>نموذج طلب خدمة مباشر، وتواصل عبر واتساب من الصفحة الرئيسية.</li>
                <li style={{ marginBottom: '8px' }}>محتوى عربي يشرح كل خدمة وكفالتها بلغة واضحة، مع بنية تقنية مهيأة لمحركات البحث.</li>
              </ul>

              <p style={{ marginBottom: '16px' }}>
                إذا كنت تدير نشاطاً تجارياً في الكويت وتريد موقعاً يشرح خدماتك بوضوح ويظهر في نتائج البحث، يمكنك زيارة موقع webinOO والتواصل من خلاله.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
