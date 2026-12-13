"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/dictionaries";
import s from "./home.module.css";

export default function Orbit({ lang }: { lang: Locale }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(false);
  const zh = lang === "zh";

  useEffect(() => {
    const video = ref.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (connection?.saveData || connection?.effectiveType?.includes("2g")) return;
    let visible = false;
    let active = true;

    function update() {
      if (motion.matches || document.hidden || !visible || paused) {
        video.pause();
        return;
      }
      if (!video.hasAttribute("src")) video.src = "/assets/orbit-loop.mp4";
      video.play().catch(error => {
        if (active && error.name !== "AbortError") setReady(false);
      });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(video);
    motion.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      active = false;
      observer.disconnect();
      motion.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      video.pause();
    };
  }, [paused]);

  return (
    <>
      <div className={s.sky} aria-hidden="true">
        <Image src="/assets/orbit.webp" width={1942} height={809} alt="" unoptimized preload />
        <video ref={ref} muted playsInline loop preload="none" disablePictureInPicture
          onPlaying={() => setReady(true)} onError={() => setReady(false)} data-ready={ready} />
      </div>
      {ready && (
        <button className={s.motion} type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? (zh ? "播放背景动画" : "Play background") : (zh ? "暂停背景动画" : "Pause background")}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d={paused ? "M4 2l10 6-10 6z" : "M4 3h2.5v10H4zm5.5 0H12v10H9.5z"} />
          </svg>
        </button>
      )}
    </>
  );
}
