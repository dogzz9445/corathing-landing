export type NeonAccent = "amber" | "yellow" | "orange" | "purple";

export interface NavItem {
  label: string;
  href: string;
}

export interface TelemetryMetric {
  label: string;
  value: string;
  detail: string;
  accent: NeonAccent;
}

export interface FocusArea {
  name: string;
  accent: NeonAccent;
}

export interface ProjectItem {
  id: string;
  title: string;
  titleKo: string;
  subtitle: string;
  description: string;
  descriptionKo: string;
  category: "Flagship" | "Tools" | "Web" | "Lab";
  status: "LIVE" | "ACTIVE" | "BUILDING" | "CONCEPT";
  accent: NeonAccent;
  featured?: boolean;
  tags: string[];
  href?: string;
  ctaLabel?: string;
}

export interface LabNote {
  id: string;
  date: string;
  tag: string;
  title: string;
  summary: string;
  accent: NeonAccent;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

/**
 * Single source of truth for corathing.com.
 * 사이트의 모든 문구·프로젝트·링크를 이 파일 한 곳에서 관리합니다.
 */
export const siteConfig = {
  brand: {
    name: "CORATHING",
    domain: "corathing.com",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.corathing.com",
    tagline: "Projects & Everyday Mini Tools",
    version: "STUDIO // NEON",
    location: "SEOUL, KR · UTC+9",
  },

  meta: {
    title: "CORATHING — Digital Studio & Project Showcase",
    description:
      "The official digital hub for Corathing, independent software projects, and interactive everyday web tools.",
  },

  nav: [
    { label: "Overview", href: "#overview" },
    { label: "Highlights", href: "#bento" },
    { label: "Projects", href: "#projects" },
    { label: "Notes", href: "#labs" },
    { label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  hero: {
    badge: "CORATHING.COM // PROJECTS & MINI TOOLS",
    headlineTop: "CORATHING",
    headlineAccent: "PROJECTS & MINI TOOLS.",
    description:
      "Home of the flagship Corathing project and lightweight browser tools built to open and use right away.",
    descriptionKo:
      "메인 프로젝트 Corathing과 바로 열어 쓸 수 있는 자잘한 웹 도구·실험들을 모아둔 프로젝트 허브입니다.",
    primaryCta: {
      label: "EXPLORE PROJECTS",
      href: "#projects",
    },
    secondaryCta: {
      label: "VIEW CORATHING REPO",
      href: "https://github.com/dogzz9445/Corathing",
    },
  },

  /**
   * Main Bento Grid (Top-Left): Interactive Studio Overview Tabs
   */
  identityTabs: [
    {
      id: "mission",
      label: "01. CORATHING",
      title: "Focused Software Craft, One Hub",
      description:
        "Corathing is a personal studio space centered around the flagship Corathing project — bringing together core software work, releases, and hands-on tools in one place.",
      manifestTitle: "corathing.manifest",
      manifestLines: [
        { key: "FLAGSHIP", value: "Corathing (Core Project)" },
        { key: "DIRECTION", value: "Clean, Practical & Expressive Software" },
        { key: "PLAYGROUND", value: "Open Mini-Tools & Experiments" },
        { key: "PALETTE", value: "Amber · Neon Yellow · Orange · Purple" },
      ],
    },
    {
      id: "tools",
      label: "02. MINI TOOLS",
      title: "Small Utilities Built for Real Moments",
      description:
        "Beyond the main project, this space hosts lightweight browser utilities designed to solve small everyday tasks quickly — open directly from the showcase with zero setup.",
      manifestTitle: "tools.index",
      manifestLines: [
        { key: "ACTIVE TOOL", value: "Kakao Confetti Frame (카톡 컨페티 프레임)" },
        { key: "PROCESSING", value: "Instant On-Device Experience" },
        { key: "ACCESS", value: "Direct Launch from Projects Grid" },
        { key: "ROADMAP", value: "More Everyday Utilities Coming Soon" },
      ],
    },
    {
      id: "lab",
      label: "03. PLAYGROUND",
      title: "Room to Experiment & Expand",
      description:
        "New ideas start small. Every Bento slot on this hub is ready to showcase upcoming prototypes, creative utilities, and side projects as they come to life.",
      manifestTitle: "studio.roadmap",
      manifestLines: [
        { key: "STAGE 01", value: "Corathing Flagship Development" },
        { key: "STAGE 02", value: "Curated Collection of Mini Web Tools" },
        { key: "STAGE 03", value: "Interactive Demos & Lab Releases" },
        { key: "STATUS", value: "Actively Evolving" },
      ],
    },
  ],

  telemetry: [
    {
      label: "FLAGSHIP",
      value: "CORATHING",
      detail: "Primary core project",
      accent: "amber",
    },
    {
      label: "MINI TOOLS",
      value: "LIVE",
      detail: "Ready-to-use utilities",
      accent: "purple",
    },
    {
      label: "FOCUS",
      value: "CRAFT",
      detail: "Useful software & UX",
      accent: "yellow",
    },
    {
      label: "WORKSPACE",
      value: "OPEN LAB",
      detail: "Ongoing experiments",
      accent: "orange",
    },
  ] satisfies TelemetryMetric[],

  nowBuilding: {
    badge: "NOW BUILDING",
    title: "Corathing Ecosystem & Mini Tools",
    description:
      "Growing the flagship Corathing project while steadily adding practical, fun browser tools that anyone can open and use right away.",
    progress: 78,
    tags: ["Corathing", "MiniTools", "CreativeLab", "Experiments"],
  },

  focusAreas: [
    { name: "Flagship Software", accent: "amber" },
    { name: "Everyday Mini Tools", accent: "orange" },
    { name: "Developer Utilities", accent: "purple" },
    { name: "Creative Generators", accent: "yellow" },
    { name: "Workflow Automation", accent: "amber" },
    { name: "Interactive Prototypes", accent: "purple" },
    { name: "AI Experiments", accent: "orange" },
    { name: "Open Source", accent: "yellow" },
  ] satisfies FocusArea[],

  projects: [
    {
      id: "corathing-flagship",
      title: "Corathing",
      titleKo: "코라씽 메인 프로젝트",
      subtitle: "FLAGSHIP PROJECT // GITHUB",
      description:
        "The primary flagship project behind corathing.com. Explore the repository for source updates, milestones, and ongoing development.",
      descriptionKo:
        "corathing.com의 중심이 되는 메인 프로젝트입니다. GitHub 저장소에서 개발 진행 상황과 소스를 확인할 수 있습니다.",
      category: "Flagship",
      status: "ACTIVE",
      accent: "amber",
      featured: true,
      tags: ["Flagship", "Core Project", "Open Source"],
      href: "https://github.com/dogzz9445/Corathing",
      ctaLabel: "VIEW ON GITHUB",
    },
    {
      id: "kakao-confetti-frame",
      title: "Kakao Confetti Frame",
      titleKo: "카톡 피드 컨페티 프레임",
      subtitle: "MINI TOOL // PHOTO UTILITY",
      description:
        "Create cute 4:5, 3:4, 9:16, or custom-sized KakaoTalk feed frames from square photos with 1-cut / 2-cut layouts, 9 confetti themes, and 6 Korean fonts.",
      descriptionKo:
        "1:1 정사각형 사진을 카톡 피드·배경 비율로 변환하고 9종 컨페티 테마와 예쁜 한글 문구를 넣어 PNG로 바로 저장하는 미니 툴입니다.",
      category: "Tools",
      status: "LIVE",
      accent: "orange",
      tags: ["Mini Tool", "9 Themes", "PNG Export"],
      href: "/tools/kakao-confetti-frame",
      ctaLabel: "OPEN TOOL",
    },
    {
      id: "corathing-web",
      title: "Corathing Hub",
      titleKo: "코라씽 디지털 허브",
      subtitle: "WEB PORTAL // BENTO",
      description:
        "A neon cyberpunk Bento showcase connecting the flagship Corathing project with standalone utilities and studio notes.",
      descriptionKo:
        "메인 프로젝트와 자잘한 미니 툴, 실험 기록들을 한곳에서 깔끔하게 열어볼 수 있도록 구성한 네온 벤토 허브입니다.",
      category: "Web",
      status: "LIVE",
      accent: "purple",
      tags: ["Portal", "Bento UI", "Showcase"],
      href: "https://www.corathing.com",
      ctaLabel: "LIVE SITE",
    },
    {
      id: "creative-lab",
      title: "Next Lab Experiment",
      titleKo: "다음 실험실 슬롯",
      subtitle: "SANDBOX // COMING SOON",
      description:
        "Reserved space for upcoming micro-tools, creative web experiments, and side utilities to be added over time.",
      descriptionKo:
        "앞으로 새롭게 만들 자잘한 유틸리티나 사이드 실험 프로젝트를 하나씩 추가해 나갈 확장 슬롯입니다.",
      category: "Lab",
      status: "CONCEPT",
      accent: "yellow",
      tags: ["Sandbox", "Prototypes", "Upcoming"],
    },
  ] satisfies ProjectItem[],

  labNotes: [
    {
      id: "note-01",
      date: "2026.12",
      tag: "CORATHING",
      title: "Starting Fresh with a Modular Showcase Hub",
      summary:
        "Rebuilt corathing.com into a focused home for the flagship Corathing project and quick-launch personal tools.",
      accent: "amber",
    },
    {
      id: "note-02",
      date: "2026.12",
      tag: "MINI TOOL",
      title: "Launching Kakao Confetti Frame",
      summary:
        "Added our first live browser utility with 9 pastel & chubby confetti themes, 2-cut collage mode, and instant PNG export.",
      accent: "orange",
    },
    {
      id: "note-03",
      date: "2026.12",
      tag: "VISUALS",
      title: "Neon Bento Aesthetic: Amber, Yellow, Orange & Purple",
      summary:
        "Crafted a deep dark Bento layout accented with luminous neon spotlights for high contrast and effortless browsing.",
      accent: "purple",
    },
  ] satisfies LabNote[],

  socials: [
    {
      label: "Corathing Repo",
      href: "https://github.com/dogzz9445/Corathing",
      handle: "dogzz9445/Corathing",
    },
    {
      label: "GitHub",
      href: "https://github.com/dogzz9445",
      handle: "@dogzz9445",
    },
  ] satisfies SocialLink[],
};
