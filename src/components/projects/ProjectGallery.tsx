import Image from "next/image";
import { type ProjectGalleryItem } from "@/data/projects";
import { assetPath } from "@/lib/assets";

interface ProjectGalleryProps {
  items: ProjectGalleryItem[];
}

export function ProjectGallery({ items }: ProjectGalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
      {items.map((item, idx) => (
        <figure
          key={item.id}
          className="group flex flex-col border border-border bg-white transition-colors hover:border-border-strong"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-surface-subtle">
            <Image
              src={assetPath(item.src)}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <figcaption className="flex flex-1 flex-col justify-between gap-2 p-4">
            <p className="text-sm font-medium text-ink">{item.caption}</p>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-ink-muted">
              <span>Frame 0{idx + 1}</span>
              <span>{item.aspectLabel}</span>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
