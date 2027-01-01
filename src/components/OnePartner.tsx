import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Magnet from './reactbits/Magnet';
import ClickSpark from './reactbits/ClickSpark';
import Noise from './reactbits/Noise';
import { BRAND_NAME, BRAND_TAGLINE, SERVICE_CATEGORIES } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function OnePartner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [focusedNumber, setFocusedNumber] = useState<string>('04');

  const activeItem =
    SERVICE_CATEGORIES.find((item) => item.number === focusedNumber) ?? SERVICE_CATEGORIES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.partner-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.72,
        stagger: 0.055,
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
      id="solutions"
      ref={sectionRef}
      className="on-dark relative overflow-hidden bg-bp-black text-bp-white py-24 md:py-32 lg:py-36 border-t border-bp-dark"
    >
      <Noise opacity={0.035} fps={0} size={220} blendMode="overlay" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end pb-14 md:pb-16 border-b border-bp-dark">
          <div className="lg:col-span-8">
            <h2 className="partner-reveal font-display-tight text-[clamp(2.3rem,5vw,4.6rem)] font-bold uppercase text-bp-white">
              One partner. Multiple digital solutions.
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <p className="partner-reveal text-[16px] leading-[1.64] text-bp-light">
              Your brand needs more than individual services. It needs the right combination of
              creativity, technology, strategy and marketing.
            </p>
            <p className="partner-reveal text-[15px] leading-[1.62] text-bp-muted">
              At {BRAND_NAME}, we bring these elements together to create digital experiences and
              growth opportunities that move your business forward.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-bp-dark">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 border-b lg:border-b-0 lg:border-r border-bp-dark">
            {SERVICE_CATEGORIES.map((item) => {
              const isActive = item.number === focusedNumber;
              return (
                <button
                  key={item.number}
                  type="button"
                  onMouseEnter={() => setFocusedNumber(item.number)}
                  onFocus={() => setFocusedNumber(item.number)}
                  onClick={() => setFocusedNumber(item.number)}
                  className={`partner-reveal relative flex flex-col justify-between p-6 md:p-8 border-b border-r border-bp-dark text-left transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-bp-charcoal text-bp-white'
                      : 'bg-bp-black text-bp-light/75 hover:bg-bp-charcoal/60 hover:text-bp-white'
                  } ${item.number === '07' ? 'sm:col-span-2' : ''}`}
                >
                  <span
                    className={`absolute top-0 left-0 h-[2px] w-full bg-bp-amber-soft origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    aria-hidden="true"
                  />
                  <span
                    className={`font-numeric text-[12px] ${
                      isActive ? 'text-bp-amber-soft' : 'text-bp-muted'
                    }`}
                  >
                    {item.number}
                  </span>
                  <p className="mt-6 font-display text-[19px] md:text-[21px] font-bold tracking-[-0.02em] leading-[1.2]">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 flex flex-col justify-between p-7 md:p-10 bg-bp-charcoal/45">
            <div className="space-y-4">
              <span className="font-numeric text-[12px] text-bp-amber-soft">
                {activeItem.number} / 07
              </span>
              <h3 className="font-display text-[24px] md:text-[26px] font-bold tracking-[-0.025em] leading-[1.14] text-bp-white">
                {activeItem.title}
              </h3>
              <p className="text-[15px] leading-[1.66] text-bp-light">
                {activeItem.systemRole}
              </p>
            </div>

            <div className="mt-12 pt-8 border-t border-bp-dark space-y-5">
              <p className="font-display text-[22px] font-bold tracking-[-0.02em] leading-[1.2] text-bp-white">
                Let&apos;s build your brand&apos;s next chapter.
              </p>
              <p className="text-[14px] leading-[1.6] text-bp-light">
                Have a business idea, a growing brand or a vision waiting to become reality?
                Let&apos;s work together to make it happen.
              </p>
              <Magnet padding={30} magnetStrength={4} maxOffset={10}>
                <ClickSpark sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']} sparkSize={8} sparkRadius={20} sparkCount={7} duration={340}>
                  <a
                    href="#contact"
                    className="bp-btn inline-flex h-11 items-center justify-center bg-bp-coral px-6 text-[13px] font-semibold text-bp-white hover:bg-bp-white hover:text-bp-black"
                  >
                    Get your custom proposal
                  </a>
                </ClickSpark>
              </Magnet>
              <p className="pt-2 text-[12px] text-bp-muted">
                {BRAND_NAME} — {BRAND_TAGLINE}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
