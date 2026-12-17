import { useMemo } from 'react';
import { CATALOG_CATEGORIES } from '../data/catalog';
import { useStore } from '../hooks/useStore';
import { ProductCard } from './ProductCard';
import type { Product, ProductCategory } from '../types/store';

interface CatalogSectionProps {
  activeCategory: 'all' | ProductCategory;
  onSelectCategory: (category: 'all' | ProductCategory) => void;
  onInspectProduct: (product: Product) => void;
}

export function CatalogSection({
  activeCategory,
  onSelectCategory,
  onInspectProduct,
}: CatalogSectionProps) {
  const { products } = useStore();

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((product) => product.category === activeCategory);
  }, [products, activeCategory]);

  return (
    <section id="catalog" className="py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Clean Minimal Header + Category Tabs */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#966B2B]">
              Signature Menu
            </p>
            <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-[#2C1810] sm:text-5xl">
              Fresh From Our Kitchen
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Product Categories"
            className="flex flex-wrap gap-2"
          >
            {CATALOG_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#2C1810] text-white shadow-sm'
                      : 'border border-[#C6E2F7] bg-[#FFFFFF] text-[#4A2B1F] hover:border-[#C89B54] hover:text-[#A83B57]'
                  }`}
                >
                  {category.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean 4-Column Product Grid */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={onInspectProduct}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
