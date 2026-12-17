import {
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShoppingBag,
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
  { id: 'catalog', label: 'Menu' },
  { id: 'wedding-collection', label: 'Wedding' },
  { id: 'kitchen-reels', label: 'Reels' },
  { id: 'custom-studio', label: 'Custom Cake' },
  { id: 'our-craft', label: 'Our Craft' },
  { id: 'ordering-guide', label: 'Delivery' },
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

  const handleCategoryClick = (category: ProductCategory) => {
    setMobileMenuOpen(false);
    onJumpToCategory(category);
  };

  const quickCategories = CATALOG_CATEGORIES.filter((c) => c.id !== 'all');

  return (
    <header className="sticky top-0 z-40">
      {/* Slim Top Announcement Bar */}
      <div className="bg-[#2C1810] px-4 py-1.5 text-[11px] font-medium text-[#DCEEFB]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 sm:justify-between">
          <p className="inline-flex items-center gap-1.5 text-white/90">
            <MapPin className="h-3 w-3 text-[#E6C587]" />
            <span>Adenta, Accra · Fresh Daily Cakes, Parfaits &amp; Pastries</span>
          </p>
          <a
            href={BRAND_INFO.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-[#E6C587] transition-colors hover:text-white"
          >
            <MessageCircle className="h-3 w-3" />
            <span>WhatsApp Order Line: 024 6521157</span>
          </a>
        </div>
      </div>

      {/* Clean Single-Row Main Header */}
      <div className="border-b border-[#C6E2F7] bg-[#FFFFFF]/92 backdrop-blur-xl shadow-[0_6px_24px_-12px_rgba(44,24,16,0.14)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Brand Crest & Name */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileMenuOpen(false);
              onSelectSection('top');
            }}
            className="group flex shrink-0 items-center gap-2.5 sm:gap-3"
          >
            <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-[#FFFFFF] p-0.5 ring-2 ring-[#C89B54] shadow-gold-glow transition-transform duration-300 group-hover:scale-105 sm:h-11 sm:w-11">
              <img
                src={BRAND_INFO.logoSrc}
                alt="Jovisha Catering Services crest logo"
                className="h-full w-full rounded-full object-cover"
              />
            </div>
            <div className="leading-tight">
              <span className="block font-display text-xl font-bold tracking-tight text-[#2C1810] sm:text-2xl">
                Jovisha Catering Services
              </span>
              <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-[#966B2B] sm:block">
                Adenta · Accra
              </span>
            </div>
          </a>

          {/* Concise Single-Row Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-5 text-sm font-medium text-[#4A2B1F] lg:flex xl:gap-7"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`relative cursor-pointer py-1 transition-colors ${
                    isActive
                      ? 'font-semibold text-[#A83B57]'
                      : 'text-[#4A2B1F] hover:text-[#A83B57]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#C89B54] to-[#A83B57] transition-all duration-300 ${
                      isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Bag Button & Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Open shopping bag with ${bagCount} items`}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#2C1810] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#43251A] sm:text-sm ${
                bagPulse ? 'scale-105 ring-4 ring-[#C89B54]/45' : ''
              }`}
            >
              <ShoppingBag className="h-4 w-4 text-[#E6C587]" />
              <span>Bag ({bagCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-expanded={mobileMenuOpen}
              aria-label={
                mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#C6E2F7] bg-[#DCEEFB]/60 text-[#2C1810] transition-colors hover:bg-[#DCEEFB] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="animate-fade-up border-b border-[#C6E2F7] bg-[#FFFFFF]/98 px-4 pb-4 pt-3 shadow-xl backdrop-blur-xl lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  className={`cursor-pointer rounded-xl border px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    isActive
                      ? 'border-[#C89B54] bg-[#2C1810] text-[#E6C587]'
                      : 'border-[#C6E2F7] bg-[#DCEEFB]/55 text-[#2C1810]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5 border-t border-[#C6E2F7] pt-3">
            {quickCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() =>
                  handleCategoryClick(category.id as ProductCategory)
                }
                className="cursor-pointer rounded-full bg-[#DCEEFB]/80 px-3 py-1 text-[11px] font-semibold text-[#2C1810] ring-1 ring-[#C6E2F7]"
              >
                {category.shortLabel}
              </button>
            ))}
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={BRAND_INFO.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#A83B57] py-2 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href="tel:+233246521157"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C6E2F7] bg-[#DCEEFB]/60 py-2 text-xs font-semibold text-[#2C1810]"
            >
              <Phone className="h-3.5 w-3.5 text-[#966B2B]" />
              <span>024 6521157</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
