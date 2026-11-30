import { Download } from "@/components/Download";
import { Icon } from "@/components/Icon";
import { MacWindow } from "@/components/mock/MacWindow";
import { Phone } from "@/components/mock/Phone";
import { site } from "@/content/site";

export function Hero() {
  const h = site.hero;
  return (
    <section className="section hero" id="top" aria-labelledby="hero-title">
      <div className="wrap hero__grid">
        <div data-enter>
          <p className="hero__eyebrow">{h.eyebrow}</p>
          <h1 id="hero-title">{h.title}</h1>
          <p className="hero__lead">{h.lead}</p>
          <div className="hero__actions">
            <Download platform="ios" />
            <Download platform="mac" variant="glass" />
          </div>
          <ul className="hero__facts">
            {h.facts.map((f) => (
              <li key={f} className="chip glass">
                <Icon name="check" size={16} stroke={2.4} />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <div className="stage">
          <div className="stage__mac">
            <MacWindow shot="mac-today" priority label="Màn Hôm nay của Lười trên Mac: thanh bên các không gian và công cụ ghim, việc cần làm có tag, lịch trong ngày" />
          </div>
          <div className="stage__phone">
            <Phone shot="ios-today" priority label="Màn Hôm nay của Lười trên iPhone: tiến độ, sự kiện kế tiếp, việc cần làm và ba tab Hôm nay, Công cụ, Cài đặt" />
          </div>
        </div>
      </div>
    </section>
  );
}
