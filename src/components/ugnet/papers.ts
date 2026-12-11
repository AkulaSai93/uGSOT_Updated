import {
  BookOpenText,
  Calculator,
  Code2,
  Cpu,
  Workflow,
  type LucideIcon,
} from "lucide-react";

/**
 * uGNET's two papers, from the exam pattern sheet: per section the easy,
 * medium and difficult questions (each level with its own marks per
 * question), the topics at each level (and a few of them in a line), and
 * per paper its duration. All questions are MCQs. Questions and marks are
 * totalled from those (see `paperFigures`).
 *
 *  - Aptitude (Mathematical Ability, Logical Reasoning & Verbal Aptitude):
 *    120 minutes, 1 / 2 / 4 marks, 80 questions, 150 marks.
 *  - Coding Overview (MCQ): 90 minutes, 2 / 4 / 6 marks, 50 questions,
 *    150 marks.
 *
 * Shared by "Two tests. One B.Tech." (UgnetTracks) and the exam pattern
 * (UgnetPattern), so the two never disagree.
 */
export type Section = {
  name: string;
  easy: number;
  medium: number;
  hard: number;
  /** a few of its topics, for a one-line taste */
  topics: string;
  /** the sheet's topics at each level */
  levels: { easy: string[]; medium: string[]; hard: string[] };
  Icon: LucideIcon;
};

export type Paper = {
  id: string;
  /** the test's name */
  name: string;
  /** the paper's short label (the pattern's chips) */
  label: string;
  /** who it suits, in a line */
  forWhom: string;
  minutes: number;
  /** marks per question at each level */
  marking: { easy: number; medium: number; hard: number };
  sections: Section[];
};

export const PAPERS: Paper[] = [
  {
    id: "aptitude",
    name: "uGNET",
    label: "Aptitude",
    forWhom:
      "For students who think in numbers, patterns and words. No coding needed.",
    minutes: 120,
    marking: { easy: 1, medium: 2, hard: 4 },
    sections: [
      {
        name: "Mathematical Ability",
        easy: 16,
        medium: 12,
        hard: 5,
        topics: "Arithmetic, algebra, probability, data analysis, calculus",
        levels: {
          easy: [
            "Number System",
            "LCM & HCF",
            "Ratio & Proportion",
            "Percentages",
            "Averages",
            "Profit & Loss",
            "Simple Interest",
            "Speed, Time & Distance",
            "Work & Time",
            "Algebra",
            "Exponents & Logarithms",
            "Sets & Venn Diagrams",
            "Arithmetic & Geometric Sequences",
            "Data Analysis",
            "Coordinate Geometry",
          ],
          medium: [
            "Number Theory",
            "Ratio & Proportion",
            "Percentages & Averages",
            "Profit & Loss",
            "Compound Interest",
            "Speed, Time & Distance",
            "Work & Time",
            "Quadratic Equations & Inequalities",
            "Permutations, Combinations & Probability",
            "Trigonometry & Data Analysis",
          ],
          hard: [
            "Advanced Number System & Logarithms",
            "Advanced Algebra & Functions",
            "Advanced Permutations, Combinations & Probability",
            "Calculus & Mathematical Analysis",
            "Advanced Data Analysis & Coordinate Geometry",
          ],
        },
        Icon: Calculator,
      },
      {
        name: "Logical Reasoning",
        easy: 16,
        medium: 12,
        hard: 5,
        topics:
          "Series, coding-decoding, seating arrangements, puzzles, critical reasoning",
        levels: {
          easy: [
            "Series (Alphabet, Number, Alphanumeric)",
            "Analogy (Word, Number & Alphabet)",
            "Classification / Odd One Out",
            "Coding and Decoding",
            "Blood Relations",
            "Direction Sense",
            "Ranking and Order",
            "Dictionary Order",
            "Simple Seating Arrangement",
            "Simple Logical Sequence",
            "Calendar and Clock",
          ],
          medium: [
            "Advanced Series",
            "Advanced Coding and Decoding",
            "Complex Blood Relations",
            "Direction Sense with Multiple Movements",
            "Circular Seating Arrangement",
            "Linear Seating Arrangement",
            "Syllogism",
            "Statement and Conclusion",
            "Data Sufficiency",
            "Inequality",
            "Venn Diagrams",
            "Puzzle Test (Floor, Box or Scheduling)",
          ],
          hard: [
            "Complex Seating Arrangement (Multiple Variables)",
            "Advanced Logical Puzzles (Floor, Scheduling & Distribution)",
            "Critical Reasoning (Assumption, Argument & Strengthening/Weakening)",
            "Complex Syllogism and Logical Deductions",
            "Analytical Reasoning (Multi-condition Problems)",
          ],
        },
        Icon: Workflow,
      },
      {
        name: "Verbal Aptitude",
        easy: 6,
        medium: 4,
        hard: 4,
        topics:
          "Vocabulary, error spotting, reading comprehension, para jumbles",
        levels: {
          easy: [
            "Synonyms",
            "Antonyms",
            "Error Spotting",
            "Sentence Correction",
            "One-Word Substitution",
            "Idioms and Phrases",
            "Sentence Completion",
          ],
          medium: [
            "Reading Comprehension",
            "Error Spotting",
            "Para Jumbles",
            "Cloze Test",
            "Sentence Completion",
          ],
          hard: [
            "Reading Comprehension",
            "Para Jumbles",
            "Cloze Test / Sentence Correction",
          ],
        },
        Icon: BookOpenText,
      },
    ],
  },
  {
    id: "coding",
    name: "Coding uGNET",
    label: "Coding Overview",
    forWhom:
      "For students at home with computers who can read simple code and follow it step by step.",
    minutes: 90,
    marking: { easy: 2, medium: 4, hard: 6 },
    sections: [
      {
        name: "Pseudo-coding",
        easy: 15,
        medium: 7,
        hard: 3,
        topics:
          "Variables, conditions, loops, functions, debugging, tracing algorithms",
        levels: {
          easy: [
            "Variables & Basic Input/Output",
            "Arithmetic & Expressions",
            "Conditional Statements (If-Else)",
            "Loops: Trace the Output",
            "Loops: Identify Purpose / Debug",
            "Functions",
            "Code Correction / Debugging",
            "Algorithm Tracing (multi-step / edge cases)",
          ],
          medium: [
            "Variables & Basic Input/Output",
            "Arithmetic & Expressions",
            "Conditional Statements (If-Else)",
            "Loops: Trace the Output",
            "Loops: Identify Purpose / Debug",
            "Functions",
            "Algorithm Tracing (multi-step / edge cases)",
          ],
          hard: [
            "Loops: Trace the Output",
            "Functions",
            "Code Correction / Debugging",
          ],
        },
        Icon: Code2,
      },
      {
        name: "Computer Fundamentals",
        easy: 15,
        medium: 8,
        hard: 2,
        topics:
          "Hardware, software, Windows, the internet, office tools, cybersecurity",
        levels: {
          easy: [
            "Introduction to Computers",
            "Computer Hardware Fundamentals",
            "Software Fundamentals",
            "Operating System: Windows Fundamentals",
            "Keyboard and Mouse Skills",
            "Internet and Networking Fundamentals",
            "Microsoft Office / Productivity Tools",
            "Email and Digital Communication",
            "Cybersecurity and Digital Safety",
            "Introduction to Programming and Technology",
          ],
          medium: [
            "Computer Hardware Fundamentals",
            "Software Fundamentals",
            "Operating System: Windows Fundamentals",
            "Internet and Networking Fundamentals",
            "Microsoft Office / Productivity Tools",
            "Email and Digital Communication",
            "Cybersecurity and Digital Safety",
            "Introduction to Programming and Technology",
          ],
          hard: [
            "Cybersecurity and Digital Safety",
            "Introduction to Programming and Technology",
          ],
        },
        Icon: Cpu,
      },
    ],
  },
];

export type Figures = {
  easy: number;
  medium: number;
  hard: number;
  questions: number;
  marks: number;
};

/** a section's (or a whole paper's) questions and marks from its split */
export function figures(
  r: Pick<Figures, "easy" | "medium" | "hard">,
  m: Paper["marking"],
): Figures {
  return {
    easy: r.easy,
    medium: r.medium,
    hard: r.hard,
    questions: r.easy + r.medium + r.hard,
    marks: r.easy * m.easy + r.medium * m.medium + r.hard * m.hard,
  };
}

/** each section's figures, and the paper's totals */
export function paperFigures(p: Paper) {
  const sections = p.sections.map((s) => ({ ...s, ...figures(s, p.marking) }));
  const total = figures(
    {
      easy: sections.reduce((n, s) => n + s.easy, 0),
      medium: sections.reduce((n, s) => n + s.medium, 0),
      hard: sections.reduce((n, s) => n + s.hard, 0),
    },
    p.marking,
  );
  return { sections, total };
}
