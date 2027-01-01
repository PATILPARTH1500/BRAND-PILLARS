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
              start: 'top 72%',
              end: 'center 48%',
              scrub: 0.55,
            },
          },
        );
      }

      gsap.from('.journey-stage', {
        y: 24,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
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
      className="on-dark relative overflow-hidden bg-bp-black text-bp-white py-24 md:py-32 border-t border-bp-dark"
    >
      {/* Subtle static architectural film grain via React Bits Noise */}
      <Noise opacity={0.035} fps={0} size={220} blendMode="overlay" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 md:mb-20">
          <h2 className="max-w-[740px] font-display-tight text-[clamp(2.2rem,4.4vw,3.9rem)] font-bold uppercase text-bp-white">
            How website craft evolved into full-scale growth.
          </h2>
          <p className="max-w-[36ch] text-[15px] leading-[1.6] text-bp-light">
            From freelancing independently from home in{' '}
            <span className="font-numeric">2019</span> to a multi-disciplinary creative and
            technology agency.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block relative h-[2px] w-full bg-bp-dark">
            <div
              ref={lineRef}
              className="absolute inset-0 bg-bp-amber-soft origin-left will-change-transform"
              aria-hidden="true"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 lg:pt-12 border-t border-bp-amber-soft lg:border-t-0 pt-8">
            {JOURNEY_STAGES.map((stage) => (
              <article
                key={stage.period}
                className={`journey-stage flex flex-col justify-between ${
                  stage.highlight
                    ? 'bg-bp-charcoal border border-bp-coral-soft/60 p-6 lg:-mt-2'
                    : 'lg:pr-4'
                }`}
              >
                <div>
                  <span className="font-numeric text-[13px] font-medium text-bp-amber-soft">
                    {stage.period}
                  </span>
                  <h3 className="mt-4 font-display text-[22px] font-bold tracking-[-0.025em] leading-[1.2] text-bp-white">
                    {stage.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.66] text-bp-light">
                    {stage.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
