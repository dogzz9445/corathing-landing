export type NeonAccent = "amber" | "yellow" | "orange" | "purple";

export interface NavItem {
  label: string;
  href: string;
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
  /** Visual shown at the top of the card. */
  media?: ProjectMedia;
  /** Short highlight bullets (Korean). */
  features?: string[];
  /** Tech stack chips. */
  stack?: string[];
}

export type ProjectMedia =
  | { kind: "video"; src: string; webm?: string; poster: string; alt: string }
  | { kind: "confetti-preview" }
  | { kind: "placeholder" };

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

  projects: [
    {
      id: "corathing-flagship",
      title: "Corathing",
      titleKo: "코라씽 메인 프로젝트",
      subtitle: "FLAGSHIP // WINDOWS DESKTOP APP",
      description:
        "Organize anything with customizable widget dashboards. Drag, resize and arrange widgets into your own workspace — every widget and data source loads as a plugin.",
      descriptionKo:
        "위젯을 자유롭게 배치·리사이즈해서 나만의 작업 공간을 꾸미는 Windows 데스크톱 앱입니다. 위젯과 데이터소스는 DLL/NuGet 플러그인으로 동적 로드됩니다.",
      category: "Flagship",
      status: "ACTIVE",
      accent: "amber",
      featured: true,
      tags: ["Flagship", "Desktop", "Open Source"],
      href: "https://github.com/dogzz9445/Corathing",
      ctaLabel: "VIEW ON GITHUB",
      media: {
        kind: "video",
        src: "/projects/corathing/preview.mp4",
        webm: "/projects/corathing/preview.webm",
        poster: "/projects/corathing/poster.jpg",
        alt: "Corathing 작업 공간에서 위젯을 추가하고 배치하는 데모",
      },
      features: [
        "드래그·리사이즈로 자유롭게 배치하는 위젯 대시보드",
        "DLL · NuGet 플러그인으로 위젯/데이터소스 동적 로드",
        "ToDo · 타이머 · WebView2 · 파일/링크 열기 등 기본 위젯",
        "Light/Dark 테마, Mica·Acrylic, 전역 핫키 & 트레이",
      ],
      stack: ["C#", "WPF", ".NET 10", "Material Design"],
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
      media: { kind: "confetti-preview" },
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
      media: { kind: "placeholder" },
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
      date: "2026.04",
      tag: "CORATHING",
      title: "Corathing Moves to .NET 10",
      summary:
        "Migrated the Corathing desktop app to .NET 10 and refreshed the project documentation ahead of the next round of work.",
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
