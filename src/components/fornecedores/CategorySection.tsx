
'use client';
import { FornecedorCard } from './FornecedorCard';
import type { CategoriaFornecedores } from '@/lib/fornecedores-data';

export function CategorySection({ category }: { category: CategoriaFornecedores }) {
  return (
    <section>
      <h2 className="text-3xl font-headline font-bold text-white mb-6 uppercase tracking-widest soft-glow relative pl-4">
        <span 
          className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-purple-500 via-primary to-blue-500 rounded-full"
          style={{boxShadow: '0 0 10px hsl(var(--primary))'}}
         ></span>
        {category.categoria}
      </h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 md:gap-6">
        {category.fornecedores.map((fornecedor) => (
          <FornecedorCard key={fornecedor.nome} fornecedor={fornecedor} iconName={category.icon} />
        ))}
      </div>
    </section>
  );
}
