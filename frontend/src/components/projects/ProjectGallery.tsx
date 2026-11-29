"use client";

import Image from "next/image";
import AnimatedSection from "@/components/ui/AnimatedSection";

interface ProjectGalleryProps {
  screenshots?: string[];
  projectTitle: string;
}

export default function ProjectGallery({ screenshots, projectTitle }: ProjectGalleryProps) {
  if (!screenshots || screenshots.length === 0) return null;

  return (
    <AnimatedSection className="mb-12">
      <h2 className="text-xl font-bold text-white mb-4">Interface Screenshots</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {screenshots.map((src, idx) => (
          <div
            key={idx}
            className="rounded-xl overflow-hidden border border-white/10 bg-surface-900 relative aspect-video"
          >
            <Image
              src={src}
              alt={`${projectTitle} screenshot ${idx + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </AnimatedSection>
  );
}
