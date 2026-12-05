import type { Metadata } from 'next';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { SmoothScroll } from './components/SmoothScroll';

export const metadata: Metadata = {
  metadataBase: new URL('https://rewaskhatri.dev'),
  title: { default: 'Rewas Khatri | Software Engineer', template: '%s | Rewas Khatri' },
  description: 'Software engineering student building secure backends, applied AI systems, and open source software.',
  keywords: ['Rewas Khatri', 'software engineer', 'backend developer', 'applied AI', 'open source'],
  authors: [{ name: 'Rewas Khatri' }],
  openGraph: {
    title: 'Rewas Khatri | Software Engineer',
    description: 'Secure backends, applied AI systems, and open source software.',
    url: '/',
    siteName: 'Rewas Khatri',
    images: [{ url: '/rewas-professional.png', width: 1254, height: 1254, alt: 'Professional portrait of Rewas Khatri' }],
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Rewas Khatri | Software Engineer', description: 'Secure backends, applied AI systems, and open source software.', images: ['/rewas-professional.png'] },
  icons: { icon: '/favicon.svg' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body><SmoothScroll>{children}</SmoothScroll></body></html>;
}
