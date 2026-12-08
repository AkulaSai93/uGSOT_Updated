"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Briefcase, GraduationCap, Rocket, Users } from "lucide-react";
import { CountUp } from "@/components/motion/CountUp";
import { LOGOS, LogoMark } from "@/components/sections/AlumniCompanies";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** the little animated pictures on the figures' tiles (see StatIcon) */
type IconKind = "briefcase" | "users" | "rocket" | "globe" | "cap";

/** a figure under a pathway's copy: an icon, a small label over a bold value */
type Stat = {
  value: string;
  label: string;
  icon: IconKind;
  /** a number to count up to ("3000+") rather than words */
  count?: boolean;
};

const PATHS: {
  id: string;
  image: string;
  title: string;
  body: string;
  stats: Stat[];
  /** a strip of hiring partners' logos drifting under the figures */
  logos?: boolean;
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
        icon: "briefcase",
        count: true,
      },
    ],
    logos: true,
  },
  {
    id: "startup",
    image: "/images/pathways/startup.jpg",
    title: "Founder",
    body: "Validate an idea, build a team and get incubation and seed funding for your startup while you’re still a student.",
    stats: [
      { value: "Mentorship", label: "From day one", icon: "users" },
      { value: "Seed funding", label: "When you’re ready", icon: "rocket" },
    ],
  },
  {
    id: "research",
    image: "/images/pathways/research.jpg",
    title: "Research & Higher Studies",
    body: "Build research skills and go on to higher studies with depth in AI, quantum or systems.",
    stats: [
      {
        value: "300+",
        label: "Global universities",
        icon: "globe",
        count: true,
      },
      { value: "GRE & IELTS", label: "Test prep", icon: "cap" },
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
 * the next, its name, a line of copy and its figures under it, each with an
 * icon on a red-lit tile (Industry's with a strip of hiring partners'
 * logos); the current one's photo sits on the right beside it, its top
 * level with the title.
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
      <div className="container-page py-16 lg:py-28">
        {/* ---------- heading */}
        <div data-pw-head className="text-center">
          <h2 className="text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.03em]">
            Three pathways{" "}
            <span className="bg-[linear-gradient(270deg,#ff5a3c_10%,#e7000b_100%)] font-accent bg-clip-text pr-[0.06em] text-transparent">
              for tomorrow
            </span>
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-balance text-[15px] leading-[1.55] text-white/65 lg:text-[16px]">
            A successful tech career, your own startup, or higher education:
            choose where your degree takes you.
          </p>
        </div>

        {/* ---------- the pathways: a screen and a half tall on desktop, a third each */}
        <ol className="relative mt-12 space-y-12 lg:mt-20 lg:h-[150vh] lg:min-h-[1080px] lg:space-y-8">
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
                    <Figures p={p} />
                  </div>
                </div>

                {/* the photo: under the copy on phones; on desktop beside
                    it, its top level with the title, shown while it is
                    current */}
                <div
                  className={`mt-6 transition-opacity duration-500 lg:pointer-events-none lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:w-1/2 ${on ? "lg:opacity-100" : "lg:opacity-0"}`}
                >
                  <Photo p={p} />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** a pathway's figures under its copy, side by side: each a small label
 *  over a bold value beside an icon on a red-lit tile; Industry's has its
 *  hiring partners' logos drifting past under it, fading out at both ends */
function Figures({ p }: { p: (typeof PATHS)[number] }) {
  return (
    <div className="mt-5 lg:mt-6">
      <ul className="flex flex-wrap gap-x-5 gap-y-4 lg:gap-x-7">
        {p.stats.map((s, i) => (
          <li key={s.label} className="flex items-center gap-2.5 lg:gap-3">
            <StatTile kind={s.icon} delay={i * -2.2} />
            <div className="flex flex-col-reverse">
              <span className="block whitespace-nowrap text-[17px] font-semibold leading-tight tracking-[-0.02em] text-white lg:text-[20px]">
                {s.count ? <CountUp value={s.value} /> : s.value}
              </span>
              <span className="block mb-0.5 whitespace-nowrap text-[12px] text-white/55 lg:text-[13px]">
                {s.label}
              </span>
            </div>
          </li>
        ))}
      </ul>
      {p.logos && (
        <div className="marquee-mask mt-4 max-w-[400px] [--logo-h:20px] lg:mt-5 lg:[--logo-h:22px]">
          <ul className="marquee-track" style={{ animationDuration: "24s" }}>
            {[0, 1].map((copy) =>
              PARTNERS.map((logo) => (
                <li
                  key={`${copy}-${logo.name}`}
                  aria-hidden={copy === 1 || undefined}
                  className="flex h-10 shrink-0 items-center pr-9"
                >
                  <LogoMark logo={logo} onDark />
                </li>
              )),
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

/**
 * A figure's tile: a dark square lit red from its top corner, a spark of red
 * light running round its edge (a conic gradient spinning behind a 1px
 * inset, as on the CTAs; `delay` staggers it so tiles side by side run
 * apart), and the picture inside it moving on its own loop.
 */
function StatTile({ kind, delay }: { kind: IconKind; delay: number }) {
  return (
    <span
      aria-hidden
      className="pw-anim relative grid size-9 shrink-0 overflow-hidden rounded-[10px] lg:size-10 bg-white/10 p-px shadow-[0_10px_30px_-12px_rgb(231_0_11/0.65)]"
    >
      <span
        className="pw-edge absolute left-1/2 top-1/2 size-[220%] bg-[conic-gradient(from_0deg,transparent_0%,transparent_62%,rgb(255_90_60/0.15)_74%,#ff5a3c_86%,transparent_92%)]"
        style={{ animationDelay: `${delay}s` }}
      />
      <span className="relative grid place-items-center overflow-hidden rounded-[9px] bg-[#0a0203] bg-[linear-gradient(140deg,rgb(231_0_11/0.3)_0%,rgb(231_0_11/0.07)_55%,rgb(255_255_255/0.02)_100%)] text-[#ff5a3c] shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]">
        <StatIcon kind={kind} />
      </span>
    </span>
  );
}

/**
 * The pictures: the briefcase bobs with a ring pulsing out behind it; a ring
 * pulses out from the mentors; the rocket shakes on its thrust, puffs of
 * exhaust trailing off behind it; the globe turns, two meridians sweeping
 * across it; the cap is tossed up and settles. Still under reduced motion.
 */
function StatIcon({ kind }: { kind: IconKind }) {
  const ring = (
    <span className="pw-ping absolute left-1/2 top-1/2 size-5 rounded-full border border-[#ff5a3c]/70" />
  );
  switch (kind) {
    case "briefcase":
      return (
        <>
          {ring}
          <Briefcase
            className="pw-float relative size-4 lg:size-[18px]"
            strokeWidth={1.75}
          />
        </>
      );
    case "users":
      return (
        <>
          {ring}
          <Users
            className="relative size-4 lg:size-[18px]"
            strokeWidth={1.75}
          />
        </>
      );
    case "rocket":
      return (
        <>
          {[0, 0.4, 0.8].map((d) => (
            <span
              key={d}
              className="pw-exhaust absolute left-[34%] top-[62%] size-[3px] rounded-full bg-[#ff5a3c]"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
          <Rocket
            className="pw-launch relative size-4 lg:size-[18px]"
            strokeWidth={1.75}
          />
        </>
      );
    case "globe":
      return (
        <span className="relative size-4 rounded-full border-[1.5px] lg:size-[18px] border-current">
          {/* the equator, and two meridians turning half a turn apart */}
          <span className="absolute inset-x-0 top-1/2 h-[1.5px] -translate-y-1/2 bg-current" />
          <span className="pw-meridian absolute inset-y-0 left-1/2 w-[70%] rounded-[50%] border-[1.5px] border-current" />
          <span
            className="pw-meridian absolute inset-y-0 left-1/2 w-[70%] rounded-[50%] border-[1.5px] border-current"
            style={{ animationDelay: "-1.6s" }}
          />
        </span>
      );
    case "cap":
      return (
        <GraduationCap
          className="pw-toss size-4 lg:size-[18px]"
          strokeWidth={1.75}
        />
      );
  }
}

/** a pathway's photo */
function Photo({ p }: { p: (typeof PATHS)[number] }) {
  return (
    <figure className="relative aspect-[16/9] overflow-hidden rounded-[8px] border border-white/10 bg-[#0d0d0f]">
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
