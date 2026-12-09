"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/site/SectionHeading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * "Who Should Apply for uGNET?"
 *
 * The lead-in is sot.upgrad.com/uGNET's own; the four kinds of student are
 * shortened from that page's lines. Illustrations generated with Figma AI in
 * the SOT Website file (glossy red 3D objects on near-black).
 *
 * Motion: the five cards (four + the red Apply card) start gathered in a
 * fanned deck.
 *  - Desktop with a mouse: hovering the row deals them out into the row;
 *    leaving gathers them back. Focus does the same, for keyboards.
 *  - Touch / smaller screens: the deck deals out once as it scrolls in.
 *  - Reduced motion: no deck, the cards just sit in place.
 */
const WHO = [
  {
    title: "Builders",
    tag: "Silicon Valley-style",
    img: "/images/ugnet/who-1.webp",
  },
  {
    title: "Founders",
    tag: "Tech + startups",
    img: "/images/ugnet/who-2.webp",
  },
  {
    title: "Researchers",
    tag: "Master's or PhD next",
    img: "/images/ugnet/who-3.webp",
  },
  {
    title: "Makers",
    tag: "Industry-taught",
    img: "/images/ugnet/who-4.webp",
  },
];

export function UgnetWho() {
  const row = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = row.current!;
      const cards = gsap.utils.toArray<HTMLElement>("[data-deal]", el);
      const n = cards.length;
      const mm = gsap.matchMedia();

      // gather every card over one point, fanned a little, first card on top
      const gather = (toCentre: boolean, animate: boolean) => {
        const box = el.getBoundingClientRect();
        // resting places, without any current transform
        const rest = cards.map((c) => {
          const r = c.getBoundingClientRect();
          return {
            x: r.left + r.width / 2 - (Number(gsap.getProperty(c, "x")) || 0),
            y: r.top + r.height / 2 - (Number(gsap.getProperty(c, "y")) || 0),
          };
        });
        const tx = toCentre ? box.left + box.width / 2 : rest[0].x;
        const ty = toCentre ? box.top + box.height / 2 : rest[0].y;
        cards.forEach((c, i) => {
          const vars = {
            x: tx - rest[i].x,
            y: ty - rest[i].y + i * 4,
            rotation: (i - (n - 1) / 2) * 5,
            zIndex: n - i,
          };
          if (animate)
            gsap.to(c, {
              ...vars,
              duration: 0.6,
              ease: "power3.inOut",
              delay: (n - 1 - i) * 0.03,
              overwrite: true,
            });
          else gsap.set(c, vars);
        });
      };

      const deal = (delay = 0) =>
        gsap.to(cards, {
          x: 0,
          y: 0,
          rotation: 0,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.06,
          delay,
          overwrite: true,
        });

      // desktop with a mouse: hover / focus to deal, leave to gather
      mm.add(
        "(min-width: 1024px) and (hover: hover) and (prefers-reduced-motion: no-preference)",
        () => {
          gather(true, false);
          const open = () => {
            deal();
          };
          const close = (e: Event) => {
            if (
              e.type === "focusout" &&
              el.contains((e as FocusEvent).relatedTarget as Node)
            )
              return;
            gather(true, true);
          };
          el.addEventListener("mouseenter", open);
          el.addEventListener("mouseleave", close);
          el.addEventListener("focusin", open);
          el.addEventListener("focusout", close);
          return () => {
            el.removeEventListener("mouseenter", open);
            el.removeEventListener("mouseleave", close);
            el.removeEventListener("focusin", open);
            el.removeEventListener("focusout", close);
            gsap.set(cards, { clearProps: "all" });
          };
        },
      );

      // touch or smaller screens: deal once on scroll
      mm.add(
        "(not ((min-width: 1024px) and (hover: hover))) and (prefers-reduced-motion: no-preference)",
        () => {
          // on a phone the column is long: gather on the first card;
          // on a two-up tablet grid, on the middle
          const centre = window.matchMedia("(min-width: 640px)").matches;
          gather(centre, false);
          const st = ScrollTrigger.create({
            trigger: el,
            start: "top 75%",
            once: true,
            onEnter: () => {
              deal(0.1).eventCallback("onComplete", () => {
                gsap.set(cards, { clearProps: "zIndex" });
              });
            },
          });
          return () => {
            st.kill();
            gsap.set(cards, { clearProps: "all" });
          };
        },
      );

      return () => mm.revert();
    },
    { scope: row },
  );

  return (
    <section
      id="who"
      className="relative overflow-hidden bg-canvas pb-6 pt-16 lg:pb-6 lg:pt-20"
    >
      <div className="container-page relative">
        <SectionHeading
          title="Who Should Apply"
          accent="for uGNET?"
          intro="uGNET is the entrance test for students seeking admission to upGrad School of Technology's partner university campuses."
          className="[&>p]:max-w-[720px] [&>p]:text-pretty"
        />

        <div
          ref={row}
          className="mx-auto mt-10 grid max-w-[1040px] grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-16 lg:grid-cols-5"
        >
          {WHO.map(({ title, tag, img }) => (
            <article
              key={title}
              data-deal
              tabIndex={0}
              className="group relative flex aspect-[4/5] flex-col items-center justify-center rounded-[6px] sm:rounded-[10px] border border-white/[0.12] bg-[linear-gradient(180deg,#1d1d23_0%,#131317_100%)] px-4 text-center outline-none transition-colors hover:border-white/25 focus-visible:border-white/40"
            >
              <div className="relative size-[54%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1 group-hover:scale-[1.06]">
                <Image
                  src={img}
                  alt=""
                  fill
                  sizes="120px"
                  className="object-contain"
                />
              </div>
              <h3 className="mt-[9%] font-display text-[clamp(15px,1.5vw,19px)] font-semibold tracking-[-0.01em] text-white">
                {title}
              </h3>
              <p className="mt-1.5 text-[clamp(12px,1.1vw,14px)] text-white/50">
                {tag}
              </p>
            </article>
          ))}

          {/* the closing card: the CTA */}
          <Link
            href="#apply"
            data-deal
            className="group relative col-span-2 flex flex-col justify-between overflow-hidden rounded-[6px] sm:rounded-[10px] bg-[linear-gradient(150deg,#ff2a33_0%,#e7000b_45%,#8a0008_100%)] p-5 text-white sm:col-span-1 sm:aspect-[4/5]"
          >
            <span
              aria-hidden
              className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-white/15 blur-2xl"
            />
            <div className="relative">
              <p className="text-[12px] font-semibold uppercase tracking-[0.1em] text-white/75">
                Sounds like you?
              </p>
              <p className="mt-2 font-display text-[clamp(1.4rem,2vw,1.75rem)] font-medium leading-[1.1] tracking-[-0.03em]">
                Take uGNET on <span className="font-accent">7th Jan</span>
              </p>
            </div>
            <span className="relative mt-6 inline-flex items-center justify-between gap-2 rounded-[6px] bg-white px-4 py-3 text-[15px] font-semibold text-[#0b0d12] transition-colors group-hover:bg-white/90">
              Apply now
              <ArrowUpRight
                size={18}
                strokeWidth={2.2}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden
              />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
