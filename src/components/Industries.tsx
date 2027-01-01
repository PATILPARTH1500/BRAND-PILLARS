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
      gsap.from('.industry-tile', {
        y: 16,
        opacity: 0,
        duration: 0.52,
        stagger: 0.03,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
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
      className="bg-bp-offwhite py-20 md:py-28 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <h2 className="font-display-tight text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase text-bp-black">
            Industries we serve.
          </h2>
          <p className="text-[15px] text-bp-medium">
            Strategies tailored to each sector and audience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                className="industry-tile rounded-xl bg-bp-white border border-bp-light p-5 md:p-6 flex items-baseline gap-4 transition-colors duration-200 hover:border-bp-dark"
              >
                <span className={`font-numeric text-[13px] font-medium shrink-0 ${numColor}`}>
                  {industry.number}
                </span>
                <h3 className="font-display text-[18px] font-semibold tracking-[-0.015em] leading-[1.3] text-bp-black">
                  {industry.name}
                </h3>
              </div>
            );
          })}

          <div className="industry-tile on-dark rounded-xl bg-bp-black text-bp-white p-5 md:p-6 flex items-center">
            <p className="font-display text-[17px] font-semibold leading-[1.35] text-bp-white">
              Tailored digital growth for every stage of business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
