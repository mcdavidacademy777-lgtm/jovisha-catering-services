import {
  ArrowUpRight,
  Clock,
  Database,
  MapPin,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import {
  BRAND_INFO,
  CATALOG_CATEGORIES,
  CATALOG_MEDIA_STATS,
} from '../data/catalog';
import type { ProductCategory } from '../types/store';

interface FooterProps {
  onJumpToCategory: (category: ProductCategory) => void;
  onScrollToSection: (sectionId: string) => void;
}

const SECTION_LINKS = [
  { id: 'top', label: '3D Hero Showcase' },
  { id: 'catalog', label: 'Interactive Bakery Menu' },
  { id: 'kitchen-reels', label: 'Kitchen Video Reels' },
  { id: 'custom-studio', label: 'Custom Cake Configurator' },
  { id: 'our-craft', label: 'Our Craft & Heritage' },
  { id: 'ordering-guide', label: 'Lead Times & Accra Delivery' },
];

export function Footer({
  onJumpToCategory,
  onScrollToSection,
}: FooterProps) {
  const quickCategories = CATALOG_CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <footer className="border-t border-[#C89B54]/30 bg-[#2C1810] pb-20 text-[#FAF5EE] sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Crest & Story */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3.5">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-[#EED0C2] p-0.5 ring-2 ring-[#E6C587]/75 shadow-gold-glow">
                <img
                  src={BRAND_INFO.logoSrc}
                  alt={`${BRAND_INFO.name} pinkish-gold crest logo`}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold leading-tight text-[#FAF5EE]">
                  {BRAND_INFO.name}
                </h2>
                <p className="text-xs uppercase tracking-[0.2em] text-[#E6C587]">
                  Adenta • Accra, Ghana
                </p>
              </div>
            </div>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EED0C2]/80">
              {BRAND_INFO.tagline}. Crafted fresh in Adenta for birthdays,
              graduations, weddings, traditional engagements, and corporate
              catering across Greater Accra.
            </p>

            {/* One-Tap WhatsApp & Call Actions */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={BRAND_INFO.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#A83B57] px-4 py-2.5 text-xs font-semibold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#C65370]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp 024 652 1157</span>
              </a>
              <a
                href="tel:+233246521157"
                className="inline-flex items-center gap-2 rounded-full border border-[#E6C587]/40 bg-[#3A2117] px-4 py-2.5 text-xs font-semibold text-[#E6C587] transition-all hover:-translate-y-0.5 hover:bg-[#E6C587] hover:text-[#2C1810]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>Call Line</span>
              </a>
            </div>
          </div>

          {/* Quick Category Triggers */}
          <div className="md:col-span-3">
            <h3 className="font-display text-2xl font-bold text-[#E6C587]">
              Quick Categories
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#EED0C2]/85">
              {quickCategories.map((category) => (
                <li key={category.id}>
                  <button
                    type="button"
                    onClick={() =>
                      onJumpToCategory(category.id as ProductCategory)
                    }
                    className="group inline-flex cursor-pointer items-center gap-1.5 text-left transition-colors hover:text-[#E6C587]"
                  >
                    <span>{category.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Smooth Section Links */}
          <div className="md:col-span-2">
            <h3 className="font-display text-2xl font-bold text-[#E6C587]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#EED0C2]/85">
              {SECTION_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onScrollToSection(link.id)}
                    className="cursor-pointer text-left transition-colors hover:text-[#E6C587]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Location, Hours & Local Persistence Card */}
          <div className="md:col-span-3">
            <h3 className="font-display text-2xl font-bold text-[#E6C587]">
              Kitchen &amp; Hours
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs text-[#EED0C2]/88">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B54]" />
                <span>{BRAND_INFO.location}</span>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C89B54]" />
                <span>{BRAND_INFO.hours}</span>
              </li>
            </ul>

            <div className="mt-4 space-y-1.5 rounded-2xl border border-[#E6C587]/20 bg-[#3A2117]/75 p-3.5 text-[11px] text-[#EED0C2]/85">
              <p className="flex items-center gap-1.5 font-semibold text-[#FAF5EE]">
                <Database className="h-3.5 w-3.5 text-[#E6C587]" />
                Local-First Storefront
              </p>
              <p>
                Bag, favorites, custom quotes &amp; order drafts save cleanly in
                browser <code className="text-[#E6C587]">localStorage</code>.
              </p>
              <p className="flex items-center gap-1.5 pt-0.5 text-[#C89B54]">
                <Sparkles className="h-3 w-3" />
                {CATALOG_MEDIA_STATS.imageCount} photos &amp;{' '}
                {CATALOG_MEDIA_STATS.videoCount} videos indexed
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E6C587]/18 pt-6 text-xs text-[#EED0C2]/65 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p>
            Prices in Ghanaian Cedis (GHS / GH₵) · Adenta, Accra · 024 652 1157
          </p>
        </div>
      </div>
    </footer>
  );
}
