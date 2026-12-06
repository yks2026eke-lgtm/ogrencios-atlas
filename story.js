// ÖğrenciOS — kaydırmalı optik form sahnesi (v62)
(() => {
  'use strict';
  const story = document.getElementById('hikaye');
  const card = document.getElementById('card3d');
  if (!story || !card) return;

  const stage = story.querySelector('.stage');
  const beats = [...story.querySelectorAll('.beat')];
  const grid = document.getElementById('f-grid');
  const netEl = document.getElementById('f-net');
  const plan = document.getElementById('plan');
  const bars = document.getElementById('bars');
  const glow = story.querySelector('.glow');
  const floor = story.querySelector('.floor');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // --- içerik ---
  const KEY = [2, 0, 3, 1, 4, 2, 1, 0, 3, 2, 4, 1, 0, 2, 3, 1, 4, 0, 2, 3];
  const ANS = KEY.map((k, i) => ([4, 9, 13, 17].includes(i) ? (k + 2) % 5 : [11, 18].includes(i) ? -1 : k));
  const bubbles = [];
  for (let q = 0; q < 20; q++) {
    const row = document.createElement('div');
    row.className = 'f-row';
    row.innerHTML = `<i>${q + 1}</i>` + '<b></b>'.repeat(5);
    const bs = [...row.querySelectorAll('b')];
    if (ANS[q] >= 0) {
      const b = bs[ANS[q]];
      if (ANS[q] !== KEY[q]) b.classList.add('no');
      bubbles.push(b);
    } else bubbles.push(null);
    grid.append(row);
  }

  const PLAN = [
    ['Pzt', 'Problemler', '40 dk'],
    ['Sal', 'Üslü sayılar', '30 dk'],
    ['Çar', 'Paragraf', '40 dk'],
    ['Per', 'Problemler tekrar', '30 dk', true],
    ['Cum', 'Deneme analizi', '20 dk'],
    ['Cmt', 'Fonksiyonlar', '45 dk'],
    ['Paz', 'Dinlenme', '—'],
  ];
  const planItems = PLAN.map(([d, t, m, today]) => {
    const li = document.createElement('li');
    if (today) li.className = 'today';
    li.innerHTML = `<span>${d}</span>${t}<em>${m}</em>`;
    plan.append(li);
    return li;
  });

  [38, 42, 40, 51, 49, 58, 62, 74].forEach(v => {
    const i = document.createElement('i');
    i.style.setProperty('--v', v + '%');
    bars.append(i);
  });

  // --- yardımcılar ---
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const lerp = (a, b, t) => a + (b - a) * t;
  const fmt = v => (Math.round(v * 100) / 100).toLocaleString('tr-TR');

  let lastStep = -1, lastFilled = -1, lastPlan = -1, chart = false;

  function render(p) {
    // açı
    const a = ease(seg(p, 0, .26));
    const flip1 = ease(seg(p, .32, .52));
    const flip2 = ease(seg(p, .64, .82));
    const settle = ease(seg(p, .84, 1));
    const rx = lerp(16, 5, a) + lerp(0, 6, settle);
    const ry = lerp(-24, -6, a) - 174 * flip1 - 180 * flip2 - 10 * settle;
    const rz = lerp(3, 0, a);
    card.style.setProperty('--rx', rx.toFixed(2) + 'deg');
    card.style.setProperty('--ry', ry.toFixed(2) + 'deg');
    card.style.setProperty('--rz', rz.toFixed(2) + 'deg');

    // ışık ve gölge açıya göre
    const rad = ry * Math.PI / 180;
    const facing = Math.abs(Math.cos(rad));
    card.style.setProperty('--sheen', (0.25 + 0.55 * facing).toFixed(2));
    card.style.setProperty('--sheen-a', (120 + Math.sin(rad) * 60).toFixed(0) + 'deg');
    glow.style.setProperty('--gx', (Math.sin(rad) * 40).toFixed(1));
    glow.style.setProperty('--gy', (lerp(20, -10, p)).toFixed(1));
    floor.style.setProperty('--fs', (0.7 + 0.3 * facing).toFixed(2));

    // 1) şıklar dolar
    const filled = Math.round(seg(p, .04, .28) * 20);
    if (filled !== lastFilled) {
      let d = 0, y = 0;
      bubbles.forEach((b, i) => {
        const on = i < filled;
        if (b) b.classList.toggle('on', on);
        if (on && ANS[i] >= 0) (ANS[i] === KEY[i] ? d++ : y++);
      });
      netEl.textContent = fmt(d - y / 4);
      lastFilled = filled;
    }

    // 2) plan satırları
    const shown = Math.round(seg(p, .46, .62) * PLAN.length);
    if (shown !== lastPlan) {
      planItems.forEach((li, i) => li.classList.toggle('on', i < shown));
      lastPlan = shown;
    }

    // 3) ön yüz grafiğe dönüşür (kart arkası dönükken değiştir)
    const wantChart = flip2 > .5;
    if (wantChart !== chart) { card.classList.toggle('show-chart', wantChart); chart = wantChart; }
    card.style.setProperty('--grow', ease(seg(p, .8, .96)).toFixed(3));

    // metin adımları
    const step = p < .34 ? 0 : p < .66 ? 1 : 2;
    if (step !== lastStep) {
      beats.forEach((b, i) => {
        b.classList.toggle('is-on', i === step);
        b.classList.toggle('is-past', i < step);
      });
      stage.dataset.step = step;
      lastStep = step;
    }
    stage.style.setProperty('--p', p.toFixed(3));
  }

  if (reduce) {
    render(.3);
    planItems.forEach(li => li.classList.add('on'));
    beats.forEach(b => b.classList.add('is-on'));
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const r = story.getBoundingClientRect();
    const total = story.offsetHeight - innerHeight;
    render(total > 0 ? clamp(-r.top / total) : 0);
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  update();
})();
