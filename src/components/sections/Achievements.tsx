"use client";

import Image from "next/image";
import { useState } from "react";

/**
 * "Student Achievements": a strip of print-style cards (photo or certificate
 * on top, the event, name and achievement on the white below) that drifts
 * left continuously and loops. Chips under the heading switch it between the
 * Tumkuru (SSAHE) and Pune (ADYPU) campuses. Card sizes follow the
 * reference: 4.2 across on desktop, 2 on tablets, 1.5 on phones.
 *
 * Data: the "Student Achievements" sheet (tabs "cleaned ssahe" and "cleaned
 * adypu"). Rows marked hold / weak / confirm there are left out until they
 * are checked.
 */
type Kind =
  | "Hackathon"
  | "ICPC"
  | "Workshop"
  | "Ambassador"
  | "Competition"
  | "Internship"
  | "Sports";

type Achievement = {
  name: string;
  type: Kind;
  /** the big word on the panel */
  result: string;
  /** the event under it */
  event: string;
  text: string;
};

const a = (
  name: string,
  type: Kind,
  result: string,
  event: string,
  text: string,
): Achievement => ({ name, type, result, event, text });

const SSAHE: Achievement[] = [
  a(
    "Dev Anand",
    "Hackathon",
    "2nd",
    "Hacktoberfest 2026",
    "Won 2nd place and a cash prize.",
  ),
  a(
    "Utkarsh Tuwani",
    "ICPC",
    "Regionals",
    "ICPC Amritapuri & Kanpur",
    "Qualified for two ICPC Regionals.",
  ),
  a(
    "Abhijeet Kumar",
    "Workshop",
    "1st",
    "UpStart Workshop 1",
    "Won 1st prize at the startup workshop.",
  ),
  a(
    "Sakcham Goyal",
    "Ambassador",
    "Ambassador",
    "Google Student Ambassador",
    "Selected as a Google Student Ambassador.",
  ),
  a(
    "Kishlay Aanand",
    "Hackathon",
    "2nd",
    "Hacktoberfest 2026",
    "2nd place in Theme 1: Open Model Evaluation.",
  ),
  a(
    "Ayushman Tiwari",
    "ICPC",
    "Regionals",
    "ICPC",
    "Selected for the ICPC Regionals.",
  ),
  a(
    "Anushree Kumbar",
    "Workshop",
    "1st",
    "UpStart Labs",
    "1st at Workshop 1, 2nd at Workshop 2, and rank 3,256 in the ICPC Prelims.",
  ),
  a(
    "Ankit Tiwari",
    "Ambassador",
    "Ambassador",
    "MyGov Campus Ambassador",
    "Selected as a MyGov Campus Ambassador.",
  ),
  a(
    "Kartik Singh",
    "Hackathon",
    "2nd",
    "Hacktoberfest 2026",
    "Secured 2nd place at Hacktoberfest.",
  ),
  a(
    "Aashish Tiwari",
    "ICPC",
    "Regionals",
    "ICPC · NIT Hacks",
    "Qualified for the ICPC Regionals and competed at NIT Hacks.",
  ),
  a(
    "Abhinav Gupta",
    "Workshop",
    "2× Winner",
    "UpStart Startup Workshop",
    "Won the startup workshop twice.",
  ),
  a(
    "Madhav Maithrey Koyya",
    "Ambassador",
    "Partner",
    "Internshala Student Partner",
    "Earned direct entry to the programme.",
  ),
  a(
    "Bhupendra Saini",
    "ICPC",
    "Selected",
    "ICPC · Smart India Hackathon",
    "Picked for the ICPC training class and the internal SIH round.",
  ),
  a(
    "Rishabh Raj",
    "Workshop",
    "2nd",
    "UpStart Workshop 2",
    "Secured 2nd place at the startup workshop.",
  ),
  a(
    "Ayush Kumar",
    "Ambassador",
    "Ambassador",
    "HireDude Campus Ambassador",
    "Selected as a HireDude campus ambassador.",
  ),
  a(
    "Lata Devi",
    "ICPC",
    "3 Solved",
    "ICPC Prelims",
    "Solved three problems and took part in Hacktoberfest 2026.",
  ),
  a(
    "Krishna Gupta",
    "Workshop",
    "Best Reel",
    "UpStart Workshop 3",
    "Won Best Reel at the startup workshop.",
  ),
  a(
    "Shubham Ashok Gaike",
    "Ambassador",
    "Partner",
    "Internshala Student Partner",
    "Selected for the Student Partner programme.",
  ),
];

const CASH = "Won a cash prize at the startup workshop.";
const ADYPU: Achievement[] = [
  a(
    "Tatvagna Tandel",
    "Hackathon",
    "Winner",
    "Uselessathon · TechVerse",
    "Won the Uselessathon, 3rd at TechVerse and Verve Vortex, and a founder internship.",
  ),
  a(
    "Jivhesh Manish Shekatkar",
    "Sports",
    "Champion",
    "Men's Chess",
    "Won the men's chess tournament.",
  ),
  a("Rudra Ahlawat", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
  a(
    "Raj Ambolikar",
    "Hackathon",
    "1st",
    "Uselessathon",
    "Won 1st prize at the Uselessathon.",
  ),
  a(
    "Avne Deepak",
    "Competition",
    "1st",
    "Verve Vortex Elocution",
    "1st in elocution at Verve Vortex and 2nd at the ADYPU Ideathon.",
  ),
  a(
    "Saksham Mishra",
    "Hackathon",
    "3rd",
    "SkillCarnival TechVerse",
    "3rd at the hackathon, plus a founder internship through the Startup Track.",
  ),
  a(
    "Radha",
    "Sports",
    "Champion",
    "Women's Chess",
    "Won the women's chess tournament.",
  ),
  a("Vedika Jain", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
  a(
    "Abraan Solkar",
    "Competition",
    "2nd",
    "ADYPU Ideathon",
    "Won 2nd prize at the Ideathon.",
  ),
  a(
    "Devraj Singh",
    "Ambassador",
    "Ambassador",
    "IMUN Campus Ambassador",
    "Selected as an IMUN Campus Ambassador.",
  ),
  a(
    "Amish Chaudhary",
    "Hackathon",
    "1st",
    "Uselessathon",
    "Won 1st prize at the Uselessathon.",
  ),
  a(
    "Saksham Dinkar Hambarde",
    "Sports",
    "2nd",
    "Men's Chess",
    "Placed 2nd in the men's chess tournament.",
  ),
  a("Manas Dhakulkar", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
  a(
    "Nainsy Mishra",
    "Sports",
    "3rd",
    "Women's Chess · IBM Z Day",
    "3rd in women's chess and an IBM Z Day Campus Ambassador.",
  ),
  a(
    "Aayaan Singh",
    "Competition",
    "2nd",
    "Verve Vortex Elocution",
    "Won 2nd prize in the elocution competition.",
  ),
  a(
    "Adhyansh Bhandari",
    "Internship",
    "Internship",
    "UpStart Startup Track",
    "Earned an internship with a founder through the workshop.",
  ),
  a("Huzef Sayyed", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
  a(
    "Rishabh Bisure",
    "Hackathon",
    "1st",
    "Uselessathon",
    "Won 1st prize at the Uselessathon.",
  ),
  a("Gungun Jain", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
  a(
    "Deepesh Sharma",
    "Sports",
    "3rd",
    "Men's Chess",
    "Placed 3rd in the men's chess tournament.",
  ),
  a(
    "Tanu",
    "Competition",
    "2nd",
    "ADYPU Ideathon",
    "Won 2nd prize at the Ideathon.",
  ),
  a("Kshitij Gaikwad", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
  a(
    "Sahil Dehadray",
    "Hackathon",
    "3rd",
    "SkillCarnival TechVerse",
    "Placed 3rd at the TechVerse Hackathon.",
  ),
  a("Samarth G", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
  a(
    "Aditya Chaudhari",
    "Competition",
    "2nd",
    "ADYPU Ideathon",
    "Won 2nd prize at the Ideathon.",
  ),
  a("Arpita Amle", "Workshop", "Cash Prize", "UpStart Startup Track", CASH),
];

/** seconds each card takes to drift one card-width along */
const SECONDS_PER_CARD = 2;

/**
 * Proof images from the sheet's links (Drive files and LinkedIn posts, or the
 * student's LinkedIn profile photo when the proof has none), in
 * /images/achievements. Team wins share one photo. Certificates are shown
 * whole (contain) on a paper ground; photos fill the frame. Students with no
 * usable image keep the red result panel.
 */
const PHOTOS: Record<string, string> = {
  "Dev Anand": "hacktoberfest-team",
  "Kishlay Aanand": "hacktoberfest-team",
  "Utkarsh Tuwani": "utkarsh-tuwani",
  "Sakcham Goyal": "sakcham-goyal",
  "Rishabh Raj": "rishabh-raj",
  "Krishna Gupta": "krishna-gupta",
  "Tatvagna Tandel": "uselessathon",
  "Raj Ambolikar": "uselessathon",
  "Amish Chaudhary": "uselessathon",
  "Rishabh Bisure": "uselessathon",
  "Jivhesh Manish Shekatkar": "chess-jivhesh",
  Radha: "chess-radha",
  "Saksham Dinkar Hambarde": "chess-saksham",
  "Deepesh Sharma": "chess-deepesh",
  "Rudra Ahlawat": "startup-track-1",
  "Vedika Jain": "startup-track-1",
  "Manas Dhakulkar": "startup-track-1",
  "Samarth G": "startup-track-1",
  "Huzef Sayyed": "startup-track-2",
  "Kshitij Gaikwad": "startup-track-2",
  "Gungun Jain": "startup-track-2",
  "Arpita Amle": "startup-track-2",
  "Avne Deepak": "verve-vortex",
  "Aayaan Singh": "verve-vortex",
  "Saksham Mishra": "techverse",
  "Sahil Dehadray": "techverse",
  "Abraan Solkar": "ideathon",
  Tanu: "ideathon",
  "Aditya Chaudhari": "ideathon",
  "Nainsy Mishra": "nainsy-mishra",
  "Adhyansh Bhandari": "adhyansh-bhandari",
  // LinkedIn profile photos, for students whose proof link has no photo
  "Ayush Kumar": "ayush-kumar",
  "Bhupendra Saini": "bhupendra-saini",
  "Shubham Ashok Gaike": "shubham-gaike",
  // from the Instagram post in the sheet
  "Devraj Singh": "devraj-singh",
};

const CERTS: Record<string, string> = {
  "Abhijeet Kumar": "abhijeet-kumar",
  "Ayushman Tiwari": "ayushman-tiwari",
  "Anushree Kumbar": "anushree-kumbar",
  "Ankit Tiwari": "ankit-tiwari",
  "Kartik Singh": "kartik-singh",
  "Aashish Tiwari": "aashish-tiwari",
  "Abhinav Gupta": "abhinav-gupta",
  "Madhav Maithrey Koyya": "madhav-koyya",
  "Lata Devi": "lata-devi",
};

/**
 * Organisers with a logo: the logo stands in for their name on the event
 * line, and whatever follows the name ("Student Ambassador", "Z Day") stays
 * as text. Logos: public/images/achievements/logos (official files from each
 * organiser's site; upStart's is the official file from the team).
 */
const LOGOS: {
  name: string;
  src: string;
  w: number;
  h: number;
  /** drop the text after the name too (it is in the logo) */
  all?: boolean;
  /** height classes, so wide wordmarks and stacked marks read the same size */
  size?: string;
}[] = [
  { name: "ICPC", src: "icpc", w: 197, h: 140, size: "h-9 lg:h-10" },
  { name: "Hacktoberfest", src: "hacktoberfest", w: 751, h: 72, all: true, size: "h-3 lg:h-[14px]" },
  { name: "Google", src: "google", w: 291, h: 96 },
  { name: "MyGov", src: "mygov", w: 210, h: 160, size: "h-9 lg:h-10" },
  { name: "Internshala", src: "internshala", w: 369, h: 96 },
  { name: "Smart India Hackathon", src: "sih", w: 199, h: 92, all: true, size: "h-8 lg:h-9" },
  { name: "IBM", src: "ibm", w: 257, h: 96 },
  { name: "UpStart", src: "upstart", w: 508, h: 180, size: "h-8 lg:h-9" },
  { name: "IMUN", src: "imun", w: 158, h: 140, size: "h-9 lg:h-10" },
  { name: "ADYPU", src: "adypu", w: 332, h: 96, size: "h-7 lg:h-8" },
];

const label =
  "text-[11px] font-bold uppercase leading-snug tracking-[0.14em] text-accent";

/** one "·" separated part of the event line: logo, upStart wordmark, or text */
function EventPart({ part }: { part: string }) {
  const logo = LOGOS.find((l) => part.startsWith(l.name));
  if (logo) {
    const rest = part.slice(logo.name.length).trim();
    return (
      <span className="inline-flex items-end gap-2">
        <Image
          src={`/images/achievements/logos/${logo.src}.webp`}
          alt={logo.name}
          width={logo.w}
          height={logo.h}
          className={`w-auto ${logo.size ?? "h-[18px] lg:h-5"}`}
        />
        {rest && !logo.all && (
          <span className={`${label} leading-none`}>{rest}</span>
        )}
      </span>
    );
  }
  return <span className={label}>{part}</span>;
}

function EventLine({ event }: { event: string }) {
  const parts = event.split(" · ");
  return (
    <p className="flex min-h-10 flex-wrap items-end gap-x-2 gap-y-1.5">
      {parts.map((part, i) => (
        <span key={part} className="inline-flex items-end gap-2">
          {i > 0 && (
            <span className={`${label} leading-none text-black/30`}>·</span>
          )}
          <EventPart part={part} />
        </span>
      ))}
    </p>
  );
}

function Card({ a }: { a: Achievement }) {
  const photo = PHOTOS[a.name];
  const cert = CERTS[a.name];
  const src = photo ?? cert;

  return (
    <article className="relative flex h-full flex-col bg-white p-[5.5%] pb-0 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.8)]">
      {/* the result on a red tag, pushed onto the top edge of the frame
          with a pushpin and hung a little crooked, alternating per card */}
      <span
        className={`absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 ${a.name.length % 2 ? "rotate-[-4deg]" : "rotate-[3deg]"}`}
      >
        <span className="block whitespace-nowrap bg-accent px-3.5 pb-1.5 pt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_8px_14px_-6px_rgba(0,0,0,0.55)]">
          {a.result}
        </span>
        {/* the pin: a glossy head with a soft shadow cast down-right */}
        <span
          aria-hidden
          className="absolute left-1/2 top-0 size-3.5 -translate-x-1/2 -translate-y-1/3 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffffff_0%,#e4e4e4_35%,#8d8d8d_100%)] shadow-[2px_3px_4px_rgba(0,0,0,0.45)]"
        />
      </span>
      {src ? (
        <div
          className={`relative aspect-[6/5] overflow-hidden ${cert ? "bg-[#efefec]" : "bg-black"}`}
        >
          <Image
            src={`/images/achievements/${src}.webp`}
            alt={
              cert
                ? `${a.name}'s certificate: ${a.event}`
                : `${a.name} at ${a.event}`
            }
            fill
            sizes="(min-width: 1024px) 24vw, (min-width: 768px) 50vw, 67vw"
            className={
              cert
                ? "object-contain p-[6%] drop-shadow-[0_4px_10px_rgba(0,0,0,0.18)]"
                : `object-cover ${a.name === "Sakcham Goyal" ? "object-left" : "object-center"}`
            }
          />
        </div>
      ) : (
        <div className="relative flex aspect-[6/5] flex-col overflow-hidden bg-[#c4000a] p-4 lg:p-5 text-white">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_80%_0%,rgba(255,120,90,0.45),transparent_60%),radial-gradient(90%_70%_at_0%_100%,rgba(0,0,0,0.45),transparent_70%)]"
          />
          {/* no photo: the kind of win, large (the result is on the pin);
              .font-accent sizes itself in em, so the size sits on the <p> */}
          <p className="relative m-auto text-[clamp(2.2rem,2.6vw,2.9rem)] leading-none">
            <span className="font-accent">{a.type}</span>
          </p>
        </div>
      )}
      <div className="flex flex-1 flex-col py-4">
        <EventLine event={a.event} />
        <h3 className="mt-2 text-[16px] lg:text-[17px] font-bold leading-tight text-[#0b0b0b]">
          {a.name}
        </h3>
        <p className="mt-1.5 text-[13px] lg:text-[13.5px] leading-[1.45] text-black/65">
          {a.text}
        </p>
      </div>
    </article>
  );
}

function Strip({ items, label }: { items: Achievement[]; label: string }) {
  return (
    <div role="region" aria-label={label} className="group">
      {/* Two copies, each card carrying its own trailing gap, so one copy is
          exactly half the track and the scroll-left keyframes (-50%) loop
          with no seam. Pauses on hover; still for reduced motion. */}
      <ul
        className="flex w-max animate-[scroll-left_linear_infinite] group-hover:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ animationDuration: `${items.length * SECONDS_PER_CARD}s` }}
      >
        {[...items, ...items].map((it, k) => (
          <li
            key={k}
            aria-hidden={k >= items.length || undefined}
            className="mr-[var(--g)] w-[var(--w)] shrink-0"
          >
            <Card a={it} />
          </li>
        ))}
      </ul>
    </div>
  );
}

const CAMPUSES = [
  {
    key: "ssahe",
    chip: "Tumkuru · SSAHE",

    items: SSAHE,
    label: "Achievements at the Tumkuru campus (SSAHE)",
  },
  {
    key: "adypu",
    chip: "Pune · ADYPU",

    items: ADYPU,
    label: "Achievements at the Pune campus (ADYPU)",
  },
] as const;

export function Achievements() {
  const [active, setActive] = useState(0);
  const c = CAMPUSES[active];

  return (
    <section className="relative overflow-clip bg-canvas py-8 lg:py-24">
      <div className="container-page">
        {/* data-no-split: keep the heading as set (no per-word reveal) */}
        <div data-no-split className="mx-auto max-w-[820px] text-center">
          <h2 className="font-display text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.25] tracking-[-0.02em] text-white">
            Student{" "}
            <span className="ml-[0.18em] font-accent text-accent">
              Achievements
            </span>
          </h2>
          <p data-intro className="mx-auto mt-3 max-w-[600px] text-[15px] leading-[1.6] text-white/60 sm:text-[16px]">
            Hackathon podiums, ICPC Regionals, chess titles and campus
            ambassador roles: what our B.Tech students have won at both campuses
            in their first year.
          </p>
        </div>

        {/* campus chips: switch which campus the strip shows */}
        <div
          role="tablist"
          aria-label="Campus"
          className="mt-7 flex flex-wrap items-center justify-center gap-3"
        >
          {CAMPUSES.map((x, k) => (
            <button
              key={x.key}
              type="button"
              role="tab"
              aria-selected={k === active}
              aria-controls="achievements-strip"
              onClick={() => setActive(k)}
              className={`rounded-[4px] border px-3 py-1.5 text-[12px] font-semibold transition-colors ${
                k === active
                  ? "border-accent bg-accent text-white"
                  : "border-white/25 text-white/70 hover:border-white/60 hover:text-white"
              }`}
            >
              {x.chip}
            </button>
          ))}
        </div>
      </div>

      <div
        id="achievements-strip"
        role="tabpanel"
        className="mt-14 [--g:16px] [--w:calc((100vw-0.5*16px)/1.5)] md:[--g:20px] md:[--w:calc((100vw-1*20px)/2)] lg:mt-20 lg:[--w:calc((100vw-3.2*20px)/4.2)]"
      >
        {/* keyed so a switch starts the new campus from its first card */}
        <Strip key={c.key} items={c.items} label={c.label} />
      </div>
    </section>
  );
}
