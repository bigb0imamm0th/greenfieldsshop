import { NextResponse } from 'next/server';
import { sendSupportEmail } from '@/lib/email';

export async function POST(request) {
  try {
    const payload = await request.json();
    await sendSupportEmail(payload);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

