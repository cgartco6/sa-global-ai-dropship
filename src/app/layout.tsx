import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import ComplianceBanner from '@/components/ComplianceBanner';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'SA Global AI Dropship | Curated Products for South Africa',
  description:
    'AI-curated, locally sourced first, globally backed. POPIA & CPA compliant. PayFast, EFT, Stripe, PayPal in ZAR.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <CartProvider>
          <ComplianceBanner />
          <main className="min-h-screen">{children}</main>
        </CartProvider>
      </body>
    </html>
  );
}
