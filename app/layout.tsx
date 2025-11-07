import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import './globals.css';

const display = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' });
const body = Inter({ subsets: ['latin'], variable: '--font-body' });

export const metadata: Metadata = {
  title: 'Agentic Automation Command Center',
  description:
    'Elite AI-led automation hub to design, launch, and scale multiple revenue streams across dropshipping, affiliate marketing, freelancing, and digital assets.',
  metadataBase: new URL('https://agentic-b156271c.vercel.app'),
  openGraph: {
    title: 'Agentic Automation Command Center',
    description:
      'Strategize and execute end-to-end automation for multi-business portfolios with curated playbooks and execution pipelines.',
    url: 'https://agentic-b156271c.vercel.app',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agentic Automation Command Center',
    description:
      'High-leverage automation playbooks, AI workflows, and monetization stacks to build multi-crore revenue machines.',
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
