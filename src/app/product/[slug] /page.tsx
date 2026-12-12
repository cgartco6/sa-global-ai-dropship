import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { formatZAR } from '@/lib/currency';
import type { Product } from '@/types/store';

export const revalidate = 3600;

async function getProduct(slug: string): Promise<Product | null> {
  const { data } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'active')
    .single();
  return data;
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  const landedPrice = product.price_zar;
  const vat = landedPrice * 0.15;

  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="overflow-hidden rounded-2xl bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.image_url ?? '/placeholder.png'}
            alt={product.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <div className="flex flex-wrap gap-2">
            {product.local_ship && (
              <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
                Ships from South Africa
              </span>
            )}
            {product.compliance_flags.length === 0 ? (
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                Compliance checked
              </span>
            ) : (
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">
                See compliance notes
              </span>
            )}
          </div>

          <h1 className="mt-4 text-3xl font-bold text-slate-900">
            {product.title}
          </h1>
          <p className="mt-2 text-slate-600">{product.subtitle}</p>

          <p className="mt-6 text-3xl font-bold text-slate-900">
            {formatZAR(landedPrice)}
          </p>
          <p className="text-sm text-slate-500">
            Incl. 15% VAT ({formatZAR(vat)}) · Landed price, no hidden customs
            surprises on local‑ship items.
          </p>

          <div className="prose prose-slate mt-8 max-w-none">
            <h2 className="text-xl font-semibold">Product facts</h2>
            <p>{product.description_factual}</p>

            {product.compliance_flags.length > 0 && (
              <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
                <h3 className="font-semibold text-amber-900">
                  Compliance & import notes
                </h3>
                <ul className="mt-2 list-inside list-disc text-sm text-amber-800">
                  {product.compliance_flags.map((flag: string) => (
                    <li key={flag}>{flag}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <a
            href={`/checkout?product=${product.id}`}
            className="mt-10 inline-block rounded-lg bg-slate-900 px-8 py-4 text-center font-semibold text-white hover:bg-slate-800 transition"
          >
            Buy now · {formatZAR(landedPrice)}
          </a>
        </div>
      </div>
    </div>
  );
}
