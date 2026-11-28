import React, { useState, useEffect } from 'react';
import { ShoppingBag, Check, ZoomIn } from 'lucide-react';
import { Language, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Colorway } from '../data/themes';

interface ProductCardProps {
  product: Product;
  lang: Language;
  colorway: Colorway;
  isDark?: boolean;
  onAddToCart: (product: Product, size: string, color: string) => void;
  onOpenZoom: (product: Product, imageIndex: number, colorHex: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  lang,
  colorway,
  isDark = true,
  onAddToCart,
  onOpenZoom,
}) => {
  const t = TRANSLATIONS[lang];
  const galleryImages =
    product.images && product.images.length > 0 ? product.images : [product.image];

  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'M');
  const [selectedColorHex, setSelectedColorHex] = useState<string>(
    product.colors[0]?.hex || '#09090b'
  );
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [isColorPinned, setIsColorPinned] = useState<boolean>(false);
  const [isAddedRecently, setIsAddedRecently] = useState<boolean>(false);
  const [imageError, setImageError] = useState<boolean>(false);

  // Smooth continuous sliding for Moncler Vest & Nike Running Division Spider products
  useEffect(() => {
    if (!product.autoSwitchImages || galleryImages.length <= 1 || isColorPinned) {
      return;
    }

    const intervalMs = product.colors.length > 1 ? 4000 : 3200;
    const timer = window.setInterval(() => {
      setActiveImageIndex((prev) => {
        const nextIdx = (prev + 1) % galleryImages.length;
        const nextImg = galleryImages[nextIdx];
        const matchingColor = product.colors.find((c) => c.image === nextImg);
        if (matchingColor) {
          setSelectedColorHex(matchingColor.hex);
        }
        return nextIdx;
      });
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [product.autoSwitchImages, product.colors, galleryImages, isColorPinned]);

  const handleSelectColor = (hex: string, colorImage?: string) => {
    setSelectedColorHex(hex);
    setIsColorPinned(true);
    if (colorImage) {
      const idx = galleryImages.indexOf(colorImage);
      if (idx !== -1) {
        setActiveImageIndex(idx);
      }
    }
  };

  const handleSelectDot = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setActiveImageIndex(idx);
    if (product.colors.length > 1) {
      setIsColorPinned(true);
      const img = galleryImages[idx];
      const matchingColor = product.colors.find((c) => c.image === img);
      if (matchingColor) {
        setSelectedColorHex(matchingColor.hex);
      }
    }
  };

  const handleQuickAdd = () => {
    onAddToCart(product, selectedSize, selectedColorHex);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1500);
  };

  const activeColorObj =
    product.colors.find((c) => c.hex === selectedColorHex) || product.colors[0];

  return (
    <article
      className={`group relative flex flex-col rounded-xl overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl ${
        isDark
          ? 'bg-[#0c0d11] hover:bg-[#111319] border border-white/[0.08] hover:border-white/[0.2] hover:shadow-black/60'
          : 'bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 shadow-sm hover:shadow-zinc-300/50'
      }`}
    >
      {/* Seamless Pure-White Edge-to-Edge Showcase (Click to Zoom & Inspect Angles) */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenZoom(product, activeImageIndex, selectedColorHex)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenZoom(product, activeImageIndex, selectedColorHex);
          }
        }}
        aria-label={`${product.name} — ${t.productModal.tapToZoom}`}
        className={`relative aspect-square w-full bg-white overflow-hidden cursor-zoom-in border-b ${
          isDark ? 'border-white/[0.06]' : 'border-zinc-100'
        }`}
      >
        {!imageError ? (
          galleryImages.length > 1 ? (
            <div
              dir="ltr"
              className="flex w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: `translate3d(-${activeImageIndex * 100}%, 0, 0)`,
              }}
            >
              {galleryImages.map((imgSrc, idx) => (
                <div
                  key={`${product.id}-slide-${idx}`}
                  className="w-full h-full shrink-0"
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} ${idx + 1}`}
                    onError={() => setImageError(true)}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
                  />
                </div>
              ))}
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.name}
              onError={() => setImageError(true)}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-contain object-center group-hover:scale-[1.03] transition-transform duration-300 ease-out"
            />
          )
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-200 text-zinc-600 p-3 text-center">
            <span className="font-display font-bold text-xs sm:text-base text-zinc-800 line-clamp-2">
              {product.name}
            </span>
            <span
              className="text-[11px] mt-1 font-semibold"
              style={{ color: colorway.dotColor }}
            >
              Casawi Running
            </span>
          </div>
        )}

        {/* Subtle Zoom Affordance Icon */}
        <span
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-zinc-950/65 text-white flex items-center justify-center opacity-75 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200 shadow-sm pointer-events-none"
          aria-hidden="true"
        >
          <ZoomIn className="w-3.5 h-3.5" />
        </span>

        {/* Angle / Variant Switcher Dots when Multiple Photos Exist */}
        {galleryImages.length > 1 && (
          <div
            className="absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-1 rounded-full bg-zinc-950/65 backdrop-blur-xs"
            onClick={(e) => e.stopPropagation()}
          >
            {galleryImages.map((_, idx) => {
              const isDotActive = idx === activeImageIndex;
              return (
                <button
                  key={`${product.id}-dot-${idx}`}
                  type="button"
                  onClick={(e) => handleSelectDot(e, idx)}
                  aria-label={`${t.productModal.angleLabel} ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    isDotActive ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              );
            })}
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
            <span className="hidden sm:inline text-[11px] font-mono shrink-0">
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

        {/* Direct Color + Size Selection & Quick Add */}
        <div
          className={`pt-2 sm:pt-3 border-t space-y-2 sm:space-y-2.5 ${
            isDark ? 'border-white/[0.08]' : 'border-zinc-200'
          }`}
        >
          {/* Color Selector (shown on multi-color listings: Moncler Vest & Nike Dri-FIT Vest) */}
          {product.colors.length > 1 && (
            <div className="flex flex-wrap items-center gap-1.5">
              {product.colors.map((colorOpt) => {
                const isColorSelected = selectedColorHex === colorOpt.hex;
                return (
                  <button
                    key={colorOpt.hex}
                    type="button"
                    onClick={() => handleSelectColor(colorOpt.hex, colorOpt.image)}
                    className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-[11px] font-semibold flex items-center gap-1 border transition-all cursor-pointer ${
                      isColorSelected
                        ? 'border-[#2563EB] bg-[#2563EB]/15 text-[#2563EB]'
                        : isDark
                          ? 'border-white/[0.08] bg-white/[0.04] text-zinc-300 hover:border-white/25'
                          : 'border-zinc-200 bg-zinc-100 text-zinc-700 hover:border-zinc-300'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                      style={{ backgroundColor: colorOpt.hex }}
                    />
                    <span className="truncate">{colorOpt.name[lang]}</span>
                  </button>
                );
              })}
            </div>
          )}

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
                <span className="truncate">
                  {t.catalog.addToCart}
                  {product.colors.length > 1 && activeColorObj
                    ? ` · ${activeColorObj.name[lang]}`
                    : ''}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
