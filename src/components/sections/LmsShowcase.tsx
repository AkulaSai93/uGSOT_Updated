"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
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
 * TODO(content): the screens are coded stand-ins (lms/LmsScreens.tsx) until
 * real LMS screenshots are in.
 */
const SCREENS: ScreenKey[] = ["home", "live", "code", "progress"];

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
const CYCLE_MS = 3800;

/** light-speed streaks racing out from the centre (canvas, paused offscreen) */
function Streaks() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current;
    if (!c) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;

    type S = { a: number; d: number; v: number; len: number; w: number };
    let w = 0;
    let h = 0;
    let dpr = 1;
    const make = (fresh: boolean): S => ({
      a: Math.random() * Math.PI * 2,
      d: fresh ? Math.random() : Math.random() * 0.15,
      v: 0.0022 + Math.random() * 0.005,
      len: 0.06 + Math.random() * 0.16,
      w: 0.4 + Math.random() * 0.8,
    });
    // fewer on phones, where every one is a gradient stroke each frame
    const count = window.innerWidth >= 1024 ? 320 : 140;
    const stars: S[] = Array.from({ length: count }, () => make(true));

    const size = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
    };
    size();
    const ro = new ResizeObserver(size);
    ro.observe(c);

    // the streaks only come in as the laptop opens: their strength and
    // speed follow the section's --open (0 shut, 1 open)
    const section = c.closest("section");
    const level = () =>
      section ? Number(gsap.getProperty(section, "--open")) || 0 : 1;

    let raf = 0;
    let running = false;
    const tick = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const k = level();
      if (k <= 0.01) {
        raf = requestAnimationFrame(tick);
        return;
      }
      ctx.globalAlpha = Math.min(1, k * 1.15);
      // the laptop's centre: on the right from lg, the middle below it
      const wide = window.innerWidth >= 1024;
      const cx = wide ? w * 0.75 : w / 2;
      const cy = h * (wide ? 0.5 : 0.62);
      const R = Math.hypot(w, h) * 0.62;
      for (const s of stars) {
        // faster near the edge; on phones the screen is small, so the same
        // pace covers fewer pixels: they run 1.7x as fast there
        s.d +=
          s.v * (0.4 + s.d * 2.2) * (0.35 + k * 0.65) * (wide ? 1 : 1.7);
        if (s.d > 1.1) Object.assign(s, make(false));
        const r0 = R * s.d;
        const r1 = R * Math.max(0, s.d - s.len * (0.3 + s.d));
        const cos = Math.cos(s.a);
        const sin = Math.sin(s.a);
        const x0 = cx + cos * r1;
        const y0 = cy + sin * r1;
        const x1 = cx + cos * r0;
        const y1 = cy + sin * r0;
        const g = ctx.createLinearGradient(x0, y0, x1, y1);
        const alpha = Math.min(1, s.d * 1.6) * 0.55;
        g.addColorStop(0, "rgba(255,255,255,0)");
        g.addColorStop(1, `rgba(255,226,228,${alpha.toFixed(3)})`);
        ctx.strokeStyle = g;
        ctx.lineWidth = s.w * (0.5 + s.d);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        raf = requestAnimationFrame(tick);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(c);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[1] block h-full w-full"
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

  // once open, step through the screens
  useEffect(() => {
    if (!open) return;
    const t = window.setInterval(
      () => setActive((i) => (i + 1) % SCREENS.length),
      CYCLE_MS,
    );
    return () => window.clearInterval(t);
  }, [open]);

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
                  <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_120%,#5a0a0f_0%,#1a0507_45%,#0a0a0c_75%)]" />
                  <div className="absolute -bottom-[38%] left-1/2 h-[70%] w-[120%] -translate-x-1/2 rounded-[50%] border-t border-[#ff3b43]/25 bg-[#e7000b]/[0.06]" />

                  {/* the LMS, in an app window */}
                  <div
                    ref={win}
                    className="absolute left-1/2 top-[8%] aspect-[16/10] w-[70%] -translate-x-1/2 overflow-hidden rounded-[0.6cqw] shadow-[0_1.5cqw_4cqw_rgb(0_0_0/0.6),0_0_0_1px_rgb(255_255_255/0.1)]"
                  >
                    {SCREENS.map((k, i) => {
                      const Screen = LMS_SCREENS[k];
                      return (
                        <div
                          key={k}
                          aria-hidden={i !== active}
                          className={`absolute left-0 top-0 origin-top-left transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`}
                          style={{ transform: `scale(${scale})` }}
                        >
                          <Screen />
                        </div>
                      );
                    })}
                  </div>

                  {/* taskbar */}
                  <div className="absolute inset-x-0 bottom-0 flex h-[6%] items-center justify-between bg-black/45 px-[1.6%] text-[1.05cqw] text-white/55">
                    <span>{LMS_NAME}</span>
                    <span className="flex gap-[0.6cqw]">
                      {SCREENS.map((k, i) => (
                        <span
                          key={k}
                          className={`size-[1.1cqw] rounded-[0.25cqw] transition-colors duration-500 ${i === active ? "bg-[#ff3b43]" : "bg-white/20"}`}
                        />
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
