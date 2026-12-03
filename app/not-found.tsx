import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow caption-1">404 · Route not found</p>
      <h1 className="heading-1">This path does not exist.</h1>
      <p className="body-3">The page may have moved, or the address may be incomplete.</p>
      <Link className="primary-button button-md" href="/">Return home</Link>
    </main>
  );
}
