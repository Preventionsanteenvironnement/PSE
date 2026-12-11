/* E1 révision proposée en bonus de la commande 06 — Codex — 11 décembre 2026.
 * Copie isolée ; original E1 conservé. Lumière asservie à ouvrir(k), denrées lisibles, franges coton plus fournies.
 * Modèles originaux, mètres, Y vertical, avant +Z, sol Y=0.
 * Aucune ressource externe, aucune animation ni dépendance au Studio.
 * Les CanvasTexture sont facultatives en environnement sans DOM.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/BufferGeometryUtils.js';

const PI = Math.PI;
const textures = new Map();
function canvasTexture(key, draw, width = 256, height = width) {
  if (typeof document === 'undefined') return null;
  if (textures.has(key)) return textures.get(key);
  const c = document.createElement('canvas'); c.width = width; c.height = height;
  const ctx = c.getContext('2d');
  if (!ctx) return null;
  draw(ctx, width, height);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  textures.set(key, t); return t;
}
function random(seed = 8121) {
  return () => { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; };
}
function textile() {
  const t = canvasTexture('twill', (c, w, h) => {
    c.fillStyle = '#eeeeea'; c.fillRect(0, 0, w, h);
    const r = random();
    for (let y = 0; y < h; y += 2) for (let x = 0; x < w; x += 2) {
      const v = 210 + Math.floor(r() * 38);
      c.fillStyle = `rgba(${v},${v},${v},.36)`; c.fillRect(x, y, 1, 2);
    }
    c.strokeStyle = '#ffffff35'; c.lineWidth = 1;
    for (let a = -h; a < w; a += 6) { c.beginPath(); c.moveTo(a, 0); c.lineTo(a + h, h); c.stroke(); }
  });
  if (t) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3); }
  return t;
}
function brushed() {
  return canvasTexture('brushed-steel', (c, w, h) => {
    c.fillStyle = '#d2d7d9'; c.fillRect(0, 0, w, h);
    const r = random(87);
    for (let y = 0; y < h; y++) {
      const v = 155 + Math.floor(r() * 85);
      c.strokeStyle = `rgba(${v},${v},${v},.15)`;
      c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke();
    }
  });
}
function label(text, bg = '#f1f0df', color = '#233b42', width = 512, height = 128) {
  return canvasTexture(`label:${text}:${bg}:${color}`, (c, w, h) => {
    c.fillStyle = bg; c.fillRect(0, 0, w, h);
    c.strokeStyle = color; c.lineWidth = 3; c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = color; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `600 ${Math.floor(h * .31)}px sans-serif`;
    c.fillText(text, w / 2, h / 2, w * .9);
  }, width, height);
}
const mat = (color, opts = {}) => new THREE.MeshStandardMaterial({ color, roughness: .65, ...opts });
const physical = (color, opts = {}) => new THREE.MeshPhysicalMaterial({ color, roughness: .4, ...opts });
function mesh(g, geo, material, pos = [0, 0, 0], name = '') {
  const m = new THREE.Mesh(geo, material);
  m.position.set(...pos); m.name = name; m.castShadow = m.receiveShadow = true;
  g.add(m); return m;
}
function box(g, size, pos, material, radius = .008, name = '') {
  return mesh(g, radius > 0 ? new RoundedBoxGeometry(...size, Math.min(...size) < .04 ? 1 : 2, Math.min(radius, Math.min(...size) * .48)) : new THREE.BoxGeometry(...size), material, pos, name);
}
function ellipsoid(g, size, pos, material, name = '', segments = 20) {
  const m = mesh(g, new THREE.SphereGeometry(1, segments, 12), material, pos, name);
  m.scale.set(...size); return m;
}
function tube(g, points, radius, material, segments = 24, radialSegments = 7) {
  return mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p))), segments, radius, radialSegments, false), material);
}
function rod(g, a, b, radius, material, radialSegments = 10, topRadius = radius) {
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va);
  const m = mesh(g, new THREE.CylinderGeometry(topRadius, radius, d.length(), radialSegments), material);
  m.position.copy(va.add(vb).multiplyScalar(.5));
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); return m;
}
function ringBody(g, rings, material, segments = 32, ripple = 0) {
  // [height, x-radius, z-radius, x-offset, z-offset]. Smooth loft with closed ends.
  const p = [], uv = [], indices = [];
  rings.forEach(([y, rx, rz, x = 0, z = 0], j) => {
    for (let i = 0; i <= segments; i++) {
      const a = i / segments * 2 * PI;
      const fold = 1 + ripple * Math.cos(a * 12 + j * .3);
      p.push(x + Math.sin(a) * rx * fold, y, z + Math.cos(a) * rz * fold);
      uv.push(i / segments, j / (rings.length - 1));
      if (j < rings.length - 1 && i < segments) {
        const n = j * (segments + 1) + i;
        indices.push(n, n + 1, n + segments + 1, n + 1, n + segments + 2, n + segments + 1);
      }
    }
  });
  for (const [j, reverse] of [[0, true], [rings.length - 1, false]]) {
    const [y, , , x = 0, z = 0] = rings[j], center = p.length / 3;
    p.push(x, y, z); uv.push(.5, .5);
    for (let i = 0; i < segments; i++) {
      const n = j * (segments + 1) + i;
      indices.push(...(reverse ? [center, n + 1, n] : [center, n, n + 1]));
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices); geo.computeVertexNormals(); return mesh(g, geo, material);
}
function patch(g, outline, depth, material, z = 0, bevel = .0015) {
  const shape = new THREE.Shape();
  outline.forEach(([x, y], i) => i ? shape.lineTo(x, y) : shape.moveTo(x, y)); shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevel > 0, bevelSegments: 2, steps: 1, bevelSize: bevel, bevelThickness: bevel, curveSegments: 8 });
  const m = mesh(g, geo, material, [0, 0, z]); return m;
}
function decal(g, size, pos, texture, color = '#f4f3e7') {
  return box(g, [size[0], size[1], .001], pos, mat(color, { map: texture, roughness: .7 }), .0003);
}
function finish(g, name, description) {
  g.name = name;
  g.userData = { ...g.userData, auteur: 'Codex', unite: 'm', avant: '+Z', description };
  g.updateMatrixWorld(true);
  // Batching statique PAR SOUS-ENSEMBLE : la porte reste indépendante de la caisse.
  const batches = new Map(), originals = [];
  const inv = g.matrixWorld.clone().invert();
  g.traverse(o => {
    if (!o.isMesh || o.isInstancedMesh || Array.isArray(o.material)) return;
    const geo = o.geometry.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    const flat = geo.index ? geo.toNonIndexed() : geo;
    if (flat !== geo) geo.dispose();
    if (!batches.has(o.material)) batches.set(o.material, []);
    batches.get(o.material).push(flat); originals.push(o);
  });
  const disposed = new Set();
  for (const o of originals) {
    o.removeFromParent();
    if (!disposed.has(o.geometry)) { disposed.add(o.geometry); o.geometry.dispose(); }
  }
  for (const [material, geometries] of batches) {
    const geometry = mergeGeometries(geometries, false);
    for (const geo of geometries) geo.dispose();
    const indexed = mergeVertices(geometry, 1e-6); geometry.dispose();
    mesh(g, indexed, material, [0, 0, 0], name);
  }
  return g;
}

/** Homme adulte debout, veste croisée, tablier, pantalon, toque, chaussures fermées. */
export function creerCuisinier() {
  const g = new THREE.Group();
  const cloth = textile();
  const white = mat('#f4f2e9', { map: cloth, roughness: .94 });
  const seam = mat('#d7d9d4', { roughness: 1 });
  const navy = mat('#263b46', { map: cloth, roughness: .94 });
  const piping = mat('#1b303a', { roughness: .9 });
  const trouser = mat('#343e43', { roughness: .96, map: cloth });
  const shoe = mat('#1c2429', { roughness: .68 });
  const sole = mat('#121b20', { roughness: .93 });
  const skin = mat('#b97e59', { roughness: .79 });
  const skinLight = mat('#c68b66', { roughness: .82 });
  const skinShadow = mat('#8b573e', { roughness: .9 });
  const hair = mat('#302923', { roughness: 1 });
  const lips = mat('#8e5145', { roughness: .85 });
  const whites = mat('#ddd7c8', { roughness: .44 });
  const iris = mat('#4c3826', { roughness: .4 });
  const pupil = mat('#131b1c', { roughness: .3 });
  const shine = mat('#fff8e4', { roughness: .15 });
  // Chaussures sans lacets, semelles épaisses, jambes distinctes et pli du pantalon.
  for (const side of [-1, 1]) {
    const foot = new THREE.Group(); g.add(foot); foot.position.set(side * .101, 0, .025);
    foot.rotation.y = side * -.065;
    box(foot, [.122, .036, .273], [0, .018, .027], sole, .017);
    ellipsoid(foot, [.060, .055, .131], [0, .065, .025], shoe);
    box(foot, [.115, .052, .182], [0, .055, -.001], shoe, .022);
    tube(foot, [[-.048, .073, .082], [0, .083, .104], [.048, .073, .082]], .0018, seam, 12, 4);
    for (let i = 0; i < 5; i++) box(foot, [.117, .008, .009], [0, .010, -.068 + i * .043], sole, .002);
    ringBody(g, [
      [.09, .060, .065, side * .101, -.004], [.13, .065, .07, side * .101, -.009],
      [.36, .067, .072, side * .101, -.017], [.50, .071, .077, side * .102, -.017],
      [.67, .079, .091, side * .096, -.012], [.84, .087, .102, side * .085, 0],
      [.92, .078, .094, side * .082, 0]
    ], trouser, 20, .018);
    tube(g, [[side * .10, .16, .063], [side * .10, .38, .060], [side * .10, .52, .061]], .0015, piping, 14, 4);
    tube(g, [[side * .165, .20, -.01], [side * .167, .45, -.02], [side * .174, .74, -.01]], .0015, navy, 16, 4);
  }
  // Coupe de veste : épaules adultes, taille légèrement cintrée, bas arrondi.
  ringBody(g, [
    [.84, .166, .109, 0, 0], [.88, .176, .113, 0, 0], [1.01, .158, .112, 0, 0],
    [1.16, .171, .115, 0, -.006], [1.31, .196, .114, 0, -.010],
    [1.38, .199, .107, 0, -.018], [1.425, .150, .089, 0, -.018],
    [1.448, .063, .056, 0, -.008]
  ], white, 40, .004);
  rod(g, [0, 1.423, -.009], [0, 1.545, -.009], .050, skin, 24, .047);
  // Col officier en deux volumes et petit V frontal.
  ringBody(g, [[1.432, .064, .061, 0, -.003], [1.477, .062, .057, 0, -.002]], white, 32);
  patch(g, [[-.017, 1.475], [0, 1.443], [.017, 1.475]], .003, skinShadow, .056, 0);
  // Panneau croisé, surpiqûre et deux rangs de boutons de cuisine.
  patch(g, [[-.138, 1.389], [.103, 1.408], [.145, 1.331], [.117, 1.018], [-.118, 1.018]], .0025, white, .108, .002);
  tube(g, [[.10, 1.398, .116], [.143, 1.328, .121], [.12, 1.13, .121], [.117, 1.02, .119]], .0015, seam, 24, 4);
  for (let row = 0; row < 4; row++) for (const side of [-1, 1]) {
    const y = 1.342 - row * .067, x = side * .093;
    ellipsoid(g, [.008, .008, .004], [x, y, .122], piping, '', 12);
    ellipsoid(g, [.0025, .0025, .001], [x - .0015, y + .0015, .126], seam, '', 8);
  }
  // Manches trois-quarts longues, poignets blancs nets, bras détendus.
  for (const s of [-1, 1]) {
    ringBody(g, [
      [.934, .041, .044, s * .266, .044], [.976, .048, .050, s * .271, .027],
      [1.09, .052, .057, s * .275, -.011], [1.18, .056, .064, s * .256, -.018],
      [1.31, .068, .075, s * .218, -.020], [1.371, .058, .068, s * .192, -.018],
      [1.405, .038, .045, s * .173, -.018]
    ], white, 24, .014);
    ringBody(g, [[.930, .043, .048, s * .267, .043], [.977, .047, .050, s * .272, .029]], white, 24);
    tube(g, [[s * .235, 1.05, .047], [s * .264, 1.064, .049], [s * .30, 1.052, .025]], .0018, seam, 12, 4);
    rod(g, [s * .266, .917, .048], [s * .266, .951, .04], .032, skinLight, 14);
    const hand = new THREE.Group(); g.add(hand); hand.position.set(s * .264, .893, .052); hand.rotation.z = s * .07;
    ellipsoid(hand, [.035, .049, .022], [0, 0, .002], skinLight);
    // Quatre doigts repliés naturellement, pouce du côté intérieur, aucun gant imposé.
    for (let i = 0; i < 4; i++) {
      const x = s * (-.023 + i * .015), len = [.043, .053, .050, .039][i];
      tube(hand, [[x, -.020, .008], [x, -.044, .017], [x, -.024 - len, .029]], .0082, skinLight, 8, 7);
      ellipsoid(hand, [.0052, .008, .0015], [x, -.023 - len, .035], skin, '', 10);
    }
    tube(hand, [[-s * .026, .012, .012], [-s * .044, -.009, .029], [-s * .039, -.031, .035]], .011, skinLight, 10, 8);
  }
  // Tablier bleu ardoise, bretelle, ceinture nouée derrière, poche appliquée.
  tube(g, [[-.075, 1.255, .124], [-.084, 1.403, .075], [0, 1.438, -.065], [.084, 1.403, .075], [.075, 1.255, .124]], .013, navy, 32, 6);
  patch(g, [[-.073, 1.287], [.073, 1.287], [.111, 1.055], [-.111, 1.055]], .004, navy, .128, .002);
  // Jupe de tablier en véritable surface incurvée, distincte des jambes.
  const apronPos = [], apronUV = [], apronIndex = [], nx = 18, ny = 12;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    const v = j / ny, u = i / nx, width = .155 + v * .022;
    const x = (2 * u - 1) * width, y = 1.055 - v * .473;
    const z = .131 - .036 * Math.pow(2 * u - 1, 2) + .008 * Math.cos(u * PI * 6) * v;
    apronPos.push(x, y, z); apronUV.push(u * 2, v * 3);
    if (i < nx && j < ny) { const n = j * (nx + 1) + i; apronIndex.push(n, n + nx + 1, n + 1, n + 1, n + nx + 1, n + nx + 2); }
  }
  const apronGeo = new THREE.BufferGeometry(); apronGeo.setAttribute('position', new THREE.Float32BufferAttribute(apronPos, 3)); apronGeo.setAttribute('uv', new THREE.Float32BufferAttribute(apronUV, 2)); apronGeo.setIndex(apronIndex); apronGeo.computeVertexNormals();
  const apronMat = navy.clone(); apronMat.side = THREE.DoubleSide; mesh(g, apronGeo, apronMat);
  for (const s of [-1, 1]) tube(g, [[s * .155, 1.045, .099], [s * .164, .83, .100], [s * .176, .587, .104]], .0018, seam, 20, 4);
  tube(g, [[-.17, .588, .103], [0, .584, .139], [.17, .588, .103]], .002, seam, 24, 4);
  patch(g, [[-.094, .965], [.094, .965], [.089, .851], [.070, .837], [-.070, .837], [-.089, .851]], .004, navy, .138, .002);
  tube(g, [[-.089, .96, .145], [0, .96, .146], [.089, .96, .145]], .0018, seam, 16, 4);
  tube(g, [[-.152, 1.065, .09], [-.163, 1.064, -.075], [0, 1.064, -.128], [.163, 1.064, -.075], [.152, 1.065, .09]], .012, navy, 32, 6);
  ellipsoid(g, [.022, .017, .014], [0, 1.063, -.135], navy);
  for (const s of [-1, 1]) {
    tube(g, [[0, 1.064, -.137], [s * .056, 1.08, -.144], [s * .063, 1.045, -.146], [0, 1.064, -.137]], .007, navy, 18, 5);
    tube(g, [[s * .012, 1.052, -.137], [s * .039, .965, -.128], [s * .032, .902, -.124]], .009, navy, 16, 5);
  }
  // Tête modelée par sections : mâchoire, pommettes, tempes, crâne.
  ringBody(g, [
    [1.506, .035, .038, 0, .008], [1.52, .053, .057, 0, .009],
    [1.545, .070, .068, 0, .005], [1.59, .079, .077, 0, .002],
    [1.635, .083, .080, 0, -.002], [1.68, .081, .079, 0, -.005],
    [1.722, .071, .069, 0, -.009], [1.749, .049, .048, 0, -.009],
    [1.760, .010, .010, 0, -.009]
  ], skinLight, 40);
  for (const s of [-1, 1]) {
    ellipsoid(g, [.017, .032, .021], [s * .079, 1.623, -.006], skinLight);
    ellipsoid(g, [.006, .018, .011], [s * .09, 1.624, .008], skinShadow, '', 16);
    // Sourcils et paupières : yeux discrets à l'échelle adulte, regard vers +Z.
    ellipsoid(g, [.022, .010, .006], [s * .032, 1.648, .071], skinShadow);
    ellipsoid(g, [.019, .008, .006], [s * .032, 1.648, .075], whites);
    ellipsoid(g, [.007, .007, .003], [s * .030, 1.648, .080], iris, '', 16);
    ellipsoid(g, [.0037, .0045, .0018], [s * .030, 1.648, .083], pupil, '', 12);
    ellipsoid(g, [.0017, .0017, .0008], [s * .030 - .002, 1.6505, .0845], shine, '', 8);
    tube(g, [[s * .014, 1.652, .077], [s * .031, 1.657, .078], [s * .050, 1.652, .068]], .0023, skinShadow, 10, 5);
    tube(g, [[s * .013, 1.673, .074], [s * .032, 1.678, .074], [s * .052, 1.671, .065]], .0039, hair, 10, 5);
  }
  ellipsoid(g, [.013, .031, .013], [0, 1.628, .078], skinLight);
  ellipsoid(g, [.016, .012, .020], [0, 1.612, .087], skinLight);
  for (const s of [-1, 1]) {
    ellipsoid(g, [.009, .008, .009], [s * .013, 1.607, .081], skin);
    ellipsoid(g, [.0035, .0022, .002], [s * .010, 1.604, .089], skinShadow, '', 10);
  }
  ellipsoid(g, [.026, .010, .006], [0, 1.567, .070], skin);
  tube(g, [[-.023, 1.578, .071], [-.011, 1.580, .077], [0, 1.578, .080], [.011, 1.580, .077], [.023, 1.578, .071]], .0027, lips, 18, 5);
  tube(g, [[-.020, 1.576, .072], [0, 1.573, .079], [.020, 1.576, .072]], .0022, skinShadow, 14, 5);
  // Toque blanche : bande rigide et calotte souple à plis, sans cheveux libres.
  ringBody(g, [[1.708, .078, .074, 0, -.007], [1.762, .079, .075, 0, -.007]], white, 40);
  ringBody(g, [
    [1.757, .078, .074, 0, -.007], [1.79, .095, .089, 0, -.010],
    [1.86, .102, .092, 0, -.013], [1.905, .087, .080, .005, -.014],
    [1.927, .057, .055, .008, -.014], [1.932, .006, .006, .008, -.014]
  ], white, 48, .038);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * PI * 2;
    tube(g, [[Math.sin(a) * .079, 1.762, Math.cos(a) * .075 - .007], [Math.sin(a) * .098, 1.81, Math.cos(a) * .090 - .010], [Math.sin(a) * .100, 1.854, Math.cos(a) * .092 - .013], [Math.sin(a) * .083 + .004, 1.904, Math.cos(a) * .078 - .014]], .0014, seam, 14, 4);
  }
  return finish(g, 'Cuisinier — Codex', 'Homme adulte, tenue professionnelle complète, toque et tablier bleu ardoise.');
}

/** Balai à franges coton/microfibre, manche aluminium vertical, hauteur 1,49 m. */
export function creerBalai() {
  const g = new THREE.Group();
  const blue = mat('#147f97', { roughness: .38 });
  const darkBlue = mat('#135064', { roughness: .53 });
  const metal = mat('#c8d1d6', { metalness: .82, roughness: .27, map: brushed() });
  const cotton = mat('#ede7d7', { roughness: 1, map: textile() });
  const cottonShadow = mat('#c4bfae', { roughness: 1, map: textile() });
  const cottonBlue = mat('#ded8c8', { roughness: 1 });
  const joint = mat('#343e43', { roughness: .65 });
  // Franges posées au sol : courbes individuelles, sans plaque faisant office de texture.
  const rng = random(17);
  const boutCoton=new THREE.SphereGeometry(.0045,6,4);
  for (let i = 0; i < 160; i++) {
    const a = (i / 160) * PI * 2 + (i % 3) * .025, reach = .12 + rng() * .067;
    const sx = Math.cos(a) * .026, sz = Math.sin(a) * .025;
    const ex = Math.cos(a) * reach, ez = Math.sin(a) * reach * .79;
    const y = .007 + (i % 3) * .0017;
    const curl=(rng()-.5)*.042, strand=i%8===0?cottonBlue:i%3===0?cottonShadow:cotton;
    const tip=[ex*.96-.012*Math.cos(a+.8),y+.005,ez*.98-.012*Math.sin(a+.8)];
    tube(g,[[sx,.108+rng()*.012,sz],[sx*1.8+curl*.3,.057,sz*1.9],[ex*.53+curl,.026+rng()*.012,ez*.57-curl],[ex*.86+curl*.6,y+.008,ez*.79],[ex,y+.003,ez],tip],.0042+(i%3)*.0004,strand,12,5);
    mesh(g,boutCoton,strand,tip,'Bout de mèche coton');

  }
  ellipsoid(g, [.043, .033, .040], [0, .108, 0], cotton);
  mesh(g, new THREE.CylinderGeometry(.026, .041, .048, 20), blue, [0, .143, 0]);
  mesh(g, new THREE.CylinderGeometry(.019, .026, .055, 20), darkBlue, [0, .190, 0]);
  for (let i = 0; i < 4; i++) mesh(g, new THREE.TorusGeometry(.025 + i * .001, .0017, 5, 24), blue, [0, .177 + i * .006, 0]).rotation.x = PI / 2;
  rod(g, [0, .21, 0], [0, 1.379, 0], .0115, metal, 20);
  rod(g, [0, .215, 0], [0, .292, 0], .0145, blue, 18);
  rod(g, [0, 1.214, 0], [0, 1.397, 0], .017, blue, 20);
  for (let i = 0; i < 11; i++) mesh(g, new THREE.TorusGeometry(.017, .0013, 5, 20), darkBlue, [0, 1.235 + i * .013, 0]).rotation.x = PI / 2;
  // Trou de suspension réel, dans un embout arrondi en anneau.
  rod(g, [0, 1.387, 0], [0, 1.428, 0], .016, blue, 16);
  const loop = mesh(g, new THREE.TorusGeometry(.022, .0075, 8, 24), blue, [0, 1.448, 0]);
  loop.scale.y = 1.25;
  // Les extrémités rondes des franges touchent exactement le plan Y=0.
  finish(g, 'Balai serpillière — Codex', 'Manche aluminium, poignée bleue percée, 160 mèches de coton en volumes, tête plus fournie.');
  g.userData.franges=160;
  const min = new THREE.Box3().setFromObject(g).min.y;
  for (const child of g.children) child.position.y -= min;
  return g;
}

/** Armoire positive inox : caisse creuse, 4 clayettes, porte sur charnière gauche. */
export function creerArmoire() {
  const group = new THREE.Group(), body = new THREE.Group(), door = new THREE.Group();
  group.add(body);
  const steel = mat('#bcc8ce', { metalness: .83, roughness: .31, map: brushed() });
  const steelEdge = mat('#d6dfe0', { metalness: .85, roughness: .22 });
  const inner = mat('#bccace', { metalness: .62, roughness: .43 });
  const wire = mat('#d6e0e1', { metalness: .78, roughness: .25 });
  const black = mat('#25343b', { roughness: .66 });
  const rubber = mat('#45545a', { roughness: .91 });
  const dark = mat('#101d23', { roughness: .74 });
  const white = mat('#e5e9e3', { roughness: .61 });
  const led = mat('#bfeaf1', { emissive: '#a3dae3', emissiveIntensity: 0, roughness: .3 });
  const mint = mat('#43d4a9', { emissive: '#1b8c68', emissiveIntensity: .3, roughness: .45 });
  // Hors tout fermé 0,76 × 2,015 × 0,883 m, poignée comprise. Pieds réglables.
  for (const x of [-.282, .282]) for (const z of [-.287, .287]) {
    rod(body, [x, .018, z], [x, .143, z], .024, steel, 16, .022);
    mesh(body, new THREE.CylinderGeometry(.031, .034, .020, 16), black, [x, .010, z]);
    mesh(body, new THREE.CylinderGeometry(.027, .027, .016, 16), steelEdge, [x, .055, z]);
  }
  // Assemblage de panneaux réels : le devant n'est jamais bouché par un cube plein.
  box(body, [.055, 1.865, .75], [-.3525, 1.0725, -.005], steel, .014);
  box(body, [.055, 1.865, .75], [.3525, 1.0725, -.005], steel, .014);
  box(body, [.650, 1.865, .055], [0, 1.0725, -.3525], steel, .010);
  box(body, [.650, .060, .695], [0, .170, -.0025], steel, .009);
  box(body, [.650, .065, .695], [0, 1.9725, -.0025], steel, .009);
  // Bloc technique supérieur et grille sombre à fentes géométriques.
  box(body, [.674, .207, .744], [0, 1.9115, -.001], steel, .012);
  box(body, [.622, .127, .011], [0, 1.915, .377], dark, .006);
  box(body, [.625, .030, .018], [0, 1.986, .380], steel, .005);
  for (let i = 0; i < 8; i++) box(body, [.358, .0035, .008], [-.105, 1.864 + i * .0125, .388], steel, .001);
  box(body, [.156, .073, .017], [.208, 1.918, .389], black, .006);
  decal(body, [.114, .044], [.197, 1.919, .399], label('+3 °C', '#132b2c', '#7fe0b0'), '#ffffff');
  ellipsoid(body, [.003, .003, .002], [.273, 1.921, .400], mint, '', 10);
  box(body, [.719, .019, .019], [0, 1.802, .373], steelEdge, .003);
  box(body, [.716, .029, .024], [0, .213, .374], steelEdge, .004);
  // Cuve avec fond rapporté, angles visibles et montants perforés.
  box(body, [.014, 1.566, .649], [-.317, 1.004, -.006], inner, .005);
  box(body, [.014, 1.566, .649], [.317, 1.004, -.006], inner, .005);
  box(body, [.624, 1.566, .014], [0, 1.004, -.316], inner, .005);
  box(body, [.624, .018, .628], [0, .229, -.005], inner, .005);
  // Ventilateur de brassage en haut du fond, carter et anneaux de protection.
  box(body, [.282, .153, .036], [0, 1.670, -.290], white, .022);
  const fan = mesh(body, new THREE.CylinderGeometry(.055, .055, .007, 28), dark, [0, 1.672, -.268]); fan.rotation.x = PI / 2;
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * 2 * PI;
    const blade = ellipsoid(body, [.019, .036, .003], [Math.sin(a) * .020, 1.672 + Math.cos(a) * .020, -.262], rubber, '', 12);
    blade.rotation.z = -a + .5;
  }
  for (const r of [.020, .036, .051]) mesh(body, new THREE.TorusGeometry(r, .0013, 4, 28), wire, [0, 1.672, -.255]);
  for (const a of [0, PI / 3, 2 * PI / 3]) rod(body, [Math.sin(a) * -.052, 1.672 + Math.cos(a) * -.052, -.253], [Math.sin(a) * .052, 1.672 + Math.cos(a) * .052, -.253], .0013, wire, 5);
  ellipsoid(body, [.009, .009, .004], [0, 1.672, -.249], wire, '', 12);
  for (const x of [-.300, .300]) {
    box(body, [.018, 1.49, .016], [x, 1.002, -.285], steelEdge, .002);
    for (let i = 0; i < 31; i++) box(body, [.006, .012, .0015], [x, .285 + i * .046, -.275], dark, .001);
    box(body, [.013, 1.46, .018], [x, 1.000, .295], white, .003);
    box(body, [.005, 1.43, .005], [x, 1.000, .307], led, .002);
  }
  // Clayettes en fil inox, avec contours, glissières et barre centrale de renfort.
  const shelfY = [.342, .685, 1.028, 1.371];
  for (const y of shelfY) {
    for (const x of [-.291, .291]) {
      box(body, [.020, .020, .580], [x, y - .012, -.003], wire, .004);
      box(body, [.016, .032, .036], [x, y - .022, -.265], steelEdge, .003);
    }
    for (const z of [-.282, .279]) rod(body, [-.286, y, z], [.286, y, z], .005, wire, 8);
    rod(body, [-.286, y - .008, 0], [.286, y - .008, 0], .0035, wire, 7);
    for (let i = 0; i < 21; i++) {
      const x = -.278 + i * .0278;
      rod(body, [x, y, -.279], [x, y, .276], .0024, wire, 6);
    }
  }
  // Denrées séparées : préparations fermées en haut, légumes au milieu,
  // viande crue dans deux boîtes fermées sur la clayette inférieure.
  const clear = physical('#c8e3df', { transparent: true, opacity: .13, roughness: .14, metalness: 0, depthWrite: false });
  const lidMat = physical('#d8e6e2', { transparent: true, opacity: .34, roughness: .27, depthWrite: false });
  const rim = mat('#aabfc0', { roughness: .46 });
  const red = mat('#a93f3f', { roughness: .82 });
  const fat = mat('#eac7b4', { roughness: .9 });
  const green = mat('#427f3d', { roughness: .9 });
  const lightGreen = mat('#7caa49', { roughness: .93 });
  const orange = mat('#df812f', { roughness: .91 });
  const tomate = mat('#c83c2e', {roughness:.65}), fromage = mat('#e9c66c', {roughness:.88}), citron = mat('#e4bd33', {roughness:.83});
  function foodBox(x, y, z, w, h, d, title, tint) {
    // Fond opaque, parois minces transparentes ; volume fermé par son couvercle.
    box(body, [w, .010, d], [x, y + .005, z], white, .004);
    for (const s of [-1, 1]) {
      box(body, [.003, h, d], [x + s * (w / 2 - .0015), y + h / 2, z], clear, .001);
      box(body, [w, h, .003], [x, y + h / 2, z + s * (d / 2 - .0015)], clear, .001);
      box(body, [w, .009, .007], [x, y + h, z + s * (d / 2 - .001)], rim, .002);
      box(body, [.007, .009, d], [x + s * (w / 2 - .001), y + h, z], rim, .002);
    }
    box(body, [w + .008, .012, d + .008], [x, y + h + .006, z], lidMat, .005);
    box(body, [.048, .014, .014], [x, y + h + .014, z], white, .005);
    decal(body, [w * .72, .033], [x, y + h * .53, z + d / 2 + .003], label(title, '#f3f0dc', tint));
  }
  // Rang inférieur : boîtes séparées, portions de viande entièrement contenues.
  for (const s of [-1, 1]) {
    const x = s * .145, y = shelfY[0] + .006, z = -.005;
    foodBox(x, y, z, .252, .135, .43, 'CRU · FERMÉ', '#9c4444');
    for (let i = 0; i < 3; i++) {
      const meat = ellipsoid(body, [.090, .027, .052], [x, y + .040 + (i % 2) * .012, -.127 + i * .113], red);
      meat.rotation.y = i * .26;
      tube(body, [[x - .055, y + .058, -.14 + i * .113], [x, y + .068, -.125 + i * .113], [x + .060, y + .056, -.11 + i * .113]], .002, fat, 8, 4);
    }
  }
  // Légumes lavés, en contenants transparents refermés.
  foodBox(-.143, shelfY[1] + .006, -.004, .254, .198, .44, 'LÉGUMES', '#477b3f');
  for (let i = 0; i < 7; i++) {
    const x = -.212 + (i % 3) * .067, z = -.12 + Math.floor(i / 3) * .115, y = shelfY[1] + .066;
    ellipsoid(body, [.049, .045, .05], [x, y, z], i % 2 ? green : lightGreen, '', 12);
    for (let a = 0; a < 4; a++) ellipsoid(body, [.030, .027, .031], [x + Math.sin(a * 1.6) * .030, y + .025, z + Math.cos(a * 1.6) * .030], green, '', 12);
  }
  foodBox(.143, shelfY[1] + .006, -.004, .254, .198, .44, 'LÉGUMES', '#477b3f');
  for (let i = 0; i < 7; i++) {
    const x = .076 + (i % 3) * .064, z = -.11 + Math.floor(i / 3) * .105;
    rod(body, [x, shelfY[1] + .035, z - .063], [x + .02, shelfY[1] + .065, z + .063], .006, orange, 10, .024);
    for(let j=0;j<3;j++) rod(body,[x+.02,shelfY[1]+.065,z+.062],[x+.02+(j-1)*.012,shelfY[1]+.071+j*.003,z+.085],.0025,green,5);
  }
  // Denrées à silhouettes/franches couleurs reconnaissables, toutes en bacs fermés.
  for (const y of [shelfY[2], shelfY[3]]) for (const side of [-1, 1]) {
    const x=side*.145, top=y===shelfY[3], h=top?.112:.148;
    const nom=top?(side<0?'SALADE':'CITRONS'):(side<0?'TOMATES':'FROMAGE');
    foodBox(x,y+.006,-.008,.252,h,.423,nom,side<0?'#477b3f':'#9b791d');
    if(!top&&side<0)for(let i=0;i<4;i++){
      const xx=x+(i%2-.5)*.11,zz=-.11+Math.floor(i/2)*.19;
      ellipsoid(body,[.045,.042,.044],[xx,y+.059,zz],tomate,'Tomate',14);
      for(let j=0;j<5;j++){const a=j/5*PI*2;rod(body,[xx,y+.1,zz],[xx+Math.sin(a)*.024,y+.104,zz+Math.cos(a)*.024],.0023,green,5);}
    }
    else if(!top)for(let i=0;i<6;i++){
      const xx=x+(i%2-.5)*.105,zz=-.135+Math.floor(i/2)*.125;
      box(body,[.078,.055,.085],[xx,y+.041,zz],fromage,.006,'Portion de fromage');
      for(let j=0;j<2;j++)ellipsoid(body,[.007,.002,.006],[xx-.018+j*.033,y+.069,zz],fat,'Œil de fromage',8);
    }
    else if(side<0)for(let i=0;i<7;i++){
      const xx=x+(i%3-1)*.065,zz=-.12+Math.floor(i/3)*.10;
      const leaf=ellipsoid(body,[.047,.027,.063],[xx,y+.05,zz],i%2?green:lightGreen,'Feuille de salade',12);leaf.rotation.y=i*.9;
      rod(body,[xx-.01,y+.075,zz-.034],[xx+.012,y+.078,zz+.04],.0018,lightGreen,5);
    }
    else for(let i=0;i<4;i++){
      const xx=x+(i%2-.5)*.105,zz=-.11+Math.floor(i/2)*.185;
      ellipsoid(body,[.036,.033,.055],[xx,y+.046,zz],citron,'Citron entier',14);
      for(const sideZ of [-1,1])ellipsoid(body,[.009,.008,.01],[xx,y+.046,zz+sideZ*.054],citron,'Pointe de citron',8);
    }
  }
  // Joint de caisse : cadre continu sombre autour de l'ouverture.
  for (const x of [-.329, .329]) box(body, [.014, 1.570, .013], [x, 1.010, .377], rubber, .004);
  for (const y of [.229, 1.791]) box(body, [.671, .014, .013], [0, y, .377], rubber, .004);
  // Porte : pivot à gauche, face extérieure vers +Z, ouverture jusqu'à 112°.
  const hinge = new THREE.Group(); hinge.name = 'Charnière gauche'; hinge.position.set(-.350, .221, .405); group.add(hinge); hinge.add(door);
  box(door, [.712, 1.576, .068], [.350, .788, -.003], steel, .016, 'Porte inox');
  box(door, [.630, 1.486, .017], [.350, .788, -.043], inner, .015);
  // Contre-porte emboutie et joint périphérique, visibles une fois ouverte.
  box(door, [.527, 1.336, .011], [.350, .788, -.056], steel, .017);
  for (const x of [.029, .671]) box(door, [.013, 1.49, .014], [x, .788, -.058], rubber, .004);
  for (const y of [.043, 1.533]) box(door, [.655, .013, .014], [.350, y, -.058], rubber, .004);
  // Poignée verticale robuste, déportée, sans traverse en travers du vantail.
  for (const y of [.675, 1.165]) rod(door, [.624, y, .024], [.624, y, .082], .012, steelEdge, 12);
  rod(door, [.624, .661, .083], [.624, 1.179, .083], .015, steelEdge, 16);
  for (const y of [.210, 1.370]) {
    box(body, [.048, .072, .029], [-.350, y + .221, .394], steelEdge, .006);
    rod(body, [-.350, y + .193, .405], [-.350, y + .249, .405], .013, steelEdge, 14);
  }
  // Petites fixations discrètes, serrure, butée, aucune marque commerciale.
  ellipsoid(door, [.008, .008, .003], [.624, 1.382, .033], black, '', 12);
  box(door, [.0015, .008, .001], [.624, 1.382, .036], steelEdge, .0002);
  finish(body, 'Caisse et denrées — Codex', 'Cuve ouverte, quatre clayettes inox, denrées séparées en contenants fermés.');
  finish(door, 'Porte — Codex', 'Porte inox et contre-porte, joint et poignée.');
  const lumiere = new THREE.PointLight('#fff0d6',0,2.4,2);
  lumiere.position.set(0,1.56,.18);lumiere.castShadow=false;group.add(lumiere);
  group.userData.lumiere=lumiere;
  group.userData.ouvrir = k => {
    const v = Number.isFinite(k) ? THREE.MathUtils.clamp(k, 0, 1) : 0;
    hinge.rotation.y = -v * THREE.MathUtils.degToRad(112);
    group.userData.ouverture = v;
    const allumage = THREE.MathUtils.smoothstep(v,.015,.16);
    lumiere.intensity=allumage*3.2; led.emissiveIntensity=allumage*1.35;
    group.userData.eclairageInterieur=allumage;
  };
  group.userData.denrees=['Viande en bacs fermés','Brocolis','Carottes','Tomates','Fromage','Salade','Citrons'];
  group.userData.ouvrir(0);
  group.name = 'Armoire frigorifique positive — Codex';
  Object.assign(group.userData, { auteur: 'Codex', unite: 'm', avant: '+Z', dimensionsFermee: [.760, 2.015, .883], description: 'Armoire inox positive générique. Affichage +3 °C illustratif, quatre clayettes et denrées reconnaissables sous couvercles transparents. Éclairage intérieur asservi à Ouvrir(k), 0–1, sans horloge.' });
  return group;
}
