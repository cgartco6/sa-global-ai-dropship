'use client';

import { useSearchParams } from 'next/navigation';

export default function CheckoutSuccessPage() {
  const params = useSearchParams();
  const method = params.get('method') ?? 'unknown';
  const reference = params.get('ref') ?? 'N/A';

  return (
    <div className="mx-auto max-w-2xl px-6 py-20 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
        <span className="text-3xl">✓</span>
      </div>
      <h1 className="mt-6 text-3xl font-bold text-slate-900">
        Order received
      </h1>
      <p className="mt-4 text-slate-600">
        Thank you. Your order reference is{' '}
        <span className="font-mono font-semibold text-slate-900">
          {reference}
        </span>
        .
      </p>

      {method === 'eft' && (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 text-left">
          <h2 className="font-semibold text-slate-900">
            Direct EFT instructions
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Please use the reference above and pay into:
          </p>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Bank</dt>
              <dd className="font-medium">FNB / your selected SA bank</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Account name</dt>
              <dd className="font-medium">SA Global AI Dropship (Pty) Ltd</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Account number</dt>
              <dd className="font-mono font-medium">62•• ••• ••••</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-500">Branch code</dt>
              <dd className="font-mono font-medium">250655</dd>
            </div>
          </dl>
          <p className="mt-4 text-xs text-slate-500">
            Orders are held until funds reflect. You will receive a confirmation
            email once payment is matched.
          </p>
        </div>
      )}

      <a
        href="/"
        className="mt-10 inline-block rounded-lg bg-slate-900 px-6 py-3 font-semibold text-white hover:bg-slate-800"
      >
        Continue shopping
      </a>
    </div>
  );
}
