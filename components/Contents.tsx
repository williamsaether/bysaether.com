"use client";

import { useEffect, useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import styles from "@/app/legal.module.css";

export default function Contents({ sections, norwegian }: { norwegian: boolean; sections: { id: string; title: string }[] }) {
  const label = norwegian ? "På denne siden" : "On this page";
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const headings = sections.map(({ id }) => document.getElementById(id)!);
    function update() {
      let current = 0;
      for (let i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top > Math.max(100, innerHeight * .23)) break;
        current = i;
      }
      const end = headings[0].parentElement!.getBoundingClientRect().bottom;
      if (end <= innerHeight) current = headings.length - 1;
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  useEffect(() => {
    const el = list.current!;
    const item = el.children[active] as HTMLElement;
    if (item.offsetTop < el.scrollTop || item.offsetTop + item.offsetHeight > el.scrollTop + el.clientHeight) {
      el.scrollTop = item.offsetTop - el.clientHeight / 3;
    }
  }, [active, open]);

  return (
    <nav className={styles.contents} aria-label={label} onKeyDown={event => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }} onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
    }}>
      <strong>{label}</strong>
      <button ref={toggle} type="button" aria-label={`${label}, ${sections[active].title}`} aria-expanded={open} aria-controls="sections" onClick={() => setOpen(!open)}>
        <span>{sections[active].title}</span> <FiChevronDown aria-hidden />
      </button>
      <div id="sections" data-open={open} ref={list}>
        {sections.map(({ id, title }, i) => (
          <a key={id} href={`#${id}`} aria-current={i === active ? "location" : undefined}
            onClick={() => setOpen(false)}>{title}</a>
        ))}
      </div>
    </nav>
  );
}
