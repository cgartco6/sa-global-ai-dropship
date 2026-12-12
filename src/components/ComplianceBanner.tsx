'use client';

import { useEffect, useState } from 'react';

export default function ComplianceBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('popia_consent');
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem('popia_consent', 'true');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white p-4 shadow-lg">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          We use cookies and process personal data in line with POPIA and GDPR.
          Read our{' '}
          <a href="/legal/privacy-popia" className="underline">
            privacy policy
          </a>
          . CPA 7‑day cooling‑off applies to online purchases.
        </p>
        <button
          onClick={accept}
          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Accept & continue
        </button>
      </div>
    </div>
  );
}
