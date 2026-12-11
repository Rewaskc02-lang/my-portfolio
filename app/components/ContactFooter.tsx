'use client';

import { useEffect, useState } from 'react';

const email = 'rewaskhatri02@gmail.com';
const emailHref = `mailto:${email}?subject=Portfolio%20connection`;

export function ContactFooter() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    if (copyStatus === 'idle') return;
    const timeout = window.setTimeout(() => setCopyStatus('idle'), 4000);
    return () => window.clearTimeout(timeout);
  }, [copyStatus]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('success');
    } catch {
      setCopyStatus('error');
    }
  };

  return (
    <footer className="contact-footer" id="contact" aria-labelledby="contact-title">
      <div className="page-width">
        <div className="contact-footer-head">
          <div>
            <h2 className="contact-footer-title" id="contact-title">Let&apos;s talk<span>.</span></h2>
            <p className="body-3">Open to internships, open-source collaborations, and conversations about backend and AI engineering.</p>
          </div>
          <div className="contact-actions">
            <a className="contact-address" href={emailHref}>{email}</a>
            <button className="copy-email" type="button" onClick={copyEmail}>
              {copyStatus === 'success' ? 'Email copied' : 'Copy email'}
            </button>
            <span className="copy-status" role="status">
              {copyStatus === 'success' && 'Email address copied.'}
              {copyStatus === 'error' && 'Copy is unavailable. Select the address to copy it manually.'}
            </span>
          </div>
        </div>
        <nav className="contact-links" aria-label="Contact and profiles">
          <a className="inline-link" href="https://www.linkedin.com/in/rewas-khatri-5ab924380/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
          <a className="inline-link" href="https://github.com/Rewaskc02-lang" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          <a className="inline-link" href="/Rewas_Khatri_Resume.pdf" download>Résumé <span aria-hidden="true">↓</span></a>
        </nav>
        <div className="footer-links">
          <p>© 2026 Rewas Khatri</p>
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
