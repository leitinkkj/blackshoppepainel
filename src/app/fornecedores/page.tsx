
'use client';

import * as React from 'react';
import { AppHeader } from '@/components/black-shoppe/AppHeader';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Filter, Star } from 'lucide-react';
import { suppliers } from '@/lib/placeholder-data';
import { SupplierCard } from '@/components/fornecedores/SupplierCard';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";


export default function FornecedoresPage() {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [filteredSuppliers, setFilteredSuppliers] = React.useState(suppliers);

    React.useEffect(() => {
        const results = suppliers.filter(supplier => 
            supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            supplier.nicheSlug.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredSuppliers(results);
    }, [searchTerm]);

  return (
    <div className="min-h-screen bg-transparent text-foreground flex flex-col">
      <AppHeader />
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 space-y-10">
        <header className="text-center space-y-6 animate-fade-in-up">
            <h1 className="text-5xl md:text-6xl font-headline font-bold uppercase neon-orange-text">
                Fornecedores Black Shoppe
            </h1>
            <div className="flex justify-center items-center gap-4 max-w-2xl mx-auto">
                <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                    <Input 
                        placeholder="Pesquisar por nome ou categoria..."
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

        <section className="animate-fade-in-up" style={{ animationDelay: '200ms' }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredSuppliers.map((supplier) => (
                    <SupplierCard key={supplier.id} supplier={supplier} />
                ))}
            </div>
        </section>
      </main>
    </div>
  );
}
