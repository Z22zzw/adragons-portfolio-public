import { useEffect, useState } from "react";
import styles from "./Wordmark.module.css";

export default function Wordmark() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    // A small gap between thresholds keeps the letters steady during slow scrolling.
    let folded = false;
    function update() {
      const next = window.scrollY > (folded ? 36 : 72);
      if (next !== folded) {
        folded = next;
        setCompact(next);
      }
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <svg className={styles.mark} data-compact={compact} viewBox="0 0 134 20"
      width="134" height="20" fill="currentColor" aria-hidden="true">
      <path className={styles.initial} d="M0 0h16.5L15 3.8H4.6v4.3h9.6v3.7H4.6v4.4H15l1.5 3.8H0Z" />
      <g className={styles.middle}>
        <path d="M18 0h5l5.6 15.1L34.2 0H39l-8 20h-5Z" />
        <path fillRule="evenodd" d="M36 20 44 0h5l8 20h-5l-1.5-4.2h-8L41 20Zm7.8-7.8h5.4l-2.7-7.4Z" />
        <path d="M59 20V0h4.6l9 12.8V0H77v20h-4.5l-9.1-12.9V20Z" />
      </g>
      <path className={styles.monogram} d="M88 20V0h5.8l5.7 13.4L105.2 0h5.8v20h-4.3V7l-5.5 13h-3.4L92.3 7v13Z" />
      <path className={styles.end} fillRule="evenodd" d="M113 20l8-20h5l8 20h-5l-1.5-4.2h-8L118 20Zm7.8-7.8h5.4l-2.7-7.4Z" />
    </svg>
  );
}
