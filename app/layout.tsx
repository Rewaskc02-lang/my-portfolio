import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Your Name — Designer & Developer',
  description: 'Independent designer and developer creating clear, useful digital experiences.',
  openGraph: { title: 'Your Name — Designer & Developer', description: 'Independent designer and developer creating clear, useful digital experiences.', type: 'website' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
