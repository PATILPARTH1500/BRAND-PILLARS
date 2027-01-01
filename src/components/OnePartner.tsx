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
        y: 20,
        opacity: 0,
        duration: 0.65,
        stagger: 0.045,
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
      id="solutions"
      ref={sectionRef}
      className="on-dark relative overflow-hidden bg-bp-black text-bp-white py-20 md:py-28 border-t border-bp-dark"
    >
      <Noise opacity={0.03} fps={0} size={220} blendMode="overlay" />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <h2 className="partner-reveal font-display-tight text-[clamp(2rem,4.2vw,3.6rem)] font-bold uppercase text-bp-white">
            One partner. Multiple digital solutions.
          </h2>
          <p className="partner-reveal max-w-[40ch] text-[15px] leading-[1.6] text-bp-light">
            Creativity, technology, strategy and marketing aligned to move your brand forward.
          </p>
        </div>

        {/* Single clean container divided internally by spacing (no heavy nested border soup) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {SERVICE_CATEGORIES.map((item) => {
              const isActive = item.number === focusedNumber;
              return (
                <button
                  key={item.number}
                  type="button"
                  onMouseEnter={() => setFocusedNumber(item.number)}
                  onFocus={() => setFocusedNumber(item.number)}
                  onClick={() => setFocusedNumber(item.number)}
                  className={`partner-reveal flex flex-col justify-between rounded-xl border p-5 md:p-6 text-left transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-bp-charcoal border-bp-amber-soft text-bp-white'
                      : 'bg-bp-charcoal/45 border-bp-dark text-bp-light hover:bg-bp-charcoal hover:text-bp-white'
                  } ${item.number === '07' ? 'sm:col-span-2' : ''}`}
                >
                  <span
                    className={`font-numeric text-[12px] ${
                      isActive ? 'text-bp-amber-soft' : 'text-bp-muted'
                    }`}
                  >
                    {item.number}
                  </span>
                  <p className="mt-4 font-display text-[18px] md:text-[19px] font-bold tracking-[-0.02em] leading-[1.25]">
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 rounded-2xl border border-bp-dark bg-bp-charcoal p-7 md:p-8 flex flex-col justify-between gap-10">
            <div className="space-y-3" aria-live="polite">
              <span className="font-numeric text-[12px] text-bp-amber-soft">
                {activeItem.number} / 07
              </span>
              <h3 className="font-display text-[24px] font-bold tracking-[-0.02em] leading-[1.16] text-bp-white">
                {activeItem.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-bp-light">
                {activeItem.systemRole}
              </p>
            </div>

            <div className="pt-6 border-t border-bp-dark space-y-4">
              <p className="font-display text-[20px] font-bold leading-[1.25] text-bp-white">
                Let&apos;s build your brand&apos;s next chapter.
              </p>
              <Magnet padding={28} magnetStrength={4} maxOffset={10}>
                <ClickSpark
                  sparkColor={['#FF7A59', '#7AA4FF', '#FBBF24']}
                  sparkSize={8}
                  sparkRadius={20}
                  sparkCount={7}
                  duration={340}
                >
                  <a
                    href="#contact"
                    className="bp-btn inline-flex h-11 items-center justify-center rounded-lg bg-bp-coral px-6 text-[13px] font-semibold text-bp-white hover:bg-bp-white hover:text-bp-black"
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
      </div>
    </section>
  );
}
