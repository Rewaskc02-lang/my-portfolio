'use client';

import { useRef, type ReactNode } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { shouldUseScrollMotion } from './motionPreferences';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add({
      motion: '(prefers-reduced-motion: no-preference)',
      desktop: '(min-width: 640px)',
    }, (context) => {
      if (!context.conditions?.motion) return;

      const lenis = new Lenis({
        duration: 1.05,
        smoothWheel: true,
        anchors: context.conditions.desktop,
      });
      const update = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(update);

      gsap.from('.hero-portrait', { x: 16, y: 14, duration: 0.85, ease: 'power3.out', clearProps: 'transform' });
      gsap.from('.hero-name', { y: 12, duration: 0.75, ease: 'power3.out', clearProps: 'transform' });

      gsap.to('.scroll-progress__fill', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true },
      });

      gsap.from('.deck-track', {
        rotationX: 26, y: 38, scale: .8, duration: 1.15, ease: 'power3.out',
        clearProps: 'transform', scrollTrigger: { trigger: '.deck', start: 'top 90%', once: true },
      });

      if (shouldUseScrollMotion({ reducedMotion: false, viewportWidth: window.innerWidth })) {
        gsap.utils.toArray<HTMLElement>('.project-screen, .contribution, .about-photo').forEach((item) => {
          gsap.from(item, { y: 24, duration: 0.75, ease: 'power3.out', clearProps: 'transform',
            scrollTrigger: { trigger: item, start: 'top 92%', once: true } });
        });
        gsap.from('.relay li', {
          x: 20,
          duration: 0.65,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.relay', start: 'top 78%', once: true },
        });
        gsap.timeline({ scrollTrigger: { trigger: '.skilldex-stage', start: 'top 72%', once: true } })
          .from('.skilldex-avatar', { x: -8, duration: 0.55, ease: 'power3.out', clearProps: 'transform' })
          .from('[data-skill-orb] .orb-shell', {
            scale: 0.7,
            rotation: -70,
            duration: 0.45,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
          }, '-=0.22');
      }

      return () => {
        gsap.ticker.remove(update);
        lenis.destroy();
      };
    }, root);

    return () => media.revert();
  }, { scope: root });

  return (
    <div ref={root}>
      <div className="scroll-progress" aria-hidden="true"><span className="scroll-progress__fill" /></div>
      {children}
    </div>
  );
}
