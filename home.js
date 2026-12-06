// ÖğrenciOS Atlas — tanıtım sayfası etkileşimleri (v60)
(() => {
  'use strict';
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- üst bar ---------- */
  const top = document.querySelector('.top');
  if (top) {
    const onScroll = () => top.classList.toggle('is-scrolled', scrollY > 8);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- optik form demosu ---------- */
  const box = document.getElementById('bubbles');
  if (box) {
    const L = ['A', 'B', 'C', 'D', 'E'];
    const KEY = [1, 3, 0, 2, 4, 0, 2, 1, 3, 1, 4, 2, 0, 3, 1, 2, 4, 0, 3, 1];
    const TOPICS = [
      ['Sözcükte anlam', 0, 4],
      ['Cümlede anlam', 5, 9],
      ['Paragraf', 10, 14],
      ['Dil bilgisi', 15, 17],
      ['Yazım ve noktalama', 18, 19],
    ];
    // Örnek öğrenci: 14 doğru, 4 yanlış, 2 boş → 13 net
    const SAMPLE = KEY.slice();
    SAMPLE[6] = 4; SAMPLE[11] = 0; SAMPLE[13] = 2; SAMPLE[16] = 1;
    SAMPLE[14] = -1; SAMPLE[18] = -1;

    let ans = new Array(20).fill(-1);
    const rows = [];
    const frag = document.createDocumentFragment();
    for (let q = 0; q < 20; q++) {
      const row = document.createElement('div');
      row.className = 'row';
      const n = document.createElement('span');
      n.className = 'qn';
      n.textContent = q + 1;
      n.setAttribute('aria-hidden', 'true');
      row.append(n);
      const btns = L.map((l, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'bub';
        b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', `${q + 1}. soru, ${l} şıkkı`);
        b.innerHTML = `<span>${l}</span>`;
        b.addEventListener('click', () => { stop(); set(q, ans[q] === i ? -1 : i); update(); });
        row.append(b);
        return b;
      });
      rows.push({ row, btns });
      frag.append(row);
    }
    box.append(frag);

    function set(q, v) {
      ans[q] = v;
      rows[q].btns.forEach((b, i) => {
        const on = i === v;
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        b.classList.toggle('is-wrong', on && v !== KEY[q]);
      });
    }

    const $ = id => document.getElementById(id);
    const netEl = $('net'), dEl = $('t-d'), yEl = $('t-y'), bEl = $('t-b'), routeEl = $('route');
    let shownNet = 0, tween = 0, lastRoute = '';
    const fmt = v => (Math.round(v * 100) / 100).toLocaleString('tr-TR', { maximumFractionDigits: 2 });

    function animateNet(to) {
      cancelAnimationFrame(tween);
      if (reduce) { shownNet = to; netEl.textContent = fmt(to); return; }
      const from = shownNet, t0 = performance.now(), dur = 420;
      const step = t => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        shownNet = from + (to - from) * e;
        netEl.textContent = fmt(p === 1 ? to : Math.round(shownNet * 4) / 4);
        if (p < 1) tween = requestAnimationFrame(step);
      };
      tween = requestAnimationFrame(step);
    }

    function update() {
      let d = 0, y = 0, b = 0;
      ans.forEach((a, q) => { if (a < 0) b++; else if (a === KEY[q]) d++; else y++; });
      dEl.textContent = d; yEl.textContent = y; bEl.textContent = b;
      animateNet(d - y / 4);

      const miss = TOPICS.map(([name, s, e]) => {
        let m = 0;
        for (let q = s; q <= e; q++) if (ans[q] !== KEY[q]) m++;
        return { name, m };
      }).filter(t => t.m).sort((a, z) => z.m - a.m).slice(0, 3);

      const html = miss.length
        ? miss.map(t => `<li><span>${t.name}</span><em>${20 + t.m * 10} dk</em></li>`).join('')
        : '<li class="done"><span>Hepsi doğru, yeni konuya geç</span><em>45 dk</em></li>';
      if (html !== lastRoute) { routeEl.innerHTML = html; lastRoute = html; }
    }

    // açılış: kâğıt soru soru dolar
    let timer = 0, playing = false;
    function stop() { if (playing) { clearTimeout(timer); playing = false; } }
    function play() {
      stop();
      ans = new Array(20).fill(-1);
      for (let q = 0; q < 20; q++) set(q, -1);
      shownNet = 0; lastRoute = '';
      update();
      if (reduce) { SAMPLE.forEach((v, q) => set(q, v)); update(); return; }
      playing = true;
      let q = 0;
      const next = () => {
        if (!playing) return;
        set(q, SAMPLE[q]);
        rows[q].row.classList.add('flash');
        const r = rows[q].row;
        setTimeout(() => r.classList.remove('flash'), 300);
        update();
        q++;
        if (q < 20) timer = setTimeout(next, 85);
        else playing = false;
      };
      timer = setTimeout(next, 650);
    }

    const reset = document.getElementById('sheet-reset');
    if (reset) reset.addEventListener('click', play);

    // ekranda görünce başlat
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => {
        if (es.some(e => e.isIntersecting)) { io.disconnect(); play(); }
      }, { threshold: .35 });
      io.observe(box);
    } else play();
  }

  /* ---------- ekran sekmeleri ---------- */
  const tabs = [...document.querySelectorAll('.tabs [role="tab"]')];
  const ink = document.querySelector('.tab-ink');
  if (tabs.length && ink) {
    const place = t => {
      ink.style.width = t.offsetWidth + 'px';
      ink.style.transform = `translateX(${t.offsetLeft}px)`;
    };
    const select = (t, focus) => {
      tabs.forEach(x => {
        const on = x === t;
        x.setAttribute('aria-selected', on);
        x.tabIndex = on ? 0 : -1;
        document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
      });
      place(t);
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', e => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { e.preventDefault(); select(tabs[(i + d + tabs.length) % tabs.length], true); }
      });
    });
    const init = () => place(tabs.find(t => t.getAttribute('aria-selected') === 'true') || tabs[0]);
    init();
    if (document.fonts) document.fonts.ready.then(init);
    addEventListener('resize', init);
  }
})();

/* imleç ışığı ve optik formun eğimi */
(() => {
  'use strict';
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const root = document.documentElement, sheet = document.getElementById('sheet');
  let raf = 0, ex = 0, ey = 0;
  addEventListener('pointermove', e => {
    ex = e.clientX; ey = e.clientY;
    if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      root.style.setProperty('--mx', (ex / innerWidth * 100).toFixed(1) + '%');
      root.style.setProperty('--my', (ey / innerHeight * 100).toFixed(1) + '%');
      if (sheet) {
        const r = sheet.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const dx = (ex - (r.left + r.width / 2)) / innerWidth, dy = (ey - (r.top + r.height / 2)) / innerHeight;
        sheet.style.setProperty('--ty', (dx * 10).toFixed(2) + 'deg');
        sheet.style.setProperty('--tx', (-dy * 8).toFixed(2) + 'deg');
      }
    });
  }, { passive: true });
})();
