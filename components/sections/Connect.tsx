import { Icon, type IconName } from "@/components/Icon";
import { site } from "@/content/site";

const pointIcons: IconName[] = ["lock", "cloud", "keyboard"];

export function Connect() {
  const c = site.connect;
  return (
    <section className="section band" id="ket-noi" aria-labelledby="connect-title">
      <div className="wrap connect">
        <div>
          <h2 className="h2" id="connect-title">{c.title}</h2>
          <p className="lead">{c.sub}</p>
          <ul className="points">
            {c.points.map((p, i) => (
              <li key={p.title}>
                <span className="points__ic"><Icon name={pointIcons[i]} size={18} /></span>
                <div>
                  <b>{p.title}</b>
                  <span>{p.body}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="remote" role="img" aria-label="iPhone đang điều khiển Mac: phía trên là màn hình Mac thu nhỏ, phía dưới là trackpad và hàng phím, bên cạnh là thẻ gửi 5 ảnh sang Mac đang chạy 62%">
          <div className="phone phone--remote" aria-hidden="true">
            <div className="phone__screen remote__screen">
              <div className="phone__island" />
              <div className="remote__top">
                <span>‹ MacBook Air</span>
                <span className="remote__live"><i />Đã nối</span>
              </div>
              <div className="remote__mirror">
                <div className="remote__menubar" />
                <div className="remote__win">
                  <span /><span /><span />
                </div>
                <svg className="remote__cursor" viewBox="0 0 12 18" aria-hidden="true">
                  <path d="M1 1v14l3.6-3.4 2.6 5.6 2.2-1-2.6-5.4H12z" fill="#17181c" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round" />
                </svg>
              </div>
              <div className="pad">
                <span className="pad__finger" />
                <span className="pad__hint">Một ngón di chuyển · Hai ngón cuộn</span>
              </div>
              <div className="remote__keys">
                <span>esc</span><span>⌘</span><span>⌥</span><span>⇥</span><span className="wide">Gõ chữ</span>
              </div>
            </div>
          </div>
          <div className="xfer glass" aria-hidden="true">
            <span className="xfer__ic"><Icon name="transfer" size={18} /></span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <b>Gửi 5 ảnh sang Mac</b>
              <div className="ui-bar"><i style={{ width: "62%" }} /></div>
            </div>
            <span className="xfer__pct">62%</span>
          </div>
        </div>
      </div>
    </section>
  );
}
