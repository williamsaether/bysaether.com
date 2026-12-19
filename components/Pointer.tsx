"use client";

import { useEffect, useRef } from "react";
import styles from "@/app/page.module.css";

export default function Pointer() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dot = ref.current!;
    const fine = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const events = new AbortController();
    const { signal } = events;
    let x = 0, y = 0, dx = 0, dy = 0, frame = 0, last = 0;
    let pointer = false;

    function request() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function render(now: number) {
      frame = 0;
      const ease = 1 - Math.exp(-Math.min(now - last, 48) / 66);
      last = now;
      dx += (x - dx) * ease;
      dy += (y - dy) * ease;
      dot.style.transform = `translate3d(${dx}px,${dy}px,0)`;
      if (pointer && Math.abs(dx - x) + Math.abs(dy - y) > .2) request();
    }

    function point(target: Element | null) {
      const label = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (dot.dataset.label !== label) {
        dot.dataset.label = label;
        dot.textContent = label;
      }
      dot.toggleAttribute("data-visible", pointer && !target?.closest("input,textarea,button[type=submit]"));
    }

    function hide() {
      pointer = false;
      point(null);
      request();
    }
    window.addEventListener("pointermove", e => {
      if (!fine.matches || e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!pointer) {
        dx = x;
        dy = y;
      }
      pointer = true;
      point(e.target as Element);
      request();
    }, { signal, passive: true });
    document.documentElement.addEventListener("pointerleave", hide, { signal });
    window.addEventListener("blur", hide, { signal });
    window.addEventListener("keydown", hide, { signal });
    fine.addEventListener("change", hide, { signal });
    window.addEventListener("scroll", () => {
      if (pointer) point(document.elementFromPoint(x, y));
    }, { signal, passive: true });
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
    };
  }, []);
  return <div ref={ref} className={styles.follower} data-follower aria-hidden />;
}
