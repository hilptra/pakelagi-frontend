"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, Shirt } from "lucide-react";
import { formatRupiah, getShortConditionLabel } from "@/lib/utils";
import type { ProductListItem } from "@/types";

interface HeroProductCarouselProps {
  products: ProductListItem[];
  intervalMs?: number;
}

export function HeroProductCarousel({
  products,
  intervalMs = 4000,
}: HeroProductCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % products.length);
  }, [products.length]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + products.length) % products.length);
  }, [products.length]);

  useEffect(() => {
    if (products.length <= 1) return;
    const timer = setInterval(goToNext, intervalMs);
    return () => clearInterval(timer);
  }, [goToNext, intervalMs, products.length, activeIndex]);

  if (!products || products.length === 0) {
    return (
      <div className="relative w-full max-w-sm rounded-2xl border border-brand-border bg-surface shadow-xl p-8 flex flex-col items-center justify-center text-center gap-4 aspect-square">
        <div className="w-16 h-16 rounded-full bg-brand-primary/10 flex items-center justify-center text-brand-primary">
          <Shirt className="w-8 h-8" />
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-base font-bold text-foreground">Koleksi PakeLagi</span>
          <p className="text-xs text-brand-muted max-w-xs leading-relaxed">
            Pilihan pakaian preloved terkurasi dengan kondisi terbaik. Temukan gaya favoritmu di katalog kami.
          </p>
        </div>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 text-xs font-semibold text-brand-primary hover:underline mt-1"
        >
          <span>Jelajahi Katalog</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    );
  }

  const activeProduct = products[activeIndex];
  const imageUrl =
    activeProduct.primary_image?.url ||
    activeProduct.primary_image?.thumbnail_url ||
    null;

  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex items-center justify-center gap-1.5 sm:gap-3 w-full">
        {/* Previous Arrow */}
        {products.length > 1 && (
          <button
            type="button"
            onClick={goToPrev}
            aria-label="Produk sebelumnya"
            className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-brand-primary hover:bg-surface border border-transparent hover:border-brand-border transition-all active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}

        {/* Product Card */}
        <div className="flex-1 min-w-0 max-w-65 sm:max-w-sm rounded-2xl border border-brand-border bg-surface shadow-xl overflow-hidden">
          <Link href={`/products/${activeProduct.slug}`} className="block group">
            {/* Photo box */}
            <div className="relative aspect-square w-full bg-background overflow-hidden">
              {imageUrl ? (
                <Image
                  key={activeProduct.slug}
                  src={imageUrl}
                  alt={activeProduct.name}
                  fill
                  priority
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 384px, 30vw"
                  className="object-cover object-center transition-opacity duration-500"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-brand-muted text-xs">
                  No Image
                </div>
              )}
            </div>

            {/* Info Card */}
            <div className="p-3 sm:p-4 flex flex-col gap-1.5 sm:gap-2">
              <h3 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1 group-hover:text-brand-primary transition-colors">
                {activeProduct.name}
              </h3>

              <p className="text-sm sm:text-base font-bold text-foreground">
                {formatRupiah(activeProduct.price)}
              </p>

              <div className="flex items-center justify-between gap-1.5 pt-0.5">
                <span className="inline-flex items-center bg-background text-foreground text-[10px] sm:text-[11px] font-medium px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-brand-border whitespace-nowrap truncate">
                  {getShortConditionLabel(activeProduct.condition)}
                </span>
                <span className="inline-flex items-center justify-center bg-brand-primary text-white text-[10px] sm:text-[11px] font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap shrink-0 min-w-6">
                  {activeProduct.size_label}
                </span>
              </div>

              <div className="mt-auto pt-2.5 sm:pt-3 border-t border-brand-border flex items-center justify-between text-xs text-brand-muted">
                <span className="capitalize font-medium text-[11px] truncate">
                  {activeProduct.category?.name || "Pakaian"}
                </span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0 text-brand-muted group-hover:text-brand-primary group-hover:translate-x-0.5 transition-all" />
              </div>
            </div>
          </Link>
        </div>

        {/* Next Arrow */}
        {products.length > 1 && (
          <button
            type="button"
            onClick={goToNext}
            aria-label="Produk berikutnya"
            className="shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-foreground/80 hover:text-brand-primary hover:bg-surface border border-transparent hover:border-brand-border transition-all active:scale-95 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        )}
      </div>

      {/* Dots Indicator */}
      {products.length > 1 && (
        <div className="mt-4 flex items-center justify-center gap-1.5">
          {products.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Lihat produk ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? "w-5 bg-brand-primary"
                  : "w-1.5 bg-brand-muted/35 hover:bg-brand-muted/60"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}