import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { CraftHeritageSection } from './components/CraftHeritageSection';
import { CustomCateringStudio } from './components/CustomCateringStudio';
import { Footer } from './components/Footer';
import { HeroStage3D } from './components/HeroStage3D';
import { Navbar } from './components/Navbar';
import { OrderingGuideSection } from './components/OrderingGuideSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ShoppingBagDrawer } from './components/ShoppingBagDrawer';
import { VideoReelsSection } from './components/VideoReelsSection';
import { BRAND_INFO } from './data/catalog';
import { StoreProvider, useStore } from './hooks/useStore';
import type { Product, ProductCategory } from './types/store';

const TRACKED_SECTIONS = [
  'catalog',
  'wedding-collection',
  'kitchen-reels',
  'custom-studio',
  'our-craft',
  'ordering-guide',
] as const;

function StorefrontContent() {
  const { toast, prefillCustomRequestFromProduct } = useStore();
  const [activeCategory, setActiveCategory] = useState<
    'all' | ProductCategory
  >('all');
  const [activeSection, setActiveSection] = useState<string>('catalog');
  const [inspectedState, setInspectedState] = useState<{
    product: Product;
    preferredMedia?: 'image' | 'video';
  } | null>(null);

  // Sync active navigation underline smoothly while scrolling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection(
          activeCategory === 'wedding-tiered' ? 'wedding-collection' : 'catalog'
        );
        return;
      }

      const scrollOffset = window.scrollY + 180;
      let current = activeCategory === 'wedding-tiered' ? 'wedding-collection' : 'catalog';

      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollOffset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeCategory]);

  const smoothScrollTo = useCallback((sectionId: string) => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (sectionId === 'top') {
      setActiveSection('catalog');
      window.scrollTo({ top: 0, behavior });
      return;
    }

    setActiveSection(sectionId);
    const target = document.getElementById(sectionId);
    target?.scrollIntoView({ behavior, block: 'start' });
  }, []);

  const handleInspectProduct = useCallback(
    (product: Product, preferredMedia?: 'image' | 'video') => {
      setInspectedState({ product, preferredMedia });
    },
    []
  );

  const handleCustomizeProduct = useCallback(
    (product: Product) => {
      prefillCustomRequestFromProduct(product);
      smoothScrollTo('custom-studio');
    },
    [prefillCustomRequestFromProduct, smoothScrollTo]
  );

  const handleJumpToCategory = useCallback(
    (category: ProductCategory) => {
      setActiveCategory(category);
      smoothScrollTo('catalog');
      if (category === 'wedding-tiered') {
        setActiveSection('wedding-collection');
      }
    },
    [smoothScrollTo]
  );

  return (
    <div className="bakery-mesh-bg min-h-screen text-[#2C1810]">
      <Navbar
        activeSection={activeSection}
        onSelectSection={smoothScrollTo}
        onJumpToCategory={handleJumpToCategory}
      />

      <main className="relative">
        <HeroStage3D
          onInspectProduct={handleInspectProduct}
          onJumpToCategory={handleJumpToCategory}
        />

        <div aria-hidden="true" className="golden-section-seam" />

        <CatalogSection
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onInspectProduct={handleInspectProduct}
          onCustomizeWedding={handleCustomizeProduct}
        />

        <div aria-hidden="true" className="golden-section-seam" />

        <VideoReelsSection onInspectProduct={handleInspectProduct} />

        <div aria-hidden="true" className="golden-section-seam" />

        <CustomCateringStudio />

        <div aria-hidden="true" className="golden-section-seam" />

        <CraftHeritageSection onJumpToCategory={handleJumpToCategory} />

        <div aria-hidden="true" className="golden-section-seam" />

        <OrderingGuideSection />
      </main>

      <Footer
        onJumpToCategory={handleJumpToCategory}
        onScrollToSection={smoothScrollTo}
      />

      <ProductDetailModal
        product={inspectedState?.product ?? null}
        initialMediaType={inspectedState?.preferredMedia}
        onClose={() => setInspectedState(null)}
        onCustomizeInStudio={handleCustomizeProduct}
      />

      <ShoppingBagDrawer />

      {/* Floating WhatsApp Concierge Pill */}
      <a
        href={BRAND_INFO.whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Jovisha Catering Services on WhatsApp (024 652 1157)"
        className="fixed bottom-4 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-[#A83B57] px-4 py-3 text-xs font-semibold text-white shadow-patisserie transition-all duration-300 hover:-translate-y-1 hover:bg-[#C65370] sm:bottom-5 sm:right-5"
      >
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">WhatsApp · 024 652 1157</span>
      </a>

      {/* Toast Feedback Banner */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-fade-up fixed bottom-16 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-center gap-2 rounded-full border border-[#E6C587]/45 bg-[#2C1810] px-5 py-3 text-center text-xs font-semibold text-white shadow-2xl sm:bottom-5 sm:w-auto"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E6C587]" />
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <StorefrontContent />
    </StoreProvider>
  );
}

export default App;
