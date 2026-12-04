import { NextResponse } from 'next/server';
import { getLeads, updateLeadStatus, deleteLead } from '@/lib/db';
import { dashboardAuthError } from '@/lib/api-auth';

export async function GET(request: Request) {
  const authError = await dashboardAuthError(request);
  if (authError) return authError;

  try {
    const leads = getLeads();
    return NextResponse.json({ success: true, leads });
  } catch (error) {
    console.error('Error fetching leads:', error);
    return NextResponse.json({ success: false, message: 'فشل جلب الطلبات' }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const authError = await dashboardAuthError(request);
  if (authError) return authError;

  try {
    const { id, status } = await request.json();
    if (!id || !status) {
      return NextResponse.json({ success: false, message: 'البيانات غير مكتملة' }, { status: 400 });
    }
    const updated = updateLeadStatus(id, status);
    if (!updated) {
      return NextResponse.json({ success: false, message: 'الطلب غير موجود' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'تم تحديث حالة الطلب بنجاح' });
  } catch (error) {
    console.error('Error updating lead:', error);
    return NextResponse.json({ success: false, message: 'فشل التحديث' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authError = await dashboardAuthError(request);
  if (authError) return authError;

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) {
      return NextResponse.json({ success: false, message: 'معرف الطلب مطلوب' }, { status: 400 });
    }
    const deleted = deleteLead(id);
    if (!deleted) {
      return NextResponse.json({ success: false, message: 'الطلب غير موجود' }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: 'تم حذف الطلب بنجاح' });
  } catch (error) {
    console.error('Error deleting lead:', error);
    return NextResponse.json({ success: false, message: 'فشل الحذف' }, { status: 500 });
  }
}
