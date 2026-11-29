import Image from "next/image";
import Link from "next/link";
import { ProductListItem } from "@/types";
import { formatRupiah, getShortConditionLabel } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface ProductCardProps {
  product: ProductListItem;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const imageUrl = product.primary_image?.thumbnail_url || product.primary_image?.url || null;
  const isSold = product.status === "sold";

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col rounded-2xl border border-brand-border bg-surface overflow-hidden transition-all duration-300 hover:border-brand-primary hover:shadow-md"
    >
      {/* Product Image Box */}
      <div className="relative aspect-square w-full bg-background overflow-hidden">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            priority={priority}
            className={`object-cover object-center transition-transform duration-300 group-hover:scale-105 ${
              isSold ? "grayscale opacity-75" : ""
            }`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-background text-brand-muted p-4 text-center">
            <span className="text-xs font-mono uppercase tracking-widest text-brand-muted">No Image</span>
          </div>
        )}

        {/* Status Overlay Badges */}
        {isSold && (
          <div className="absolute top-3 left-3 bg-foreground text-background text-[11px] font-semibold px-3 py-1 rounded-full shadow-xs">
            Terjual
          </div>
        )}
      </div>

      {/* Product Details Content */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 gap-1.5 sm:gap-2">
        {/* Title */}
        <h3 className="text-xs sm:text-sm font-semibold text-foreground line-clamp-1 group-hover:text-brand-primary transition-colors">
          {product.name}
        </h3>

        {/* Price */}
        <p className="text-sm sm:text-base font-bold text-foreground">
          {formatRupiah(product.price)}
        </p>

        {/* Badges Row: Condition & Size on one clean horizontal row */}
        <div className="flex items-center justify-between gap-1.5 pt-0.5">
          <span className="inline-flex items-center bg-background text-foreground text-[10px] sm:text-[11px] font-medium px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-brand-border whitespace-nowrap truncate">
            {getShortConditionLabel(product.condition)}
          </span>

          <span className="inline-flex items-center justify-center bg-brand-primary text-white text-[10px] sm:text-[11px] font-semibold px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full whitespace-nowrap shrink-0 min-w-6">
            {product.size_label}
          </span>
        </div>

        {/* Footer Category + Arrow */}
        <div className="mt-auto pt-2.5 sm:pt-3 border-t border-brand-border flex items-center justify-between text-xs text-brand-muted">
          <span className="capitalize font-medium text-[11px] truncate">
            {product.category?.name || "Pakaian"}
          </span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0 text-brand-muted group-hover:text-brand-primary group-hover:translate-x-0.5 transition-all" />
        </div>
      </div>
    </Link>
  );
}