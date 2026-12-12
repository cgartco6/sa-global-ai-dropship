'use client';

import { useSearchParams } from 'next/navigation';
import { useCart } from '@/context/CartContext';
import CheckoutForm from '@/components/CheckoutForm';

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const productId = searchParams.get('product');
  const { items } = useCart();

  // In a real implementation you would hydrate the cart from productId
  // if the user clicked “Buy now” without adding to cart first.

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-3xl font-bold text-slate-900">Secure checkout</h1>
      <p className="mt-2 text-slate-600">
        Pay with PayFast, direct EFT (FNB / any SA bank), Stripe, or PayPal.
        All amounts in ZAR.
      </p>

      <CheckoutForm
        items={
          items.length > 0
            ? items
            : productId
              ? [{ productId, quantity: 1 }]
              : []
        }
      />
    </div>
  );
}
