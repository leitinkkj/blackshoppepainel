
import { Button } from "@/components/ui/button";
import { products } from "@/lib/placeholder-data";
import { ChevronRight, PlayCircle, Users, Warehouse } from "lucide-react";
import Image from "next/image";

const VideoCard = ({
  thumbnail,
  title,
}: {
  thumbnail: string;
  title: string;
}) => (
  <div className="group relative aspect-video overflow-hidden rounded-lg shadow-lg cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-primary/30">
    <Image
      src={thumbnail}
      alt={title}
      fill
      className="object-cover"
      data-ai-hint="online course"
    />
    <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-black/20" />
    <div className="absolute inset-0 flex items-center justify-center">
      <PlayCircle className="w-16 h-16 text-white/70 transition-all duration-300 group-hover:text-white group-hover:scale-110 drop-shadow-[0_2px_10px_hsl(var(--primary)/0.5)]" />
    </div>
    <div className="absolute bottom-0 left-0 p-4">
      <h3 className="font-headline text-xl text-white font-bold soft-glow">
        {title}
      </h3>
    </div>
  </div>
);

const PremiumProductCard = ({ product }: { product: any }) => (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-card/70 transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 neon-orange-box-shadow-on-hover">
        <div className="relative mb-4 aspect-[4/3] w-full">
            <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover transition-transform duration-300 group-hover:scale-110"
                data-ai-hint={product.imageHint}
            />
        </div>
        <div className="p-4 pt-0">
            <h3 className="mb-2 font-headline text-2xl font-bold text-foreground truncate">{product.name}</h3>
            <p className="font-headline text-4xl font-bold text-primary neon-orange-text">${product.price.toFixed(2)}</p>
        </div>
    </div>
);

const ProfileCard = ({ name, role, avatar }: { name: string; role: string; avatar: string }) => (
    <div className="group relative flex flex-col items-center text-center p-6 bg-card/80 rounded-lg border border-white/10 transition-all duration-300 hover:bg-card hover:shadow-primary/20">
        <div className="relative h-24 w-24 rounded-full mb-4 border-2 border-primary/50 transition-all duration-300 group-hover:scale-110 group-hover:border-primary">
            <Image src={avatar} alt={name} fill className="object-cover rounded-full" />
        </div>
        <h3 className="font-headline text-xl font-medium text-foreground">{name}</h3>
        <p className="text-sm text-muted-foreground">{role}</p>
    </div>
);


export function HomePageContent() {
  return (
    <div className="flex-1 w-full">
      {/* VIP Header */}
      <section className="relative py-24 md:py-32 text-center overflow-hidden bg-grid-pattern">
        <div 
          className="absolute inset-0 bg-radial-gradient"
          style={{ '--gradient-color': 'hsl(var(--primary) / 0.2)' } as React.CSSProperties}
        ></div>
        <div className="relative z-10">
          <h1 className="text-5xl md:text-7xl font-headline font-bold uppercase neon-orange-text mb-4 animate-fade-in-up">
            AULAS DA BLACK SHOPPE
          </h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mt-12 px-4">
            <VideoCard thumbnail="https://picsum.photos/seed/aula1/600/400" title="Importação Simplificada" />
            <VideoCard thumbnail="https://picsum.photos/seed/aula2/600/400" title="Negociação com Fornecedores" />
            <VideoCard thumbnail="https://picsum.photos/seed/aula3/600/400" title="Logística e Fretes" />
          </div>
        </div>
      </section>

      {/* Produtos Premium */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-white soft-glow">Produtos Premium</h2>
          <p className="text-muted-foreground text-lg">
            Selecionamos os produtos mais vendidos e desejados do mercado atual. Aqui você encontra apenas o que está no auge das tendências.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {products.slice(0,3).map(p => <PremiumProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Frenteiros */}
      <section className="py-16 md:py-24 bg-card/50 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-white soft-glow">Frenteiros</h2>
          <p className="text-muted-foreground text-lg">
            Frenteiros são profissionais que facilitam o transporte de mercadorias de forma ágil e segura, conectando você com as melhores oportunidades de compra.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12 max-w-5xl mx-auto">
            <ProfileCard name="Carlos Silva" role="Especialista em Eletrônicos" avatar="https://picsum.photos/seed/frenteiro1/200/200" />
            <ProfileCard name="Juliana Costa" role="Moda e Acessórios" avatar="https://picsum.photos/seed/frenteiro2/200/200" />
            <ProfileCard name="Ricardo Alves" role="Cargas Pesadas" avatar="https://picsum.photos/seed/frenteiro3/200/200" />
            <ProfileCard name="Mariana Lima" role="Importados Diversos" avatar="https://picsum.photos/seed/frenteiro4/200/200" />
        </div>
        <div className="text-center mt-12">
            <Button size="lg" className="font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow">Ver todos os frenteiros <ChevronRight className="ml-2" /></Button>
        </div>
      </section>

      {/* Fornecedores Paraguay */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
            <Warehouse className="w-12 h-12 mx-auto mb-4 text-primary soft-glow" />
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-white soft-glow">Fornecedores do Paraguai</h2>
          <p className="text-muted-foreground text-lg">
            Fornecedores do Paraguai oferecem mercadorias a preços extremamente baixos em dólar. Para retirar, é necessário contar com frenteiros especializados.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mt-12">
            {products.filter(p => p.category === 'Eletrônicos').slice(0, 4).map(p => <PremiumProductCard key={p.id} product={{...p, price: p.price / 5}} />)}
        </div>
      </section>
      
      {/* Grupos de Networking */}
       <section className="py-16 md:py-24 bg-card/50 px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
            <Users className="w-12 h-12 mx-auto mb-4 text-primary soft-glow" />
          <h2 className="text-3xl md:text-4xl font-headline font-bold mb-4 text-white soft-glow">Grupos de Networking</h2>
          <p className="text-muted-foreground text-lg">
            Participe dos grupos mais ativos por nicho, troque contatos, feche negócios e faça parte da rede Black Shoppe.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-12 max-w-6xl mx-auto">
            <div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10"><Users className="w-10 h-10 mb-3 text-primary" /> <h3 className="font-headline text-xl">Eletrônicos Master</h3></div>
            <div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10"><Users className="w-10 h-10 mb-3 text-primary" /> <h3 className="font-headline text-xl">Vapor & Pods Brasil</h3></div>
            <div className="bg-card/80 p-6 rounded-lg text-center flex flex-col items-center justify-center border border-white/10"><Users className="w-10 h-10 mb-3 text-primary" /> <h3 className="font-headline text-xl">Fashion Hub</h3></div>
        </div>
        <div className="text-center mt-12">
            <Button size="lg" className="font-bold bg-primary/10 text-primary border border-primary/50 transition-all transform active:scale-95 hover:bg-primary hover:text-primary-foreground hover:neon-orange-box-shadow">Ver todos os grupos <ChevronRight className="ml-2" /></Button>
        </div>
      </section>
    </div>
  );
}
