import { Icon } from "@/components/Icon";
import { ShotCrop } from "@/components/Shot";
import { site } from "@/content/site";

export function Media() {
  const m = site.media;
  return (
    <section className="section" id="anh-pdf" aria-labelledby="media-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2" id="media-title">{m.title}</h2>
          <p className="lead">{m.sub}</p>
        </div>

        <div className="media">
          <article className="tile tile--shot glass">
            <div>
              <h3>{m.capture.title}</h3>
              <p>{m.capture.body}</p>
            </div>
            <ShotCrop
              id="ios-edit" top={0.345} span={0.285} fade={false} alt="Chỉnh ảnh trên iPhone: ảnh chụp màn hình có khung đỏ, mũi tên, chữ chú thích, vùng làm mờ và thanh công cụ vẽ"
              fallback={
              <div className="shot" role="img" aria-label="Ảnh chụp màn hình một hoá đơn chuyển khoản: mũi tên đỏ chỉ vào số tiền, số tài khoản bị làm mờ, thanh công cụ chú thích phía dưới">
                <div className="shot__canvas" aria-hidden="true">
                  <div className="shot__doc">
                    <div className="ui-row" style={{ justifyContent: "space-between" }}>
                      <b>Chuyển khoản thành công</b>
                      <span className="ui-muted">14:05</span>
                    </div>
                    <div className="shot__amount">1.250.000 đ</div>
                    <div className="shot__line"><span className="ui-muted">Tới tài khoản</span><span className="shot__blur">0071 0004 5821</span></div>
                    <div className="shot__line"><span className="ui-muted">Nội dung</span><span>Tiền nhà tháng 12</span></div>
                  </div>
                  <svg className="shot__arrow" viewBox="0 0 120 70" fill="none" stroke="#e5484d" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M112 62C82 58 52 44 22 18" />
                    <path d="M22 18l4 20M22 18l20 3" />
                  </svg>
                  <span className="shot__note">Đã chuyển nha</span>
                </div>
                <div className="shot__bar" aria-hidden="true">
                  {(["swap", "capsule", "text", "sparkle", "drop"] as const).map((n, i) => (
                    <span key={n} className={i === 0 ? "is-on" : undefined}>
                      <Icon name={n} size={15} />
                    </span>
                  ))}
                  <span className="shot__copy">Chép</span>
                </div>
              </div>
              }
            />
          </article>

          <article className="tile tile--sm glass">
            <div className="cutout" aria-hidden="true">
              <span className="cutout__bg" />
              <span className="cutout__fig">
                <Icon name="user" size={54} stroke={1.4} />
              </span>
            </div>
            <div>
              <h3>{m.cutout.title}</h3>
              <p>{m.cutout.body}</p>
            </div>
          </article>

          <article className="tile tile--sm glass">
            <div className="ocr" aria-hidden="true">
              <span className="ocr__sel">Mã đơn: LU-20491</span>
              <span className="ocr__toast"><Icon name="check" size={12} stroke={2.6} />Đã chép chữ</span>
            </div>
            <div>
              <h3>{m.text.title}</h3>
              <p>{m.text.body}</p>
            </div>
          </article>

          <article className="tile tile--sm glass">
            <div className="sign" aria-hidden="true">
              <span className="sign__line" />
              <svg viewBox="0 0 140 40" fill="none" stroke="#1d4ed8" strokeWidth="2.4" strokeLinecap="round">
                <path d="M6 30c10-22 18-22 16-4s14-16 22-12-4 18 6 14 16-18 22-10 2 14 12 10 22-14 30-8" />
              </svg>
              <span className="ui-muted">Trang 3 / 8</span>
            </div>
            <div>
              <h3>{m.pdf.title}</h3>
              <p>{m.pdf.body}</p>
            </div>
          </article>

          <article className="tile tile--sm glass">
            <div className="stickers" aria-hidden="true">
              <span style={{ background: "#fef3c7" }}>😴</span>
              <span style={{ background: "#e8f0fe" }}>🦥</span>
              <span style={{ background: "#dcfce7" }}>👌</span>
            </div>
            <div>
              <h3>{m.sticker.title}</h3>
              <p>{m.sticker.body}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
