// ─────────────────────────────────────────────────────────────────────────
// ALL COPY LIVES HERE. Edit this file to update the site — no need to dig
// through components. Anything marked "Add your ..." is a placeholder and
// should be replaced before this goes live.
// ─────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Sarukhan",
  role: "Frontend Engineer",
  location: "Bangalore, India",
  email: "s.saru7072@gmail.com",
  // Digits only, country code first, no + or spaces — required for wa.me links.
  whatsapp: "918971733010",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/thedirtyastro" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sarukhan-muthuraman/" },
  { label: "X", href: "https://x.com/thedirtyastro" },
  { label: "Instagram", href: "https://www.instagram.com/thedirtyastro" },
];

export const hello = {
  eyebrow: "01 / HELLO",
  headingLines: ["Hello,", "I'm Sarukhan."],
  role: "Developer",
  description:
    "With 3+ years of experience, I turn ideas into polished, reliable digital experiences. From business websites to complex Web3 and FinTech products, I combine thoughtful design with solid engineering to build things people trust.",
};

export const works = {
  eyebrow: "02 / WORKS",
  heading: "A few things I've made.",
  projects: [
    {
      number: "01",
      name: "Kaching",
      description:
        "A Web3 lottery platform on Solana — responsive interfaces, wallet integrations, and Framer Motion interactions end to end.",
      stack: "Next.js · Solana · MongoDB · Framer Motion",
      href: "https://kaching.vip",
    },
    {
      number: "02",
      name: "Perps Mobile",
      description:
        "The full mobile version of a perpetual trading platform, built from scratch — dense desktop workflows turned into a fast, gesture-friendly experience.",
      stack: "Next.js · React.js · Tailwind CSS · Web3",
      href: "",
    },
    {
      number: "03",
      name: "Outreach CRM",
      description:
        "A full outreach workspace for freelancers and agencies — Kanban pipeline, lead tracking and email campaigns, with role-based auth and real-time analytics.",
      stack: "Next.js · TypeScript · PostgreSQL · Supabase",
      href: "",
    },
    {
      number: "04",
      name: "Rocket Finance",
      description:
        "Backend systems for a peer-to-peer digital lending platform — REST APIs, schema design and loan-processing logic on the open-source Mifos X platform.",
      stack: "Java · Spring Boot · Angular · MySQL",
      href: "",
    },
  ],
};

export const journey = {
  eyebrow: "03 / JOURNEY",
  heading: "How I got here.",
  // Each milestone maps to a season — the background shifts through this
  // sequence as you scroll the map. Order matters: it's the path.
  milestones: [
    {
      year: "2018 – 2022",
      title: "B.Tech, Information Technology",
      place: "PSNA College of Engineering and Technology",
      description:
        "Where the fundamentals were laid — programming, data structures, and a growing pull toward building things rather than just studying them.",
      season: "spring" as const,
    },
    {
      year: "Jul – Sep 2022",
      title: "Incubation Trainee",
      place: "ZOHO",
      description:
        "Three months deep in Java, OOP and data structures and algorithms — the training ground everything after was built on.",
      season: "summer" as const,
    },
    {
      year: "Feb 2023 – Apr 2024",
      title: "Developer",
      place: "Rocket Finance",
      description:
        "Built and maintained fintech systems with Java Spring Boot and Angular — REST APIs for peer-to-peer lending and digital banking on the open-source Mifos X platform.",
      season: "autumn" as const,
    },
    {
      year: "Apr 2025 – Present",
      title: "Developer",
      place: "Tradala Trade Solutions (Xyra Labs)",
      description:
        "Now building Web3 products with React and Next.js — a blockchain gaming platform, wallet integrations, and the frontend architecture behind them.",
      season: "winter" as const,
    },
  ],
};

export const about = {
  eyebrow: "04 / ABOUT",
  heading: "So, who am I?",
  bio: [
    "I'm Sarukhan.",
    "I spend a slightly unhealthy amount of time on my laptop, but I promise I'm not always coding.",
    "Sometimes I'm designing something that probably didn't need redesigning. Sometimes I'm taking photos. Sometimes I'm exploring somewhere I've never been. And sometimes I'm lying down thinking about a completely random idea that I'll probably end up searching about five minutes later.",
    "I'm naturally curious. If something catches my attention, I usually want to know how it works, why it works, and whether I can make it better.",
    "That curiosity has taken me through quite a few interests over the years. Technology, design, photography, travelling, random little experiments, and a collection of hobbies that tend to appear suddenly and disappear mysteriously.",
    "I like quiet places, good music, interesting conversations, late-night ideas, clean spaces, and things that have a little character to them.",
    "I also have a habit of noticing tiny things — a nice signboard, an interesting building, a clever piece of packaging, the way sunlight falls through a window, a really good website. My camera roll is basically evidence of this problem.",
    "I'm not someone who has everything figured out. I change my mind. I try things. I mess things up. I learn. Then I usually try again.",
    "I think that's what I enjoy most about life. There's always something else to discover.",
    "And somewhere between all of that, I build things.",
  ],
  contactHeading: ["Have something", "worth building?"],
};