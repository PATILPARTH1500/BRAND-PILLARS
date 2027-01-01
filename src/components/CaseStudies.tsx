import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUpRight, Info, X } from 'lucide-react';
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

type DrawerId = 'footwear' | 'hospital' | 'garment' | null;
type HospitalView = 'gastro' | 'ortho' | 'compare';

export function CaseStudies({ onEnquire }: CaseStudiesProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const [hospitalView, setHospitalView] = useState<HospitalView>('gastro');
  const [activeDrawer, setActiveDrawer] = useState<DrawerId>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.cs-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>('.cs-photo-wipe').forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.75 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: {
              trigger: el,
              start: 'top 82%',
              once: true,
            },
          },
        );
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
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeHospitalDept =
    HOSPITAL_CASE.departments.find((d) => d.id === hospitalView) ?? HOSPITAL_CASE.departments[0];

  return (
    <section
      id="case-studies"
      ref={sectionRef}
      className="bg-bp-white border-t border-bp-light"
    >
      {/* 1. Section Header + Dark Portfolio Overview Ledger */}
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pt-24 md:pt-32 lg:pt-36 pb-16 md:pb-20">
        <div className="max-w-[860px]">
          <h2 className="cs-reveal font-display-tight text-[clamp(2.4rem,5.2vw,4.7rem)] font-bold uppercase text-bp-black">
            Measured growth. Built for brands.
          </h2>
          <p className="cs-reveal mt-6 max-w-[54ch] text-[17px] md:text-[19px] leading-[1.6] text-bp-dark">
            Real campaigns. Strategic execution. Measurable business outcomes.
          </p>
        </div>

        {/* Portfolio Overview Ledger (echoes PDF page 2) */}
        <div className="cs-reveal on-dark mt-14 md:mt-16 bg-bp-black text-bp-white border border-bp-charcoal">
          <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 border-b border-bp-dark font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-muted">
            <span className="col-span-1">No.</span>
            <span className="col-span-4">Case Study</span>
            <span className="col-span-2">Platform</span>
            <span className="col-span-3">Primary Focus</span>
            <span className="col-span-2 text-right">ROAS</span>
          </div>

          {CASE_STUDY_OVERVIEW.map((row, idx) => {
            const accentText =
              idx === 0
                ? 'text-bp-coral-soft'
                : idx === 1
                  ? 'text-bp-blue-soft'
                  : 'text-bp-teal-soft';
            return (
              <a
                key={row.number}
                href={`#${row.id}`}
                className="group grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 items-center px-6 md:px-8 py-5 md:py-6 border-b border-bp-dark last:border-b-0 transition-colors hover:bg-bp-charcoal"
              >
                <span className={`md:col-span-1 font-editorial-mono text-[12px] ${accentText}`}>
                  {row.number}
                </span>
                <span className="md:col-span-4 font-display text-[20px] font-bold tracking-[-0.02em] text-bp-white group-hover:translate-x-1 transition-transform">
                  {row.title}
                </span>
                <span className="md:col-span-2 font-editorial-mono text-[12px] text-bp-light">
                  {row.platform}
                </span>
                <span className="md:col-span-3 text-[14px] text-bp-muted">{row.focus}</span>
                <span className={`md:col-span-2 md:text-right font-editorial-mono text-[13px] font-medium inline-flex md:justify-end items-center gap-1.5 ${accentText}`}>
                  {row.headlineMetric}
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </span>
              </a>
            );
          })}
        </div>
      </div>

      {/* 2. CASE STUDY 01 — DELHI FOOTWEAR */}
      <article
        id={DELHI_FOOTWEAR.id}
        className="border-t border-bp-light py-20 md:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Editorial photo + campaign principle */}
            <div className="lg:col-span-5 space-y-6">
              <div className="cs-photo-wipe relative aspect-[3/2] w-full overflow-hidden bg-bp-offwhite">
                <img
                  src={DELHI_FOOTWEAR.image}
                  alt={DELHI_FOOTWEAR.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="bp-photo h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-bp-black/90 px-3 py-1 font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-white">
                  {DELHI_FOOTWEAR.number} · {DELHI_FOOTWEAR.industry}
                </span>
              </div>

              <blockquote className="border-l-2 border-bp-coral pl-5 py-1">
                <p className="font-display text-[20px] md:text-[22px] font-semibold tracking-[-0.02em] leading-[1.3] text-bp-black">
                  &ldquo;{DELHI_FOOTWEAR.principle}&rdquo;
                </p>
              </blockquote>

              <div className="border border-bp-light bg-bp-offwhite p-5 space-y-2">
                <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-medium">
                  Core Strategy
                </p>
                <p className="text-[14px] leading-[1.6] text-bp-dark">
                  {DELHI_FOOTWEAR.strategySummary}
                </p>
              </div>
            </div>

            {/* Data, Objective, Metrics, Funnel */}
            <div className="lg:col-span-7 space-y-9">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-editorial-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-bp-coral font-medium">Case Study {DELHI_FOOTWEAR.number}</span>
                  <span className="text-bp-light">/</span>
                  <span className="text-bp-dark">Industry: {DELHI_FOOTWEAR.industry}</span>
                  <span className="text-bp-light">/</span>
                  <span className="text-bp-dark">Platform: {DELHI_FOOTWEAR.platform}</span>
                </div>
                <h3 className="mt-3 font-display-tight text-[clamp(2.2rem,4.2vw,3.8rem)] font-bold uppercase text-bp-black">
                  {DELHI_FOOTWEAR.title}
                </h3>
                <p className="mt-5 text-[16px] md:text-[17px] leading-[1.65] text-bp-dark max-w-[60ch]">
                  {DELHI_FOOTWEAR.objective}
                </p>
              </div>

              {/* Animated Metrics Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-bp-light">
                {DELHI_FOOTWEAR.metrics.map((m) => (
                  <div
                    key={m.label}
                    className={`border-r border-b border-bp-light p-5 md:p-6 ${
                      m.accent ? 'bg-bp-black text-bp-white col-span-2 sm:col-span-2 border-t-2 border-t-bp-coral-soft' : 'bg-bp-white'
                    }`}
                  >
                    <p
                      className={`font-editorial-mono text-[10px] uppercase tracking-[0.12em] ${
                        m.accent ? 'text-bp-coral-soft' : 'text-bp-medium'
                      }`}
                    >
                      {m.label}
                    </p>
                    <p
                      className={`mt-2.5 text-[28px] md:text-[34px] font-bold leading-none tracking-[-0.03em] ${
                        m.accent ? 'text-bp-white' : 'text-bp-black'
                      }`}
                    >
                      {m.value !== undefined ? (
                        <AnimatedCounter
                          value={m.value}
                          prefix={m.prefix}
                          suffix={m.suffix}
                          decimals={m.decimals}
                          indianFormat={m.indianFormat}
                        />
                      ) : (
                        <span className="font-editorial-mono">{m.displayText}</span>
                      )}
                    </p>
                    {m.sublabel && (
                      <p
                        className={`mt-2 font-editorial-mono text-[11px] ${
                          m.accent ? 'text-bp-coral-soft' : 'text-bp-medium'
                        }`}
                      >
                        {m.sublabel}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Conversion Funnel */}
              <div>
                <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-medium mb-3">
                  Conversion Flow
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-bp-light border border-bp-light">
                  {DELHI_FOOTWEAR.funnel.map((step) => (
                    <div key={step.step} className="bg-bp-offwhite p-4">
                      <span className="font-editorial-mono text-[10px] text-bp-coral">
                        {step.step}
                      </span>
                      <p className="mt-1 font-display text-[14px] font-bold text-bp-black">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-[1.45] text-bp-dark">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Outcome & Action */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2 border-t border-bp-light">
                <p className="text-[13px] leading-[1.55] text-bp-medium max-w-[52ch]">
                  {DELHI_FOOTWEAR.dataNote}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveDrawer('footwear')}
                  className="inline-flex h-11 shrink-0 items-center gap-2 bg-bp-black px-6 text-[11px] font-semibold uppercase tracking-[0.11em] text-bp-white transition-colors hover:bg-bp-coral cursor-pointer whitespace-nowrap"
                >
                  View Full Breakdown
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 3. CASE STUDY 02 — HOSPITAL (Interactive Department Switcher) */}
      <article
        id={HOSPITAL_CASE.id}
        className="bg-bp-offwhite border-t border-bp-light py-20 md:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left content + interactive department dashboard */}
            <div className="lg:col-span-7 order-2 lg:order-1 space-y-9">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-editorial-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-bp-blue font-medium">Case Study {HOSPITAL_CASE.number}</span>
                  <span className="text-bp-muted">/</span>
                  <span className="text-bp-dark">Industry: {HOSPITAL_CASE.industry}</span>
                  <span className="text-bp-muted">/</span>
                  <span className="text-bp-dark">Platform: {HOSPITAL_CASE.platform}</span>
                </div>
                <h3 className="mt-3 font-display-tight text-[clamp(2.2rem,4.2vw,3.8rem)] font-bold uppercase text-bp-black">
                  {HOSPITAL_CASE.title}{' '}
                  <span className="block text-[clamp(1.25rem,2.2vw,1.9rem)] text-bp-blue mt-1">
                    {HOSPITAL_CASE.subtitle}
                  </span>
                </h3>
                <p className="mt-5 text-[16px] md:text-[17px] leading-[1.65] text-bp-dark max-w-[60ch]">
                  {HOSPITAL_CASE.objective}
                </p>
              </div>

              {/* Interactive Department Switcher */}
              <div className="space-y-6">
                <div
                  role="tablist"
                  aria-label="Hospital departments"
                  className="inline-flex flex-wrap border border-bp-dark bg-bp-white p-1 gap-1"
                >
                  {(
                    [
                      { id: 'gastro', label: 'Gastroenterology' },
                      { id: 'ortho', label: 'Orthopaedics' },
                      { id: 'compare', label: 'Compare Both' },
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
                        className={`relative px-4 py-2 font-editorial-mono text-[11px] uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                          active ? 'text-bp-white' : 'text-bp-dark hover:text-bp-blue'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="hospital-tab-bg"
                            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                            className="absolute inset-0 bg-bp-blue"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {hospitalView === 'compare' ? (
                    <motion.div
                      key="compare"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-x-auto border border-bp-dark bg-bp-white"
                    >
                      <table className="w-full text-left border-collapse min-w-[520px]">
                        <thead>
                          <tr className="bg-bp-black text-bp-white font-editorial-mono text-[10px] uppercase tracking-[0.12em]">
                            <th className="py-3.5 px-4">Department</th>
                            <th className="py-3.5 px-4">Ad Spend</th>
                            <th className="py-3.5 px-4">OPD</th>
                            <th className="py-3.5 px-4">IPD</th>
                            <th className="py-3.5 px-4">Conversion</th>
                            <th className="py-3.5 px-4">Reported Rev.</th>
                            <th className="py-3.5 px-4 text-right">ROAS</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-bp-light font-editorial-mono text-[13px]">
                          {HOSPITAL_CASE.departments.map((d) => (
                            <tr key={d.id} className="hover:bg-bp-offwhite transition-colors">
                              <td className="py-4 px-4 font-sans font-semibold text-bp-black">
                                {d.name}
                              </td>
                              <td className="py-4 px-4 text-bp-dark">{d.adSpend}</td>
                              <td className="py-4 px-4 text-bp-dark">{d.opdPatients}</td>
                              <td className="py-4 px-4 text-bp-dark">{d.ipdAdmissions}</td>
                              <td className="py-4 px-4 text-bp-dark">{d.conversionRate}%</td>
                              <td className="py-4 px-4 text-bp-black font-medium">
                                {d.totalRevenueExact}
                              </td>
                              <td className="py-4 px-4 text-right text-bp-blue font-bold">
                                {d.roasDisplay}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </motion.div>
                  ) : (
                    <motion.div
                      key={activeHospitalDept.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-bp-light bg-bp-white">
                        <div className="border-r border-b border-bp-light p-5">
                          <p className="font-editorial-mono text-[10px] uppercase tracking-[0.12em] text-bp-medium">
                            Ad Spend
                          </p>
                          <p className="mt-2 font-editorial-mono text-[26px] md:text-[30px] font-bold text-bp-black">
                            {activeHospitalDept.adSpend}
                          </p>
                        </div>
                        <div className="border-r border-b border-bp-light p-5">
                          <p className="font-editorial-mono text-[10px] uppercase tracking-[0.12em] text-bp-medium">
                            OPD Patients
                          </p>
                          <p className="mt-2 text-[26px] md:text-[30px] font-bold text-bp-black">
                            <AnimatedCounter value={activeHospitalDept.opdPatients} />
                          </p>
                        </div>
                        <div className="border-r border-b border-bp-light p-5">
                          <p className="font-editorial-mono text-[10px] uppercase tracking-[0.12em] text-bp-medium">
                            IPD Admissions
                          </p>
                          <p className="mt-2 text-[26px] md:text-[30px] font-bold text-bp-black">
                            <AnimatedCounter value={activeHospitalDept.ipdAdmissions} />
                          </p>
                        </div>
                        <div className="border-r border-b border-bp-light p-5">
                          <p className="font-editorial-mono text-[10px] uppercase tracking-[0.12em] text-bp-medium">
                            OPD → IPD Conv.
                          </p>
                          <p className="mt-2 text-[26px] md:text-[30px] font-bold text-bp-black">
                            <AnimatedCounter value={activeHospitalDept.conversionRate} suffix="%" />
                          </p>
                        </div>
                        <div className="border-r border-b border-bp-light p-5">
                          <p className="font-editorial-mono text-[10px] uppercase tracking-[0.12em] text-bp-medium">
                            Reported Revenue
                          </p>
                          <p className="mt-2 font-editorial-mono text-[26px] md:text-[30px] font-bold text-bp-black">
                            {activeHospitalDept.totalRevenueShort}
                          </p>
                          <p className="mt-1 font-editorial-mono text-[11px] text-bp-medium">
                            {activeHospitalDept.totalRevenueExact}
                          </p>
                        </div>
                        <div className="border-r border-b border-bp-black bg-bp-black text-bp-white p-5">
                          <p className="font-editorial-mono text-[10px] uppercase tracking-[0.12em] text-bp-blue-soft">
                            ROAS
                          </p>
                          <p className="mt-2 text-[26px] md:text-[30px] font-bold text-bp-white">
                            <AnimatedCounter
                              value={activeHospitalDept.roasNumeric}
                              decimals={activeHospitalDept.roasNumeric % 1 === 0 ? 0 : 1}
                              suffix="X"
                            />
                          </p>
                        </div>
                      </div>

                      {/* Exact source revenue math */}
                      <div className="border border-bp-light bg-bp-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 font-editorial-mono text-[12px] text-bp-dark">
                        <span>OPD: {activeHospitalDept.opdRevenueFormula}</span>
                        <span>IPD: {activeHospitalDept.ipdRevenueFormula}</span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Patient Flow */}
              <div>
                <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-medium mb-3">
                  Patient Awareness &amp; Consultation Flow
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-bp-light border border-bp-light">
                  {HOSPITAL_CASE.funnel.map((step) => (
                    <div key={step.step} className="bg-bp-white p-4">
                      <span className="font-editorial-mono text-[10px] text-bp-blue">
                        {step.step}
                      </span>
                      <p className="mt-1 font-display text-[14px] font-bold text-bp-black">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[12px] leading-[1.45] text-bp-dark">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action + Disclaimer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2 border-t border-bp-light">
                <p className="text-[12px] leading-[1.55] text-bp-medium max-w-[54ch] flex items-start gap-2">
                  <Info className="w-3.5 h-3.5 mt-0.5 shrink-0 text-bp-blue" aria-hidden="true" />
                  <span>{HOSPITAL_CASE.healthcareDisclaimer}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setActiveDrawer('hospital')}
                  className="inline-flex h-11 shrink-0 items-center gap-2 bg-bp-black px-6 text-[11px] font-semibold uppercase tracking-[0.11em] text-bp-white transition-colors hover:bg-bp-blue cursor-pointer whitespace-nowrap"
                >
                  View Full Breakdown
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>

            {/* Right photo + strategy summary */}
            <div className="lg:col-span-5 order-1 lg:order-2 space-y-6">
              <div className="cs-photo-wipe relative aspect-[3/2] w-full overflow-hidden bg-bp-white">
                <img
                  src={HOSPITAL_CASE.image}
                  alt={HOSPITAL_CASE.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="bp-photo h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-bp-black/90 px-3 py-1 font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-white">
                  {HOSPITAL_CASE.number} · {HOSPITAL_CASE.industry}
                </span>
              </div>

              <div className="border border-bp-light bg-bp-white p-6 space-y-3">
                <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-blue">
                  Campaign Strategy
                </p>
                <p className="text-[15px] leading-[1.65] text-bp-dark">
                  {HOSPITAL_CASE.strategySummary}
                </p>
                <p className="pt-3 border-t border-bp-light text-[12px] text-bp-medium">
                  {HOSPITAL_CASE.dataNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* 4. CASE STUDY 03 — LOCAL GARMENT BUSINESS */}
      <article
        id={LOCAL_GARMENT.id}
        className="bg-bp-white border-t border-bp-light py-20 md:py-28 scroll-mt-20"
      >
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Editorial photo + Winning creatives + Duration note */}
            <div className="lg:col-span-5 space-y-6">
              <div className="cs-photo-wipe relative aspect-[3/2] w-full overflow-hidden bg-bp-offwhite">
                <img
                  src={LOCAL_GARMENT.image}
                  alt={LOCAL_GARMENT.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="bp-photo h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-bp-black/90 px-3 py-1 font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-white">
                  {LOCAL_GARMENT.number} · {LOCAL_GARMENT.industry}
                </span>
              </div>

              <div className="border border-bp-light bg-bp-offwhite p-6 space-y-4">
                <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-teal">
                  Winning Ad Creatives
                </p>
                <ul className="space-y-2.5">
                  {LOCAL_GARMENT.winningCreatives.map((creative) => (
                    <li
                      key={creative}
                      className="flex items-center gap-3 text-[15px] text-bp-black font-medium"
                    >
                      <span className="h-[5px] w-[5px] bg-bp-teal shrink-0" aria-hidden="true" />
                      <span>{creative}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Explicit non-merged duration integrity note */}
              <div className="border-l-2 border-bp-dark bg-bp-offwhite/70 p-4 text-[12px] leading-[1.6] text-bp-dark">
                {LOCAL_GARMENT.durationNote}
              </div>
            </div>

            {/* Right: Allocation bar + KPIs + Funnel */}
            <div className="lg:col-span-7 space-y-9">
              <div>
                <div className="flex flex-wrap items-center gap-3 font-editorial-mono text-[11px] uppercase tracking-[0.12em]">
                  <span className="text-bp-teal font-medium">Case Study {LOCAL_GARMENT.number}</span>
                  <span className="text-bp-light">/</span>
                  <span className="text-bp-dark">Industry: {LOCAL_GARMENT.industry}</span>
                  <span className="text-bp-light">/</span>
                  <span className="text-bp-dark">Platforms: Meta Ads + WhatsApp Marketing</span>
                </div>
                <h3 className="mt-3 font-display-tight text-[clamp(2.2rem,4.2vw,3.8rem)] font-bold uppercase text-bp-black">
                  {LOCAL_GARMENT.title}
                </h3>
                <p className="mt-5 text-[16px] md:text-[17px] leading-[1.65] text-bp-dark max-w-[60ch]">
                  {LOCAL_GARMENT.objective}
                </p>
              </div>

              {/* Visual Daily Budget Allocation Bar (₹1,500/day) */}
              <div className="border border-bp-light p-5 md:p-6 space-y-4">
                <div className="flex items-baseline justify-between gap-4">
                  <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-medium">
                    Daily Budget Allocation
                  </p>
                  <p className="font-editorial-mono text-[15px] font-bold text-bp-black">
                    {LOCAL_GARMENT.dailySpend}/day total
                  </p>
                </div>

                <div
                  className="flex h-3.5 w-full overflow-hidden bg-bp-offwhite"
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

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
                  {LOCAL_GARMENT.allocations.map((alloc) => (
                    <div key={alloc.label} className="flex items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 ${
                          alloc.tone === 'blue'
                            ? 'bg-bp-blue'
                            : alloc.tone === 'teal'
                              ? 'bg-bp-teal'
                              : 'bg-bp-coral'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[13px] font-semibold text-bp-black leading-none">
                          {alloc.label} ({alloc.sharePercent}%)
                        </p>
                        <p className="mt-1 font-editorial-mono text-[11px] text-bp-medium">
                          {alloc.amount}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Animated Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-l border-bp-light">
                {LOCAL_GARMENT.metrics.map((m) => (
                  <div
                    key={m.label}
                    className={`border-r border-b border-bp-light p-5 ${
                      m.accent ? 'bg-bp-black text-bp-white col-span-2 border-t-2 border-t-bp-teal-soft' : 'bg-bp-white'
                    }`}
                  >
                    <p
                      className={`font-editorial-mono text-[10px] uppercase tracking-[0.12em] ${
                        m.accent ? 'text-bp-teal-soft' : 'text-bp-medium'
                      }`}
                    >
                      {m.label}
                    </p>
                    <p
                      className={`mt-2 text-[24px] md:text-[28px] font-bold leading-none tracking-[-0.025em] ${
                        m.accent ? 'text-bp-white' : 'text-bp-black'
                      }`}
                    >
                      {m.value !== undefined ? (
                        <AnimatedCounter
                          value={m.value}
                          prefix={m.prefix}
                          suffix={m.suffix}
                          decimals={m.decimals}
                          indianFormat={m.indianFormat}
                        />
                      ) : (
                        <span className="font-editorial-mono">{m.displayText}</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>

              {/* 5-Stage WhatsApp Funnel */}
              <div>
                <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-medium mb-3">
                  Meta-to-WhatsApp Conversion Funnel
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-px bg-bp-light border border-bp-light">
                  {LOCAL_GARMENT.funnel.map((step) => (
                    <div key={step.step} className="bg-bp-offwhite p-3.5">
                      <span className="font-editorial-mono text-[10px] text-bp-teal">
                        {step.step}
                      </span>
                      <p className="mt-1 font-display text-[13px] font-bold text-bp-black leading-snug">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-[1.45] text-bp-dark">{step.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pt-2 border-t border-bp-light">
                <p className="text-[13px] leading-[1.55] text-bp-medium max-w-[52ch]">
                  {LOCAL_GARMENT.dataNote}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveDrawer('garment')}
                  className="inline-flex h-11 shrink-0 items-center gap-2 bg-bp-black px-6 text-[11px] font-semibold uppercase tracking-[0.11em] text-bp-white transition-colors hover:bg-bp-teal cursor-pointer whitespace-nowrap"
                >
                  View Full Breakdown
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Portfolio-level transparency strip */}
      <div className="border-t border-bp-light bg-bp-offwhite py-6">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-[12px] leading-[1.6] text-bp-dark max-w-[78ch]">
            All figures, calculations and campaign descriptions above are sourced strictly from the
            supplied Brand Pillars Studios Case Study Portfolio PDF. Approximate metrics remain
            marked as approximate, and reported revenue is not presented as independently audited.
          </p>
          <Magnet padding={28} magnetStrength={4} maxOffset={10}>
            <a
              href="#contact"
              className="bp-btn inline-flex h-10 shrink-0 items-center justify-center bg-bp-coral px-5 text-[13px] font-semibold text-bp-white hover:bg-bp-black whitespace-nowrap"
            >
              Discuss a campaign
            </a>
          </Magnet>
        </div>
      </div>

      {/* Slide-Over Detailed Case Study Drawer */}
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
              transition={{ duration: 0.22 }}
              onClick={() => setActiveDrawer(null)}
              className="absolute inset-0 bg-bp-black/75 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-[660px] flex-col overflow-y-auto bg-bp-white text-bp-black border-l border-bp-blue"
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-bp-light bg-bp-white px-6 md:px-10 py-5">
                <span className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-bp-blue">
                  Detailed Case Study · Source PDF Data
                </span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setActiveDrawer(null)}
                  aria-label="Close case study details"
                  className="inline-flex h-9 w-9 items-center justify-center border border-bp-light text-bp-black transition-colors hover:bg-bp-blue hover:text-bp-white hover:border-bp-blue cursor-pointer"
                >
                  <X className="w-4 h-4" strokeWidth={1.75} />
                </button>
              </div>

              <div className="p-6 md:p-10 space-y-8 flex-1">
                {activeDrawer === 'footwear' && (
                  <>
                    <div>
                      <p className="font-editorial-mono text-[11px] uppercase tracking-[0.12em] text-bp-medium">
                        {DELHI_FOOTWEAR.number} · {DELHI_FOOTWEAR.industry} · {DELHI_FOOTWEAR.platform}
                      </p>
                      <h3 className="mt-2 font-display text-[32px] font-bold uppercase tracking-[-0.03em]">
                        {DELHI_FOOTWEAR.title}
                      </h3>
                    </div>

                    <div className="border-t border-bp-light pt-6 space-y-3">
                      <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-blue">
                        Performance Calculation Table
                      </p>
                      <div className="divide-y divide-bp-light border border-bp-light">
                        {DELHI_FOOTWEAR.calculationTable.map((row) => (
                          <div
                            key={row.metric}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-[14px]"
                          >
                            <span className="text-bp-dark">{row.metric}</span>
                            <span className="font-editorial-mono font-medium text-bp-black">
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-blue">
                        Execution Points
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {DELHI_FOOTWEAR.strategyPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5 text-[14px] text-bp-dark">
                            <span className="mt-2 h-1.5 w-1.5 bg-bp-blue shrink-0" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-[15px] leading-[1.65] text-bp-dark border-l-2 border-bp-blue pl-4">
                      {DELHI_FOOTWEAR.outcome}
                    </p>
                    <p className="text-[12px] text-bp-medium">{DELHI_FOOTWEAR.dataNote}</p>
                  </>
                )}

                {activeDrawer === 'hospital' && (
                  <>
                    <div>
                      <p className="font-editorial-mono text-[11px] uppercase tracking-[0.12em] text-bp-medium">
                        {HOSPITAL_CASE.number} · {HOSPITAL_CASE.industry} · {HOSPITAL_CASE.platform}
                      </p>
                      <h3 className="mt-2 font-display text-[32px] font-bold uppercase tracking-[-0.03em]">
                        {HOSPITAL_CASE.title} — {HOSPITAL_CASE.subtitle}
                      </h3>
                    </div>

                    {HOSPITAL_CASE.departments.map((d) => (
                      <div key={d.id} className="border border-bp-light p-5 space-y-3">
                        <div className="flex items-baseline justify-between border-b border-bp-light pb-3">
                          <h4 className="font-display text-[20px] font-bold text-bp-black">
                            {d.name} Department
                          </h4>
                          <span className="font-editorial-mono text-[14px] font-bold text-bp-blue">
                            {d.roasDisplay} ROAS
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-3 font-editorial-mono text-[13px]">
                          <div>Ad Spend: <strong>{d.adSpend}</strong></div>
                          <div>Conversion: <strong>{d.conversionRate}%</strong></div>
                          <div>OPD Patients: <strong>{d.opdPatients}</strong></div>
                          <div>IPD Admissions: <strong>{d.ipdAdmissions}</strong></div>
                        </div>
                        <div className="pt-3 border-t border-bp-light space-y-1 font-editorial-mono text-[12px] text-bp-dark">
                          <p>OPD Revenue: {d.opdRevenueFormula}</p>
                          <p>IPD Revenue: {d.ipdRevenueFormula}</p>
                          <p className="text-bp-black font-semibold">
                            Total Reported Revenue: {d.totalRevenueExact} ({d.totalRevenueShort})
                          </p>
                        </div>
                      </div>
                    ))}

                    <div className="border border-bp-blue/50 bg-bp-offwhite p-4 text-[12px] leading-[1.6] text-bp-dark">
                      {HOSPITAL_CASE.healthcareDisclaimer}
                    </div>
                    <p className="text-[12px] text-bp-medium">{HOSPITAL_CASE.dataNote}</p>
                  </>
                )}

                {activeDrawer === 'garment' && (
                  <>
                    <div>
                      <p className="font-editorial-mono text-[11px] uppercase tracking-[0.12em] text-bp-medium">
                        {LOCAL_GARMENT.number} · {LOCAL_GARMENT.industry} · {LOCAL_GARMENT.platform}
                      </p>
                      <h3 className="mt-2 font-display text-[32px] font-bold uppercase tracking-[-0.03em]">
                        {LOCAL_GARMENT.title}
                      </h3>
                    </div>

                    <div className="border-t border-bp-light pt-6 space-y-3">
                      <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-blue">
                        Performance Breakdown
                      </p>
                      <div className="divide-y divide-bp-light border border-bp-light">
                        {LOCAL_GARMENT.calculationTable.map((row) => (
                          <div
                            key={row.metric}
                            className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-4 py-3 text-[14px]"
                          >
                            <span className="text-bp-dark">{row.metric}</span>
                            <span className="font-editorial-mono font-medium text-bp-black">
                              {row.value}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3">
                      <p className="font-editorial-mono text-[10px] uppercase tracking-[0.14em] text-bp-blue">
                        Strategy
                      </p>
                      <p className="text-[15px] leading-[1.65] text-bp-dark">
                        {LOCAL_GARMENT.strategySummary}
                      </p>
                    </div>

                    <div className="border-l-2 border-bp-dark bg-bp-offwhite p-4 text-[12px] leading-[1.6] text-bp-dark">
                      {LOCAL_GARMENT.durationNote}
                    </div>
                    <p className="text-[12px] text-bp-medium">{LOCAL_GARMENT.dataNote}</p>
                  </>
                )}
              </div>

              <div className="sticky bottom-0 border-t border-bp-light bg-bp-offwhite px-6 md:px-10 py-5 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleContactJump('Digital Marketing & Growth')}
                  className="inline-flex h-11 items-center gap-2 bg-bp-coral px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-bp-white hover:bg-bp-black transition-colors cursor-pointer"
                >
                  Discuss a Similar Campaign
                </button>
                <button
                  type="button"
                  onClick={() => setActiveDrawer(null)}
                  className="font-editorial-mono text-[11px] uppercase tracking-[0.12em] text-bp-dark underline underline-offset-4 cursor-pointer"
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
