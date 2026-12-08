"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** the upGrad SoT campus film (public/videos/hero): 720p for desktop, 480p
 *  for phones, with a poster. It has no sound. */
const VIDEO = {
  desktop: "/videos/hero/hero-720.mp4",
  phone: "/videos/hero/hero-480.mp4",
  poster: "/videos/hero/hero-poster.jpg",
};

/**
 * The campus film, right after the hero: a wide card with 8px corners,
 * the film playing muted on a loop (only while the card is on screen).
 *
 * The card rises and settles into place as it scrolls into view (not under
 * reduced motion, where it is simply there and the film holds on its
 * poster).
 */
export function CampusFilm() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  // the film only runs while the card is on screen
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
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
      aria-label="Campus film"
      className="relative bg-black pb-0 pt-[clamp(8px,2vw,24px)] text-white"
    >
      <div className="container-page">
        <div
          data-film-card
          className="relative mx-auto aspect-video w-full max-w-[1200px] overflow-hidden rounded-[8px] border border-white/10 bg-[#111] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)]"
        >
          <video
            ref={video}
            muted
            loop
            playsInline
            preload="metadata"
            poster={VIDEO.poster}
            className="absolute inset-0 size-full object-cover"
          >
            <source
              media="(max-width: 1023px)"
              src={VIDEO.phone}
              type="video/mp4"
            />
            <source src={VIDEO.desktop} type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}
