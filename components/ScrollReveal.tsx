"use client";

import { useEffect } from "react";

// Những phần tử hiện dần khi cuộn tới và mờ dần khi cuộn qua. Hero có hiệu ứng vào riêng nên không nằm ở đây.
const TARGETS = [
  ".section:not(.hero) .section-head > *",
  ".bento > *",
  ".catalog > *",
  ".media > *",
  ".trio > *",
  ".connect > *",
  ".mac-grid > *",
  ".themes",
  ".widgets > *",
  ".privacy-wrap > *",
  ".close__card",
].join(",");

/**
 * Gắn data-rv cho từng phần tử:
 *   "below" chưa tới (nằm dưới màn hình), "up" đã cuộn qua (nằm trên), "in" đang thấy.
 * CSS lo phần chuyển động; --rv-i là thứ tự trong nhóm để các thẻ hiện lần lượt.
 * Không làm gì khi người dùng giảm chuyển động: nội dung luôn hiện.
 */
export function ScrollReveal() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const els = [...document.querySelectorAll<HTMLElement>(TARGETS)];
    const order = new Map<Element, number>();
    for (const el of els) {
      const parent = el.parentElement;
      const n = order.get(parent!) ?? 0;
      order.set(parent!, n + 1);
      el.style.setProperty("--rv-i", String(Math.min(n, 8)));
      el.dataset.rv = "below";
    }
    // Hero đã có hiệu ứng vào lúc tải: bắt đầu ở trạng thái "in", chỉ mờ đi khi cuộn qua.
    const hero = document.querySelector<HTMLElement>(".hero__grid");
    if (hero) {
      hero.dataset.rv = "in";
      els.push(hero);
    }
    document.documentElement.classList.add("js-reveal");

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          if (e.isIntersecting) el.dataset.rv = "in";
          else el.dataset.rv = e.boundingClientRect.top < 0 ? "up" : "below";
        }
      },
      { threshold: 0.12, rootMargin: "-6% 0px -6% 0px" },
    );
    els.forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.documentElement.classList.remove("js-reveal");
      els.forEach((el) => {
        delete el.dataset.rv;
        el.style.removeProperty("--rv-i");
      });
    };
  }, []);

  return null;
}
