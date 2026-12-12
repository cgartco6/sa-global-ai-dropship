'use client';

import { useCart } from '@/context/CartContext';
import { formatZAR } from '@/lib/currency';

export default function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, removeItem, total } = useCart();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b p-4">
          <h2 className="text-lg font-semibold">Your cart</h2>
          <button onClick={onClose} className="text-2xl leading-none">
            ×
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <p className="text-slate-500">Your cart is empty.</p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.productId}
                  className="flex items-center justify-between gap-4"
                >
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-slate-500">
                      {formatZAR(item.price)} × {item.quantity}
                    </p>
                  </div>
                  <button
                    onClick={() => removeItem(item.productId)}
                    className="text-sm text-red-500"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t p-4">
          <div className="flex justify-between font-semibold">
            <span>Total (incl. VAT)</span>
            <span>{formatZAR(total)}</span>
          </div>
          <a
            href="/checkout"
            className="mt-4 block rounded-lg bg-slate-900 py-3 text-center font-semibold text-white"
          >
            Checkout
          </a>
        </div>
      </div>
    </div>
  );
}
