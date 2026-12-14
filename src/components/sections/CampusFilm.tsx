"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** the campus reel (2:1, 41s): the stage, CXO masterclasses, mentors and
 *  students. public/videos/film holds a 1280px cut, a 854px cut for phones
 *  and a poster from its first second */
const FILM = {
  name: "Life at upGrad School of Technology",
  src: "/videos/film/campus-film-720.mp4",
  srcPhone: "/videos/film/campus-film-480.mp4",
  poster: "/videos/film/campus-film-poster.jpg",
};

/**
 * Right after the hero: a wide card with 8px corners playing the campus
 * reel, muted and on a loop, as a silent film; it takes no clicks. The
 * film loads when the card is a screen away and plays only while the card
 * is on screen.
 *
 * The card rises and settles into place as it scrolls into view (not under
 * reduced motion).
 */
export function CampusFilm() {
  const root = useRef<HTMLElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const inView = useRef(false);

  // load a screen early; play only while the card is in view
  useEffect(() => {
    const el = card.current;
    if (!el) return;
    const near = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setLoad(true);
          near.disconnect();
        }
      },
      { rootMargin: "100% 0px" },
    );
    const seen = new IntersectionObserver(
      ([e]) => {
        inView.current = e.isIntersecting;
        const v = video.current;
        if (!v) return;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    near.observe(el);
    seen.observe(el);
    return () => {
      near.disconnect();
      seen.disconnect();
    };
  }, []);

  // the sources are added late, so load them, and start if already in view
  useEffect(() => {
    const v = video.current;
    if (!load || !v) return;
    v.load();
    if (inView.current) v.play().catch(() => {});
  }, [load]);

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
      aria-label={FILM.name}
      className="relative bg-black pb-0 pt-[clamp(8px,2vw,24px)] text-white"
    >
      <div className="container-page">
        <div
          ref={card}
          data-film-card
          className="pointer-events-none relative mx-auto aspect-[2/1] w-full max-w-[1200px] select-none overflow-hidden rounded-[8px] border border-white/10 bg-[#111] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
        >
          <video
            ref={video}
            poster={FILM.poster}
            muted
            loop
            playsInline
            // start once enough has loaded, if the card is on screen by then
            onCanPlay={(e) => {
              if (inView.current) e.currentTarget.play().catch(() => {});
            }}
            preload="none"
            aria-label={FILM.name}
            className="absolute inset-0 size-full object-cover"
          >
            {load && (
              <>
                <source
                  src={FILM.srcPhone}
                  type="video/mp4"
                  media="(max-width: 767px)"
                />
                <source src={FILM.src} type="video/mp4" />
              </>
            )}
          </video>
        </div>
      </div>
    </section>
  );
}
