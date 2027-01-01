import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { INDUSTRIES } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

export function Industries() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.industry-row', {
        y: 16,
        opacity: 0,
        duration: 0.55,
        stagger: 0.035,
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
      id="industries"
      ref={sectionRef}
      className="bg-bp-white py-24 md:py-32 lg:py-36 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column — sticky editorial heading */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <h2 className="font-display-tight text-[clamp(2.25rem,4.5vw,3.95rem)] font-bold uppercase text-bp-black">
              Growing across industries. Building across boundaries.
            </h2>
            <p className="max-w-[44ch] text-[16px] md:text-[17px] leading-[1.66] text-bp-dark">
              Over the years, we have expanded our work across multiple sectors, helping businesses
              strengthen their digital presence with strategies built around their own goals and
              audience.
            </p>
          </div>

          {/* Right column — Open typographic directory (NO boxed card grid) */}
          <div className="lg:col-span-7 border-t border-bp-black">
            {INDUSTRIES.map((industry, index) => {
              const numColor =
                index % 3 === 0
                  ? 'text-bp-coral'
                  : index % 3 === 1
                    ? 'text-bp-blue'
                    : 'text-bp-teal';
              return (
                <div
                  key={industry.number}
                  className="industry-row group flex items-baseline gap-6 md:gap-10 border-b border-bp-light py-5 md:py-6 transition-colors duration-200 hover:border-bp-coral"
                >
                  <span className={`font-numeric text-[13px] font-medium shrink-0 ${numColor}`}>
                    {industry.number}
                  </span>
                  <h3 className="font-display text-[clamp(1.2rem,2.1vw,1.75rem)] font-semibold tracking-[-0.02em] leading-[1.25] text-bp-black transition-transform duration-300 ease-out group-hover:translate-x-2">
                    {industry.name}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
