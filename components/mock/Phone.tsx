import { Shot } from "@/components/Shot";

// Khung iPhone 17 Pro vẽ bằng CSS; màn hình là ảnh chụp app thật trên Simulator
// (docs/LANDING-SHOTS.md). Ảnh đã có Dynamic Island, thanh trạng thái và thanh tab; khung chỉ thêm viền máy.
export function Phone({ shot, label, priority = false }: { shot: string; label: string; priority?: boolean }) {
  return (
    <div className="phone">
      <div className="phone__screen">
        <Shot id={shot} alt={label} className="phone__shot" priority={priority} />
      </div>
    </div>
  );
}
