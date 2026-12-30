"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CoverImage } from "@/components/redesign/CoverImage";

const FILTERS = [
  { id: "All", label: "All" },
  { id: "Real estate", label: "Real Estate" },
  { id: "Aerial", label: "Aerial" },
  { id: "Video", label: "Video" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

type Still = {
  id: string;
  title: string;
  category: Exclude<FilterId, "All" | "Video">;
  frame: string;
  alt: string;
  src: string;
  width: number;
  height: number;
  sizes: string;
};

const STILLS: Still[] = [
  {
    id: "townhomes",
    title: "Townhome community",
    category: "Real estate",
    frame: "g-a",
    alt: "Aerial photograph of a Southern California townhome community",
    src: "/redesign/img/townhomes.webp",
    width: 1600,
    height: 900,
    sizes: "(max-width: 720px) 100vw, 58vw",
  },
  {
    id: "hillside",
    title: "Hillside homes and pools",
    category: "Real estate",
    frame: "g-b",
    alt: "Aerial photograph of hillside homes and pools in Southern California",
    src: "/redesign/img/diamond-bar-valley.webp",
    width: 1600,
    height: 900,
    sizes: "(max-width: 720px) 100vw, 42vw",
  },
  {
    id: "living-room",
    title: "Living room interior",
    category: "Real estate",
    frame: "g-d",
    alt: "Living room interior photographed for a real estate listing",
    src: "/redesign/img/living-room.webp",
    width: 1400,
    height: 934,
    sizes: "(max-width: 720px) 50vw, 34vw",
  },
  {
    id: "kitchen",
    title: "Kitchen interior",
    category: "Real estate",
    frame: "g-e",
    alt: "Kitchen with an island photographed for a real estate listing",
    src: "/redesign/img/kitchen-island.webp",
    width: 1200,
    height: 800,
    sizes: "(max-width: 720px) 50vw, 25vw",
  },
  {
    id: "neighborhood",
    title: "Neighborhood aerial",
    category: "Aerial",
    frame: "g-f",
    alt: "Aerial photograph of a Southern California neighborhood with mountains behind it",
    src: "/redesign/img/valley-mountains.webp",
    width: 1400,
    height: 788,
    sizes: "(max-width: 720px) 100vw, 100vw",
  },
];

function LazyPortfolioVideo() {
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

    const load = () => {
      if (video.querySelector("source")) return;
      const source = document.createElement("source");
      source.src = "/redesign/video/portfolio-hillside.mp4";
      source.type = "video/mp4";
      video.appendChild(source);
      video.load();
      const play = video.play();
      if (play && typeof play.catch === "function") {
        play.catch(() => {});
      }
    };

    if (!("IntersectionObserver" in window)) {
      load();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          load();
          observer.unobserve(video);
        });
      },
      { rootMargin: "300px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      autoPlay
      muted
      loop
      playsInline
      preload="none"
      poster="/redesign/img/portfolio-hillside-poster.webp"
      width={1280}
      height={720}
      aria-label="Aerial drone video over hillside homes with backyard pools"
    />
  );
}

function Caption({ title, category }: { title: string; category: string }) {
  return (
    <figcaption>
      <span>{title}</span>
      <em>{category}</em>
    </figcaption>
  );
}

export function WorkGallery() {
  const [filter, setFilter] = useState<FilterId>("All");
  const showVideo = filter === "All" || filter === "Video";
  const stills = STILLS.filter((item) => filter === "All" || item.category === filter);
  const count = stills.length + (showVideo ? 1 : 0);
  const mosaic = filter === "All";

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = FILTERS.findIndex((item) => item.id === filter);
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % FILTERS.length;
    else if (event.key === "ArrowLeft") next = (current - 1 + FILTERS.length) % FILTERS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = FILTERS.length - 1;
    else return;
    event.preventDefault();
    const value = FILTERS[next].id;
    setFilter(value);
    event.currentTarget.querySelector<HTMLButtonElement>(`[data-filter="${value}"]`)?.focus();
  };

  return (
    <>
      <div className="section-head section-head-row">
        <div>
          <p className="eyebrow">Portfolio</p>
          <h2>Southern California work.</h2>
        </div>
        <div className="filters" role="group" aria-label="Portfolio filters" onKeyDown={onKeyDown}>
          {FILTERS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={filter === item.id ? "filter is-active" : "filter"}
              aria-pressed={filter === item.id}
              data-filter={item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <p className="sr-only" aria-live="polite">
        {count} {count === 1 ? "project" : "projects"} shown
      </p>
      <div className={mosaic ? "gallery" : "gallery is-filtered"}>
        {mosaic || filter === "Real estate" ? (
          stills
            .filter((item) => item.id === "townhomes" || item.id === "hillside")
            .map((item) => (
              <figure key={item.id} className={mosaic ? `g ${item.frame}` : "g"}>
                <CoverImage
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes={item.sizes}
                />
                <Caption title={item.title} category={item.category} />
              </figure>
            ))
        ) : null}
        {showVideo ? (
          <figure className={mosaic ? "g g-c" : "g"}>
            <LazyPortfolioVideo />
            <Caption title="Hillside homes aerial video" category="Video" />
          </figure>
        ) : null}
        {stills
          .filter((item) => item.id !== "townhomes" && item.id !== "hillside")
          .map((item) => (
            <figure key={item.id} className={mosaic ? `g ${item.frame}` : "g"}>
              <CoverImage
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                sizes={item.sizes}
              />
              <Caption title={item.title} category={item.category} />
            </figure>
          ))}
      </div>
    </>
  );
}
