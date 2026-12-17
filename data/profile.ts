export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface NowExploringItem {
  id: string;
  title: string;
  tag: string;
  note: string;
  status: "Active" | "Researching" | "Designing";
}

export interface ProfileConfig {
  name: string;
  monogram: string;
  avatarUrl: string;
  avatarAlt: string;
  role: string;
  brandStatement: string;
  introLabel: string;
  introduction: string[];
  location: string;
  website: string;
  websiteUrl: string;
  email: string;
  availability: {
    status: string;
    detail: string;
    isAvailable: boolean;
  };
  socials: {
    github: SocialLink;
    linkedin: SocialLink;
    email: SocialLink;
  };
  mindDimensions: {
    number: string;
    title: string;
    description: string;
  }[];
  nowBuilding: {
    title: string;
    subtitle: string;
    updatedLabel: string;
    items: NowExploringItem[];
  };
  contact: {
    title: string;
    description: string;
  };
  footer: {
    credit: string;
    hobbyProjectsLabel: string;
    hobbyProjects: {
      name: string;
      href: string;
    }[];
  };
}

export const profile: ProfileConfig = {
  name: "Ajex Joshy",
  monogram: "AJ",
  avatarUrl: "/images/ajex-joshy-cutout.png",
  avatarAlt: "Portrait of Ajex Joshy",
  role: "AI Full-Stack Engineer",
  brandStatement:
    "An Engineer by craft. A Generalist by mentality. A Builder by instinct.",
  introLabel: "AI Full-Stack Engineer · Product Builder",
  introduction: [
    "I build digital products, explore emerging technologies, and turn complex problems into practical solutions.",
    "I enjoy working across engineering, artificial intelligence, system architecture, and product development. My interests extend beyond writing code to understanding problems, validating ideas, and building products that solve real-world challenges.",
  ],
  location: "localhost",
  website: "ajexjoshy.com",
  websiteUrl: "https://ajexjoshy.com",
  email: "me@ajexjoshy.com",
  availability: {
    status: "Open to select engineering & product collaborations",
    detail: "Building STAB & exploring AI security systems",
    isAvailable: true,
  },
  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/Ajex-Joshy",
      handle: "Ajex-Joshy",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://linkedin.com/in/ajexjoshy",
      handle: "in/ajexjoshy",
    },
    email: {
      label: "Email",
      href: "mailto:me@ajexjoshy.com",
      handle: "me@ajexjoshy.com",
    },
  },
  mindDimensions: [
    {
      number: "01",
      title: "Engineering",
      description:
        "I enjoy understanding how systems work, designing scalable architectures, and building reliable software.",
    },
    {
      number: "02",
      title: "Product Thinking",
      description:
        "I believe good engineering starts with understanding the problem, the users, and the value a product should deliver.",
    },
    {
      number: "03",
      title: "Experimentation",
      description:
        "I enjoy exploring emerging technologies, testing unconventional ideas, and learning through building.",
    },
  ],
  nowBuilding: {
    title: "What I'm exploring now.",
    subtitle:
      "A running log of active systems, technical questions, and product experiments on my workbench.",
    updatedLabel: "Active Workbench",
    items: [
      {
        id: "stab-dev",
        title: "STAB — Autonomous Application Security",
        tag: "AI Agents & AppSec",
        note: "Designing isolated agent execution boundaries, repository ownership checks, and deterministic patch-verification loops.",
        status: "Active",
      },
      {
        id: "ai-sec-automation",
        title: "Application Security Automation for AI-Written Code",
        tag: "Security Engineering",
        note: "Studying how vibe-coded and AI-assisted apps introduce subtle auth, business-logic, and secret-exposure gaps.",
        status: "Researching",
      },
      {
        id: "distributed-systems",
        title: "Distributed Systems & Event-Driven Reliability",
        tag: "Backend Architecture",
        note: "Refining patterns around transactional outbox, idempotency keys, circuit breakers, and dead-letter recovery.",
        status: "Active",
      },
      {
        id: "product-dev",
        title: "Zero-to-One Product Validation",
        tag: "Product Craft",
        note: "Testing faster ways to validate problem-solution fit before committing to heavy infrastructure.",
        status: "Designing",
      },
    ],
  },
  contact: {
    title: "Have something interesting in mind?",
    description:
      "I'm always interested in building meaningful products, exploring challenging engineering problems, and collaborating with people who enjoy creating things.",
  },
  footer: {
    credit: "Designed and built by Ajex Joshy.",
    hobbyProjectsLabel: "Side Quests / Hobby Builds",
    hobbyProjects: [
      { name: "Cashflow", href: "https://cashflow.ajexjoshy.com" },
      { name: "GTA Kochi", href: "https://gta-kochi.ajexjoshy.com" },
    ],
  },
};
