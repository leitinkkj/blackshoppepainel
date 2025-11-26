
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, Star } from 'lucide-react';
import { FornecedorCard } from '@/components/fornecedores/FornecedorCard';
import { CategorySection } from '@/components/fornecedores/CategorySection';
import { fornecedoresPorCategoria } from '@/lib/fornecedores-data';


export default function FornecedoresPage() {
    const [searchTerm, setSearchTerm] = React.useState('');

    const filteredCategories = React.useMemo(() => {
        if (!searchTerm) {
            return fornecedoresPorCategoria;
        }

        const lowercasedFilter = searchTerm.toLowerCase();
        
        return fornecedoresPorCategoria
            .map(category => {
                const filteredFornecedores = category.fornecedores.filter(
                    fornecedor => fornecedor.nome.toLowerCase().includes(lowercasedFilter)
                );

                if (filteredFornecedores.length > 0) {
                    return { ...category, fornecedores: filteredFornecedores };
                }

                return null;
            })
            .filter((category): category is NonNullable<typeof category> => category !== null);

    }, [searchTerm]);

  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 space-y-12">
        <header className="text-center space-y-6 animate-fade-in-up">
            <div className="relative inline-block">
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-primary to-blue-500 rounded-lg blur-xl opacity-50"></div>
                <h1 className="relative text-5xl md:text-6xl font-headline font-bold uppercase text-white soft-glow">
                    Fornecedores Black Shoppe
                </h1>
            </div>
            <div className="flex justify-center items-center gap-4 max-w-2xl mx-auto">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                        placeholder="Pesquisar por nome do fornecedor..."
                        className="w-full rounded-full pl-12 pr-4 py-6 text-base glassmorphism border-white/20 focus:border-primary focus:shadow-glow"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <Button variant="ghost" size="icon" className="group w-12 h-12 rounded-full glassmorphism border-white/10 hover:border-primary/50">
                    <Filter className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </Button>
                 <Button variant="ghost" size="icon" className="group w-12 h-12 rounded-full glassmorphism border-white/10 hover:border-primary/50">
                    <Star className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </Button>
            </div>
        </header>

        <section className="space-y-16 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            {filteredCategories.map((category) => (
                <CategorySection key={category.categoria} category={category} />
            ))}
        </section>
      </main>
    </div>
  );
}
