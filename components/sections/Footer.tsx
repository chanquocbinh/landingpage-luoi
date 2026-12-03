import Link from "next/link";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer__row">
        <span className="footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-64.png" alt="" width={28} height={28} />
          Lười
        </span>
        <nav aria-label="Chân trang">
          {site.nav.map((l) => (
            <Link key={l.href} href={`/${l.href}`}>
              {l.label}
            </Link>
          ))}
          <Link href="/#cau-hoi">Câu hỏi</Link>
          <Link href="/support">Hỗ trợ</Link>
          <Link href="/privacy">Quyền riêng tư</Link>
        </nav>
        <span>© 2026 Lười</span>
      </div>
    </footer>
  );
}
