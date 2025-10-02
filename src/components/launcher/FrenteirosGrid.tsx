
import { FrenteiroCard } from "./FrenteiroCard";
import placeholderImages from '@/app/lib/placeholder-images.json';

const frenteirosData = [
  { name: "Seong Gi-hun", id: "#456", avatarUrl: placeholderImages.placeholders.frenteiro_card_1 },
  { name: "Cho Sang-woo", id: "#218", avatarUrl: placeholderImages.placeholders.frenteiro_card_2 },
  { name: "Kang Sae-byeok", id: "#067", avatarUrl: placeholderImages.placeholders.frenteiro_card_3 },
  { name: "Ali Abdul", id: "#199", avatarUrl: placeholderImages.placeholders.frenteiro_card_4 },
  { name: "Jang Deok-su", id: "#101", avatarUrl: placeholderImages.placeholders.frenteiro_card_5 },
  { name: "Han Mi-nyeo", id: "#212", avatarUrl: placeholderImages.placeholders.frenteiro_card_6 },
  { name: "Oh Il-nam", id: "#001", avatarUrl: placeholderImages.placeholders.frenteiro_card_7 },
  { name: "Ji-yeong", id: "#240", avatarUrl: placeholderImages.placeholders.frenteiro_card_8 },
  { name: "Byeong-gi", id: "#111", avatarUrl: placeholderImages.placeholders.frenteiro_card_9 },
  { name: "Ruan", id: "#179", avatarUrl: placeholderImages.placeholders.frenteiro_card_10 },
  { name: "Camila", id: "#088", avatarUrl: placeholderImages.placeholders.frenteiro_card_11 },
  { name: "Lucas", id: "#322", avatarUrl: placeholderImages.placeholders.frenteiro_card_12 },
  { name: "Sofia", id: "#250", avatarUrl: placeholderImages.placeholders.frenteiro_card_13 },
  { name: "Pedro", id: "#401", avatarUrl: placeholderImages.placeholders.frenteiro_card_14 },
  { name: "Ana", id: "#013", avatarUrl: placeholderImages.placeholders.frenteiro_card_15 },
  { name: "Thiago", id: "#202", avatarUrl: placeholderImages.placeholders.frenteiro_card_16 },
];

const layout = [1, 2, 3, 4, 3, 2, 1];

export function FrenteirosGrid() {
    let currentIndex = 0;

  return (
    <div className="flex flex-col items-center py-8">
      <div className="flex flex-col items-center gap-0 -space-y-8 sm:-space-y-10">
        {layout.map((count, rowIndex) => {
          const rowFrenteiros = frenteirosData.slice(currentIndex, currentIndex + count);
          currentIndex += count;
          return (
            <div key={rowIndex} className="flex justify-center" style={{ gap: '10px' }}>
              {rowFrenteiros.map((frenteiro) => (
                <FrenteiroCard key={frenteiro.id} {...frenteiro} />
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
