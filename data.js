// ===== EDIT THIS FILE. The whole site reads from it. =====
const SITE = {
  name: "Ali",
  email: "you@example.com",                 // TODO
  github: "https://github.com/your-handle", // TODO
  linkedin: "https://www.linkedin.com/in/your-handle/", // TODO
  typed: ["predict things.", "forecast games.", "price uncertainty.", "check their own work."]
};

// status: "shipped" | "building" | "planned"
// Leave a link's url empty ("") to hide that link.
const PROJECTS = [
  {
    title: "March Madness ML Pipeline",
    status: "shipped",
    blurb: "Tournament prediction pipeline with a matchup explorer web app.",
    details: [
      "400+ engineered features per team",
      "Leave-one-year-out cross-validation so no season leaks into its own test",
      "Explicit leakage audit of every feature",
      "React web app for interactive matchup analysis"
    ],
    tags: ["Python", "Machine Learning", "Sports Analytics", "React"],
    links: [{ label: "Code", url: "" }, { label: "Live app", url: "" }]
  },
  {
    title: "Polymarket / Kalshi Arbitrage Scanner",
    status: "shipped",
    blurb: "Scans two prediction markets for the same event priced differently.",
    details: [
      "Cross-platform scanner written in Python",
      "Companion CLI (edge_finder) for hunting mispriced options and prediction-market contracts"
    ],
    tags: ["Python", "Prediction Markets", "Finance"],
    links: [{ label: "Code", url: "" }]
  },
  {
    title: "Full-Stack Calendar App",
    status: "shipped",
    blurb: "Working calendar app with a Supabase backend, built with Claude Code.",
    details: [
      "Auth and persistence on Supabase",
      "Built end to end with an AI coding workflow"
    ],
    tags: ["Full-Stack", "Supabase", "AI Tooling"],
    links: [{ label: "Code", url: "" }, { label: "Live app", url: "" }]
  },
  {
    title: "Prediction-Market Calibration Pipeline",
    status: "building",
    blurb: "When a market says 70%, does it happen 70% of the time?",
    details: [
      "Polymarket and Kalshi historical data",
      "Calibration curves and Brier scores by category"
    ],
    tags: ["Python", "Prediction Markets", "Statistics", "Finance"],
    links: []
  },
  {
    title: "NFL 4th-Down Decision Audit",
    status: "planned",
    blurb: "Do coaches' 4th-down calls match what win probability says?",
    details: [
      "Compare real decisions to model recommendations",
      "Which teams and situations lose the most expected wins"
    ],
    tags: ["Python", "Sports Analytics", "Statistics"],
    links: []
  },
  {
    title: "Startup Research & Memo Agent",
    status: "planned",
    blurb: "Give it a company name; it researches and writes an investment-style memo.",
    details: [
      "LLM agent with web research tools",
      "Structured memo output"
    ],
    tags: ["AI Tooling", "Python", "Finance"],
    links: []
  }
];

const EXPERIENCE = [
  {
    when: "Aug – Dec 2026",
    role: "Exchange Student",
    org: "Uppsala University, Sweden",
    text: "Econometrics, statistical machine learning (group project on bike-sharing demand), and a global economic history seminar."
  },
  {
    when: "Jan – May 2026",
    role: "Statistical Advisor",
    org: "LISA, CU Boulder",
    text: "Built and advised on statistical models for a bee hive parasite study featured in a documentary, made charts in Power BI, and advised a PhD student on a linguistics thesis."
  },
  {
    when: "May 2025 – May 2026",
    role: "Asset Management Assistant",
    org: "CU Boulder",
    text: "Tracked assets in Excel and helped overhaul the university's asset management system."
  }
];
