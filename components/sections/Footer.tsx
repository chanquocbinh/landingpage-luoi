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
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
          <a href="#cau-hoi">Câu hỏi</a>
        </nav>
        <span>© 2026 Lười</span>
      </div>
    </footer>
  );
}
