// ÖğrenciOS — uygulama "an"ları (v80): Bugün paneli, kayan rakamlı sayaç, kutlama, koç düşünme sahnesi
// Uygulama mantığını değiştirmez; app.js'deki `state`i yalnızca okur.
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = id => document.getElementById(id);
  const S = () => { try { return typeof state !== 'undefined' ? state : null; } catch { return null; } }; // eslint-disable-line no-undef
  const key = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const TYT = '2027-06-19'; // ÖSYM 2027 takvimi: TYT 19 Haziran 2027

  /* sayıyı yumuşakça say */
  function countTo(el, to, dur = 900, fmt = v => Math.round(v)) {
    if (reduce) { el.textContent = fmt(to); return; }
    const from = Number(el.dataset.v || 0), t0 = performance.now();
    el.dataset.v = to;
    const step = t => {
      const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(from + (to - from) * e);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  /* ================= Bugün paneli ================= */
  const home = $('home');
  const intro = home && home.querySelector('.atlas-intro');
  let panel;
  if (intro) {
    const h1 = intro.querySelector('h1');
    const hr = new Date().getHours();
    if (h1) h1.textContent = hr < 5 ? 'İyi geceler' : hr < 12 ? 'Günaydın' : hr < 18 ? 'İyi günler' : 'İyi akşamlar';
    // komuta merkezi: sayaç ortada, görevler solda, seri ve hafta sağda
    home.classList.add('cc');
    const count = document.createElement('div');
    count.className = 'cc-count';
    count.innerHTML = '<b data-k="days">0</b><p>gün kaldı<br><small data-k="exam">TYT\'ye</small></p>';
    intro.append(count);
    const core = document.createElement('section');
    core.className = 'cc-core card';
    core.setAttribute('aria-label', 'Bugünkü odak');
    core.innerHTML = `
      <div class="cc-ring">
        <svg viewBox="0 0 220 220" aria-hidden="true"><defs><linearGradient id="ccg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9ffb8"/><stop offset="1" stop-color="#b8de62"/></linearGradient></defs>
          <circle class="tr-bg" cx="110" cy="110" r="96"/><circle class="tr-fg" cx="110" cy="110" r="96" pathLength="100"/>
          <g class="ticks">${Array.from({ length: 60 }, (_, i) => `<line x1="110" y1="6" x2="110" y2="${i % 5 ? 11 : 15}" transform="rotate(${i * 6} 110 110)"/>`).join('')}</g></svg>
        <div class="cc-mid"><b data-k="min">0</b><small>/ <span data-k="goal">90</span> dk bugün</small></div>
      </div>`;
    const hero = home.querySelector('.atlas-hero');
    const note = document.getElementById('simple-hero-note'), btn = document.getElementById('today-action');
    if (note) core.append(note);
    if (btn) core.append(btn);
    if (hero) hero.closest('.atlas-home-top').hidden = true;
    const side = document.createElement('section');
    side.className = 'cc-side';
    side.innerHTML = `
      <div class="tp-card tp-streak"><b data-k="streak">0</b><p>günlük seri<br><small>her gün biraz</small></p></div>
      <div class="tp-card tp-week"><div class="wk" data-k="week"></div><p>Son 7 gün</p></div>`;
    const tasks = home.querySelector('.today-card');
    intro.after(core); core.after(side);
    if (tasks) core.before(tasks);
    panel = home;
  }
  const K = k => panel && panel.querySelector(`[data-k="${k}"]`);

  function renderPanel() {
    const s = S(); if (!panel || !s) return;
    const today = key(new Date());
    const min = s.history?.[today]?.minutes || 0;
    const goal = s.settings?.goalMin || 90;
    countTo(K('min'), min);
    K('goal').textContent = goal;
    home.querySelector('.cc-ring .tr-fg').style.setProperty('--p', Math.min(100, Math.round(min / goal * 100)));
    // sınav geri sayımı
    const target = s.settings?.goalDate || TYT;
    const days = Math.max(0, Math.ceil((new Date(target + 'T10:00:00') - new Date()) / 864e5));
    countTo(K('days'), days, 1200);
    K('exam').textContent = s.settings?.goalDate ? 'sınavına' : "TYT'ye (19 Haz)";
    // seri: bugünden geriye kesintisiz odaklanılan gün
    let streak = 0; const d = new Date();
    if (!(s.history?.[key(d)]?.minutes > 0)) d.setDate(d.getDate() - 1);
    while (s.history?.[key(d)]?.minutes > 0 && streak < 999) { streak++; d.setDate(d.getDate() - 1); }
    countTo(K('streak'), streak);
    // hafta ısı şeridi
    const wk = K('week'); wk.replaceChildren();
    for (let i = 6; i >= 0; i--) {
      const x = new Date(); x.setDate(x.getDate() - i);
      const m = s.history?.[key(x)]?.minutes || 0;
      const c = document.createElement('i');
      c.style.setProperty('--h', Math.min(1, m / goal));
      c.title = `${x.toLocaleDateString('tr-TR', { weekday: 'short', day: 'numeric' })}: ${m} dk`;
      if (i === 0) c.className = 'now';
      wk.append(c);
    }
  }

  /* ================= kayan rakamlı sayaç ================= */
  const clock = $('clock');
  if (clock && !reduce) {
    const roll = document.createElement('div');
    roll.className = 'roll'; roll.setAttribute('aria-hidden', 'true');
    clock.after(roll); clock.classList.add('roll-src');
    const cols = [];
    const build = txt => {
      roll.replaceChildren(); cols.length = 0;
      [...txt].forEach(ch => {
        if (/\d/.test(ch)) {
          const w = document.createElement('span'); w.className = 'rd';
          const strip = document.createElement('span'); strip.className = 'rs';
          for (let n = 0; n <= 9; n++) { const s = document.createElement('span'); s.textContent = n; strip.append(s); }
          w.append(strip); roll.append(w); cols.push(strip);
        } else { const s = document.createElement('span'); s.className = 'rc'; s.textContent = ch; roll.append(s); cols.push(null); }
      });
    };
    const sync = () => {
      const txt = clock.textContent.trim();
      if (cols.length !== txt.length) build(txt);
      [...txt].forEach((ch, i) => { if (cols[i]) cols[i].style.transform = `translateY(${-Number(ch) * 10}%)`; });
    };
    new MutationObserver(sync).observe(clock, { childList: true, characterData: true, subtree: true });
    sync();
  }

  /* ================= kutlama: günün bütün görevleri bitti ================= */
  function confetti(x, y) {
    if (reduce) return;
    const c = document.createElement('canvas'); c.className = 'confetti';
    c.width = innerWidth * devicePixelRatio; c.height = innerHeight * devicePixelRatio;
    document.body.append(c);
    const g = c.getContext('2d'); g.scale(devicePixelRatio, devicePixelRatio);
    const cols = ['#d4f28c', '#e4ffad', '#f2f3e9', '#9bdcc0', '#f2b36f'];
    const P = Array.from({ length: 140 }, () => ({
      x, y, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * Math.PI,
      vr: (Math.random() - .5) * .4, w: 6 + Math.random() * 6, h: 3 + Math.random() * 4, c: cols[(Math.random() * cols.length) | 0],
    }));
    const t0 = performance.now();
    const step = t => {
      const age = t - t0; g.clearRect(0, 0, innerWidth, innerHeight);
      P.forEach(p => {
        p.vy += .38; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
        g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.globalAlpha = Math.max(0, 1 - age / 2200);
        g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore();
      });
      if (age < 2300) requestAnimationFrame(step); else c.remove();
    };
    requestAnimationFrame(step);
  }
  document.addEventListener('change', e => {
    const cb = e.target;
    if (!(cb instanceof HTMLInputElement) || cb.type !== 'checkbox' || !cb.checked || !cb.closest('.row-item')) return;
    const r = cb.getBoundingClientRect();
    setTimeout(() => {
      const s = S(); if (!s) return;
      const t = key(new Date()); const ts = s.tasks.filter(x => x.date === t);
      if (ts.length && ts.every(x => x.done)) {
        confetti(r.left + r.width / 2, r.top);
        const toast = document.createElement('div'); toast.className = 'win-toast'; toast.setAttribute('role', 'status');
        toast.textContent = 'Bugünün bütün görevleri bitti. Helal!';
        document.body.append(toast); setTimeout(() => toast.remove(), 3200);
      }
    }, 60);
  }, true);

  /* ================= Koç: düşünme sahnesi ================= */
  const form = $('coach-form'), result = $('coach-result');
  if (form && result && !reduce) {
    form.addEventListener('submit', () => {
      requestAnimationFrame(() => {
        if (result.hidden) return;
        result.classList.add('is-thinking');
        let ov = result.querySelector('.think');
        if (!ov) {
          ov = document.createElement('div'); ov.className = 'think'; ov.setAttribute('aria-hidden', 'true');
          ov.innerHTML = '<p>Denemelerin okunuyor</p><p>Eksik konular sıralanıyor</p><p>Hafta günlere dağıtılıyor</p>';
          result.append(ov);
        }
        const steps = [...ov.children]; steps.forEach(s => s.className = '');
        steps.forEach((s, i) => setTimeout(() => { s.className = 'on'; if (steps[i - 1]) steps[i - 1].className = 'done'; }, i * 450));
        setTimeout(() => { steps.at(-1).className = 'done'; }, steps.length * 450);
        setTimeout(() => { result.classList.remove('is-thinking'); result.classList.add('is-revealed'); setTimeout(() => result.classList.remove('is-revealed'), 1200); },
          steps.length * 450 + 250);
        result.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }, true);
  }

  /* ================= güncellemeler ================= */
  const refresh = () => { renderPanel(); };
  addEventListener('ogrencios-data-change', refresh);
  addEventListener('hashchange', () => { if (location.hash === '#home' || !location.hash) refresh(); });
  setInterval(refresh, 30000);
  // app.js state'i yüklesin diye bir kare bekle
  requestAnimationFrame(() => requestAnimationFrame(refresh));
})();

/* ================= Plan: hafta şeridi üstte, günlerde mini ilerleme ================= */
(() => {
  'use strict';
  const page = document.getElementById('tasks');
  const cal = document.getElementById('calendar');
  if (!page || !cal) return;
  const calCard = cal.closest('.card');
  const title = page.querySelector('.page-title');
  if (calCard && title) { calCard.classList.add('week-strip'); title.after(calCard); const h = calCard.querySelector('h2'); if (h) h.textContent = 'Bu hafta'; }
  const deco = () => {
    cal.querySelectorAll('.cal-day').forEach((d, i) => {
      const b = d.querySelector('b'); if (!b) return;
      const [done, all] = b.textContent.split('/').map(Number);
      const p = all ? done / all : 0;
      d.style.setProperty('--p', p);
      d.classList.toggle('is-today', i === 0);
      d.classList.toggle('is-full', all > 0 && done === all);
      d.classList.toggle('is-empty', !all);
    });
  };
  new MutationObserver(deco).observe(cal, { childList: true });
  deco();
})();

/* ================= Koç: adım göstergesi ================= */
(() => {
  'use strict';
  const page = document.getElementById('coach');
  const grid = page && page.querySelector('.coach-grid');
  if (!grid || page.querySelector('.coach-steps')) return;
  const steps = document.createElement('ol');
  steps.className = 'coach-steps';
  steps.innerHTML = '<li><b>1</b><span>Hedefini ve süreni gir</span></li><li><b>2</b><span>Eksik konularını ekle</span></li><li><b>3</b><span>Planını oluştur ve görevlerine aktar</span></li>';
  grid.before(steps);
  const lis = [...steps.children];
  const form = document.getElementById('coach-form');
  const mark = n => lis.forEach((l, i) => { l.classList.toggle('on', i === n); l.classList.toggle('done', i < n); });
  mark(0);
  form && form.addEventListener('focusin', e => {
    const id = e.target.id || '';
    mark(/subject|topic/.test(id) ? 1 : /generate|replace/.test(id) ? 2 : 0);
  });
  const res = document.getElementById('coach-result');
  res && new MutationObserver(() => { if (!res.hidden) lis.forEach(l => { l.classList.remove('on'); l.classList.add('done'); }); }).observe(res, { attributes: true, attributeFilter: ['hidden'] });
})();
