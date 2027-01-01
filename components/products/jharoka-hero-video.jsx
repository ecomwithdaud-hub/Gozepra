"use client";

import { useEffect, useState } from "react";

export function JharokaHeroVideo() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (e) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  if (prefersReducedMotion) {
    return (
      <img
        src="/jharoka/video/flight-loop-poster.webp"
        alt="3D aerial view of DHA Phase 1, Lahore in Jharoka"
        width={1280}
        height={720}
        className="aspect-video w-full object-cover"
      />
    );
  }

  return (
    <video
      autoPlay
      muted
      loop
      playsInline
      poster="/jharoka/video/flight-loop-poster.webp"
      width={1280}
      height={720}
      className="aspect-video w-full object-cover"
      aria-label="3D flyover preview of DHA Phase 1, Lahore in Jharoka"
    >
      <source src="/jharoka/video/flight-loop-1280x720.mp4" type="video/mp4" />
    </video>
  );
}
