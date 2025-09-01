import type { Supplier } from "@/lib/placeholder-data";
import { SupplierCard } from "./SupplierCard";

type SupplierGridProps = {
  suppliers: Supplier[];
};

export function SupplierGrid({ suppliers }: SupplierGridProps) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {suppliers.map((supplier, index) => (
        <SupplierCard key={supplier.id} supplier={supplier} index={index} />
      ))}
    </div>
  );
}
