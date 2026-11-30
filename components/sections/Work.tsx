import { Icon } from "@/components/Icon";
import { ShotCrop } from "@/components/Shot";
import { site } from "@/content/site";

// Clipboard (Mac) và ghi cuộc họp (iPhone, Mac): ảnh chụp app thật, chưa có ảnh thì hiện bản vẽ.
export function Work() {
  const t = site.work;
  return (
    <section className="section" id="clipboard-hop" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2" id="work-title">{t.title}</h2>
          <p className="lead">{t.sub}</p>
        </div>

        <div className="trio trio--two">
          <article className="panel glass">
            <div>
              <h3>{t.clip.title}</h3>
              <p>{t.clip.body}</p>
            </div>
            <ShotCrop
              id="mac-clipboard"
              top={0}
              span={1}
              fade={false}
              alt="Trang Clipboard trên Mac: chip lọc theo loại và các mục đã sao chép"
              fallback={
                <div className="clipl" role="img" aria-label="Bảng clipboard: chip lọc Tất cả, Chữ, Ảnh, File và bốn mục đã sao chép">
                  <div className="clipl__chips" aria-hidden="true">
                    <span className="is-on">Tất cả</span>
                    <span>Chữ</span>
                    <span>Ảnh</span>
                    <span>File</span>
                  </div>
                  {[
                    { i: "text", t: "Số tài khoản: 0071 0004 5821", s: "Chữ · vừa xong", on: true },
                    { i: "camera", t: "Ảnh chụp màn hình 14:05", s: "Ảnh · 2 phút trước" },
                    { i: "doc", t: "bao-gia-thang-12.pdf", s: "File · 18 phút trước" },
                    { i: "text", t: "Hẹn 16:00 ở phòng họp 2", s: "Chữ · 1 giờ trước" },
                  ].map((x) => (
                    <div key={x.t} className={`clipl__row ${x.on ? "is-on" : ""}`} aria-hidden="true">
                      <span className="clipl__ic"><Icon name={x.i as "text"} size={14} /></span>
                      <div style={{ minWidth: 0 }}>
                        <div className="clipl__t">{x.t}</div>
                        <div className="ui-muted" style={{ fontSize: 11 }}>{x.s}</div>
                      </div>
                    </div>
                  ))}
                  <div className="clipl__key" aria-hidden="true"><kbd>⌃</kbd><kbd>⌥</kbd><kbd>V</kbd></div>
                </div>
              }
            />
          </article>

          <article className="panel glass">
            <div>
              <h3>{t.meeting.title}</h3>
              <p>{t.meeting.body}</p>
            </div>
            <ShotCrop
              id="ios-meeting"
              span={0.42}
              alt="Ghi cuộc họp trên iPhone: chọn micro hoặc âm thanh iPhone, nhận dạng trên máy, nút Bắt đầu ghi"
            />
          </article>
        </div>
      </div>
    </section>
  );
}
