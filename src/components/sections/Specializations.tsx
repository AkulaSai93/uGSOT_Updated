"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Each card's picture: the SOT Website Figma file's specialisation art
 *  (a glowing centrepiece and icon tiles on a dark coloured stage), in
 *  public/images/specializations/v14. AI/ML and Cloud use the set's portrait
 *  art (-tall), cropped to the card by `pos`. Robotics' art is a temporary
 *  stand-in drawn to match (TODO(content): replace with the Figma set's own
 *  art once made). */
type Item = {
  /** the specialisation, shown as the card's heading */
  tag: string;
  body: string;
  img: string;
  /** where to crop portrait art */
  pos?: string;
};
const ITEMS: Item[] = [
  {
    tag: "AI/ML & Agentic AI",
    body: "From classical ML to transformers, deep learning and AI agents, taught the way production teams use them.",
    img: "aiml-tall",
    pos: "object-[50%_40%]",
  },
  {
    tag: "Quantum Computing",
    body: "Quantum programming from year three, for students who want to be ready before the industry is.",
    img: "quantum",
  },
  {
    tag: "Full Stack Development",
    body: "The frontend, the backend and everything that connects them, built project by project.",
    img: "webdev",
  },
  {
    tag: "Cloud",
    body: "Architecture, deployment and scale, from your first cloud fundamentals course to designing systems in year four.",
    img: "cloud-tall",
    pos: "object-[50%_30%]",
  },
  {
    tag: "Cybersecurity",
    body: "Security grounded in how systems actually break.",
    img: "cybersecurity",
  },
  {
    tag: "Blockchain",
    body: "Distributed ledgers, smart contracts and the engineering that holds them together.",
    img: "blockchain",
  },
  {
    tag: "Robotics",
    body: "Sensors, motion and control, and the AI that lets machines act in the real world.",
    img: "robotics",
  },
];
const src = (img: string) => `/images/specializations/v14/${img}.jpg`;

/**
 * Specializations — a photo bento grid (after the Polaris "events" grid).
 *
 * Heading and line, centred; under them a grid of eight cards, four by two
 * on desktop (two columns on tablets, one on phones): the seven
 * specialisations as photo cards, then a red card closing the grid, "Your
 * journey could start here." with Apply Now. Each photo fills
 * its card (4px corners) under one even dark wash (after Polaris), with
 * the specialisation's name large and a line of copy. Hovering a card
 * slowly zooms its photo.
 *
 * Opaque: the shared particle scene behind the story (driven by the hero)
 * doesn't show here.
 */
export function Specializations() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // (the particle scene's ring → cloud → globe is driven by the hero
      // now; this section is opaque, so it no longer writes the scene)

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-head] > *", {
          y: 32,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-head]", start: "top 85%" },
        });
        // cards rise in one after another
        gsap.from("[data-card]", {
          y: 48,
          autoAlpha: 0,
          duration: 1.1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-rows]", start: "top 85%" },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    // a flat near-black ground (#000000, as on Polaris's events section),
    // opaque, so the scroll story's particles don't show behind the cards
    <section
      ref={root}
      id="specializations"
      className="relative z-10 -mt-[2px] bg-[#000000]"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-8 md:px-10 lg:py-16">
        {/* ---------- heading and line, centred */}
        <div data-head className="flex flex-col items-center text-center">
          <div className="max-w-full">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium lg:whitespace-nowrap leading-[1.1] tracking-[-0.035em] text-white">
              What will you{" "}
              <span className="font-accent text-accent">learn</span>
            </h2>
            <p data-intro className="mx-auto mt-4 max-w-[46rem] text-[15px] leading-relaxed sm:text-balance sm:text-[16px] text-white/65 md:text-[18px]">
              {/* phones: a shorter line */}
              <span className="sm:hidden">
                Future-focused domains shaping the next decade: AI / ML, Cloud,
                Blockchain and more.
              </span>
              <span className="max-sm:hidden">
                Explore future-focused domains shaping the next decade of
                technology
                <br />
                AI / ML, Cloud, Blockchain and many more
              </span>
            </p>
          </div>
        </div>

        {/* ---------- the grid: four by two on desktop, the last card the call */}
        <ul
          data-rows
          className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-12 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(0,clamp(300px,38vh,380px)))]"
        >
          {ITEMS.map((it) => (
            <li
              key={it.img}
              data-card
              className="group relative isolate aspect-[4/3] overflow-hidden rounded-[4px] bg-[#000000] lg:aspect-auto"
            >
              <Image
                src={src(it.img)}
                alt=""
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                className={`-z-10 object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] ${it.pos ?? ""}`}
              />
              {/* one even wash over the whole photo, deepest at the foot (the
                  Polaris treatment), so every card shares a tone */}
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(10,10,13,0.25)_0%,rgba(10,10,13,0.45)_40%,rgba(10,10,13,0.95)_100%)]"
              />

              {/* the 1px frame (Polaris: inset #2c2c2c), drawn above the
                  photo so it shows over it */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 z-10 rounded-[4px] shadow-[inset_0_0_0_1px_#2c2c2c]"
              />

              {/* the copy, at the foot */}
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.75)_35%,rgba(0,0,0,0.92)_100%)] p-5 pt-12 lg:p-7 lg:pt-14">
                {/* the specialisation's name as the card's heading */}
                <h3 className="text-[clamp(1.25rem,1.6vw,1.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-[#fffaeb]">
                  {it.tag}
                </h3>
                <p className="mt-2 max-w-[24rem] text-[13px] leading-[1.45] text-white/80 lg:text-[13.5px]">
                  {it.body}
                </p>
              </div>
            </li>
          ))}

          {/* the grid's last card: the call to apply, on brand red */}
          <li
            data-card
            className="flex aspect-[4/3] flex-col justify-center rounded-[4px] bg-accent p-5 sm:p-7 lg:aspect-auto lg:p-9"
          >
            <p className="font-display text-[clamp(1.5rem,2vw,2rem)] font-medium leading-[1.1] tracking-[-0.03em] text-white">
              Your journey
              <br />
              could start here.
            </p>
            <p className="mt-3 max-w-[22rem] text-[13px] leading-[1.5] text-white/85 sm:mt-4 sm:text-[14.5px] sm:leading-[1.55]">
              Pick the specialisation that excites you, sit uGNET, and start
              building from your first semester of the AI-First B.Tech.
            </p>
            <a
              href="/apply"
              className="group/cta mt-5 inline-flex w-fit items-center gap-3 rounded-[6px] bg-[#141416] px-5 py-3 text-[15px] sm:mt-6 sm:px-6 sm:py-3.5 sm:text-[16px] font-semibold text-white transition-colors hover:bg-black"
            >
              Apply Now
              <ArrowRight
                size={18}
                strokeWidth={2.2}
                className="transition-transform group-hover/cta:translate-x-0.5"
                aria-hidden
              />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
