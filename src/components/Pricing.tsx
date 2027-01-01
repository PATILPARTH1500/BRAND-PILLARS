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
        y: 18,
        opacity: 0,
        duration: 0.62,
        stagger: 0.05,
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
      className="bg-bp-white py-20 md:py-28 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 space-y-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="pricing-reveal font-display-tight text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase text-bp-black">
            The right strategy. The right investment.
          </h2>
          <p className="pricing-reveal max-w-[40ch] text-[15px] text-bp-medium">
            Tailored proposals built around your goals and scope — never generic packages.
          </p>
        </div>

        {/* 5 Factors in crisp compact containers */}
        <div>
          <h3 className="font-display text-[19px] font-bold text-bp-black mb-5">
            What determines your investment?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {INVESTMENT_FACTORS.map((factor) => (
              <div
                key={factor.number}
                className="pricing-reveal bp-card-muted p-5 flex flex-col justify-between gap-4"
              >
                <span className="font-numeric text-[12px] font-medium text-bp-coral">
                  {factor.number}
                </span>
                <div>
                  <h4 className="font-display text-[16px] font-bold leading-[1.25] text-bp-black">
                    {factor.title}
                  </h4>
                  <p className="mt-1.5 text-[13px] leading-[1.5] text-bp-dark">
                    {factor.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Engagement Models in clean balanced containers */}
        <div>
          <div className="flex items-baseline justify-between gap-4 mb-5">
            <h3 className="font-display text-[19px] font-bold text-bp-black">
              Our engagement models
            </h3>
            <span className="text-[13px] text-bp-medium">Custom proposals only</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {ENGAGEMENT_MODELS.map((model) => (
              <article
                key={model.number}
                className="pricing-reveal bp-card p-7 flex flex-col justify-between gap-6 transition-colors duration-200 hover:border-bp-blue"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-numeric text-[13px] font-medium text-bp-blue">
                      {model.number}
                    </span>
                    <span className="rounded-lg bg-bp-offwhite px-2.5 py-1 text-[12px] text-bp-dark">
                      {model.bestFor}
                    </span>
                  </div>
                  <h4 className="mt-4 font-display text-[22px] font-bold tracking-[-0.02em] leading-[1.2] text-bp-black">
                    {model.title}
                  </h4>
                  <p className="mt-2 text-[15px] leading-[1.58] text-bp-dark">
                    {model.description}
                  </p>
                </div>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-bp-coral hover:text-bp-black transition-colors w-fit"
                >
                  Discuss scope
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>

        {/* Compact closing dark proposal container */}
        <div className="pricing-reveal on-dark relative overflow-hidden rounded-2xl bg-bp-black text-bp-white p-8 md:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <Noise opacity={0.03} fps={0} size={220} blendMode="overlay" />

          <div className="relative z-10 space-y-2.5 max-w-[54ch]">
            <h3 className="font-display-tight text-[clamp(1.75rem,3.4vw,2.75rem)] font-bold uppercase text-bp-white">
              Let&apos;s discuss your requirements.
            </h3>
            <p className="text-[15px] text-bp-light">
              No generic packages. No unnecessary add-ons. Just the right solutions for your brand.
            </p>
          </div>

          <div className="relative z-10 flex flex-col lg:items-end gap-3 shrink-0">
            <Magnet padding={28} magnetStrength={4} maxOffset={10}>
              <ClickSpark
                sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']}
                sparkSize={9}
                sparkRadius={22}
                sparkCount={8}
                duration={360}
              >
                <a
                  href="#contact"
                  className="bp-btn inline-flex h-12 items-center justify-center rounded-lg bg-bp-coral px-8 text-[14px] font-semibold text-bp-white whitespace-nowrap hover:bg-bp-white hover:text-bp-black"
                >
                  Get your custom proposal
                </a>
              </ClickSpark>
            </Magnet>
            <p className="text-[12px] text-bp-muted">
              {BRAND_NAME} — {BRAND_TAGLINE}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
