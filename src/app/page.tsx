import { supabase } from '@/lib/supabase';
import ProductCard from '@/components/ProductCard';
import type { Product } from '@/types/store';

export const revalidate = 3600; // ISR – rebuild every hour

async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('status', 'active')
    .order('trend_score', { ascending: false })
    .limit(24);

  if (error) {
    console.error('Product fetch error:', error.message);
    return [];
  }
  return data ?? [];
}

export default async function StorefrontPage() {
  const products = await getProducts();

  return (
    <>
      {/* HERO BANNER */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 text-white">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-emerald-500/20 px-4 py-1 text-sm font-semibold text-emerald-300">
              AI‑Curated · Local‑First · POPIA & CPA Ready
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-6xl">
              South Africa’s smartest dropship storefront.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-300">
              Every product is scored by AI for demand, margin, quality, and
              compliance. We source from SA suppliers first, then global —
              so you get real value, faster delivery, and no surprises at
              customs.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#products"
                className="rounded-lg bg-emerald-500 px-6 py-3 font-semibold text-slate-900 hover:bg-emerald-400 transition"
              >
                Shop trending products
              </a>
              <a
                href="/legal/shipping-customs"
                className="rounded-lg border border-white/30 px-6 py-3 font-semibold hover:bg-white/10 transition"
              >
                How shipping & customs work
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section id="products" className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">
              Trending now in South Africa
            </h2>
            <p className="mt-2 text-slate-600">
              Load‑shedding essentials, pet gear, home organisation, and more.
            </p>
          </div>
        </div>

        {products.length === 0 ? (
          <p className="mt-12 text-slate-500">
            No products yet. Run the AI agent pipeline to populate the store.
          </p>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
