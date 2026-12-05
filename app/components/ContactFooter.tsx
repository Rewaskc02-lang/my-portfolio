'use client';

import { useState } from 'react';

const email = 'rewaskhatri02@gmail.com';
const emailHref = `mailto:${email}?subject=${encodeURIComponent('Portfolio connection')}&body=${encodeURIComponent('Hi Rewas,\n\nI found your portfolio and would like to connect about...')}`;

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = emailHref;
    }
  };

  return (
    <footer className="contact-footer" id="contact">
      <div className="contact-orbit" aria-hidden="true">
        <span /><span /><span />
      </div>
      <div className="contact-footer-head" data-reveal>
        <p className="footer-wordmark" aria-hidden="true">RK</p>
        <div>
          <p className="eyebrow caption-1">A clear route to hello</p>
          <h2 className="contact-footer-title">Let&apos;s build<br />something real.</h2>
        </div>
        <p className="contact-footer-intro body-3">For internships, open-source work, project ideas, or thoughtful feedback—the fastest route is email.</p>
      </div>

      <div className="contact-routes" data-reveal>
        <a className="contact-route contact-route-primary" href={emailHref}>
          <span className="caption-3">01 · WRITE</span>
          <strong className="title-1">Send an email</strong>
          <span className="body-3">Opens a ready-to-write message</span>
          <span className="route-arrow" aria-hidden="true">↗</span>
        </a>
        <a className="contact-route" href="https://www.linkedin.com/in/rewas-khatri-5ab924380/" target="_blank" rel="noreferrer">
          <span className="caption-3">02 · CONNECT</span>
          <strong className="title-1">LinkedIn</strong>
          <span className="body-3">Professional profile and updates</span>
          <span className="route-arrow" aria-hidden="true">↗</span>
        </a>
        <a className="contact-route" href="https://github.com/Rewaskc02-lang" target="_blank" rel="noreferrer">
          <span className="caption-3">03 · INSPECT</span>
          <strong className="title-1">GitHub</strong>
          <span className="body-3">Repositories and current work</span>
          <span className="route-arrow" aria-hidden="true">↗</span>
        </a>
        <a className="contact-route" href="/Rewas_Khatri_Resume.pdf" target="_blank">
          <span className="caption-3">04 · REVIEW</span>
          <strong className="title-1">Résumé</strong>
          <span className="body-3">Education, projects, and experience</span>
          <span className="route-arrow" aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="contact-footer-base">
        <button className={`copy-email${copied ? ' is-success' : ''}`} type="button" onClick={copyEmail} aria-live="polite">
          <span aria-hidden="true">{copied ? '✓' : '＋'}</span>
          {copied ? 'Email copied' : email}
        </button>
        <div className="footer-links">
          <a href="/privacy">Privacy</a>
          <a href="/terms">Terms</a>
          <a href="#top">Back to top</a>
        </div>
        <p className="footer-meta">© 2026 · Ghaziabad, India</p>
      </div>
    </footer>
  );
}
