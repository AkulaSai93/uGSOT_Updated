"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { LightStreaks } from "@/components/site/LightStreaks";
import {
  LMS_NAME,
  LMS_SCREENS,
  type ScreenKey,
} from "@/components/sections/lms/LmsScreens";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * "Inside the LMS": a scroll-opened laptop showing the learning platform.
 *
 * A 240vh section whose stage sticks under the header. On the stage, back to
 * front: a slow red aurora (gradient glows drifting under a blur), light-speed streaks racing out from the centre,
 * a glow pooled under the laptop, a vignette, the words on the
 * left, and a 3D laptop resting low and shut, and "Scroll ↓ to open" under it.
 * Below lg the word, the line of copy and, 28px under them, the laptop
 * (76vw wide, as on Sheryians' phone layout) are centred on the stage as one
 * group; the hint hangs just under the shut laptop.
 *
 * Scrolling drives a handful of CSS variables on the section:
 *   --lid     the lid's angle, -80deg (shut) → -2deg (open)
 *   --lift    how far the laptop sits below its place, 15vh (5vh below lg) → 0
 *   --tilt    the view, near level (-3deg) → a little from above (-7deg)
 *   --scale   0.78 → 1
 *   --open    0 → 1: the vignette, the bottom fade, the hint and the CTA
 *   --screen  the screen's power, on by the time the lid is half up
 *   --glow    the light under the laptop, trailing the lid
 * The opening takes the first ~70% of the scroll (below lg, a shorter
 * section, eased in and out over 8-58%); the rest holds it open. On phones
 * the aurora holds still and loses its blur, and there are fewer streaks,
 * to keep the scroll smooth.
 * Once open, the screen steps through the LMS screens on its own, and the
 * squares in its taskbar show which.
 *
 * The laptop is all CSS: the lid hinged on its lower edge with a back face,
 * the deck a real plane rotated flat (rotateX 90deg) with a CSS keyboard,
 * and a front lip folded down from it.
 *
 * Under reduced motion the laptop sits open and still, without streaks.
 *
 * The screens are real LMS screenshots (public/images/lms); the coded
 * stand-ins in lms/LmsScreens.tsx remain available but are not in the cycle.
 */
/** each screen: a real LMS screenshot filling the whole display, or a coded
 * stand-in (lms/LmsScreens.tsx) in the app window */
type Screen =
  | { key: string; image: string; alt: string }
  | { key: ScreenKey; image?: never };
const SCREENS: Screen[] = [
  {
    key: "agents",
    image: "/images/lms/agents.webp",
    alt: "uGSOT LMS agent playground: build an AI agent from blocks, with your agents and tools listed below",
  },
  {
    key: "agent-builder",
    image: "/images/lms/agent-builder.webp",
    alt: "uGSOT LMS agent builder: the Exam Buddy agent wired to its rules, notes, memory, voice and tools",
  },
  {
    key: "lecture",
    image: "/images/lms/lecture.webp",
    alt: "uGSOT LMS lecture page: a recorded DSA class on linked lists, its chapters, and the AI tutor",
  },
  {
    key: "coding-lab",
    image: "/images/lms/coding-lab.webp",
    alt: "uGSOT LMS Coding Lab: practice problems, the daily challenge, progress and streak",
  },
  {
    key: "career-city",
    image: "/images/lms/career-city.webp",
    alt: "uGSOT LMS Career City: a 3D city of companies with open internships and missions",
  },
  {
    key: "agent-playground",
    image: "/images/lms/agent-playground.webp",
    alt: "uGSOT LMS agent editor: Exam Buddy's blocks beside a live chat to try it out",
  },
  {
    key: "arena",
    image: "/images/lms/arena.webp",
    alt: "uGSOT LMS Today's Arena: daily logic games, a cohort leaderboard and streak",
  },
  {
    key: "editor",
    image: "/images/lms/editor.webp",
    alt: "uGSOT LMS code editor: a Python spam-detector project, its tests in the terminal, and the AI tutor",
  },
];

/** the keyboard: rows of key widths (flex weights), like a laptop's */
const KEY_ROWS: number[][] = [
  [1.4, ...Array(12).fill(1), 1],
  [...Array(13).fill(1), 1.6],
  [1.6, ...Array(12).fill(1), 1.1],
  [1.9, ...Array(11).fill(1), 1.8],
  [2.4, ...Array(10).fill(1), 2.4],
  [1, 1, 1.2, 1.4, 5.6, 1.4, 1.2, 1, 1, 1],
];
const CANVAS_W = 1280;
const CYCLE_MS = 1800;

/** the streaks follow the section's --open (0 shut, 1 open) and race out
 * from the laptop: on the right from lg, the middle below it */
function Streaks() {
  return (
    <LightStreaks
      className="z-[1]"
      origin={(w, h, wide) => [
        wide ? w * 0.75 : w / 2,
        h * (wide ? 0.5 : 0.62),
      ]}
      level={() => {
        const section = document.getElementById("lms");
        return section ? Number(gsap.getProperty(section, "--open")) || 0 : 1;
      }}
    />
  );
}

export function LmsShowcase() {
  const root = useRef<HTMLElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const words = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [scale, setScale] = useState(0.4);
  const [open, setOpen] = useState(false);

  // below lg the words and the laptop are centred on the stage as one
  // group, so the stage needs the words' height (--wh)
  useEffect(() => {
    const el = words.current;
    const section = root.current;
    if (!el || !section) return;
    const ro = new ResizeObserver(([e]) =>
      section.style.setProperty("--wh", `${e.contentRect.height}px`),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // fit the 1280 x 800 LMS canvas to the app window on the laptop's screen
  useEffect(() => {
    const el = win.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) =>
      setScale(e.contentRect.width / CANVAS_W),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // once open, step through the screens; keyed on the active screen, so a
  // click on a taskbar square restarts the wait from that screen
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(
      () => setActive((i) => (i + 1) % SCREENS.length),
      CYCLE_MS,
    );
    return () => window.clearTimeout(t);
  }, [open, active]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const wide = window.matchMedia("(min-width: 1024px)").matches;
        // the aurora drifts slowly, on its own (desktop only: on phones the
        // repaint every frame costs the scroll its smoothness)
        if (wide)
          gsap.to(el.querySelector("[data-aurora]"), {
            backgroundPosition: "50% 0, 50% 0, 70% 50%, 20% 60%, 0 0, 0 0",
            duration: 18,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          });
        // the shut state; the CSS defaults are the open one
        // (below lg it starts less far down, so it rests above the hint)
        gsap.set(el, {
          // shut, low, a little smaller and seen almost level
          "--lid": "-80deg",
          "--lift": wide ? "15vh" : "5vh",
          "--scale": 0.78,
          "--tilt": "-3deg",
          "--open": 0,
          "--screen": 0,
          "--glow": 0,
        });
        // the opening, in timeline fractions of the scroll. Desktop: from
        // 0.08 to 0.7, gathering speed. Below lg (as Sheryians' phone
        // layout does) a shorter section, the opening from 0.08 to 0.58 and
        // eased in and out, so the lid settles open instead of snapping
        const [at, len, ease] = wide
          ? [0.08, 0.62, "power2.in"]
          : [0.08, 0.5, "sine.inOut"];
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: el,
              start: "top top",
              end: "bottom bottom",
              scrub: 1.2,
              onUpdate: (st) => setOpen(st.progress > 0.5),
            },
          })
          // it rises into place as the lid swings up, then the screen
          // comes on and the light pools under it
          .to(
            el,
            {
              "--lid": "-2deg",
              "--lift": "0vh",
              "--scale": 1,
              "--tilt": "-7deg",
              "--open": 1,
              duration: len,
              ease,
            },
            at,
          )
          // the screen is on by the time the lid is halfway
          .to(el, { "--screen": 1, duration: len * 0.7, ease }, at)
          // then the light pools under it
          .to(
            el,
            { "--glow": 1, duration: len * 0.42, ease: "none" },
            at + len * 0.6,
          )
          // hold open to the end, so the timeline spans the whole scroll
          .to({}, { duration: 1 - at - len }, at + len);
      });
      mm.add("(prefers-reduced-motion: reduce)", () => setOpen(true));
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="lms"
      aria-label={`Inside the ${LMS_NAME}`}
      className="relative h-[240vh] bg-black max-lg:h-[190vh] [--glow:1] [--lid:-2deg] [--lift:0vh] [--open:1] [--scale:1] [--screen:1] [--tilt:-7deg] motion-reduce:h-auto"
    >
      {/* below lg: --lw the laptop's width; --gt the height of the group
          (the words, a 28px gap, the open laptop, its height 0.62 of its
          width), centred on the stage; --lb the laptop's foot */}
      <div className="sticky top-[var(--nav-h)] h-[calc(100svh-var(--nav-h))] min-h-[560px] overflow-hidden [--gt:calc(var(--wh,180px)+28px+var(--lw)*0.62)] [--lb:calc(50%-var(--gt)/2)] [--lw:76vw] [--lx:50%] md:[--lw:min(560px,60vw)] lg:[--lx:75%] motion-reduce:relative motion-reduce:top-0">
        {/* aurora */}
        <div
          aria-hidden
          className="absolute inset-0 scale-[1.04] lg:blur-[4px]"
        >
          <div
            data-aurora
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(18% 75% at 50% 0%, rgb(255 140 146 / 0.55), transparent 72%), radial-gradient(34% 90% at 50% 0%, rgb(255 42 51 / 0.5), transparent 75%), radial-gradient(40% 55% at 28% 30%, rgb(231 0 11 / 0.45), transparent 70%), radial-gradient(40% 55% at 74% 34%, rgb(190 0 10 / 0.42), transparent 70%), radial-gradient(70% 50% at 50% 100%, rgb(231 0 11 / 0.3), transparent 70%), linear-gradient(180deg, #3a0507, #160203 55%, #070102)",
              backgroundSize:
                "100% 100%, 100% 100%, 150% 150%, 150% 150%, 100% 100%, 100% 100%",
              backgroundPosition: "50% 0, 50% 0, 0% 0%, 100% 20%, 0 0, 0 0",
            }}
          />
        </div>

        {/* light-speed streaks */}
        <Streaks />

        {/* light pooled under the laptop */}
        <div
          aria-hidden
          className="pointer-events-none absolute bottom-[4vh] left-[var(--lx)] z-[1] h-[40vh] w-[min(1200px,110vw)] -translate-x-1/2 lg:blur-[20px]"
          style={{
            background:
              "radial-gradient(50% 50% at 50% 50%, rgb(231 0 11 / calc(0.06 + var(--glow) * 0.24)), transparent 70%)",
          }}
        />

        {/* vignette, closing in as it opens */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[calc(var(--open)*0.35)]"
          style={{
            background:
              "radial-gradient(75% 65% at 50% 30%, transparent 30%, rgb(0 0 0 / 0.85) 90%)",
          }}
        />

        {/* the words: on the left from lg, above the laptop below it */}
        <div className="pointer-events-none absolute inset-x-0 top-[calc(50%-var(--gt)/2)] z-[1] lg:top-1/2 lg:-translate-y-1/2">
          <div className="container-page">
            <div
              ref={words}
              className="mx-auto max-w-[440px] text-center lg:mx-0 lg:max-w-[min(600px,46vw)] lg:text-left"
            >
              {/* the word, giant and fading out at its foot */}
              <h2
                data-no-split
                className="font-display text-[clamp(110px,min(19vw,30vh),300px)] font-semibold leading-[0.9] tracking-[-0.06em]"
              >
                <span className="bg-[linear-gradient(180deg,#ffd2d4,#ff2a33_45%,rgb(255_42_51/0.12)_100%)] bg-clip-text pb-[0.08em] text-transparent">
                  LMS
                </span>
                <span className="sr-only">: the {LMS_NAME}</span>
              </h2>
              {/* two lines from xl, where there is room */}
              <p className="mx-auto mt-3 max-w-[400px] text-[clamp(15px,1.2vw,18px)] leading-[1.55] text-white/60 lg:mx-0 lg:mt-6 lg:max-w-[400px] xl:max-w-none">
                <span className="xl:block xl:whitespace-nowrap">
                  <span className="font-semibold text-white">
                    Your whole degree in one place.
                  </span>{" "}
                  Live classes, coding labs,
                </span>{" "}
                <span className="xl:block xl:whitespace-nowrap">
                  assignments and mentor 1:1s, from your first semester to your
                  last.
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* the laptop */}
        <div className="absolute inset-0 z-[2] [perspective-origin:var(--lx)_calc(58%+var(--lift))] [perspective:1500px]">
          <div className="absolute bottom-[var(--lb)] left-[var(--lx)] w-[var(--lw)] lg:bottom-[22vh] lg:w-[min(1000px,62vw,82vh)] [transform-style:preserve-3d] [transform:translateX(-50%)_translateY(var(--lift))_scale(var(--scale))_rotateX(var(--tilt))]">
            {/* lid */}
            <div className="relative mx-auto aspect-[1552/978] w-[98.5%] origin-bottom [transform-style:preserve-3d] [transform:rotateX(var(--lid))]">
              {/* inner face: bezel and screen */}
              <div className="absolute inset-0 rounded-[3.2%/5%] bg-[linear-gradient(180deg,#1c1314,#0d0a0b)] shadow-[inset_0_0_0_1px_rgb(255_90_96/0.2)] [backface-visibility:hidden] [container-type:inline-size]">
                <span className="absolute left-1/2 top-[1.9%] size-[0.55%] -translate-x-1/2 rounded-full bg-white/25" />
                <div className="absolute inset-x-[1.95%] bottom-[4.3%] top-[4.5%] overflow-hidden rounded-[0.5cqw] bg-black opacity-[var(--screen)]">
                  {/* desktop wallpaper */}
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_120%,#5a0a0f_0%,#1a0507_45%,#0a0a0c_75%)]" />
                  <div className="pointer-events-none absolute -bottom-[38%] left-1/2 h-[70%] w-[120%] -translate-x-1/2 rounded-[50%] border-t border-[#ff3b43]/25 bg-[#e7000b]/[0.06]" />

                  {/* the LMS, in an app window (the coded screens) */}
                  <div
                    ref={win}
                    className={`pointer-events-none absolute left-1/2 top-[8%] aspect-[16/10] w-[70%] -translate-x-1/2 overflow-hidden rounded-[0.6cqw] shadow-[0_1.5cqw_4cqw_rgb(0_0_0/0.6),0_0_0_1px_rgb(255_255_255/0.1)] transition-opacity duration-700 ${SCREENS[active].image ? "opacity-0" : "opacity-100"}`}
                  >
                    {SCREENS.map((s, i) => {
                      if (s.image) return null;
                      const Screen = LMS_SCREENS[s.key as ScreenKey];
                      return (
                        <div
                          key={s.key}
                          aria-hidden={i !== active}
                          className={`absolute left-0 top-0 origin-top-left transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
                          style={{ transform: `scale(${scale})` }}
                        >
                          <Screen />
                        </div>
                      );
                    })}
                  </div>

                  {/* the real screenshots, filling the whole display */}
                  {SCREENS.map((s, i) =>
                    s.image ? (
                      <Image
                        key={s.key}
                        src={s.image}
                        alt={s.alt}
                        fill
                        sizes="(min-width: 1024px) 1000px, 100vw"
                        aria-hidden={i !== active}
                        className={`pointer-events-none object-cover object-top transition-opacity duration-300 ${i === active ? "opacity-100" : "opacity-0"}`}
                      />
                    ) : null,
                  )}

                  {/* taskbar */}
                  <div className="absolute inset-x-0 bottom-0 z-[2] flex h-[6%] items-center justify-between bg-black/45 px-[1.6%] text-[1.05cqw] text-white/55">
                    <span>{LMS_NAME}</span>
                    {/* each square jumps to its screen; the button is wider
                        and taller than the square, so it is easy to hit */}
                    <span className="relative z-[1] flex rounded-full bg-black/55 px-[0.5cqw] ring-1 ring-white/15">
                      {SCREENS.map((s, i) => (
                        <button
                          key={s.key}
                          type="button"
                          onClick={() => setActive(i)}
                          aria-label={`Show screen ${i + 1} of ${SCREENS.length}`}
                          aria-current={i === active || undefined}
                          className="group/dot -my-[1.2cqw] grid min-h-[24px] min-w-[12px] cursor-pointer place-items-center px-[0.3cqw] py-[1.2cqw] max-lg:-my-[10px]"
                        >
                          <span
                            className={`block h-[1.5cqw] min-h-[6px] rounded-full transition-all duration-300 ${i === active ? "w-[3.2cqw] min-w-[14px] bg-[#ff3b43] shadow-[0_0_1cqw_rgb(255_59_67/0.8)]" : "w-[1.5cqw] min-w-[6px] bg-white/60 group-hover/dot:bg-white"}`}
                          />
                        </button>
                      ))}
                    </span>
                    <span className="tabular-nums">20:30</span>
                  </div>

                  {/* glare */}
                  <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,rgb(255_255_255/0.06)_0%,transparent_40%)]" />
                </div>
              </div>

              {/* outer face: the lid's back, seen while it is shut */}
              <div className="absolute inset-0 grid place-items-center rounded-[3.2%/5%] bg-[linear-gradient(180deg,#24161a,#0f0b0c_70%)] shadow-[inset_0_0_0_1.5px_rgb(255_120_126/0.45),inset_0_0_60px_rgb(231_0_11/0.18)] [backface-visibility:hidden] [transform:rotateX(180deg)]">
                <span className="text-[clamp(22px,5vw,60px)] font-bold tracking-[-0.03em] text-[#ffe3e4] [text-shadow:0_0_6px_#fff,0_0_18px_rgb(255_59_67),0_0_42px_rgb(231_0_11)]">
                  uG
                </span>
              </div>
            </div>

            {/* deck: a plane rotated flat under the lid, with the front lip
                folded down from its far edge */}
            <div className="absolute left-0 top-full aspect-[1.611] w-full origin-top [container-type:inline-size] [transform-style:preserve-3d] [transform:rotateX(90deg)]">
              <div className="absolute inset-0 rounded-[2.2%/3.5%] bg-[linear-gradient(180deg,#1d1416,#140e10_60%,#110c0d)] shadow-[inset_0_0_0_1px_rgb(255_90_96/0.14),inset_0_1px_0_rgb(255_255_255/0.08)]">
                {/* hinge */}
                <div className="absolute inset-x-[22%] top-0 h-[2.4%] rounded-b-[6px] bg-black/60" />
                {/* speaker grilles */}
                {["left-[3.2%]", "right-[3.2%]"].map((side) => (
                  <div
                    key={side}
                    className={`absolute ${side} top-[7%] h-[47%] w-[7.5%] opacity-70`}
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, rgb(0 0 0 / 0.85) 0 32%, transparent 38%)",
                      backgroundSize: "0.55cqw 0.55cqw",
                    }}
                  />
                ))}
                {/* keyboard */}
                <div className="absolute inset-x-[12.5%] top-[6.5%] flex h-[48%] flex-col gap-[0.42cqw] rounded-[0.6cqw] bg-black/70 p-[0.45cqw]">
                  {KEY_ROWS.map((row, r) => (
                    <div
                      key={r}
                      className="flex min-h-0 gap-[0.42cqw]"
                      style={{ flex: r === 0 ? 0.6 : 1 }}
                    >
                      {row.map((g, i) => (
                        <span
                          key={i}
                          className="min-w-0 rounded-[0.35cqw] bg-[linear-gradient(180deg,#3a2c2f,#2a1f21)] shadow-[inset_0_0.08cqw_0_rgb(255_255_255/0.14),0_0.08cqw_0_rgb(0_0_0/0.6)]"
                          style={{ flex: g }}
                        />
                      ))}
                    </div>
                  ))}
                </div>
                {/* trackpad */}
                <div className="absolute left-1/2 top-[59%] h-[35%] w-[42%] -translate-x-1/2 rounded-[1.2cqw] bg-[linear-gradient(180deg,#2a1d20,#21171a)] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.1)]" />
              </div>
              {/* front lip */}
              <div className="absolute inset-x-[0.6%] top-[99.6%] h-[1.4cqw] min-h-[6px] origin-top rounded-b-[10px] bg-[linear-gradient(180deg,#3a2a2d,#0c0809)] [transform:rotateX(-90deg)]" />
            </div>
          </div>
        </div>

        {/* fade the foot into the next section */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[16vh] bg-[linear-gradient(180deg,transparent,rgb(0_0_0/0.7)_60%,#000)] opacity-[var(--open)]"
        />

        <p className="absolute bottom-[calc(var(--lb)-5vh-36px)] left-[var(--lx)] z-[3] lg:bottom-[13vh] -translate-x-1/2 whitespace-nowrap text-center font-mono text-[12px] font-medium leading-none tracking-[0.04em] text-white/60 opacity-[calc(1-var(--open)*4)] motion-reduce:hidden">
          Scroll ↓ to open
        </p>
      </div>
    </section>
  );
}
