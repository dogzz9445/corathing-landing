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
  /** Primary download action (e.g. latest GitHub release). */
  download?: DownloadInfo;
}

export interface DownloadInfo {
  label: string;
  href: string;
  /** Short system requirement lines (Korean). */
  requirements: string[];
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

/** Latest Corathing release page (always points to the newest zip). */
const corathingDownload: DownloadInfo = {
  label: "DOWNLOAD FOR WINDOWS",
  href: "https://github.com/dogzz9445/Corathing/releases/latest",
  requirements: [
    "Windows 10 (빌드 19041) 이상 · 64비트",
    ".NET 설치 없이 zip을 풀고 바로 실행",
  ],
};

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
      label: "DOWNLOAD CORATHING",
      href: corathingDownload.href,
    },
    /** Shown under the hero buttons. */
    downloadNote: "Corathing · Windows 10 이상 · 무료 오픈 소스",
  },

  projects: [
    {
      id: "corathing-flagship",
      title: "Corathing",
      titleKo: "코라씽 메인 프로젝트",
      subtitle: "FLAGSHIP // WINDOWS DESKTOP APP",
      description:
        "Organize anything with customizable widget dashboards. Start from a ready-made template, then drag, resize and wire widgets to folders, apps, serial ports, sockets or OBS — every widget and data source loads as a plugin.",
      descriptionKo:
        "위젯을 자유롭게 배치·리사이즈해서 나만의 작업 공간을 꾸미는 Windows 데스크톱 앱입니다. 첫 실행에 템플릿을 고르면 이 PC의 폴더·앱·장치로 채워진 보드가 바로 만들어집니다.",
      category: "Flagship",
      status: "ACTIVE",
      accent: "amber",
      featured: true,
      tags: ["Flagship", "Desktop", "Open Source"],
      href: "https://github.com/dogzz9445/Corathing",
      ctaLabel: "VIEW ON GITHUB",
      download: corathingDownload,
      media: {
        kind: "video",
        src: "/projects/corathing/preview.mp4",
        webm: "/projects/corathing/preview.webm",
        poster: "/projects/corathing/poster.jpg",
        alt: "Corathing 작업 공간에서 위젯을 추가하고 배치하는 데모",
      },
      features: [
        "드래그·리사이즈로 자유롭게 배치하는 위젯 대시보드",
        "템플릿 갤러리: 일상·개발자·PC 모니터·방송(OBS)·홈 IoT 등 완성된 보드",
        "장치 제어판: 소켓·시리얼·HTTP·OBS 연결과 슬라이더·토글·버튼 위젯",
        "AI가 구성하는 대시보드: YAML 레이아웃 매니페스트와 Claude 스킬",
        "네온(기본)·Light·Dark 테마, 전역 핫키 & 트레이",
        "DLL · NuGet 플러그인으로 위젯/데이터소스 동적 로드",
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
