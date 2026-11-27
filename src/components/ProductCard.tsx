import React, { useState } from 'react';
import { ShoppingBag, Check } from 'lucide-react';
import { Language, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Colorway } from '../data/themes';

interface ProductCardProps {
  product: Product;
  lang: Language;
  colorway: Colorway;
  isDark?: boolean;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  colorway,
  isDark = true,
  onAddToCart,
}) => {
  const t = TRANSLATIONS[lang];
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [isAddedRecently, setIsAddedRecently] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  const handleQuickAdd = () => {
    const defaultColor = product.colors[0]?.hex || '#000000';
    onAddToCart(product, selectedSize, defaultColor);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1500);
  };

  return (
    <article
      className={`group relative flex flex-col rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${
        isDark
          ? 'bg-[#0c0d11] hover:bg-[#111319] border border-white/[0.08] hover:border-white/[0.2] hover:shadow-black/60'
          : 'bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 shadow-sm hover:shadow-zinc-300/50'
      }`}
    >
      {/* Full Uncropped Product Image Showcase */}
      <div className="relative aspect-square w-full bg-[#f5f5f7] overflow-hidden flex items-center justify-center p-2 sm:p-4">
        {!imageError ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-300 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-200 text-zinc-600 p-3 text-center">
            <span className="font-display font-bold text-xs sm:text-base text-zinc-800 line-clamp-2">
              {product.name}
            </span>
            <span className="text-[11px] mt-1 font-semibold" style={{ color: colorway.dotColor }}>
              Casawi Running
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="p-2.5 sm:p-5 flex flex-col flex-1 justify-between gap-2 sm:gap-3">
        <div>
          {/* Brand & Stock Status (Clean unboxed metadata) */}
          <div
            className={`flex items-center justify-between gap-1 text-[10px] sm:text-xs mb-1 ${
              isDark ? 'text-zinc-400' : 'text-zinc-500'
            }`}
          >
            <span className="font-mono uppercase tracking-wider font-semibold truncate">
              {product.brand}
            </span>
            <span className="hidden xs:inline sm:inline text-[10px] sm:text-[11px] font-mono shrink-0">
              {t.catalog.inStock}
            </span>
          </div>

          {/* Product Title */}
          <h3
            className={`text-xs sm:text-base font-bold leading-snug line-clamp-2 min-h-[2rem] sm:min-h-[2.75rem] font-display tracking-tight ${
              isDark ? 'text-white' : 'text-zinc-950'
            }`}
          >
            {product.name}
          </h3>

          {/* Price in MAD (Tabular Figures) */}
          <div className="flex items-baseline gap-1.5 mt-1.5 sm:mt-2">
            <span
              className={`text-sm sm:text-xl font-extrabold font-mono tabular-nums ${
                isDark ? 'text-white' : 'text-zinc-950'
              }`}
            >
              {product.priceMAD.toLocaleString()}{' '}
              <span
                className={`text-[10px] sm:text-xs font-sans font-semibold ${
                  isDark ? 'text-zinc-400' : 'text-zinc-500'
                }`}
              >
                {t.catalog.priceMAD}
              </span>
            </span>
            {product.originalPriceMAD && (
              <span className="text-[10px] sm:text-xs text-zinc-400 line-through font-mono tabular-nums">
                {product.originalPriceMAD.toLocaleString()} {t.catalog.priceMAD}
              </span>
            )}
          </div>
        </div>

        {/* Direct Size Selection & Quick Add */}
        <div
          className={`pt-2 sm:pt-3 border-t space-y-2 sm:space-y-2.5 ${
            isDark ? 'border-white/[0.08]' : 'border-zinc-200'
          }`}
        >
          {/* Size Selector (wraps cleanly on 2-column mobile screens) */}
          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
            {product.sizes.map((size) => {
              const isSelected = selectedSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`min-w-[26px] sm:min-w-8 h-6.5 sm:h-8 px-1.5 sm:px-2 text-[10px] sm:text-xs font-mono font-bold rounded-md flex items-center justify-center transition-all cursor-pointer ${
                    isSelected
                      ? 'text-white border'
                      : isDark
                        ? 'bg-white/[0.05] text-zinc-300 hover:text-white hover:bg-white/[0.1] border border-transparent'
                        : 'bg-zinc-100 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-200 border border-transparent'
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: colorway.accent,
                          color: colorway.accentText,
                          borderColor: colorway.accent,
                        }
                      : {}
                  }
                  title={`Taille ${size}`}
                >
                  {size}
                </button>
              );
            })}
          </div>

          {/* Add to Cart Button */}
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-2 sm:py-2.5 px-2 sm:px-3 rounded-lg text-[11px] sm:text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5 sm:gap-2 transition-all cursor-pointer active:scale-95 whitespace-nowrap"
            style={
              isAddedRecently
                ? { backgroundColor: '#10B981', color: '#000000' }
                : {
                    backgroundColor: colorway.accent,
                    color: colorway.accentText,
                    boxShadow: `0 2px 10px ${colorway.glow}`,
                  }
            }
          >
            {isAddedRecently ? (
              <>
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3] shrink-0" />
                <span className="truncate">{t.catalog.addedToCart}</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                <span className="truncate">{t.catalog.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
