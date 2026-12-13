import {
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
import type { ProductCategory } from '../types/store';

interface NavbarProps {
  activeSection: string;
  onSelectSection: (sectionId: string) => void;
  onJumpToCategory: (category: ProductCategory) => void;
}

const NAV_LINKS = [
  { id: 'catalog', label: 'MENU' },
  { id: 'wedding-collection', label: 'WEDDING & TIERED' },
  { id: 'kitchen-reels', label: 'REELS' },
  { id: 'custom-studio', label: 'CUSTOM STUDIO' },
  { id: 'our-craft', label: 'OUR CRAFT' },
  { id: 'ordering-guide', label: 'ORDER GUIDE' },
];

export function Navbar({
  activeSection,
  onSelectSection,
  onJumpToCategory,
}: NavbarProps) {
  const { bagCount, lastAddedAt, setIsBagOpen } = useStore();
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
    onSelectSection(sectionId);
  };

  const handleOrderNow = () => {
    setMobileMenuOpen(false);
    if (bagCount > 0) {
      setIsBagOpen(true);
    } else {
      onSelectSection('custom-studio');
    }
  };

  const handleCategoryClick = (category: ProductCategory) => {
    setMobileMenuOpen(false);
    onJumpToCategory(category);
  };

  const quickCategories = CATALOG_CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <header className="pointer-events-none sticky top-0 z-40 px-3 pb-3 pt-4 sm:px-6 sm:pt-5 lg:px-8">
      {/* Centered Floating Dark Cocoa Bar (overflow-visible so crest overhangs top & bottom) */}
      <div className="pointer-events-auto relative mx-auto max-w-7xl overflow-visible rounded-2xl border border-[#C89B54]/35 bg-[#2C1810]/95 shadow-[0_14px_38px_-10px_rgba(44,24,16,0.45),0_2px_10px_rgba(44,24,16,0.22)] backdrop-blur-xl">
        {/* Subtle inner glass sheen rim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-b from-white/[0.08] via-transparent to-black/[0.14]"
        />

        <div className="relative flex items-center justify-between gap-3 px-3.5 py-2.5 sm:px-5 sm:py-3">
          {/* Far Left: Overhanging Circular Logo Medallion + Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onSelectSection('top');
            }}
            className="group flex shrink-0 items-center gap-3 sm:gap-3.5"
          >
            <div className="relative -my-4 h-16 w-16 shrink-0 rounded-full bg-gradient-to-tr from-[#A83B57] via-[#C89B54] to-[#E6C587] p-[3px] shadow-[0_10px_26px_-4px_rgba(44,24,16,0.55),0_0_18px_rgba(200,155,84,0.4)] ring-4 ring-[#C89B54]/85 transition-transform duration-300 group-hover:scale-105 sm:-my-5 sm:h-20 sm:w-20">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#FFFFFF]">
                <img
                  src={BRAND_INFO.logoSrc}
                  alt={`${BRAND_INFO.name} crest logo`}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="leading-tight">
              <span className="block font-display text-lg font-bold uppercase tracking-[0.1em] text-white sm:text-xl xl:text-[1.35rem]">
                JOVISHA CATERING
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6C587] sm:text-[11px]">
                ADENTA • ACCRA
              </span>
            </div>
          </a>

          {/* Center: Uppercase Tracked Navigation Links with Glowing Gold-to-Rose Active Underline */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center justify-center gap-4 lg:flex xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative cursor-pointer py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors xl:text-xs ${
                    isActive
                      ? 'text-[#C89B54]'
                      : 'text-white/90 hover:text-[#E6C587]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#C89B54] via-[#E6C587] to-[#A83B57] transition-all duration-300 ${
                      isActive
                        ? 'scale-x-100 opacity-100 shadow-[0_0_10px_rgba(200,155,84,0.85)]'
                        : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Far Right: Translucent Bag Pill + Berry Rose ORDER NOW Pill + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Open shopping bag with ${bagCount} items`}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/22 bg-white/10 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-[#C89B54]/70 hover:bg-white/16 sm:px-3.5 ${
                bagPulse
                  ? 'scale-105 border-[#E6C587] bg-white/20 ring-2 ring-[#C89B54]/60'
                  : ''
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 text-[#E6C587]" />
              <span>Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={handleOrderNow}
              title="Order custom cake or checkout via WhatsApp (024 6521157)"
              className="gold-shimmer-line relative hidden cursor-pointer items-center gap-1.5 overflow-hidden rounded-full bg-[#A83B57] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-[0_6px_18px_-4px_rgba(168,59,87,0.65)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#C65370] sm:inline-flex"
            >
              <span>ORDER NOW</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/22 bg-white/10 text-white transition-colors hover:bg-[#A83B57] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4.5 w-4.5" />
              ) : (
                <Menu className="h-4.5 w-4.5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Floating Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto animate-fade-up mx-auto mt-4 max-w-7xl rounded-2xl border border-[#C6E2F7] bg-[#FFFFFF]/98 p-4 shadow-2xl backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-left text-[11px] font-bold uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'border-[#C89B54] bg-[#2C1810] text-[#E6C587]'
                      : 'border-[#C6E2F7] bg-[#DCEEFB]/65 text-[#2C1810] hover:border-[#A83B57] hover:text-[#A83B57]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A83B57]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-3.5 border-t border-[#C6E2F7] pt-3">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#966B2B]">
              <Sparkles className="h-3 w-3 text-[#A83B57]" />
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
                  className="cursor-pointer rounded-full bg-[#DCEEFB]/80 px-3 py-1.5 text-[11px] font-semibold text-[#2C1810] ring-1 ring-[#C6E2F7] hover:bg-[#2C1810] hover:text-white"
                >
                  {category.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleOrderNow}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#A83B57] py-2.5 text-xs font-bold uppercase tracking-[0.1em] text-white"
            >
              <span>ORDER NOW</span>
            </button>
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#2C1810] py-2.5 text-xs font-semibold text-[#E6C587]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>024 6521157</span>
            </a>
          </div>

          <a
            href="tel:+233246521157"
            className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#C6E2F7] bg-[#DCEEFB]/65 py-2 text-xs font-semibold text-[#2C1810]"
          >
            <Phone className="h-3.5 w-3.5 text-[#966B2B]" />
            <span>Call Order Line · 024 652 1157</span>
          </a>
        </div>
      )}
    </header>
  );
}
