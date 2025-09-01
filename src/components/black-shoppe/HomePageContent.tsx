import { products } from "@/lib/placeholder-data";
import { ProductGrid } from "./ProductGrid";

export function HomePageContent() {
  return (
    <div className="flex-1 p-4 sm:p-6 lg:p-8 w-full max-w-screen-2xl mx-auto">
        {/* Sections like "Fornecedores em alta" will go here */}
        <h2 className="text-3xl font-headline font-bold mb-6 text-white">Destaques</h2>
        <ProductGrid products={products} />
    </div>
  );
}
