"use client";

import { useState } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { site, type Platform } from "@/content/site";

// Biểu tượng của từng công cụ, gần với SF Symbol trong ToolSpec của app.
const icons: Record<string, IconName> = {
  sticker: "smile",
  edit: "wand",
  batch: "stack",
  text: "scan",
  cutout: "person",
  video: "film",
  capture: "camera",
  record: "record",
  pdf: "doc",
  pdfbatch: "docs",
  convert: "swap",
  snippets: "text",
  meeting: "mic",
  clipboard: "clip",
  remote: "monitor",
  transfer: "transfer",
  accounts: "user",
  qr: "qr",
  bill: "receipt",
  food: "fork",
  cleaner: "broom",
  island: "capsule",
  bookmarks: "bookmark",
  monitor: "cpu",
};

type Filter = "all" | "ios" | "mac";

function shows(on: Platform, f: Filter) {
  return f === "all" || on === "both" || on === f;
}

export function ToolCatalog() {
  const t = site.tools;
  const [f, setF] = useState<Filter>("all");
  const total = t.groups.reduce((n, g) => n + g.items.filter((x) => shows(x.on, f)).length, 0);

  return (
    <section className="section section--tall" id="cong-cu" aria-labelledby="tools-title">
      <div className="wrap">
        <div className="section-head section-head--row">
          <div>
            <h2 className="h2" id="tools-title">{t.title}</h2>
            <p className="lead">{t.sub}</p>
          </div>
          <div className="seg glass" role="group" aria-label="Lọc công cụ theo máy">
            {t.filters.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={f === x.id}
                onClick={() => setF(x.id as Filter)}
              >
                {x.label}
              </button>
            ))}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          Đang hiện {total} công cụ
        </p>

        <div className="catalog">
          {t.groups.map((g) => (
            <section key={g.id} className={`cat glass cat--${g.id}`} aria-labelledby={`cat-${g.id}`}>
              <h3 id={`cat-${g.id}`}>
                {g.name}
                <span>{g.items.filter((x) => shows(x.on, f)).length}</span>
              </h3>
              <ul>
                {g.items.map((x) => {
                  const on = shows(x.on, f);
                  return (
                    <li key={x.id} className={on ? undefined : "is-off"} aria-hidden={!on}>
                      <span className="cat__ic">
                        <Icon name={icons[x.id] ?? "grid"} size={17} />
                      </span>
                      <span className="cat__txt">
                        <b>{x.name}</b>
                        <span>{x.sub}</span>
                      </span>
                      <span className={`plat plat--${x.on}`}>{t.platformLabel[x.on]}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
