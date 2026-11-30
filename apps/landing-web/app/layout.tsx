import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { fontVariables } from '@/lib/fonts';
import './globals.css';

export const metadata: Metadata = {
  title: 'GrowthOS by Krinly — Growth, in motion',
  description:
    'GrowthOS connects customer acquisition, conversations, relationships, conversion and verified revenue in one intelligent operating system for growing businesses.',
  // Pre-launch: keep the site out of search indexes until the public introduction.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: '#090e15',
  colorScheme: 'dark light',
};

// Marks the document as scripted before first paint, so the cinematic product tour is only shown
// when JavaScript can drive it. Without JavaScript the complete static narrative is shown instead.
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={fontVariables} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
      </head>
      <body className="site">{children}</body>
    </html>
  );
}
