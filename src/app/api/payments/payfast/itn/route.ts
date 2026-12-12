import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';
import { supabase } from '@/lib/supabase';

function generateSignature(data: Record<string, string>, passphrase?: string) {
  let str = '';
  for (const key in data) {
    if (data[key] !== '') {
      str += `${key}=${encodeURIComponent(data[key].trim()).replace(
        /%20/g,
        '+'
      )}&`;
    }
  }
  str = str.slice(0, -1);
  if (passphrase) {
    str += `&passphrase=${encodeURIComponent(passphrase.trim()).replace(
      /%20/g,
      '+'
    )}`;
  }
  return crypto.createHash('md5').update(str).digest('hex');
}

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const data: Record<string, string> = {};
  formData.forEach((value, key) => {
    if (key !== 'signature') data[key] = value.toString();
  });

  const received = formData.get('signature') as string;
  const expected = generateSignature(data, process.env.PAYFAST_PASSPHRASE);

  if (received !== expected) {
    return new NextResponse('Invalid signature', { status: 403 });
  }

  if (data.payment_status === 'COMPLETE') {
    await supabase
      .from('orders')
      .update({ status: 'paid', paid_at: new Date().toISOString() })
      .eq('id', data.m_payment_id);
  }

  return new NextResponse('OK', { status: 200 });
}
