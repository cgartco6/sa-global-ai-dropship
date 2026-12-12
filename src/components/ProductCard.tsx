'use client';

import { useCart } from '@/context/CartContext';
import { formatZAR } from '@/lib/currency';
import type { Product } from '@/types/store';

export default function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <a
        href={`/product/${product.slug}`}
        className="relative aspect-square overflow-hidden bg-slate-100"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image_url ?? '/placeholder.png'}
          alt={product.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {product.local_ship && (
          <span className="absolute left-3 top-3 rounded-full bg-emerald-600 px-2 py-1 text-xs font-semibold text-white">
            SA stock
          </span>
        )}
      </a>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-semibold text-slate-900">{product.title}</h3>
        <p className="mt-1 text-sm text-slate-500 line-clamp-2">
          {product.subtitle}
        </p>
        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-slate-900">
              {formatZAR(product.price_zar)}
            </span>
            <button
              onClick={() =>
                addItem({
                  productId: product.id,
                  name: product.title,
                  price: product.price_zar,
                  quantity: 1,
                })
              }
              className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
