"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Campus Events (home page, before In the Spotlight): the festivals our two
 * campuses celebrate, as one row of large photo cards.
 *
 * Desktop (lg+): the section pins for a while and scrolling down carries the
 * row sideways, one festival after another, with a thin red line under it
 * showing how far along the row you are. Each card: the photo, a red
 * "Event 01 / 06" tag and the campus, and the festival's name, large, at its
 * foot; a hairline frame sits just outside the photo.
 *
 * Phones and tablets: the same row, swiped by hand and snapping to each card.
 * Reduced motion: no pinning; the row scrolls sideways by hand at every size.
 *
 * Photos and names come from the earlier site build (ugsot-website1); they
 * are illustrative event photos, not shots from our own campuses.
 * TODO(content): swap in real campus photos when the campuses send them.
 */
const EVENTS = [
  { key: "diwali", name: "Diwali", campus: "ADYPU, Pune" },
  { key: "ganesh-chaturthi", name: "Ganesh Chaturthi", campus: "ADYPU, Pune" },
  { key: "holi", name: "Holi", campus: "SSAHE, Tumkuru" },
  { key: "garba", name: "Navratri & Garba Night", campus: "ADYPU, Pune" },
  { key: "sankranti", name: "Makar Sankranti", campus: "SSAHE, Tumkuru" },
  { key: "rajyotsava", name: "Karnataka Rajyotsava", campus: "SSAHE, Tumkuru" },
];

const pad = (n: number) => String(n).padStart(2, "0");

function Card({ e, i }: { e: (typeof EVENTS)[number]; i: number }) {
  return (
    <li className="relative w-[var(--cw)] shrink-0 snap-center p-2 lg:p-2.5">
      {/* the frame: a hairline just outside the photo */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 border border-white/[0.12]"
      />
      <figure className="relative aspect-[4/5] overflow-hidden sm:aspect-[3/2]">
        <Image
          src={`/images/festivals/${e.key}.webp`}
          alt={`${e.name} at ${e.campus}`}
          fill
          sizes="(min-width: 1024px) 62vw, (min-width: 640px) 64vw, 84vw"
          className="object-cover"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_45%,rgba(0,0,0,0.75)_100%)]"
        />
        <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7 lg:p-9">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="bg-accent px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white sm:text-[12px]">
              Event {pad(i + 1)} / {pad(EVENTS.length)}
            </span>
            <span className="border border-white/30 bg-black/40 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm sm:text-[12px]">
              {e.campus}
            </span>
          </div>
          <p className="mt-3 font-display text-[clamp(1.9rem,4.6vw,4.25rem)] font-medium leading-[1] tracking-[-0.035em] text-white">
            {e.name}
          </p>
        </figcaption>
      </figure>
    </li>
  );
}

export function CampusFestivals() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track =
            root.current!.querySelector<HTMLElement>("[data-track]")!;
          const viewport =
            root.current!.querySelector<HTMLElement>("[data-viewport]")!;
          const travel = () => track.scrollWidth - viewport.clientWidth;

          gsap
            .timeline({
              defaults: { ease: "none" },
              scrollTrigger: {
                trigger: root.current,
                start: "top top",
                end: () => `+=${travel()}`,
                pin: true,
                scrub: 0.6,
                invalidateOnRefresh: true,
              },
            })
            .to(track, { x: () => -travel() }, 0)
            .fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1 }, 0);
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="campus-events"
      aria-labelledby="campus-events-heading"
      className="relative overflow-hidden bg-canvas py-12 [--cw:84vw] sm:[--cw:64vw] lg:[--cw:min(62vw,980px,calc((100svh-var(--nav-h)-300px)*1.5))] lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:pb-6 lg:pt-[var(--nav-h)]"
    >
      <div data-no-split className="container-page text-center">
        <h2
          id="campus-events-heading"
          className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.035em] text-white"
        >
          Campus{" "}
          <span className="ml-[0.18em] font-accent text-accent">Events</span>
        </h2>
        <p className="mx-auto mt-3 max-w-[30rem] text-balance text-[15.5px] leading-relaxed text-white/65">
          Festivals, fests and nights to remember: there&apos;s always something
          happening on campus.
        </p>
      </div>

      <div
        data-viewport
        className="mt-8 overflow-x-auto [scrollbar-width:none] lg:mt-10 lg:overflow-visible motion-reduce:lg:overflow-x-auto"
      >
        <ul
          data-track
          className="flex w-max snap-x snap-mandatory gap-5 px-[calc((100vw-var(--cw))/2)] py-1 sm:gap-7 lg:gap-10 lg:will-change-transform"
        >
          {EVENTS.map((e, i) => (
            <Card key={e.key} e={e} i={i} />
          ))}
        </ul>
      </div>

      {/* how far along the row: desktop only, where scrolling drives it */}
      <div
        aria-hidden
        className="mx-auto mt-8 hidden h-px w-[var(--cw)] bg-white/10 lg:block motion-reduce:lg:hidden"
      >
        <span
          data-progress
          className="block h-full origin-left scale-x-0 bg-accent"
        />
      </div>
    </section>
  );
}
