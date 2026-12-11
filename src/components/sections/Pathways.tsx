"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CountUp } from "@/components/motion/CountUp";
import { LOGOS, LogoMark } from "@/components/sections/AlumniCompanies";
import {
  StatArtwork,
  type StatArt,
} from "@/components/sections/PathwayVisuals";
import {
  PathwayDetails,
  type PathwayDetailId,
} from "@/components/sections/PathwayDetails";
import { ArrowRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** a figure under a pathway's copy: a card, a small label over a bold value */
type Stat = {
  value: string;
  label: string;
  /** a number to count up to ("3000+") rather than words */
  count?: boolean;
  /** the little picture in its card, under the value */
  art?: StatArt;
};

const PATHS: {
  id: string;
  image: string;
  title: string;
  body: string;
  stats: Stat[];
  /** a strip of hiring partners' logos drifting under the figures */
  logos?: boolean;
  /** a "Read more" link opening this pathway's details */
  more?: PathwayDetailId;
  /** a partner's logo, large, under the figures, with a figure beside it */
  brand?: {
    src: string;
    alt: string;
    w: number;
    h: number;
    value?: string;
    label?: string;
  };
}[] = [
  {
    id: "jobs",
    image: "/images/pathways/career.jpg",
    title: "Industry",
    body: "Get industry-ready with hands-on coding, hackathons and strong placement support.",
    stats: [
      {
        value: "3000+",
        label: "Hiring partners",
        count: true,
      },
    ],
    logos: true,
    brand: {
      src: "/images/pathways/logos/internshala-white.webp",
      alt: "Internshala",
      w: 277,
      h: 72,
      value: "28L+",
      label: "enabled for learners",
    },
  },
  {
    id: "startup",
    image: "/images/pathways/startup.jpg",
    title: "Founder",
    body: "Validate an idea, build a team and get incubation and seed funding for your startup while you’re still a student.",
    more: "startup",
    stats: [
      { value: "Mentorship", label: "From day one", art: "chat" },
      {
        value: "Seed funding",
        label: "When you’re ready",
        art: "spark",
      },
    ],
  },
  {
    id: "research",
    image: "/images/pathways/research.jpg",
    title: "Study Abroad & Research",
    body: "Build research skills and go on to higher studies with depth in AI, quantum or systems.",
    more: "research",
    brand: {
      src: "/images/legacy/logo-abroad.png",
      alt: "upGrad Abroad",
      w: 569,
      h: 155,
      value: "300+",
      label: "across 70+ countries",
    },
    stats: [
      {
        value: "300+",
        label: "Global universities",
        count: true,
        art: "globe",
      },
      { value: "GRE & IELTS", label: "Test prep", art: "bars" },
    ],
  },
];

/** the hiring partners in the Industry strip, from the alumni section's set */
const PARTNERS = [
  "Amazon",
  "Apple",
  "Meta",
  "Netflix",
  "Google",
  "Microsoft",
  "Adobe",
  "Salesforce",
].map((name) => LOGOS.find((l) => l.name === name)!);

/** the numerals' red, light at the right to deep at the left */
const NUMERAL =
  "bg-[linear-gradient(270deg,#ff5a3c_10%,#d4000a_100%)] bg-clip-text text-transparent";

/**
 * "Three pathways for tomorrow": a centred heading, then the three pathways
 * as a numbered list down the left, a screen and a half tall, each a third
 * of it. Each has a giant numeral in red, a track running down from it to
 * the next, its name, a line of copy and its figures under it, each a card
 * with a little picture (Industry's a strip of hiring partners' logos);
 * the current one's photo sits on the right beside it, its top level with
 * the title.
 *
 * The motion (desktop): the page scrolls on as normal; each track fills red
 * as it passes a line just under mid-screen, scrubbed to the scroll. The
 * current pathway is the first whose track has not yet passed that line:
 * its numeral and copy are lit, the others dim (numerals to a fifth, copy to two fifths) and only its
 * photo shows, each change a half-second fade. Phones: every pathway lit,
 * no tracks, the numeral above the copy so the copy runs the full width,
 * each photo under it.
 */
export function Pathways() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<PathwayDetailId | null>(null);
  const close = useCallback(() => setOpen(null), []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-pw-head] > *", {
          y: 24,
          autoAlpha: 0,
          duration: 1,
          stagger: 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: "[data-pw-head]", start: "top 85%" },
        });
      });
      // each track fills as it passes a line just under mid-screen; the
      // current pathway is the number of tracks whose foot has passed it
      mm.add("(min-width: 1024px)", () => {
        const fills = gsap.utils.toArray<HTMLElement>("[data-pw-fill]");
        const full = fills.map(() => false);
        const count = () =>
          setActive(Math.min(full.filter(Boolean).length, PATHS.length - 1));
        fills.forEach((fill, i) => {
          gsap.fromTo(
            fill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: fill.parentElement,
                // filled as it passes a line just under mid-screen, so a
                // longer track takes longer; the next pathway lights as its
                // numeral reaches that line
                start: "top 55%",
                end: "bottom 55%",
                scrub: 0.15,
              },
            },
          );
          // a plain on/off at the track's foot (a scrubbed tween's updates
          // can stop short of its end on a fast scroll)
          ScrollTrigger.create({
            trigger: fill.parentElement,
            start: "bottom 55%",
            onEnter: () => {
              full[i] = true;
              count();
            },
            onLeaveBack: () => {
              full[i] = false;
              count();
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="pathways"
      className="theme-dark relative z-10 bg-[#000000] text-white"
    >
      <div className="container-page pb-8 pt-8 lg:pb-8 lg:pt-20">
        {/* ---------- heading */}
        <div data-pw-head className="text-center">
          <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em]">
            Three pathways{" "}
            <span className="bg-[linear-gradient(270deg,#ff5a3c_10%,#e7000b_100%)] font-accent bg-clip-text pr-[0.06em] text-transparent">
              for tomorrow
            </span>
          </h2>
          <p
            data-intro
            className="mx-auto mt-3 max-w-[560px] text-balance text-[15px] leading-[1.55] text-white/65 lg:text-[16px]"
          >
            A successful tech career, your own startup, or higher education:
            choose where your degree takes you.
          </p>
        </div>

        {/* ---------- the pathways: a screen and a half tall on desktop, a third each */}
        <ol className="relative mt-12 space-y-12 lg:mt-20 lg:h-[128vh] lg:min-h-[1000px] lg:space-y-8">
          {PATHS.map((p, i) => {
            const on = i === active;
            const last = i === PATHS.length - 1;
            return (
              <li
                key={p.id}
                // desktop: a grid, numeral | copy, the numeral's column
                // running the row's whole height (for its track); the
                // photo sits over the right half
                className="relative lg:grid lg:h-[calc((100%-4rem)/3)] lg:grid-cols-[150px_minmax(0,400px)] lg:grid-rows-[auto_1fr] lg:gap-x-8"
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:gap-6 lg:contents">
                  {/* the numeral, and its track down to the next one */}
                  <div className="relative flex shrink-0 sm:w-[112px] sm:justify-center lg:row-span-2 lg:w-auto">
                    <span
                      aria-hidden
                      className={`-mt-1.5 block h-fit pr-[0.04em] font-display text-[64px] font-semibold leading-[0.95] tracking-[-0.06em] transition-opacity duration-500 sm:text-[84px] lg:-mt-3 lg:text-[112px] ${NUMERAL} ${on ? "" : "lg:opacity-20"}`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* the track: from 29px under this numeral's digits
                        (their foot is 88px down the row at 112px) to 29px
                        above the next one's (1.9px into its row, a 2rem
                        gap below this one) */}
                    {!last && (
                      <span
                        aria-hidden
                        className="absolute -bottom-[5px] left-1/2 top-[117px] hidden w-[3px] -translate-x-1/2 overflow-hidden rounded-full bg-white/10 lg:block"
                      >
                        <span
                          data-pw-fill
                          className="block h-full w-full origin-top scale-y-0 rounded-full bg-[linear-gradient(180deg,#ff5a3c,#e7000b)]"
                        />
                      </span>
                    )}
                  </div>

                  <div
                    className={`min-w-0 transition-opacity duration-500 lg:col-start-2 lg:row-start-1 ${on ? "" : "lg:opacity-40"}`}
                  >
                    <p className="sr-only">Pathway {i + 1}:</p>
                    <h3 className="text-[clamp(1.5rem,2.1vw,2rem)] lg:whitespace-nowrap font-medium leading-[1.15] tracking-[-0.025em] text-white">
                      {p.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.55] text-white/75 lg:text-[17px]">
                      {p.body}
                    </p>
                    {p.more && (
                      <button
                        type="button"
                        onClick={() => setOpen(p.more!)}
                        aria-haspopup="dialog"
                        className="group mt-3 inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-accent transition-colors hover:text-white lg:text-[15.5px]"
                      >
                        Read more
                        <span className="sr-only"> about {p.title}</span>
                        <ArrowRight
                          size={16}
                          strokeWidth={2.25}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </button>
                    )}
                    <Figures p={p} />
                  </div>
                </div>

                {/* the photo: under the copy on phones; on desktop beside
                    it, its top level with the title, shown while it is
                    current */}
                <div
                  className={`mt-2.5 sm:mt-3 transition-opacity duration-500 lg:pointer-events-none lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:w-1/2 ${on ? "lg:opacity-100" : "lg:opacity-0"}`}
                >
                  <Photo p={p} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
      {open && <PathwayDetails id={open} onClose={close} />}
    </section>
  );
}

/** a pathway's figures under its copy: side-by-side cards, each a small
 *  label over a bold value and a little picture under it (Industry's, its
 *  hiring partners' logos drifting past) */
function Figures({ p }: { p: (typeof PATHS)[number] }) {
  return (
    <>
      <ul
        className={`mt-5 grid max-w-[460px] gap-2.5 sm:gap-3 lg:mt-6 ${p.stats.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}
      >
        {p.stats.map((s) => (
          <li
            key={s.label}
            className="flex min-w-0 flex-col rounded-[4px] border border-white/10 bg-white/[0.02] px-3 py-2 lg:px-3.5 lg:py-2.5"
          >
            <span className="text-[11.5px] leading-tight text-white/55 lg:text-[12.5px]">
              {s.label}
            </span>
            <span className="mt-0.5 whitespace-nowrap text-[16px] font-semibold leading-tight tracking-[-0.02em] text-white lg:text-[19px]">
              {s.count ? <CountUp value={s.value} /> : s.value}
            </span>
            {s.art && <StatArtwork art={s.art} />}
            {p.logos && (
              <div className="marquee-mask mt-1 [--logo-h:18px] lg:[--logo-h:20px]">
                <ul
                  className="marquee-track"
                  style={{ animationDuration: "24s" }}
                >
                  {[0, 1].map((copy) =>
                    PARTNERS.map((logo) => (
                      <li
                        key={`${copy}-${logo.name}`}
                        aria-hidden={copy === 1 || undefined}
                        className="flex h-7 shrink-0 items-center pr-9"
                      >
                        <LogoMark logo={logo} onDark />
                      </li>
                    )),
                  )}
                </ul>
              </div>
            )}
          </li>
        ))}
      </ul>
      {/* a partner's logo, large, under the figures (Internshala,
          upGrad Abroad), with its figure beside it */}
      {p.brand && (
        <div className="mb-4 mt-6 flex items-end gap-4 lg:mb-0 lg:mt-8 lg:gap-5">
          <Image
            src={p.brand.src}
            alt={p.brand.alt}
            width={p.brand.w}
            height={p.brand.h}
            className="h-10 w-auto shrink-0 lg:h-12"
          />
          {p.brand.value && (
            <p className="border-l border-white/15 pl-4 leading-none lg:pl-5">
              <span className="block text-[22px] font-semibold tracking-[-0.02em] text-white lg:text-[26px]">
                <CountUp value={p.brand.value} />
              </span>
              <span className="mt-1.5 block text-[12.5px] text-white/60 lg:text-[13.5px]">
                {p.brand.label}
              </span>
            </p>
          )}
        </div>
      )}
    </>
  );
}

/** a pathway's photo */
function Photo({ p }: { p: (typeof PATHS)[number] }) {
  return (
    <figure className="relative aspect-[16/9] overflow-hidden rounded-[4px] border border-white/10 bg-[#0d0d0f]">
      <Image
        src={p.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 640px, 100vw"
        className="object-cover"
      />
    </figure>
  );
}
