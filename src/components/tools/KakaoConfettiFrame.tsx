"use client";

import { useCallback, useEffect, useRef, useState, type ChangeEvent } from "react";
import {
  Download,
  ImagePlus,
  LayoutGrid,
  RotateCcw,
  Shuffle,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  Bagel_Fat_One,
  Dongle,
  Gaegu,
  Gamja_Flower,
  Gowun_Dodum,
  Jua,
} from "next/font/google";

const bagelFont = Bagel_Fat_One({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});
const juaFont = Jua({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});
const dongleFont = Dongle({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
});
const gaeguFont = Gaegu({
  weight: "700",
  subsets: ["latin"],
  display: "swap",
});
const gamjaFont = Gamja_Flower({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});
const gowunFont = Gowun_Dodum({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

type ThemeKey =
  | "pastel"
  | "gold"
  | "vivid"
  | "heart"
  | "peach"
  | "bear"
  | "cloud"
  | "mallow"
  | "jjinppang";

type FontKey = "bagel" | "jua" | "dongle" | "gaegu" | "gamja" | "gowun";
type RatioKey = "4:5" | "3:4" | "9:16" | "custom";
type TwoPhotoLayout = "side" | "stack";
type CaptionStyle = "sticker" | "pill";

interface FontMeta {
  key: FontKey;
  label: string;
  family: string;
  weight: string;
  scale: number;
  previewClass?: string;
}

const FONTS: Record<FontKey, FontMeta> = {
  bagel: {
    key: "bagel",
    label: "베이글팻 통통",
    family: bagelFont.style.fontFamily,
    weight: "400",
    scale: 1.05,
  },
  jua: {
    key: "jua",
    label: "배민 주아체",
    family: juaFont.style.fontFamily,
    weight: "400",
    scale: 1.08,
  },
  dongle: {
    key: "dongle",
    label: "동글체 말랑",
    family: dongleFont.style.fontFamily,
    weight: "700",
    scale: 1.52,
    previewClass: "text-xl leading-none",
  },
  gaegu: {
    key: "gaegu",
    label: "개구 손글씨",
    family: gaeguFont.style.fontFamily,
    weight: "700",
    scale: 1.25,
    previewClass: "text-base",
  },
  gamja: {
    key: "gamja",
    label: "감자꽃체",
    family: gamjaFont.style.fontFamily,
    weight: "400",
    scale: 1.28,
    previewClass: "text-base",
  },
  gowun: {
    key: "gowun",
    label: "고운돋움 감성",
    family: gowunFont.style.fontFamily,
    weight: "400",
    scale: 0.96,
  },
};

const BASIC_THEMES: { key: ThemeKey; label: string }[] = [
  { key: "pastel", label: "1. 파스텔 팝" },
  { key: "gold", label: "2. 골드 파티" },
  { key: "vivid", label: "3. 비비드 리본" },
  { key: "heart", label: "4. 미니멀 하트" },
];

const CHUBBY_THEMES: { key: ThemeKey; label: string }[] = [
  { key: "peach", label: "5. 복숭아 모찌" },
  { key: "bear", label: "6. 포동 곰돌이" },
  { key: "cloud", label: "7. 몽글 구름" },
  { key: "mallow", label: "8. 마시멜로" },
  { key: "jjinppang", label: "9. 따끈 찐빵🤍" },
];

const RATIO_PRESETS: {
  key: RatioKey;
  label: string;
  sub: string;
  w?: number;
  h?: number;
}[] = [
  { key: "4:5", label: "4:5 피드 추천", sub: "1080×1350", w: 1080, h: 1350 },
  { key: "3:4", label: "3:4 세로형", sub: "1080×1440", w: 1080, h: 1440 },
  { key: "9:16", label: "9:16 배경화면", sub: "1080×1920", w: 1080, h: 1920 },
  { key: "custom", label: "직접 입력", sub: "가로×세로" },
];

const CAPTION_PRESETS = [
  { label: "따끈따끈 찐빵 볼따구 🤍", value: "따끈따끈 찐빵 볼따구 🤍" },
  { label: "살이 뚠뚠 볼이 통통 🍑", value: "살이 뚠뚠 볼이 통통 🍑" },
  { label: "말랑말랑 모찌볼 🧸", value: "말랑말랑 모찌볼 🧸" },
  { label: "문구 지우기", value: "" },
];

const TEXT_COLORS = [
  { hex: "#5C3D2E", title: "초코 브라운" },
  { hex: "#D64572", title: "딸기 핑크" },
  { hex: "#222222", title: "차콜 블랙" },
  { hex: "#2E75B6", title: "스카이 블루" },
  { hex: "#E06D3B", title: "살구 오렌지" },
];

const BG_MAP: Record<ThemeKey, string> = {
  pastel: "#FFFDF7",
  gold: "#FAF8F3",
  vivid: "#F2F9FF",
  heart: "#FFFFFF",
  peach: "#FFF4F6",
  bear: "#FFF8EE",
  cloud: "#EAF6FF",
  mallow: "#FFFDF2",
  jjinppang: "#FDF7EE",
};

function createRandom(initialSeed: number) {
  let s = initialSeed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(
    x,
    y,
    x - size / 2,
    y,
    x - size / 2,
    y + topCurveHeight,
  );
  ctx.bezierCurveTo(
    x - size / 2,
    y + (size + topCurveHeight) / 2,
    x,
    y + (size + topCurveHeight) / 1.2,
    x,
    y + size,
  );
  ctx.bezierCurveTo(
    x,
    y + (size + topCurveHeight) / 1.2,
    x + size / 2,
    y + (size + topCurveHeight) / 2,
    x + size / 2,
    y + topCurveHeight,
  );
  ctx.bezierCurveTo(
    x + size / 2,
    y,
    x,
    y,
    x,
    y + topCurveHeight,
  );
  ctx.closePath();
  ctx.fill();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerRadius: number,
  innerRadius: number,
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(
      cx + Math.cos(rot) * outerRadius,
      cy + Math.sin(rot) * outerRadius,
    );
    rot += step;
    ctx.lineTo(
      cx + Math.cos(rot) * innerRadius,
      cy + Math.sin(rot) * innerRadius,
    );
    rot += step;
  }
  ctx.closePath();
  ctx.fill();
}

function drawPeach(ctx: CanvasRenderingContext2D, s: number) {
  ctx.save();
  ctx.translate(s * 0.28, -s * 0.68);
  ctx.rotate(0.45);
  ctx.fillStyle = "#7ED99A";
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.36, s * 0.18, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#FFA3B5";
  ctx.beginPath();
  ctx.arc(-s * 0.28, 0, s * 0.62, 0, Math.PI * 2);
  ctx.arc(s * 0.28, 0, s * 0.62, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFC2CE";
  ctx.beginPath();
  ctx.arc(-s * 0.2, -s * 0.08, s * 0.38, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.4, -s * 0.22, s * 0.16, s * 0.09, -0.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawMochi(ctx: CanvasRenderingContext2D, s: number) {
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#FFD1DC";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.95, s * 0.72, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(255, 130, 160, 0.58)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.46, s * 0.1, s * 0.22, s * 0.14, 0, 0, Math.PI * 2);
  ctx.ellipse(s * 0.46, s * 0.1, s * 0.22, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#6D4C41";
  ctx.beginPath();
  ctx.arc(-s * 0.24, -s * 0.1, s * 0.08, 0, Math.PI * 2);
  ctx.arc(s * 0.24, -s * 0.1, s * 0.08, 0, Math.PI * 2);
  ctx.fill();
}

function drawBear(ctx: CanvasRenderingContext2D, s: number) {
  ctx.fillStyle = "#D4A373";
  ctx.beginPath();
  ctx.arc(-s * 0.62, -s * 0.52, s * 0.34, 0, Math.PI * 2);
  ctx.arc(s * 0.62, -s * 0.52, s * 0.34, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#F3D5B5";
  ctx.beginPath();
  ctx.arc(-s * 0.62, -s * 0.52, s * 0.18, 0, Math.PI * 2);
  ctx.arc(s * 0.62, -s * 0.52, s * 0.18, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#D4A373";
  ctx.beginPath();
  ctx.ellipse(0, s * 0.06, s * 0.96, s * 0.78, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#FFF3E2";
  ctx.beginPath();
  ctx.ellipse(0, s * 0.2, s * 0.34, s * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 138, 155, 0.68)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.56, s * 0.18, s * 0.24, s * 0.16, 0, 0, Math.PI * 2);
  ctx.ellipse(s * 0.56, s * 0.18, s * 0.24, s * 0.16, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#4A3222";
  ctx.beginPath();
  ctx.arc(-s * 0.32, -s * 0.08, s * 0.09, 0, Math.PI * 2);
  ctx.arc(s * 0.32, -s * 0.08, s * 0.09, 0, Math.PI * 2);
  ctx.ellipse(0, s * 0.12, s * 0.11, s * 0.08, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBun(ctx: CanvasRenderingContext2D, s: number) {
  ctx.fillStyle = "#E8AA6B";
  ctx.beginPath();
  ctx.ellipse(0, s * 0.08, s * 0.92, s * 0.68, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#F7C992";
  ctx.beginPath();
  ctx.ellipse(-s * 0.1, -s * 0.12, s * 0.58, s * 0.3, -0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 130, 145, 0.5)";
  ctx.beginPath();
  ctx.arc(-s * 0.45, s * 0.16, s * 0.15, 0, Math.PI * 2);
  ctx.arc(s * 0.45, s * 0.16, s * 0.15, 0, Math.PI * 2);
  ctx.fill();
}

function drawCloud(ctx: CanvasRenderingContext2D, s: number) {
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(-s * 0.48, s * 0.12, s * 0.46, 0, Math.PI * 2);
  ctx.arc(s * 0.48, s * 0.12, s * 0.46, 0, Math.PI * 2);
  ctx.arc(0, -s * 0.16, s * 0.58, 0, Math.PI * 2);
  ctx.ellipse(0, s * 0.16, s * 0.72, s * 0.4, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 150, 175, 0.55)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.36, s * 0.16, s * 0.17, s * 0.11, 0, 0, Math.PI * 2);
  ctx.ellipse(s * 0.36, s * 0.16, s * 0.17, s * 0.11, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawBubble(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(0, 0, s, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.85)";
  ctx.lineWidth = 1.6;
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.88)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.32, -s * 0.32, s * 0.25, s * 0.14, -0.7, 0, Math.PI * 2);
  ctx.fill();
}

function drawMarshmallow(
  ctx: CanvasRenderingContext2D,
  s: number,
  color: string,
) {
  ctx.fillStyle = color;
  ctx.strokeStyle = "rgba(0,0,0,0.06)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(-s * 0.85, -s * 0.65, s * 1.7, s * 1.3, s * 0.55);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.28, -s * 0.3, s * 0.28, s * 0.12, -0.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 128, 154, 0.52)";
  ctx.beginPath();
  ctx.arc(-s * 0.42, s * 0.12, s * 0.15, 0, Math.PI * 2);
  ctx.arc(s * 0.42, s * 0.12, s * 0.15, 0, Math.PI * 2);
  ctx.fill();
}

function drawCandy(ctx: CanvasRenderingContext2D, s: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-s * 0.55, 0);
  ctx.lineTo(-s * 1.12, -s * 0.44);
  ctx.lineTo(-s * 1.12, s * 0.44);
  ctx.closePath();
  ctx.moveTo(s * 0.55, 0);
  ctx.lineTo(s * 1.12, -s * 0.44);
  ctx.lineTo(s * 1.12, s * 0.44);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(0, 0, s * 0.72, s * 0.56, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.18, -s * 0.16, s * 0.28, s * 0.12, -0.3, 0, Math.PI * 2);
  ctx.fill();
}

function drawJjinppang(
  ctx: CanvasRenderingContext2D,
  s: number,
  variant: "white" | "pumpkin" | "pink",
) {
  ctx.fillStyle = "#EFE0CE";
  ctx.beginPath();
  ctx.ellipse(0, s * 0.5, s * 1.0, s * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  const fillMap = { white: "#FFFFFF", pumpkin: "#FFF0B8", pink: "#FFE3EC" };
  const strokeMap = { white: "#E3D3C1", pumpkin: "#E6CA82", pink: "#F0B6C7" };

  ctx.fillStyle = fillMap[variant];
  ctx.strokeStyle = strokeMap[variant];
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(-s * 0.96, s * 0.26);
  ctx.bezierCurveTo(-s * 1.05, -s * 0.58, -s * 0.45, -s * 0.84, 0, -s * 0.84);
  ctx.bezierCurveTo(s * 0.45, -s * 0.84, s * 1.05, -s * 0.58, s * 0.96, s * 0.26);
  ctx.bezierCurveTo(s * 0.92, s * 0.62, -s * 0.92, s * 0.62, -s * 0.96, s * 0.26);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = strokeMap[variant];
  ctx.lineWidth = 1.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(0, -s * 0.66, s * 0.15, 0.3, Math.PI - 0.3);
  ctx.stroke();

  ctx.fillStyle = "rgba(255,255,255,0.68)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.38, -s * 0.38, s * 0.22, s * 0.1, -0.45, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "rgba(255, 130, 155, 0.58)";
  ctx.beginPath();
  ctx.ellipse(-s * 0.55, s * 0.16, s * 0.22, s * 0.14, 0, 0, Math.PI * 2);
  ctx.ellipse(s * 0.55, s * 0.16, s * 0.22, s * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#5C4033";
  ctx.beginPath();
  ctx.arc(-s * 0.26, -s * 0.04, s * 0.08, 0, Math.PI * 2);
  ctx.arc(s * 0.26, -s * 0.04, s * 0.08, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#5C4033";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.arc(0, s * 0.04, s * 0.12, 0.25, Math.PI - 0.25);
  ctx.stroke();
}

function drawSteam(ctx: CanvasRenderingContext2D, s: number) {
  ctx.strokeStyle = "rgba(218, 198, 178, 0.62)";
  ctx.lineWidth = 2.2;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, s * 0.65);
  ctx.quadraticCurveTo(-s * 0.38, s * 0.18, 0, -s * 0.12);
  ctx.quadraticCurveTo(s * 0.38, -s * 0.42, 0, -s * 0.72);
  ctx.stroke();
}

function scatterPatternGrid(
  ctx: CanvasRenderingContext2D,
  yStart: number,
  height: number,
  cols: number,
  rand: () => number,
  drawItemFn: (index: number) => void,
) {
  const colW = 600 / cols;
  const rowCount = Math.max(1, Math.round(height / 48));
  const rowH = height / rowCount;
  for (let r = 0; r < rowCount; r++) {
    const baseY = yStart + r * rowH + rowH / 2;
    for (let c = 0; c < cols; c++) {
      const offsetX = r % 2 === 1 ? colW * 0.5 : 0;
      const x = c * colW + colW * 0.25 + offsetX + (rand() - 0.5) * 16;
      const y = baseY + (rand() - 0.5) * Math.min(12, rowH * 0.22);
      if (x < 14 || x > 586) continue;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((rand() - 0.5) * 0.35);
      drawItemFn(r * cols + c);
      ctx.restore();
    }
  }
}

function drawFullConfetti(
  ctx: CanvasRenderingContext2D,
  canvasW: number,
  canvasH: number,
  theme: ThemeKey,
  rand: () => number,
) {
  const scale = canvasW / 600;
  const scaledH = canvasH / scale;
  const density = Math.max(1, scaledH / 200);

  ctx.save();
  ctx.scale(scale, scale);

  if (theme === "pastel") {
    const colors = [
      "#FF9AA2",
      "#FFB7B2",
      "#FFDAC1",
      "#B5EAD7",
      "#C7CEEA",
      "#FFE66D",
      "#A0E7E5",
    ];
    for (let i = 0; i < Math.round(140 * density); i++) {
      const x = rand() * 600;
      const y = rand() * scaledH;
      const color = colors[Math.floor(rand() * colors.length)];
      const shape = rand();
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rand() * Math.PI * 2);
      ctx.fillStyle = color;
      if (shape < 0.45) {
        const w = 8 + rand() * 12;
        const h = 4 + rand() * 5;
        ctx.fillRect(-w / 2, -h / 2, w, h);
      } else if (shape < 0.8) {
        ctx.beginPath();
        ctx.arc(0, 0, 3 + rand() * 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const s = 6 + rand() * 7;
        ctx.beginPath();
        ctx.moveTo(0, -s / 2);
        ctx.lineTo(s / 2, s / 2);
        ctx.lineTo(-s / 2, s / 2);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (theme === "gold") {
    const colors = [
      "#D4AF37",
      "#F3D06B",
      "#E5C158",
      "#C5A059",
      "#EBD698",
      "#DFC57B",
    ];
    for (let i = 0; i < Math.round(130 * density); i++) {
      const x = rand() * 600;
      const y = rand() * scaledH;
      const color = colors[Math.floor(rand() * colors.length)];
      const shape = rand();
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rand() * Math.PI * 2);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.65 + rand() * 0.35;
      if (shape < 0.35) {
        drawStar(ctx, 0, 0, 5, 5 + rand() * 5, 2.5 + rand() * 2);
      } else if (shape < 0.7) {
        ctx.beginPath();
        ctx.arc(0, 0, 2 + rand() * 4.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const s = 5 + rand() * 6;
        ctx.beginPath();
        ctx.moveTo(0, -s);
        ctx.lineTo(s * 0.6, 0);
        ctx.lineTo(0, s);
        ctx.lineTo(-s * 0.6, 0);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (theme === "vivid") {
    const colors = [
      "#FF595E",
      "#FFCA3A",
      "#8AC926",
      "#1982C4",
      "#6A4C93",
      "#FF924C",
    ];
    for (let i = 0; i < Math.round(140 * density); i++) {
      const x = rand() * 600;
      const y = rand() * scaledH;
      const color = colors[Math.floor(rand() * colors.length)];
      const shape = rand();
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rand() * Math.PI * 2);
      if (shape < 0.3) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-12, 0);
        ctx.quadraticCurveTo(-6, -8, 0, 0);
        ctx.quadraticCurveTo(6, 8, 12, 0);
        ctx.stroke();
      } else if (shape < 0.65) {
        ctx.fillStyle = color;
        ctx.fillRect(-7, -3, 14, 6);
      } else {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, 3 + rand() * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (theme === "heart") {
    const colors = ["#FF8FA3", "#FFB3C1", "#FFD166", "#90E0EF", "#CDB4DB"];
    for (let i = 0; i < Math.round(115 * density); i++) {
      const x = rand() * 600;
      const y = rand() * scaledH;
      const color = colors[Math.floor(rand() * colors.length)];
      const shape = rand();
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate((rand() - 0.5) * 0.8);
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.75 + rand() * 0.25;
      if (shape < 0.45) {
        const s = 10 + rand() * 9;
        drawHeart(ctx, 0, -s / 2, s);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 2.5 + rand() * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  } else if (theme === "peach") {
    const dotColors = ["#FFD1DC", "#FFE5B4", "#FFC2D1", "#FFE0E9"];
    for (let i = 0; i < Math.round(90 * density); i++) {
      ctx.fillStyle = dotColors[Math.floor(rand() * dotColors.length)];
      ctx.beginPath();
      ctx.arc(rand() * 600, rand() * scaledH, 2.5 + rand() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
    scatterPatternGrid(ctx, 0, scaledH, 8, rand, (idx) => {
      const s = 12.5 + rand() * 3.2;
      if (idx % 2 === 0) drawPeach(ctx, s);
      else drawMochi(ctx, s);
    });
  } else if (theme === "bear") {
    const dotColors = ["#F3D5B5", "#FFE599", "#FFB5A7", "#E6CCB2"];
    for (let i = 0; i < Math.round(95 * density); i++) {
      const x = rand() * 600;
      const y = rand() * scaledH;
      ctx.fillStyle = dotColors[Math.floor(rand() * dotColors.length)];
      if (rand() < 0.35) {
        drawStar(ctx, x, y, 5, 4 + rand() * 2.5, 2);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, 2 + rand() * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    scatterPatternGrid(ctx, 0, scaledH, 8, rand, (idx) => {
      const s = 13 + rand() * 2.8;
      if (idx % 2 === 0) drawBear(ctx, s);
      else drawBun(ctx, s);
    });
  } else if (theme === "cloud") {
    const bubbleColors = [
      "rgba(162, 210, 255, 0.45)",
      "rgba(255, 175, 204, 0.42)",
      "rgba(205, 180, 219, 0.42)",
      "rgba(255, 230, 153, 0.45)",
    ];
    for (let i = 0; i < Math.round(80 * density); i++) {
      ctx.save();
      ctx.translate(rand() * 600, rand() * scaledH);
      drawBubble(
        ctx,
        4 + rand() * 6,
        bubbleColors[Math.floor(rand() * bubbleColors.length)],
      );
      ctx.restore();
    }
    scatterPatternGrid(ctx, 0, scaledH, 7, rand, (idx) => {
      const s = 13.5 + rand() * 3.5;
      if (idx % 3 !== 2) drawCloud(ctx, s);
      else
        drawBubble(
          ctx,
          11 + rand() * 4,
          bubbleColors[Math.floor(rand() * bubbleColors.length)],
        );
    });
  } else if (theme === "mallow") {
    const sprinkleColors = [
      "#FF9AA2",
      "#FFB7B2",
      "#FFDAC1",
      "#B5EAD7",
      "#C7CEEA",
      "#FFE66D",
    ];
    for (let i = 0; i < Math.round(95 * density); i++) {
      ctx.save();
      ctx.translate(rand() * 600, rand() * scaledH);
      ctx.rotate(rand() * Math.PI);
      ctx.fillStyle =
        sprinkleColors[Math.floor(rand() * sprinkleColors.length)];
      ctx.beginPath();
      ctx.roundRect(-5, -2, 10, 4, 2);
      ctx.fill();
      ctx.restore();
    }
    const mallowColors = [
      "#FFFFFF",
      "#FFE0EC",
      "#E2F8EE",
      "#FFF2CC",
      "#EAE4FF",
    ];
    const candyColors = ["#FF9EBB", "#A0E7E5", "#FFD166", "#C7CEEA"];
    scatterPatternGrid(ctx, 0, scaledH, 8, rand, (idx) => {
      const s = 12.5 + rand() * 2.8;
      if (idx % 2 === 0)
        drawMarshmallow(
          ctx,
          s,
          mallowColors[Math.floor(rand() * mallowColors.length)],
        );
      else
        drawCandy(
          ctx,
          s * 0.95,
          candyColors[Math.floor(rand() * candyColors.length)],
        );
    });
  } else if (theme === "jjinppang") {
    const dotColors = ["#D48A94", "#FFE08A", "#FFB5C5", "#E8D5C4"];
    for (let i = 0; i < Math.round(95 * density); i++) {
      const x = rand() * 600;
      const y = rand() * scaledH;
      const pick = rand();
      ctx.save();
      ctx.translate(x, y);
      if (pick < 0.25) {
        drawSteam(ctx, 11 + rand() * 6);
      } else if (pick < 0.45) {
        ctx.fillStyle = dotColors[Math.floor(rand() * dotColors.length)];
        drawStar(ctx, 0, 0, 4, 4.5 + rand() * 2.5, 1.8);
      } else {
        ctx.fillStyle = dotColors[Math.floor(rand() * dotColors.length)];
        ctx.beginPath();
        ctx.arc(0, 0, 2.2 + rand() * 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    const variants: Array<"white" | "pumpkin" | "pink"> = [
      "white",
      "white",
      "pumpkin",
      "pink",
    ];
    scatterPatternGrid(ctx, 0, scaledH, 7, rand, (idx) => {
      drawJjinppang(ctx, 14 + rand() * 3, variants[idx % variants.length]);
    });
  }

  ctx.restore();
}

function drawCroppedPhoto(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  zoom: number,
  offsetYPercent: number,
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();
  const imgRatio = img.width / img.height;
  const boxRatio = dw / dh;
  let drawW: number;
  let drawH: number;
  if (imgRatio > boxRatio) {
    drawH = dh * zoom;
    drawW = drawH * imgRatio;
  } else {
    drawW = dw * zoom;
    drawH = drawW / imgRatio;
  }
  const cx = dx + dw / 2;
  const cy = dy + dh / 2 + (offsetYPercent / 100) * (dh * 0.5);
  ctx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  ctx.restore();
}

export function KakaoConfettiFrame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoInput2Ref = useRef<HTMLInputElement>(null);

  const [img1, setImg1] = useState<HTMLImageElement | null>(null);
  const [img2, setImg2] = useState<HTMLImageElement | null>(null);
  const [twoPhotoLayout, setTwoPhotoLayout] = useState<TwoPhotoLayout>("side");

  const [ratioKey, setRatioKey] = useState<RatioKey>("4:5");
  const [canvasW, setCanvasW] = useState(1080);
  const [canvasH, setCanvasH] = useState(1350);
  const [customW, setCustomW] = useState("600");
  const [customH, setCustomH] = useState("800");

  const [zoom, setZoom] = useState(100);
  const [offsetY, setOffsetY] = useState(0);

  const [theme, setTheme] = useState<ThemeKey>("jjinppang");
  const [caption, setCaption] = useState("따끈따끈 찐빵 볼따구 🤍");
  const [fontKey, setFontKey] = useState<FontKey>("bagel");
  const [fontSize, setFontSize] = useState(25);
  const [fontColor, setFontColor] = useState("#5C3D2E");
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>("sticker");
  const [seed, setSeed] = useState(88);

  const renderCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = canvasW;
    canvas.height = canvasH;

    const scale = canvasW / 600;
    const rand = createRandom(seed);
    const zoomFactor = zoom / 100;

    ctx.fillStyle = BG_MAP[theme];
    ctx.fillRect(0, 0, canvasW, canvasH);

    drawFullConfetti(ctx, canvasW, canvasH, theme, rand);

    let bottomBarStartY = canvasH * 0.85;

    if (img1 && img2) {
      const gap = Math.round(10 * scale);
      if (twoPhotoLayout === "side") {
        const box = Math.floor((canvasW - gap) / 2);
        const topY = Math.floor((canvasH - box) / 2);
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(
          0,
          topY - Math.round(4 * scale),
          canvasW,
          box + Math.round(8 * scale),
        );
        drawCroppedPhoto(ctx, img1, 0, topY, box, box, zoomFactor, offsetY);
        drawCroppedPhoto(
          ctx,
          img2,
          box + gap,
          topY,
          box,
          box,
          zoomFactor,
          offsetY,
        );
        bottomBarStartY = topY + box;
      } else {
        const box = Math.floor(
          Math.min(canvasW * 0.72, (canvasH * 0.74 - gap) / 2),
        );
        const totalH = box * 2 + gap;
        const startX = Math.floor((canvasW - box) / 2);
        const startY = Math.floor((canvasH - totalH) / 2);
        const pad = Math.round(8 * scale);

        ctx.fillStyle = "#FFFFFF";
        ctx.beginPath();
        ctx.roundRect(
          startX - pad,
          startY - pad,
          box + pad * 2,
          totalH + pad * 2,
          Math.round(10 * scale),
        );
        ctx.fill();

        drawCroppedPhoto(
          ctx,
          img1,
          startX,
          startY,
          box,
          box,
          zoomFactor,
          offsetY,
        );
        drawCroppedPhoto(
          ctx,
          img2,
          startX,
          startY + box + gap,
          box,
          box,
          zoomFactor,
          offsetY,
        );
        bottomBarStartY = startY + totalH + pad;
      }
    } else {
      const photoSize =
        canvasH > canvasW ? canvasW : Math.floor(canvasH * 0.76);
      const px = Math.floor((canvasW - photoSize) / 2);
      const py = Math.floor((canvasH - photoSize) / 2);
      bottomBarStartY = py + photoSize;

      if (img1) {
        drawCroppedPhoto(
          ctx,
          img1,
          px,
          py,
          photoSize,
          photoSize,
          zoomFactor,
          offsetY,
        );
      } else {
        ctx.fillStyle = "#ECEFF2";
        ctx.fillRect(px, py, photoSize, photoSize);
        ctx.fillStyle = "#868E96";
        ctx.font = `700 ${Math.round(22 * scale)}px ${juaFont.style.fontFamily}, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(
          "위 [📸 메인 사진 넣기]를 눌러주세요",
          canvasW / 2,
          canvasH / 2,
        );
      }

      ctx.strokeStyle = "rgba(0,0,0,0.06)";
      ctx.lineWidth = Math.max(2, Math.round(2 * scale));
      ctx.strokeRect(px, py, photoSize, photoSize);
    }

    const trimmedCaption = caption.trim();
    if (trimmedCaption) {
      const bottomBarH = canvasH - bottomBarStartY;
      const centerY = bottomBarStartY + bottomBarH / 2;
      const f = FONTS[fontKey];
      const computedSize = Math.round(fontSize * f.scale * scale);

      ctx.save();
      ctx.font = `${f.weight} ${computedSize}px ${f.family}, -apple-system, "Apple SD Gothic Neo", sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      if (captionStyle === "pill") {
        const textW = ctx.measureText(trimmedCaption).width;
        const pillW = Math.min(canvasW * 0.92, textW + Math.round(52 * scale));
        const pillH = Math.round((fontSize * 1.9 + 8) * scale);
        const pillX = (canvasW - pillW) / 2;
        const pillY = centerY - pillH / 2;

        ctx.fillStyle = "rgba(255, 255, 255, 0.94)";
        ctx.beginPath();
        ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(0,0,0,0.07)";
        ctx.lineWidth = Math.max(1.5, scale * 1.5);
        ctx.stroke();

        ctx.fillStyle = fontColor;
        ctx.fillText(trimmedCaption, canvasW / 2, centerY + scale);
      } else {
        ctx.lineJoin = "round";
        ctx.miterLimit = 2;
        ctx.shadowColor = "rgba(0, 0, 0, 0.14)";
        ctx.shadowBlur = Math.round(6 * scale);
        ctx.shadowOffsetY = Math.round(2 * scale);

        ctx.strokeStyle = "#FFFFFF";
        ctx.lineWidth = Math.round(9 * scale);
        ctx.strokeText(trimmedCaption, canvasW / 2, centerY);

        ctx.shadowColor = "transparent";
        ctx.fillStyle = fontColor;
        ctx.fillText(trimmedCaption, canvasW / 2, centerY);
      }
      ctx.restore();
    }
  }, [
    canvasH,
    canvasW,
    caption,
    captionStyle,
    fontColor,
    fontKey,
    fontSize,
    img1,
    img2,
    offsetY,
    seed,
    theme,
    twoPhotoLayout,
    zoom,
  ]);

  useEffect(() => {
    let active = true;
    const f = FONTS[fontKey];
    const primaryFamily = f.family.split(",")[0].trim();
    const sampleText = caption.trim() || "따끈따끈 찐빵 볼따구";

    renderCanvas();

    if (typeof document !== "undefined" && document.fonts?.load) {
      document.fonts
        .load(`${f.weight} 36px ${primaryFamily}`, sampleText)
        .then(() => {
          if (active) renderCanvas();
        })
        .catch(() => {
          if (active) renderCanvas();
        });
    }

    return () => {
      active = false;
    };
  }, [caption, fontKey, renderCanvas]);

  const loadImageFile = (
    event: ChangeEvent<HTMLInputElement>,
    onLoaded: (img: HTMLImageElement) => void,
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result;
      if (typeof result !== "string") return;
      const img = new Image();
      img.onload = () => onLoaded(img);
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleSelectRatio = (preset: (typeof RATIO_PRESETS)[number]) => {
    setRatioKey(preset.key);
    if (preset.w && preset.h) {
      setCanvasW(preset.w);
      setCanvasH(preset.h);
      setCustomW(String(preset.w));
      setCustomH(String(preset.h));
    }
  };

  const handleApplyCustomSize = () => {
    const nextW = Math.max(300, Math.min(3000, Number(customW) || 600));
    const nextH = Math.max(300, Math.min(4000, Number(customH) || 800));
    setCanvasW(nextW);
    setCanvasH(nextH);
    setCustomW(String(nextW));
    setCustomH(String(nextH));
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `kakao_${theme}_${canvasW}x${canvasH}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      {/* Left: Controls Panel */}
      <div className="space-y-5 rounded-2xl border border-white/[0.08] bg-white p-5 text-zinc-800 shadow-[0_12px_48px_-12px_rgba(0,0,0,0.65)] sm:p-6 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-zinc-900">
              🤍 카톡 피드 컨페티 프레임 생성기
            </h1>
            <p className="mt-0.5 text-xs text-zinc-500">
              모든 이미지는 서버 전송 없이 브라우저(Canvas) 내부에서만 합성됩니다.
            </p>
          </div>
          <span className="rounded-full border border-amber-300 bg-amber-50 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-800">
            100% LOCAL
          </span>
        </div>

        {/* 1. Photo Selection */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold text-zinc-500">1. 사진 선택</h2>
          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#f0d500] bg-[#fee500] px-4 py-2.5 text-sm font-bold text-[#191919] transition hover:brightness-95">
              <ImagePlus className="h-4 w-4" />
              📸 메인 사진 넣기
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => loadImageFile(e, setImg1)}
              />
            </label>

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#ffc2d4] bg-[#fff0f5] px-4 py-2.5 text-sm font-bold text-[#b54566] transition hover:brightness-95">
              ➕ 사진 1장 더 추가 (2컷)
              <input
                ref={photoInput2Ref}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => loadImageFile(e, setImg2)}
              />
            </label>

            {img2 && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setImg2(null);
                    if (photoInput2Ref.current) {
                      photoInput2Ref.current.value = "";
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-rose-200 bg-white px-3 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  2번째 사진 빼기
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTwoPhotoLayout((prev) =>
                      prev === "side" ? "stack" : "side",
                    )
                  }
                  className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  {twoPhotoLayout === "side" ? "좌우 → 상하 변경" : "상하 → 좌우 변경"}
                </button>
              </>
            )}
          </div>
        </section>

        {/* 2. Output Size */}
        <section className="space-y-2.5">
          <h2 className="text-xs font-bold text-zinc-500">2. 출력 사이즈 선택</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {RATIO_PRESETS.map((preset) => {
              const active = ratioKey === preset.key;
              return (
                <button
                  key={preset.key}
                  type="button"
                  onClick={() => handleSelectRatio(preset)}
                  className={[
                    "rounded-xl border px-2.5 py-2 text-center text-xs font-semibold transition",
                    active
                      ? "border-zinc-900 bg-zinc-900 text-white"
                      : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                  ].join(" ")}
                >
                  <div>{preset.label}</div>
                  <div
                    className={`mt-0.5 text-[11px] font-normal ${active ? "text-zinc-300" : "text-zinc-400"}`}
                  >
                    {preset.sub}
                  </div>
                </button>
              );
            })}
          </div>

          {ratioKey === "custom" && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl bg-zinc-50 px-3 py-2.5 text-xs">
              <span className="font-semibold text-zinc-600">가로</span>
              <input
                type="number"
                value={customW}
                min={300}
                max={3000}
                onChange={(e) => setCustomW(e.target.value)}
                className="w-20 rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-center text-sm"
              />
              <span>×</span>
              <span className="font-semibold text-zinc-600">세로</span>
              <input
                type="number"
                value={customH}
                min={300}
                max={4000}
                onChange={(e) => setCustomH(e.target.value)}
                className="w-20 rounded-lg border border-zinc-200 bg-white px-2 py-1.5 text-center text-sm"
              />
              <span className="text-zinc-500">px</span>
              <button
                type="button"
                onClick={handleApplyCustomSize}
                className="rounded-lg bg-zinc-900 px-3 py-1.5 font-semibold text-white hover:bg-zinc-700"
              >
                적용
              </button>
            </div>
          )}

          {/* Photo Zoom / Offset */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-700">
            <label className="flex items-center gap-2">
              <span className="font-semibold">🔍 사진 확대</span>
              <input
                type="range"
                min={100}
                max={200}
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="w-24 accent-amber-500"
              />
              <span className="w-9 font-mono text-[11px] text-zinc-500">
                {zoom}%
              </span>
            </label>
            <label className="flex items-center gap-2">
              <span className="font-semibold">↕️ 사진 상하</span>
              <input
                type="range"
                min={-50}
                max={50}
                value={offsetY}
                onChange={(e) => setOffsetY(Number(e.target.value))}
                className="w-24 accent-amber-500"
              />
            </label>
            <button
              type="button"
              onClick={() => {
                setZoom(100);
                setOffsetY(0);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1 text-xs font-semibold text-zinc-600 hover:bg-zinc-100"
            >
              <RotateCcw className="h-3 w-3" />
              초기화
            </button>
          </div>
        </section>

        {/* 3-1. Basic Confetti */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold text-zinc-500">3-1. 기본 컨페티 4종</h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {BASIC_THEMES.map((item) => {
              const active = theme === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTheme(item.key)}
                  className={[
                    "rounded-xl border px-2 py-2 text-xs font-semibold transition",
                    active
                      ? "border-[#f0d500] bg-[#fee500] text-[#191919]"
                      : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* 3-2. Chubby Themes */}
        <section className="space-y-2">
          <h2 className="text-xs font-bold text-zinc-500">
            3-2. 살이 뚠뚠 볼이 통통 5종
          </h2>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {CHUBBY_THEMES.map((item) => {
              const active = theme === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTheme(item.key)}
                  className={[
                    "rounded-xl border px-2 py-2 text-xs font-semibold transition",
                    active
                      ? "border-[#ff9ebb] bg-[#ffe0e9] text-[#9e2a4b]"
                      : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50",
                  ].join(" ")}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Caption & Fonts */}
        <section className="space-y-3">
          <h2 className="text-xs font-bold text-zinc-500">
            4. 문구 &amp; 예쁜 폰트 꾸미기
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <input
              type="text"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="하단 문구 (비워두면 그림만)"
              className="min-w-[200px] flex-1 rounded-xl border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setSeed(Math.floor(Math.random() * 100000) + 1)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-700 transition hover:bg-zinc-50"
            >
              <Shuffle className="h-3.5 w-3.5" />
              🎲 컨페티 새로 배치
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CAPTION_PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                onClick={() => setCaption(preset.value)}
                className="rounded-full border border-[#ffd6e2] bg-[#fff5f8] px-3 py-1 text-xs font-medium text-[#b54566] transition hover:brightness-95"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {(Object.values(FONTS) as FontMeta[]).map((f) => {
              const active = fontKey === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFontKey(f.key)}
                  style={{ fontFamily: f.family }}
                  className={[
                    "rounded-xl border px-2 py-2 text-center transition",
                    f.previewClass ?? "text-sm",
                    active
                      ? "border-[#74b9ff] bg-[#eef6ff] text-[#155fa0]"
                      : "border-zinc-200 bg-white text-zinc-800 hover:bg-zinc-50",
                  ].join(" ")}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-zinc-50 px-3.5 py-2.5 text-xs text-zinc-700">
            <label className="flex items-center gap-2">
              <span className="font-semibold">Aa 크기</span>
              <input
                type="range"
                min={16}
                max={36}
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="w-24 accent-amber-500"
              />
            </label>

            <div className="flex items-center gap-1.5">
              <span className="font-semibold">🎨 색</span>
              {TEXT_COLORS.map((color) => {
                const active = fontColor === color.hex;
                return (
                  <button
                    key={color.hex}
                    type="button"
                    title={color.title}
                    aria-label={color.title}
                    onClick={() => setFontColor(color.hex)}
                    style={{ backgroundColor: color.hex }}
                    className={[
                      "h-6 w-6 rounded-full border-2 border-white transition",
                      active
                        ? "scale-110 ring-2 ring-zinc-900"
                        : "ring-1 ring-zinc-300",
                    ].join(" ")}
                  />
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                setCaptionStyle((prev) =>
                  prev === "sticker" ? "pill" : "sticker",
                )
              }
              className="inline-flex items-center gap-1 rounded-lg border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100"
            >
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              {captionStyle === "sticker"
                ? "스타일: 스티커 테두리"
                : "스타일: 흰색 캡슐 배경"}
            </button>
          </div>
        </section>
      </div>

      {/* Right: Sticky Live Canvas Preview */}
      <div className="lg:sticky lg:top-20 lg:col-span-5">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-amber-400/25 bg-[#0c0c14]/90 p-5 shadow-[0_0_40px_-14px_rgba(245,158,11,0.3)] backdrop-blur-xl">
          <div className="flex w-full items-center justify-between font-mono text-[11px] text-zinc-400">
            <span className="text-amber-300">LIVE CANVAS PREVIEW</span>
            <span>
              {canvasW} × {canvasH} px
            </span>
          </div>

          <canvas
            ref={canvasRef}
            width={1080}
            height={1350}
            className="max-h-[540px] w-auto max-w-full rounded-xl shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
          />

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-yellow-300 via-amber-400 to-orange-500 px-5 py-3.5 font-mono text-xs font-bold tracking-wider text-zinc-950 shadow-[0_0_32px_-8px_rgba(245,158,11,0.8)] transition hover:scale-[1.01]"
          >
            <Download className="h-4 w-4" />
            이미지 저장 ({canvasW}×{canvasH})
          </button>
        </div>
      </div>
    </div>
  );
}
