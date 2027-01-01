import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import SplitText from './reactbits/SplitText';
import Magnet from './reactbits/Magnet';
import ClickSpark from './reactbits/ClickSpark';
import { BRAND_ESTABLISHED } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageWrapRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      if (imageWrapRef.current) {
        tl.from(
          imageWrapRef.current,
          {
          clipPath: 'inset(18% 0% 0% 0%)',
          duration: 0.72,
          ease: 'power3.out',
          clearProps: 'clipPath',
          },
          0.1,
        );
      }

      if (imageRef.current) {
        tl.from(
          imageRef.current,
          {
            scale: 1.1,
            duration: 1.3,
            ease: 'power3.out',
          },
          0.1,
        );

        gsap.to(imageRef.current, {
          yPercent: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      tl.from(
        '.hero-action',
        {
          y: 14,
          opacity: 0,
          duration: 0.52,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.22,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[min(100dvh,920px)] bg-bp-white pt-24 pb-10 md:pt-28 md:pb-12 flex flex-col justify-between overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left column — Pure unified editorial typography (React Bits SplitText + BlurText) */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <SplitText
            text="Building brands. Creating possibilities. Driving growth."
            tag="h1"
            splitType="words"
            effect="rise"
            trigger="load"
            mask
            delay={20}
            duration={0.5}
            textAlign="left"
            className="font-display-tight text-[clamp(2.25rem,4.55vw,4.45rem)] leading-[0.98] font-bold uppercase text-bp-black block"
          />

          <p className="hero-action mt-7 max-w-[50ch] text-[17px] md:text-[19px] leading-[1.6] text-bp-dark">
            Digital marketing, website and app development, branding, creative production and
            creator-led growth solutions for Indian businesses.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <div className="hero-action">
              <Magnet padding={36} magnetStrength={4} maxOffset={12}>
                <ClickSpark sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']} sparkSize={9} sparkRadius={22} sparkCount={8} duration={360}>
                  <a
                    href="#contact"
                    className="bp-btn inline-flex h-12 items-center justify-center bg-bp-coral px-7 text-[14px] font-semibold text-bp-white whitespace-nowrap hover:bg-bp-black"
                  >
                    Get your custom proposal
                  </a>
                </ClickSpark>
              </Magnet>
            </div>

            <div className="hero-action">
              <a
                href="#services"
                className="bp-link-static-underline py-1 text-[14px] font-semibold text-bp-black whitespace-nowrap hover:text-bp-coral transition-colors"
              >
                Explore our services
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right column — Full-color sunlit agency studio photograph with vibrant accent strip */}
        <div className="lg:col-span-5">
          <div
            ref={imageWrapRef}
            className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] max-h-[600px] w-full overflow-hidden bg-bp-offwhite"
          >
            <img
              ref={imageRef}
              width={864}
              height={1152}
              src="/images/hero-agency.webp"
              alt="Sunlit contemporary digital marketing and creative agency team collaborating around a wooden desk"
              className="bp-photo h-full w-full object-cover object-center will-change-transform"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="grid grid-cols-3 h-1.5 w-full" aria-hidden="true">
            <span className="bg-bp-coral" />
            <span className="bg-bp-blue" />
            <span className="bg-bp-amber-soft" />
          </div>
        </div>
      </div>

      {/* Quiet factual baseline */}
      <div className="mx-auto mt-10 w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-bp-light pt-4 text-[13px] text-bp-medium">
          <span>
            Brand Pillars Studios — Founded by Hassan, <span className="font-numeric">{BRAND_ESTABLISHED}</span>
          </span>
          <span className="hidden sm:inline">Digital marketing, website development and branding</span>
        </div>
      </div>
    </section>
  );
}
