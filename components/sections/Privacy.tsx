import { Icon, type IconName } from "@/components/Icon";
import { site } from "@/content/site";

const icons: IconName[] = ["cloud", "lock", "scan"];

export function Privacy() {
  const p = site.privacy;
  return (
    <section className="section" id="rieng-tu" aria-labelledby="privacy-title">
      <div className="wrap privacy-wrap">
        <div>
          <h2 className="h2" id="privacy-title">{p.title}</h2>
          <p className="lead">{p.sub}</p>
          <div className="privacy">
            {p.items.map((it, i) => (
              <article key={it.title} className="priv">
                <span className="priv__ic">
                  <Icon name={icons[i]} size={20} />
                </span>
                <div>
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="faq glass" id="cau-hoi">
          <h3 className="faq__title">Câu hỏi hay gặp</h3>
          {p.faq.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                {f.q}
                <Icon name="plus" size={18} />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
