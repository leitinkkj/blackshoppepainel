
import { FrenteiroCard } from './FrenteiroCard';

const frenteirosData = [
  { id: '456', name: 'Seong Gi-hun', avatar: 'https://picsum.photos/seed/456/64/64', isKing: true },
  { id: '218', name: 'Cho Sang-woo', avatar: 'https://picsum.photos/seed/218/64/64' },
  { id: '067', name: 'Kang Sae-byeok', avatar: 'https://picsum.photos/seed/067/64/64' },
  { id: '199', name: 'Ali Abdul', avatar: 'https://picsum.photos/seed/199/64/64' },
  { id: '101', name: 'Jang Deok-su', avatar: 'https://picsum.photos/seed/101/64/64' },
  { id: '212', name: 'Han Mi-nyeo', avatar: 'https://picsum.photos/seed/212/64/64' },
  { id: '001', name: 'Oh Il-nam', avatar: 'https://picsum.photos/seed/001/64/64' },
  { id: '240', name: 'Ji-yeong', avatar: 'https://picsum.photos/seed/240/64/64' },
  { id: '111', name: 'Byeong-gi', avatar: 'https://picsum.photos/seed/111/64/64' },
  { id: '179', name: 'Ruan', avatar: 'https://picsum.photos/seed/179/64/64' },
  { id: '088', name: 'Camila', avatar: 'https://picsum.photos/seed/088/64/64' },
  { id: '322', name: 'Lucas', avatar: 'https://picsum.photos/seed/322/64/64' },
  { id: '250', name: 'Sofia', avatar: 'https://picsum.photos/seed/250/64/64' },
  { id: '401', name: 'Pedro', avatar: 'https://picsum.photos/seed/401/64/64' },
  { id: '013', name: 'Ana', avatar: 'https://picsum.photos/seed/013/64/64' },
  { id: '202', name: 'Thiago', avatar: 'https://picsum.photos/seed/202/64/64' },
];

const gridLayout = [
  [frenteirosData[0]],
  [frenteirosData[1], frenteirosData[2]],
  [frenteirosData[3], frenteirosData[4], frenteirosData[5]],
  [frenteirosData[6], frenteirosData[7], frenteirosData[8], frenteirosData[9]],
  [frenteirosData[10], frenteirosData[11], frenteirosData[12]],
  [frenteirosData[13], frenteirosData[14]],
  [frenteirosData[15]],
];

export function FrenteirosGrid() {
  return (
    <div className="flex flex-col items-center w-full animate-fade-in-up py-8 space-y-2">
      <h2 className="font-orbitron font-bold text-3xl text-white mb-4">
        <span className="hero-glitch-text" data-text="FRENTEIROS">
          FRENTEIROS
        </span>
      </h2>
      <div className="flex flex-col items-center gap-0 -space-y-12">
        {gridLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-x-2">
            {row.map((frenteiro) => (
              <FrenteiroCard key={frenteiro.id} {...frenteiro} />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
