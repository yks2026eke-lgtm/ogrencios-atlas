// ÖğrenciOS — tanıtım sayfası sinematik katmanı (v80)
// Three.js ile gerçek 3D optik form, GSAP ile metin koreografisi, Lenis ile akışkan kaydırma.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, BoxGeometry, PlaneGeometry,
  MeshStandardMaterial, MeshBasicMaterial, ShadowMaterial, CanvasTexture, SRGBColorSpace,
  AmbientLight, DirectionalLight, PointLight, Color, PCFSoftShadowMap, MathUtils,
} from '../ext/libs/three/build/three.module.js';
import { gsap } from '../ext/libs/gsap/esm/index.js';
import { ScrollTrigger } from '../ext/libs/gsap/esm/ScrollTrigger.js';
import { SplitText } from '../ext/libs/gsap/esm/SplitText.js';
import Lenis from '../ext/libs/lenis/packages/core/index.ts';

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
gsap.registerPlugin(ScrollTrigger, SplitText);

/* ---------------- akışkan kaydırma ---------------- */
let lenis = null;
if (!reduce) {
  document.documentElement.style.scrollBehavior = 'auto';
  lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  // menüdeki #bağlantılar da yumuşak kaysın
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href');
    const t = id.length > 1 && document.querySelector(id);
    if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -72 }); history.replaceState(null, '', id); }
  }));
}

/* ---------------- metin koreografisi ---------------- */
document.fonts.ready.then(() => {
  if (reduce) return;
  document.querySelectorAll('.sec-head h2, .end-note, .free-in h2').forEach(h => {
    const split = SplitText.create(h, { type: 'words,lines', mask: 'lines', linesClass: 'sl' });
    gsap.from(split.words, {
      yPercent: 110, opacity: 0, duration: .9, ease: 'expo.out', stagger: .035,
      scrollTrigger: { trigger: h, start: 'top 85%', once: true },
    });
  });
  gsap.utils.toArray('.bento .tile, .tools li, .qa details, .frame').forEach((el, i) => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 1, ease: 'expo.out', delay: (i % 3) * .06,
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    });
  });
  // tanıtım ekranı görseli kaydırırken hafifçe büyür
  const frame = document.querySelector('.frame');
  if (frame) gsap.fromTo(frame, { scale: .92, rotateX: 8, transformPerspective: 1400 }, {
    scale: 1, rotateX: 0, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'center center', scrub: true },
  });
  // dev arka plan kelimeleri kaydırmayla kayar
  gsap.to('.stage-word', { xPercent: -6, ease: 'none', scrollTrigger: { trigger: '#hikaye', start: 'top bottom', end: 'bottom top', scrub: true } });
});

/* ---------------- 3D optik form ---------------- */
const story = document.getElementById('hikaye');
const scene3 = story && story.querySelector('.scene');
function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; }
}
if (story && scene3 && !reduce && webglOK()) document.fonts.load('700 40px "DM Sans"').finally(build);

function build() {
  const W = 768, H = 1024;
  const FONT = '"DM Sans", system-ui, sans-serif';
  const C = { bg: '#202a1f', bg2: '#182017', line: '#46523f', ink: '#f2f3e9', muted: '#a9b3a4', faint: '#7f8c79', lime: '#d4f28c', warn: '#f2b36f', dark: '#1b2715' };
  const KEY = [2, 0, 3, 1, 4, 2, 1, 0, 3, 2, 4, 1, 0, 2, 3, 1, 4, 0, 2, 3];
  const ANS = KEY.map((k, i) => ([4, 9, 13, 17].includes(i) ? (k + 2) % 5 : [11, 18].includes(i) ? -1 : k));
  const PLAN = [['Pzt', 'Problemler', '40 dk'], ['Sal', 'Üslü sayılar', '30 dk'], ['Çar', 'Paragraf', '40 dk'], ['Per', 'Problemler tekrar', '30 dk', 1], ['Cum', 'Deneme analizi', '20 dk'], ['Cmt', 'Fonksiyonlar', '45 dk'], ['Paz', 'Dinlenme', '—']];
  const BARS = [.38, .42, .40, .51, .49, .58, .62, .74];

  const DPR = 1.6;
  const mk = () => { const c = document.createElement('canvas'); c.width = W * DPR; c.height = H * DPR; c.getContext('2d').scale(DPR, DPR); return c; };
  const rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  function paper(g, title, sub) {
    const grd = g.createLinearGradient(0, 0, W, H); grd.addColorStop(0, C.bg); grd.addColorStop(1, C.bg2);
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    g.fillStyle = C.ink; g.font = `700 44px ${FONT}`; g.textBaseline = 'alphabetic'; g.fillText(title, 56, 104);
    g.fillStyle = C.faint; g.font = `500 26px ${FONT}`; g.textAlign = 'right'; g.fillText(sub, W - 56, 104); g.textAlign = 'left';
    g.setLineDash([8, 10]); g.strokeStyle = C.line; g.lineWidth = 2; g.beginPath(); g.moveTo(56, 136); g.lineTo(W - 56, 136); g.stroke(); g.setLineDash([]);
  }
  // ön yüz: optik form
  const frontC = mk(), fg = frontC.getContext('2d');
  function drawFront(filled) {
    paper(fg, 'Deneme 8', 'TYT Matematik');
    let d = 0, y = 0;
    for (let q = 0; q < 20; q++) {
      const col = q < 10 ? 0 : 1, row = q % 10;
      const x0 = 96 + col * 330, y0 = 196 + row * 62;
      fg.fillStyle = C.faint; fg.font = `600 22px ${FONT}`; fg.textAlign = 'right'; fg.fillText(String(q + 1), x0 - 18, y0 + 8); fg.textAlign = 'left';
      for (let o = 0; o < 5; o++) {
        const cx = x0 + 14 + o * 52, cy = y0;
        const on = q < filled && ANS[q] === o;
        fg.beginPath(); fg.arc(cx, cy, 19, 0, Math.PI * 2);
        if (on) { fg.fillStyle = ANS[q] === KEY[q] ? C.lime : C.warn; fg.fill(); }
        else { fg.strokeStyle = '#5a6853'; fg.lineWidth = 3; fg.stroke(); }
        fg.fillStyle = on ? C.dark : C.faint; fg.font = `700 17px ${FONT}`; fg.textAlign = 'center'; fg.fillText('ABCDE'[o], cx, cy + 6); fg.textAlign = 'left';
      }
      if (q < filled && ANS[q] >= 0) (ANS[q] === KEY[q] ? d++ : y++);
    }
    fg.setLineDash([8, 10]); fg.strokeStyle = C.line; fg.beginPath(); fg.moveTo(56, 840); fg.lineTo(W - 56, 840); fg.stroke(); fg.setLineDash([]);
    fg.fillStyle = C.muted; fg.font = `500 30px ${FONT}`; fg.fillText('Net', 56, 930);
    fg.fillStyle = C.lime; fg.font = `700 120px ${FONT}`; fg.textAlign = 'right';
    fg.fillText((Math.round((d - y / 4) * 100) / 100).toLocaleString('tr-TR'), W - 56, 960); fg.textAlign = 'left';
  }
  // ön yüz (son hali): grafik zemini
  function drawChartBase() {
    paper(fg, 'TYT Matematik', 'son 8 deneme');
    fg.strokeStyle = 'rgba(255,255,255,.06)'; fg.lineWidth = 2;
    for (let i = 0; i < 5; i++) { const yy = 230 + i * 130; fg.beginPath(); fg.moveTo(56, yy); fg.lineTo(W - 56, yy); fg.stroke(); }
    fg.fillStyle = C.muted; fg.font = `500 30px ${FONT}`; fg.fillText('Bu ay', 56, 930);
    fg.fillStyle = C.lime; fg.font = `700 86px ${FONT}`; fg.textAlign = 'right'; fg.fillText('+6,5 net', W - 56, 950); fg.textAlign = 'left';
  }
  // arka yüz: haftalık plan
  const backC = mk(), bg = backC.getContext('2d');
  function drawBack(shown) {
    paper(bg, 'Bu haftanın planı', 'günde 2 saat');
    PLAN.forEach(([dname, t, m, today], i) => {
      if (i >= shown) return;
      const y0 = 176 + i * 92;
      rr(bg, 56, y0, W - 112, 76, 18);
      bg.fillStyle = today ? 'rgba(212,242,140,.12)' : 'rgba(255,255,255,.04)'; bg.fill();
      bg.strokeStyle = today ? C.lime : '#3d4839'; bg.lineWidth = 2; bg.stroke();
      bg.fillStyle = C.faint; bg.font = `600 26px ${FONT}`; bg.fillText(dname, 84, y0 + 48);
      bg.fillStyle = C.ink; bg.font = `600 30px ${FONT}`; bg.fillText(t, 170, y0 + 48);
      bg.fillStyle = C.faint; bg.font = `500 26px ${FONT}`; bg.textAlign = 'right'; bg.fillText(m, W - 84, y0 + 48); bg.textAlign = 'left';
    });
  }

  // ---------- sahne ----------
  const canvas = document.createElement('canvas');
  canvas.className = 'fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  scene3.append(canvas);
  story.classList.add('has-webgl');

  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, .1, 100);
  camera.position.set(0, 0, 13);

  scene.add(new AmbientLight(0xffffff, 1.1));
  const key = new DirectionalLight(0xffffff, 2.6); key.position.set(4, 6, 8); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); key.shadow.radius = 6; Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 30 });
  scene.add(key);
  const rim = new PointLight(new Color(C.lime), 40, 20, 2); rim.position.set(-4, 2, -3); scene.add(rim);
  const fill = new PointLight(0xcfe8a0, 12, 18, 2); fill.position.set(3, -3, 5); scene.add(fill);

  const floor = new Mesh(new PlaneGeometry(30, 30), new ShadowMaterial({ opacity: .45 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -2.9; floor.receiveShadow = true; scene.add(floor);

  const frontT = new CanvasTexture(frontC), backT = new CanvasTexture(backC);
  [frontT, backT].forEach(t => { t.colorSpace = SRGBColorSpace; t.anisotropy = renderer.capabilities.getMaxAnisotropy(); });
  const side = new MeshStandardMaterial({ color: 0x2c372a, roughness: .6, metalness: .1 });
  const frontM = new MeshStandardMaterial({ map: frontT, roughness: .62, metalness: .05 });
  const backM = new MeshStandardMaterial({ map: backT, roughness: .62, metalness: .05 });
  const SW = 3, SH = 4, SD = .06;
  const sheet = new Mesh(new BoxGeometry(SW, SH, SD), [side, side, side, side, frontM, backM]);
  sheet.castShadow = true;
  const rig = new Group(); rig.add(sheet); scene.add(rig);

  // grafik çubukları: kâğıdın ön yüzünden yükselir
  const bars = BARS.map((v, i) => {
    const last = i === BARS.length - 1;
    const m = new Mesh(new BoxGeometry(.24, .24, 1), new MeshStandardMaterial({
      color: last ? C.lime : 0x56684d, roughness: .4, metalness: .1, emissive: last ? new Color(C.lime) : new Color(0x000000), emissiveIntensity: last ? .35 : 0,
    }));
    m.castShadow = true;
    m.position.set(-1.12 + i * .32, -.55, SD / 2);
    m.scale.z = .0001; m.userData.v = v; m.visible = false;
    sheet.add(m);
    return m;
  });

  // ---------- durum ----------
  let lastFilled = -1, lastShown = -1, chart = false;
  drawFront(0); drawBack(0);
  const S = { p: 0, mx: 0, my: 0 };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function apply(p, t) {
    const a = ease(seg(p, 0, .26)), f1 = ease(seg(p, .30, .50)), f2 = ease(seg(p, .58, .74)), lay = ease(seg(p, .74, .88)), grow = ease(seg(p, .8, .97));
    const bob = Math.sin(t * 1.2) * .06 * (1 - lay);
    rig.position.y = bob + MathUtils.lerp(0, -.35, lay);
    sheet.rotation.x = MathUtils.lerp(.32, .02, a) - 1.05 * lay + S.my * .12;
    sheet.rotation.y = MathUtils.lerp(-.62, -.08, a) + Math.PI * f1 + Math.PI * f2 + .35 * lay + S.mx * .18;
    sheet.rotation.z = MathUtils.lerp(.08, 0, a) - .12 * lay;
    camera.position.y = MathUtils.lerp(0, 1.2, lay); camera.lookAt(0, MathUtils.lerp(0, -.4, lay), 0);

    const filled = Math.round(seg(p, .04, .28) * 20);
    const wantChart = f2 > .5;
    if (wantChart !== chart) { chart = wantChart; chart ? drawChartBase() : drawFront(filled); frontT.needsUpdate = true; lastFilled = filled; }
    if (!chart && filled !== lastFilled) { drawFront(filled); frontT.needsUpdate = true; lastFilled = filled; }
    const shown = Math.round(seg(p, .42, .58) * PLAN.length);
    if (shown !== lastShown) { drawBack(shown); backT.needsUpdate = true; lastShown = shown; }
    bars.forEach((b, i) => {
      const g = clamp(grow * 1.4 - i * .05);
      b.visible = g > .001;
      const h = Math.max(.0001, b.userData.v * 2.6 * g);
      b.scale.z = h; b.position.z = SD / 2 + h / 2;
    });
    rim.intensity = 40 + 30 * lay;
  }

  // boyut
  function resize() {
    const r = scene3.getBoundingClientRect();
    renderer.setSize(r.width, r.height, false);
    camera.aspect = r.width / r.height;
    camera.position.z = r.width < 500 ? 13.5 : 11.2;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(scene3); resize();

  // kaydırma ilerlemesi → yumuşatılmış p
  const target = { p: 0 };
  ScrollTrigger.create({ trigger: story, start: 'top top', end: 'bottom bottom', onUpdate: s => { target.p = s.progress; } });
  addEventListener('pointermove', e => { S.tmx = e.clientX / innerWidth - .5; S.tmy = e.clientY / innerHeight - .5; }, { passive: true });

  // yalnızca ekrandayken çiz
  let visible = false;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(scene3);
  gsap.ticker.add(time => {
    if (!visible) return;
    S.p += (target.p - S.p) * .12;
    S.mx += ((S.tmx || 0) - S.mx) * .05; S.my += ((S.tmy || 0) - S.my) * .05;
    apply(S.p, time);
    renderer.render(scene, camera);
  });
}
