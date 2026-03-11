import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
});

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    template: '%s | AWS Prompt Toolkit',
    default: 'AWS Prompt Toolkit',
  },
  description: 'High-impact prompts to help developers design, secure, optimize, and deploy AWS infrastructure with AI.',
  openGraph: {
    title: 'AWS Prompt Toolkit',
    description: 'High-impact prompts to help developers design, secure, optimize, and deploy AWS infrastructure with AI.',
    type: 'website',
    siteName: 'AWS Prompt Toolkit',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AWS Prompt Toolkit',
    description: 'High-impact prompts to help developers design, secure, optimize, and deploy AWS infrastructure with AI.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-white text-slate-900 min-h-screen flex flex-col" suppressHydrationWarning>
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
