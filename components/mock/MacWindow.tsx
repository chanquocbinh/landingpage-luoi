import { Shot } from "@/components/Shot";

// Cửa sổ Lười trên Mac chụp thật từ bản dev (`screencapture -l`, docs/LANDING-SHOTS.md): ảnh đã có
// thanh tiêu đề, đèn giao thông và thanh bên kính; trang chỉ thêm bóng đổ.
export function MacWindow({ shot, label, priority = false }: { shot: string; label: string; priority?: boolean }) {
  return <Shot id={shot} alt={label} className="macshot" priority={priority} />;
}
