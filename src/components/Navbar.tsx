import {
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_INFO, CATALOG_CATEGORIES } from '../data/catalog';
import { useStore } from '../hooks/useStore';
import { calculateBagSubtotal, formatGhsCompact } from '../utils/format';
import type { ProductCategory } from '../types/store';

interface NavbarProps {
  onJumpToCategory: (category: ProductCategory) => void;
  onScrollToSection: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'catalog', label: 'Menu' },
  { id: 'wedding-collection', label: 'Wedding & Tiered', highlight: true },
  { id: 'kitchen-reels', label: 'Reels' },
  { id: 'custom-studio', label: 'Custom Studio' },
  { id: 'our-craft', label: 'Our Craft' },
  { id: 'ordering-guide', label: 'Order Guide' },
];

export function Navbar({
  onJumpToCategory,
  onScrollToSection,
}: NavbarProps) {
  const { bag, bagCount, lastAddedAt, setIsBagOpen } = useStore();
  const subtotal = calculateBagSubtotal(bag);
  const [bagPulse, setBagPulse] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!lastAddedAt) return;
    setBagPulse(true);
    const timer = window.setTimeout(() => setBagPulse(false), 650);
    return () => window.clearTimeout(timer);
  }, [lastAddedAt]);

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    if (sectionId === 'wedding-collection') {
      onJumpToCategory('wedding-tiered');
      return;
    }
    onScrollToSection(sectionId);
  };

  const handleCategoryClick = (category: ProductCategory) => {
    setMobileMenuOpen(false);
    onJumpToCategory(category);
  };

  const quickCategories = CATALOG_CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <header className="sticky top-0 z-40 border-b border-[#C89B54]/25 bg-[#FAF5EE]/92 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* Brand Identity with Pinkish-Gold Crest Logo */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="group flex items-center gap-3"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-[#EED0C2] ring-2 ring-[#C89B54]/70 shadow-gold-glow transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
            <img
              src={BRAND_INFO.logoSrc}
              alt={`${BRAND_INFO.name} crest logo`}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold tracking-tight text-[#2C1810]">
                Jovisha
              </span>
              <span className="hidden rounded-full bg-[#F7E0E6] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#A83B57] xl:inline-block">
                Patisserie &amp; Catering
              </span>
            </div>
            <p className="flex items-center gap-1 text-[11px] text-[#6B4A3D]">
              <MapPin className="h-3 w-3 text-[#C89B54]" />
              Adenta, Accra
            </p>
          </div>
        </a>

        {/* Primary Desktop Navigation */}
        <nav
          aria-label="Storefront Navigation"
          className="hidden items-center gap-5 text-sm font-medium text-[#4A2B1F] lg:flex"
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="inline-flex cursor-pointer items-center gap-1 transition-colors hover:text-[#A83B57]"
            >
              {link.highlight && (
                <Sparkles className="h-3.5 w-3.5 text-[#C89B54]" />
              )}
              <span>{link.label}</span>
            </button>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <a
            href="tel:+233246521157"
            aria-label="Call Jovisha Catering Services on 024 652 1157"
            className="hidden h-10 w-10 items-center justify-center rounded-full border border-[#C89B54]/45 bg-[#FFFDF9] text-[#2C1810] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#A83B57]/50 hover:text-[#A83B57] sm:inline-flex"
            title="Call 024 652 1157"
          >
            <Phone className="h-4 w-4 text-[#C89B54]" />
          </a>

          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-[#C89B54]/45 bg-[#FFFDF9] px-3.5 py-2 text-xs font-semibold text-[#2C1810] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#A83B57]/50 hover:text-[#A83B57] md:inline-flex"
          >
            <MessageCircle className="h-4 w-4 text-[#A83B57]" />
            <span>024 652 1157</span>
          </a>

          <button
            type="button"
            onClick={() => setIsBagOpen(true)}
            className={`group relative inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2C1810] px-3.5 py-2.5 text-sm font-semibold text-[#FAF5EE] shadow-patisserie transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#43251A] sm:px-4 ${
              bagPulse ? 'scale-105 ring-4 ring-[#A83B57]/40' : ''
            }`}
            aria-label={`Open shopping bag with ${bagCount} items`}
          >
            <ShoppingBag className="h-4 w-4 text-[#E6C587] transition-transform duration-300 group-hover:scale-110" />
            <span className="hidden sm:inline">
              {bagCount > 0 ? formatGhsCompact(subtotal) : 'Bag'}
            </span>
            <span
              className={`flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A83B57] px-1.5 text-[11px] font-bold text-white transition-transform duration-300 ${
                bagPulse ? 'scale-125' : ''
              }`}
            >
              {bagCount}
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C89B54]/40 bg-[#FFFDF9] text-[#2C1810] transition-colors hover:bg-[#F3E2D8] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <div className="animate-fade-up border-t border-[#C89B54]/25 bg-[#FFFDF9] px-4 pb-5 pt-4 shadow-xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className="flex cursor-pointer items-center gap-1.5 rounded-2xl border border-[#C89B54]/25 bg-[#FAF5EE]/80 px-3.5 py-2.5 text-left text-xs font-semibold text-[#2C1810] transition-colors hover:border-[#A83B57] hover:text-[#A83B57]"
              >
                {link.highlight && (
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#C89B54]" />
                )}
                <span>{link.label}</span>
              </button>
            ))}
          </div>

          <div className="mt-4 border-t border-[#C89B54]/20 pt-3">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#966B2B]">
              Quick Category Jump
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {quickCategories.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  onClick={() =>
                    handleCategoryClick(category.id as ProductCategory)
                  }
                  className="cursor-pointer rounded-full bg-[#FAF5EE] px-3 py-1.5 text-[11px] font-semibold text-[#4A2B1F] ring-1 ring-[#C89B54]/30 hover:bg-[#2C1810] hover:text-[#FAF5EE]"
                >
                  {category.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#A83B57] py-2.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp Order</span>
            </a>
            <a
              href="tel:+233246521157"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C89B54]/45 bg-[#FAF5EE] py-2.5 text-xs font-semibold text-[#2C1810]"
            >
              <Phone className="h-3.5 w-3.5 text-[#966B2B]" />
              <span>Call 024 652 1157</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
