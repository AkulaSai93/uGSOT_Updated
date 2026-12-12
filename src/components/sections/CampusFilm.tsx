"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** "Inside The IIT Race": Raj Shamani × Vishwa Mohan on Figuring Out (the
 *  same episode as the Spotlight and ICPC sections) */
const EPISODE = {
  id: "Zmz5gE9nJqY",
  name: "Inside The IIT Race — Raj Shamani × Vishwa Mohan",
};

/** muted, no controls: the card plays it as a silent film. Not YouTube's
 *  own loop, which turns the video into a one-item playlist and adds
 *  previous / next buttons over it; the effect below restarts it instead */
const embed = (id: string) =>
  `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&playsinline=1&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0&enablejsapi=1`;

/**
 * Right after the hero: a wide card with 8px corners playing the Figuring
 * Out episode with Raj Shamani, muted, on a loop, as a silent film: only
 * the film, no thumbnail, no controls, and it takes no clicks. The player
 * loads when the card is a screen away, so it is already playing by the
 * time the card comes into view.
 *
 * The card rises and settles into place as it scrolls into view (not under
 * reduced motion).
 */
export function CampusFilm() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [load, setLoad] = useState(false);

  // when the film ends (state 0), start it again from the top
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      const w = frame.current?.contentWindow;
      if (!w || e.source !== w) return;
      try {
        const d = typeof e.data === "string" ? JSON.parse(e.data) : e.data;
        if (d?.info?.playerState !== 0) return;
        for (const [func, args] of [
          ["seekTo", [0, true]],
          ["playVideo", []],
        ] as const)
          w.postMessage(JSON.stringify({ event: "command", func, args }), "*");
      } catch {}
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-film-card]",
          { y: 80, scale: 0.94, autoAlpha: 0 },
          {
            y: 0,
            scale: 1,
            autoAlpha: 1,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
              trigger: root.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label={EPISODE.name}
      className="relative bg-black pb-0 pt-[clamp(8px,2vw,24px)] text-white"
    >
      <div className="container-page">
        <div
          ref={card}
          data-film-card
          className="pointer-events-none relative mx-auto aspect-video w-full max-w-[1200px] select-none overflow-hidden rounded-[8px] border border-white/10 bg-[#111] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
        >
          {load && (
            // a touch larger than the card, so YouTube's own title bar and
            // corner marks fall outside it
            <iframe
              ref={frame}
              src={embed(EPISODE.id)}
              // ask the player to report its state (for the restart above)
              onLoad={(e) =>
                e.currentTarget.contentWindow?.postMessage(
                  JSON.stringify({ event: "listening", id: EPISODE.id }),
                  "*",
                )
              }
              title={EPISODE.name}
              tabIndex={-1}
              allow="autoplay; encrypted-media"
              className="absolute left-1/2 top-1/2 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 border-0"
            />
          )}
        </div>
      </div>
    </section>
  );
}
