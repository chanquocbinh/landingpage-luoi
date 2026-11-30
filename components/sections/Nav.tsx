import { site } from "@/content/site";

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap">
        <nav className="nav__bar glass glass--liquid" aria-label="Chính">
          <a className="nav__brand" href="#top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-64.png" alt="" width={40} height={40} />
            Lười
          </a>
          <ul className="nav__links">
            {site.nav.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary nav__cta" href="#tai-ve">
            {site.cta.nav}
          </a>
        </nav>
      </div>
    </header>
  );
}
