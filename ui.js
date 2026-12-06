// ÖğrenciOS — arayüz hareket katmanı (v70)
// Uygulama mantığına dokunmaz; sadece görünüm için durum sınıfları ve ortam ışığı ekler.
(() => {
  'use strict';
  const root = document.documentElement;
  const body = document.body;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  /* ortam ışığı imleci izlesin (yalnızca fareli cihazlarda) */
  if (fine && !reduce) {
    let tx = .7, ty = .15, x = tx, y = ty, raf = 0;
    const loop = () => {
      x += (tx - x) * .06; y += (ty - y) * .06;
      root.style.setProperty('--mx', (x * 100).toFixed(2) + '%');
      root.style.setProperty('--my', (y * 100).toFixed(2) + '%');
      raf = Math.abs(tx - x) + Math.abs(ty - y) > .001 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener('pointermove', e => {
      tx = e.clientX / innerWidth; ty = e.clientY / innerHeight;
      if (!raf) raf = requestAnimationFrame(loop);
    }, { passive: true });
  }

  /* hangi sayfadayız: body[data-page] */
  const setPage = () => {
    const p = (location.hash.slice(1) || 'home').split(/[?&]/)[0];
    body.dataset.page = document.getElementById(p) ? p : 'home';
  };
  addEventListener('hashchange', setPage);
  setPage();

  /* bugün sayfası: büyük tarih satırı */
  const intro = document.querySelector('#home .atlas-intro');
  if (intro && !intro.querySelector('.today-date')) {
    const d = new Date();
    const p = document.createElement('p');
    p.className = 'today-date';
    p.textContent = d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', weekday: 'long' });
    intro.append(p);
  }

  /* odak sayacı çalışırken: body[data-timer="running"] */
  const start = document.getElementById('start');
  if (start) {
    const sync = () => {
      const running = /Duraklat/.test(start.textContent);
      const was = body.dataset.timer === 'running';
      body.dataset.timer = running ? 'running' : 'idle';
      if (running && !was && body.dataset.page === 'focus') {
        const card = document.querySelector('#focus .timer-card');
        if (card) card.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      }
    };
    new MutationObserver(sync).observe(start, { childList: true, characterData: true, subtree: true });
    sync();
  }

  /* kartlar ekrana girerken bir kez belirsin */
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    const watch = () => document.querySelectorAll('.page:not([hidden]) .card:not(.is-in)').forEach(c => io.observe(c));
    addEventListener('hashchange', () => requestAnimationFrame(watch));
    watch();
  } else {
    document.querySelectorAll('.card').forEach(c => c.classList.add('is-in'));
  }
})();

/* görev tamamlanınca o satır kısa bir kutlama yapsın */
(() => {
  'use strict';
  document.addEventListener('change', e => {
    const cb = e.target;
    if (!(cb instanceof HTMLInputElement) || cb.type !== 'checkbox' || !cb.checked || !cb.closest('.row-item')) return;
    const label = cb.getAttribute('aria-label');
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.querySelectorAll('.row-item input[type="checkbox"]').forEach(x => {
        if (x.getAttribute('aria-label') === label && x.checked) {
          const r = x.closest('.row-item');
          r.classList.remove('just-done'); void r.offsetWidth; r.classList.add('just-done');
        }
      });
    }));
  }, true);

  /* deneme toplam neti değişince hafifçe zıplasın */
  const net = document.getElementById('exam-net');
  if (net) {
    let last = net.textContent;
    new MutationObserver(() => {
      if (net.textContent === last) return;
      last = net.textContent;
      net.classList.add('bump');
      setTimeout(() => net.classList.remove('bump'), 180);
    }).observe(net, { childList: true, characterData: true, subtree: true });
  }
})();
