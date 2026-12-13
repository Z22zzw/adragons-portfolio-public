"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import ProjectArt from "@/components/ProjectArt";
import type { Locale } from "@/lib/dictionaries";
import s from "./home.module.css";

const stops = [
  { at: "09:00", zh: "南京站", en: "Nanjing Station" },
  { at: "10:00", zh: "玄武湖", en: "Xuanwu Lake" },
  { at: "15:00", zh: "明城墙", en: "Ming City Wall" },
];

export default function Trip({ lang }: { lang: Locale }) {
  const zh = lang === "zh";
  const [open, setOpen] = useState(false);
  const [reversed, setReversed] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const order = reversed ? [0, 2, 1] : [0, 1, 2];
  const href = `/${lang}/projects/journease`;

  return (
    <article className={s.trip} onKeyDown={e => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }}>
      <div className={s.caption}>
        <div>{zh ? "AI 旅行规划　 /　 黑客松原型" : "AI trip planner　 /　 Hackathon prototype"}</div>
        <h3><Link href={href}>{zh ? "旅易思 " : ""}Journease</Link></h3>
        <p>{zh ? "我们三个人花了 36 小时，把一句「我要去南京参加活动」变成一张可以修改的行程地图。高德提供地点和路线，AI 负责安排先后顺序。" : "In 36 hours, three of us turned “I’m going to an event in Nanjing” into an editable trip map. Amap supplies the places and routes. AI puts them in order."}</p>
        <div className={s.actions}>
          <Link href={href}>{zh ? "查看项目" : "View project"}</Link>
          <button ref={toggle} aria-expanded={open} aria-controls="itinerary" onClick={() => setOpen(!open)}>
            {open ? (zh ? "返回封面" : "Back to cover") : (zh ? "行程示例" : "Sample itinerary")}
          </button>
        </div>
      </div>
      <div className={s.scene}>
        <Link href={href} tabIndex={-1} aria-hidden="true" hidden={open}>
          <ProjectArt id="journease" lang={lang} />
        </Link>
        <section id="itinerary" className={s.plan} hidden={!open}>
          <h4>{zh ? "在南京的一天" : "A day in Nanjing"}</h4>
          <ol aria-live="polite">
            {order.map((stop, i) => <li key={stop}>
              <time>{stops[i].at}</time><strong>{stops[stop][lang]}</strong>
            </li>)}
          </ol>
          <button onClick={() => setReversed(!reversed)}>
            {zh ? "对调两个景点" : "Swap the sights"}
          </button>
        </section>
      </div>
    </article>
  );
}
