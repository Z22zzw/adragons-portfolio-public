"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./research.module.css";

type Props = {
  id: string;
  initiallyOpen: boolean;
  children: ReactNode;
};

export function Note({ id, initiallyOpen, children }: Props) {
  const note = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function followFragment() {
      if (window.location.hash !== `#${id}` || !note.current) return;
      note.current.open = true;
      note.current.scrollIntoView({ block: "start", behavior: "instant" });
    }

    followFragment();
    window.addEventListener("hashchange", followFragment);
    return () => window.removeEventListener("hashchange", followFragment);
  }, [id]);

  return (
    <details className={styles.note} ref={note} id={id} open={initiallyOpen}>
      {children}
    </details>
  );
}
