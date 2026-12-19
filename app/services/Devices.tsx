"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import styles from "../page.module.css";

export default function Devices({ standalone }: { standalone: boolean }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const drawing = ref.current!;
    const tools = drawing.closest("section")!.querySelector("article:last-child")!;
    const phone = matchMedia("(max-width: 740px)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const events = new AbortController();
    const { signal } = events;
    let frame = 0, previous = -1;

    function paint() {
      frame = 0;
      drawing.toggleAttribute("data-motion", !reduced.matches);
      if (reduced.matches) return;
      // The standalone page opens with the drawing already in view.
      const target = phone.matches ? drawing : tools;
      const height = window.innerHeight;
      const progress = standalone
        ? window.scrollY / (height * (phone.matches ? .2 : .45))
        : ((phone.matches ? .74 : .78) - target.getBoundingClientRect().top / height) / .48;
      const phase = Math.max(0, Math.min(progress, 1));
      if (phase === previous) return;
      previous = phase;
      drawing.style.setProperty("--fold", String(phase * phase * (3 - 2 * phase)));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }
    paint();
    window.addEventListener("scroll", schedule, { signal, passive: true });
    window.addEventListener("resize", schedule, { signal });
    reduced.addEventListener("change", schedule, { signal });
    return () => {
      events.abort();
      cancelAnimationFrame(frame);
    };
  }, [standalone]);

  return (
    <svg ref={ref} className={styles.devices} viewBox="0 0 280 178" fill="none" stroke="currentColor" aria-hidden>
      {Array.from({ length: 13 }, (_, i) => (
        <rect key={i} x={1 + i * 16.5} y={6 + i * 3.5} width={190 - i * 9.4} height="124"
          rx={8 + i * .5} opacity={.28 + i * .06} vectorEffect="non-scaling-stroke"
          style={{ "--layer": i } as CSSProperties} />
      ))}
    </svg>
  );
}
