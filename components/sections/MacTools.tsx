import { Icon } from "@/components/Icon";
import { ShotCrop } from "@/components/Shot";
import { site } from "@/content/site";

const accounts = [
  { tool: "Claude Code", name: "Cá nhân", c: "#c2410c", l: "C", s: 34, w: 61, use: true },
  { tool: "Claude Code", name: "Công việc", c: "#c2410c", l: "C", s: 8, w: 22, use: false },
  { tool: "Codex", name: "Cá nhân", c: "#17181c", l: "X", s: 52, w: 40, use: true },
];

// Thanh dung lượng của Dọn dẹp máy: đang dùng, dọn được, trống (docs/CLEANER.md).
const junk = [
  { n: "Cache ứng dụng", v: "6,4 GB" },
  { n: "Rác lập trình", v: "7,3 GB" },
  { n: "Xcode", v: "3,9 GB" },
  { n: "Bộ cài cũ", v: "2,2 GB" },
  { n: "Thùng rác", v: "1,8 GB" },
  { n: "Log", v: "0,9 GB" },
];

export function MacTools() {
  const m = site.mac;
  return (
    <section className="section" id="may-mac" aria-labelledby="mac-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2" id="mac-title">{m.title}</h2>
          <p className="lead">{m.sub}</p>
        </div>

        <div className="mac-grid">
          <article className="panel glass mac-grid__big">
            <div>
              <h3>{m.cleaner.title}</h3>
              <p>{m.cleaner.body}</p>
            </div>
            <ShotCrop
              id="mac-cleaner" top={0} span={1} fade={false} alt="Trang Dọn dẹp máy trên Mac: dung lượng ổ đĩa, các nhóm rác dọn được và nút Dọn"
              fallback={
              <div className="clean" role="img" aria-label="Ổ Macintosh HD 494 GB: đang dùng 310 GB, dọn được 22,5 GB, còn trống 161 GB">
                <div className="ui-row" style={{ justifyContent: "space-between" }} aria-hidden="true">
                  <b>Macintosh HD</b>
                  <span className="ui-muted">161 GB trống / 494 GB</span>
                </div>
                <div className="clean__bar" aria-hidden="true">
                  <i style={{ width: "58%" }} />
                  <i className="clean__junk" style={{ width: "5%" }} />
                </div>
                <div className="clean__legend" aria-hidden="true">
                  <span><i />Đang dùng</span>
                  <span><i className="clean__junk" />Dọn được 22,5 GB</span>
                  <span><i className="clean__free" />Trống</span>
                </div>
                <div className="clean__rows" aria-hidden="true">
                  {junk.map((j) => (
                    <div key={j.n} className="clean__row">
                      <span className="ui-check ui-check--done"><Icon name="check" size={9} stroke={3} /></span>
                      {j.n}
                      <span className="ui-muted">{j.v}</span>
                    </div>
                  ))}
                </div>
                <span className="clean__go" aria-hidden="true">Dọn 22,5 GB</span>
              </div>
              }
            />
          </article>

          <div className="mac-grid__side">
            <article className="panel glass">
              <div className="island" role="img" aria-label="Đảo nổi trên notch: bên trái biểu tượng ghi âm, bên phải thời gian 12:48">
                <div className="island__menubar" aria-hidden="true">
                  <span className="island__pill">
                    <span className="island__wing"><span className="meet__rec" /></span>
                    <span className="island__notch" />
                    <span className="island__wing">12:48</span>
                  </span>
                </div>
              </div>
              <div>
                <h3>{m.island.title}</h3>
                <p>{m.island.body}</p>
              </div>
            </article>

            <article className="panel glass">
              <ShotCrop
                id="mac-accounts" top={0} span={1} fade={false} alt="Trang Tài khoản AI trên Mac: mức dùng 5 giờ và hằng tuần của từng tài khoản Claude Code, Codex"
                fallback={
                <div className="acct" role="img" aria-label="Trang Tài khoản AI: mức dùng 5 giờ và hằng tuần của từng tài khoản">
                  {accounts.map((a) => (
                    <div key={a.tool + a.name} className="acct__row" aria-hidden="true">
                      <span className="acct__logo" style={{ background: a.c }}>{a.l}</span>
                      <div>
                        <div className="acct__name">{a.tool} · {a.name}</div>
                        <div className="acct__bars">
                          <div className="ui-row">
                            <span>5 giờ</span>
                            <div className="ui-bar"><i style={{ width: `${a.s}%` }} /></div>
                          </div>
                          <div className="ui-row">
                            <span>Tuần</span>
                            <div className="ui-bar"><i style={{ width: `${a.w}%` }} /></div>
                          </div>
                        </div>
                      </div>
                      <span className={`pill ${a.use ? "pill--use" : "pill--switch"}`}>{a.use ? "Đang dùng" : "Chuyển"}</span>
                    </div>
                  ))}
                </div>
                }
              />
              <div>
                <h3>{m.ai.title}</h3>
                <p>{m.ai.body}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
