import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Noise from './reactbits/Noise';
import { JOURNEY_STAGES } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function Journey() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 74%',
              end: 'center 50%',
              scrub: 0.55,
            },
          },
        );
      }

      gsap.from('.journey-stage', {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="on-dark relative overflow-hidden bg-bp-black text-bp-white py-20 md:py-28 border-t border-bp-dark"
    >
      <Noise opacity={0.03} fps={0} size={220} blendMode="overlay" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <h2 className="max-w-[680px] font-display-tight text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase text-bp-white mb-12 md:mb-14">
          Our journey since 2019.
        </h2>

        <div className="hidden lg:block relative h-[2px] w-full bg-bp-dark mb-8">
          <div
            ref={lineRef}
            className="absolute inset-0 bg-bp-amber-soft origin-left will-change-transform"
            aria-hidden="true"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {JOURNEY_STAGES.map((stage) => (
            <article
              key={stage.period}
              className={`journey-stage rounded-xl bg-bp-charcoal border p-6 flex flex-col gap-3 ${
                stage.highlight ? 'border-bp-coral-soft' : 'border-bp-dark'
              }`}
            >
              <span className="font-numeric text-[13px] font-medium text-bp-amber-soft">
                {stage.period}
              </span>
              <h3 className="font-display text-[20px] font-bold tracking-[-0.02em] leading-[1.2] text-bp-white">
                {stage.title}
              </h3>
              <p className="text-[14px] leading-[1.6] text-bp-light">
                {stage.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
