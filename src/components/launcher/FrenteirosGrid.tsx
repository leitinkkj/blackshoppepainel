'use client';

import { FrenteiroCard } from './FrenteiroCard';

const frenteirosData = [
  { id: '456', name: 'Seong Gi-hun', avatar: 'https://picsum.photos/seed/frenteiro1/64/64', statusIcon: 'crown' as const },
  { id: '218', name: 'Cho Sang-woo', avatar: 'https://picsum.photos/seed/frenteiro2/64/64', statusIcon: 'star' as const },
  { id: '067', name: 'Kang Sae-byeok', avatar: 'https://picsum.photos/seed/frenteiro3/64/64', statusIcon: 'zap' as const },
  { id: '199', name: 'Ali Abdul', avatar: 'https://picsum.photos/seed/frenteiro4/64/64' },
  { id: '101', name: 'Jang Deok-su', avatar: 'https://picsum.photos/seed/frenteiro5/64/64' },
  { id: '212', name: 'Han Mi-nyeo', avatar: 'https://picsum.photos/seed/frenteiro6/64/64' },
  { id: '001', name: 'Oh Il-nam', avatar: 'https://picsum.photos/seed/frenteiro7/64/64', statusIcon: 'star' as const },
  { id: '240', name: 'Ji-yeong', avatar: 'https://picsum.photos/seed/frenteiro8/64/64' },
  { id: '111', name: 'Byeong-gi', avatar: 'https://picsum.photos/seed/frenteiro9/64/64' },
];

const renderRow = (items: typeof frenteirosData) => (
  <div className="flex justify-center gap-5">
    {items.map((frenteiro) => (
      <FrenteiroCard key={frenteiro.id} {...frenteiro} />
    ))}
  </div>
);

export function FrenteirosGrid() {
  return (
    <div className="w-full py-10 flex flex-col items-center gap-5">
        <h2 className="font-orbitron font-bold text-3xl text-white text-center mb-6">
            <span className="hero-glitch-text" data-text="FRENTEIROS">FRENTEIROS</span>
        </h2>
        {renderRow(frenteirosData.slice(0, 1))}
        {renderRow(frenteirosData.slice(1, 3))}
        {renderRow(frenteirosData.slice(3, 6))}
        {renderRow(frenteirosData.slice(6, 8))}
        {renderRow(frenteirosData.slice(8, 9))}
    </div>
  );
}
