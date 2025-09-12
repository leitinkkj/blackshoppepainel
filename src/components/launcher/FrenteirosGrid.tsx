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


export function FrenteirosGrid() {
  return (
    <div className="w-full py-10 flex flex-col items-center">
        <h2 className="font-orbitron font-bold text-3xl text-white text-center mb-6">
            <span className="hero-glitch-text" data-text="FRENTEIROS">FRENTEIROS</span>
        </h2>
        <div className="flex justify-center">
          {frenteirosData.slice(0, 1).map((f) => <FrenteiroCard key={f.id} {...f} />)}
        </div>
        <div className="flex justify-center gap-x-2 -mt-10">
          {frenteirosData.slice(1, 3).map((f) => <FrenteiroCard key={f.id} {...f} />)}
        </div>
        <div className="flex justify-center gap-x-2 -mt-10">
          {frenteirosData.slice(3, 6).map((f) => <FrenteiroCard key={f.id} {...f} />)}
        </div>
        <div className="flex justify-center gap-x-2 -mt-12">
          {frenteirosData.slice(6, 8).map((f) => <FrenteiroCard key={f.id} {...f} />)}
        </div>
        <div className="flex justify-center -mt-12">
          {frenteirosData.slice(8, 9).map((f) => <FrenteiroCard key={f.id} {...f} />)}
        </div>
    </div>
  );
}
