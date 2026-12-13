"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BadgeCheck, Clock, MapPin, Sparkles } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/site/SectionHeading";

/**
 * "Campuses"
 *
 * Copy and links from sot.upgrad.com (the two partner universities, their
 * NAAC grades, locations and "Explore" pages); the SSAHE facts come from its
 * university page (see campus/campuses.ts).
 *
 * Three cards: the two campuses, then a "Coming soon" one (three across
 * from lg, two from md, stacked on phones). Each opens with the campus's
 * own photo, as sot.upgrad.com shows it (public/images/campuses/photos),
 * clean, with no text over it. Under it: an eyebrow in red, the
 * university's name, its location, one key highlight and a full-width
 * button. Rounded corners
 * and a thin edge, no shadow. Hovering a card lifts it a touch and slowly
 * zooms its photo.
 */
const CAMPUSES = [
  {
    key: "ssahe",
    eyebrow: "Tumkuru Campus · Karnataka",
    name: "Sri Siddhartha Academy of Higher Education",
    location: "Tumkuru (Outer Bangalore), Karnataka",
    highlight: "NAAC A+ accredited, UGC recognised and AICTE approved",
    href: "/university/ssahe",
  },
  {
    key: "adypu",
    eyebrow: "Pune Campus · Maharashtra",
    name: "Ajeenkya DY Patil University",
    location: "Pune, Maharashtra",
    highlight: "NAAC A accredited university",
    href: "/university/adypu",
  },
] as const;

export function Campuses() {
  // relative z-20 + -mt-px: overlaps the scroll-story sections above by a
  // pixel, so no hairline of it shows where the two meet on a fractional pixel
  return (
    <section id="campuses" className="relative bg-canvas py-8 lg:py-16">
      <div className="container-page">
        <SectionHeading
          title="Our"
          accent="Campuses"
          intro={
            <>
              uGSOT is collaborating with cutting-edge university campuses
              across India,
              <br className="hidden sm:block" /> giving students world-class
              learning spaces right where innovation thrives
            </>
          }
        />

        <Reveal
          stagger={0.12}
          className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-6"
        >
          {CAMPUSES.map((c) => (
            <article
              key={c.key}
              data-reveal-item
              className="group relative flex flex-col overflow-hidden rounded-[8px] border border-line bg-surface transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
            >
              <div className="relative aspect-video overflow-hidden bg-ink">
                <Image
                  src={`/images/campuses/photos/${c.key}.webp`}
                  alt={`${c.name}, ${c.location}`}
                  fill
                  sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, 100vw"
                  className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
              </div>

              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-accent">
                  {c.eyebrow}
                </p>
                <h3 className="mt-2 text-[clamp(1.125rem,1.55vw,1.5rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
                  {c.name}
                </h3>
                <p className="mt-1.5 text-[14px] text-body">{c.location}</p>

                <p className="mt-5 flex items-center gap-3 text-[14px] leading-snug text-ink">
                  {/* the icon tile: the CTA red with a white glyph */}
                  <span className="grid size-8 shrink-0 place-items-center rounded-[4px] bg-accent text-white">
                    <BadgeCheck size={16} strokeWidth={2} aria-hidden />
                  </span>
                  {c.highlight}
                </p>

                <div className="mt-auto pt-6">
                  {/* the hero's moving line (GlowButton): a black sliver sweeping
                      round the outside of the red button, on the page */}
                  {/* our own campus pages open here; a campus without one yet
                      still goes to sot.upgrad.com, in a new tab */}
                  <Link
                    href={c.href}
                    {...(c.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group/cta relative flex w-full overflow-hidden rounded-[6px] p-[1.5px]"
                  >
                    <span
                      aria-hidden
                      style={{
                        backgroundImage:
                          "conic-gradient(transparent 200deg, #ffffff)",
                      }}
                      className="cta-glow absolute left-1/2 top-1/2 aspect-square w-[160%]"
                    />
                    <span className="relative z-[2] flex w-full items-center justify-center gap-2 rounded-[4px] bg-accent px-6 py-3 text-[14.5px] font-semibold text-white transition-colors group-hover/cta:bg-accent-hover">
                      Explore campus
                      <ArrowUpRight size={17} strokeWidth={2} aria-hidden />
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}

          {/* the next campus: no name or place yet, so a card in the same
              frame with everything in it blurred, and over the middle, sharp: a map pin,
              "Coming soon" and a line under it */}
          <article
            data-reveal-item
            aria-label="New campus, coming soon"
            className="relative flex flex-col overflow-hidden rounded-[8px] border border-dashed border-line bg-surface"
          >
            {/* the card underneath, blurred */}
            <div
              aria-hidden
              className="pointer-events-none flex flex-1 select-none flex-col blur-[6px]"
            >
              <div className="relative aspect-video overflow-hidden bg-[#0a0a0a]">
                <span className="absolute inset-0 bg-[radial-gradient(55%_65%_at_50%_50%,rgba(231,0,11,0.32),transparent_70%)]" />
                <span className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:22px_22px]" />
              </div>
              <div className="flex flex-1 flex-col p-5 lg:p-6">
                <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-accent">
                  New Campus
                </p>
                <h3 className="mt-2 text-[clamp(1.125rem,1.55vw,1.5rem)] font-medium leading-tight tracking-[-0.02em] text-ink">
                  Our next{" "}
                  <span className="font-accent text-accent">campus</span>
                </h3>
                <p className="mt-1.5 text-[14px] text-body">To be announced</p>
                <p className="mt-5 flex items-center gap-3 text-[14px] leading-snug text-ink">
                  <span className="grid size-8 shrink-0 place-items-center rounded-[4px] bg-accent text-white">
                    <Sparkles size={16} strokeWidth={2} />
                  </span>
                  Another partner university joining uGSOT
                </p>
                <div className="mt-auto pt-6">
                  <span className="flex w-full items-center justify-center gap-2 rounded-[6px] border border-line px-6 py-3 text-[14.5px] font-semibold text-body">
                    <Clock size={16} strokeWidth={2} />
                    Coming soon
                  </span>
                </div>
              </div>
            </div>

            {/* on top: a dark veil and "Coming soon", sharp */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/40 text-center">
              <span className="grid size-14 place-items-center rounded-full bg-accent text-white shadow-[0_0_40px_rgba(231,0,11,0.55)]">
                <MapPin size={24} strokeWidth={2} aria-hidden />
              </span>
              <span className="text-[15px] font-semibold uppercase tracking-[0.28em] text-white">
                Coming soon
              </span>
              <span className="text-[14px] text-white/70">
                Our next campus, to be announced
              </span>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
