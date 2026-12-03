import Link from "next/link";
import { Footer } from "@/components/sections/Footer";
import { legal, type LegalDoc } from "@/content/legal";

/// Trang văn bản (chính sách, hỗ trợ): tiếng Việt trước, tiếng Anh sau, cùng một trang.
export function LegalPage({ vi, en }: { vi: LegalDoc; en: LegalDoc }) {
  return (
    <>
      <header className="legal-top">
        <div className="wrap legal-top__row">
          <Link className="nav__brand" href="/">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo-64.png" alt="" width={32} height={32} />
            Lười
          </Link>
          <a className="legal-top__lang" href="#en">English</a>
        </div>
      </header>
      <main id="noi-dung" className="wrap legal">
        <Doc doc={vi} lang="vi" />
        <Doc doc={en} lang="en" />
      </main>
      <Footer />
    </>
  );
}

function Doc({ doc, lang }: { doc: LegalDoc; lang: "vi" | "en" }) {
  const vi = lang === "vi";
  return (
    <article className="legal__doc" lang={lang} id={vi ? "vi" : "en"}>
      <h1>{doc.title}</h1>
      <p className="legal__meta">
        {vi ? "Cập nhật" : "Updated"} {legal.updated[lang]} · {legal.developer}
      </p>
      <p className="legal__lead">{doc.lead}</p>
      {doc.sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.p?.map((t) => <p key={t}>{t}</p>)}
          {s.ul && (
            <ul>
              {s.ul.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      <section>
        <h2>{vi ? "Liên hệ" : "Contact"}</h2>
        <p>
          {legal.developer}
          {legal.email && (
            <>
              {" · "}
              <a href={`mailto:${legal.email}`}>{legal.email}</a>
            </>
          )}
        </p>
      </section>
    </article>
  );
}
