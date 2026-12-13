import {
  ArrowUpDown,
  Camera,
  Heart,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { CATALOG_CATEGORIES, getCategoryLabel } from '../data/catalog';
import { useStore } from '../hooks/useStore';
import { ProductCard } from './ProductCard';
import type { Product, ProductCategory } from '../types/store';

type SortOption = 'featured' | 'category' | 'price-asc' | 'price-desc';
type PriceTierFilter = 'all' | 'under-150' | '150-700' | 'over-700';

const PRICE_TIER_OPTIONS: { id: PriceTierFilter; label: string }[] = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-150', label: 'Under GH₵ 150' },
  { id: '150-700', label: 'GH₵ 150 – 700' },
  { id: 'over-700', label: 'GH₵ 700+' },
];

const CATEGORY_ORDER: Record<ProductCategory, number> = {
  'celebration-birthday': 1,
  'graduation-event': 2,
  'loaves-parfaits': 3,
  'pastries-cookies': 4,
  'wedding-tiered': 5,
};

interface CatalogSectionProps {
  activeCategory: 'all' | ProductCategory;
  onSelectCategory: (category: 'all' | ProductCategory) => void;
  onInspectProduct: (product: Product) => void;
  onCustomizeWedding: (product: Product) => void;
}

export function CatalogSection({
  activeCategory,
  onSelectCategory,
  onInspectProduct,
  onCustomizeWedding,
}: CatalogSectionProps) {
  const { products, favorites } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [priceTier, setPriceTier] = useState<PriceTierFilter>('all');
  const [onlyFavorites, setOnlyFavorites] = useState(false);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: products.length };
    products.forEach((product) => {
      counts[product.category] = (counts[product.category] ?? 0) + 1;
    });
    return counts;
  }, [products]);

  const hasActiveFilters =
    activeCategory !== 'all' ||
    searchQuery.trim() !== '' ||
    priceTier !== 'all' ||
    onlyFavorites;

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (onlyFavorites && !favorites.includes(product.id)) {
        return false;
      }
      if (priceTier === 'under-150' && product.priceGhs >= 150) {
        return false;
      }
      if (
        priceTier === '150-700' &&
        (product.priceGhs < 150 || product.priceGhs > 700)
      ) {
        return false;
      }
      if (priceTier === 'over-700' && product.priceGhs <= 700) {
        return false;
      }
      if (!query) return true;

      const categoryName = getCategoryLabel(product.category).toLowerCase();
      return (
        product.name.toLowerCase().includes(query) ||
        product.subtitle.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        categoryName.includes(query) ||
        product.flavors.some((f) => f.toLowerCase().includes(query)) ||
        product.tags.some((t) => t.toLowerCase().includes(query))
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.priceGhs - b.priceGhs);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.priceGhs - a.priceGhs);
    }
    if (sortBy === 'category') {
      return [...list].sort(
        (a, b) =>
          CATEGORY_ORDER[a.category] - CATEGORY_ORDER[b.category] ||
          a.priceGhs - b.priceGhs
      );
    }
    return [...list].sort(
      (a, b) => Number(b.featured) - Number(a.featured)
    );
  }, [
    products,
    activeCategory,
    onlyFavorites,
    favorites,
    priceTier,
    searchQuery,
    sortBy,
  ]);

  const weddingProducts = useMemo(
    () => products.filter((item) => item.category === 'wedding-tiered'),
    [products]
  );

  const activeCategoryMeta = CATALOG_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  const resetAllFilters = () => {
    setSearchQuery('');
    setPriceTier('all');
    setOnlyFavorites(false);
    setSortBy('featured');
    onSelectCategory('all');
  };

  return (
    <section id="catalog" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A83B57]">
              <Sparkles className="h-3.5 w-3.5 text-[#C89B54]" />
              {activeCategoryMeta?.accentNote ?? 'Interactive Bakery Catalog'}
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#2C1810] sm:text-5xl">
              {activeCategory === 'all'
                ? 'Fresh From Our Adenta Kitchen'
                : activeCategoryMeta?.label}
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#624336] sm:text-base">
              {activeCategoryMeta?.description}
            </p>
          </div>

          {/* Search, Sort & Favorites Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#966B2B]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search cakes, loaves, parfaits, pies..."
                className="w-full rounded-full border border-[#C89B54]/35 bg-[#FFFDF9] py-2.5 pl-10 pr-8 text-sm text-[#2C1810] placeholder:text-[#8E6F62] focus:border-[#A83B57] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer text-[#725042] hover:text-[#2C1810]"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="relative inline-flex items-center">
              <ArrowUpDown className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#966B2B]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort menu items"
                className="cursor-pointer appearance-none rounded-full border border-[#C89B54]/35 bg-[#FFFDF9] py-2.5 pl-8 pr-7 text-xs font-semibold text-[#2C1810] focus:border-[#A83B57] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="category">Sort: Category</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>

            <button
              type="button"
              onClick={() => setOnlyFavorites((prev) => !prev)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2.5 text-xs font-semibold transition-all ${
                onlyFavorites
                  ? 'border-[#A83B57] bg-[#A83B57] text-white shadow-xs'
                  : 'border-[#C89B54]/35 bg-[#FFFDF9] text-[#4A2B1F] hover:border-[#A83B57]/50'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${onlyFavorites ? 'fill-current' : ''}`}
              />
              <span>Saved ({favorites.length})</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2">
          {CATALOG_CATEGORIES.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => onSelectCategory(category.id)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#2C1810] text-[#FAF5EE] shadow-patisserie'
                    : 'border border-[#C89B54]/30 bg-[#FFFDF9] text-[#4A2B1F] hover:-translate-y-0.5 hover:border-[#A83B57]/45 hover:text-[#A83B57]'
                }`}
              >
                <span>{category.shortLabel}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? 'bg-[#A83B57] text-white'
                      : 'bg-[#FAF5EE] text-[#725042]'
                  }`}
                >
                  {categoryCounts[category.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Price Band Filter + Live Count Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#C89B54]/22 bg-[#FFFDF9]/80 px-4 py-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#725042]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#C89B54]" />
              Budget:
            </span>
            {PRICE_TIER_OPTIONS.map((option) => {
              const selected = priceTier === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setPriceTier(option.id)}
                  className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold transition-all ${
                    selected
                      ? 'bg-[#A83B57] text-white'
                      : 'bg-[#FAF5EE] text-[#5C3D30] hover:bg-[#F3E2D8]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 text-xs text-[#6B4A3D]">
            <span>
              Showing <strong className="text-[#2C1810]">{filteredProducts.length}</strong> of{' '}
              {products.length} items
            </span>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex cursor-pointer items-center gap-1 font-semibold text-[#A83B57] hover:underline"
              >
                <RotateCcw className="h-3 w-3" />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Dedicated Wedding Banner when viewing Wedding tab */}
        {activeCategory === 'wedding-tiered' && (
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-3xl border border-[#C89B54]/45 bg-gradient-to-r from-[#FFFDF9] via-[#F7EBE2] to-[#F3E2D8] p-5 shadow-xs sm:flex-row sm:items-center sm:p-6">
            <div className="flex items-start gap-3.5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2C1810] text-[#E6C587]">
                <Camera className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold text-[#2C1810]">
                  Wedding &amp; Tiered Cake Photo Slots Ready
                </h3>
                <p className="mt-1 text-sm text-[#5C3D30]">
                  These cards match our exact storefront aspect ratio and 3D
                  tilt framing. Drop wedding photos into{' '}
                  <code className="rounded bg-[#FFFDF9] px-1.5 py-0.5 font-mono text-xs text-[#A83B57]">
                    public/assets/cakes/
                  </code>{' '}
                  (e.g.,{' '}
                  <code className="rounded bg-[#FFFDF9] px-1.5 py-0.5 font-mono text-xs text-[#2C1810]">
                    wedding-ivory-2-tier.jpeg
                  </code>
                  ) and run <code className="font-mono text-xs">npm run scan:media</code>{' '}
                  to populate them with zero layout shift.
                </p>
              </div>
            </div>
            <a
              href="#custom-studio"
              className="shrink-0 rounded-full bg-[#A83B57] px-5 py-2.5 text-center text-xs font-semibold text-white shadow transition-colors hover:bg-[#C65370]"
            >
              Book Wedding Tasting
            </a>
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-9 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <div key={product.id} className="animate-fade-up">
                <ProductCard
                  product={product}
                  onInspect={onInspectProduct}
                  onCustomizeWedding={onCustomizeWedding}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-10 rounded-3xl border border-dashed border-[#C89B54]/50 bg-[#FFFDF9] p-12 text-center">
            <p className="font-display text-3xl font-bold text-[#2C1810]">
              No matching creations found
            </p>
            <p className="mt-2 text-sm text-[#6B4A3D]">
              Try clearing your search, price range, or favorites filter to view
              the full Jovisha menu.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 cursor-pointer rounded-full bg-[#2C1810] px-5 py-2.5 text-xs font-semibold text-[#FAF5EE]"
            >
              Show Full Menu
            </button>
          </div>
        )}

        {/* Dedicated Wedding & Tiered Cakes Showcase Band (Clean, unshifted placeholder cards) */}
        {activeCategory !== 'wedding-tiered' && weddingProducts.length > 0 && (
          <div
            id="wedding-collection"
            className="mt-20 rounded-[2.25rem] border border-[#C89B54]/35 bg-gradient-to-br from-[#FFFDF9] via-[#FAF2E8] to-[#F3E2D8] p-6 shadow-patisserie sm:p-10"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#966B2B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#A83B57]" />
                  Bridal &amp; Traditional Engagement Collection
                </p>
                <h3 className="mt-1.5 font-display text-3xl font-bold text-[#2C1810] sm:text-4xl">
                  Wedding &amp; Tiered Cakes
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm text-[#5C3D30]">
                  Dedicated multi-tier collection with clean, photo-ready cards
                  so your upcoming bridal photography plugs straight in without
                  altering layout geometry.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectCategory('wedding-tiered')}
                className="shrink-0 cursor-pointer rounded-full border border-[#2C1810]/20 bg-[#FFFDF9] px-5 py-2.5 text-xs font-semibold text-[#2C1810] transition-colors hover:bg-[#2C1810] hover:text-[#FAF5EE]"
              >
                Filter Wedding Category ({weddingProducts.length})
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {weddingProducts.map((weddingProduct) => (
                <ProductCard
                  key={weddingProduct.id}
                  product={weddingProduct}
                  onInspect={onInspectProduct}
                  onCustomizeWedding={onCustomizeWedding}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
