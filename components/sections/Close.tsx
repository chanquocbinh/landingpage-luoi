import { Download } from "@/components/Download";
import { site } from "@/content/site";

export function Close() {
  const c = site.close;
  const ic = site.icons;
  return (
    <section className="section close" id="tai-ve" aria-labelledby="close-title">
      <div className="wrap">
        <div className="close__card glass glass--strong">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="close__logo" src="/logo.png" alt="Icon app Lười: con lười treo trên cành" width={112} height={112} />
          <h2 className="h2" id="close-title">{c.line}</h2>
          <p className="lead">{c.sub}</p>
          <div className="close__actions">
            <Download platform="ios" />
            <Download platform="mac" variant="glass" />
          </div>

          <div className="close__icons" id="icon">
            <p>{ic.title}</p>
            <ul className="shelf">
              {ic.list.map((x) => (
                <li key={x.id} className="appicon">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/icons/${x.id}.png`} alt={`Icon Lười bản ${x.name}`} width={64} height={64} loading="lazy" />
                  <span>{x.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
