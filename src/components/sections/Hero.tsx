"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Download } from "lucide-react";
import { MaskWord } from "@/components/motion/MaskWord";
import { TypeWord } from "@/components/motion/TypeWord";
import { Magnetic } from "@/components/motion/Magnetic";
import { CompanyLogos } from "@/components/site/CompanyLogos";
import { GlowButton } from "@/components/site/GlowButton";
import { HeroFacts } from "@/components/site/HeroFacts";
import { SceneLayer } from "@/components/scene/SceneLayer";
import { sceneState } from "@/lib/sceneState";

gsap.registerPlugin(useGSAP);

/** the words "The school of …" cycles through (none wider than the first,
 *  so the line never outgrows the phone layout) */
const HERO_WORDS = ["tomorrow.", "builders.", "AI.", "makers."];

/** how far the particle scene opens from its ring toward its sphere: about
 *  halfway, where it reads as a big, loose, swirling cloud of bubbles */
const CLOUD = 0.505;
/** desktop: the cloud nudged right, as a share of the screen's width */
const SHIFT = 0.12;

/** a few grid cells lit up, as (column, row) on the 72px grid */
const LIT = [
  [9, 2],
  [10, 2],
  [12, 3],
  [14, 1],
  [11, 5],
  [15, 4],
  [8, 6],
  [13, 7],
];

/**
 * Hero — a cloud of bubbles on a gridded black ground and the copy over it, one
 * screen tall. The campus film follows in its own section (CampusFilm).
 *
 * The screen: "The school of tech. / The school of tomorrow.",
 * the description, uGNET and the facts, the two calls and the company logos.
 * Behind it: near-black, a faint square grid with a few cells glowing, and
 * the particle scene (SceneStage) held as a swirling cloud of bubbles on
 * the right ([data-orbit-anchor]; above the copy on phones).
 * Desktop layout:
 * one column on the left: the headline, the description, uGNET and the
 * facts, the calls, and the company logos last; phones the same, with
 * the logos under the copy.
 *
 * Reduced motion: everything shown at once, no intro.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const mm = gsap.matchMedia();

      // the bubbles open from their ring into the swirling cloud as the page
      // opens (on desktop, nudged right, clear of the copy)
      sceneState.morph = CLOUD;
      sceneState.shift = window.innerWidth >= 1024 ? SHIFT : 0;

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(q("[data-reveal]"), { autoAlpha: 1 });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .fromTo(
            q("[data-reveal='word']"),
            { yPercent: 110, rotate: 4, autoAlpha: 0 },
            {
              yPercent: 0,
              rotate: 0,
              autoAlpha: 1,
              duration: 1.15,
              stagger: 0.075,
            },
            0.1,
          )
          .fromTo(
            q("[data-reveal='fade']"),
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1, stagger: 0.06 },
            0.55,
          );
      });

      return () => {
        mm.revert();
        sceneState.morph = 0;
        sceneState.shift = 0;
      };
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="hero"
      aria-label="AI-First B.Tech in Computer Science"
      // transparent, on the page's near-black ground
      className="relative bg-transparent text-white"
    >
      {/* phones: a shorter hero with a small foot, so the copy sits where it
          did and the film under it comes up */}
      <div className="relative isolate h-[calc(100svh-var(--top-h))] min-h-[640px] overflow-clip max-sm:h-[calc(100svh-var(--top-h)-clamp(32px,6svh,64px)-1.25rem)] max-sm:min-h-[600px]">
        {/* the bubbles: the particle scene (SceneStage), behind everything,
            held as a swirling cloud on the right on desktop, above the copy
            on phones */}
        <div className="absolute inset-0 -z-10 bg-black">
          <SceneLayer />
        </div>

        <div aria-hidden className="hero-bg-wrap absolute inset-0 -z-10">
          {/* the foot fades the cloud out into the page's black below */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[22%] bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,rgba(0,0,0,0.85)_70%,#000_100%)]" />

          {/* the grid, a few cells softly glowing on and off */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_75%_70%_at_60%_50%,#000_30%,transparent_85%)]">
            {LIT.map(([c, r], i) => (
              <span
                key={i}
                className="hero-cell absolute size-[72px] bg-[#87eaf5]/[0.06]"
                style={{
                  left: c * 72,
                  top: r * 72,
                  animationDelay: `${i * 0.7}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* the bubbles centre on this box: right on desktop, the top of the
            stage on phones */}
        <div
          aria-hidden
          data-orbit-anchor
          className="pointer-events-none absolute -right-[3%] top-[14%] h-[64%] w-[46%] max-lg:inset-x-0 max-lg:top-0 max-lg:h-[24%] max-lg:w-full"
        />

        {/* ---------------------------------------- the copy
            desktop: one column on the left, bottom-aligned: the
            headline, the description, uGNET and the facts, the calls and
            the logos; phones: the same order, the logos last */}
        <div className="container-page relative z-10 flex h-full flex-col justify-end pb-[clamp(32px,6svh,64px)] pt-[clamp(64px,10svh,96px)] max-sm:pb-6 lg:justify-end lg:pb-[clamp(40px,7vh,72px)] lg:pt-[88px]">
          <div className="lg:flex lg:flex-col lg:items-start">
            <div className="lg:contents">
              {/* the words are the heading's real text, one mask each */}
              <h1 className="font-display text-[min(calc((100vw-40px)/9.98),8.5vh)] font-medium leading-[1] tracking-[-0.05em] sm:tracking-[-0.04em] sm:text-[min(8.3vw,7.9vh)] lg:text-[min(5.2vw,8.4vh)] lg:leading-[0.98]">
                <span className="hero-line-1 block">
                  <MaskWord attr="hero">The</MaskWord>{" "}
                  <MaskWord attr="hero">school</MaskWord>{" "}
                  <MaskWord attr="hero">of</MaskWord>{" "}
                  <MaskWord attr="hero">tech.</MaskWord>
                </span>{" "}
                <span className="hero-line-2 block whitespace-nowrap">
                  <MaskWord attr="hero">The</MaskWord>{" "}
                  <MaskWord attr="hero">school</MaskWord>{" "}
                  <MaskWord attr="hero">of</MaskWord>{" "}
                  {/* the last word types itself out and changes, round
                      and round */}
                  <span className="font-accent text-accent">
                    <MaskWord attr="hero">
                      <TypeWord words={HERO_WORDS} />
                    </MaskWord>
                  </span>
                </span>
              </h1>
              <p
                data-reveal="fade"
                className="hero-desc mt-[clamp(1rem,2.4vh,1.5rem)] max-w-[560px] text-[14px] leading-relaxed sm:text-[15.5px] text-white/75 lg:text-[17px]"
              >
                A four-year, AI-first B.Tech in Computer Science, with a
                curriculum updated periodically so it never falls a year behind
                the industry.
              </p>

              {/* desktop: the logos, under the description */}
              <div
                data-reveal="fade"
                className="hero-logos mt-[clamp(1.5rem,4vh,2.5rem)] hidden w-[min(620px,46vw)] lg:order-last lg:block"
              >
                <CompanyLogos
                  tone="dark"
                  compact
                  markHeight={24}
                  trackWidth="w-full"
                  repeat={2}
                  className="[&>p]:text-white/55 [&_.marquee-track]:[animation-play-state:running]!"
                />
              </div>
            </div>

            <div className="hero-bottom mt-[clamp(1.25rem,3vh,1.75rem)] w-full max-w-[640px] lg:mt-[clamp(1.25rem,3vh,2rem)]">
              <p
                data-reveal="fade"
                className="text-[14px] font-medium text-white max-lg:hidden lg:text-[15px]"
              >
                Admission starts with uGNET
              </p>

              <div data-reveal="fade">
                <HeroFacts
                  tone="dark"
                  className="lg:mt-[clamp(0.75rem,1.8vh,1rem)]"
                />
              </div>

              <div
                data-reveal="fade"
                className="mt-[clamp(1.25rem,2.8vh,1.5rem)] flex flex-row max-sm:mt-4 items-stretch gap-2.5 max-sm:[&>span]:min-w-0 max-sm:[&>span]:flex-1 sm:items-center sm:gap-3"
              >
                <Magnetic>
                  <GlowButton
                    href="/apply"
                    className="[&>span:last-child]:py-[11px] max-sm:w-full max-sm:[&>span:last-child]:w-full max-sm:[&>span:last-child]:justify-center max-sm:[&>span:last-child]:gap-1.5 max-sm:[&>span:last-child]:px-2 max-sm:[&>span:last-child]:py-3 max-sm:[&>span:last-child]:text-[clamp(12px,3.5vw,14px)]"
                  >
                    Apply Now
                    <ArrowRight
                      size={16}
                      strokeWidth={2.2}
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </GlowButton>
                </Magnetic>
                <Magnetic strength={0.25}>
                  <Link
                    href="#brochure"
                    className="inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-[6px] border border-white/25 bg-white/[0.08] px-6 py-[11.5px] text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:border-white/50 hover:bg-white/[0.14] max-sm:w-full max-sm:gap-1.5 max-sm:px-2 max-sm:py-[12.5px] max-sm:text-[clamp(12px,3.5vw,14px)] [&>svg]:shrink-0 max-[359px]:[&>svg]:hidden"
                  >
                    <Download size={16} strokeWidth={2} aria-hidden />
                    Download Brochure
                  </Link>
                </Magnetic>
              </div>

              {/* phones: the logos under the copy, one running row only */}
              <div
                data-reveal="fade"
                className="mt-[clamp(1rem,2.6svh,2rem)] lg:hidden"
              >
                <CompanyLogos
                  tone="dark"
                  compact
                  markHeight={24}
                  trackWidth="w-full"
                  repeat={2}
                  // smaller marks, closer together: more of them in view
                  className="[&_.marquee-track>ul]:gap-x-6 [&_.marquee-track>ul]:pr-6 [&>p]:text-white/65 [&>p]:max-w-none [&>p]:whitespace-nowrap [&>p]:text-[clamp(10.5px,3.2vw,13px)] [&_.marquee-track]:[animation-play-state:running]!"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
