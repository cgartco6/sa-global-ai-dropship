export default function ShippingCustomsPage() {
  return (
    <article className="prose prose-slate mx-auto max-w-3xl px-6 py-16">
      <h1>Shipping, Customs & SARS Disclosure</h1>
      <p>
        <strong>Last updated:</strong> December 2026
      </p>

      <h2>1. Local‑first sourcing</h2>
      <p>
        Our AI sourcing agent tries SA suppliers first. Products marked{' '}
        <strong>Ships from South Africa</strong> are already in the country and
        incur no import duties or customs delays. Delivery is typically 2–5
        business days.
      </p>

      <h2>2. Global‑ship items</h2>
      <p>
        Where no compliant local supplier exists, we source globally. These
        items are shipped DDP where possible, meaning import VAT and duties are
        calculated at checkout and paid by us. If DDP is not available, the
        product page will explicitly state that customs charges may be payable
        on delivery.
      </p>

      <h2>3. SARS low‑value import VAT (2026)</h2>
      <p>
        The previous VAT exemption on imported goods below ZAR 500 has been
        removed. All imports now attract 15% VAT. The 20% flat‑rate duty
        concession on low‑value clothing has also been replaced with standard
        duties plus VAT. Our pricing engine includes these costs for DDP items
        so you see the true landed price upfront.
      </p>

      <h2>4. Restricted and regulated goods</h2>
      <p>
        We do not list medicines, weapons, certain lithium batteries above
        airline limits, or goods requiring NRCS approval without the necessary
        certification. Any product with a compliance flag shows a clear notice
        on its product page.
      </p>
    </article>
  );
}
