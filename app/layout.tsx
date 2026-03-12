import type { Metadata, Viewport } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';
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
  themeColor: '#ea580c',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

const appBaseUrl = process.env.NEXT_PUBLIC_APP_URL || process.env.APP_URL || 'http://localhost:3000';

function getMetadataBase(url: string): URL {
  try {
    return new URL(url);
  } catch {
    return new URL('http://localhost:3000');
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(appBaseUrl),
  title: {
    template: '%s | AWS Prompt Toolkit',
    default: 'AWS Prompt Toolkit - Build better on AWS with AI.',
  },
  description: 'Production-ready AI prompts to help you design, secure, and optimize your AWS infrastructure.',
  keywords: ['AWS', 'Terraform', 'CloudFormation', 'infrastructure', 'IaC', 'DevOps', 'serverless', 'AI'],
  authors: [{ name: 'AWS Prompt Toolkit' }],
  openGraph: {
    title: 'AWS Prompt Toolkit - Build better on AWS with AI.',
    description: 'Production-ready AI prompts to help you design, secure, and optimize your AWS infrastructure.',
    type: 'website',
    siteName: 'AWS Prompt Toolkit',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AWS Prompt Toolkit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AWS Prompt Toolkit - Build better on AWS with AI.',
    description: 'Production-ready AI prompts to help you design, secure, and optimize your AWS infrastructure.',
    creator: '@awsprompttoolkit',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || process.env.NEXT_PUBLIC_GA_ID || '';

  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-white text-slate-900 min-h-screen flex flex-col" suppressHydrationWarning>
        <GoogleAnalytics GA_MEASUREMENT_ID={gaMeasurementId} />
        <Navbar />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
