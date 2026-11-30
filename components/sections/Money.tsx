import { Icon } from "@/components/Icon";
import { ShotCrop } from "@/components/Shot";
import { site } from "@/content/site";

export function Money() {
  const m = site.money;
  return (
    <section className="section" id="tien" aria-labelledby="money-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2" id="money-title">{m.title}</h2>
          <p className="lead">{m.sub}</p>
        </div>

        <div className="trio">
          <article className="panel glass">
            <ShotCrop
              id="ios-qr" span={0.42} alt="Trang QR nhận tiền trên iPhone: thẻ QR tài khoản chính và lối mở nhanh trên widget, màn hình khoá"
              fallback={
              <div className="card-ui" role="img" aria-label="Thẻ QR nhận tiền hiện trên màn hình khoá">
                <div className="qr" aria-hidden="true">
                  <div style={{ fontWeight: 600 }}>Tài khoản chính</div>
                  <div className="qr__code">
                    <Icon name="qr" size={84} stroke={1.3} className="qr__svg" />
                  </div>
                  <div style={{ opacity: 0.86 }}>Quét để chuyển khoản</div>
                </div>
              </div>
              }
            />
            <div>
              <h3>{m.qr.title}</h3>
              <p>{m.qr.body}</p>
            </div>
          </article>

          <article className="panel glass">
            <ShotCrop
              id="ios-bill" span={0.42} alt="Lịch sử chia bill trên iPhone: các bill gần đây, ai đã trả, còn phải thu bao nhiêu"
              fallback={
              <div className="card-ui" role="img" aria-label="Chia bill bữa trưa 640.000 đồng cho bốn người theo món">
                <div className="bill" aria-hidden="true">
                  <div className="ui-row">
                    <b>Bữa trưa thứ Hai</b>
                    <b>640.000 đ</b>
                  </div>
                  {[
                    { n: "B", c: "#2563eb", name: "Bình", v: "185.000" },
                    { n: "L", c: "#c2410c", name: "Linh", v: "160.000" },
                    { n: "T", c: "#15803d", name: "Tú", v: "150.000" },
                    { n: "H", c: "#17181c", name: "Hà", v: "145.000" },
                  ].map((p) => (
                    <div key={p.name} className="ui-row">
                      <span className="ui-row" style={{ gap: 8 }}>
                        <span className="avatar" style={{ background: p.c }}>{p.n}</span>
                        {p.name}
                      </span>
                      <span className="ui-muted">{p.v} đ</span>
                    </div>
                  ))}
                </div>
              </div>
              }
            />
            <div>
              <h3>{m.bill.title}</h3>
              <p>{m.bill.body}</p>
            </div>
          </article>

          <article className="panel glass">
            <ShotCrop
              id="ios-food" span={0.42} alt="Hôm nay ăn gì trên iPhone: gợi ý một quán trong sổ quán, khoảng cách và lần ăn gần nhất"
              fallback={
              <div className="card-ui" role="img" aria-label="Gợi ý hôm nay ăn bún chả, quán quen cách 650 mét">
                <div className="food" aria-hidden="true">
                  <span className="food__plate"><Icon name="fork" size={34} stroke={1.5} /></span>
                  <span className="food__name">Bún chả</span>
                  <span className="ui-muted" style={{ fontSize: 13 }}>Quán quen · 650 m · lần cuối 9 ngày trước</span>
                </div>
              </div>
              }
            />
            <div>
              <h3>{m.food.title}</h3>
              <p>{m.food.body}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
