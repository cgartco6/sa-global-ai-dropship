import { NextRequest, NextResponse } from 'next/server';

async function getPayPalToken() {
  const auth = Buffer.from(
    `${process.env.PAYPAL_CLIENT_ID}:${process.env.PAYPAL_CLIENT_SECRET}`
  ).toString('base64');

  const res = await fetch(
    `${process.env.PAYPAL_API_BASE}/v1/oauth2/token`,
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: 'grant_type=client_credentials',
    }
  );
  const data = await res.json();
  return data.access_token as string;
}

export async function POST(req: NextRequest) {
  const { items } = await req.json();
  const token = await getPayPalToken();

  const total = items.reduce(
    (sum: number, i: { price: number; quantity: number }) =>
      sum + i.price * i.quantity,
    0
  );

  const res = await fetch(
    `${process.env.PAYPAL_API_BASE}/v2/checkout/orders`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        intent: 'CAPTURE',
        purchase_units: [
          {
            amount: {
              currency_code: 'ZAR',
              value: total.toFixed(2),
            },
          },
        ],
      }),
    }
  );

  const order = await res.json();
  return NextResponse.json(order);
}
