"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * The footer's sign-off: the school's name drawn like a type specimen on a
 * designer's board.
 *
 *   guides     cap height, x-height, baseline and descender run the full
 *              width, labelled at the left, red dots at their ends
 *   outline    each letter first appears as a dashed outline
 *   fill       then fills in white from the baseline up, letter by letter
 *   selection  a fine white selection box with corner handles then steps from
 *              letter to letter, end to end and back (u → T → u); the
 *              letter under it empties to its outline and is drawn in
 *              again, in red
 *
 * Plain SVG in the site's own typeface. The guides are measured from the
 * loaded font (a canvas reads the real glyph heights) and each letter's
 * place from the SVG text itself, so the lines and boxes sit exactly on the
 * letters. It starts the first time the footer comes into view; with
 * reduced motion the name is simply shown filled.
 */
const TEXT = "upGradSOT";
const F = 200; // font size, in the SVG's own units
const TALL = new Set([..."GdSOT"]); // reach the cap line
const LONG = new Set(["p"]); // reach the descender
const STEP = 1.5; // seconds the selection stays on a letter

type Metrics = {
  cap: number;
  x: number;
  desc: number;
  chars: { x: number; w: number }[];
};

/** a rough guess for the first paint, before the font is measured */
const GUESS: Metrics = {
  cap: F * 0.7,
  x: F * 0.52,
  desc: F * 0.22,
  chars: [...TEXT].map((_, i) => ({ x: i * F * 0.6, w: F * 0.6 })),
};

export function FooterSpecimen() {
  const svg = useRef<SVGSVGElement>(null);
  const text = useRef<SVGTextElement>(null);
  const [m, setM] = useState<Metrics | null>(null);

  // measure the real font once it has loaded
  useEffect(() => {
    let on = true;
    document.fonts.ready.then(() => {
      const t = text.current;
      if (!t || !on) return;
      const cs = getComputedStyle(t);
      const ctx = document.createElement("canvas").getContext("2d");
      if (!ctx) return;
      ctx.font = `${cs.fontWeight} ${F}px ${cs.fontFamily}`;
      const up = (s: string) => ctx.measureText(s).actualBoundingBoxAscent;
      setM({
        cap: up("H"),
        x: up("x"),
        desc: ctx.measureText("p").actualBoundingBoxDescent,
        chars: [...TEXT].map((_, i) => {
          const e = t.getExtentOfChar(i);
          return { x: e.x, w: e.width };
        }),
      });
    });
    return () => {
      on = false;
    };
  }, []);

  const g = m ?? GUESS;
  const last = g.chars[g.chars.length - 1];
  const width = last.x + last.w;
  const padX = F * 0.12;
  const top = -g.cap - F * 0.16;
  const bottom = g.desc + F * 0.08;
  const guides = [
    { y: -g.cap, label: "cap height" },
    { y: -g.x, label: "x-height" },
    { y: 0, label: "baseline" },
    { y: g.desc, label: "descender" },
  ];
  /** the box round letter i: from its top line to its bottom line */
  const box = (i: number) => {
    const ch = TEXT[i];
    const c = g.chars[i];
    const pad = F * 0.035;
    const y0 = TALL.has(ch) ? -g.cap : -g.x;
    const y1 = LONG.has(ch) ? g.desc : 0;
    return {
      x: c.x - pad,
      y: y0 - pad,
      width: c.w + pad * 2,
      height: y1 - y0 + pad * 2,
    };
  };
  // the fill's clip per letter: full, or empty (a sliver at the foot)
  const full = { y: top, height: bottom - top };
  const empty = { y: bottom, height: 0 };

  // the drawing: guides, outlines, fills, then the roving selection
  useEffect(() => {
    if (!m || !svg.current) return;
    const root = svg.current;
    const q = gsap.utils.selector(root);
    const fills = q("[data-fill]");
    const sel = q("[data-sel]")[0];
    const selRect = q("[data-sel-rect], [data-sel-clip]");
    const handles = q("[data-handle]");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(fills, { attr: full });
      gsap.set(q("[data-sel-clip]"), { attr: { width: 0 } });
      gsap.set(sel, { autoAlpha: 0 });
      gsap.set(root, { autoAlpha: 1 });
      return;
    }

    gsap.set(fills, { attr: empty });
    gsap.set(q("[data-guide]"), { scaleX: 0, transformOrigin: "0% 50%" });
    gsap.set(q("[data-label], [data-dot], [data-outline]"), { autoAlpha: 0 });
    gsap.set(sel, { autoAlpha: 0 });
    // no red letter until the selection box arrives
    gsap.set(q("[data-sel-clip]"), { attr: { width: 0 } });
    gsap.set(root, { autoAlpha: 1 });

    let timer = 0;
    let tl: gsap.core.Timeline | null = null;

    // put the selection box (and its four corner handles) round letter i
    const moveTo = (i: number, dur: number) => {
      const b = box(i);
      gsap.to(selRect, { attr: b, duration: dur, ease: "expo.inOut" });
      const corners = [
        [b.x, b.y],
        [b.x + b.width, b.y],
        [b.x, b.y + b.height],
        [b.x + b.width, b.y + b.height],
      ];
      handles.forEach((h, k) =>
        gsap.to(h, {
          attr: { cx: corners[k][0], cy: corners[k][1] },
          duration: dur,
          ease: "expo.inOut",
        }),
      );
    };

    // back and forth: u → T, then T → u, and again
    const rove = (i: number, dir: 1 | -1) => {
      moveTo(i, 0.7);
      // the letter under the box empties to its outline, then is drawn in
      gsap
        .timeline({ delay: 0.45 })
        .to(fills[i], { attr: empty, duration: 0.35, ease: "power2.in" })
        .to(fills[i], {
          attr: full,
          duration: 0.8,
          ease: "power3.out",
          delay: 0.1,
        });
      const turn = i + dir < 0 || i + dir >= TEXT.length;
      const d = turn ? (-dir as 1 | -1) : dir;
      timer = window.setTimeout(() => rove(i + d, d), STEP * 1000);
    };

    const start = () => {
      tl = gsap
        .timeline()
        .to(q("[data-guide]"), {
          scaleX: 1,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
        })
        .to(q("[data-dot], [data-label]"), { autoAlpha: 1, duration: 0.4 }, 0.4)
        .to(q("[data-outline]"), { autoAlpha: 1, duration: 0.6 }, 0.5)
        .to(
          fills,
          { attr: full, duration: 0.9, ease: "power3.out", stagger: 0.09 },
          1.1,
        )
        .add(() => {
          moveTo(0, 0);
          gsap.to(sel, { autoAlpha: 1, duration: 0.3 });
          timer = window.setTimeout(() => rove(1, 1), STEP * 1000);
        });
    };

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        start();
      },
      { threshold: 0.4 },
    );
    io.observe(root);

    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      tl?.kill();
      gsap.killTweensOf([...fills, ...selRect, ...handles, sel]);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once the font is measured
  }, [m]);

  const label = F * 0.055;

  return (
    <svg
      ref={svg}
      viewBox={`${-padX} ${top} ${width + padX * 2} ${bottom - top}`}
      preserveAspectRatio="xMidYMax meet"
      aria-hidden
      className="invisible block h-full w-full overflow-visible"
    >
      <defs>
        <clipPath id="specimen-fill">
          {g.chars.map((c, i) => (
            <rect
              key={i}
              data-fill
              x={c.x - 1}
              width={c.w + 2}
              y={full.y}
              height={full.height}
            />
          ))}
        </clipPath>
        {/* the selection box's area: the letter under it is drawn in red */}
        <clipPath id="specimen-sel">
          <rect data-sel-clip {...box(0)} />
        </clipPath>
      </defs>

      {/* the guides, labelled, a red dot at each end */}
      {guides.map((l) => (
        <g key={l.label}>
          <line
            data-guide
            x1={-padX}
            x2={width + padX}
            y1={l.y}
            y2={l.y}
            stroke="rgb(255 255 255 / 0.16)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
          <circle data-dot cx={-padX} cy={l.y} r={F * 0.012} fill="#e7000b" />
          <circle
            data-dot
            cx={width + padX}
            cy={l.y}
            r={F * 0.012}
            fill="#e7000b"
          />
          <text
            data-label
            x={-padX + F * 0.04}
            y={l.y - F * 0.025}
            fontSize={label}
            className="fill-white/40 font-mono tracking-[0.08em] max-sm:hidden"
          >
            {l.label}
          </text>
        </g>
      ))}

      {/* the letters: a dashed outline, and the white fill over it */}
      <text
        ref={text}
        data-outline
        y={0}
        fontSize={F}
        fill="none"
        stroke="rgb(255 255 255 / 0.6)"
        strokeWidth={1}
        strokeDasharray="4 4"
        vectorEffect="non-scaling-stroke"
        className="font-display font-semibold tracking-[-0.04em]"
      >
        {TEXT}
      </text>
      <text
        y={0}
        fontSize={F}
        fill="#fff"
        clipPath="url(#specimen-fill)"
        className="font-display font-semibold tracking-[-0.04em]"
      >
        {TEXT}
      </text>
      <g clipPath="url(#specimen-sel)">
        <text
          y={0}
          fontSize={F}
          fill="#ff2a33"
          clipPath="url(#specimen-fill)"
          className="font-display font-semibold tracking-[-0.04em]"
        >
          {TEXT}
        </text>
      </g>

      {/* the selection box with its corner handles */}
      <g data-sel>
        <rect
          data-sel-rect
          {...box(0)}
          fill="none"
          stroke="rgb(255 255 255 / 0.55)"
          strokeWidth={1.2}
          strokeDasharray="5 4"
          vectorEffect="non-scaling-stroke"
        />
        {[0, 1, 2, 3].map((k) => (
          <circle
            key={k}
            data-handle
            r={F * 0.016}
            fill="#000"
            stroke="rgb(255 255 255 / 0.7)"
            strokeWidth={1.5}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}
