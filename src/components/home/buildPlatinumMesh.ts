import * as THREE from "three";
import { createPlatinumTextures, type TextureBundle } from "./platinumTextures";

interface Materials {
  whiteStucco: THREE.MeshStandardMaterial;
  warmCream: THREE.MeshStandardMaterial;
  charcoal: THREE.MeshStandardMaterial;
  metalDark: THREE.MeshStandardMaterial;
  teal: THREE.MeshStandardMaterial;
  timber: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  brick: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  bronze: THREE.MeshStandardMaterial;
  steel: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  darkWindow: THREE.MeshStandardMaterial;
  hedge: THREE.MeshStandardMaterial;
  hedgeLight: THREE.MeshStandardMaterial;
  bark: THREE.MeshStandardMaterial;
  roofDark: THREE.MeshStandardMaterial;
  paver: THREE.MeshStandardMaterial;
  lawn: THREE.MeshStandardMaterial;
  warmLight: THREE.MeshStandardMaterial;
}

function createMaterials(tex: TextureBundle): Materials {
  return {
    whiteStucco: new THREE.MeshStandardMaterial({
      color: "#f4f3ef",
      map: tex.stuccoMap,
      bumpMap: tex.stuccoBump,
      bumpScale: 0.018,
      roughness: 0.82,
      metalness: 0.02,
    }),
    warmCream: new THREE.MeshStandardMaterial({
      color: "#ebe3d0",
      map: tex.creamStuccoMap,
      bumpMap: tex.stuccoBump,
      bumpScale: 0.02,
      roughness: 0.84,
      metalness: 0.02,
    }),
    charcoal: new THREE.MeshStandardMaterial({
      color: "#3d444d",
      map: tex.concreteMap,
      bumpMap: tex.concreteBump,
      bumpScale: 0.022,
      roughness: 0.72,
      metalness: 0.08,
    }),
    metalDark: new THREE.MeshStandardMaterial({
      color: "#1e242b",
      roughness: 0.36,
      metalness: 0.72,
    }),
    teal: new THREE.MeshStandardMaterial({
      color: "#2b7380",
      bumpMap: tex.stuccoBump,
      bumpScale: 0.012,
      roughness: 0.62,
      metalness: 0.06,
    }),
    timber: new THREE.MeshStandardMaterial({
      color: "#b47145",
      map: tex.timberMap,
      bumpMap: tex.timberBump,
      bumpScale: 0.036,
      roughness: 0.62,
      metalness: 0.04,
    }),
    stone: new THREE.MeshStandardMaterial({
      color: "#b8b1a7",
      map: tex.stoneMap,
      bumpMap: tex.stoneBump,
      bumpScale: 0.055,
      roughness: 0.88,
      metalness: 0.04,
    }),
    brick: new THREE.MeshStandardMaterial({
      color: "#c87752",
      map: tex.brickMap,
      bumpMap: tex.brickBump,
      bumpScale: 0.045,
      roughness: 0.86,
      metalness: 0.03,
    }),
    terracotta: new THREE.MeshStandardMaterial({
      color: "#c95b38",
      map: tex.terracottaMap,
      bumpMap: tex.terracottaBump,
      bumpScale: 0.055,
      roughness: 0.72,
      metalness: 0.04,
    }),
    bronze: new THREE.MeshStandardMaterial({
      color: "#C49A62",
      metalness: 0.78,
      roughness: 0.32,
    }),
    steel: new THREE.MeshStandardMaterial({
      color: "#c7ced6",
      metalness: 0.85,
      roughness: 0.25,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#b9d7e6",
      transparent: true,
      opacity: 0.38,
      roughness: 0.08,
      metalness: 0.12,
      reflectivity: 0.9,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    }),
    darkWindow: new THREE.MeshStandardMaterial({
      color: "#e6f0f5",
      map: tex.windowMap,
      emissive: "#ffb86b",
      emissiveMap: tex.windowMap,
      emissiveIntensity: 0.28,
      roughness: 0.14,
      metalness: 0.65,
    }),
    hedge: new THREE.MeshStandardMaterial({
      color: "#365f27",
      roughness: 0.92,
    }),
    hedgeLight: new THREE.MeshStandardMaterial({
      color: "#4a7a34",
      roughness: 0.88,
    }),
    bark: new THREE.MeshStandardMaterial({
      color: "#4d3828",
      roughness: 0.94,
    }),
    roofDark: new THREE.MeshStandardMaterial({
      color: "#2b333c",
      map: tex.concreteMap,
      bumpMap: tex.concreteBump,
      bumpScale: 0.025,
      roughness: 0.86,
      metalness: 0.05,
    }),
    paver: new THREE.MeshStandardMaterial({
      color: "#6b7075",
      map: tex.paverMap,
      bumpMap: tex.paverBump,
      bumpScale: 0.03,
      roughness: 0.85,
      metalness: 0.05,
    }),
    lawn: new THREE.MeshStandardMaterial({
      color: "#5f8c46",
      map: tex.grassMap,
      roughness: 0.95,
      metalness: 0.0,
    }),
    warmLight: new THREE.MeshStandardMaterial({
      color: "#fff0cc",
      emissive: "#ffbe6b",
      emissiveIntensity: 1.35,
      roughness: 0.2,
    }),
  };
}

function box(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number
): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

function addGlassBalustrade(
  group: THREE.Group,
  mats: Materials,
  width: number,
  height: number,
  x: number,
  y: number,
  z: number,
  rotY = 0
) {
  const bg = new THREE.Group();
  bg.position.set(x, y, z);
  bg.rotation.y = rotY;

  // Tempered glass panel
  bg.add(box(width - 0.04, height - 0.05, 0.03, mats.glass, 0, height / 2, 0));

  // Brushed stainless/bronze top handrail
  bg.add(box(width + 0.02, 0.045, 0.06, mats.metalDark, 0, height, 0));

  // Vertical spigot posts
  const postCount = Math.max(2, Math.round(width / 0.85) + 1);
  for (let i = 0; i < postCount; i++) {
    const px = -width / 2 + (width / (postCount - 1)) * i;
    bg.add(box(0.038, height, 0.042, mats.steel, px, height / 2, 0));
    bg.add(box(0.075, 0.03, 0.075, mats.metalDark, px, 0.015, 0));
  }

  group.add(bg);
}

function addWindowWithChajja(
  group: THREE.Group,
  mats: Materials,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  rotY = 0
) {
  const wg = new THREE.Group();
  wg.position.set(x, y, z);
  wg.rotation.y = rotY;

  // Outer architectural timber/charcoal casing
  wg.add(box(w + 0.14, h + 0.12, 0.09, mats.metalDark, 0, 0, 0.025));
  // Recessed interior-lit reflective glazing
  wg.add(box(w, h, 0.05, mats.darkWindow, 0, 0, 0.05));
  // Crisp center vertical mullion + slim transom
  wg.add(box(0.032, h, 0.06, mats.metalDark, 0, 0, 0.062));
  if (h > 0.56) {
    wg.add(box(w, 0.028, 0.06, mats.metalDark, 0, h * 0.16, 0.062));
  }
  // Projecting stone sill
  wg.add(box(w + 0.2, 0.05, 0.18, mats.stone, 0, -h / 2 - 0.045, 0.08));
  // Architectural overhanging chajja + warm recessed soffit strip
  wg.add(box(w + 0.26, 0.065, 0.26, mats.whiteStucco, 0, h / 2 + 0.07, 0.125));
  wg.add(box(w + 0.08, 0.018, 0.03, mats.warmLight, 0, h / 2 + 0.034, 0.18));

  group.add(wg);
}

function addDoorWithSteps(
  group: THREE.Group,
  mats: Materials,
  x: number,
  y: number,
  z: number,
  w = 0.68,
  h = 1.05,
  rotY = 0
) {
  const dg = new THREE.Group();
  dg.position.set(x, y, z);
  dg.rotation.y = rotY;

  // Outer surround frame
  dg.add(box(w + 0.16, h + 0.1, 0.12, mats.metalDark, 0, h / 2 + 0.05, 0.02));
  // Teak door leaf + horizontal recessed architectural grooves
  dg.add(box(w, h, 0.08, mats.timber, 0, h / 2, 0.05));
  for (let i = 1; i <= 4; i++) {
    dg.add(box(w - 0.08, 0.018, 0.095, mats.metalDark, 0, (h / 5) * i, 0.054));
  }
  // Long modern bronze pull handle
  dg.add(box(0.032, 0.42, 0.04, mats.bronze, w * 0.34, h * 0.48, 0.115));
  // Flanking up/down warm sconces
  dg.add(box(0.065, 0.15, 0.07, mats.metalDark, -w * 0.66, h * 0.72, 0.06));
  dg.add(box(0.05, 0.03, 0.05, mats.warmLight, -w * 0.66, h * 0.8, 0.07));
  dg.add(box(0.05, 0.03, 0.05, mats.warmLight, -w * 0.66, h * 0.64, 0.07));
  // Stepped granite entry plinth
  dg.add(box(w + 0.42, 0.08, 0.44, mats.stone, 0, 0.04, 0.24));
  dg.add(box(w + 0.56, 0.06, 0.24, mats.charcoal, 0, 0.03, 0.54));

  group.add(dg);
}

function addArchitecturalTree(
  group: THREE.Group,
  mats: Materials,
  x: number,
  y: number,
  z: number,
  scale = 1
) {
  const tg = new THREE.Group();
  tg.position.set(x, y, z);
  tg.scale.setScalar(scale);

  // Tapered trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.062, 0.72, 8),
    mats.bark
  );
  trunk.position.y = 0.36;
  trunk.castShadow = true;
  tg.add(trunk);

  // Multi-layered stylized architectural canopy
  const clusters: Array<[number, number, number, number, THREE.Material]> = [
    [0, 0.86, 0, 0.32, mats.hedge],
    [-0.18, 0.78, 0.1, 0.22, mats.hedgeLight],
    [0.19, 0.82, -0.08, 0.23, mats.hedgeLight],
    [0.04, 1.04, 0.06, 0.21, mats.hedgeLight],
  ];
  clusters.forEach(([cx, cy, cz, r, mat]) => {
    const sphere = new THREE.Mesh(new THREE.IcosahedronGeometry(r, 1), mat);
    sphere.position.set(cx, cy, cz);
    sphere.castShadow = true;
    sphere.receiveShadow = true;
    tg.add(sphere);
  });

  group.add(tg);
}

function addShrubRow(
  group: THREE.Group,
  mats: Materials,
  x: number,
  y: number,
  z: number,
  count: number,
  dx: number,
  dz: number
) {
  for (let i = 0; i < count; i++) {
    const r = 0.12 + (i % 2) * 0.035;
    const bush = new THREE.Mesh(
      new THREE.IcosahedronGeometry(r, 1),
      i % 2 === 0 ? mats.hedge : mats.hedgeLight
    );
    bush.position.set(x + i * dx, y + r * 0.82, z + i * dz);
    bush.scale.set(1.1, 0.82, 1.05);
    bush.castShadow = true;
    bush.receiveShadow = true;
    group.add(bush);
  }
}

function addRoofParapet(
  group: THREE.Group,
  mats: Materials,
  w: number,
  d: number,
  baseY: number,
  zCenter = -0.2
) {
  // Waterproofed roof terrace deck
  group.add(box(w - 0.18, 0.05, d - 0.18, mats.roofDark, 0, baseY + 0.025, zCenter));

  // Perimeter parapet walls + dark coping cap strip
  const pH = 0.24;
  const pT = 0.13;
  group.add(box(w, pH, pT, mats.whiteStucco, 0, baseY + pH / 2, zCenter + d / 2 - pT / 2));
  group.add(box(w, pH, pT, mats.whiteStucco, 0, baseY + pH / 2, zCenter - d / 2 + pT / 2));
  group.add(box(pT, pH, d - pT * 2, mats.whiteStucco, -w / 2 + pT / 2, baseY + pH / 2, zCenter));
  group.add(box(pT, pH, d - pT * 2, mats.whiteStucco, w / 2 - pT / 2, baseY + pH / 2, zCenter));

  // Coping caps
  const capH = 0.038;
  group.add(box(w + 0.06, capH, pT + 0.05, mats.charcoal, 0, baseY + pH + capH / 2, zCenter + d / 2 - pT / 2));
  group.add(box(w + 0.06, capH, pT + 0.05, mats.charcoal, 0, baseY + pH + capH / 2, zCenter - d / 2 + pT / 2));
  group.add(box(pT + 0.05, capH, d + 0.06, mats.charcoal, -w / 2 + pT / 2, baseY + pH + capH / 2, zCenter));
  group.add(box(pT + 0.05, capH, d + 0.06, mats.charcoal, w / 2 - pT / 2, baseY + pH + capH / 2, zCenter));

  // Subtle rooftop staircase mumty headroom tucked at rear-left
  const mumtyX = -w * 0.22;
  const mumtyZ = zCenter - d * 0.22;
  group.add(box(1.15, 0.72, 1.25, mats.whiteStucco, mumtyX, baseY + 0.36, mumtyZ));
  group.add(box(1.25, 0.07, 1.35, mats.charcoal, mumtyX, baseY + 0.74, mumtyZ));
  group.add(box(0.45, 0.56, 0.05, mats.metalDark, mumtyX, baseY + 0.3, mumtyZ + 0.63));

  // Overhead water tank neatly screened behind mumty
  const tank = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.26, 0.42, 14),
    mats.charcoal
  );
  tank.position.set(mumtyX + 0.92, baseY + 0.26, mumtyZ - 0.15);
  tank.castShadow = true;
  group.add(tank);

  // Subtle solar array on terrace roof
  const solarFrame = box(1.15, 0.04, 0.65, mats.metalDark, w * 0.22, baseY + 0.18, zCenter - d * 0.18);
  solarFrame.rotation.x = 0.24;
  group.add(solarFrame);
  const solarGlass = box(1.08, 0.02, 0.58, mats.darkWindow, w * 0.22, baseY + 0.205, zCenter - d * 0.18);
  solarGlass.rotation.x = 0.24;
  group.add(solarGlass);
}

function addCompoundAndGate(
  group: THREE.Group,
  mats: Materials,
  siteW: number,
  siteD: number,
  gateLeftX: number,
  gateW: number
) {
  const halfW = siteW / 2;
  const halfD = siteD / 2;
  const wallH = 0.74;
  const wallT = 0.14;

  // Paved site base & subtle lawn borders inside compound
  group.add(box(siteW - 0.1, 0.03, siteD - 0.1, mats.paver, 0, 0.015, 0));
  group.add(box(1.35, 0.04, 1.55, mats.lawn, halfW - 0.92, 0.02, halfD - 1.05));
  group.add(box(0.75, 0.04, siteD - 1.4, mats.lawn, -halfW + 0.55, 0.02, -0.35));

  // Stepping stones leading from gate to entrance
  for (let s = 0; s < 3; s++) {
    group.add(box(0.95, 0.04, 0.34, mats.stone, gateLeftX + gateW * 0.5, 0.022, halfD - 0.42 - s * 0.48));
  }

  // Side & rear perimeter compound walls + coping caps
  group.add(box(wallT, wallH, siteD, mats.whiteStucco, -halfW, wallH / 2, 0));
  group.add(box(wallT, wallH, siteD, mats.whiteStucco, halfW, wallH / 2, 0));
  group.add(box(siteW - wallT * 2, wallH, wallT, mats.whiteStucco, 0, wallH / 2, -halfD));

  group.add(box(wallT + 0.05, 0.04, siteD + 0.06, mats.charcoal, -halfW, wallH + 0.02, 0));
  group.add(box(wallT + 0.05, 0.04, siteD + 0.06, mats.charcoal, halfW, wallH + 0.02, 0));
  group.add(box(siteW + 0.06, 0.04, wallT + 0.05, mats.charcoal, 0, wallH + 0.02, -halfD));

  // Front wall segments around gate opening
  const leftSegW = gateLeftX + halfW;
  if (leftSegW > 0.1) {
    const lx = -halfW + leftSegW / 2;
    group.add(box(leftSegW, wallH + 0.08, wallT, mats.charcoal, lx, (wallH + 0.08) / 2, halfD));
    group.add(box(leftSegW + 0.04, 0.04, wallT + 0.05, mats.stone, lx, wallH + 0.1, halfD));
  }

  const rightSegX = gateLeftX + gateW;
  const rightSegW = halfW - rightSegX;
  if (rightSegW > 0.1) {
    const cx = rightSegX + rightSegW / 2;
    group.add(box(rightSegW, wallH + 0.1, wallT, mats.whiteStucco, cx, (wallH + 0.1) / 2, halfD));
    group.add(box(rightSegW + 0.04, 0.04, wallT + 0.05, mats.charcoal, cx, wallH + 0.12, halfD));
    group.add(box(Math.min(1.3, rightSegW * 0.72), 0.52, 0.18, mats.timber, cx - 0.06, 0.44, halfD + 0.02));
    for (let i = -1; i <= 1; i++) {
      group.add(box(0.055, 0.12, 0.05, mats.warmLight, cx - 0.06 + i * 0.28, 0.46, halfD + 0.12));
    }
  }

  // Stone gate pillars + bronze cap lamps
  [gateLeftX, gateLeftX + gateW].forEach((px) => {
    group.add(box(0.28, 0.98, 0.28, mats.stone, px, 0.49, halfD));
    group.add(box(0.34, 0.05, 0.34, mats.charcoal, px, 1.0, halfD));
    group.add(box(0.16, 0.08, 0.16, mats.warmLight, px, 1.06, halfD));
    group.add(box(0.2, 0.03, 0.2, mats.metalDark, px, 1.11, halfD));
  });

  // Steel-framed horizontal slatted timber sliding gate
  group.add(box(gateW - 0.14, 0.05, 0.07, mats.metalDark, gateLeftX + gateW / 2, 0.82, halfD));
  group.add(box(gateW - 0.14, 0.05, 0.07, mats.metalDark, gateLeftX + gateW / 2, 0.1, halfD));
  for (let s = 0; s < 6; s++) {
    const sy = 0.2 + s * 0.11;
    group.add(box(gateW - 0.16, 0.07, 0.045, mats.timber, gateLeftX + gateW / 2, sy, halfD));
  }

  // Lush landscaping: courtyard tree + perimeter shrubs
  addArchitecturalTree(group, mats, halfW - 0.72, 0.04, halfD - 0.72, 0.92);
  addShrubRow(group, mats, halfW + 0.22, 0.02, -1.2, 6, 0, 0.48);
  addShrubRow(group, mats, -halfW + 0.52, 0.02, -0.6, 4, 0, 0.45);
}

function makeRoundedStadiumShape(w: number, h: number, r: number): THREE.Shape {
  const s = new THREE.Shape();
  const hw = w / 2;
  const hh = h / 2;
  s.moveTo(-hw + r, -hh);
  s.lineTo(hw - r, -hh);
  s.absarc(hw - r, 0, hh, -Math.PI / 2, Math.PI / 2, false);
  s.lineTo(-hw + r, hh);
  s.absarc(-hw + r, 0, hh, Math.PI / 2, (Math.PI * 3) / 2, false);
  return s;
}

function buildResidence01(mats: Materials): THREE.Group {
  const g = new THREE.Group();

  g.add(box(4.6, 2.75, 4.4, mats.whiteStucco, 0, 1.375, -0.2));
  addRoofParapet(g, mats, 4.6, 4.4, 2.75, -0.2);

  g.add(box(0.14, 0.24, 3.6, mats.teal, 2.34, 2.66, -0.55));
  g.add(box(0.14, 0.24, 3.6, mats.teal, -2.34, 2.66, -0.55));

  g.add(box(1.55, 1.15, 0.65, mats.charcoal, -1.35, 2.85, 1.55));
  g.add(box(1.68, 0.14, 0.82, mats.whiteStucco, -1.35, 3.45, 1.55));
  const diag1 = box(1.3, 0.035, 0.045, mats.bronze, -1.35, 2.85, 1.9);
  diag1.rotation.z = 0.55;
  g.add(diag1);
  const diag2 = box(1.3, 0.035, 0.045, mats.bronze, -1.35, 2.85, 1.9);
  diag2.rotation.z = -0.55;
  g.add(diag2);

  g.add(box(0.92, 3.45, 1.3, mats.warmCream, 1.15, 1.725, 1.65));
  g.add(box(1.08, 0.14, 1.58, mats.whiteStucco, 1.15, 3.5, 1.72));
  addWindowWithChajja(g, mats, 1.15, 2.75, 2.3, 0.46, 0.88);
  addWindowWithChajja(g, mats, 1.15, 1.45, 2.3, 0.46, 0.98);

  const outer = makeRoundedStadiumShape(3.05, 1.18, 0.59);
  const inner = makeRoundedStadiumShape(2.77, 0.9, 0.45);
  outer.holes.push(inner);

  const frameGeo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.72,
    bevelEnabled: true,
    bevelSize: 0.035,
    bevelThickness: 0.035,
    curveSegments: 32,
  });
  const frameMesh = new THREE.Mesh(frameGeo, mats.whiteStucco);
  frameMesh.position.set(-0.72, 1.82, 1.82);
  frameMesh.castShadow = true;
  frameMesh.receiveShadow = true;
  g.add(frameMesh);

  const rimShape = makeRoundedStadiumShape(2.81, 0.94, 0.47);
  rimShape.holes.push(makeRoundedStadiumShape(2.73, 0.86, 0.43));
  const rimGeo = new THREE.ExtrudeGeometry(rimShape, {
    depth: 0.74,
    bevelEnabled: false,
    curveSegments: 32,
  });
  const rimMesh = new THREE.Mesh(rimGeo, mats.metalDark);
  rimMesh.position.set(-0.72, 1.82, 1.81);
  g.add(rimMesh);

  // Subtle warm recessed cove light under balcony soffit
  g.add(box(2.15, 0.025, 0.04, mats.warmLight, -0.72, 2.26, 2.34));

  g.add(box(2.3, 0.84, 0.14, mats.stone, -0.72, 1.82, 1.98));
  addWindowWithChajja(g, mats, -1.2, 1.86, 2.04, 0.46, 0.58);
  addWindowWithChajja(g, mats, -0.25, 1.86, 2.04, 0.46, 0.58);
  for (let l = 0; l < 5; l++) {
    g.add(box(0.055, 0.84, 0.12, mats.timber, -0.64 + l * 0.095, 1.82, 2.38));
  }
  addGlassBalustrade(g, mats, 2.26, 0.38, -0.72, 1.38, 2.48);

  g.add(box(0.58, 0.32, 0.18, mats.teal, -0.35, 2.6, 2.06));
  g.add(box(1.75, 0.2, 0.24, mats.teal, -1.15, 1.12, 2.18));
  g.add(box(0.2, 1.12, 0.24, mats.teal, -1.92, 0.56, 2.18));
  addDoorWithSteps(g, mats, -0.85, 0, 2.0, 0.66, 1.0);

  // Side & rear windows
  addWindowWithChajja(g, mats, 2.3, 2.0, -0.1, 0.62, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.3, 2.0, -1.35, 0.62, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.3, 0.82, -0.1, 0.62, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.3, 0.82, -1.35, 0.62, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, -2.3, 2.0, -0.4, 0.62, 0.5, -Math.PI / 2);
  addWindowWithChajja(g, mats, -2.3, 0.82, -0.4, 0.62, 0.5, -Math.PI / 2);
  addWindowWithChajja(g, mats, -0.9, 1.95, -2.4, 0.72, 0.52, Math.PI);
  addWindowWithChajja(g, mats, 0.9, 1.95, -2.4, 0.72, 0.52, Math.PI);

  addCompoundAndGate(g, mats, 6.2, 6.2, -1.65, 2.05);
  return g;
}

function buildResidence02(mats: Materials): THREE.Group {
  const g = new THREE.Group();
  g.add(box(4.8, 2.7, 4.2, mats.whiteStucco, 0, 1.35, -0.2));
  addRoofParapet(g, mats, 4.8, 4.2, 2.7, -0.2);

  // Tall architectural vertical fin + warm linear slit light
  g.add(box(0.24, 3.35, 1.15, mats.charcoal, 0.85, 1.675, 1.75));
  g.add(box(0.055, 2.38, 0.055, mats.warmLight, 0.99, 1.85, 2.05));

  // Upper cantilevered pergola & fluted timber soffit
  g.add(box(2.55, 0.14, 1.35, mats.charcoal, -0.65, 2.76, 1.72));
  g.add(box(2.35, 0.06, 1.15, mats.timber, -0.65, 2.66, 1.72));
  for (let i = 0; i < 7; i++) {
    g.add(box(0.075, 0.16, 1.25, mats.metalDark, -2.08 + i * 0.21, 2.55, 1.48));
  }

  // Upper balcony door, window & detailed glass balustrade
  addGlassBalustrade(g, mats, 1.95, 0.38, -0.55, 1.5, 2.26);
  addDoorWithSteps(g, mats, -0.2, 1.5, 1.88, 0.62, 0.95);
  addWindowWithChajja(g, mats, -1.1, 2.02, 1.9, 0.65, 0.55);

  // Terracotta tiled pitched portico roof over ground-floor main entrance
  g.add(box(2.18, 0.16, 1.38, mats.whiteStucco, -0.45, 1.28, 1.98));
  g.add(box(0.22, 1.28, 0.22, mats.stone, -1.38, 0.64, 2.5));
  g.add(box(0.22, 1.28, 0.22, mats.stone, 0.48, 0.64, 2.5));
  const roofCone = new THREE.Mesh(new THREE.ConeGeometry(1.48, 0.58, 4), mats.terracotta);
  roofCone.rotation.y = Math.PI / 4;
  roofCone.position.set(-0.45, 1.63, 1.98);
  roofCone.castShadow = true;
  roofCone.receiveShadow = true;
  g.add(roofCone);

  // Main ground-floor entrance door & stone bay
  addDoorWithSteps(g, mats, -0.45, 0, 1.92, 0.72, 1.05);
  g.add(box(1.25, 1.55, 0.38, mats.stone, -1.78, 0.775, 1.95));
  addWindowWithChajja(g, mats, -1.78, 0.85, 2.14, 0.58, 0.52);

  // Side & rear windows
  addWindowWithChajja(g, mats, 2.4, 2.02, 0.5, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.4, 2.02, -0.95, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.4, 0.85, 0.5, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.4, 0.85, -0.95, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, -2.4, 2.02, -0.2, 0.68, 0.52, -Math.PI / 2);
  addWindowWithChajja(g, mats, -2.4, 0.85, -0.2, 0.68, 0.52, -Math.PI / 2);
  addWindowWithChajja(g, mats, -1.0, 2.02, -2.3, 0.75, 0.52, Math.PI);
  addWindowWithChajja(g, mats, 1.0, 2.02, -2.3, 0.75, 0.52, Math.PI);

  addCompoundAndGate(g, mats, 6.2, 6.2, -1.55, 1.95);
  return g;
}

function buildResidence03(mats: Materials): THREE.Group {
  const g = new THREE.Group();
  g.add(box(5.0, 2.65, 4.2, mats.whiteStucco, 0, 1.325, -0.2));
  addRoofParapet(g, mats, 5.0, 4.2, 2.65, -0.2);

  g.add(box(0.08, 2.4, 1.6, mats.charcoal, 2.53, 1.32, -0.4));

  // Upper twin balconies with fluted timber cladding & glass balustrades
  g.add(box(2.1, 0.96, 0.14, mats.timber, 0.75, 1.95, 1.88));
  addWindowWithChajja(g, mats, 0.75, 1.95, 1.96, 1.55, 0.76);
  addWindowWithChajja(g, mats, -1.15, 1.95, 1.92, 1.38, 0.76);
  g.add(box(4.45, 0.14, 0.72, mats.whiteStucco, -0.1, 1.35, 1.96));
  addGlassBalustrade(g, mats, 4.25, 0.4, -0.1, 1.42, 2.28);

  // Carport pergola & textured exposed brick piers with stone bases
  g.add(box(3.55, 0.14, 1.38, mats.charcoal, -0.55, 1.18, 2.25));
  [-1.65, -0.55, 0.45].forEach((lx) => {
    g.add(box(0.08, 0.025, 0.08, mats.warmLight, lx, 1.1, 2.25));
  });
  [-2.15, -0.65, 0.95].forEach((px) => {
    g.add(box(0.3, 1.18, 0.3, mats.brick, px, 0.59, 2.75));
    g.add(box(0.34, 0.12, 0.34, mats.stone, px, 0.06, 2.75));
  });

  addDoorWithSteps(g, mats, 0.2, 0, 1.9, 0.72, 1.05);
  addWindowWithChajja(g, mats, -1.35, 0.75, 1.9, 0.72, 0.52);

  // Side & Rear windows
  addWindowWithChajja(g, mats, 2.5, 2.0, 0.75, 0.68, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.5, 2.0, -0.45, 0.68, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.5, 0.82, 0.75, 0.68, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, -2.5, 2.0, -0.2, 0.68, 0.5, -Math.PI / 2);
  addWindowWithChajja(g, mats, -2.5, 0.82, -0.2, 0.68, 0.5, -Math.PI / 2);
  addWindowWithChajja(g, mats, -1.0, 1.95, -2.3, 0.75, 0.52, Math.PI);
  addWindowWithChajja(g, mats, 1.0, 1.95, -2.3, 0.75, 0.52, Math.PI);

  addCompoundAndGate(g, mats, 6.2, 6.2, -2.0, 2.65);
  return g;
}

function buildResidence04(mats: Materials): THREE.Group {
  const g = new THREE.Group();

  g.add(box(4.5, 2.75, 4.3, mats.whiteStucco, 0, 1.375, -0.2));
  addRoofParapet(g, mats, 4.5, 4.3, 2.75, -0.2);

  // Stepped charcoal architectural wrap with recessed bronze accents
  g.add(box(1.36, 2.72, 4.38, mats.charcoal, -1.62, 1.36, -0.2));
  g.add(box(1.4, 0.04, 0.06, mats.bronze, -1.62, 1.38, 2.0));

  // Cantilevered upper terracotta-framed balcony box
  g.add(box(2.78, 1.25, 0.82, mats.whiteStucco, 0.52, 2.04, 1.85));
  g.add(box(2.58, 1.08, 0.86, mats.terracotta, 0.52, 2.04, 1.86));
  g.add(box(2.38, 0.92, 0.88, mats.charcoal, 0.52, 2.04, 1.87));
  addDoorWithSteps(g, mats, 0.1, 1.58, 2.28, 0.58, 0.82);
  addWindowWithChajja(g, mats, 1.02, 2.04, 2.31, 0.65, 0.52);
  addGlassBalustrade(g, mats, 2.36, 0.36, 0.52, 1.58, 2.35);

  // Roof bronze feature fin
  g.add(box(1.85, 0.44, 0.18, mats.bronze, 0.35, 3.12, 1.1));

  // Ground-floor stone porch & main entrance
  g.add(box(1.12, 1.22, 0.28, mats.stone, -0.45, 0.61, 2.04));
  addDoorWithSteps(g, mats, -0.45, 0, 2.18, 0.66, 1.02);
  addWindowWithChajja(g, mats, 1.05, 0.82, 1.96, 0.78, 0.52);

  // Side & rear windows
  addWindowWithChajja(g, mats, 2.25, 2.02, 0.45, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.25, 2.02, -0.95, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.25, 0.82, 0.45, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.25, 0.82, -0.95, 0.68, 0.52, Math.PI / 2);
  addWindowWithChajja(g, mats, -2.3, 2.02, -0.2, 0.68, 0.52, -Math.PI / 2);
  addWindowWithChajja(g, mats, -2.3, 0.82, -0.2, 0.68, 0.52, -Math.PI / 2);
  addWindowWithChajja(g, mats, -0.9, 1.95, -2.35, 0.72, 0.52, Math.PI);
  addWindowWithChajja(g, mats, 0.9, 1.95, -2.35, 0.72, 0.52, Math.PI);

  addCompoundAndGate(g, mats, 6.2, 6.2, -1.6, 2.0);
  return g;
}

function buildResidence05(mats: Materials): THREE.Group {
  const g = new THREE.Group();
  g.add(box(4.8, 1.65, 4.4, mats.whiteStucco, 0, 0.825, -0.2));
  addRoofParapet(g, mats, 4.8, 4.4, 1.65, -0.2);

  // Deep cantilevered timber portal canopy with warm recessed downlights
  g.add(box(4.2, 0.18, 1.45, mats.timber, -0.1, 1.56, 1.95));
  g.add(box(0.24, 1.56, 1.45, mats.timber, -2.08, 0.78, 1.95));
  g.add(box(0.24, 1.56, 1.45, mats.timber, 1.88, 0.78, 1.95));
  [-1.25, -0.1, 1.05].forEach((lx) => {
    g.add(box(0.08, 0.025, 0.08, mats.warmLight, lx, 1.46, 2.2));
  });

  // Main entrance door & window inside portal
  addDoorWithSteps(g, mats, -0.85, 0, 1.98, 0.68, 1.02);
  addWindowWithChajja(g, mats, 0.25, 0.78, 1.98, 0.74, 0.52);

  // Vertical warm linear light slots & stone planter with layered shrubs
  g.add(box(0.055, 1.24, 0.06, mats.warmLight, 1.15, 0.88, 2.04));
  g.add(box(0.055, 1.24, 0.06, mats.warmLight, 1.27, 0.88, 2.04));
  g.add(box(1.55, 0.35, 0.45, mats.stone, 1.0, 0.175, 2.38));
  addShrubRow(g, mats, 0.46, 0.34, 2.38, 4, 0.36, 0);

  // Side & Rear windows
  addWindowWithChajja(g, mats, 2.4, 0.9, 0.4, 0.68, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, 2.4, 0.9, -0.95, 0.68, 0.5, Math.PI / 2);
  addWindowWithChajja(g, mats, -2.4, 0.9, 0.1, 0.68, 0.5, -Math.PI / 2);
  addWindowWithChajja(g, mats, -2.4, 0.9, -1.1, 0.68, 0.5, -Math.PI / 2);
  addWindowWithChajja(g, mats, -1.0, 0.9, -2.4, 0.74, 0.5, Math.PI);
  addWindowWithChajja(g, mats, 1.0, 0.9, -2.4, 0.74, 0.5, Math.PI);

  addCompoundAndGate(g, mats, 6.2, 6.2, -1.95, 2.05);
  return g;
}

export function buildPlatinumArchitecturalModel(buildingId: string): THREE.Group {
  const textures = createPlatinumTextures();
  const mats = createMaterials(textures);

  let group: THREE.Group;
  if (buildingId === "platinum-02") group = buildResidence02(mats);
  else if (buildingId === "platinum-03") group = buildResidence03(mats);
  else if (buildingId === "platinum-04") group = buildResidence04(mats);
  else if (buildingId === "platinum-05") group = buildResidence05(mats);
  else group = buildResidence01(mats);

  group.userData.disposeTextures = () => textures.dispose();
  return group;
}
