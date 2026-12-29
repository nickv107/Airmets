"use client";

import { useEffect, useRef } from "react";

const POSTER = "/redesign/img/hero-aerial-poster.webp";
const SRC = "/redesign/video/hero-aerial.mp4";

export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    video.muted = true;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) return;
    video.removeAttribute("autoplay");
    video.pause();
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={POSTER}
      width={1280}
      height={720}
      aria-label="Aerial drone video over a Southern California neighborhood"
    >
      <source src={SRC} type="video/mp4" />
    </video>
  );
}
