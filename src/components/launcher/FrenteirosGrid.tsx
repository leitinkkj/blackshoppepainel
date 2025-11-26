
import { FrenteiroCard } from "./FrenteiroCard";
import { fornecedoresPorCategoria } from "@/lib/fornecedores-data";

// Layout em diamante
const layout = [1, 2, 3, 4, 3, 2, 1];

export function FrenteirosGrid() {
    // Carrega os dados aqui dentro para evitar que sejam incluídos no bundle inicial se o componente for lazy-loaded
    const freteirosCategoria = fornecedoresPorCategoria.find(
      (cat) => cat.categoria === "Freteiros"
    );
    const freteirosData = freteirosCategoria ? freteirosCategoria.fornecedores : [];

    // Pega os primeiros 16 para manter o layout, você pode ajustar se necessário
    const displayFrenteiros = freteirosData.slice(0, 16);

    let currentIndex = 0;

  return (
    <div className="flex flex-col items-center py-8">
      <div className="flex flex-col items-center gap-0 -space-y-8 sm:-space-y-10">
        {layout.map((count, rowIndex) => {
          const rowFrenteiros = displayFrenteiros.slice(currentIndex, currentIndex + count);
          currentIndex += count;
          // Se não houver mais dados, não renderiza a linha
          if (rowFrenteiros.length === 0) return null;
          
          return (
            <div key={rowIndex} className="flex justify-center" style={{ gap: '10px' }}>
              {rowFrenteiros.map((frenteiro, index) => (
                <FrenteiroCard 
                  key={frenteiro.nome + index} 
                  name={frenteiro.nome}
                  id={`#${(currentIndex - count + index + 1).toString().padStart(3, '0')}`} // ID visual
                  avatarUrl={frenteiro.avatarUrl}
                  link={frenteiro.link}
                />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
