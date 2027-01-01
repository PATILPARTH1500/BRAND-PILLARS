import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Info, X } from 'lucide-react';
import {
  CASE_STUDY_OVERVIEW,
  DELHI_FOOTWEAR,
  HOSPITAL_CASE,
  LOCAL_GARMENT,
} from '../data/caseStudies';
import { AnimatedCounter } from './AnimatedCounter';
import Magnet from './reactbits/Magnet';

gsap.registerPlugin(ScrollTrigger);

interface CaseStudiesProps {
  onEnquire?: (serviceTitle: string) => void;
}

type CaseId = 'footwear' | 'hospital' | 'garment';
type HospitalView = 'gastro' | 'ortho' | 'compare';

export function CaseStudies({ onEnquire }: CaseStudiesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [activeCase, setActiveCase] = useState<CaseId>('footwear');
  const [hospitalView, setHospitalView] = useState<HospitalView>('gastro');
  const [activeDrawer, setActiveDrawer] = useState<CaseId | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cs-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.68,
        stagger: 0.06,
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

  useEffect(() => {
    if (!activeDrawer) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDrawer(null);
    };
    window.addEventListener('keydown', onKey);
    setTimeout(() => closeBtnRef.current?.focus(), 60);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeDrawer]);

  const handleContactJump = (service: string) => {
    setActiveDrawer(null);
    onEnquire?.(service);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeHospitalDept =
    HOSPITAL_CASE.departments.find((d) => d.id === hospitalView) ?? HOSPITAL_CASE.departments[0];

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="bg-bp-offwhite border-t border-bp-light py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="cs-reveal font-display-tight text-[clamp(2rem,4vw,3.4rem)] font-bold uppercase text-bp-black">
            Measured growth. Built for brands.
          </h2>
          <p className="cs-reveal text-[15px] text-bp-medium">
            Real campaigns. Measurable business outcomes.
          </p>
        </div>

        {/* Interactive 3-Tab Overview Containers */}
        <div
          role="tablist"
          aria-label="Case studies"
          className="cs-reveal grid grid-cols-1 md:grid-cols-3 gap-4"
        >
          {CASE_STUDY_OVERVIEW.map((row) => {
            const isSelected = activeCase === row.id;
            const activeStyles =
              row.id === 'footwear'
                ? 'border-bp-coral bg-bp-white'
                : row.id === 'hospital'
                  ? 'border-bp-blue bg-bp-white'
                  : 'border-bp-teal bg-bp-white';
            const badgeColor =
              row.id === 'footwear'
                ? 'text-bp-coral'
                : row.id === 'hospital'
                  ? 'text-bp-blue'
                  : 'text-bp-teal';

            return (
              <button
                key={row.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCase(row.id)}
                className={`bp-btn rounded-xl border p-5 text-left flex flex-col justify-between gap-4 cursor-pointer ${
                  isSelected
                    ? activeStyles
                    : 'border-bp-light bg-bp-white/60 hover:bg-bp-white hover:border-bp-dark'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className={`font-numeric text-[12px] font-medium ${badgeColor}`}>
                    {row.number}
                  </span>
                  <span className="font-numeric text-[12px] font-semibold text-bp-black">
                    {row.headlineMetric}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-[19px] font-bold tracking-[-0.02em] text-bp-black">
                    {row.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-bp-medium">
                    {row.platform} — {row.focus}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Single Active Case Study Container */}
        <AnimatePresence mode="wait">
          {activeCase === 'footwear' && (
            <motion.article
              key="footwear"
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bp-card p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-5">
                <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-bp-offwhite">
                  <img
                    width={1248}
                    height={832}
                    src={DELHI_FOOTWEAR.image}
                    alt={DELHI_FOOTWEAR.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="bp-photo h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {DELHI_FOOTWEAR.funnel.map((s) => (
                    <span
                      key={s.step}
                      className="rounded-lg bg-bp-offwhite px-3 py-1.5 text-[12px] text-bp-dark"
                    >
                      <span className="font-numeric font-medium text-bp-coral mr-1.5">{s.step}</span>
                      {s.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-[13px] font-medium text-bp-coral">
                    {DELHI_FOOTWEAR.industry} — {DELHI_FOOTWEAR.platform}
                  </p>
                  <h3 className="mt-1 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-[-0.03em] text-bp-black">
                    {DELHI_FOOTWEAR.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-bp-dark max-w-[54ch]">
                    {DELHI_FOOTWEAR.objective}
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {DELHI_FOOTWEAR.metrics.map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-xl p-4 ${
                        m.accent
                          ? 'bg-bp-black text-bp-white col-span-2'
                          : 'bg-bp-offwhite text-bp-black'
                      }`}
                    >
                      <p
                        className={`text-[12px] ${
                          m.accent ? 'text-bp-coral-soft' : 'text-bp-medium'
                        }`}
                      >
                        {m.label}
                      </p>
                      <p className="mt-1.5 text-[24px] md:text-[28px] font-bold leading-none">
                        {m.value !== undefined ? (
                          <AnimatedCounter
                            value={m.value}
                            prefix={m.prefix}
                            suffix={m.suffix}
                            decimals={m.decimals}
                            indianFormat={m.indianFormat}
                          />
                        ) : (
                          <span className="font-numeric">{m.displayText}</span>
                        )}
                      </p>
                      {m.sublabel && (
                        <p
                          className={`mt-1.5 font-numeric text-[11px] ${
                            m.accent ? 'text-bp-coral-soft' : 'text-bp-medium'
                          }`}
                        >
                          {m.sublabel}
                        </p>
                      )}
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-bp-light flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-bp-medium max-w-[44ch]">
                    {DELHI_FOOTWEAR.dataNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveDrawer('footwear')}
                    className="bp-btn inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-bp-coral px-5 text-[13px] font-semibold text-bp-white hover:bg-bp-black cursor-pointer whitespace-nowrap"
                  >
                    Full breakdown
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          )}

          {activeCase === 'hospital' && (
            <motion.article
              key="hospital"
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bp-card p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-5">
                <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-bp-offwhite">
                  <img
                    width={1248}
                    height={832}
                    src={HOSPITAL_CASE.image}
                    alt={HOSPITAL_CASE.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="bp-photo h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {HOSPITAL_CASE.funnel.map((s) => (
                    <span
                      key={s.step}
                      className="rounded-lg bg-bp-offwhite px-3 py-1.5 text-[12px] text-bp-dark"
                    >
                      <span className="font-numeric font-medium text-bp-blue mr-1.5">{s.step}</span>
                      {s.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <p className="text-[13px] font-medium text-bp-blue">
                      {HOSPITAL_CASE.industry} — {HOSPITAL_CASE.platform}
                    </p>
                    <h3 className="mt-1 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-[-0.03em] text-bp-black">
                      {HOSPITAL_CASE.title} — {HOSPITAL_CASE.subtitle}
                    </h3>
                  </div>
                </div>

                <div
                  role="tablist"
                  aria-label="Hospital departments"
                  className="inline-flex flex-wrap rounded-lg bg-bp-offwhite p-1 gap-1"
                >
                  {(
                    [
                      { id: 'gastro', label: 'Gastroenterology' },
                      { id: 'ortho', label: 'Orthopaedics' },
                      { id: 'compare', label: 'Compare both' },
                    ] as const
                  ).map((tab) => {
                    const active = hospitalView === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setHospitalView(tab.id)}
                        className={`relative rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                          active ? 'text-bp-white' : 'text-bp-dark hover:text-bp-blue'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hospital-tab-bg"
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            className="absolute inset-0 rounded-md bg-bp-blue"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {hospitalView === 'compare' ? (
                  <div className="overflow-x-auto rounded-xl border border-bp-light">
                    <table className="w-full text-left border-collapse min-w-[480px]">
                      <thead>
                        <tr className="bg-bp-black text-bp-white text-[12px]">
                          <th className="py-3 px-4 font-medium">Department</th>
                          <th className="py-3 px-4 font-medium">Spend</th>
                          <th className="py-3 px-4 font-medium">OPD</th>
                          <th className="py-3 px-4 font-medium">IPD</th>
                          <th className="py-3 px-4 font-medium">Conv.</th>
                          <th className="py-3 px-4 font-medium">Revenue</th>
                          <th className="py-3 px-4 font-medium text-right">ROAS</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-bp-light font-numeric text-[13px]">
                        {HOSPITAL_CASE.departments.map((d) => (
                          <tr key={d.id}>
                            <td className="py-3.5 px-4 font-sans font-semibold text-bp-black">
                              {d.name}
                            </td>
                            <td className="py-3.5 px-4 text-bp-dark">{d.adSpend}</td>
                            <td className="py-3.5 px-4 text-bp-dark">{d.opdPatients}</td>
                            <td className="py-3.5 px-4 text-bp-dark">{d.ipdAdmissions}</td>
                            <td className="py-3.5 px-4 text-bp-dark">{d.conversionRate}%</td>
                            <td className="py-3.5 px-4 text-bp-black font-medium">
                              {d.totalRevenueExact}
                            </td>
                            <td className="py-3.5 px-4 text-right text-bp-blue font-bold">
                              {d.roasDisplay}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="rounded-xl bg-bp-offwhite p-4">
                      <p className="text-[12px] text-bp-medium">Ad spend</p>
                      <p className="mt-1.5 font-numeric text-[24px] font-bold text-bp-black">
                        {activeHospitalDept.adSpend}
                      </p>
                    </div>
                    <div className="rounded-xl bg-bp-offwhite p-4">
                      <p className="text-[12px] text-bp-medium">OPD patients</p>
                      <p className="mt-1.5 text-[24px] font-bold text-bp-black">
                        <AnimatedCounter value={activeHospitalDept.opdPatients} />
                      </p>
                    </div>
                    <div className="rounded-xl bg-bp-offwhite p-4">
                      <p className="text-[12px] text-bp-medium">IPD admissions</p>
                      <p className="mt-1.5 text-[24px] font-bold text-bp-black">
                        <AnimatedCounter value={activeHospitalDept.ipdAdmissions} />
                      </p>
                    </div>
                    <div className="rounded-xl bg-bp-offwhite p-4">
                      <p className="text-[12px] text-bp-medium">OPD to IPD conv.</p>
                      <p className="mt-1.5 text-[24px] font-bold text-bp-black">
                        <AnimatedCounter value={activeHospitalDept.conversionRate} suffix="%" />
                      </p>
                    </div>
                    <div className="rounded-xl bg-bp-offwhite p-4">
                      <p className="text-[12px] text-bp-medium">Reported revenue</p>
                      <p className="mt-1.5 font-numeric text-[24px] font-bold text-bp-black">
                        {activeHospitalDept.totalRevenueShort}
                      </p>
                      <p className="mt-1 font-numeric text-[11px] text-bp-medium">
                        {activeHospitalDept.totalRevenueExact}
                      </p>
                    </div>
                    <div className="rounded-xl bg-bp-black text-bp-white p-4">
                      <p className="text-[12px] text-bp-blue-soft">ROAS</p>
                      <p className="mt-1.5 text-[24px] font-bold text-bp-white">
                        <AnimatedCounter
                          value={activeHospitalDept.roasNumeric}
                          decimals={activeHospitalDept.roasNumeric % 1 === 0 ? 0 : 1}
                          suffix="X"
                        />
                      </p>
                    </div>
                  </div>
                )}

                <div className="pt-4 border-t border-bp-light flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-bp-medium max-w-[46ch] flex items-start gap-2">
                    <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-bp-blue" aria-hidden="true" />
                    <span>{HOSPITAL_CASE.healthcareDisclaimer}</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveDrawer('hospital')}
                    className="bp-btn inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-bp-blue px-5 text-[13px] font-semibold text-bp-white hover:bg-bp-black cursor-pointer whitespace-nowrap"
                  >
                    Full breakdown
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          )}

          {activeCase === 'garment' && (
            <motion.article
              key="garment"
              role="tabpanel"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="bp-card p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start"
            >
              <div className="lg:col-span-5 space-y-5">
                <div className="aspect-[3/2] w-full overflow-hidden rounded-xl bg-bp-offwhite">
                  <img
                    width={1248}
                    height={832}
                    src={LOCAL_GARMENT.image}
                    alt={LOCAL_GARMENT.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="bp-photo h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {LOCAL_GARMENT.funnel.map((s) => (
                    <span
                      key={s.step}
                      className="rounded-lg bg-bp-offwhite px-3 py-1.5 text-[12px] text-bp-dark"
                    >
                      <span className="font-numeric font-medium text-bp-teal mr-1.5">{s.step}</span>
                      {s.title}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div>
                  <p className="text-[13px] font-medium text-bp-teal">
                    {LOCAL_GARMENT.industry} — {LOCAL_GARMENT.platform}
                  </p>
                  <h3 className="mt-1 font-display text-[clamp(1.85rem,3vw,2.6rem)] font-bold tracking-[-0.03em] text-bp-black">
                    {LOCAL_GARMENT.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-[1.6] text-bp-dark max-w-[54ch]">
                    {LOCAL_GARMENT.objective}
                  </p>
                </div>

                {/* Daily Budget Allocation Bar */}
                <div className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4 text-[13px]">
                    <span className="font-medium text-bp-dark">Daily spend allocation</span>
                    <span className="font-numeric font-semibold text-bp-black">
                      {LOCAL_GARMENT.dailySpend}/day
                    </span>
                  </div>
                  <div
                    className="flex h-3 w-full overflow-hidden rounded-full bg-bp-offwhite"
                    role="img"
                    aria-label="Daily spend allocation: 20% Awareness (₹300), 60% WhatsApp Leads (₹900), 20% Retargeting (₹300)"
                  >
                    {LOCAL_GARMENT.allocations.map((alloc) => (
                      <div
                        key={alloc.label}
                        style={{ width: `${alloc.sharePercent}%` }}
                        className={
                          alloc.tone === 'blue'
                            ? 'bg-bp-blue'
                            : alloc.tone === 'teal'
                              ? 'bg-bp-teal'
                              : 'bg-bp-coral'
                        }
                      />
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-[12px] text-bp-dark">
                    {LOCAL_GARMENT.allocations.map((alloc) => (
                      <span key={alloc.label} className="inline-flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 rounded-sm ${
                            alloc.tone === 'blue'
                              ? 'bg-bp-blue'
                              : alloc.tone === 'teal'
                                ? 'bg-bp-teal'
                                : 'bg-bp-coral'
                          }`}
                          aria-hidden="true"
                        />
                        {alloc.label} <span className="font-numeric">{alloc.amount}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {LOCAL_GARMENT.metrics.map((m) => (
                    <div
                      key={m.label}
                      className={`rounded-xl p-4 ${
                        m.accent
                          ? 'bg-bp-black text-bp-white col-span-2'
                          : 'bg-bp-offwhite text-bp-black'
                      }`}
                    >
                      <p
                        className={`text-[12px] ${
                          m.accent ? 'text-bp-teal-soft' : 'text-bp-medium'
                        }`}
                      >
                        {m.label}
                      </p>
                      <p className="mt-1.5 text-[22px] md:text-[26px] font-bold leading-none">
                        {m.value !== undefined ? (
                          <AnimatedCounter
                            value={m.value}
                            prefix={m.prefix}
                            suffix={m.suffix}
                            decimals={m.decimals}
                            indianFormat={m.indianFormat}
                          />
                        ) : (
                          <span className="font-numeric">{m.displayText}</span>
                        )}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-bp-light flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-[12px] text-bp-medium max-w-[46ch]">
                    {LOCAL_GARMENT.durationNote}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveDrawer('garment')}
                    className="bp-btn inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-bp-teal px-5 text-[13px] font-semibold text-bp-white hover:bg-bp-black cursor-pointer whitespace-nowrap"
                  >
                    Full breakdown
                    <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Compact Transparency Footer Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
          <p className="text-[12px] text-bp-medium max-w-[70ch]">
            All figures come directly from the supplied Brand Pillars Studios Case Study Portfolio PDF.
            Reported revenue is not independently audited; approximate values stay marked.
          </p>
          <Magnet padding={24} magnetStrength={4} maxOffset={8}>
            <a
              href="#contact"
              className="bp-btn inline-flex h-10 shrink-0 items-center justify-center rounded-lg bg-bp-black px-5 text-[13px] font-semibold text-bp-white hover:bg-bp-coral whitespace-nowrap"
            >
              Discuss a campaign
            </a>
          </Magnet>
        </div>
      </div>

      {/* Detailed Calculation Slide-Over Drawer */}
      <AnimatePresence>
        {activeDrawer && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-label="Detailed case study breakdown"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveDrawer(null)}
              className="absolute inset-0 bg-bp-black/70"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-[600px] flex-col overflow-y-auto overscroll-contain rounded-l-2xl bg-bp-white text-bp-black border-l border-bp-light"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-bp-light bg-bp-white px-6 md:px-8 py-4">
                <span className="text-[13px] font-semibold text-bp-blue">
                  Source PDF breakdown
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveDrawer(null)}
                  aria-label="Close case study details"
                  className="bp-btn inline-flex h-9 w-9 items-center justify-center rounded-lg border border-bp-light text-bp-black hover:bg-bp-coral hover:text-bp-white hover:border-bp-coral cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </button>
              </div>

              <div className="p-6 md:p-8 space-y-6 flex-1">
                {activeDrawer === 'footwear' && (
                  <>
                    <div>
                      <p className="text-[13px] text-bp-medium">
                        {DELHI_FOOTWEAR.number} — {DELHI_FOOTWEAR.industry} — {DELHI_FOOTWEAR.platform}
                      </p>
                      <h3 className="mt-1 font-display text-[28px] font-bold tracking-[-0.025em]">
                        {DELHI_FOOTWEAR.title}
                      </h3>
                      <p className="mt-2 text-[14px] text-bp-dark">{DELHI_FOOTWEAR.principle}</p>
                    </div>

                    <div className="divide-y divide-bp-light rounded-xl border border-bp-light overflow-hidden">
                      {DELHI_FOOTWEAR.calculationTable.map((row) => (
                        <div
                          key={row.metric}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-[14px] bg-bp-white"
                        >
                          <span className="text-bp-dark">{row.metric}</span>
                          <span className="font-numeric font-medium text-bp-black">{row.value}</span>
                        </div>
                      ))}
                    </div>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[14px] text-bp-dark">
                      {DELHI_FOOTWEAR.strategyPoints.map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-bp-coral shrink-0" aria-hidden="true" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <p className="text-[14px] text-bp-dark">{DELHI_FOOTWEAR.outcome}</p>
                    <p className="text-[12px] text-bp-medium">{DELHI_FOOTWEAR.dataNote}</p>
                  </>
                )}

                {activeDrawer === 'hospital' && (
                  <>
                    <div>
                      <p className="text-[13px] text-bp-medium">
                        {HOSPITAL_CASE.number} — {HOSPITAL_CASE.industry} — {HOSPITAL_CASE.platform}
                      </p>
                      <h3 className="mt-1 font-display text-[28px] font-bold tracking-[-0.025em]">
                        {HOSPITAL_CASE.title} — {HOSPITAL_CASE.subtitle}
                      </h3>
                    </div>

                    {HOSPITAL_CASE.departments.map((d) => (
                      <div key={d.id} className="rounded-xl border border-bp-light p-5 space-y-3">
                        <div className="flex items-baseline justify-between border-b border-bp-light pb-2.5">
                          <h4 className="font-display text-[19px] font-bold text-bp-black">
                            {d.name}
                          </h4>
                          <span className="font-numeric text-[14px] font-bold text-bp-blue">
                            {d.roasDisplay} ROAS
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2 font-numeric text-[13px]">
                          <div>Spend: <strong>{d.adSpend}</strong></div>
                          <div>Conv.: <strong>{d.conversionRate}%</strong></div>
                          <div>OPD: <strong>{d.opdPatients}</strong></div>
                          <div>IPD: <strong>{d.ipdAdmissions}</strong></div>
                        </div>
                        <div className="pt-2.5 border-t border-bp-light space-y-1 font-numeric text-[12px] text-bp-dark">
                          <p>OPD: {d.opdRevenueFormula}</p>
                          <p>IPD: {d.ipdRevenueFormula}</p>
                          <p className="text-bp-black font-semibold">
                            Total: {d.totalRevenueExact} ({d.totalRevenueShort})
                          </p>
                        </div>
                      </div>
                    ))}

                    <p className="rounded-xl bg-bp-offwhite p-4 text-[12px] leading-[1.6] text-bp-dark">
                      {HOSPITAL_CASE.healthcareDisclaimer}
                    </p>
                    <p className="text-[12px] text-bp-medium">{HOSPITAL_CASE.dataNote}</p>
                  </>
                )}

                {activeDrawer === 'garment' && (
                  <>
                    <div>
                      <p className="text-[13px] text-bp-medium">
                        {LOCAL_GARMENT.number} — {LOCAL_GARMENT.industry} — {LOCAL_GARMENT.platform}
                      </p>
                      <h3 className="mt-1 font-display text-[28px] font-bold tracking-[-0.025em]">
                        {LOCAL_GARMENT.title}
                      </h3>
                    </div>

                    <div className="divide-y divide-bp-light rounded-xl border border-bp-light overflow-hidden">
                      {LOCAL_GARMENT.calculationTable.map((row) => (
                        <div
                          key={row.metric}
                          className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-[14px] bg-bp-white"
                        >
                          <span className="text-bp-dark">{row.metric}</span>
                          <span className="font-numeric font-medium text-bp-black">{row.value}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-2">
                      <p className="text-[13px] font-semibold text-bp-teal">Winning ad creatives</p>
                      <ul className="flex flex-wrap gap-2">
                        {LOCAL_GARMENT.winningCreatives.map((c) => (
                          <li key={c} className="rounded-lg bg-bp-offwhite px-3 py-1.5 text-[13px] text-bp-black">
                            {c}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="rounded-xl bg-bp-offwhite p-4 text-[12px] leading-[1.6] text-bp-dark">
                      {LOCAL_GARMENT.durationNote}
                    </p>
                    <p className="text-[12px] text-bp-medium">{LOCAL_GARMENT.dataNote}</p>
                  </>
                )}
              </div>

              <div className="sticky bottom-0 border-t border-bp-light bg-bp-offwhite px-6 md:px-8 py-4 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleContactJump('Digital Marketing & Growth')}
                  className="bp-btn inline-flex h-10 items-center rounded-lg bg-bp-coral px-5 text-[13px] font-semibold text-bp-white hover:bg-bp-black cursor-pointer"
                >
                  Discuss a similar campaign
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDrawer(null)}
                  className="text-[13px] font-medium text-bp-dark underline underline-offset-4 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
