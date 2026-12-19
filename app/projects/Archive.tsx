"use client";

import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import Image from "next/image";
import { localPath } from "@/data/locale";
import { localizedWork } from "@/data/work";
import styles from "./projects.module.css";

const filters = ["All", "Websites", "Apps", "Extensions"] as const;

const labels = { All: "Alle", Websites: "Nettsider", Apps: "Apper", Extensions: "Utvidelser" };

export default function Archive({ norwegian: no }: { norwegian: boolean }) {
  const work = localizedWork(no);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [chosen, setChosen] = useState<string>();
  const filtered = work.filter(item => filter === "All" || item.category === filter ||
    (item.id === "skando" && filter === "Websites"));
  const active = filtered.find(item => item.id === chosen) ?? filtered[0];

  return (
    <>
      <div role="group" aria-label={no ? "Filtrer prosjekter" : "Filter projects"} className={styles.filters}>
        {filters.map(option => <button key={option} type="button" aria-pressed={filter === option}
          onClick={() => { setFilter(option); setChosen(undefined); }}>{no ? labels[option] : option}</button>)}
      </div>
      <div className={styles.archive}>
        <div>
          {filtered.map(item => (
            <a href={localPath(`/projects/${item.id}`, no)} key={item.id} className={styles.entry} data-selected={item === active}
              onPointerEnter={() => setChosen(item.id)} onFocus={() => setChosen(item.id)}>
              <Image src={item.image} alt="" sizes="90px" />
              <span>{item.name}</span>
              <small>{item.id === "skando" ? (no ? "Mac-app og nettside" : "Mac app & website") : item.category === "Apps" ? (no ? "Mobilapp" : "Mobile app") : item.category === "Extensions" ? "Chrome" : no ? "Nettside" : "Website"}</small>
              <FiArrowUpRight aria-hidden />
            </a>
          ))}
        </div>
        <a href={localPath(`/projects/${active.id}`, no)} className={styles.stage} tabIndex={-1} aria-label={`${no ? "Se" : "View"} ${active.name}`} data-cursor={no ? "Se" : "View"} data-id={active.id}>
          <Image key={active.id} src={active.image} alt="" sizes="45vw" data-phone={active.category === "Apps" && active.id !== "skando"} />
          <p>{active.headline}</p>
        </a>
      </div>
    </>
  );
}
