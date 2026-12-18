(function () {
  const D = window.ZL_I18N, IG = window.ZL_IG;
  const page = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  const qLang = new URLSearchParams(location.search).get('lang');
  let lang = (qLang === 'en' || qLang === 'ru') ? qLang : store.get('zl-lang', 'ru');
  if (qLang === lang) store.set('zl-lang', lang);
  const t = k => (D[lang] && D[lang][k]) || D.ru[k] || k;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const igIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".9" fill="currentColor" stroke="none"/></svg>';
  window.ZL = { t, esc, igIcon, store, get lang() { return lang; } };

  /* ---------- shared header + footer ---------- */
  const links = [['index.html', 'nav.home', 'home'], ['about.html', 'nav.about', 'about'], ['system.html', 'nav.system', 'system'],
    ['colors.html', 'nav.colors', 'colors'], ['gallery.html', 'nav.gallery', 'gallery'], ['contact.html', 'nav.contact', 'contact']];
  const hdr = document.createElement('header');
  hdr.className = 'hdr';
  hdr.innerHTML = `<div class="wrap hdr__in">
    <a class="hdr__brand" href="index.html" aria-label="ZURI LUZ"><span class="logo logo--mark"></span><span class="logo logo--line"></span></a>
    <nav class="nav" id="nav" aria-label="Main">
      ${links.map(([h, k, p]) => `<a href="${h}" data-i18n="${k}"${p === page ? ' aria-current="page"' : ''}></a>`).join('')}
      <a class="btn nav__order" href="${IG}" target="_blank" rel="noopener">${igIcon}<span data-i18n="cta.order"></span></a>
    </nav>
    <div class="lang" role="group" aria-label="Language"><button type="button" data-lang="ru">RU</button><button type="button" data-lang="en">EN</button></div>
    <a class="btn" href="${IG}" target="_blank" rel="noopener">${igIcon}<span data-i18n="nav.order"></span></a>
    <button class="burger" type="button" aria-controls="nav" aria-expanded="false"><span class="sr" data-i18n="nav.menu"></span><span></span><span></span></button>
  </div>`;
  document.body.prepend(hdr);

  const ftr = document.createElement('footer');
  ftr.className = 'ftr';
  ftr.innerHTML = `<div class="wrap">
    <div class="ftr__top">
      <div><span class="logo logo--stack"></span><p data-i18n="footer.line"></p></div>
      <nav aria-label="Footer">${links.map(([h, k]) => `<a href="${h}" data-i18n="${k}"></a>`).join('')}</nav>
      <div><h4>Instagram</h4><p data-i18n="footer.orders"></p><a class="btn btn--light" href="${IG}" target="_blank" rel="noopener">${igIcon}@zuriluz_official_yerevan</a></div>
    </div>
    <div class="ftr__bot"><span>© ${new Date().getFullYear()} ZURI LUZ. <span data-i18n="footer.rights"></span></span><span>Yerevan</span></div>
  </div>`;
  document.body.append(ftr);

  const burger = $('.burger'), nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    nav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
  });
  addEventListener('scroll', () => hdr.classList.toggle('is-scrolled', scrollY > 8), { passive: true });

  /* ---------- language ---------- */
  const renderers = [];
  window.ZL.onLang = fn => { renderers.push(fn); };
  function applyLang() {
    document.documentElement.lang = lang;
    renderers.forEach(fn => fn());
    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-ph]').forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    if (document.body.dataset.title) document.title = t(document.body.dataset.title);
  }
  $$('.lang button').forEach(b => b.addEventListener('click', () => {
    lang = b.dataset.lang; store.set('zl-lang', lang); applyLang();
    const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(null, '', u);
  }));

  /* ---------- toast ---------- */
  let toastEl, toastT;
  window.ZL.toast = msg => {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); document.body.append(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 2200);
  };
  window.ZL.copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea'); ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.append(ta); ta.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (_) {} ta.remove(); return ok;
    }
  };

  /* ---------- videos: play only while on screen ---------- */
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Muted inline autoplay; if the browser refuses (low-power mode, data saver), a play button appears and a tap plays it.
  const playBtn = '<svg viewBox="0 0 10 12" aria-hidden="true"><path d="M0 0l10 6-10 6z" fill="currentColor"/></svg>';
  const tryPlay = v => { const p = v.play(); if (p && p.catch) p.catch(() => v.parentElement.classList.add('is-paused')); };
  window.ZL.watchVideos = (root = document) => {
    const vids = $$('video[data-auto]', root);
    vids.forEach(v => {
      if (v.dataset.wired) return; v.dataset.wired = 1;
      v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('webkit-playsinline', '');
      v.preload = 'metadata';
      const host = v.parentElement;
      host.classList.add('vhost');
      if (!host.querySelector('.vplay') && !v.closest('.gi')) {
        const b = document.createElement('span'); b.className = 'vplay'; b.innerHTML = playBtn; host.append(b);
      }
      v.addEventListener('playing', () => host.classList.remove('is-paused'));
      v.addEventListener('pause', () => { if (v.userPaused) host.classList.add('is-paused'); });
      if (!v.closest('.gi')) host.addEventListener('click', e => {
        if (e.target.closest('a')) return;
        v.userPaused = !v.paused; v.paused ? tryPlay(v) : v.pause();
      });
      if (reduce) host.classList.add('is-paused');
    });
    if (reduce) return;
    if (!('IntersectionObserver' in window)) { vids.forEach(tryPlay); return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) { if (!v.userPaused) tryPlay(v); } else if (!v.paused) v.pause();
    }), { threshold: .2 });
    vids.forEach(v => io.observe(v));
  };

  // page scripts load after this file and register their renderers before DOMContentLoaded
  document.addEventListener('DOMContentLoaded', () => { applyLang(); window.ZL.watchVideos(); });
})();
