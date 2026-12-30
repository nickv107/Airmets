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
    if (reduce) {
      video.removeAttribute("autoplay");
      video.pause();
      return;
    }

    let cancelled = false;
    let disconnect = () => {};

    const load = () => {
      if (cancelled || !ref.current || ref.current.querySelector("source")) return;
      const node = ref.current;
      const source = document.createElement("source");
      source.src = SRC;
      source.type = "video/mp4";
      node.appendChild(source);
      node.load();
      const play = node.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => {});
      }
    };

    const arm = () => {
      if (cancelled || !ref.current) return;
      if (!("IntersectionObserver" in window)) {
        load();
        return;
      }
      const node = ref.current;
      const observer = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          observer.disconnect();
          load();
        },
        { rootMargin: "200px" },
      );
      observer.observe(node);
      disconnect = () => observer.disconnect();
    };

    if (document.readyState === "complete") {
      arm();
    } else {
      window.addEventListener("load", arm, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", arm);
      disconnect();
    };
  }, []);

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={POSTER}
      width={1280}
      height={720}
      aria-label="Aerial drone video over a Southern California neighborhood"
    />
  );
}
