import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Check,
  Move,
  Play,
  Pause,
} from 'lucide-react';
import { Language, Product } from '../types';
import { TRANSLATIONS } from '../data/translations';
import { Colorway } from '../data/themes';

interface ImageZoomModalProps {
  product: Product | null;
  initialImageIndex?: number;
  initialColorHex?: string;
  lang: Language;
  colorway: Colorway;
  isDark: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: string, color: string) => void;
}

export const ImageZoomModal: React.FC<ImageZoomModalProps> = ({
  product,
  initialImageIndex = 0,
  initialColorHex,
  lang,
  colorway,
  isDark,
  onClose,
  onAddToCart,
}) => {
  const t = TRANSLATIONS[lang];

  const galleryImages = product
    ? product.images && product.images.length > 0
      ? product.images
      : [product.image]
    : [];

  const [activeIndex, setActiveIndex] = useState<number>(initialImageIndex);
  const [selectedColorHex, setSelectedColorHex] = useState<string>(
    initialColorHex || product?.colors[0]?.hex || '#09090b'
  );
  const [selectedSize, setSelectedSize] = useState<string>(
    product?.sizes.find((s) => !product.soldOutSizes?.includes(s)) || product?.sizes[0] || 'M'
  );
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isAddedRecently, setIsAddedRecently] = useState<boolean>(false);
  const [isSliding, setIsSliding] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const dragOriginRef = useRef<{
    clientX: number;
    clientY: number;
    panX: number;
    panY: number;
    moved: boolean;
  } | null>(null);

  // Sync modal state whenever product opens or changes
  useEffect(() => {
    if (!product) return;
    const imgs =
      product.images && product.images.length > 0 ? product.images : [product.image];
    setActiveIndex(
      initialImageIndex >= 0 && initialImageIndex < imgs.length
        ? initialImageIndex
        : 0
    );
    const defaultAvailColor =
      product.colors.find((c) => c.inStock !== false) || product.colors[0];
    setSelectedColorHex(initialColorHex || defaultAvailColor?.hex || '#09090b');
    setSelectedSize(
      product.sizes.find((s) => !product.soldOutSizes?.includes(s)) || product.sizes[0] || 'M'
    );
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsAddedRecently(false);
    // Keep auto-sliding active when viewing multi-image products that auto-slide
    setIsSliding(Boolean(product.autoSwitchImages && imgs.length > 1));
  }, [product, initialImageIndex, initialColorHex]);

  // Smooth slideshow while viewing at 100% zoom
  useEffect(() => {
    if (!product || !isSliding || galleryImages.length <= 1 || zoom > 1 || isDragging) {
      return;
    }
    const intervalMs = product.autoSwitchIntervalMs ?? 3000;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const nextIdx = (prev + 1) % galleryImages.length;
        const imgUrl = galleryImages[nextIdx];
        const matchingColor = product.colors.find((c) => c.image === imgUrl);
        if (matchingColor) {
          setSelectedColorHex(matchingColor.hex);
        }
        return nextIdx;
      });
    }, intervalMs);
    return () => window.clearInterval(timer);
  }, [product, isSliding, galleryImages, zoom, isDragging]);

  const clampPan = useCallback(
    (nextX: number, nextY: number, currentZoom: number) => {
      if (currentZoom <= 1 || !stageRef.current) return { x: 0, y: 0 };
      const rect = stageRef.current.getBoundingClientRect();
      const maxX = ((rect.width * (currentZoom - 1)) / 2) * 0.95;
      const maxY = ((rect.height * (currentZoom - 1)) / 2) * 0.95;
      return {
        x: Math.max(-maxX, Math.min(maxX, nextX)),
        y: Math.max(-maxY, Math.min(maxY, nextY)),
      };
    },
    []
  );

  const handleResetZoom = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, []);

  const handleStepZoom = useCallback(
    (direction: 'in' | 'out') => {
      setZoom((prev) => {
        const next =
          direction === 'in'
            ? Math.min(3, Number((prev + 0.75).toFixed(2)))
            : Math.max(1, Number((prev - 0.75).toFixed(2)));
        if (next <= 1) {
          setPan({ x: 0, y: 0 });
        } else {
          setPan((currentPan) => clampPan(currentPan.x, currentPan.y, next));
        }
        return next;
      });
    },
    [clampPan]
  );

  const handleSelectImage = useCallback(
    (idx: number, pauseSlide: boolean = true) => {
      if (!product || galleryImages.length === 0) return;
      if (pauseSlide) setIsSliding(false);
      const safeIdx = (idx + galleryImages.length) % galleryImages.length;
      setActiveIndex(safeIdx);
      setZoom(1);
      setPan({ x: 0, y: 0 });

      const imgUrl = galleryImages[safeIdx];
      const matchingColor = product.colors.find((c) => c.image === imgUrl);
      if (matchingColor) {
        setSelectedColorHex(matchingColor.hex);
      }
    },
    [product, galleryImages]
  );

  // Keyboard navigation
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && galleryImages.length > 1) {
        handleSelectImage(activeIndex - 1);
      } else if (e.key === 'ArrowRight' && galleryImages.length > 1) {
        handleSelectImage(activeIndex + 1);
      } else if (e.key === '+' || e.key === '=') {
        handleStepZoom('in');
      } else if (e.key === '-') {
        handleStepZoom('out');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, activeIndex, galleryImages.length, onClose, handleSelectImage, handleStepZoom]);

  if (!product) return null;

  const activeColorObj =
    product.colors.find((c) => c.hex === selectedColorHex) || product.colors[0];
  const isProductSoldOut = !product.inStock;
  const isSelectionUnavailable =
    isProductSoldOut || activeColorObj?.inStock === false;

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragOriginRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.clientX;
    const dy = e.clientY - dragOriginRef.current.clientY;
    if (Math.hypot(dx, dy) > 5) {
      dragOriginRef.current.moved = true;
    }
    if (zoom > 1) {
      setPan(
        clampPan(
          dragOriginRef.current.panX + dx,
          dragOriginRef.current.panY + dy,
          zoom
        )
      );
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragOriginRef.current) return;
    const wasMoved = dragOriginRef.current.moved;
    dragOriginRef.current = null;
    setIsDragging(false);

    if (!wasMoved) {
      if (zoom === 1 && stageRef.current) {
        const rect = stageRef.current.getBoundingClientRect();
        const relX = e.clientX - rect.left - rect.width / 2;
        const relY = e.clientY - rect.top - rect.height / 2;
        const nextZoom = 2.25;
        setZoom(nextZoom);
        setPan(clampPan(-relX * 0.85, -relY * 0.85, nextZoom));
      } else {
        handleResetZoom();
      }
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (e.deltaY < 0) {
      handleStepZoom('in');
    } else if (e.deltaY > 0) {
      handleStepZoom('out');
    }
  };

  const handleColorPick = (hex: string, colorImage?: string) => {
    setSelectedColorHex(hex);
    setIsSliding(false);
    if (colorImage) {
      const idx = galleryImages.indexOf(colorImage);
      if (idx !== -1) {
        setActiveIndex(idx);
        handleResetZoom();
      }
    }
  };

  const handleModalAddToCart = () => {
    if (isSelectionUnavailable || product.soldOutSizes?.includes(selectedSize)) return;
    onAddToCart(product, selectedSize, selectedColorHex);
    setIsAddedRecently(true);
    setTimeout(() => setIsAddedRecently(false), 1500);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-black/88 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div
        className={`relative w-full max-w-4xl max-h-[95vh] flex flex-col rounded-2xl overflow-hidden shadow-2xl border ${
          isDark
            ? 'bg-[#0c0d12] border-white/[0.12] text-white'
            : 'bg-white border-zinc-200 text-zinc-950'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Toolbar */}
        <div
          className={`px-4 py-3 border-b flex items-center justify-between gap-3 ${
            isDark ? 'border-white/[0.08] bg-[#070709]' : 'border-zinc-200 bg-zinc-50'
          }`}
        >
          <div className="min-w-0">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#2563EB] font-bold block">
              {product.brand}
              {galleryImages.length > 1 && (
                <span className={isDark ? 'text-zinc-400' : 'text-zinc-500'}>
                  {' '}
                  · {t.productModal.angleLabel} {activeIndex + 1}/{galleryImages.length}
                </span>
              )}
              {isProductSoldOut && (
                <span className="text-rose-500"> · {t.catalog.soldOut}</span>
              )}
            </span>
            <h2 className="text-sm sm:text-base font-bold font-display truncate">
              {product.name}
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {galleryImages.length > 1 && (
              <button
                type="button"
                onClick={() => {
                  if (!isSliding && zoom > 1) handleResetZoom();
                  setIsSliding((s) => !s);
                }}
                aria-label={isSliding ? 'Pause slide' : 'Auto slide'}
                title={isSliding ? 'Pause slide' : 'Auto slide'}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  isSliding
                    ? 'bg-[#2563EB] text-white'
                    : isDark
                      ? 'bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200'
                      : 'bg-zinc-200/70 hover:bg-zinc-200 text-zinc-800'
                }`}
              >
                {isSliding ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </button>
            )}
            <button
              type="button"
              onClick={() => handleStepZoom('out')}
              disabled={zoom <= 1}
              aria-label={t.productModal.zoomOut}
              title={t.productModal.zoomOut}
              className={`p-2 rounded-lg transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                isDark
                  ? 'bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200'
                  : 'bg-zinc-200/70 hover:bg-zinc-200 text-zinc-800'
              }`}
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono font-bold w-11 text-center tabular-nums">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => handleStepZoom('in')}
              disabled={zoom >= 3}
              aria-label={t.productModal.zoomIn}
              title={t.productModal.zoomIn}
              className={`p-2 rounded-lg transition-colors cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed ${
                isDark
                  ? 'bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200'
                  : 'bg-zinc-200/70 hover:bg-zinc-200 text-zinc-800'
              }`}
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            {zoom > 1 && (
              <button
                type="button"
                onClick={handleResetZoom}
                aria-label={t.productModal.resetZoom}
                title={t.productModal.resetZoom}
                className={`p-2 rounded-lg transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-white/[0.06] hover:bg-white/[0.12] text-zinc-200'
                    : 'bg-zinc-200/70 hover:bg-zinc-200 text-zinc-800'
                }`}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={t.productModal.close}
              className={`p-2 rounded-lg transition-colors cursor-pointer ml-1 ${
                isDark
                  ? 'bg-white/[0.06] hover:bg-white/[0.15] text-white'
                  : 'bg-zinc-200/80 hover:bg-zinc-300 text-zinc-900'
              }`}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* High-Resolution Interactive Image Stage with Smooth Slide Track */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => setIsDragging(false)}
          onWheel={handleWheel}
          className={`relative w-full h-[46vh] sm:h-[56vh] bg-white overflow-hidden select-none touch-none ${
            zoom > 1
              ? isDragging
                ? 'cursor-grabbing'
                : 'cursor-grab'
              : 'cursor-zoom-in'
          }`}
        >
          <div
            dir="ltr"
            className="flex w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{
              transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
            }}
          >
            {galleryImages.map((imgSrc, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={`zoom-slide-${idx}`}
                  className="w-full h-full shrink-0 flex items-center justify-center overflow-hidden"
                >
                  <img
                    src={imgSrc}
                    alt={`${product.name} - ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className={`max-w-full max-h-full w-full h-full object-contain ${
                      isDragging
                        ? 'transition-none'
                        : 'transition-transform duration-200 ease-out'
                    }`}
                    style={
                      isActive
                        ? {
                            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                            transformOrigin: 'center center',
                          }
                        : undefined
                    }
                  />
                </div>
              );
            })}
          </div>

          {/* Prev / Next Navigation Arrows for Multi-Angle Gallery */}
          {galleryImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectImage(activeIndex - 1);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-zinc-950/75 hover:bg-zinc-950 text-white shadow-lg transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectImage(activeIndex + 1);
                }}
                onPointerDown={(e) => e.stopPropagation()}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2 sm:p-2.5 rounded-full bg-zinc-950/75 hover:bg-zinc-950 text-white shadow-lg transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Subtle Bottom Hint */}
          <div className="pointer-events-none absolute bottom-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-zinc-950/75 text-white text-[11px] font-medium flex items-center gap-1.5 shadow">
            {zoom > 1 ? (
              <>
                <Move className="w-3 h-3" />
                <span>{t.productModal.dragToPan}</span>
              </>
            ) : (
              <>
                <ZoomIn className="w-3 h-3" />
                <span>{t.productModal.tapToZoom}</span>
              </>
            )}
          </div>
        </div>

        {/* Multi-Angle Thumbnail Strip */}
        {galleryImages.length > 1 && (
          <div
            className={`px-4 py-2.5 border-t flex items-center justify-center gap-2.5 overflow-x-auto ${
              isDark ? 'border-white/[0.08] bg-[#090a0e]' : 'border-zinc-200 bg-zinc-50'
            }`}
          >
            {galleryImages.map((imgUrl, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => handleSelectImage(idx)}
                  className={`w-14 h-14 sm:w-16 sm:h-16 rounded-lg bg-white overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#2563EB] ring-2 ring-[#2563EB]/30 scale-105'
                      : isDark
                        ? 'border-white/15 opacity-70 hover:opacity-100'
                        : 'border-zinc-300 opacity-75 hover:opacity-100'
                  }`}
                  aria-label={`${t.productModal.angleLabel} ${idx + 1}`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain"
                  />
                </button>
              );
            })}
          </div>
        )}

        {/* Quick Purchase Footer inside Viewer */}
        <div
          className={`px-4 py-3 sm:px-5 sm:py-4 border-t flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
            isDark ? 'border-white/[0.08] bg-[#070709]' : 'border-zinc-200 bg-white'
          }`}
        >
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-extrabold font-mono tabular-nums">
                {product.priceMAD.toLocaleString()}{' '}
                <span className={`text-xs font-sans font-semibold ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
                  {t.catalog.priceMAD}
                </span>
              </span>
              {product.badge && !isProductSoldOut && (
                <span className="text-xs font-mono font-bold text-amber-500 uppercase">
                  · {product.badge[lang]}
                </span>
              )}
              {product.freeShipping && !isProductSoldOut && (
                <span className="text-xs font-mono font-bold text-emerald-500">
                  · {t.catalog.freeShipping}
                </span>
              )}
            </div>

            {/* Color Picker (for multi-color items) */}
            {product.colors.length > 1 && (
              <div className="flex items-center gap-1.5">
                {product.colors.map((c) => {
                  const isColorSoldOut = c.inStock === false;
                  const isActiveColor = !isColorSoldOut && c.hex === selectedColorHex;
                  return (
                    <button
                      key={c.hex}
                      type="button"
                      disabled={isColorSoldOut || isProductSoldOut}
                      onClick={() => handleColorPick(c.hex, c.image)}
                      className={`px-2 py-1 rounded-md text-[11px] font-semibold flex items-center gap-1.5 border transition-all ${
                        isColorSoldOut || isProductSoldOut
                          ? isDark
                            ? 'border-white/5 bg-white/[0.02] text-zinc-500 opacity-60 cursor-not-allowed'
                            : 'border-zinc-200 bg-zinc-100 text-zinc-400 opacity-70 cursor-not-allowed'
                          : isActiveColor
                            ? 'border-[#2563EB] bg-[#2563EB]/15 text-[#2563EB] cursor-pointer'
                            : isDark
                              ? 'border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 cursor-pointer'
                              : 'border-zinc-300 bg-zinc-100 text-zinc-700 hover:border-zinc-400 cursor-pointer'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/40 shrink-0"
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className={isColorSoldOut ? 'line-through' : ''}>{c.name[lang]}</span>
                      {isColorSoldOut && (
                        <span className="text-[10px] font-mono uppercase text-rose-500 font-bold">
                          · {t.catalog.soldOut}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Sizes */}
            <div className="flex flex-wrap items-center gap-1.5">
              {product.sizes.map((size) => {
                const isUnavailable =
                  isProductSoldOut || Boolean(product.soldOutSizes?.includes(size));
                const isSelected = !isUnavailable && selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={isUnavailable}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-8 h-8 px-2 text-xs font-mono font-bold rounded-md flex items-center justify-center transition-all ${
                      isUnavailable
                        ? isDark
                          ? 'bg-white/[0.03] text-zinc-500 border border-white/[0.06] line-through opacity-60 cursor-not-allowed'
                          : 'bg-zinc-100 text-zinc-400 border border-zinc-200 line-through opacity-75 cursor-not-allowed'
                        : isSelected
                          ? 'text-white border cursor-pointer'
                          : isDark
                            ? 'bg-white/[0.06] text-zinc-300 hover:text-white border border-transparent cursor-pointer'
                            : 'bg-zinc-100 text-zinc-700 hover:text-zinc-950 border border-transparent cursor-pointer'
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
                    title={isUnavailable ? `${size} · ${t.catalog.soldOut}` : `Taille ${size}`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions: Optional TikTok Video + Add to Cart */}
          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 w-full sm:w-auto">
            {product.tiktokUrl && (
              <a
                href={product.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full sm:w-auto py-2.5 px-4 rounded-lg text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-1.5 border transition-all whitespace-nowrap shrink-0 active:scale-95 ${
                  isDark
                    ? 'bg-zinc-900 hover:bg-black text-white border-white/15 hover:border-white/30'
                    : 'bg-zinc-900 hover:bg-black text-white border-zinc-900'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                <span>{t.productModal.watchOnTikTok}</span>
              </a>
            )}

            <button
              type="button"
              disabled={isSelectionUnavailable}
              onClick={handleModalAddToCart}
              className={`w-full sm:w-auto py-2.5 px-5 rounded-lg text-xs font-extrabold uppercase tracking-wide flex items-center justify-center gap-2 transition-all whitespace-nowrap shrink-0 ${
                isSelectionUnavailable
                  ? isDark
                    ? 'bg-white/[0.06] text-zinc-400 border border-white/[0.08] cursor-not-allowed'
                    : 'bg-zinc-200 text-zinc-500 border border-zinc-300 cursor-not-allowed'
                  : 'cursor-pointer active:scale-95'
              }`}
              style={
                isSelectionUnavailable
                  ? undefined
                  : isAddedRecently
                    ? { backgroundColor: '#10B981', color: '#000000' }
                    : {
                        backgroundColor: colorway.accent,
                        color: colorway.accentText,
                        boxShadow: `0 2px 12px ${colorway.glow}`,
                      }
              }
            >
              {isSelectionUnavailable ? (
                <span>{t.catalog.soldOut}</span>
              ) : isAddedRecently ? (
                <>
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>{t.catalog.addedToCart}</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {t.catalog.addToCart}
                    {activeColorObj && product.colors.filter((c) => c.inStock !== false).length > 1
                      ? ` · ${activeColorObj.name[lang]}`
                      : ''}
                  </span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
