'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { getProjectOffset, shouldUseScrollMotion } from './motionPreferences';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.add('js');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return () => document.documentElement.classList.remove('js');

    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    const update = (time: number) => {
      lenis.raf(time * 1000);
    };
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(update);

    return () => {
      gsap.ticker.remove(update);
      lenis.destroy();
      document.documentElement.classList.remove('js');
    };
  }, []);

  useGSAP(() => {
    const element = root.current;
    if (!element) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const useScrollMotion = shouldUseScrollMotion({
      reducedMotion,
      viewportWidth: window.innerWidth,
    });

    gsap.set('.scroll-progress__fill', { scaleX: 0, transformOrigin: 'left center' });

    if (reducedMotion) {
      gsap.set('[data-motion], [data-project], [data-skill-orb], .skilldex-avatar', {
        clearProps: 'all',
        autoAlpha: 1,
      });
      return;
    }

    const intro = gsap.timeline({ defaults: { ease: 'power4.out' } });
    intro
      .from('.hero-motion-line > span', { yPercent: 110, duration: 0.9, stagger: 0.08 })
      .from('.hero-lede, .hero-actions, .proof-line', { autoAlpha: 0, y: 18, duration: 0.55, stagger: 0.08 }, '-=0.45')
      .from('.profile-portrait', { autoAlpha: 0, x: 40, rotation: 1.5, duration: 0.8 }, '-=0.62');

    if (!useScrollMotion) return;

    gsap.to('.scroll-progress__fill', {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.2 },
    });

    gsap.utils.toArray<HTMLElement>('[data-project]').forEach((project, index) => {
      gsap.fromTo(project,
        { autoAlpha: 0.28, x: getProjectOffset(index) },
        {
          autoAlpha: 1,
          x: 0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: project,
            start: 'top 82%',
            end: 'top 48%',
            scrub: 0.7,
          },
        },
      );
    });

    const skillTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '.skilldex-stage',
        start: 'top 72%',
        once: true,
      },
    });
    skillTimeline
      .from('.skilldex-avatar', { autoAlpha: 0, x: -70, rotation: -4, duration: 0.65, ease: 'power3.out' })
      .from('[data-skill-orb]', {
        autoAlpha: 0,
        x: -100,
        y: 80,
        rotation: -18,
        duration: 0.5,
        stagger: 0.06,
        ease: 'power3.out',
      }, '-=0.28');

    ScrollTrigger.refresh();
  }, { scope: root });

  return (
    <div className="motion-shell" ref={root}>
      <div className="scroll-progress" aria-hidden="true"><span className="scroll-progress__fill" /></div>
      {children}
    </div>
  );
}
