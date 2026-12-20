"use client";

import { useSelectedLayoutSegments } from "next/navigation";
import type { ReactNode } from "react";
import { Navigation, ScrollLogo } from "@/app/StudioControls";
import styles from "@/app/page.module.css";
import Footer from "./Footer";
import Pointer from "./Pointer";

export default function SiteFrame({ children, norwegian }: { children: ReactNode; norwegian: boolean }) {
  // A rewritten app subdomain also has pathname "/", so use the routed segment.
  const segments = useSelectedLayoutSegments();
  if (!segments.length) return children;
  return (
    <div className={`${styles.studio} ${styles.interior}`}>
      <Navigation norwegian={norwegian} interior path={"/" + segments.join("/")} />
      {children}
      <Footer norwegian={norwegian} />
      <ScrollLogo norwegian={norwegian} />
      <Pointer />
    </div>
  );
}
