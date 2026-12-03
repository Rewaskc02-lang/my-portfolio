import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Terms' };

export default function TermsPage() {
  return (
    <main className="legal-page">
      <Link href="/">Rewas Khatri</Link>
      <h1 className="heading-1">Terms</h1>
      <p className="body-3">The writing and original visual presentation on this portfolio belong to Rewas Khatri. Linked project code is governed by the licence in each GitHub repository.</p>
      <h2 className="heading-3">Accuracy</h2>
      <p className="body-3">Project details describe work available in the linked repositories. Technologies and project status can change as the work develops.</p>
    </main>
  );
}
