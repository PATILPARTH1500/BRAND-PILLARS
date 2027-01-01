import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import SplitText from './reactbits/SplitText';
import Magnet from './reactbits/Magnet';
import ClickSpark from './reactbits/ClickSpark';
import { BRAND_ESTABLISHED, BRAND_FOUNDER } from '../data/content';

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
            clipPath: 'inset(14% 0% 0% 0%)',
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'clipPath',
          },
          0.08,
        );
      }

      if (imageRef.current) {
        tl.from(imageRef.current, { scale: 1.08, duration: 1.15, ease: 'power3.out' }, 0.08);
        gsap.to(imageRef.current, {
          yPercent: 7,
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
          duration: 0.5,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform',
        },
        0.2,
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[min(100dvh,880px)] bg-bp-white pt-24 pb-10 md:pt-28 md:pb-12 flex flex-col justify-between overflow-x-clip"
    >
      <div className="mx-auto w-full max-w-[1440px] flex-1 px-6 md:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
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
            className="font-display-tight text-[clamp(2.25rem,4.55vw,4.45rem)] font-bold uppercase text-bp-black block"
          />

          <p className="hero-action mt-6 max-w-[46ch] text-[17px] md:text-[19px] leading-[1.58] text-bp-dark">
            Digital marketing, websites, apps and branding for growing Indian businesses.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <div className="hero-action">
              <Magnet padding={36} magnetStrength={4} maxOffset={12}>
                <ClickSpark
                  sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']}
                  sparkSize={9}
                  sparkRadius={22}
                  sparkCount={8}
                  duration={360}
                >
                  <a
                    href="#contact"
                    className="bp-btn inline-flex h-12 items-center justify-center rounded-lg bg-bp-coral px-7 text-[14px] font-semibold text-bp-white whitespace-nowrap hover:bg-bp-black"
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
                Explore services
                <ArrowDownRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Framed full-color studio photography container */}
        <div className="lg:col-span-5">
          <div
            ref={imageWrapRef}
            className="overflow-hidden rounded-2xl border border-bp-light bg-bp-offwhite"
          >
            <div className="relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[4/5] max-h-[580px] w-full overflow-hidden">
              <img
                ref={imageRef}
                width={864}
                height={1152}
                fetchPriority="high"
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
      </div>

      <div className="mx-auto mt-8 w-full max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-bp-light pt-4 text-[13px] text-bp-medium">
          <span>
            Est. <span className="font-numeric">{BRAND_ESTABLISHED}</span> — Founded by {BRAND_FOUNDER}
          </span>
        </div>
      </div>
    </section>
  );
}
