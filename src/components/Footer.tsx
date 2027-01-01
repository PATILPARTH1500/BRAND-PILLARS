import {
  BRAND_ESTABLISHED,
  BRAND_FOUNDER,
  BRAND_NAME,
  BRAND_TAGLINE,
  NAV_ITEMS,
} from '../data/content';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-bp-black text-bp-white border-t border-bp-dark">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <a href="#home" className="inline-flex items-center gap-3 text-bp-white">
              <BrandMark className="w-[18px] h-[18px]" />
              <span className="font-display text-[15px] font-bold uppercase tracking-[0.04em]">
                {BRAND_NAME}
              </span>
            </a>
            <p className="text-[13px] text-bp-muted">
              Founded by {BRAND_FOUNDER}, <span className="font-numeric text-bp-amber-soft">{BRAND_ESTABLISHED}</span>
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="bp-link-underline text-[14px] text-bp-light hover:text-bp-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-bp-dark flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[13px]">
          <p className="text-bp-light">{BRAND_TAGLINE}</p>
          <p className="text-bp-muted">© {year} {BRAND_NAME}.</p>
        </div>
      </div>
    </footer>
  );
}
