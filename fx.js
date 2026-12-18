// Motion and shared interactive pieces: scroll reveal, counters, sparkles, tilt, carousels, lightbox.
(function () {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  /* ---------- reveal on scroll ---------- */
  // Elements fade in when they enter the viewport. A scroll check backs up the observer,
  // so nothing can stay hidden once it has been scrolled to or past.
  let pending = [];
  function check() {
    const vh = innerHeight;
    pending = pending.filter(e => {
      const r = e.getBoundingClientRect();
      if (r.top < vh * .92) { e.classList.add('in'); return false; }
      return true;
    });
  }
  let ticking = false;
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(() => { check(); ticking = false; }); } }, { passive: true });
  addEventListener('resize', check);
  function reveal(root = document) {
    const els = $$('.rv:not(.in), .rv-kids > *:not(.in)', root);
    if (reduce) { els.forEach(e => e.classList.add('in')); return; }
    els.forEach(e => {
      const p = e.parentElement;
      if (p && p.classList.contains('rv-kids')) e.style.setProperty('--d', ([...p.children].indexOf(e) % 8) * 70 + 'ms');
      if (!pending.includes(e)) pending.push(e);
    });
    check();
  }
  window.ZL_reveal = reveal;

  /* ---------- count-up numbers ---------- */
  function counters() {
    $$('[data-count]').forEach(el => {
      const to = +el.dataset.count;
      if (reduce) { el.textContent = to; return; }
      el.textContent = '0';
      const io = new IntersectionObserver(es => {
        if (!es[0].isIntersecting) return; io.disconnect();
        const t0 = performance.now(), dur = 1400;
        const step = now => {
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = Math.round(to * e);
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
      io.observe(el);
    });
  }

  /* ---------- twinkling stars in hero ---------- */
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0c.6 7.2 4.8 11.4 12 12-7.2.6-11.4 4.8-12 12-.6-7.2-4.8-11.4-12-12C7.2 11.4 11.4 7.2 12 0z" fill="currentColor"/></svg>';
  function stars() {
    $$('[data-stars]').forEach(host => {
      const n = +host.dataset.stars || 8;
      for (let i = 0; i < n; i++) {
        const s = document.createElement('i'); s.className = 'star'; s.innerHTML = STAR;
        s.style.left = (5 + Math.random() * 90) + '%'; s.style.top = (5 + Math.random() * 90) + '%';
        s.style.setProperty('--s', (8 + Math.random() * 16).toFixed(0) + 'px');
        s.style.setProperty('--dl', (Math.random() * 4).toFixed(2) + 's');
        s.style.setProperty('--du', (2.5 + Math.random() * 3).toFixed(2) + 's');
        host.append(s);
      }
    });
  }

  /* ---------- sparkle trail that follows the pointer (desktop only) ---------- */
  function trail() {
    if (reduce || !fine) return;
    let last = 0;
    addEventListener('pointermove', e => {
      const now = performance.now(); if (now - last < 45) return; last = now;
      if (!e.target.closest('[data-trail]')) return;
      const s = document.createElement('i'); s.className = 'spark'; s.innerHTML = STAR;
      s.style.left = e.clientX + 'px'; s.style.top = e.clientY + 'px';
      s.style.setProperty('--rx', (Math.random() * 40 - 20) + 'px');
      s.style.color = ['#ffafcc', '#a2d2ff', '#cdb4db', '#ffc8dd'][Math.floor(Math.random() * 4)];
      document.body.append(s); setTimeout(() => s.remove(), 900);
    }, { passive: true });
  }

  /* ---------- 3D tilt on hover (desktop) ---------- */
  function tilt() {
    if (reduce || !fine) return;
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        el.style.setProperty('--gx', (x + .5) * 100 + '%'); el.style.setProperty('--gy', (y + .5) * 100 + '%');
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- carousels with prev/next ---------- */
  function carousels() {
    $$('[data-carousel]').forEach(wrap => {
      const track = wrap.querySelector('.reels, .tex'); if (!track) return;
      const go = d => track.scrollBy({ left: d * track.clientWidth * .8, behavior: reduce ? 'auto' : 'smooth' });
      wrap.querySelector('[data-prev]')?.addEventListener('click', () => go(-1));
      wrap.querySelector('[data-next]')?.addEventListener('click', () => go(1));
      track.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); });
    });
  }

  /* ---------- scroll progress + back to top ---------- */
  function progress() {
    const bar = document.createElement('div'); bar.className = 'progress'; document.body.append(bar);
    const top = document.createElement('button'); top.className = 'totop'; top.type = 'button'; top.setAttribute('aria-label', 'Top');
    top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg>';
    top.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
    document.body.append(top);
    const on = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      top.classList.toggle('on', scrollY > innerHeight * 1.2);
    };
    addEventListener('scroll', on, { passive: true }); on();
  }

  /* ---------- shared lightbox: items = [{type:'img'|'video', src, poster, cap}] ---------- */
  let lb, items = [], idx = 0, lastFocus;
  function buildLb() {
    lb = document.createElement('div'); lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = `<div class="lb__stage"></div><div class="lb__cap"></div>
      <button class="lb__close" type="button" aria-label="Close">×</button>
      <button class="lb__prev" type="button" aria-label="Previous">‹</button>
      <button class="lb__next" type="button" aria-label="Next">›</button><div class="lb__count"></div>`;
    document.body.append(lb);
    lb.querySelector('.lb__close').onclick = close;
    lb.querySelector('.lb__prev').onclick = () => show(idx - 1);
    lb.querySelector('.lb__next').onclick = () => show(idx + 1);
    lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb__stage')) close(); });
    document.addEventListener('keydown', e => {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1);
    });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1)); x0 = null; });
  }
  function show(i) {
    idx = (i + items.length) % items.length; const it = items[idx];
    const st = lb.querySelector('.lb__stage');
    st.innerHTML = it.type === 'img' ? `<img src="${it.src}" alt="${it.cap || ''}">`
      : `<video src="${it.src}" poster="${it.poster || ''}" autoplay muted loop playsinline controls></video>`;
    st.firstElementChild.classList.add('pop');
    lb.querySelector('.lb__cap').textContent = it.cap || '';
    lb.querySelector('.lb__count').textContent = `${idx + 1} / ${items.length}`;
    lb.classList.toggle('single', items.length < 2);
  }
  function close() { lb.classList.remove('is-open'); lb.querySelector('.lb__stage').innerHTML = ''; document.body.classList.remove('noscroll'); lastFocus && lastFocus.focus(); }
  window.ZL = window.ZL || {};
  ZL.lightbox = (list, start = 0) => {
    if (!lb) buildLb(); items = list; lastFocus = document.activeElement;
    show(start); lb.classList.add('is-open'); document.body.classList.add('noscroll'); lb.querySelector('.lb__close').focus();
  };

  /* ---------- marquee of shade names ---------- */
  function marquee() {
    $$('[data-marquee]').forEach(m => {
      if (!window.ZL_PALETTE) return;
      const all = ZL_PALETTE.flatMap(l => l.items).filter((_, i) => i % 3 === 0).slice(0, 28);
      const row = all.map(i => `<span><i style="background:${i.hex}"></i>${i.name}</span>`).join('');
      m.innerHTML = `<div class="marquee__track">${row}${row}</div>`;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    stars(); marquee(); reveal(); counters(); trail(); tilt(); carousels(); progress();
    requestAnimationFrame(() => document.body.classList.add('ready'));
  });
})();
