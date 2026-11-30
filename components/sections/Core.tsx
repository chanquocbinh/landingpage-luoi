import { Icon } from "@/components/Icon";
import { ShotCrop } from "@/components/Shot";
import { site } from "@/content/site";

// Một tuần của lịch Lười: ngày dương và ngày âm (VietLunar: 30/11/2026 là 22/10 âm lịch).
const week = [
  { d: 30, l: "22/10", w: "T2", on: true },
  { d: 1, l: "23", w: "T3" },
  { d: 2, l: "24", w: "T4" },
  { d: 3, l: "25", w: "T5", dot: true },
  { d: 4, l: "26", w: "T6" },
  { d: 5, l: "27", w: "T7" },
  { d: 6, l: "28", w: "CN" },
];

export function Core() {
  const c = site.core;
  return (
    <section className="section" id="loi" aria-labelledby="core-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2" id="core-title">{c.title}</h2>
          <p className="lead">{c.sub}</p>
        </div>

        <div className="bento">
          <article className="tile tile--tasks glass">
            <div>
              <h3>{c.tasks.title}</h3>
              <p>{c.tasks.body}</p>
            </div>
            <div className="tile__visual" style={{ display: "grid", gap: 8 }}>
              <div className="chips" aria-hidden="true">
                <span className="chipsel chipsel--on">Tất cả</span>
                <span className="chipsel"><i style={{ background: "#2563eb" }} />Công việc</span>
                <span className="chipsel"><i style={{ background: "#15803d" }} />Cá nhân</span>
                <span className="chipsel"><i style={{ background: "#c2410c" }} />Nhà cửa</span>
              </div>
              {[
                { t: "Gửi báo giá cho khách", s: "Hôm nay · 30 phút", tags: [["Công việc", "work"]], p: "high", pl: "Cao" },
                { t: "Sửa slide họp thứ Năm", s: "Thứ Năm · 1 giờ", tags: [["Công việc", "work"]], p: "med", pl: "Vừa" },
                { t: "Gọi thợ sửa máy lạnh", s: "Mai", tags: [["Nhà cửa", "house"], ["Cá nhân", "home"]], p: "med", pl: "Vừa" },
                { t: "Mua quà sinh nhật mẹ", s: "Thứ Bảy", tags: [["Cá nhân", "home"]], p: "low", pl: "Thấp" },
              ].map((x) => (
                <div key={x.t} className="ui-card ui-task">
                  <span className="ui-check" />
                  <div style={{ minWidth: 0 }}>
                    <div className="ui-task__title">{x.t}</div>
                    <div className="ui-row" style={{ gap: 6, marginTop: 3 }}>
                      <span className="ui-task__sub">{x.s}</span>
                      {x.tags.map(([n, k]) => (
                        <span key={n} className={`tag tag--${k}`}>{n}</span>
                      ))}
                    </div>
                  </div>
                  <span className={`prio prio--${x.p}`}>{x.pl}</span>
                </div>
              ))}
              <div className="ui-card ui-task ui-task--done">
                <span className="ui-check ui-check--done">
                  <Icon name="check" size={9} stroke={3} />
                </span>
                <div>
                  <div className="ui-task__title">Đóng tiền điện tháng 11</div>
                  <div className="ui-task__sub">Xong lúc 09:12</div>
                </div>
              </div>
            </div>
            <div className="quick" aria-hidden="true">
              <div className="quick__in">
                <Icon name="plus" size={15} />
                Mua sữa mai !cao
                <span className="caret" />
              </div>
              <div className="quick__out">
                <span><Icon name="calendar" size={12} />Ngày mai</span>
                <span className="red">Ưu tiên cao</span>
              </div>
            </div>
          </article>

          <article className="tile tile--locked glass">
            <div>
              <h3>{c.locked.title}</h3>
              <p>{c.locked.body}</p>
            </div>
            <div className="tile__visual ui-card locked" style={{ padding: 16 }}>
              <div className="locked__text" aria-hidden="true">
                <div className="ui-serif" style={{ fontSize: 20 }}>Mật khẩu wifi nhà</div>
                <p style={{ margin: "6px 0 0", color: "#5b6070" }}>
                  Tầng trệt và tầng hai, đổi lần cuối tháng 9. Router để sau tủ giày.
                </p>
              </div>
              <div className="locked__veil" style={{ color: "#17181c" }}>
                <svg className="faceid" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 14V9a5 5 0 0 1 5-5h5M30 4h5a5 5 0 0 1 5 5v5M40 30v5a5 5 0 0 1-5 5h-5M14 40H9a5 5 0 0 1-5-5v-5" />
                  <path d="M15 16v3M29 16v3M22 16v8h-2M16 29c3.5 3 8.5 3 12 0" />
                </svg>
                <span>Mở bằng Face ID</span>
              </div>
            </div>
          </article>

          <article className="tile tile--lunar glass">
            <div>
              <h3>{c.lunar.title}</h3>
              <p>{c.lunar.body}</p>
            </div>
            <ShotCrop
              id="ios-calendar" top={0.298} span={0.132} fade={false} alt="Lịch trên iPhone: một tuần, ngày âm nhỏ dưới mỗi ngày dương, chấm màu cho ngày có sự kiện"
              fallback={
              <div className="tile__visual ui-card" style={{ padding: 12 }} aria-hidden="true">
                <div className="week">
                  {week.map((x) => (
                    <span key={x.d} className={x.on ? "is-on" : undefined}>
                      <small>{x.w}</small>
                      <b>{x.d}</b>
                      <em>{x.l}</em>
                      {x.dot && <i />}
                    </span>
                  ))}
                </div>
                <div className="ui-row" style={{ marginTop: 10, gap: 8 }}>
                  <span className="ui-dot" style={{ background: "#c2410c", width: 8, height: 8 }} />
                  <span style={{ fontWeight: 600 }}>Giỗ ông nội</span>
                  <span className="ui-muted" style={{ marginLeft: "auto" }}>25/10 ÂL · còn 3 ngày</span>
                </div>
              </div>
              }
            />
          </article>

          <article className="tile tile--alarm glass">
            <div>
              <h3>{c.alarm.title}</h3>
              <p>{c.alarm.body}</p>
            </div>
            <div className="tile__visual ui-card alarm" aria-hidden="true">
              <div>
                <div className="alarm__time">06:30</div>
                <div className="ui-muted">Dậy chạy bộ · T2 đến T6</div>
              </div>
              <span className="switch switch--on"><i /></span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
