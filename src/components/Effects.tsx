'use client';

import { useEffect } from 'react';
import gsap from 'gsap';

/** Efeitos ligados por atributo: data-reveal, data-tilt="graus" e data-depth="fator". */
export function Effects() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const show = { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', clearProps: 'transform,opacity' };
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries.filter((e) => e.isIntersecting).map((e) => e.target);
          visible.forEach((el) => observer.unobserve(el));
          if (visible.length) gsap.to(visible, show);
        },
        { threshold: 0.12 },
      );
      // Só esconde o que ainda está abaixo da tela, para nada piscar.
      const below = gsap.utils
        .toArray<HTMLElement>('[data-reveal]')
        .filter((el) => el.getBoundingClientRect().top > innerHeight);
      gsap.set(below, { y: 60, opacity: 0 });
      below.forEach((el) => observer.observe(el));

      const orbs = gsap.utils.toArray<HTMLElement>('[data-depth]');
      const parallax = () =>
        orbs.forEach((orb) =>
          gsap.to(orb, { y: scrollY * Number(orb.dataset.depth), duration: 0.6, overwrite: 'auto' }),
        );
      addEventListener('scroll', parallax, { passive: true });

      return () => {
        observer.disconnect();
        removeEventListener('scroll', parallax);
        gsap.set(below, { clearProps: 'transform,opacity' });
      };
    });

    mm.add('(prefers-reduced-motion: no-preference) and (hover: hover)', () => {
      const listeners = new AbortController();
      const { signal } = listeners;

      gsap.utils.toArray<HTMLElement>('[data-tilt]').forEach((card) => {
        // Ouve o pai, que fica parado: ouvir o cartão inclinado faz ele tremer na borda.
        const base = card.parentElement!;
        const max = Number(card.dataset.tilt);

        base.addEventListener('pointermove', (e) => {
          const box = base.getBoundingClientRect();
          const tilt = (ratio: number) => gsap.utils.clamp(-max, max, (ratio - 0.5) * 2 * max);
          gsap.to(card, {
            rotationY: tilt((e.clientX - box.left) / box.width),
            rotationX: -tilt((e.clientY - box.top) / box.height),
            transformPerspective: 1000,
            duration: 0.4,
            ease: 'power2.out',
            overwrite: 'auto',
          });
        }, { signal });
        base.addEventListener('pointerdown', () => gsap.to(card, { scale: 0.95, duration: 0.15 }), { signal });
        base.addEventListener('pointerup', () => gsap.to(card, { scale: 1, duration: 0.3 }), { signal });
        base.addEventListener('pointerleave', () => {
          gsap.to(card, { rotationX: 0, rotationY: 0, scale: 1, duration: 1.2, ease: 'elastic.out(1, 0.3)', overwrite: true });
        }, { signal });
      });

      return () => listeners.abort();
    });

    return () => mm.revert();
  }, []);

  return null;
}
