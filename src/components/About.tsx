import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ScrollReveal from './reactbits/ScrollReveal';
import { BRAND_ESTABLISHED, BRAND_FOUNDER, BRAND_NAME, BRAND_TAGLINE } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.72,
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
      id="about"
      ref={sectionRef}
      className="bg-bp-offwhite py-20 md:py-28 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Main Story Container */}
          <div className="about-reveal bp-card lg:col-span-7 p-8 md:p-11 flex flex-col justify-between gap-6">
            <h2 className="font-display-tight text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase text-bp-black">
              Building brands since {BRAND_ESTABLISHED}.
            </h2>

            <div className="space-y-4 max-w-[58ch] text-[16px] md:text-[17px] leading-[1.65] text-bp-dark">
              <p>
                We began in <span className="font-numeric">{BRAND_ESTABLISHED}</span> building
                websites from home through freelancing, personal connections and referrals.
              </p>
              <p>
                When Founder <strong className="font-semibold text-bp-black">{BRAND_FOUNDER}</strong>{' '}
                introduced digital marketing, {BRAND_NAME} evolved into a full-service creative and
                technology partner under one roof.
              </p>
            </div>
          </div>

          {/* Founder Container */}
          <div className="about-reveal bp-card lg:col-span-5 p-8 md:p-11 flex flex-col justify-between gap-6">
            <div className="flex items-start justify-between gap-4">
              <time
                dateTime="2019"
                className="font-numeric text-[clamp(2.8rem,5vw,4.25rem)] font-semibold leading-none tracking-[-0.05em] text-bp-coral"
              >
                {BRAND_ESTABLISHED}
              </time>
              <span className="rounded-lg bg-bp-blue/10 px-3 py-1 text-[12px] font-semibold text-bp-blue">
                Founder
              </span>
            </div>

            <div className="border-t border-bp-light pt-6">
              <p className="font-display text-[30px] font-bold tracking-[-0.03em] text-bp-black">
                {BRAND_FOUNDER}
              </p>
              <p className="mt-1 text-[14px] text-bp-dark">
                Founder, {BRAND_NAME}
              </p>
              <p className="mt-4 text-[12px] text-bp-medium">
                Portrait placeholder — add verified photo when available.
              </p>
            </div>
          </div>

          {/* Dark Belief Container */}
          <div className="about-reveal on-dark lg:col-span-12 rounded-2xl bg-bp-black text-bp-white p-8 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <ScrollReveal
                mode="enter"
                enableBlur={false}
                baseOpacity={0.25}
                baseOffset={18}
                duration={0.75}
                textClassName="font-display text-[clamp(1.5rem,2.7vw,2.25rem)] font-bold tracking-[-0.025em] leading-[1.22] text-bp-white"
              >
                A long-term growth partner — not just a marketing vendor.
              </ScrollReveal>
            </div>

            <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 lg:border-l border-bp-dark pt-5 lg:pt-0 lg:pl-8">
              <p className="font-display text-[19px] font-bold text-bp-white">
                {BRAND_NAME}
              </p>
              <p className="mt-1 text-[13px] text-bp-light">{BRAND_TAGLINE}</p>
              <p className="mt-1.5 text-[12px] font-numeric text-bp-coral-soft">
                Since {BRAND_ESTABLISHED}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
