import type { Metadata } from 'next';
import {
  Bricolage_Grotesque,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from 'next/font/google';
import './globals.css';

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-bricolage',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kova Systems — AI Engineering & Automation Agency',
  description:
    'Custom AI agents, omnichannel chatbots, and end-to-end operational workflow automation engineered for production.',
  openGraph: {
    title: 'Kova Systems — AI Engineering & Automation Agency',
    description:
      'Custom AI agents, omnichannel chatbots, and end-to-end operational workflow automation engineered for production.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kova Systems — AI Engineering & Automation Agency',
    description:
      'Custom AI agents, omnichannel chatbots, and end-to-end operational workflow automation engineered for production.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body suppressHydrationWarning className="min-h-screen bg-[#f7f7f5] text-[#0d1117] antialiased selection:bg-[#1d4ed8] selection:text-white">
        {children}
      </body>
    </html>
  );
}
