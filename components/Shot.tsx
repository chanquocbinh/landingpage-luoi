import type { CSSProperties, ReactNode } from "react";
import shots from "@/content/shots.json";

// Ảnh chụp app thật (sáng và tối), do e2e/marketing-shots tạo ra: `pnpm shots` ghi ảnh vào
// public/shots và danh sách vào content/shots.json. Xem docs/LANDING-SHOTS.md.
type Entry = { light?: string; dark?: string; width: number; height: number };
const list = shots.shots as Record<string, Entry>;

export function hasShot(id: string) {
  const e = list[id];
  return Boolean(e?.light ?? e?.dark);
}

export function Shot({
  id,
  alt,
  className,
  priority = false,
  fallback = null,
}: {
  id: string;
  alt: string;
  className?: string;
  /** Ảnh ở màn đầu (hero): tải ngay, không lazy. */
  priority?: boolean;
  /** Hiện khi chưa có ảnh cho `id`. */
  fallback?: ReactNode;
}) {
  const e = list[id];
  const light = e?.light ?? e?.dark;
  if (!e || !light) return <>{fallback}</>;
  return (
    <picture className={className}>
      {e.dark && <source media="(prefers-color-scheme: dark)" srcSet={e.dark} />}
      <img
        src={light}
        alt={alt}
        width={e.width}
        height={e.height}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}

/**
 * Một phần màn hình iPhone (từ `top` đến `top + span`, tính theo chiều cao ảnh), bo góc, đặt trong
 * thẻ của section: đủ thấy công cụ mà không cần cả khung máy.
 */
export function ShotCrop({
  id,
  alt,
  top = 0.062,
  span = 0.5,
  fade = true,
  fallback = null,
}: {
  id: string;
  alt: string;
  /** Bắt đầu từ đâu (0–1 chiều cao ảnh); mặc định bỏ thanh trạng thái iPhone. */
  top?: number;
  /** Lấy bao nhiêu (0–1). */
  span?: number;
  /** Mép dưới mờ dần (khi cắt giữa chừng). */
  fade?: boolean;
  /** Hiện khi chưa có ảnh cho `id`. */
  fallback?: ReactNode;
}) {
  const e = list[id];
  if (!e || !(e.light ?? e.dark)) return <>{fallback}</>;
  const style = { aspectRatio: `${e.width} / ${Math.round(e.height * span)}`, "--shift": `${-top * 100}%` } as CSSProperties;
  return (
    <div className={fade ? "shotcrop shotcrop--fade" : "shotcrop"} style={style}>
      <Shot id={id} alt={alt} className="shotcrop__pic" />
    </div>
  );
}
