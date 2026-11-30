"use client";

import { useState, type CSSProperties } from "react";
import { Icon } from "@/components/Icon";
import { site } from "@/content/site";

// Mười một theme dựng sẵn của app (SharedCore/Theme.swift, WidgetTheme.builtIns).
const themes = [
  { id: "blue", name: "Blue", c1: "#2563EB", c2: "#6FA3F3", tx: "#FFFFFF", sub: "rgba(255,255,255,.86)", ac: "#FFFFFF" },
  { id: "navy", name: "Navy", c1: "#1E3A8A", c2: "#3B67C9", tx: "#FFFFFF", sub: "rgba(255,255,255,.84)", ac: "#8DB9F5" },
  { id: "milk", name: "Milk", c1: "#FFFFFF", c2: "#E9EEF7", tx: "#17181C", sub: "#5B6070", ac: "#2563EB" },
  { id: "ink", name: "Ink", c1: "#1C1D22", c2: "#3A3D47", tx: "#FFFFFF", sub: "#C5C9D2", ac: "#8DB9F5" },
  { id: "sky", name: "Sky", c1: "#DCE8FB", c2: "#F5F8FE", tx: "#17181C", sub: "#3F4A5E", ac: "#1D4ED8" },
  { id: "sand", name: "Sand", c1: "#EFE8DD", c2: "#FAF6F0", tx: "#1F1B16", sub: "#5C5246", ac: "#9A3D0B" },
  { id: "mint", name: "Mint", c1: "#D8F3E6", c2: "#F2FBF6", tx: "#123524", sub: "#3D6352", ac: "#15803D" },
  { id: "rose", name: "Rose", c1: "#FBE1E6", c2: "#FFF4F6", tx: "#3B1220", sub: "#7A4555", ac: "#BE185D" },
  { id: "sunset", name: "Sunset", c1: "#F97316", c2: "#FBBF24", tx: "#FFFFFF", sub: "rgba(255,255,255,.86)", ac: "#FFFFFF" },
  { id: "forest", name: "Forest", c1: "#14532D", c2: "#2F7A4F", tx: "#FFFFFF", sub: "#D1E7DA", ac: "#86EFAC" },
  { id: "lavender", name: "Lavender", c1: "#E9E3FB", c2: "#F7F4FE", tx: "#241A45", sub: "#5B4F86", ac: "#7C3AED" },
] as const;

export function Widgets() {
  const [id, setId] = useState<string>("blue");
  const t = themes.find((x) => x.id === id) ?? themes[0];
  const vars = { "--c1": t.c1, "--c2": t.c2, "--tx": t.tx, "--sub": t.sub, "--ac": t.ac } as CSSProperties;
  const w = site.widget;

  return (
    <section className="section" id="widget" aria-labelledby="widget-title">
      <div className="wrap">
        <div className="section-head">
          <h2 className="h2" id="widget-title">{w.title}</h2>
          <p className="lead">{w.sub}</p>
        </div>

        <div className="themes" role="group" aria-label="Chọn theme widget">
          {themes.map((x) => (
            <button
              key={x.id}
              type="button"
              className="theme-btn glass"
              aria-pressed={x.id === id}
              onClick={() => setId(x.id)}
            >
              <span className="theme-btn__sw" style={{ background: `linear-gradient(160deg, ${x.c1}, ${x.c2})` }} />
              {x.name}
            </button>
          ))}
        </div>

        <div className="widgets" style={vars} aria-live="polite">
          <div className="w w--m" role="img" aria-label={`Widget ghi chú theme ${t.name}`}>
            <div className="w__cap">Ghi chú · Cá nhân</div>
            <div className="w__title">Quà Noel cho nhà</div>
            <div className="w__list" style={{ marginTop: 12 }}>
              {["Áo len cho bố", "Sách tranh cho bé", "Nến thơm cho mẹ"].map((x) => (
                <div key={x} className="w__item">
                  <span style={{ color: "var(--ac)" }}>•</span>
                  {x}
                </div>
              ))}
            </div>
          </div>

          <div className="w" role="img" aria-label={`Widget việc cần làm theme ${t.name}`}>
            <div className="w__cap">Việc cần làm</div>
            <div className="w__title">3 việc</div>
            <div className="w__list" style={{ marginTop: 14 }}>
              {[
                { x: "Gửi báo giá", on: false },
                { x: "Mua sữa", on: false },
                { x: "Đóng tiền điện", on: true },
              ].map((r) => (
                <div key={r.x} className="w__item">
                  <span className={`w__box ${r.on ? "w__box--on" : ""}`} />
                  <span style={r.on ? { opacity: 0.6, textDecoration: "line-through" } : undefined}>{r.x}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w" role="img" aria-label={`Widget lịch âm theme ${t.name}`}>
            <div className="w__cap">Âm lịch</div>
            <div className="w__title" style={{ fontSize: 44, marginTop: "auto" }}>22</div>
            <div className="w__sub">Tháng Mười · Bính Ngọ</div>
            <div className="w__sub" style={{ marginTop: 6 }}>Dương lịch 30/11</div>
          </div>

          <div className="w w--m" role="img" aria-label={`Widget lịch hôm nay theme ${t.name}`}>
            <div className="w__cap">Thứ Hai 30 · Hôm nay và sắp tới</div>
            <div className="w__list" style={{ marginTop: 12, gap: 10 }}>
              {[
                { h: "16:00", x: "Họp nhóm thiết kế", s: "Phòng họp 2" },
                { h: "19:30", x: "Ăn tối với gia đình", s: "Nhà ngoại" },
                { h: "T5 25/10", x: "Giỗ ông nội", s: "Âm lịch" },
              ].map((e) => (
                <div key={e.x} className="w__item" style={{ alignItems: "baseline" }}>
                  <span style={{ width: 68, flex: "none", color: "var(--sub)", fontVariantNumeric: "tabular-nums" }}>{e.h}</span>
                  <span style={{ fontWeight: 600 }}>{e.x}</span>
                  <span className="w__sub" style={{ marginLeft: "auto" }}>{e.s}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="w" role="img" aria-label={`Widget QR nhận tiền theme ${t.name}`}>
            <div className="w__cap">QR nhận tiền</div>
            <div className="w__qr" aria-hidden="true">
              <Icon name="qr" size={56} stroke={1.4} />
            </div>
            <div className="w__sub" style={{ textAlign: "center" }}>Tài khoản chính</div>
          </div>

          <div className="w" role="img" aria-label={`Widget hôm nay ăn gì theme ${t.name}`}>
            <div className="w__cap">Hôm nay ăn gì?</div>
            <div className="w__title" style={{ marginTop: "auto" }}>Bún chả</div>
            <div className="w__sub">Quán quen · 650 m</div>
            <div className="w__item" style={{ marginTop: 10 }}>
              <span className="w__plus" style={{ marginLeft: 0, width: "auto", padding: "0 12px", borderRadius: 999 }}>Đi thôi</span>
            </div>
          </div>
          <div className="extra glass w-span2">
            <div className="extra__icons" aria-hidden="true">
              <span><Icon name="list" size={18} /></span>
              <span><Icon name="calendar" size={18} /></span>
              <span><Icon name="bell" size={18} /></span>
            </div>
            {w.lock}
          </div>
          <div className="extra glass w-span2">
            <div className="extra__icons" aria-hidden="true">
              <span className="on"><Icon name="plus" size={18} /></span>
              <span><Icon name="qr" size={18} /></span>
              <span><Icon name="mic" size={18} /></span>
            </div>
            {w.control}
          </div>
        </div>
      </div>
    </section>
  );
}
