// theatre.mjs — petite scène 3D dans la fenêtre de mission (étape « Une scène à observer »).
// Joue une scène animée du lot 18 de Codex (jouer(k) : situation → événement interrompu → mesures)
// ou un avant/après du lot 16 (corriger(false/true)). Un rendu à part, détruit à la fin de l'étape.

// Les scènes du lot 18 : k = 0 situation, ~0,6 l'événement (interrompu), 1 les bonnes mesures.
export const K_EVENEMENT = .6;

export function creerTheatre(THREE, objet, { animations = true, cadrage = null } = {}) {
  const canvas = document.createElement('canvas'); canvas.className = 'mr-theatre-canvas';
  canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', 'Scène en 3D');
  const r = new THREE.WebGLRenderer({ canvas, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 1.5)); r.outputColorSpace = THREE.SRGBColorSpace;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = .9;
  const sc = new THREE.Scene(); sc.background = new THREE.Color('#f3efe7');
  sc.add(new THREE.HemisphereLight('#fff8ec', '#a89f8c', 1.5));
  const l = new THREE.DirectionalLight('#fff3dc', 1.7); l.position.set(-4, 9, 7); sc.add(l);
  sc.add(objet);
  // Le panneau-titre des scènes (« … — BONNE PRATIQUE / À RISQUE ») donnerait la réponse : caché ici.
  const titres = []; objet.traverse(o => { if (o.userData?.instance18 === 'titre') titres.push(o); });
  const cacherTitres = () => titres.forEach(o => { o.visible = false; });
  // Cadrage : de face (+Z = avant), un peu en hauteur.
  // Cadre calculé à la main : certaines scènes gardent des repères sans forme (geometry null).
  const b = new THREE.Box3(), bb = new THREE.Box3(); objet.updateMatrixWorld(true);
  objet.traverse(o => { if (!o.geometry || !o.geometry.getAttribute?.('position')) return; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); bb.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld); b.union(bb); });
  if (b.isEmpty()) b.set(new THREE.Vector3(-1, 0, -1), new THREE.Vector3(1, 1.5, 1));
  const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3());
  const cam = new THREE.PerspectiveCamera(38, 4 / 3, .05, 200);
  const d = Math.max(s.x / 1.25, s.y, s.z) * 1.12 + .3;
  cam.position.set(c.x + d * .18, c.y + d * .62, c.z + d * .95); cam.lookAt(c.x, c.y - s.y * .1, c.z);
  // Qui sait jouer ? (lot 18 : jouer(k) ; lot 16 : corriger(bool))
  let joueur = null, correcteur = null, porteur = null;
  objet.traverse(o => { if (!joueur && typeof o.userData?.jouer === 'function') { joueur = o.userData.jouer; porteur ||= o; } if (!correcteur && typeof o.userData?.corriger === 'function') { correcteur = o.userData.corriger; porteur ||= o; } });
  // Cadrage de Codex (commande 23) : caméra et cible dans le repère de la scène ; camera1/cible1 à partir de k = 0,75 (bascule, sans travelling).
  const repere = porteur || objet, vA = new THREE.Vector3(), vB = new THREE.Vector3();
  const poser = (p, t) => { vA.fromArray(p).applyMatrix4(repere.matrixWorld); vB.fromArray(t).applyMatrix4(repere.matrixWorld); cam.position.copy(vA); cam.lookAt(vB); };
  const cadrer = () => { if (!cadrage?.camera || !cadrage?.cible) return; if (cadrage.camera1 && cadrage.cible1 && k >= .75) poser(cadrage.camera1, cadrage.cible1); else poser(cadrage.camera, cadrage.cible); };
  if (cadrage?.fov) { cam.fov = cadrage.fov; cam.updateProjectionMatrix(); }
  let k = 0, cible = 0, vivant = true, dernier = performance.now();
  const appliquer = () => { try { if (joueur) joueur(k); else if (correcteur) correcteur(k >= 1); } catch (e) { console.warn('Scène', e); } cacherTitres(); cadrer(); };
  appliquer();
  function rendre() {
    if (!vivant) return;
    requestAnimationFrame(rendre);
    if (!canvas.isConnected) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (w && h && (canvas.width !== Math.round(w * r.getPixelRatio()) || canvas.height !== Math.round(h * r.getPixelRatio()))) { r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
    const now = performance.now(), dt = Math.min(.1, (now - dernier) / 1000); dernier = now;
    if (k !== cible) { k = animations ? (cible > k ? Math.min(cible, k + dt / 5) : Math.max(cible, k - dt / 2)) : cible; appliquer(); }
    r.render(sc, cam);
  }
  requestAnimationFrame(rendre);
  return {
    canvas, anime: !!joueur, avantApres: !joueur && !!correcteur,
    jouer(v, depuis) { if (depuis !== undefined) { k = depuis; appliquer(); } cible = Math.max(0, Math.min(1, v)); },
    detruire() {
      vivant = false; canvas.remove(); sc.remove(objet);
      // Les matières sont partagées avec le restaurant : on ne libère que les formes de la scène.
      const gs = new Set(); objet.traverse(o => { if (o.geometry) gs.add(o.geometry); }); gs.forEach(x => x.dispose());
      r.dispose(); r.forceContextLoss?.();
    },
  };
}
