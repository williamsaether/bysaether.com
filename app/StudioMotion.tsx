"use client";

import { useEffect, useRef } from "react";
import { createTerrain } from "./terrain";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

export default function StudioMotion() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = anchor.current!.parentElement!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let stop: (() => void) | undefined;
    function configure() {
      stop?.();
      stop = reduced.matches ? undefined : animate(root);
    }
    configure();
    reduced.addEventListener("change", configure);
    return () => {
      reduced.removeEventListener("change", configure);
      stop?.();
    };
  }, []);

  return <span ref={anchor} hidden />;
}

function animate(root: HTMLElement) {
  const hero = root.querySelector<HTMLElement>("[data-peak]")!;
  const canvas = hero.querySelector("canvas")!;
  const photo = canvas.previousElementSibling as HTMLImageElement;
  const projects = root.querySelector<HTMLElement>("[data-scenes]")!;
  const [first, second] = projects.querySelectorAll("article");
  const layers = [first, second].map(project => project.querySelectorAll<HTMLElement>("[data-depth]"));
  const bio = root.querySelector<HTMLElement>("#about")!;
  const portrait = bio.querySelector("img")!;
  const words = bio.querySelectorAll<HTMLElement>("[data-words] span");
  const signature = root.querySelector<HTMLElement>("[data-signature]")!;
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const phone = matchMedia("(max-width: 740px)");
  const events = new AbortController();
  const { signal } = events;

  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.setAttribute("data-entered", "");
      reveals.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -5%" });
  root.querySelectorAll("[data-reveal]").forEach(el => reveals.observe(el));
  root.dataset.motion = "";

  let scene: ReturnType<typeof createTerrain> = null;
  let frame = 0, last = 0, lastDraw = 0, start = 0, pulseStart = -Infinity;
  let x = 0, y = 0, dx = 0, dy = 0, ox = 0, oy = 0, hover = 0;
  let pointer = false, layout = true, resize = true;
  let meshTop = 0, progress = 0, heroBottom = 0, visible = false;
  let reading = -1;
  const previous = [-1, -1];

  function request() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function measure() {
    const height = window.innerHeight;
    const heroRect = hero.getBoundingClientRect();
    const rect = canvas.getBoundingClientRect();
    const work = projects.getBoundingClientRect();
    const next = second.getBoundingClientRect();
    const about = bio.getBoundingClientRect();
    const logo = signature.parentElement!.getBoundingClientRect();
    const stack = !phone.matches && height >= 610 && first.offsetHeight <= height + 1;
    heroBottom = heroRect.bottom;
    meshTop = rect.top;
    visible = rect.bottom > 0 && rect.top < height;
    progress = clamp(-heroRect.top / heroRect.height);
    if (resize && scene) {
      scene.resize(rect.width, rect.height, phone.matches);
      resize = false;
    }
    if (heroBottom >= -height) {
      const inset = Math.min(1, progress * 2);
      hero.style.clipPath = inset ? `inset(0 ${inset * 3.5}% 0 round ${inset * 38}px)` : "";
      photo.style.transform = `translateY(${progress * 30}%)`;
      photo.style.opacity = String(1 - clamp(progress * 1.7) * (scene ? .95 : .48));
      // Let the last particles show through the dark edge as it leaves the screen.
      const shade = .96 - .72 * progress * progress;
      canvas.parentElement!.style.setProperty("--base-shade", scene ? `rgb(3 7 15 / ${shade})` : "");
    }

    // Both project scenes follow native scroll. Use untransformed positions so
    // scale and depth can reverse exactly without accumulating drift.
    const cover = clamp(1 - next.top / height);
    first.toggleAttribute("data-stack", stack);
    first.style.transform = stack ? `scale(${1 - cover * .09})` : "";
    first.style.borderRadius = stack ? `${cover * 50}px` : "";
    layers.forEach((group, i) => {
      const position = clamp((i === 0 ? work.top : next.top) / height);
      if (previous[i] === position) return;
      previous[i] = position;
      group.forEach(layer => layer.style.setProperty("--enter", String(position)));
    });
    const read = clamp((height * .87 - about.top) / Math.min(height * .71, about.height * .8));
    if (read !== reading) {
      reading = read;
      portrait.style.setProperty("--read", String(read));
      words.forEach((word, i) => {
        word.style.opacity = String(.61 + .39 * clamp((read * (words.length + 7) - i) / 7));
      });
    }
    const rise = clamp((height - logo.top) / (logo.height + 22));
    signature.style.transform = `translateY(${(1 - rise) * 75}%)`;
  }

  function render(now: number) {
    frame = 0;
    const scrolled = layout;
    if (layout) {
      measure();
      layout = false;
    }
    const ease = 1 - Math.exp(-Math.min(now - last, 48) / 66);
    last = now;
    dx += (x - dx) * ease;
    dy += (y - dy) * ease;
    const moving = Math.abs(dx - x) + Math.abs(dy - y) > .2;
    if (!scene || !visible) return;
    request();

    const target = Number(pointer && y < heroBottom && y > meshTop);
    hover += (target - hover) * ease;
    const pulse = clamp((now - pulseStart) / 1100);
    const entrance = 1 - Math.pow(1 - clamp((now - start) / 1350), 3);
    // Cap ambient drift at 30 fps, while keeping scroll and input at display speed.
    const active = scrolled || (pointer && moving) || pulse < 1 || entrance < 1 || Math.abs(target - hover) > .003;
    if (!active && now - lastDraw < 1000 / 30 - 1) return;
    lastDraw = now;
    scene.draw(dx, dy - meshTop, ox, oy, hover, progress, pulse, entrance, (now - start) / 1000);
  }

  hero.addEventListener("pointermove", e => {
    if (!fine.matches || e.pointerType !== "mouse") return;
    x = e.clientX;
    y = e.clientY;
    if (!pointer) { dx = x; dy = y; }
    pointer = true;
    request();
  }, { signal, passive: true });
  hero.addEventListener("pointerleave", () => {
    pointer = false;
    request();
  }, { signal });
  hero.addEventListener("click", e => {
    if ((e.target as Element).closest("a,button,nav")) return;
    ox = e.clientX;
    oy = e.clientY - meshTop;
    if (oy < 0) return;
    pulseStart = performance.now();
    request();
  }, { signal });

  function scheduleLayout() {
    layout = true;
    request();
  }
  window.addEventListener("scroll", scheduleLayout, { signal, passive: true });
  const observer = new ResizeObserver(() => {
    resize = true;
    scheduleLayout();
  });
  observer.observe(root);
  observer.observe(canvas);
  window.addEventListener("resize", scheduleLayout, { signal });
  scheduleLayout();

  const relief = new Image();
  function initialize() {
    scene = createTerrain(canvas, relief);
    if (!scene) return;
    start = performance.now();
    canvas.dataset.ready = "";
    resize = true;
    scheduleLayout();
  }
  canvas.addEventListener("webglcontextlost", event => {
    event.preventDefault();
    scene = null;
    delete canvas.dataset.ready;
    scheduleLayout();
  }, { signal });
  canvas.addEventListener("webglcontextrestored", initialize, { signal });
  relief.onload = initialize;
  relief.src = `/images/studio/${hero.dataset.peak}-relief.png`;

  return () => {
    events.abort();
    observer.disconnect();
    reveals.disconnect();
    cancelAnimationFrame(frame);
    relief.onload = null;
    scene?.dispose();
    delete canvas.dataset.ready;
    delete root.dataset.motion;
    first.removeAttribute("data-stack");
    hero.style.clipPath = "";
    canvas.parentElement!.style.removeProperty("--base-shade");
    photo.style.transform = photo.style.opacity = "";
    first.style.borderRadius = first.style.transform = "";
    layers.forEach(group => group.forEach(layer => layer.style.removeProperty("--enter")));
    portrait.style.removeProperty("--read");
    words.forEach(word => { word.style.opacity = ""; });
    signature.style.transform = "";
  };
}
