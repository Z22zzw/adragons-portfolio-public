import Image from "next/image";
import type { Locale } from "@/lib/dictionaries";

export default function ProjectArt({ id, preload = false }: { id: string; lang: Locale; preload?: boolean }) {
  return (
    <Image
      alt=""
      src={`/assets/${id}.webp`}
      width={1340}
      height={813}
      className="project-cover"
      preload={preload}
      unoptimized
    />
  );
}
