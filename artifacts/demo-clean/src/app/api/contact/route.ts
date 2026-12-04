import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, governorate, service, notes } = body;

    if (!name || typeof name !== 'string' || name.trim().length < 2) {
      return NextResponse.json(
        { success: false, message: 'يرجى إدخال اسم صحيح (حرفين على الأقل)' },
        { status: 400 }
      );
    }

    const cleanPhone = String(phone || '').replace(/[^0-9]/g, '');
    if (!cleanPhone || cleanPhone.length < 7) {
      return NextResponse.json(
        { success: false, message: 'يرجى إدخال رقم هاتف صحيح في الكويت (مثال: 60770589)' },
        { status: 400 }
      );
    }

    const safeGov = (governorate && typeof governorate === 'string' && governorate.trim())
      ? governorate.trim()
      : 'الكويت (عام)';
    const safeService = (service && typeof service === 'string' && service.trim())
      ? service.trim()
      : 'مكافحة حشرات عامة';
    const safeNotes = typeof notes === 'string' ? notes.trim() : '';

    // 1. Send the instant Telegram alert first. The group is the only durable record of a lead.
    try {
      const { sendTelegramAlert, formatLeadMessage } = await import('@/lib/telegram');
      await sendTelegramAlert(
        formatLeadMessage({
          name: name.trim(),
          phone: cleanPhone,
          governorate: safeGov,
          service: safeService,
          notes: safeNotes,
          source: 'نموذج المعاينة بالموقع',
        })
      );
    } catch (telegramErr) {
      console.warn('Telegram alert error in contact route:', telegramErr);
    }

    // 2. Best-effort copy for the dashboard. The site runs on Cloudflare Workers, which has no
    //    persistent disk, so this write can fail or disappear with the request. It runs after the
    //    alert and can never block it.
    let leadRecord: unknown = null;
    try {
      const { saveLead } = await import('@/lib/db');
      leadRecord = saveLead({
        name: name.trim(),
        phone: cleanPhone,
        governorate: safeGov,
        service: safeService,
        notes: safeNotes,
      });
    } catch (leadErr) {
      console.warn('Lead copy not stored:', leadErr);
    }

    return NextResponse.json({
      success: true,
      message: 'تم استلام طلب المعاينة بنجاح، سيتواصل معك فني ديمو كلين خلال 15 دقيقة.',
      lead: leadRecord,
    }, { status: 201 });
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json(
      { success: false, message: 'حدث خطأ في الخادم أثناء تسجيل الطلب' },
      { status: 500 }
    );
  }
}
