/**
 * Canvas drawing primitives for the Kakao Confetti Frame tool.
 * 컨페티 프레임 툴과 프로젝트 카드 미리보기가 함께 사용하는 순수 캔버스 그리기 로직입니다.
 */

export type ThemeKey =
  | "pastel"
  | "gold"
  | "vivid"
  | "heart"
  | "peach"
  | "bear"
  | "cloud"
  | "mallow"
  | "jjinppang";

export const BASIC_THEMES: { key: ThemeKey; label: string }[] = [
  { key: "pastel", label: "1. 파스텔 팝" },
  { key: "gold", label: "2. 골드 파티" },
  { key: "vivid", label: "3. 비비드 리본" },
  { key: "heart", label: "4. 미니멀 하트" },
];

export const CHUBBY_THEMES: { key: ThemeKey; label: string }[] = [
  { key: "peach", label: "5. 복숭아 모찌" },
  { key: "bear", label: "6. 포동 곰돌이" },
  { key: "cloud", label: "7. 몽글 구름" },
  { key: "mallow", label: "8. 마시멜로" },
  { key: "jjinppang", label: "9. 따끈 찐빵🤍" },
];

export const BG_MAP: Record<ThemeKey, string> = {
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

export function createRandom(initialSeed: number) {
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
  size: number
) {
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(x, y + topCurveHeight);
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + topCurveHeight);
  ctx.bezierCurveTo(
    x - size / 2,
    y + (size + topCurveHeight) / 2,
    x,
    y + (size + topCurveHeight) / 1.2,
    x,
    y + size
  );
  ctx.bezierCurveTo(
    x,
    y + (size + topCurveHeight) / 1.2,
    x + size / 2,
    y + (size + topCurveHeight) / 2,
    x + size / 2,
    y + topCurveHeight
  );
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

function drawStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  spikes: number,
  outerRadius: number,
  innerRadius: number
) {
  let rot = (Math.PI / 2) * 3;
  const step = Math.PI / spikes;
  ctx.beginPath();
  ctx.moveTo(cx, cy - outerRadius);
  for (let i = 0; i < spikes; i++) {
    ctx.lineTo(
      cx + Math.cos(rot) * outerRadius,
      cy + Math.sin(rot) * outerRadius
    );
    rot += step;
    ctx.lineTo(
      cx + Math.cos(rot) * innerRadius,
      cy + Math.sin(rot) * innerRadius
    );
    rot += step;
  }
  ctx.closePath();
  ctx.fill();
}

export function drawPeach(ctx: CanvasRenderingContext2D, s: number) {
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

export function drawMochi(ctx: CanvasRenderingContext2D, s: number) {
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

export function drawBear(ctx: CanvasRenderingContext2D, s: number) {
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
  color: string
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
  variant: "white" | "pumpkin" | "pink"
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
  ctx.bezierCurveTo(
    s * 0.45,
    -s * 0.84,
    s * 1.05,
    -s * 0.58,
    s * 0.96,
    s * 0.26
  );
  ctx.bezierCurveTo(
    s * 0.92,
    s * 0.62,
    -s * 0.92,
    s * 0.62,
    -s * 0.96,
    s * 0.26
  );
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
  drawItemFn: (index: number) => void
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

export function drawFullConfetti(
  ctx: CanvasRenderingContext2D,
  canvasW: number,
  canvasH: number,
  theme: ThemeKey,
  rand: () => number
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
        bubbleColors[Math.floor(rand() * bubbleColors.length)]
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
          bubbleColors[Math.floor(rand() * bubbleColors.length)]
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
          mallowColors[Math.floor(rand() * mallowColors.length)]
        );
      else
        drawCandy(
          ctx,
          s * 0.95,
          candyColors[Math.floor(rand() * candyColors.length)]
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

export function drawCroppedPhoto(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  dx: number,
  dy: number,
  dw: number,
  dh: number,
  zoom: number,
  offsetYPercent: number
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
