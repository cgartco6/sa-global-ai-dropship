'use client';

import { useState } from 'react';
import { useCart } from '@/context/CartContext';

type Method = 'payfast' | 'eft' | 'stripe' | 'paypal';

export default function CheckoutForm({ items }: { items: any[] }) {
  const { total } = useCart();
  const [method, setMethod] = useState<Method>('payfast');
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState({
    name: '',
    email: '',
    phone: '',
  });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);

    try {
      if (method === 'eft') {
        const res = await fetch('/api/payments/eft/create', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ items, customer }),
        });
        const data = await res.json();
        window.location.href = `/checkout/success?method=eft&ref=${data.reference}`;
        return;
      }

      if (method === 'payfast') {
        const res = await fetch('/api/payments/payfast/initiate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            orderId: `PF-${Date.now()}`,
            amountZar: total,
            itemName: 'AI Dropship Order',
          }),
        });
        const data = await res.json();
        window.location.href = data.redirectUrl;
        return;
      }

      if (method === 'stripe') {
        const res = await fetch('/api/payments/stripe/checkout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            items,
            successUrl: `${window.location.origin}/checkout/success?method=stripe`,
            cancelUrl: `${window.location.origin}/checkout`,
          }),
        });
        const data = await res.json();
        window.location.href = data.url;
        return;
      }

      if (method === 'paypal') {
        alert('PayPal integration placeholder – redirect to PayPal approval URL.');
        return;
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-10 space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <input
          required
          placeholder="Full name"
          value={customer.name}
          onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
          className="rounded-lg border p-3"
        />
        <input
          required
          type="email"
          placeholder="Email"
          value={customer.email}
          onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
          className="rounded-lg border p-3"
        />
        <input
          required
          placeholder="Phone"
          value={customer.phone}
          onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
          className="rounded-lg border p-3 sm:col-span-2"
        />
      </div>

      <div>
        <h2 className="font-semibold">Payment method</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {[
            ['payfast', 'PayFast (card / instant EFT)'],
            ['eft', 'Direct EFT (FNB / any SA bank)'],
            ['stripe', 'Stripe (international card)'],
            ['paypal', 'PayPal'],
          ].map(([value, label]) => (
            <label
              key={value}
              className={`cursor-pointer rounded-xl border p-4 ${
                method === value
                  ? 'border-slate-900 bg-slate-50'
                  : 'border-slate-200'
              }`}
            >
              <input
                type="radio"
                name="method"
                value={value}
                checked={method === value}
                onChange={() => setMethod(value as Method)}
                className="mr-2"
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={loading || items.length === 0}
        className="w-full rounded-lg bg-emerald-600 py-4 font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
      >
        {loading ? 'Processing…' : `Pay R${total.toFixed(2)}`}
      </button>

      <p className="text-xs text-slate-500">
        By paying you agree to our{' '}
        <a href="/legal/terms-cpa" className="underline">
          CPA terms
        </a>{' '}
        and{' '}
        <a href="/legal/privacy-popia" className="underline">
          POPIA privacy policy
        </a>
        . 7‑day cooling‑off applies.
      </p>
    </form>
  );
}
