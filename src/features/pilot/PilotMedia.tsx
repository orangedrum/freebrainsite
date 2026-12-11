interface PilotMediaProps {
  kind: "video" | "image";
  /** Real asset path in `public/`. */
  src: string;
  /** Descriptive alt text for images; videos are silent ambient loops. */
  alt?: string;
  className?: string;
}

/**
 * Pilot page media block. Videos autoplay as silent ambient loops — the same
 * treatment the announcement cards use — so they never surprise with audio.
 */
export const PilotMedia = ({ kind, src, alt = "", className = "" }: PilotMediaProps) => (
  <div className={`overflow-hidden rounded-2xl ${className}`}>
    {kind === "video" ? (
      <video
        src={src}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
        className="h-full w-full object-cover"
      />
    ) : (
      <img src={src} alt={alt} className="h-full w-full object-cover" loading="lazy" />
    )}
  </div>
);
