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
  // Default open to 04 — Website & App Development (2019 origin)
  const [activeIndex, setActiveIndex] = useState<number>(3);
  const sectionRef = useRef<HTMLElement>(null);

  const activeCategory = SERVICE_CATEGORIES[activeIndex] ?? SERVICE_CATEGORIES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.service-stagger', {
        y: 18,
        opacity: 0,
        duration: 0.56,
        stagger: 0.04,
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

  const handleEnquire = (serviceTitle: string) => {
    onSelectService?.(serviceTitle);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-bp-white py-20 md:py-28 border-t border-bp-light"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <h2 className="font-display-tight text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase text-bp-black">
            Everything your brand needs to grow.
          </h2>
          <p className="text-[15px] text-bp-medium">
            End-to-end digital solutions under one roof.
          </p>
        </div>

        {/* Desktop: Two side-by-side clean containers (no nested cards) */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6 items-start">
          <div
            className="lg:col-span-5 rounded-2xl border border-bp-light bg-bp-offwhite overflow-hidden divide-y divide-bp-light"
            role="tablist"
            aria-label="Service categories"
          >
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
                  className={`service-stagger group flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'bg-bp-white text-bp-black'
                      : 'text-bp-dark hover:bg-bp-white/70 hover:text-bp-black'
                  }`}
                >
                  <div className="flex items-baseline gap-4 min-w-0">
                    <span
                      className={`font-numeric text-[13px] font-medium shrink-0 ${
                        isActive ? 'text-bp-blue' : 'text-bp-medium group-hover:text-bp-blue'
                      }`}
                    >
                      {category.number}
                    </span>
                    <div className="min-w-0">
                      <span className="block font-display text-[19px] font-bold tracking-[-0.02em] leading-[1.2] truncate">
                        {category.title}
                      </span>
                      {category.isOrigin && (
                        <span className="mt-0.5 inline-block text-[12px] font-medium text-bp-blue">
                          {category.originNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isActive ? 'text-bp-blue translate-x-0' : 'text-bp-medium opacity-0 group-hover:opacity-100'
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
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-2xl border border-bp-light bg-bp-white overflow-hidden"
              >
                <div className="relative aspect-[16/8] w-full overflow-hidden bg-bp-offwhite">
                  <img
                    width={1280}
                    height={720}
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="bp-photo h-full w-full object-cover"
                  />
                  <div className="absolute bottom-4 left-5 flex items-center gap-2.5">
                    <span className="rounded-lg bg-bp-black/90 px-3 py-1 font-numeric text-[12px] text-bp-white">
                      {activeCategory.number} / 07
                    </span>
                    {activeCategory.isOrigin && (
                      <span className="rounded-lg bg-bp-blue px-3 py-1 text-[12px] font-medium text-bp-white">
                        Core origin, 2019
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-8 space-y-6">
                  <div>
                    <h3 className="font-display text-[26px] xl:text-[30px] font-bold tracking-[-0.025em] leading-[1.1] text-bp-black">
                      {activeCategory.title}
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-[1.6] text-bp-dark max-w-[56ch]">
                      {activeCategory.description}
                    </p>
                  </div>

                  <ul className="grid grid-cols-2 gap-x-8 gap-y-2.5 border-t border-bp-light pt-5">
                    {activeCategory.services.map((service) => (
                      <li
                        key={service}
                        className="flex items-start gap-2.5 text-[14px] leading-[1.45] text-bp-charcoal"
                      >
                        <span
                          className="mt-2 inline-block h-[5px] w-[5px] rounded-full bg-bp-coral shrink-0"
                          aria-hidden="true"
                        />
                        <span>{service}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="border-t border-bp-light pt-5 flex items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => handleEnquire(activeCategory.title)}
                      className="bp-btn inline-flex h-11 items-center gap-2 rounded-lg bg-bp-coral px-6 text-[13px] font-semibold text-bp-white hover:bg-bp-black cursor-pointer"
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

        {/* Mobile & Tablet stacked accordion containers */}
        <div className="lg:hidden space-y-3">
          {SERVICE_CATEGORIES.map((category, index) => {
            const isOpen = activeIndex === index;
            const panelId = `mobile-service-panel-${category.number}`;
            const triggerId = `mobile-service-trigger-${category.number}`;

            return (
              <div
                key={category.number}
                className="rounded-xl border border-bp-light bg-bp-white overflow-hidden"
              >
                <button
                  id={triggerId}
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev === index ? -1 : index))}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-numeric text-[12px] font-medium shrink-0 ${
                        isOpen ? 'text-bp-blue' : 'text-bp-medium'
                      }`}
                    >
                      {category.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-[18px] font-bold tracking-[-0.02em] leading-[1.2] text-bp-black">
                        {category.title}
                      </h3>
                      {category.isOrigin && (
                        <span className="mt-0.5 inline-block text-[12px] text-bp-blue">
                          {category.originNote}
                        </span>
                      )}
                    </div>
                  </div>

                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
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
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-6 space-y-5">
                        <div className="aspect-[16/9] w-full overflow-hidden rounded-lg bg-bp-offwhite">
                          <img
                            width={1280}
                            height={720}
                            src={category.image}
                            alt={category.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className="bp-photo h-full w-full object-cover"
                          />
                        </div>

                        <p className="text-[14px] leading-[1.6] text-bp-dark">
                          {category.description}
                        </p>

                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-5 border-t border-bp-light pt-4">
                          {category.services.map((service) => (
                            <li
                              key={service}
                              className="flex items-start gap-2.5 text-[14px] text-bp-charcoal"
                            >
                              <span
                                className="mt-2 h-[5px] w-[5px] rounded-full bg-bp-coral shrink-0"
                                aria-hidden="true"
                              />
                              <span>{service}</span>
                            </li>
                          ))}
                        </ul>

                        <button
                          type="button"
                          onClick={() => handleEnquire(category.title)}
                          className="bp-btn inline-flex h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-bp-coral px-6 text-[13px] font-semibold text-bp-white hover:bg-bp-black"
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
