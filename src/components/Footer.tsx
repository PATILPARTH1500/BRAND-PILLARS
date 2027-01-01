import {
  BRAND_ESTABLISHED,
  BRAND_FOUNDER,
  BRAND_NAME,
  BRAND_TAGLINE,
  CONTACT_CHANNELS,
  NAV_ITEMS,
} from '../data/content';
import { BrandMark } from './BrandMark';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-bp-black text-bp-white border-t border-bp-dark">
      <div className="mx-auto max-w-[1440px] px-6 md:px-10 lg:px-14 pt-16 pb-10 md:pt-20 md:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-bp-dark">
          <div className="md:col-span-5 space-y-5">
            <a href="#home" className="inline-flex items-center gap-3 text-bp-white">
              <BrandMark className="w-[18px] h-[18px]" />
              <span className="font-display text-[15px] font-bold uppercase tracking-[0.04em]">
                Brand Pillars Studios
              </span>
            </a>
            <p className="max-w-[44ch] text-[15px] leading-[1.65] text-bp-light">
              A full-service digital growth and creative agency offering digital marketing, website
              and app development, branding, creative production, influencer marketing and digital
              platform growth solutions. Founded by {BRAND_FOUNDER}.
            </p>
            <p className="font-editorial-mono text-[11px] uppercase tracking-[0.14em] text-bp-amber-soft">
              Since {BRAND_ESTABLISHED}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[13px] font-medium text-bp-white mb-4">
              Navigation
            </p>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="bp-link-underline text-[14px] text-bp-light hover:text-bp-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[13px] font-medium text-bp-white mb-4">
              Connect (placeholders)
            </p>
            <ul className="space-y-2.5">
              {CONTACT_CHANNELS.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    target={channel.href.startsWith('http') ? '_blank' : undefined}
                    rel={channel.href.startsWith('http') ? 'noreferrer' : undefined}
                    className="flex items-baseline justify-between gap-4 text-[14px] text-bp-light hover:text-bp-white transition-colors"
                  >
                    <span>{channel.label}</span>
                    <span className="truncate font-editorial-mono text-[12px] text-bp-muted">
                      {channel.value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[13px] text-bp-light">
            {BRAND_TAGLINE}
          </p>
          <p className="text-[13px] text-bp-muted">
            © {year} {BRAND_NAME}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
