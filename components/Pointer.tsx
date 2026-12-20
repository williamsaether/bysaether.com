"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/app/page.module.css";

export default function Pointer() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const media = matchMedia("(min-width: 741px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const sync = () => setEnabled(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  return enabled ? <MousePointer /> : null;
}

const trailSize = 320;
const lifetime = 320;

function MousePointer() {
  const trail = useRef<HTMLCanvasElement>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dot = ref.current!;
    const canvas = trail.current!;
    const ctx = canvas.getContext("2d");
    const path: { x: number; y: number; time: number }[] = [];
    const events = new AbortController();
    const { signal } = events;
    let x = 0, y = 0, dx = 0, dy = 0, frame = 0, last = 0;
    let pointer = false;

    function drawTrail(now: number) {
      if (!ctx || !path.length) return;
      ctx.clearRect(0, 0, trailSize, trailSize);
      while (path.length && now - path[0].time >= lifetime) path.shift();
      if (path.length < 2) return;

      // Fit the recent path in a small surface, even on high-DPI displays.
      let left = x, top = y, length = 0;
      for (let i = path.length - 1; i > 0; i--) {
        const a = path[i - 1], b = path[i];
        length += Math.hypot(b.x - a.x, b.y - a.y);
        if (length > trailSize - 48) {
          path.splice(0, i);
          break;
        }
        left = Math.min(left, a.x);
        top = Math.min(top, a.y);
      }
      left = Math.floor(left) - 24;
      top = Math.floor(top) - 24;
      canvas.style.transform = `translate3d(${left}px,${top}px,0)`;
      ctx.lineCap = "round";
      for (let i = 1; i < path.length; i++) {
        const a = path[i - 1], b = path[i];
        const strength = Math.min(1, 1 - (now - a.time) / lifetime) * Math.min(1, i / 5);
        ctx.beginPath();
        ctx.moveTo(a.x - left, a.y - top);
        ctx.lineTo(b.x - left, b.y - top);
        ctx.strokeStyle = `hsl(${264 - 102 * strength} 92% 65%)`;
        for (const width of [22, 11, 4]) {
          ctx.lineWidth = width * strength;
          ctx.globalAlpha = strength * (width === 4 ? .5 : .12);
          ctx.stroke();
        }
      }
    }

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
      const distance = Math.abs(dx - x) + Math.abs(dy - y);
      drawTrail(now);
      if ((pointer && distance > .2) || path.length) request();
    }

    function point(target: Element | null) {
      const label = target?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      if (dot.dataset.label !== label) {
        dot.dataset.label = label;
        dot.textContent = label;
      }
      dot.toggleAttribute("data-visible", pointer && !target?.closest("input,textarea,button[type=submit]"));
      if (label || !dot.hasAttribute("data-visible")) {
        path.length = 0;
        ctx?.clearRect(0, 0, trailSize, trailSize);
      }
    }

    function hide() {
      pointer = false;
      point(null);
      request();
    }
    window.addEventListener("pointermove", e => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      if (!pointer) {
        dx = x;
        dy = y;
      }
      pointer = true;
      point(e.target as Element);
      if (ctx && dot.hasAttribute("data-visible") && !dot.dataset.label) {
        const previous = path.at(-1);
        if (!previous || Math.hypot(x - previous.x, y - previous.y) >= 4) {
          path.push({ x, y, time: performance.now() });
          if (path.length > 32) path.shift();
        }
      }
      request();
    }, { signal, passive: true });
    document.documentElement.addEventListener("pointerleave", hide, { signal });
    window.addEventListener("blur", hide, { signal });
    window.addEventListener("keydown", hide, { signal });
    window.addEventListener("scroll", () => {
      if (pointer) point(document.elementFromPoint(x, y));
    }, { signal, passive: true });
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <>
      <canvas ref={trail} width={trailSize} height={trailSize} className={styles.trail} data-aurora-trail aria-hidden />
      <div ref={ref} className={styles.follower} data-follower aria-hidden />
    </>
  );
}
