import { NextRequest, NextResponse } from 'next/server';
import crypto from 'crypto';

function generatePayfastSignature(
  data: Record<string, string>,
  passphrase?: string
) {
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
  const body = await req.json();
  const { orderId, amountZar, itemName } = body as {
    orderId: string;
    amountZar: number;
    itemName: string;
  };

  const data: Record<string, string> = {
    merchant_id: process.env.PAYFAST_MERCHANT_ID!,
    merchant_key: process.env.PAYFAST_MERCHANT_KEY!,
    return_url: `${process.env.NEXT_PUBLIC_URL}/checkout/success?method=payfast&ref=${orderId}`,
    cancel_url: `${process.env.NEXT_PUBLIC_URL}/checkout`,
    notify_url: `${process.env.NEXT_PUBLIC_URL}/api/payments/payfast/itn`,
    name_first: 'Customer',
    email_address: 'customer@example.com',
    m_payment_id: orderId,
    amount: amountZar.toFixed(2),
    item_name: itemName,
  };

  data.signature = generatePayfastSignature(data, process.env.PAYFAST_PASSPHRASE);

  const url =
    process.env.PAYFAST_URL ?? 'https://sandbox.payfast.co.za/eng/process';
  const query = new URLSearchParams(data).toString();

  return NextResponse.json({ redirectUrl: `${url}?${query}` });
}
