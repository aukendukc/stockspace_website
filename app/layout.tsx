import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'StockSpace | Smarter Stock Insights',
  description: 'AI-powered stock news aggregation. Get real-time market data and smart insights.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
