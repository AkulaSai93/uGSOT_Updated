import { TOPICS } from "@/components/faqs/data";
import { EMAIL, PHONE, WHATSAPP } from "@/components/site/contact";

/**
 * The assistant's brain, for now: it answers from the site's own FAQs
 * (components/faqs/data.ts) by keyword overlap, plus a few fixed intents
 * (hello, contact, apply, brochure). No network call, so it works offline
 * and never makes up an answer. To put a real model behind it later, swap
 * `reply()` for a call to a route handler; the widget only needs a Reply.
 */

export type Link = { label: string; href: string; external?: boolean };
export type Reply = {
  text: string;
  links?: Link[];
  /** follow-up questions shown as chips under the answer */
  next?: string[];
};

/** the chips on the welcome screen and after an answer with no follow-ups */
export const STARTERS = [
  "What are the specialisations?",
  "How do I apply?",
  "Are scholarships available?",
  "What is uGNET?",
];

const COUNSELLOR: Link[] = [
  { label: `Call ${PHONE.label}`, href: PHONE.href },
  { label: "WhatsApp us", href: WHATSAPP.href, external: true },
];

/** words that say nothing about the topic */
const STOP = new Set(
  "a an and are as at be by can do does for from how i if in is it me my of on or our the there this to we what when where which who why will with you your about any much many tell know want need get".split(
    " ",
  ),
);

/** a few words visitors use that the FAQs spell differently */
const SYNONYMS: Record<string, string> = {
  cost: "fee",
  costs: "fee",
  price: "fee",
  fees: "fee",
  tuition: "fee",
  money: "fee",
  hostel: "hostel",
  accommodation: "hostel",
  stay: "hostel",
  job: "placement",
  jobs: "placement",
  placements: "placement",
  salary: "placement",
  package: "placement",
  recruiters: "placement",
  scholarship: "scholarship",
  scholarships: "scholarship",
  discount: "scholarship",
  specialization: "specialisation",
  specializations: "specialisation",
  specialisations: "specialisation",
  pathways: "specialisation",
  branches: "specialisation",
  exam: "ugnet",
  test: "ugnet",
  entrance: "ugnet",
  eligible: "eligibility",
  criteria: "eligibility",
  qualify: "eligibility",
  interviews: "interview",
  degree: "degree",
  university: "university",
  universities: "university",
  campus: "university",
  campuses: "university",
};

function words(s: string): string[] {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1 && !STOP.has(w))
    .map((w) => SYNONYMS[w] ?? w.replace(/(ies|s)$/, (m) => (m === "ies" ? "y" : "")));
}

type Entry = { q: string; a: string; topic: string; qw: Set<string>; aw: Set<string> };

const INDEX: Entry[] = TOPICS.flatMap((t) =>
  t.faqs.map((f) => ({
    q: f.q,
    a: f.a,
    topic: t.title,
    qw: new Set([...words(f.q), ...words(t.title)]),
    aw: new Set(words(f.a)),
  })),
);

/** the first few sentences of a long FAQ answer, so a reply stays readable */
function trim(a: string, max = 3): string {
  const parts = a.match(/[^.!?]+[.!?]+(\s|$)/g);
  if (!parts || parts.length <= max) return a;
  return parts.slice(0, max).join("").trim();
}

function has(text: string, re: RegExp) {
  return re.test(text.toLowerCase());
}

export function reply(input: string): Reply {
  const text = input.trim();

  if (has(text, /^(hi|hey|hello|hii+|namaste|good (morning|afternoon|evening))\b/) && text.length < 30) {
    return {
      text: "Hi! I can help with the B.Tech program, admissions, uGNET, fees and scholarships, or campus life. What would you like to know?",
      next: STARTERS,
    };
  }
  if (has(text, /\b(thanks|thank you|thx|great|cool|ok|okay)\b/) && text.length < 24) {
    return { text: "Happy to help. Anything else you'd like to know?", next: STARTERS };
  }
  if (has(text, /\b(brochure|prospectus|pdf)\b/)) {
    return {
      text: "Here's the program brochure: curriculum, specialisations, campuses and outcomes in one place.",
      links: [{ label: "Download brochure", href: "/brochure/uGSOT-Brochure.pdf", external: true }],
      next: ["How do I apply?", "What are the specialisations?"],
    };
  }
  if (has(text, /\b(counsel+or|talk to|call|phone|contact|whatsapp|email|human|agent|person)\b/)) {
    return {
      text: `Our admissions team will take it from here. Call the toll-free helpline ${PHONE.label}, WhatsApp ${WHATSAPP.label}, or write to ${EMAIL.label}.`,
      links: [...COUNSELLOR, { label: "Email us", href: EMAIL.href }],
    };
  }
  if (has(text, /\b(apply|application|register|enrol|enroll)\b/) && !has(text, /\bfee\b/)) {
    return {
      text: "Applying takes three steps: submit the application, take uGNET (the entrance assessment), then a personal interview if you're shortlisted. Applying early gets you first pick of test and interview slots.",
      links: [
        { label: "Start application", href: "/apply" },
        { label: "Admission process", href: "/admission" },
      ],
      next: ["What is uGNET?", "What are the eligibility criteria?", "Are scholarships available?"],
    };
  }

  const qw = words(text);
  if (qw.length === 0) {
    return { text: "Could you tell me a little more? For example, ask about fees, uGNET or placements.", next: STARTERS };
  }

  const scored = INDEX.map((e) => {
    let s = 0;
    for (const w of qw) {
      if (e.qw.has(w)) s += 3;
      else if (e.aw.has(w)) s += 1;
    }
    return { e, s: s / Math.sqrt(e.qw.size + 4) };
  }).sort((a, b) => b.s - a.s);

  const best = scored[0];
  if (!best || best.s < 0.75) {
    return {
      text: "I don't have a confident answer to that yet. A counsellor can help you directly, or try asking about the program, admissions, fees or placements.",
      links: COUNSELLOR,
      next: STARTERS,
    };
  }

  const related = scored
    .slice(1)
    .filter((r) => r.s > 0.5 && r.e.q !== best.e.q)
    .slice(0, 2)
    .map((r) => r.e.q);

  return {
    text: trim(best.e.a),
    links: [{ label: `More in FAQs · ${best.e.topic}`, href: "/faqs" }],
    next: related.length ? related : undefined,
  };
}
