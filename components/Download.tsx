import { Icon } from "@/components/Icon";
import { links, site } from "@/content/site";

type Platform = "ios" | "mac";

/**
 * Nút tải cho một nền tảng. Chưa có link (biến NEXT_PUBLIC_*_URL trống)
 * thì hiện nhãn "Sắp ra mắt" và không bấm được.
 */
export function Download({ platform, variant = "primary" }: { platform: Platform; variant?: "primary" | "glass" }) {
  const href = links[platform];
  const label = platform === "ios" ? site.cta.ios : site.cta.mac;
  const cls = variant === "primary" ? "btn btn--primary" : "btn glass glass--liquid";
  const body = (
    <>
      <Icon name={platform === "ios" ? "phone" : "laptop"} size={20} />
      {label}
      {!href && <span className="btn__soon">{site.cta.soon}</span>}
    </>
  );

  if (href) {
    return (
      <a className={cls} href={href} rel="noopener">
        {body}
      </a>
    );
  }
  return (
    <span className={cls} aria-disabled="true">
      {body}
    </span>
  );
}
