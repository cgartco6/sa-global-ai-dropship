import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  const { items, customer } = await req.json();

  const total = items.reduce(
    (sum: number, i: { price: number; quantity: number }) =>
      sum + i.price * i.quantity,
    0
  );

  const ref = `EFT-${Date.now().toString(36).toUpperCase()}`;

  const { error } = await supabase.from('orders').insert({
    id: ref,
    customer_name: customer.name,
    customer_email: customer.email,
    customer_phone: customer.phone,
    total_zar: total,
    payment_method: 'eft',
    status: 'pending_payment',
    items,
    bank_reference: ref,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({
    reference: ref,
    bank: {
      name: process.env.EFT_BANK_NAME ?? 'FNB',
      account_name: process.env.EFT_ACCOUNT_NAME ?? 'SA Global AI Dropship (Pty) Ltd',
      account_number: process.env.EFT_ACCOUNT_NUMBER ?? '62000000000',
      branch_code: process.env.EFT_BRANCH_CODE ?? '250655',
    },
  });
}
