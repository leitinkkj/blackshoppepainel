import { products, suppliers } from "@/lib/placeholder-data";
import { ProductGrid } from "./ProductGrid";
import { SupplierCarousel } from "./SupplierCarousel";

export function HomePageContent() {
  return (
    <div className="flex-1 p-4 md:p-8 w-full">
        <section className="mb-12">
            <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6 text-white soft-glow">Fornecedores em Alta</h2>
            <SupplierCarousel suppliers={suppliers.slice(0, 5)} />
        </section>

        <section>
            <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6 text-white soft-glow">Destaques do Mês</h2>
            <ProductGrid products={products} />
        </section>
    </div>
  );
}
