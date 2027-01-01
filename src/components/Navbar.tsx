import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { BRAND_ESTABLISHED, BRAND_NAME, NAV_ITEMS } from '../data/content';
import { BrandMark } from './BrandMark';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressScaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sentinel = document.getElementById('nav-sentinel');
    if (!sentinel) return;
    const observer = new IntersectionObserver(
      ([entry]) => setScrolled(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean,
    ) as HTMLElement[];

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.05, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [menuOpen]);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    setActiveId(id);
  };

  return (
    <>
      <div
        id="nav-sentinel"
        aria-hidden="true"
        className="absolute top-0 left-0 h-10 w-full pointer-events-none"
      />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-bp-white/95 backdrop-blur-sm border-b border-bp-light'
            : 'bg-bp-white/0 border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-14">
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-bp-black shrink-0 whitespace-nowrap"
            aria-label={`${BRAND_NAME} — Home`}
          >
            <BrandMark className="w-[18px] h-[18px]" />
            <span className="font-display text-[14px] sm:text-[15px] font-bold tracking-[0.04em] uppercase">
              Brand Pillars Studios
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-9"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap transition-colors duration-200 ${
                    isActive
                      ? 'text-bp-coral'
                      : 'text-bp-dark hover:text-bp-coral'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-rule"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-bp-coral"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center text-bp-black border border-bp-light bg-bp-white transition-colors hover:bg-bp-coral hover:text-bp-white hover:border-bp-coral"
          >
            {menuOpen ? (
              <X className="w-4 h-4" strokeWidth={1.75} />
            ) : (
              <Menu className="w-4 h-4" strokeWidth={1.75} />
            )}
          </button>
        </div>

        {/* Vibrant coral scroll progress rail */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progressScaleX }}
          className="h-[2.5px] w-full origin-left bg-bp-coral will-change-transform"
        />
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="on-dark fixed inset-0 z-40 flex flex-col justify-between bg-bp-black text-bp-white px-6 pt-28 pb-10 md:hidden"
          >
            <nav className="flex flex-col border-t border-bp-dark">
              {NAV_ITEMS.map((item, index) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.04 * index,
                      duration: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`flex items-baseline justify-between border-b border-bp-dark py-5 font-display text-3xl font-semibold tracking-tight transition-colors ${
                      isActive
                        ? 'text-bp-coral-soft'
                        : 'text-bp-light hover:text-bp-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-editorial-mono text-xs text-bp-muted">
                      0{index + 1}
                    </span>
                  </motion.a>
                );
              })}
            </nav>

            <div className="space-y-3 border-t border-bp-dark pt-6">
              <p className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-bp-amber-soft">
                Since {BRAND_ESTABLISHED} · Full-Service Digital Growth Partner
              </p>
              <a
                href="#contact"
                onClick={() => handleNavClick('contact')}
                className="inline-flex h-11 items-center justify-center bg-bp-coral px-6 text-[12px] font-semibold uppercase tracking-[0.1em] text-bp-white"
              >
                Get Your Custom Proposal
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
