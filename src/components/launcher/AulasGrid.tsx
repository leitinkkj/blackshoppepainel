
import { AulaCard } from './AulaCard';

const aulas = [
  {
    title: 'Copywriting para Vendas',
    description: 'Aprenda a escrever textos que vendem.',
    thumbnailUrl: 'https://i.imgur.com/LLGU4HV.png',
  },
  {
    title: 'Tráfego Pago Inteligente',
    description: 'Domine anúncios e impulsione seu negócio.',
    thumbnailUrl: 'https://i.imgur.com/3SWUIyL.png',
  },
  {
    title: 'Branding e Identidade Visual',
    description: 'Construa uma marca forte e memorável.',
    thumbnailUrl: 'https://i.imgur.com/2CA6PwH.png',
  },
  {
    title: 'Destravando o Instagram',
    description: 'Cresça e monetize sua audiência.',
    thumbnailUrl: 'https://i.imgur.com/lM7U8ig.png',
  },
];

export function AulasGrid() {
  return (
    <div className="w-full">
        <h2 className="font-orbitron font-bold text-2xl text-white mb-4">AULAS</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {aulas.map((aula) => (
                <AulaCard key={aula.title} {...aula} />
            ))}
        </div>
    </div>
  );
}
