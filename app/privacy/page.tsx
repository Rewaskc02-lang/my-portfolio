import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Privacy' };

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <Link href="/">Rewas Khatri</Link>
      <h1 className="heading-1">Privacy</h1>
      <p className="body-3">This portfolio does not use advertising trackers, analytics cookies, or account sign ins. If you contact me by email, your message is handled by your email provider and mine.</p>
      <h2 className="heading-3">External links</h2>
      <p className="body-3">Links to live demos, GitHub and LinkedIn open external sites. Their own privacy policies apply once you leave this site.</p>
    </main>
  );
}
