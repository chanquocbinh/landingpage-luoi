"use client";

import { useEffect } from "react";

/** Khoảng cách (px) quanh tấm kính mà vệt sáng còn phản ứng với con trỏ. */
const REACH = 260;

/**
 * Hai việc nhẹ cho lớp kính:
 * 1. Đặt lớp `is-scrolling` trên <html> trong lúc cuộn, để CSS tạm bỏ khúc xạ SVG và dừng nền trôi.
 * 2. Vệt sáng theo con trỏ: chỉ xét các tấm kính đang trên màn hình (IntersectionObserver),
 *    chỉ cập nhật tấm ở gần con trỏ, tối đa một lần mỗi khung hình, và nghỉ khi đang cuộn.
 */
export function PointerLight() {
  useEffect(() => {
    const root = document.documentElement;
    // userAgentData chỉ có trên Chromium, nơi backdrop-filter nhận được url(#lg-liquid).
    if ("userAgentData" in navigator) root.classList.add("lg-refract");

    let scrollTimer = 0;
    let scrolling = false;
    const onScroll = () => {
      if (!scrolling) {
        scrolling = true;
        root.classList.add("is-scrolling");
      }
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrolling = false;
        root.classList.remove("is-scrolling");
      }, 180);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const cleanups: (() => void)[] = [
      () => {
        window.removeEventListener("scroll", onScroll);
        window.clearTimeout(scrollTimer);
        root.classList.remove("is-scrolling");
      },
    ];

    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!still.matches && fine.matches) {
      const visible = new Set<HTMLElement>();
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target as HTMLElement);
          else visible.delete(e.target as HTMLElement);
        }
      });
      document.querySelectorAll<HTMLElement>(".glass").forEach((el) => io.observe(el));

      let frame = 0;
      let x = 0;
      let y = 0;
      const paint = () => {
        frame = 0;
        if (scrolling) return;
        for (const el of visible) {
          const r = el.getBoundingClientRect();
          if (x < r.left - REACH || x > r.right + REACH || y < r.top - REACH || y > r.bottom + REACH) continue;
          el.style.setProperty("--mx", `${Math.round(x - r.left)}px`);
          el.style.setProperty("--my", `${Math.round(y - r.top)}px`);
        }
      };
      const onMove = (e: PointerEvent) => {
        x = e.clientX;
        y = e.clientY;
        if (!frame && !scrolling) frame = requestAnimationFrame(paint);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("pointermove", onMove);
        cancelAnimationFrame(frame);
        io.disconnect();
      });
    }

    return () => cleanups.forEach((f) => f());
  }, []);

  return null;
}
