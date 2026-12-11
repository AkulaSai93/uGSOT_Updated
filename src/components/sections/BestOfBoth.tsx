"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * "Where World-Class University Meets Silicon Valley Learning" (home page,
 * after the MongoDB collaboration): what the partner university gives a
 * student against what uGSOT adds, as two cards with the student between.
 *
 * Content, icons and the student image come from the earlier site build
 * (ugsot-website1).
 *
 * The heading, then the two cards side by side (University dark, Silicon
 * Valley red) on the page's black, with the student between them on desktop; on phones the cards
 * stack, University first, and the student is left out. No pinning or film.
 *
 * Motion, tied to the scroll, no pinning. Desktop: the heading's two halves
 * ("Where World- | Class University", "Meets Silicon | Valley Learning")
 * close in from the sides and fade up, then the cards and the student fade
 * in, rising a little. Phones
 * and tablets: the heading's first line slides in from the left and its
 * second from the right, then the University card from the left and the
 * Silicon card from the right, each as it comes up the screen. Reduced
 * motion: still.
 */
const UNIVERSITY = [
  {
    title: "State-of-the-Art Campus",
    text: "Modern infrastructure and world-class facilities for an enriching experience.",
  },
  {
    title: "Engineering Degree",
    text: "UGC-recognized programs designed for tomorrow's challenges.",
  },
  {
    title: "Vibrant University Life",
    text: "Diverse community, clubs, events and endless opportunities.",
  },
  {
    title: "Interdisciplinary Curriculum",
    text: "Learn beyond boundaries with a multidisciplinary approach.",
  },
  {
    title: "Fully Residential Campus",
    text: "Safe, inclusive and immersive campus experience.",
  },
].map((x, i) => ({
  ...x,
  icon: `/images/advantage/universityadvantage-${i + 1}.avif`,
}));

const SILICON = [
  {
    title: "Sessions by MAANG Engineers",
    text: "Learn directly from experts working at top global companies.",
  },
  {
    title: "Coding from Day 1",
    text: "Build real-world projects and strengthen fundamentals.",
  },
  {
    title: "AI-First Campus",
    text: "Leverage AI tools and frameworks in everything you build.",
  },
  {
    title: "CXO Masterclasses",
    text: "Gain insights from leadership driving real-world impact.",
  },
  {
    title: "Tech with Management",
    text: "Blend technology with business and leadership skills.",
  },
].map((x, i) => ({ ...x, icon: `/images/advantage/sv-icon-${i + 1}.png` }));

type Item = { title: string; text: string; icon: string };

function Panel({
  mark,
  title,
  line,
  items,
  red,
}: {
  mark: string;
  title: string;
  line: string;
  items: Item[];
  red?: boolean;
}) {
  return (
    <div
      className={`relative isolate flex h-full flex-col overflow-hidden rounded-[6px] px-6 pb-6 pt-[60px] sm:px-8 sm:pt-[68px] ${
        red
          ? "bg-[linear-gradient(147deg,#ee1a24_0%,#e6161f_40%,#b90c14_100%)]"
          : "border border-white/[0.1] bg-[#0c0c0e]"
      }`}
    >
      {red && (
        // two big chevrons in the red card's ground
        <svg
          aria-hidden
          viewBox="0 0 400 600"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 h-full text-white/[0.07]"
        >
          <path d="M60 0h120l200 300-200 300H60l200-300z" fill="currentColor" />
          <path
            d="M240 0h80l200 300-200 300h-80l200-300z"
            fill="currentColor"
          />
        </svg>
      )}
      <span
        aria-hidden
        className={`pointer-events-none absolute left-6 top-3 -z-10 select-none whitespace-nowrap font-display text-[clamp(2.75rem,4.4vw,4rem)] font-medium leading-[0.8] tracking-[-0.04em] sm:left-7 ${
          red ? "text-white/[0.14]" : "text-white/[0.06]"
        }`}
      >
        {mark}
      </span>
      <h3
        className={`font-display text-[clamp(1.05rem,1.3vw,1.25rem)] font-medium leading-tight tracking-[-0.02em] text-white`}
      >
        {title}
      </h3>
      <span
        aria-hidden
        className={`mt-3 block h-[3px] w-11 rounded-full ${red ? "bg-white/55" : "bg-accent"}`}
      />
      <p
        className={`mt-3 text-[15px] ${red ? "text-white/80" : "text-white/60"}`}
      >
        {line}
      </p>
      <ul className="mt-5 flex flex-1 flex-col">
        {items.map((it, i) => (
          <li
            key={it.title}
            className={`group -mx-2 flex flex-1 items-center gap-4 rounded-[6px] px-2 py-2 transition-colors duration-300 ${
              red ? "hover:bg-white/[0.08]" : "hover:bg-white/[0.04]"
            } ${i ? (red ? "border-t border-white/[0.14]" : "border-t border-white/[0.08]") : ""}`}
          >
            <span
              className={`grid size-11 shrink-0 place-items-center rounded-[6px] transition-transform duration-300 group-hover:scale-105 ${
                red ? "bg-white/15" : "bg-white/[0.07]"
              }`}
            >
              <Image
                src={it.icon}
                alt=""
                width={red ? 33 : 26}
                height={22}
                className={`h-[22px] object-contain ${red ? "w-[33px]" : "w-[26px]"}`}
              />
            </span>
            <span className="min-w-0">
              <span
                className={`block text-[15px] font-semibold leading-snug text-white`}
              >
                {it.title}
              </span>
              <span
                className={`mt-0.5 block text-[14px] leading-snug ${red ? "text-white/85" : "text-white/60"}`}
              >
                {it.text}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BestOfBoth() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // desktop: the heading's two halves close in from the sides, then the
      // cards (with the student) fade in, rising a little
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const q = gsap.utils.selector(root);
          gsap
            .timeline({
              scrollTrigger: {
                trigger: root.current,
                start: "top 85%",
                end: "top 15%",
                scrub: 0.6,
              },
            })
            .fromTo(
              q("[data-gap]"),
              { width: "36vw" },
              { width: 0, ease: "power2.inOut", duration: 1 },
              0,
            )
            .fromTo(
              q("[data-half]"),
              { autoAlpha: 0 },
              { autoAlpha: 1, ease: "none", duration: 0.5 },
              0.05,
            )
            .fromTo(
              q("[data-cards]"),
              { y: 36, autoAlpha: 0 },
              { y: 0, autoAlpha: 1, ease: "power2.out", duration: 0.7 },
              0.6,
            );
        },
      );
      // phones and tablets: each heading line and card slides in from its
      // side as it comes up the screen
      mm.add(
        "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.utils
            .toArray<HTMLElement>("[data-from]", root.current)
            .forEach((el) => {
              if (!el.offsetParent) return;
              const left = el.dataset.from === "left";
              gsap.fromTo(
                el,
                { xPercent: left ? -70 : 70, autoAlpha: 0 },
                {
                  xPercent: 0,
                  autoAlpha: 1,
                  ease: "power2.out",
                  scrollTrigger: {
                    trigger: el,
                    start: "top 95%",
                    end: "top 60%",
                    scrub: 0.6,
                  },
                },
              );
            });
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  const nowrap = "block whitespace-nowrap";
  return (
    <section
      ref={root}
      id="best-of-both"
      aria-labelledby="best-of-both-heading"
      className="relative overflow-hidden bg-[#000000] pb-8 pt-16 lg:py-20"
    >
      <div className="container-page">
        {/* data-no-split: the heading moves on its own (no per-word reveal) */}
        <h2
          id="best-of-both-heading"
          data-no-split
          className="mx-auto text-center font-display text-[clamp(1.5rem,3vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.035em] text-white"
        >
          <span className="sr-only">
            Where World-Class University Meets Silicon Valley Learning
          </span>
          {/* desktop: two halves either side of a gap that closes */}
          <span
            aria-hidden
            className="hidden grid-cols-[1fr_auto_1fr] items-center lg:grid"
          >
            <span data-half className="text-right">
              <span className={nowrap}>Where World-</span>
              <span className={nowrap}>
                Meets <span className="font-accent text-accent">Silicon</span>
              </span>
            </span>
            <span data-gap className="block w-0" />
            <span data-half className="text-left">
              <span className={nowrap}>Class University</span>
              <span className={nowrap + " ml-[0.25em]"}>
                <span className="font-accent text-accent">Valley Learning</span>
              </span>
            </span>
          </span>
          {/* phones and tablets: two lines, sliding in from either side */}
          <span aria-hidden className="block lg:hidden">
            <span data-from="left" className="block">
              Where World-Class University
            </span>
            <span data-from="right" className="block">
              Meets{" "}
              <span className="font-accent text-accent">
                Silicon Valley Learning
              </span>
            </span>
          </span>
        </h2>

        <div
          data-cards
          className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-12 lg:grid-cols-[1fr_0.72fr_1fr] lg:items-stretch lg:gap-0"
        >
          <div data-from="left">
            <Panel
              mark="UNIVERSITY"
              title="University Advantage"
              line="Gives you the foundation"
              items={UNIVERSITY}
            />
          </div>
          {/* the student between the cards, desktop only */}
          <div aria-hidden className="relative hidden lg:block">
            <Image
              src="/images/advantage/student-both.webp"
              alt=""
              width={1179}
              height={1334}
              sizes="(min-width: 1024px) 26vw, 0px"
              className="absolute bottom-0 left-1/2 w-[96%] max-w-none -translate-x-1/2 [mask-image:linear-gradient(180deg,#000_78%,transparent_100%)]"
            />
          </div>
          <div data-from="right">
            <Panel
              mark="SILICON"
              title="Silicon Valley Style Learning"
              line="Helps you go further"
              items={SILICON}
              red
            />
          </div>
        </div>
      </div>
    </section>
  );
}
