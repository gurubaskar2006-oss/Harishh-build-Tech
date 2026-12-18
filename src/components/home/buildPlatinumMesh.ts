import * as THREE from "three";

interface Materials {
  whiteStucco: THREE.MeshStandardMaterial;
  warmCream: THREE.MeshStandardMaterial;
  charcoal: THREE.MeshStandardMaterial;
  teal: THREE.MeshStandardMaterial;
  timber: THREE.MeshStandardMaterial;
  stone: THREE.MeshStandardMaterial;
  brick: THREE.MeshStandardMaterial;
  terracotta: THREE.MeshStandardMaterial;
  bronze: THREE.MeshStandardMaterial;
  glass: THREE.MeshPhysicalMaterial;
  darkWindow: THREE.MeshStandardMaterial;
  hedge: THREE.MeshStandardMaterial;
  roofDark: THREE.MeshStandardMaterial;
  warmLight: THREE.MeshStandardMaterial;
}

function createMaterials(): Materials {
  return {
    whiteStucco: new THREE.MeshStandardMaterial({ color: "#f3f4f6", roughness: 0.72 }),
    warmCream: new THREE.MeshStandardMaterial({ color: "#e5dec4", roughness: 0.78 }),
    charcoal: new THREE.MeshStandardMaterial({ color: "#363c42", roughness: 0.68 }),
    teal: new THREE.MeshStandardMaterial({ color: "#2d7d8a", roughness: 0.55 }),
    timber: new THREE.MeshStandardMaterial({ color: "#8c4a27", roughness: 0.55 }),
    stone: new THREE.MeshStandardMaterial({ color: "#7f7970", roughness: 0.85 }),
    brick: new THREE.MeshStandardMaterial({ color: "#b55a34", roughness: 0.82 }),
    terracotta: new THREE.MeshStandardMaterial({ color: "#b84428", roughness: 0.65 }),
    bronze: new THREE.MeshStandardMaterial({ color: "#C49A62", metalness: 0.45, roughness: 0.38 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: "#a8c7d8",
      transparent: true,
      opacity: 0.44,
      roughness: 0.12,
      metalness: 0.1,
    }),
    darkWindow: new THREE.MeshStandardMaterial({
      color: "#1b2631",
      roughness: 0.2,
      metalness: 0.5,
    }),
    hedge: new THREE.MeshStandardMaterial({ color: "#3e6b2c", roughness: 0.9 }),
    roofDark: new THREE.MeshStandardMaterial({ color: "#28313a", roughness: 0.82 }),
    warmLight: new THREE.MeshStandardMaterial({
      color: "#ffe4b5",
      emissive: "#ffb347",
      emissiveIntensity: 0.85,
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
  wg.add(box(w + 0.08, h + 0.08, 0.08, mats.timber, 0, 0, 0.02));
  wg.add(box(w, h, 0.08, mats.darkWindow, 0, 0, 0.05));
  wg.add(box(w + 0.22, 0.07, 0.24, mats.whiteStucco, 0, h / 2 + 0.06, 0.12));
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
  // Frame & timber door leaf
  dg.add(box(w + 0.12, h + 0.08, 0.1, mats.charcoal, 0, h / 2 + 0.04, 0.02));
  dg.add(box(w, h, 0.1, mats.timber, 0, h / 2, 0.05));
  // Bronze handle & warm porch sconce
  dg.add(box(0.04, 0.22, 0.04, mats.bronze, w * 0.34, h * 0.48, 0.11));
  dg.add(box(0.07, 0.14, 0.06, mats.warmLight, -w * 0.68, h * 0.72, 0.06));
  // Entry steps
  dg.add(box(w + 0.36, 0.1, 0.38, mats.stone, 0, 0.05, 0.22));
  group.add(dg);
}

function addRoofParapet(
  group: THREE.Group,
  mats: Materials,
  w: number,
  d: number,
  baseY: number,
  zCenter = -0.2
) {
  // Distinct non-coplanar roof deck + 4 perimeter parapet walls
  group.add(box(w - 0.16, 0.05, d - 0.16, mats.roofDark, 0, baseY + 0.025, zCenter));
  const pH = 0.22;
  const pT = 0.12;
  group.add(box(w, pH, pT, mats.whiteStucco, 0, baseY + pH / 2, zCenter + d / 2 - pT / 2));
  group.add(box(w, pH, pT, mats.whiteStucco, 0, baseY + pH / 2, zCenter - d / 2 + pT / 2));
  group.add(box(pT, pH, d - pT * 2, mats.whiteStucco, -w / 2 + pT / 2, baseY + pH / 2, zCenter));
  group.add(box(pT, pH, d - pT * 2, mats.whiteStucco, w / 2 - pT / 2, baseY + pH / 2, zCenter));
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
  const wallH = 0.72;
  const wallT = 0.14;

  // Side & rear perimeter compound walls
  group.add(box(wallT, wallH, siteD, mats.whiteStucco, -halfW, wallH / 2, 0));
  group.add(box(wallT, wallH, siteD, mats.whiteStucco, halfW, wallH / 2, 0));
  group.add(box(siteW - wallT * 2, wallH, wallT, mats.whiteStucco, 0, wallH / 2, -halfD));

  // Front wall segments around gate opening
  const leftSegW = gateLeftX + halfW;
  if (leftSegW > 0.1) {
    group.add(
      box(leftSegW, wallH + 0.08, wallT, mats.charcoal, -halfW + leftSegW / 2, (wallH + 0.08) / 2, halfD)
    );
  }
  const rightSegX = gateLeftX + gateW;
  const rightSegW = halfW - rightSegX;
  if (rightSegW > 0.1) {
    const cx = rightSegX + rightSegW / 2;
    group.add(box(rightSegW, wallH + 0.1, wallT, mats.whiteStucco, cx, (wallH + 0.1) / 2, halfD));
    group.add(box(Math.min(1.1, rightSegW * 0.7), 0.5, 0.18, mats.timber, cx - 0.1, 0.44, halfD + 0.02));
    for (let i = -1; i <= 1; i++) {
      group.add(box(0.05, 0.12, 0.05, mats.warmLight, cx - 0.1 + i * 0.22, 0.46, halfD + 0.12));
    }
  }

  // Gate pillars & horizontal slatted timber gate panels
  group.add(box(0.22, 0.92, 0.22, mats.stone, gateLeftX, 0.46, halfD));
  group.add(box(0.22, 0.92, 0.22, mats.stone, gateLeftX + gateW, 0.46, halfD));

  for (let s = 0; s < 6; s++) {
    const sy = 0.14 + s * 0.12;
    group.add(box(gateW - 0.12, 0.07, 0.05, mats.timber, gateLeftX + gateW / 2, sy, halfD));
  }

  // Perimeter green hedge along right flank
  group.add(box(0.22, 0.36, siteD * 0.55, mats.hedge, halfW + 0.18, 0.18, 0.4));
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
  g.add(box(1.65, 0.14, 0.78, mats.whiteStucco, -1.35, 3.45, 1.55));
  const diag1 = box(1.3, 0.03, 0.04, mats.whiteStucco, -1.35, 2.85, 1.9);
  diag1.rotation.z = 0.55;
  g.add(diag1);
  const diag2 = box(1.3, 0.03, 0.04, mats.whiteStucco, -1.35, 2.85, 1.9);
  diag2.rotation.z = -0.55;
  g.add(diag2);

  g.add(box(0.92, 3.45, 1.3, mats.warmCream, 1.15, 1.725, 1.65));
  g.add(box(1.06, 0.14, 1.55, mats.whiteStucco, 1.15, 3.5, 1.72));
  g.add(box(0.46, 0.95, 0.08, mats.darkWindow, 1.15, 2.75, 2.31));
  g.add(box(0.46, 1.1, 0.08, mats.darkWindow, 1.15, 1.45, 2.31));

  const outer = makeRoundedStadiumShape(3.05, 1.18, 0.59);
  const inner = makeRoundedStadiumShape(2.77, 0.9, 0.45);
  outer.holes.push(inner);

  const frameGeo = new THREE.ExtrudeGeometry(outer, {
    depth: 0.72,
    bevelEnabled: true,
    bevelSize: 0.03,
    bevelThickness: 0.03,
    curveSegments: 28,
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
    curveSegments: 28,
  });
  const rimMesh = new THREE.Mesh(rimGeo, mats.charcoal);
  rimMesh.position.set(-0.72, 1.82, 1.81);
  g.add(rimMesh);

  g.add(box(2.3, 0.84, 0.14, mats.stone, -0.72, 1.82, 1.98));
  g.add(box(0.45, 0.62, 0.06, mats.darkWindow, -1.2, 1.86, 2.05));
  g.add(box(0.45, 0.62, 0.06, mats.darkWindow, -0.25, 1.86, 2.05));
  for (let l = 0; l < 4; l++) {
    g.add(box(0.05, 0.84, 0.12, mats.timber, -0.58 + l * 0.1, 1.82, 2.38));
  }
  g.add(box(2.3, 0.34, 0.04, mats.glass, -0.72, 1.56, 2.48));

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
  // Terracotta & Pergola Villa — full 360° doors, windows, roof parapet & compound
  const g = new THREE.Group();
  g.add(box(4.8, 2.7, 4.2, mats.whiteStucco, 0, 1.35, -0.2));
  addRoofParapet(g, mats, 4.8, 4.2, 2.7, -0.2);

  // Tall grey vertical feature fin + linear warm light
  g.add(box(0.24, 3.35, 1.15, mats.charcoal, 0.85, 1.675, 1.75));
  g.add(box(0.06, 2.3, 0.06, mats.warmLight, 0.99, 1.85, 2.05));

  // Upper cantilevered pergola & timber soffit
  g.add(box(2.55, 0.14, 1.35, mats.charcoal, -0.65, 2.76, 1.72));
  g.add(box(2.35, 0.06, 1.15, mats.timber, -0.65, 2.66, 1.72));
  for (let i = 0; i < 6; i++) {
    g.add(box(0.08, 0.16, 1.25, mats.charcoal, -2.05 + i * 0.22, 2.55, 1.48));
  }

  // Upper balcony door, windows & glass railing
  g.add(box(1.9, 0.36, 0.05, mats.glass, -0.55, 1.72, 2.26));
  addDoorWithSteps(g, mats, -0.2, 1.5, 1.88, 0.62, 0.95);
  addWindowWithChajja(g, mats, -1.1, 2.02, 1.9, 0.65, 0.55);

  // Terracotta pitched portico roof over ground-floor main entrance
  g.add(box(2.15, 0.16, 1.35, mats.whiteStucco, -0.45, 1.28, 1.98));
  g.add(box(0.2, 1.28, 0.2, mats.whiteStucco, -1.38, 0.64, 2.5));
  g.add(box(0.2, 1.28, 0.2, mats.whiteStucco, 0.48, 0.64, 2.5));
  const roofCone = new THREE.Mesh(new THREE.ConeGeometry(1.42, 0.55, 4), mats.terracotta);
  roofCone.rotation.y = Math.PI / 4;
  roofCone.position.set(-0.45, 1.62, 1.98);
  roofCone.castShadow = true;
  g.add(roofCone);

  // Main ground-floor entrance door & stone bay
  addDoorWithSteps(g, mats, -0.45, 0, 1.92, 0.72, 1.05);
  g.add(box(1.25, 1.55, 0.38, mats.stone, -1.78, 0.775, 1.95));
  addWindowWithChajja(g, mats, -1.78, 0.85, 2.14, 0.58, 0.52);

  // Left, Right & Rear windows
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
  // Brick & Glass Balcony Villa — full 360° doors, windows, roof parapet & compound
  const g = new THREE.Group();
  g.add(box(5.0, 2.65, 4.2, mats.whiteStucco, 0, 1.325, -0.2));
  addRoofParapet(g, mats, 5.0, 4.2, 2.65, -0.2);

  // Charcoal side feature band (offset slightly outward so no coplanar Z-fighting)
  g.add(box(0.08, 2.4, 1.6, mats.charcoal, 2.53, 1.32, -0.4));

  // Upper twin balconies with timber cladding, glazed doors & glass balustrades
  g.add(box(2.1, 0.96, 0.14, mats.timber, 0.75, 1.95, 1.88));
  g.add(box(1.65, 0.82, 0.08, mats.darkWindow, 0.75, 1.95, 1.96));
  g.add(box(1.45, 0.82, 0.08, mats.darkWindow, -1.15, 1.95, 1.92));
  g.add(box(4.4, 0.14, 0.68, mats.whiteStucco, -0.1, 1.35, 1.96));
  g.add(box(4.2, 0.36, 0.05, mats.glass, -0.1, 1.58, 2.25));

  // Ground-floor carport pergola & brick piers + main entry door
  g.add(box(3.5, 0.14, 1.35, mats.charcoal, -0.55, 1.18, 2.25));
  g.add(box(0.28, 1.18, 0.28, mats.brick, -2.15, 0.59, 2.75));
  g.add(box(0.28, 1.18, 0.28, mats.brick, -0.65, 0.59, 2.75));
  g.add(box(0.28, 1.18, 0.28, mats.brick, 0.95, 0.59, 2.75));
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
  // Contemporary Corner Residence — ZERO coplanar faces + full doors, windows & compound
  const g = new THREE.Group();

  // Main house body
  g.add(box(4.5, 2.75, 4.3, mats.whiteStucco, 0, 1.375, -0.2));
  addRoofParapet(g, mats, 4.5, 4.3, 2.75, -0.2);

  // Left charcoal architectural wrap (stepped 0.04 outside & capped cleanly below parapet so ZERO z-fighting)
  g.add(box(1.36, 2.72, 4.38, mats.charcoal, -1.62, 1.36, -0.2));

  // Cantilevered upper terracotta-framed balcony box with glass railing & balcony door/window
  g.add(box(2.78, 1.25, 0.82, mats.whiteStucco, 0.52, 2.04, 1.85));
  g.add(box(2.58, 1.08, 0.86, mats.terracotta, 0.52, 2.04, 1.86));
  g.add(box(2.38, 0.92, 0.88, mats.charcoal, 0.52, 2.04, 1.87));
  g.add(box(0.58, 0.82, 0.08, mats.timber, 0.1, 1.98, 2.31));
  addWindowWithChajja(g, mats, 0.98, 2.04, 2.3, 0.65, 0.52);
  g.add(box(2.36, 0.34, 0.05, mats.glass, 0.52, 1.72, 2.35));

  // Roof bronze/amber feature fin
  g.add(box(1.8, 0.44, 0.18, mats.bronze, 0.35, 3.12, 1.1));

  // Ground-floor stone porch & main entrance door + front window
  g.add(box(1.12, 1.22, 0.28, mats.stone, -0.45, 0.61, 2.04));
  addDoorWithSteps(g, mats, -0.45, 0, 2.18, 0.66, 1.02);
  addWindowWithChajja(g, mats, 1.05, 0.82, 1.96, 0.78, 0.52);

  // Left, Right & Rear windows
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
  // Modern Single-Level Home — full 360° doors, windows, roof parapet & compound
  const g = new THREE.Group();
  g.add(box(4.8, 1.65, 4.4, mats.whiteStucco, 0, 0.825, -0.2));
  addRoofParapet(g, mats, 4.8, 4.4, 1.65, -0.2);

  // Recessed timber portal canopy
  g.add(box(4.2, 0.18, 1.45, mats.timber, -0.1, 1.56, 1.95));
  g.add(box(0.24, 1.56, 1.45, mats.timber, -2.08, 0.78, 1.95));
  g.add(box(0.24, 1.56, 1.45, mats.timber, 1.88, 0.78, 1.95));

  // Main entrance door & front window inside portal
  addDoorWithSteps(g, mats, -0.85, 0, 1.98, 0.68, 1.02);
  addWindowWithChajja(g, mats, 0.25, 0.78, 1.98, 0.74, 0.52);

  // Vertical warm linear light strip & planter
  g.add(box(0.06, 1.22, 0.06, mats.warmLight, 1.15, 0.88, 2.04));
  g.add(box(0.06, 1.22, 0.06, mats.warmLight, 1.27, 0.88, 2.04));
  g.add(box(1.55, 0.35, 0.45, mats.stone, 1.0, 0.175, 2.38));
  g.add(box(1.4, 0.25, 0.3, mats.hedge, 1.0, 0.42, 2.38));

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
  const mats = createMaterials();
  if (buildingId === "platinum-02") return buildResidence02(mats);
  if (buildingId === "platinum-03") return buildResidence03(mats);
  if (buildingId === "platinum-04") return buildResidence04(mats);
  if (buildingId === "platinum-05") return buildResidence05(mats);
  return buildResidence01(mats);
}
