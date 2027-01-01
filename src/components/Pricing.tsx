import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Magnet from './reactbits/Magnet';
import ClickSpark from './reactbits/ClickSpark';
import Noise from './reactbits/Noise';
import {
  BRAND_NAME,
  BRAND_TAGLINE,
  ENGAGEMENT_MODELS,
  INVESTMENT_FACTORS,
} from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.pricing-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.68,
        stagger: 0.055,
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
      id="pricing"
      ref={sectionRef}
      className="bg-bp-white py-24 md:py-32 lg:py-36 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        {/* Header */}
        <div className="max-w-[820px] mb-16 md:mb-20">
          <h2 className="pricing-reveal font-display-tight text-[clamp(2.25rem,4.6vw,4.15rem)] font-bold uppercase text-bp-black">
            The right strategy. The right investment.
          </h2>
          <div className="pricing-reveal mt-7 space-y-4 max-w-[62ch] text-[16px] md:text-[18px] leading-[1.68] text-bp-dark">
            <p>
              At {BRAND_NAME}, we believe every business deserves a strategy that aligns with its
              goals, requirements and growth potential.
            </p>
            <p>
              That is why we do not use one-size-fits-all pricing. Your proposal is built around
              your business objectives, project scope, required services and level of execution.
            </p>
          </div>
        </div>

        {/* 5 Factors — clean horizontal strip */}
        <div className="mb-20 md:mb-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-bp-black pb-4 mb-2">
            <h3 className="font-display text-[22px] md:text-[26px] font-bold tracking-[-0.025em] text-bp-black">
              What determines your investment?
            </h3>
            <span className="font-numeric text-[12px] text-bp-medium">05 factors</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b border-bp-light divide-y sm:divide-y-0 lg:divide-x divide-bp-light">
            {INVESTMENT_FACTORS.map((factor) => (
              <div
                key={factor.number}
                className="pricing-reveal py-7 lg:px-6 lg:first:pl-0 lg:last:pr-0 flex flex-col justify-between gap-5"
              >
                <span className="font-numeric text-[12px] font-medium text-bp-coral">
                  {factor.number}
                </span>
                <div>
                  <h4 className="font-display text-[17px] font-bold tracking-[-0.015em] leading-[1.25] text-bp-black">
                    {factor.title}
                  </h4>
                  <p className="mt-2 text-[14px] leading-[1.6] text-bp-dark">
                    {factor.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Engagement Models — unboxed horizontal editorial ledger (NO identical card grid) */}
        <div className="mb-20 md:mb-24">
          <div className="flex items-baseline justify-between gap-4 border-b border-bp-black pb-4">
            <h3 className="font-display text-[22px] md:text-[26px] font-bold tracking-[-0.025em] text-bp-black">
              Our engagement models
            </h3>
            <span className="text-[13px] text-bp-medium">Custom proposals only</span>
          </div>

          <div className="divide-y divide-bp-light border-b border-bp-light">
            {ENGAGEMENT_MODELS.map((model) => (
              <article
                key={model.number}
                className="pricing-reveal group grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 py-8 md:py-10 items-baseline transition-colors hover:bg-bp-offwhite/60 px-1 md:px-3"
              >
                <span className="md:col-span-1 font-numeric text-[13px] font-medium text-bp-blue">
                  {model.number}
                </span>
                <div className="md:col-span-4">
                  <h4 className="font-display text-[22px] md:text-[26px] font-bold tracking-[-0.025em] leading-[1.16] text-bp-black">
                    {model.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] text-bp-medium">{model.bestFor}</p>
                </div>
                <p className="md:col-span-5 text-[15px] md:text-[16px] leading-[1.65] text-bp-dark">
                  {model.description}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-bp-coral hover:text-bp-black transition-colors whitespace-nowrap"
                  >
                    Discuss
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Closing proposal statement band */}
        <div className="pricing-reveal on-dark relative overflow-hidden bg-bp-black text-bp-white p-8 sm:p-12 md:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Noise opacity={0.035} fps={0} size={220} blendMode="overlay" />

          <div className="relative z-10 lg:col-span-8 space-y-5">
            <h3 className="font-display-tight text-[clamp(2rem,4vw,3.35rem)] font-bold uppercase text-bp-white">
              Let&apos;s discuss your requirements.
            </h3>
            <p className="max-w-[58ch] text-[16px] md:text-[17px] leading-[1.65] text-bp-light">
              Every brand has a different journey. Tell us about your business, and our team will
              create a suitable proposal based on your requirements and objectives.
            </p>
            <p className="text-[15px] font-semibold text-bp-white">
              No generic packages. No unnecessary add-ons. Just the right solutions for your brand.
            </p>
          </div>

          <div className="relative z-10 lg:col-span-4 flex flex-col lg:items-end gap-4">
            <Magnet padding={30} magnetStrength={4} maxOffset={10}>
              <ClickSpark sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']} sparkSize={9} sparkRadius={22} sparkCount={8} duration={360}>
                <a
                  href="#contact"
                  className="bp-btn inline-flex h-12 items-center justify-center bg-bp-coral px-8 text-[14px] font-semibold text-bp-white whitespace-nowrap hover:bg-bp-white hover:text-bp-black"
                >
                  Get your custom proposal
                </a>
              </ClickSpark>
            </Magnet>
            <p className="lg:text-right text-[13px] text-bp-light max-w-[30ch]">
              Let&apos;s understand your business and find the right way forward.
            </p>
            <p className="lg:text-right text-[12px] text-bp-muted">
              {BRAND_NAME} — {BRAND_TAGLINE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
