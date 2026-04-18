// Career recommendation engine — rule-based, transparent, motivating

export type Stream = "Science-PCM" | "Science-PCB" | "Science-PCMB" | "Commerce" | "Arts" | "Vocational";
export type Interest =
  | "Technology" | "Medicine" | "Business" | "Design" | "Law"
  | "Teaching" | "Government" | "Media" | "Defense" | "Sports"
  | "Research" | "Finance" | "Psychology" | "Agriculture";
export type Skill =
  | "Math" | "Coding" | "Communication" | "Writing" | "Drawing"
  | "Leadership" | "Analytical" | "Memory" | "Creativity" | "PublicSpeaking";

export interface Profile {
  name: string;
  stream: Stream;
  marks: number; // 0-100
  confusion: number; // 1-10
  interests: Interest[];
  skills: Skill[];
  dream: string;
}

export interface Course {
  name: string;
  duration: string;
  scope: string;
}

export interface CareerMatch {
  title: string;
  match: number; // 0-100
  description: string;
  growth: string;
  avgSalary: string;
  courses: Course[];
  roadmap: string[];
  govtJobs?: string[];
  tags: Interest[];
}

const ALL_CAREERS: Omit<CareerMatch, "match">[] = [
  {
    title: "Software Engineer",
    description: "Design and build software products, from apps to AI systems, for companies worldwide.",
    growth: "🔥 Very High — India's IT sector adds 300K+ jobs/year.",
    avgSalary: "₹5–25 LPA (entry to mid-level)",
    tags: ["Technology", "Research"],
    courses: [
      { name: "B.Tech / B.E. (CSE / IT)", duration: "4 years", scope: "Top recruiters: Google, Infosys, TCS, startups" },
      { name: "BCA + MCA", duration: "3 + 2 years", scope: "Affordable path, strong placement potential" },
      { name: "B.Sc Computer Science", duration: "3 years", scope: "Foundation for higher studies & dev roles" },
    ],
    roadmap: [
      "Crack JEE Main / state CET / private college entrance",
      "Build coding skills: DSA, one strong language (Python/Java)",
      "Do 2–3 real projects + open-source contributions",
      "Internships in 3rd year — convert to PPO",
      "Specialize: Web, AI/ML, Cloud, or Cybersecurity",
    ],
    govtJobs: ["ISRO Scientist", "DRDO", "BARC", "PSU IT roles"],
  },
  {
    title: "Doctor (MBBS)",
    description: "Diagnose, treat, and care for patients. The most respected service-driven career.",
    growth: "🩺 Stable & always in demand. Specialization multiplies value.",
    avgSalary: "₹6–20 LPA (post-MBBS), ₹20L+ after MD",
    tags: ["Medicine", "Research"],
    courses: [
      { name: "MBBS", duration: "5.5 years", scope: "Gateway to all medical specializations" },
      { name: "BDS (Dentistry)", duration: "5 years", scope: "Private practice + clinical careers" },
      { name: "BAMS / BHMS", duration: "5.5 years", scope: "Alternative medicine, growing globally" },
    ],
    roadmap: [
      "Crack NEET-UG with 600+ score for govt colleges",
      "Complete MBBS + 1 year internship",
      "Prepare for NEET-PG for specialization (MD/MS)",
      "Choose: Practice, hospital job, or research",
    ],
    govtJobs: ["AIIMS", "ESIC Doctor", "Defense Medical Service", "State Health Services"],
  },
  {
    title: "Chartered Accountant (CA)",
    description: "Audit, taxation, and financial advisory — the backbone of Indian business.",
    growth: "📈 Recession-proof. Top CAs earn ₹50L+ globally.",
    avgSalary: "₹8–25 LPA (fresher to 5 yrs)",
    tags: ["Business", "Finance"],
    courses: [
      { name: "CA (CA Foundation → Inter → Final)", duration: "4–5 years", scope: "ICAI certification, global recognition" },
      { name: "B.Com + CA parallel", duration: "3 years degree", scope: "Backup degree + professional course" },
      { name: "CMA / CS", duration: "3–4 years", scope: "Cost accounting / corporate law alternates" },
    ],
    roadmap: [
      "Register for CA Foundation right after 12th",
      "Clear Foundation → Intermediate → Articleship (3 yrs)",
      "Clear CA Final exams",
      "Choose: Big 4 firm, industry CFO track, or own practice",
    ],
    govtJobs: ["RBI Grade B", "SEBI", "CAG audits", "PSU finance roles"],
  },
  {
    title: "UPSC / Civil Services Officer",
    description: "Serve the nation as IAS, IPS, IFS — drive policy and governance at the highest level.",
    growth: "🏛️ Unmatched prestige, authority, lifelong stability.",
    avgSalary: "₹56K–2.5L/month + perks, housing, security",
    tags: ["Government", "Law"],
    courses: [
      { name: "Any Bachelor's degree", duration: "3 years", scope: "BA Pol Science / Public Admin recommended" },
      { name: "UPSC CSE Coaching", duration: "1–2 years", scope: "Prelims + Mains + Interview" },
    ],
    roadmap: [
      "Complete graduation in any stream",
      "Start UPSC prep — NCERTs, newspaper, optional subject",
      "Attempt Prelims (June) → Mains (Sept) → Interview",
      "Train at LBSNAA, posted as IAS/IPS/IFS officer",
    ],
    govtJobs: ["IAS", "IPS", "IFS", "IRS", "State PCS"],
  },
  {
    title: "Designer (UX / Graphic / Product)",
    description: "Shape how people experience digital products — high creativity, high reward.",
    growth: "🎨 Booming with every app and brand needing designers.",
    avgSalary: "₹4–18 LPA, freelance ₹50K+ per project",
    tags: ["Design", "Technology", "Media"],
    courses: [
      { name: "B.Des (NID, NIFT, Pearl)", duration: "4 years", scope: "Industry-respected design degree" },
      { name: "BFA (Fine Arts)", duration: "4 years", scope: "Foundation in visual arts" },
      { name: "Diploma + Online certifications", duration: "1–2 years", scope: "Faster, portfolio-driven entry" },
    ],
    roadmap: [
      "Build a portfolio (Behance / Dribbble)",
      "Crack NID DAT / NIFT / UCEED",
      "Master tools: Figma, Adobe Suite, prototyping",
      "Intern at startups → join product teams",
    ],
  },
  {
    title: "Lawyer / Advocate",
    description: "Practice law in courts, corporations, or human rights — argue, advise, and shape society.",
    growth: "⚖️ Strong demand in corporate law, IP, cyber law.",
    avgSalary: "₹5–20 LPA (corporate), ₹3–8L initially in practice",
    tags: ["Law", "Government"],
    courses: [
      { name: "BA LLB / BBA LLB (Integrated)", duration: "5 years", scope: "NLUs via CLAT — top recruiters" },
      { name: "LLB (after graduation)", duration: "3 years", scope: "Traditional path post any degree" },
    ],
    roadmap: [
      "Crack CLAT for National Law Universities",
      "Internships at law firms / under senior advocates",
      "Clear AIBE (Bar Exam)",
      "Choose: litigation, corporate, judiciary (PCS-J)",
    ],
    govtJobs: ["Judicial Services (PCS-J)", "Public Prosecutor", "Legal Advisor PSUs"],
  },
  {
    title: "Banking & SSC Officer",
    description: "Stable government job with pension, perks, and respect — open to all streams.",
    growth: "🏦 Lakhs of vacancies yearly. Promotion-driven growth.",
    avgSalary: "₹35K–80K/month + DA + housing",
    tags: ["Government", "Finance", "Business"],
    courses: [
      { name: "Any Bachelor's degree", duration: "3 years", scope: "B.Com / BA / B.Sc all eligible" },
      { name: "Coaching for SSC / IBPS / SBI", duration: "6–12 months", scope: "Reasoning, English, Quant, GK" },
    ],
    roadmap: [
      "Graduate in any stream",
      "Prepare for IBPS PO/Clerk, SBI PO, SSC CGL, RRB",
      "Clear Prelims → Mains → Interview",
      "Promotion to Officer Scale II / III over 5–10 yrs",
    ],
    govtJobs: ["IBPS PO", "SBI PO", "SSC CGL", "RBI Assistant", "RRB NTPC"],
  },
  {
    title: "Digital Marketer / Content Creator",
    description: "Grow brands online — SEO, social, ads, and content. Highly entrepreneurial.",
    growth: "🚀 India's creator economy crossed ₹3,500 Cr in 2024.",
    avgSalary: "₹4–15 LPA, top creators earn crores",
    tags: ["Media", "Business", "Design"],
    courses: [
      { name: "BBA in Digital Marketing", duration: "3 years", scope: "Structured business + marketing" },
      { name: "BA in Mass Communication", duration: "3 years", scope: "Strong storytelling foundation" },
      { name: "Google / HubSpot / Meta certifications", duration: "3–6 months", scope: "Industry-recognized fast-track" },
    ],
    roadmap: [
      "Pick a niche you love (tech, finance, lifestyle...)",
      "Start a channel/blog — publish weekly",
      "Learn SEO, paid ads, analytics",
      "Freelance → agency → build your own brand",
    ],
  },
  {
    title: "Defense Officer (NDA / CDS)",
    description: "Serve the nation in Army, Navy, or Air Force — leadership, honour, adventure.",
    growth: "🎖️ Lifetime career with rank progression and pension.",
    avgSalary: "₹56K–2L/month + perks, free housing, healthcare",
    tags: ["Defense", "Government", "Sports"],
    courses: [
      { name: "NDA → IMA / INA / AFA", duration: "3 + 1 years", scope: "Direct entry after 12th" },
      { name: "B.Tech + CDS", duration: "4 + 1 years", scope: "Technical entry to forces" },
    ],
    roadmap: [
      "Crack NDA written exam (UPSC, twice a year)",
      "Clear SSB Interview (5-day assessment)",
      "Train at NDA Khadakwasla → service academy",
      "Commissioned as Lieutenant / equivalent",
    ],
    govtJobs: ["Indian Army", "Indian Navy", "Indian Air Force", "Coast Guard"],
  },
  {
    title: "Teacher / Professor",
    description: "Shape young minds — from school teaching to university research and policy.",
    growth: "📚 Stable, respected, increasing demand in EdTech too.",
    avgSalary: "₹3–12 LPA (school), ₹8–20L (professor)",
    tags: ["Teaching", "Research"],
    courses: [
      { name: "B.A./B.Sc + B.Ed", duration: "3 + 2 years", scope: "School teaching across India" },
      { name: "M.A./M.Sc + NET/PhD", duration: "5–8 years total", scope: "College/University professor" },
    ],
    roadmap: [
      "Pick your subject of love",
      "Graduate + B.Ed → CTET / TET exams",
      "For higher: Masters → UGC NET → PhD",
      "School → KVS/NVS → Asst. Professor",
    ],
    govtJobs: ["KVS Teacher", "NVS", "DSSSB", "Asst. Professor (NET)"],
  },
  {
    title: "Psychologist / Counsellor",
    description: "Help people heal, grow, and thrive — booming field in India post-pandemic.",
    growth: "🧠 Mental health awareness fueling 25%+ yearly growth.",
    avgSalary: "₹4–15 LPA, private practice unlimited",
    tags: ["Psychology", "Medicine", "Teaching"],
    courses: [
      { name: "BA / B.Sc Psychology", duration: "3 years", scope: "Foundation for clinical / counselling" },
      { name: "MA Psychology + M.Phil Clinical", duration: "2 + 2 years", scope: "Licensed clinical psychologist" },
    ],
    roadmap: [
      "Graduate in Psychology",
      "Specialize: Clinical, Counselling, Organizational, Sports",
      "Internships at hospitals / NGOs",
      "Build practice or join hospitals/schools/corporates",
    ],
  },
  {
    title: "Hotel Management & Hospitality",
    description: "Lead hotels, resorts, cruise lines, and global hospitality brands.",
    growth: "🌍 Tourism boom — luxury & cruise lines hiring big.",
    avgSalary: "₹3–12 LPA, international roles much higher",
    tags: ["Business", "Media"],
    courses: [
      { name: "BHM (Bachelor of Hotel Management)", duration: "4 years", scope: "IHM via NCHMCT JEE" },
      { name: "Diploma in Hospitality", duration: "1–2 years", scope: "Faster industry entry" },
    ],
    roadmap: [
      "Crack NCHMCT JEE for IHM",
      "Specialize: F&B, Front Office, Culinary, Events",
      "Internships at 5-star chains",
      "Move to international properties / cruise lines",
    ],
  },
];

const STREAM_FIT: Record<Stream, string[]> = {
  "Science-PCM": ["Software Engineer", "Defense Officer (NDA / CDS)", "Designer (UX / Graphic / Product)", "Teacher / Professor"],
  "Science-PCB": ["Doctor (MBBS)", "Psychologist / Counsellor", "Teacher / Professor"],
  "Science-PCMB": ["Doctor (MBBS)", "Software Engineer", "Psychologist / Counsellor"],
  "Commerce": ["Chartered Accountant (CA)", "Banking & SSC Officer", "Digital Marketer / Content Creator", "Hotel Management & Hospitality"],
  "Arts": ["UPSC / Civil Services Officer", "Lawyer / Advocate", "Designer (UX / Graphic / Product)", "Psychologist / Counsellor", "Teacher / Professor"],
  "Vocational": ["Digital Marketer / Content Creator", "Hotel Management & Hospitality", "Designer (UX / Graphic / Product)"],
};

const SKILL_BOOST: Record<Skill, string[]> = {
  Math: ["Software Engineer", "Chartered Accountant (CA)", "Banking & SSC Officer"],
  Coding: ["Software Engineer", "Designer (UX / Graphic / Product)"],
  Communication: ["Lawyer / Advocate", "Teacher / Professor", "Digital Marketer / Content Creator", "UPSC / Civil Services Officer"],
  Writing: ["UPSC / Civil Services Officer", "Lawyer / Advocate", "Digital Marketer / Content Creator"],
  Drawing: ["Designer (UX / Graphic / Product)"],
  Leadership: ["Defense Officer (NDA / CDS)", "UPSC / Civil Services Officer", "Hotel Management & Hospitality"],
  Analytical: ["Chartered Accountant (CA)", "Software Engineer", "Doctor (MBBS)"],
  Memory: ["Doctor (MBBS)", "Lawyer / Advocate", "UPSC / Civil Services Officer"],
  Creativity: ["Designer (UX / Graphic / Product)", "Digital Marketer / Content Creator"],
  PublicSpeaking: ["Lawyer / Advocate", "Teacher / Professor", "UPSC / Civil Services Officer", "Digital Marketer / Content Creator"],
};

export function recommendCareers(profile: Profile): CareerMatch[] {
  const scores = new Map<string, number>();

  for (const c of ALL_CAREERS) {
    let score = 35; // baseline

    // Stream fit
    if (STREAM_FIT[profile.stream]?.includes(c.title)) score += 25;

    // Interest overlap
    const interestHits = c.tags.filter((t) => profile.interests.includes(t)).length;
    score += interestHits * 12;

    // Skill boost
    for (const s of profile.skills) {
      if (SKILL_BOOST[s]?.includes(c.title)) score += 6;
    }

    // Marks alignment — high-mark careers
    const highMarkCareers = ["Doctor (MBBS)", "Software Engineer", "Chartered Accountant (CA)"];
    if (highMarkCareers.includes(c.title)) {
      if (profile.marks >= 80) score += 10;
      else if (profile.marks < 60) score -= 8;
    }

    // Dream career match — soft text match
    const dream = profile.dream.toLowerCase().trim();
    if (dream && c.title.toLowerCase().includes(dream.split(" ")[0])) score += 15;
    if (dream && c.tags.some((t) => dream.includes(t.toLowerCase()))) score += 8;

    scores.set(c.title, Math.min(99, score));
  }

  return ALL_CAREERS
    .map((c) => ({ ...c, match: scores.get(c.title) ?? 0 }))
    .sort((a, b) => b.match - a.match)
    .slice(0, 5);
}

export function motivationalMessage(profile: Profile): { title: string; body: string } {
  const { confusion, marks, name } = profile;
  const first = name.split(" ")[0] || "there";

  if (confusion >= 8) {
    return {
      title: `Take a deep breath, ${first}. Confusion is the start of clarity.`,
      body: "Almost every successful person felt lost after 12th. We've ranked careers that match YOUR profile — explore the top 2–3, talk to people in those fields, and pick what excites you most. You don't need to decide your whole life today.",
    };
  }
  if (marks < 60) {
    return {
      title: `${first}, marks are one chapter — not your whole story.`,
      body: "Some of India's biggest entrepreneurs, designers, and creators didn't top their class. Your interests and skills matter far more from here. The paths below are realistic, growth-rich, and built for your strengths.",
    };
  }
  if (confusion <= 3 && marks >= 75) {
    return {
      title: `${first}, you're in a powerful position.`,
      body: "Strong academics + clarity is a rare combo. Pick the top match, commit early, and you'll have a 2-year head start over your peers. Build skills now — internships and projects matter more than you think.",
    };
  }
  return {
    title: `Great start, ${first}. Here's your personalized path.`,
    body: "These recommendations balance your stream, interests, and skills. Read each carefully — the right career is the one where work feels less like work.",
  };
}
