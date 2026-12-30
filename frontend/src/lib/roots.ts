export type Root = {
  slug: string;
  name: string;
  promise: string;
  short: string;
  icon: string;
  accent: string;
  description: string;
  demo: string;
  features: { title: string; text: string }[];
};

export const roots: Root[] = [
  {
    slug: "health",
    name: "Health",
    promise: "Trusted health help in plain language",
    short: "Evidence-reviewed health information, wellness plans, and vetted care.",
    icon: "🩺",
    accent: "primary",
    description:
      "Health insecurity is not a lack of facts — it is a lack of trustworthy, affordable guidance. The Health root gives you a trusted first stop for every health question.",
    demo:
      "Type a symptom like “fever and sore throat” and the honest checker sorts it into seek-care-now / see-a-provider / self-care — and clearly says it never diagnoses.",
    features: [
      {
        title: "Plain-language health library",
        text: "Every article is evidence-reviewed, dated, and written at reading age 12.",
      },
      {
        title: "Honest symptom checker",
        text: "Clearly states what it can and cannot tell you. Never a diagnosis.",
      },
      {
        title: "Wellness plans",
        text: "Sleep, nutrition, movement, and mental-health plans that fit real schedules.",
      },
      {
        title: "Vetted care referrals",
        text: "A network of providers who have passed our quality and pricing checks.",
      },
      {
        title: "Reminders that care",
        text: "Medication and appointment reminders designed not to nag.",
      },
    ],
  },
  {
    slug: "finance",
    name: "Finance",
    promise: "Money tools built for irregular income",
    short: "Budgeting, savings, and financial literacy for real-life cash flow.",
    icon: "💰",
    accent: "secondary",
    description:
      "Financial instability is a design gap: money products are built for steady salaries. The Finance root is built for income that comes in bursts.",
    demo:
      "Create a savings goal (e.g. “Emergency fund” target $300), then hit “Record a deposit” to watch your progress bar fill. The demo account starts with two goals.",
    features: [
      {
        title: "Income smoothing",
        text: "Budgeting and savings jars designed for irregular, bursty income.",
      },
      {
        title: "Emergency fund builder",
        text: "Micro-saving automations that work even when money is scarce.",
      },
      {
        title: "5-minute money lessons",
        text: "Gamified financial literacy you can finish during a break.",
      },
      {
        title: "Cash-flow forecasting",
        text: "Know before the lean weeks come. Plan, don't panic.",
      },
      {
        title: "Vetted financial partners",
        text: "Micro-finance and insurance partners we have checked ourselves.",
      },
    ],
  },
  {
    slug: "truth",
    name: "Truth",
    promise: "Know what's real in a noisy world",
    short: "Fact-checking, credibility scores, and scam alerts you can rely on.",
    icon: "🧭",
    accent: "accent",
    description:
      "Information overload is not about reading more. It is about trusting what is true. The Truth root restores your ability to decide with confidence.",
    demo:
      "Paste a claim like “Do vaccines cause autism?” — the fact-checker gives an honest first signal with sources shown and limits stated. Your checks are saved.",
    features: [
      {
        title: "Fact-check assistant",
        text: "AI fact-checking that shows its sources, so you can verify the verifier.",
      },
      {
        title: "Credibility scoring",
        text: "A local news digest that scores sources so you know who to trust.",
      },
      {
        title: "Scam & fraud alerts",
        text: "A rapid alert network when new scams appear in your community.",
      },
      {
        title: "Decision checklists",
        text: "Step-by-step checks for the big decisions, so you don't decide on a whim.",
      },
    ],
  },
  {
    slug: "link",
    name: "Link",
    promise: "Connection and support that never makes you feel alone",
    short: "Peer support circles, community, and mental-health first aid.",
    icon: "🤝",
    accent: "primary",
    description:
      "Isolation is a quiet crisis. The Link root builds structured, safe connection — because nobody should face their hardest days alone.",
    demo:
      "Browse six moderated peer circles (first-time savers, gig workers, caregivers…). The demo account is already in one; join another and leave it to test the flow.",
    features: [
      {
        title: "Structured peer circles",
        text: "Moderated support groups by life stage and need — not open forums.",
      },
      {
        title: "Mental-health first aid",
        text: "Clear, compassionate resources for you and the people you care about.",
      },
      {
        title: "Local finder",
        text: "Events, services, and gatherings near you, verified and current.",
      },
      {
        title: "Safe moderation",
        text: "Human + AI moderation with a clear, fair appeals process.",
      },
    ],
  },
  {
    slug: "time",
    name: "Time",
    promise: "Get your hours back",
    short: "Focus tools, decision reducers, and routines that protect your attention.",
    icon: "⏳",
    accent: "secondary",
    description:
      "Time scarcity is rarely about the clock. It is about attention and decisions. The Time root removes the friction that steals your hours.",
    demo:
      "Pick a 15/25/50-minute preset, press start (or pause it early), and the timer logs your session. The demo account already has 100 focus minutes this week.",
    features: [
      {
        title: "Focus tools",
        text: "Pomodoro timers and distraction blocking that actually work.",
      },
      {
        title: "Decision fatigue reducers",
        text: "Templates, checklists, and routines for the decisions you repeat.",
      },
      {
        title: "Family time planner",
        text: "Plan the moments that matter, not just the tasks.",
      },
      {
        title: "Notification discipline",
        text: "Take back control of the pings that pull you away.",
      },
    ],
  },
  {
    slug: "skill",
    name: "Skill",
    promise: "A clear path to opportunity",
    short: "Micro-courses, mentorship, and verifiable credentials for real jobs.",
    icon: "🎓",
    accent: "accent",
    description:
      "Skill gaps are not about intelligence. They are about access. The Skill root connects you to training, mentorship, and real economic opportunity.",
    demo:
      "Add a skill like “Basic accounting” and set your progress. The demo account starts at 40% so you can see how a goal in progress looks.",
    features: [
      {
        title: "Micro-skill courses",
        text: "Job-relevant, certified courses you can finish while you work.",
      },
      {
        title: "Vetted job board",
        text: "Employers and internships that meet our fair-practice standards.",
      },
      {
        title: "Mentorship matching",
        text: "Find the person a step ahead who will actually answer.",
      },
      {
        title: "Credential wallet",
        text: "Verifiable skills you own and can show anywhere.",
      },
    ],
  },
  {
    slug: "safety",
    name: "Safety",
    promise: "Protection from scams, bad deals, and broken trust",
    short: "Quality ratings, consumer rights, and dispute support.",
    icon: "🛡️",
    accent: "primary",
    description:
      "Safety and trust fragmentation means every transaction is a gamble. The Safety root makes quality visible and accountable.",
    demo:
      "Read the four live scam alerts (fake loan agents, copycat apps…) with severity badges and the golden rule for spotting fraud.",
    features: [
      {
        title: "Community-verified ratings",
        text: "Service quality ratings confirmed by real, verified users.",
      },
      {
        title: "Consumer rights explainers",
        text: "Know your rights, in plain language, before you need them.",
      },
      {
        title: "Identity protection",
        text: "Practical guidance to keep your identity and money safe.",
      },
      {
        title: "Dispute resolution",
        text: "Structured support when a service lets you down.",
      },
    ],
  },
];

export function getRoot(slug: string): Root | undefined {
  return roots.find((r) => r.slug === slug);
}
