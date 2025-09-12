import { FrenteiroCard } from "./FrenteiroCard";

const frenteirosData = [
  { name: "Seong Gi-hun", id: "#456", avatarUrl: "https://picsum.photos/seed/456/48" },
  { name: "Cho Sang-woo", id: "#218", avatarUrl: "https://picsum.photos/seed/218/48" },
  { name: "Kang Sae-byeok", id: "#067", avatarUrl: "https://picsum.photos/seed/067/48" },
  { name: "Ali Abdul", id: "#199", avatarUrl: "https://picsum.photos/seed/199/48" },
  { name: "Jang Deok-su", id: "#101", avatarUrl: "https://picsum.photos/seed/101/48" },
  { name: "Han Mi-nyeo", id: "#212", avatarUrl: "https://picsum.photos/seed/212/48" },
  { name: "Oh Il-nam", id: "#001", avatarUrl: "https://picsum.photos/seed/001/48" },
  { name: "Ji-yeong", id: "#240", avatarUrl: "https://picsum.photos/seed/240/48" },
  { name: "Byeong-gi", id: "#111", avatarUrl: "https://picsum.photos/seed/111/48" },
  { name: "Ruan", id: "#179", avatarUrl: "https://picsum.photos/seed/179/48" },
  { name: "Camila", id: "#088", avatarUrl: "https://picsum.photos/seed/088/48" },
  { name: "Lucas", id: "#322", avatarUrl: "https://picsum.photos/seed/322/48" },
  { name: "Sofia", id: "#250", avatarUrl: "https://picsum.photos/seed/250/48" },
  { name: "Pedro", id: "#401", avatarUrl: "https://picsum.photos/seed/401/48" },
  { name: "Ana", id: "#013", avatarUrl: "https://picsum.photos/seed/013/48" },
  { name: "Thiago", id: "#202", avatarUrl: "https://picsum.photos/seed/202/48" },
];

const layout = [1, 2, 3, 4, 3, 2, 1];

export function FrenteirosGrid() {
    let currentIndex = 0;

  return (
    <div className="flex flex-col items-center py-8">
      <div className="flex flex-col items-center gap-0 -space-y-10">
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
