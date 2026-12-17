import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono, Noto_Sans_KR } from "next/font/google";
import { siteConfig } from "@/data/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// 한글 글리프용. 라틴 글자는 Space Grotesk가 그리고, 한글만 Noto Sans KR로
// 떨어지도록 globals.css의 폰트 스택 두 번째에 둡니다. 한글 조각은 unicode-range로
// 필요한 만큼만 받으므로 미리 불러오지 않습니다.
const notoSansKr = Noto_Sans_KR({
  weight: ["400", "500", "700"],
  variable: "--font-noto-sans-kr",
  display: "swap",
  preload: false,
});

const ogImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "CORATHING — Projects & Mini Tools",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.brand.url),
  title: {
    default: siteConfig.meta.title,
    template: `%s | ${siteConfig.brand.name}`,
  },
  description: siteConfig.meta.description,
  openGraph: {
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    url: siteConfig.brand.url,
    siteName: siteConfig.brand.name,
    locale: "ko_KR",
    alternateLocale: ["en_US"],
    type: "website",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.meta.title,
    description: siteConfig.meta.description,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#06060a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansKr.variable} dark`}
    >
      <body className="min-h-screen bg-[#06060a] text-zinc-100 antialiased selection:bg-amber-500/30 selection:text-yellow-200">
        {children}
      </body>
    </html>
  );
}
