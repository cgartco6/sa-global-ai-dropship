import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { orderId } = body;

  const { data: order } = await supabase
    .from('orders')
    .select('*')
    .eq('id', orderId)
    .single();

  if (!order || order.status !== 'paid') {
    return NextResponse.json({ skipped: true });
  }

  // In production: call CJdropshipping / local supplier API here.
  console.log('Forwarding order to supplier', order.id);

  await supabase
    .from('orders')
    .update({ status: 'sent_to_supplier' })
    .eq('id', orderId);

  return NextResponse.json({ ok: true });
}
