import * as THREE from "three";

export interface TextureBundle {
  stuccoMap: THREE.CanvasTexture;
  stuccoBump: THREE.CanvasTexture;
  creamStuccoMap: THREE.CanvasTexture;
  concreteMap: THREE.CanvasTexture;
  concreteBump: THREE.CanvasTexture;
  stoneMap: THREE.CanvasTexture;
  stoneBump: THREE.CanvasTexture;
  brickMap: THREE.CanvasTexture;
  brickBump: THREE.CanvasTexture;
  timberMap: THREE.CanvasTexture;
  timberBump: THREE.CanvasTexture;
  terracottaMap: THREE.CanvasTexture;
  terracottaBump: THREE.CanvasTexture;
  paverMap: THREE.CanvasTexture;
  paverBump: THREE.CanvasTexture;
  grassMap: THREE.CanvasTexture;
  windowMap: THREE.CanvasTexture;
  dispose: () => void;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  return [canvas, ctx];
}

function seededRandom(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function toTexture(
  canvas: HTMLCanvasElement,
  repeatX: number,
  repeatY: number,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 4;
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function buildStuccoPair(
  baseRgb: [number, number, number],
  seed: number,
  repeat = 2
): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const [cCol, ctxCol] = makeCanvas(size, size);
  const [cBmp, ctxBmp] = makeCanvas(size, size);
  const rand = seededRandom(seed);

  ctxCol.fillStyle = `rgb(${baseRgb[0]},${baseRgb[1]},${baseRgb[2]})`;
  ctxCol.fillRect(0, 0, size, size);
  ctxBmp.fillStyle = "rgb(128,128,128)";
  ctxBmp.fillRect(0, 0, size, size);

  // Subtle trowel clouds
  for (let i = 0; i < 42; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 18 + rand() * 44;
    const d = (rand() - 0.5) * 14;
    const gCol = ctxCol.createRadialGradient(x, y, 0, x, y, r);
    gCol.addColorStop(0, `rgba(${baseRgb[0] + d},${baseRgb[1] + d},${baseRgb[2] + d},0.16)`);
    gCol.addColorStop(1, "rgba(0,0,0,0)");
    ctxCol.fillStyle = gCol;
    ctxCol.beginPath();
    ctxCol.arc(x, y, r, 0, Math.PI * 2);
    ctxCol.fill();
  }

  // Fine mineral grain
  for (let i = 0; i < 5500; i++) {
    const x = Math.floor(rand() * size);
    const y = Math.floor(rand() * size);
    const delta = (rand() - 0.5) * 16;
    ctxCol.fillStyle = `rgba(${delta > 0 ? 255 : 0},${delta > 0 ? 255 : 0},${delta > 0 ? 255 : 0},${Math.abs(delta) / 170})`;
    ctxCol.fillRect(x, y, 2, 2);

    const b = Math.max(0, Math.min(255, Math.round(128 + delta * 3.2)));
    ctxBmp.fillStyle = `rgb(${b},${b},${b})`;
    ctxBmp.fillRect(x, y, 2, 2);
  }

  return {
    map: toTexture(cCol, repeat, repeat, true),
    bump: toTexture(cBmp, repeat, repeat, false),
  };
}

function buildStoneCladdingPair(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cBmp, ctxBmp] = makeCanvas(w, h);
  const rand = seededRandom(4109);

  // Mortar base
  ctxCol.fillStyle = "#56514b";
  ctxCol.fillRect(0, 0, w, h);
  ctxBmp.fillStyle = "#222222";
  ctxBmp.fillRect(0, 0, w, h);

  const rows = 14;
  const rowH = h / rows;

  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    let x = -((r % 3) * 48);
    while (x < w) {
      const bw = 54 + rand() * 88;
      const gap = 3.5;
      const tone = 108 + Math.round((rand() - 0.5) * 44);
      const warm = Math.round((rand() - 0.35) * 14);
      const cr = Math.min(200, Math.max(70, tone + warm));
      const cg = Math.min(195, Math.max(66, tone + Math.round(warm * 0.45)));
      const cb = Math.min(185, Math.max(60, tone - Math.round(warm * 0.5)));

      ctxCol.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctxCol.fillRect(x + gap, y + gap, bw - gap * 2, rowH - gap * 2);

      // Subtle bevel highlight & shadow per stone
      ctxCol.fillStyle = "rgba(255,250,240,0.08)";
      ctxCol.fillRect(x + gap, y + gap, bw - gap * 2, 4);
      ctxCol.fillStyle = "rgba(0,0,0,0.14)";
      ctxCol.fillRect(x + gap, y + rowH - gap - 4, bw - gap * 2, 4);

      const bv = Math.round(145 + rand() * 85);
      ctxBmp.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxBmp.fillRect(x + gap, y + gap, bw - gap * 2, rowH - gap * 2);

      // Micro speckles inside each block
      for (let s = 0; s < 26; s++) {
        const sx = x + gap + rand() * Math.max(2, bw - gap * 2);
        const sy = y + gap + rand() * (rowH - gap * 2);
        ctxCol.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.08)";
        ctxCol.fillRect(sx, sy, 3 + rand() * 5, 2);
      }
      x += bw;
    }
  }

  return {
    map: toTexture(cCol, 2, 2, true),
    bump: toTexture(cBmp, 2, 2, false),
  };
}

function buildBrickPair(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cBmp, ctxBmp] = makeCanvas(w, h);
  const rand = seededRandom(8821);

  ctxCol.fillStyle = "#b5aba0";
  ctxCol.fillRect(0, 0, w, h);
  ctxBmp.fillStyle = "#262626";
  ctxBmp.fillRect(0, 0, w, h);

  const rows = 16;
  const cols = 6;
  const rowH = h / rows;
  const brickW = w / cols;
  const gap = 4;

  for (let r = 0; r < rows; r++) {
    const offset = r % 2 === 0 ? 0 : -brickW / 2;
    for (let c = -1; c <= cols; c++) {
      const bx = c * brickW + offset;
      const by = r * rowH;
      const cr = 164 + Math.round((rand() - 0.5) * 44);
      const cg = 84 + Math.round((rand() - 0.5) * 28);
      const cb = 52 + Math.round((rand() - 0.5) * 20);

      ctxCol.fillStyle = `rgb(${cr},${cg},${cb})`;
      ctxCol.fillRect(bx + gap, by + gap, brickW - gap * 2, rowH - gap * 2);

      // Subtle kiln burn variation
      if (rand() > 0.65) {
        ctxCol.fillStyle = "rgba(38,20,14,0.16)";
        ctxCol.fillRect(bx + gap, by + gap, brickW - gap * 2, rowH - gap * 2);
      }

      const bv = Math.round(150 + rand() * 80);
      ctxBmp.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxBmp.fillRect(bx + gap, by + gap, brickW - gap * 2, rowH - gap * 2);
    }
  }

  return {
    map: toTexture(cCol, 2, 2, true),
    bump: toTexture(cBmp, 2, 2, false),
  };
}

function buildTimberPair(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 512;
  const h = 512;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cBmp, ctxBmp] = makeCanvas(w, h);
  const rand = seededRandom(5513);

  const slats = 10;
  const slatW = w / slats;

  for (let i = 0; i < slats; i++) {
    const x = i * slatW;
    const tone = Math.round((rand() - 0.5) * 26);
    ctxCol.fillStyle = `rgb(${144 + tone},${82 + Math.round(tone * 0.6)},${42 + Math.round(tone * 0.35)})`;
    ctxCol.fillRect(x, 0, slatW - 4, h);

    // Shadow groove between timber slats
    ctxCol.fillStyle = "#331a0d";
    ctxCol.fillRect(x + slatW - 4, 0, 4, h);

    ctxBmp.fillStyle = "#cfcfcf";
    ctxBmp.fillRect(x, 0, slatW - 4, h);
    ctxBmp.fillStyle = "#1c1c1c";
    ctxBmp.fillRect(x + slatW - 4, 0, 4, h);

    // Longitudinal wood grain streaks
    for (let g = 0; g < 16; g++) {
      const gx = x + rand() * (slatW - 6);
      ctxCol.fillStyle = rand() > 0.5 ? "rgba(65,30,10,0.18)" : "rgba(220,165,110,0.1)";
      ctxCol.fillRect(gx, 0, 1 + rand() * 2.5, h);
    }
  }

  return {
    map: toTexture(cCol, 2, 2, true),
    bump: toTexture(cBmp, 2, 2, false),
  };
}

function buildTerracottaTilePair(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const w = 256;
  const h = 256;
  const [cCol, ctxCol] = makeCanvas(w, h);
  const [cBmp, ctxBmp] = makeCanvas(w, h);

  const cols = 8;
  const colW = w / cols;
  for (let c = 0; c < cols; c++) {
    const x = c * colW;
    const grad = ctxCol.createLinearGradient(x, 0, x + colW, 0);
    grad.addColorStop(0, "#7c2d18");
    grad.addColorStop(0.35, "#b94a2b");
    grad.addColorStop(0.65, "#cb5936");
    grad.addColorStop(1, "#6c2312");
    ctxCol.fillStyle = grad;
    ctxCol.fillRect(x, 0, colW, h);

    const bGrad = ctxBmp.createLinearGradient(x, 0, x + colW, 0);
    bGrad.addColorStop(0, "#303030");
    bGrad.addColorStop(0.5, "#f0f0f0");
    bGrad.addColorStop(1, "#303030");
    ctxBmp.fillStyle = bGrad;
    ctxBmp.fillRect(x, 0, colW, h);
  }

  // Horizontal lap lines
  for (let y = 0; y < h; y += 32) {
    ctxCol.fillStyle = "rgba(40,12,6,0.32)";
    ctxCol.fillRect(0, y, w, 3);
    ctxBmp.fillStyle = "#222222";
    ctxBmp.fillRect(0, y, w, 3);
  }

  return {
    map: toTexture(cCol, 2, 2, true),
    bump: toTexture(cBmp, 2, 2, false),
  };
}

function buildPaverPair(): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture } {
  const size = 256;
  const [cCol, ctxCol] = makeCanvas(size, size);
  const [cBmp, ctxBmp] = makeCanvas(size, size);
  const rand = seededRandom(9907);

  ctxCol.fillStyle = "#2b3036";
  ctxCol.fillRect(0, 0, size, size);
  ctxBmp.fillStyle = "#1f1f1f";
  ctxBmp.fillRect(0, 0, size, size);

  const cells = 4;
  const step = size / cells;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const tone = 68 + Math.round((rand() - 0.5) * 18);
      ctxCol.fillStyle = `rgb(${tone},${tone + 2},${tone + 5})`;
      ctxCol.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
      ctxBmp.fillStyle = `rgb(${155 + Math.round(rand() * 35)},165,165)`;
      ctxBmp.fillRect(c * step + 2, r * step + 2, step - 4, step - 4);
    }
  }

  return {
    map: toTexture(cCol, 6, 6, true),
    bump: toTexture(cBmp, 6, 6, false),
  };
}

function buildGrassTexture(): THREE.CanvasTexture {
  const size = 256;
  const [c, ctx] = makeCanvas(size, size);
  const rand = seededRandom(3017);

  ctx.fillStyle = "#355628";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 6500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const g = 78 + Math.round(rand() * 58);
    ctx.fillStyle = `rgb(${Math.round(g * 0.58)},${g},${Math.round(g * 0.42)})`;
    ctx.fillRect(x, y, 2, 3);
  }
  return toTexture(c, 3, 3, true);
}

function buildWindowInteriorTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 256;
  const [c, ctx] = makeCanvas(w, h);

  // Subtle architectural glass sky-to-warm-interior reflection
  const grad = ctx.createLinearGradient(0, 0, w * 0.65, h);
  grad.addColorStop(0, "#46627a");
  grad.addColorStop(0.32, "#243544");
  grad.addColorStop(0.68, "#1b242c");
  grad.addColorStop(1, "#3b2c1e");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // Soft warm ambient glow deep inside room
  const warm = ctx.createRadialGradient(w * 0.5, h * 0.68, 8, w * 0.5, h * 0.68, w * 0.55);
  warm.addColorStop(0, "rgba(255,212,148,0.42)");
  warm.addColorStop(0.45, "rgba(218,162,92,0.14)");
  warm.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, w, h);

  // Subtle sheer drapery folds
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  ctx.fillRect(0, 0, w * 0.14, h);
  ctx.fillRect(w * 0.86, 0, w * 0.14, h);

  // Crisp diagonal specular reflection streak
  ctx.fillStyle = "rgba(215,235,255,0.11)";
  ctx.beginPath();
  ctx.moveTo(w * 0.12, 0);
  ctx.lineTo(w * 0.34, 0);
  ctx.lineTo(w * 0.1, h);
  ctx.lineTo(-w * 0.04, h);
  ctx.closePath();
  ctx.fill();

  return toTexture(c, 1, 1, true);
}

export function createPlatinumTextures(): TextureBundle {
  const stucco = buildStuccoPair([242, 242, 239], 101, 2);
  const cream = buildStuccoPair([228, 220, 198], 202, 2);
  const concrete = buildStuccoPair([58, 64, 72], 303, 2);
  const stone = buildStoneCladdingPair();
  const brick = buildBrickPair();
  const timber = buildTimberPair();
  const terracotta = buildTerracottaTilePair();
  const paver = buildPaverPair();
  const grassMap = buildGrassTexture();
  const windowMap = buildWindowInteriorTexture();

  const all: THREE.Texture[] = [
    stucco.map,
    stucco.bump,
    cream.map,
    concrete.map,
    concrete.bump,
    stone.map,
    stone.bump,
    brick.map,
    brick.bump,
    timber.map,
    timber.bump,
    terracotta.map,
    terracotta.bump,
    paver.map,
    paver.bump,
    grassMap,
    windowMap,
  ];

  return {
    stuccoMap: stucco.map,
    stuccoBump: stucco.bump,
    creamStuccoMap: cream.map,
    concreteMap: concrete.map,
    concreteBump: concrete.bump,
    stoneMap: stone.map,
    stoneBump: stone.bump,
    brickMap: brick.map,
    brickBump: brick.bump,
    timberMap: timber.map,
    timberBump: timber.bump,
    terracottaMap: terracotta.map,
    terracottaBump: terracotta.bump,
    paverMap: paver.map,
    paverBump: paver.bump,
    grassMap,
    windowMap,
    dispose: () => all.forEach((t) => t.dispose()),
  };
}
