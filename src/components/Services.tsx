import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/content';

gsap.registerPlugin(ScrollTrigger);

interface ServicesProps {
  onSelectService?: (serviceTitle: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  // Default open to 04 — Website & App Development (the agency's 2019 origin)
  const [activeIndex, setActiveIndex] = useState<number>(3);
  const sectionRef = useRef<HTMLElement>(null);

  const activeCategory = SERVICE_CATEGORIES[activeIndex] ?? SERVICE_CATEGORIES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.62,
        stagger: 0.05,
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

  const handleEnquire = (serviceTitle: string) => {
    onSelectService?.(serviceTitle);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-bp-offwhite py-24 md:py-32 lg:py-36 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="max-w-[780px] mb-14 md:mb-20">
          <h2 className="font-display-tight text-[clamp(2.25rem,4.6vw,4.15rem)] font-bold uppercase text-bp-black">
            Everything your brand needs to grow.
          </h2>
          <p className="mt-6 max-w-[60ch] text-[16px] md:text-[18px] leading-[1.65] text-bp-dark">
            At Brand Pillars Studios, we offer end-to-end digital solutions designed to help
            businesses build a strong identity, reach the right audience and achieve sustainable
            growth.
          </p>
        </div>

        {/* Desktop: Two-column editorial selector & sticky plate */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start border-t border-bp-black pt-2">
          <div className="lg:col-span-5" role="tablist" aria-label="Service categories">
            {SERVICE_CATEGORIES.map((category, index) => {
              const isActive = activeIndex === index;
              return (
                <button
                  key={category.number}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`desktop-service-panel-${category.number}`}
                  onClick={() => setActiveIndex(index)}
                  className={`service-stagger group relative flex w-full items-start justify-between gap-4 border-b py-6 pr-5 pl-4 text-left transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-bp-white border-bp-blue text-bp-black'
                      : 'border-bp-light text-bp-dark hover:bg-bp-white/60 hover:text-bp-black'
                  }`}
                >
                  <span
                    className={`absolute left-0 top-0 bottom-0 w-[3px] transition-colors duration-200 ${
                      isActive ? 'bg-bp-blue' : 'bg-transparent group-hover:bg-bp-blue/35'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-baseline gap-5 min-w-0">
                    <span
                      className={`font-numeric text-[13px] font-medium shrink-0 transition-colors ${
                        isActive
                          ? 'text-bp-blue'
                          : 'text-bp-medium group-hover:text-bp-blue'
                      }`}
                    >
                      {category.number}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-[20px] xl:text-[22px] font-bold tracking-[-0.025em] leading-[1.2] transition-transform duration-300 group-hover:translate-x-1">
                        {category.title}
                      </span>
                      {category.isOrigin && (
                        <span className="mt-1 inline-block text-[12px] text-bp-blue font-medium">
                          {category.originNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-all duration-300 ${
                      isActive
                        ? 'text-bp-blue translate-x-0 opacity-100'
                        : 'text-bp-medium -translate-x-1 opacity-0 group-hover:opacity-100 group-hover:translate-x-0'
                    }`}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 sticky top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.number}
                id={`desktop-service-panel-${activeCategory.number}`}
                role="tabpanel"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="bg-bp-white border border-bp-light"
              >
                <div className="relative aspect-[16/8] w-full overflow-hidden bg-bp-charcoal">
                  <img
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="bp-photo h-full w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-6 flex items-center gap-3">
                    <span className="bg-bp-black/90 px-3 py-1 font-numeric text-[12px] text-bp-white">
                      {activeCategory.number} / 07
                    </span>
                    {activeCategory.isOrigin && (
                      <span className="bg-bp-blue px-3 py-1 text-[12px] font-medium text-bp-white">
                        Core origin, 2019
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-8 xl:p-10 space-y-7">
                  <div>
                    <h3 className="font-display text-[28px] xl:text-[32px] font-bold tracking-[-0.03em] leading-[1.08] text-bp-black">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-4 text-[16px] leading-[1.66] text-bp-dark max-w-[60ch]">
                      {activeCategory.description}
                    </p>
                  </div>

                  <div className="border-t border-bp-light pt-6">
                    <p className="text-[13px] font-medium text-bp-medium mb-4">
                      Included services
                    </p>
                    <ul className="grid grid-cols-2 gap-x-8 gap-y-3">
                      {activeCategory.services.map((service) => (
                        <li
                          key={service}
                          className="flex items-start gap-3 text-[15px] leading-[1.45] text-bp-charcoal"
                        >
                          <span
                            className="mt-2 inline-block h-[5px] w-[5px] bg-bp-coral shrink-0"
                            aria-hidden="true"
                          />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-bp-light pt-6 flex items-center justify-between gap-6">
                    <button
                      type="button"
                      onClick={() => handleEnquire(activeCategory.title)}
                      className="bp-btn inline-flex h-11 items-center gap-2.5 bg-bp-coral px-6 text-[13px] font-semibold text-bp-white hover:bg-bp-black cursor-pointer"
                    >
                      Enquire for this service
                      <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                    </button>
                    <span className="font-numeric text-[12px] text-bp-medium">
                      {activeCategory.services.length} services
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile & Tablet stacked accordion */}
        <div className="lg:hidden border-t border-bp-black">
          {SERVICE_CATEGORIES.map((category, index) => {
            const isOpen = activeIndex === index;
            const panelId = `mobile-service-panel-${category.number}`;
            const triggerId = `mobile-service-trigger-${category.number}`;

            return (
              <div
                key={category.number}
                className={`border-b border-bp-light transition-colors duration-200 ${
                  isOpen ? 'bg-bp-white' : ''
                }`}
              >
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev === index ? -1 : index))}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 py-6 px-2 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-numeric text-[12px] font-medium shrink-0 ${
                        isOpen ? 'text-bp-blue' : 'text-bp-medium'
                      }`}
                    >
                      {category.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[19px] sm:text-[21px] font-bold tracking-[-0.02em] leading-[1.2] text-bp-black">
                        {category.title}
                      </h3>
                      {category.isOrigin && (
                        <span className="mt-1 inline-block text-[12px] text-bp-blue">
                          {category.originNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center border transition-colors ${
                      isOpen
                        ? 'border-bp-blue bg-bp-blue text-bp-white'
                        : 'border-bp-light text-bp-black'
                    }`}
                    aria-hidden="true"
                  >
                    {isOpen ? (
                      <Minus className="w-4 h-4" strokeWidth={1.75} />
                    ) : (
                      <Plus className="w-4 h-4" strokeWidth={1.75} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-8 space-y-6">
                        <div className="aspect-[16/9] w-full overflow-hidden bg-bp-charcoal">
                          <img
                            src={category.image}
                            alt={category.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="bp-photo h-full w-full object-cover"
                          />
                        </div>

                        <p className="text-[15px] leading-[1.65] text-bp-dark">
                          {category.description}
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-6 border-t border-bp-light pt-4">
                          {category.services.map((service) => (
                            <li
                              key={service}
                              className="flex items-start gap-2.5 text-[14px] text-bp-charcoal"
                            >
                              <span
                                className="mt-2 h-[5px] w-[5px] bg-bp-coral shrink-0"
                                aria-hidden="true"
                              />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => handleEnquire(category.title)}
                          className="bp-btn inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 bg-bp-coral px-6 text-[13px] font-semibold text-bp-white hover:bg-bp-black"
                        >
                          Enquire for this service
                          <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
