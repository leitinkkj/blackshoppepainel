
import type { Product } from "@/lib/placeholder-data";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: (Product & { currency?: string })[];
};

export function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:gap-6 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-5">
      {products.map((product, index) => (
        <ProductCard key={product.id} product={{ ...product, id: index }} />
      ))}
    </div>
  );
}
