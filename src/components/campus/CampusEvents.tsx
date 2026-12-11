"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeading } from "@/components/site/SectionHeading";
import type { Campus } from "@/components/campus/campuses";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Campus events: one gallery of what happens on campus, in real photos.
 *
 * Desktop (lg+): the heading and a line on the left; on the right, three
 * columns of event cards drifting without end, the middle one against the
 * other two, faded out at the top and bottom edges. Hovering a column slows
 * it to a stop.
 *
 * Phones and tablets: two rows of cards under the heading, running sideways
 * in opposite directions.
 *
 * Under reduced motion nothing drifts: the columns stand still and the rows
 * scroll by hand.
 */
type Media = { src: string; title: string; tag: string; tall?: boolean };

/**
 * Only real photos: our students' achievement events (the same pictures as
 * the Student Achievements section) and the campus's own facility photos,
 * titled as on its facilities section. No stock footage.
 */
const ADYPU: Media[] = [
  {
    src: "/images/achievements/uselessathon.webp",
    title: "Uselessathon winners",
    tag: "Hackathon",
  },
  {
    src: "/images/campuses/adypu/cultural1.webp",
    title: "Cultural performances",
    tag: "Culture",
    tall: true,
  },
  {
    src: "/images/achievements/startup-track-1.webp",
    title: "Startup Track winners",
    tag: "Startup",
  },
  {
    src: "/images/achievements/chess-jivhesh.webp",
    title: "Men's chess",
    tag: "Sports",
  },
  {
    src: "/images/campuses/adypu/it1.webp",
    title: "Robotics projects",
    tag: "Tech",
  },
  {
    src: "/images/achievements/verve-vortex.webp",
    title: "Verve Vortex elocution",
    tag: "Competition",
  },
  {
    src: "/images/achievements/chess-saksham.webp",
    title: "Chess championship",
    tag: "Sports",
    tall: true,
  },
  {
    src: "/images/campuses/adypu/cultural3.webp",
    title: "Convocation",
    tag: "Milestone",
  },
  {
    src: "/images/achievements/techverse.webp",
    title: "SkillCarnival TechVerse",
    tag: "Competition",
  },
  {
    src: "/images/campuses/adypu/cultural2.webp",
    title: "Festival celebrations",
    tag: "Festival",
    tall: true,
  },
  {
    src: "/images/achievements/ideathon.webp",
    title: "ADYPU Ideathon",
    tag: "Ideathon",
  },
  {
    src: "/images/achievements/nainsy-mishra.webp",
    title: "IBM Z Day",
    tag: "Tech",
  },
  {
    src: "/images/achievements/startup-track-2.webp",
    title: "Startup Track winners",
    tag: "Startup",
  },
  {
    src: "/images/campuses/adypu/it3.webp",
    title: "Mentoring sessions",
    tag: "Industry",
    tall: true,
  },
  {
    src: "/images/achievements/chess-radha.webp",
    title: "Women's chess",
    tag: "Sports",
  },
  {
    src: "/images/achievements/adhyansh-bhandari.webp",
    title: "Startup Track certificates",
    tag: "Startup",
  },
  {
    src: "/images/campuses/adypu/sports1.webp",
    title: "Pickleball courts",
    tag: "Sports",
  },
  {
    src: "/images/campuses/adypu/sports3.webp",
    title: "Cricket ground",
    tag: "Sports",
  },
];

const SSAHE: Media[] = [
  {
    src: "/images/achievements/hacktoberfest-team.webp",
    title: "Hacktoberfest Hack Day winners",
    tag: "Hackathon",
  },
  {
    src: "/images/campuses/ssahe/sports1.webp",
    title: "Basketball court",
    tag: "Sports",
    tall: true,
  },
  {
    src: "/images/icpc/team.webp",
    title: "Our ICPC team",
    tag: "Competition",
  },
  {
    src: "/images/achievements/krishna-gupta.webp",
    title: "upStart workshop winners",
    tag: "Workshop",
  },
  {
    src: "/images/campuses/ssahe/academic2.webp",
    title: "Lecture hall",
    tag: "Academics",
  },
  {
    src: "/images/achievements/rishabh-raj.webp",
    title: "upStart workshop",
    tag: "Workshop",
    tall: true,
  },
  {
    src: "/images/campuses/ssahe/sports3.webp",
    title: "Track field",
    tag: "Sports",
  },
  {
    src: "/images/campuses/ssahe/academic1.webp",
    title: "Collaborative study space",
    tag: "Academics",
  },
  {
    src: "/images/campuses/ssahe/sports2.webp",
    title: "Outdoor court",
    tag: "Sports",
  },
  {
    src: "/images/campuses/ssahe/academic3.webp",
    title: "Digital Library",
    tag: "Academics",
    tall: true,
  },
  {
    src: "/images/campuses/ssahe/housing3.webp",
    title: "Green Campus",
    tag: "Campus",
  },
  {
    src: "/images/campuses/ssahe/health2.webp",
    title: "Boys Gym",
    tag: "Wellness",
  },
];

const EVENTS: Record<string, Media[]> = { adypu: ADYPU, ssahe: SSAHE };

/** deal the items into n lanes, round-robin, so each lane mixes kinds */
function lanes(items: Media[], n: number) {
  const out: Media[][] = Array.from({ length: n }, () => []);
  // a short list is repeated so every lane holds at least four cards
  // (each pass shifted by one, so a lane never shows the same order twice);
  // no more than that, as every card is a picture or a film to load
  const pool = [...items];
  for (let k = 1; pool.length < n * 4; k++)
    pool.push(
      ...items.slice(k % items.length),
      ...items.slice(0, k % items.length),
    );
  pool.forEach((m, i) => out[i % n].push(m));
  return out;
}

function Card({
  m,
  className,
  sizes,
  near,
}: {
  m: Media;
  className: string;
  sizes: string;
  /** the section is a screen or so away: load every photo now */
  near: boolean;
}) {
  return (
    <figure
      className={`group relative overflow-hidden rounded-[8px] border border-white/10 bg-[#111] ${className}`}
    >
      <Image
        src={m.src}
        alt={m.title}
        fill
        sizes={sizes}
        // the cards drift, so photos load together once the section is
        // near (one by one as each drifts in, they would show up blank)
        loading={near ? "eager" : "lazy"}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />
      <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/45 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.08em] text-white/85 backdrop-blur-sm">
        {m.tag}
      </span>
      <figcaption className="absolute inset-x-3 bottom-2.5 text-[13px] font-medium leading-snug tracking-[-0.01em] text-white">
        {m.title}
      </figcaption>
    </figure>
  );
}

export function CampusEvents({ campus }: { campus: Campus }) {
  const root = useRef<HTMLElement>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "900px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const items = EVENTS[campus.slug] ?? ADYPU;
  const cols = lanes(items, 3);
  const rows = lanes(items, 2);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        {
          desk: "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          phone:
            "(max-width: 1023px) and (prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desk } = ctx.conditions as { desk: boolean };
          const q = gsap.utils.selector(root);
          const tracks = q(desk ? "[data-col-track]" : "[data-row-track]");
          const tweens = tracks.map((t, i) => {
            const reverse = i % 2 === 1;
            const prop = desk ? "yPercent" : "xPercent";
            // every track holds its cards twice, so -50% is one seamless lap
            return gsap
              .fromTo(
                t,
                { [prop]: reverse ? -50 : 0 },
                {
                  [prop]: reverse ? 0 : -50,
                  duration: desk ? 38 + i * 6 : 32 + i * 6,
                  ease: "none",
                  repeat: -1,
                },
                // each lane starts at its own point of the lap, so a short
                // list never lines the same card up side by side
              )
              .progress((i * 0.37) % 1);
          });
          // hovering a lane eases it to a stop, leaving lets it run again
          const off = tracks.map((t, i) => {
            const lane = t.parentElement!;
            const slow = () =>
              gsap.to(tweens[i], { timeScale: 0, duration: 0.6 });
            const go = () =>
              gsap.to(tweens[i], { timeScale: 1, duration: 0.6 });
            lane.addEventListener("mouseenter", slow);
            lane.addEventListener("mouseleave", go);
            return () => {
              lane.removeEventListener("mouseenter", slow);
              lane.removeEventListener("mouseleave", go);
            };
          });
          // lanes only run while the section is on screen
          const st = ScrollTrigger.create({
            trigger: root.current,
            start: "top bottom",
            end: "bottom top",
            onToggle: (s) =>
              tweens.forEach((tw) => (s.isActive ? tw.play() : tw.pause())),
          });
          if (!st.isActive) tweens.forEach((tw) => tw.pause());

          gsap.fromTo(
            q("[data-events-lane]"),
            { y: 60, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 1.2,
              ease: "expo.out",
              stagger: 0.1,
              scrollTrigger: {
                trigger: root.current,
                start: "top 80%",
                once: true,
              },
            },
          );
          return () => off.forEach((f) => f());
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  const fade =
    "linear-gradient(to bottom, transparent, #000 18%, #000 82%, transparent)";
  const fadeX =
    "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)";

  return (
    <section
      ref={root}
      aria-labelledby="campus-events-title"
      className="relative overflow-hidden bg-black text-white"
    >
      <div className="container-page lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-14">
        <div className="max-lg:text-center">
          <SectionHeading
            id="campus-events-title"
            title="Where the campus"
            accent="comes alive"
            align="left"
            className="max-lg:mx-auto max-lg:text-center lg:text-left"
            intro={`Hackathons, competitions, sport and the spaces in between: a look at life at ${campus.short} outside the classroom.`}
          />
        </div>

        {/* desktop: three drifting columns */}
        <div
          className="relative mt-0 hidden h-[clamp(560px,82vh,760px)] grid-cols-3 gap-4 overflow-hidden lg:grid"
          style={{ maskImage: fade, WebkitMaskImage: fade }}
        >
          {cols.map((col, i) => (
            <div key={i} data-events-lane className="relative overflow-hidden">
              <div data-col-track className="will-change-transform">
                {[0, 1].map((copy) =>
                  col.map((m, j) => (
                    <div
                      key={`${copy}-${j}`}
                      className="pb-4"
                      aria-hidden={copy === 1 || undefined}
                    >
                      <Card
                        m={m}
                        near={near}
                        sizes="(min-width: 1024px) 20vw, 1px"
                        className={m.tall ? "aspect-[4/5]" : "aspect-[16/10]"}
                      />
                    </div>
                  )),
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* phones and tablets: two rows running sideways */}
      <div
        className="mt-8 flex flex-col gap-3 lg:hidden motion-reduce:overflow-x-auto"
        style={{ maskImage: fadeX, WebkitMaskImage: fadeX }}
      >
        {rows.map((row, i) => (
          <div
            key={i}
            data-events-lane
            className="overflow-hidden motion-reduce:overflow-x-auto"
          >
            <div data-row-track className="flex w-max will-change-transform">
              {[0, 1].map((copy) =>
                row.map((m, j) => (
                  <div
                    key={`${copy}-${j}`}
                    className="pr-3"
                    aria-hidden={copy === 1 || undefined}
                  >
                    <Card
                      m={m}
                      near={near}
                      sizes="(max-width: 1023px) 300px, 1px"
                      className={`h-[clamp(150px,42vw,220px)] ${m.tall ? "aspect-[4/5]" : "aspect-[16/10]"}`}
                    />
                  </div>
                )),
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
