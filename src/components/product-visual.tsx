import { type Locale, localize } from "@/lib/i18n";
import Image from "@/components/responsive-image";
import type { Product } from "@/lib/products";

export function ProductVisual({
  locale,
  product,
  compact = false,
}: {
  locale: Locale;
  product: Product;
  compact?: boolean;
}) {
  return localize(
    locale,
    <div
      className={`product-art tone-${product.tone} ${compact ? "art-compact" : ""} ${product.image?.portrait ? "art-portrait" : ""}`}
    >
      {product.image ? (
        <Image
          src={product.image.src}
          alt={compact ? "" : product.image.alt}
          width={product.image.width}
          height={product.image.height}
          sizes={compact ? "(max-width: 700px) 92vw, 44vw" : "(max-width: 700px) 92vw, 1200px"}
        />
      ) : (
        <div className="art-motif" aria-hidden="true">
          {product.motif}
        </div>
      )}
    </div>,
  );
}
