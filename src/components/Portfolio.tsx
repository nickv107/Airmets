"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { PORTFOLIO_FILTERS, PORTFOLIO_ITEMS } from "@/lib/data";

type PortfolioProps = {
  limit?: number;
};

function portfolioAlt(item: { title: string; category: string; location: string }) {
  const kind = item.category === "Aerial" ? "Aerial photograph" : "Listing photograph";
  return `${kind}: ${item.title} (${item.location})`;
}

export function Portfolio({ limit }: PortfolioProps) {
  const [filter, setFilter] = useState<string>("All");
  const [lightbox, setLightbox] = useState<(typeof PORTFOLIO_ITEMS)[number] | null>(null);

  const filtered = useMemo(() => {
    const items =
      filter === "All"
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === filter);
    return typeof limit === "number" ? items.slice(0, limit) : items;
  }, [filter, limit]);

  const lightboxIndex = lightbox ? filtered.findIndex((item) => item.id === lightbox.id) : -1;

  const showLightboxAt = (index: number) => {
    if (filtered.length === 0) return;
    const next = (index + filtered.length) % filtered.length;
    setLightbox(filtered[next]);
  };

  useEffect(() => {
    if (!lightbox) return;

    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightbox(null);
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setLightbox((current) => {
          if (!current) return current;
          const index = filtered.findIndex((item) => item.id === current.id);
          return filtered[(index + 1) % filtered.length];
        });
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setLightbox((current) => {
          if (!current) return current;
          const index = filtered.findIndex((item) => item.id === current.id);
          return filtered[(index - 1 + filtered.length) % filtered.length];
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightbox, filtered]);

  return (
    <section id="portfolio" className="relative scroll-mt-20 px-4 py-20 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="mb-3 text-sm font-medium uppercase tracking-[0.14em] text-air-silver">Portfolio</p>
          {typeof limit === "number" ? (
            <h2 className="text-3xl sm:text-4xl">Southern California work</h2>
          ) : (
            <h1 className="text-3xl sm:text-4xl">
              Aircraft, listing, and aerial work in Southern California
            </h1>
          )}
          <p className="mt-4 max-w-2xl text-air-silver">
            Listing and aerial photographs from this region. Aircraft and facility sets are added
            when the client approves public use.
          </p>
        </motion.div>

        <div
          className="mb-10 flex w-fit max-w-full flex-wrap gap-1 rounded-full border border-white/10 bg-[#101010] p-1.5"
          role="group"
          aria-label="Portfolio filters"
        >
          {PORTFOLIO_FILTERS.map((cat) => (
            <button
              key={cat}
              type="button"
              aria-pressed={filter === cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                filter === cat ? "bg-white text-[#0a0a0a]" : "text-air-silver hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.button
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                type="button"
                onClick={() => setLightbox(item)}
                className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-xl border border-air-border bg-air-card text-left"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={item.image}
                    alt={portfolioAlt(item)}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-air-black/80 via-transparent to-transparent opacity-100 transition sm:opacity-0 sm:group-hover:opacity-100" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 opacity-100 transition sm:translate-y-4 sm:opacity-0 sm:group-hover:translate-y-0 sm:group-hover:opacity-100">
                    <p className="text-xs uppercase tracking-wider text-air-red">{item.category}</p>
                    <p className="font-display text-sm font-semibold sm:text-base">{item.title}</p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        {typeof limit === "number" && (
          <div className="mt-10 text-center">
            <Link
              href="/portfolio"
              className="touch-target inline-flex items-center justify-center rounded-full border border-air-red/50 px-6 py-3 text-sm font-semibold text-white transition hover:bg-air-red"
            >
              View the full portfolio
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[220] flex items-end justify-center overflow-hidden bg-air-black/95 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 16 }}
              role="dialog"
              aria-modal="true"
              aria-label={lightbox.title}
              className="relative flex max-h-[100dvh] w-full min-w-0 max-w-5xl flex-col overflow-hidden rounded-t-2xl border border-air-border sm:max-h-[90dvh] sm:rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative min-h-0 flex-1 overflow-auto">
                <Image
                  src={lightbox.image}
                  alt={portfolioAlt(lightbox)}
                  width={1600}
                  height={1000}
                  className="mx-auto h-auto max-h-[55dvh] w-full max-w-full object-contain sm:max-h-[65dvh] sm:w-auto"
                />
              </div>
              <div className="shrink-0 border-t border-air-border bg-air-card p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-air-red">{lightbox.category} · {lightbox.location}</p>
                    <h3 className="font-display mt-1 text-xl font-bold sm:text-2xl">{lightbox.title}</h3>
                    <p className="mt-2 text-xs text-air-muted">
                      Southern California aerial. Aircraft and facility photos are published only with the client&apos;s written permission.
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => showLightboxAt(lightboxIndex - 1)}
                      className="touch-target flex items-center justify-center rounded-full border border-air-border text-lg text-white transition hover:border-air-red hover:text-air-red"
                      aria-label="Previous photo"
                    >
                      ←
                    </button>
                    <span className="min-w-12 text-center text-xs text-air-muted">
                      {lightboxIndex + 1} / {filtered.length}
                    </span>
                    <button
                      type="button"
                      onClick={() => showLightboxAt(lightboxIndex + 1)}
                      className="touch-target flex items-center justify-center rounded-full border border-air-border text-lg text-white transition hover:border-air-red hover:text-air-red"
                      aria-label="Next photo"
                    >
                      →
                    </button>
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="touch-target absolute right-3 top-3 flex items-center justify-center rounded-full bg-air-black/80 text-xl hover:bg-air-red sm:right-4 sm:top-4"
                aria-label="Close"
              >
                ×
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
