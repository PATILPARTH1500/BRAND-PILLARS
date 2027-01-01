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
        y: 24,
        opacity: 0,
        duration: 0.78,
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
      className="bg-bp-white py-24 md:py-32 lg:py-36 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Monumental editorial header + real 2019 establishment anchor */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end pb-14 md:pb-20 border-b border-bp-black">
          <div className="lg:col-span-8">
            <h2 className="about-reveal font-display-tight text-[clamp(2.25rem,4.6vw,4.15rem)] font-bold uppercase text-bp-black">
              From a small beginning to building brands since {BRAND_ESTABLISHED}.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <time
              dateTime="2019"
              className="about-reveal block font-numeric text-[clamp(3.8rem,7.5vw,6.4rem)] font-medium leading-none tracking-[-0.06em] text-bp-coral"
            >
              {BRAND_ESTABLISHED}
            </time>
            <span className="about-reveal mt-1.5 block text-[13px] text-bp-medium">
              Year established
            </span>
          </div>
        </div>

        {/* Band 1 — Early roots */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 py-14 md:py-20 border-b border-bp-light">
          <div className="lg:col-span-4">
            <h3 className="about-reveal font-display text-[22px] md:text-[26px] font-bold tracking-[-0.025em] leading-[1.18] text-bp-black">
              Built through craft, referrals and real business needs.
            </h3>
          </div>

          <div className="lg:col-span-8 space-y-5 max-w-[64ch] text-[16px] md:text-[18px] leading-[1.68] text-bp-dark">
            <p className="about-reveal">
              Every big journey begins with a small step. Ours began in{' '}
              <span className="font-numeric">{BRAND_ESTABLISHED}</span> with a simple vision: to
              help businesses build their identity in the digital world.
            </p>
            <p className="about-reveal">
              For the first two years, we focused primarily on website development, working
              independently from home and building our client base through freelancing, personal
              connections and word-of-mouth referrals.
            </p>
            <p className="about-reveal">
              What started as a small initiative gradually became an opportunity to understand
              businesses, their challenges and their need for a stronger market presence.
            </p>
          </div>
        </div>

        {/* Band 2 — Founder Hassan + dignified portrait slot */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 py-14 md:py-20 border-b border-bp-light items-center">
          <div className="lg:col-span-5">
            <div className="about-reveal aspect-[4/3] sm:aspect-[5/4] lg:aspect-square w-full border border-bp-light border-t-4 border-t-bp-blue bg-bp-offwhite flex flex-col items-center justify-center p-8 text-center">
              <p className="font-display text-[32px] md:text-[38px] font-bold uppercase tracking-[-0.03em] text-bp-black">
                {BRAND_FOUNDER}
              </p>
              <p className="mt-2 text-[14px] text-bp-dark">
                Founder, {BRAND_NAME}
              </p>
              <p className="mt-6 max-w-[28ch] text-[12px] leading-[1.6] text-bp-medium border-t border-bp-light pt-4">
                Official founder portrait slot. Replace with a verified photograph of {BRAND_FOUNDER} when available.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <h3 className="about-reveal font-display text-[clamp(1.75rem,3vw,2.55rem)] font-bold tracking-[-0.03em] leading-[1.12] text-bp-black">
              The beginning of a bigger vision
            </h3>

            <div className="space-y-5 max-w-[62ch] text-[16px] md:text-[18px] leading-[1.68] text-bp-dark">
              <p className="about-reveal">
                A new chapter began when our Founder,{' '}
                <strong className="font-semibold text-bp-black">{BRAND_FOUNDER}</strong>, introduced
                digital marketing into our journey. He envisioned taking our work beyond website
                development and helping businesses grow through the power of digital platforms,
                creative communication and strategic marketing.
              </p>
              <p className="about-reveal">
                That vision laid the foundation for what we know today as{' '}
                <strong className="font-semibold text-bp-black">{BRAND_NAME}</strong>.
              </p>
              <p className="about-reveal">
                What began with website development evolved into a complete digital growth and
                creative agency, bringing together marketing, technology, content and brand strategy
                under one roof.
              </p>
            </div>
          </div>
        </div>

        {/* Band 3 — React Bits ScrollReveal statement + official brand signature */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-14 md:pt-20 items-end">
          <div className="lg:col-span-8 space-y-6">
            <ScrollReveal
              mode="enter"
              enableBlur={false}
              baseOpacity={0.2}
              baseOffset={20}
              duration={0.8}
              textClassName="font-display text-[clamp(1.6rem,2.9vw,2.45rem)] font-bold tracking-[-0.03em] leading-[1.2] text-bp-black"
            >
              We are not here just to deliver marketing services. We are here to become a long-term
              growth partner for the brands we work with.
            </ScrollReveal>

            <p className="about-reveal max-w-[62ch] text-[16px] md:text-[17px] leading-[1.68] text-bp-dark">
              Today, {BRAND_NAME} brings together creativity, technology, marketing strategy and
              performance-focused execution to help brands move forward in an increasingly
              competitive digital landscape. Our journey is still evolving, but our foundation
              remains the same: understand the business, build the right strategy and create
              opportunities for meaningful growth.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right border-t lg:border-t-0 lg:border-l border-bp-light pt-6 lg:pt-0 lg:pl-8">
            <p className="font-display text-[22px] font-bold uppercase tracking-[-0.025em] text-bp-black">
              {BRAND_NAME}
            </p>
            <p className="mt-2 text-[14px] leading-[1.55] text-bp-dark">
              {BRAND_TAGLINE}
            </p>
            <p className="mt-2 text-[13px] font-numeric text-bp-coral">
              Since {BRAND_ESTABLISHED}.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
