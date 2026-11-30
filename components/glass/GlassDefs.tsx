/**
 * Bộ lọc SVG cho hiệu ứng khúc xạ của kính lỏng (.glass--liquid).
 * Chỉ Chromium dùng được url() trong backdrop-filter, nên PointerLight
 * bật lớp .lg-refract trên <html> khi chạy trên Chromium.
 */
export function GlassDefs() {
  return (
    <svg className="lg-svg" aria-hidden="true" focusable="false">
      <filter id="lg-liquid" x="0" y="0" width="100%" height="100%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.008 0.012" numOctaves="2" seed="7" result="noise" />
        <feGaussianBlur in="noise" stdDeviation="2" result="soft" />
        <feDisplacementMap in="SourceGraphic" in2="soft" scale="34" xChannelSelector="R" yChannelSelector="G" />
      </filter>
    </svg>
  );
}
