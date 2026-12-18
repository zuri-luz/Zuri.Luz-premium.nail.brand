(function () {
  const { t, esc } = ZL;
  const P = ZL_PRODUCTS, R = ZL_ROUTINES;
  const pal = Object.fromEntries(ZL_PALETTE.map(l => [l.id, l]));
  const stageKey = { prep: 'st.prep', base: 'st.base', build: 'st.build', colour: 'st.colour', finish: 'st.finish' };
  let routine = (location.hash.match(/^#r-(\w+)/) || [])[1] || 'all';
  const nav = document.getElementById('sysnav'), list = document.getElementById('syslist');

  function media(p) {
    if (p.video) return `<div class="nail"><video data-auto muted loop playsinline preload="none" poster="assets/video/${p.video}.jpg" src="assets/video/${p.video}.mp4"></video></div>`;
    if (p.img) return `<div class="nail"><img src="assets/img/${p.img}.jpg" alt="${esc(p.name)}" loading="lazy"></div>`;
    return `<div class="prod__ph" aria-hidden="true"><span class="logo logo--mark"></span></div>`;
  }
  function shades(p) {
    if (!p.palette) return '';
    const l = pal[p.palette];
    return `<div class="tipsmall">${l.items.slice(0, 10).map(i => `<i style="background:${i.hex}" title="${esc(i.code + ' ' + i.name)}"></i>`).join('')}</div>
      <p style="margin-top:10px"><a class="link" href="colors.html#${l.id}">${esc(t('sys.shades'))}: ${l.items.length}</a></p>`;
  }

  function render() {
    nav.innerHTML = P.map(p => `<li data-id="${p.id}"><a href="#${p.id}">${esc(p.name)}</a></li>`).join('');
    list.innerHTML = P.map((p, i) => {
      const c = p[ZL.lang] || p.ru;
      return `<article class="prod rv" id="${p.id}" data-id="${p.id}">
        <div>
          <div class="prod__step"><span class="js-step">${esc(t('sys.step'))} ${i + 1}</span><span>${esc(t(stageKey[p.stage]))}</span></div>
          <h2>${esc(p.name)}</h2>
          <p class="prod__tag">${esc(c.tag)}</p>
          <div class="prod__meta">
            <span>${esc(p.cure ? t('sys.cure') : t('sys.cure0'))}</span>
            ${p.hemaFree ? `<span class="hf">${esc(t('sys.hema'))}</span>` : ''}
            ${p.vol ? `<span>${esc(p.vol)}</span>` : ''}
          </div>
          <p>${esc(c.text)}</p>
          <div class="prod__cols">
            <div><h3>${esc(t('sys.use'))}</h3><ul>${c.use.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div><h3>${esc(t('sys.pros'))}</h3><ul>${c.pros.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
            <div class="prod__how"><h3>${esc(t('sys.how'))}</h3><p>${esc(c.how)}</p></div>
          </div>
        </div>
        <div class="prod__media">${media(p)}${shades(p)}</div>
        ${p.gallery ? `<div class="prod__gal">${p.gallery.map(g => `<button type="button" class="pg" data-src="assets/img/${g}.jpg"><img src="assets/img/${g}.jpg" alt="${esc(p.name)}" loading="lazy"></button>`).join('')}</div>` : ''}
      </article>`;
    }).join('');
    applyRoutine();
    ZL.watchVideos(list);
    spy();
    if (window.ZL_reveal) ZL_reveal(list);
  }

  function applyRoutine() {
    const on = routine === 'all' ? P.map(p => p.id) : R[routine];
    document.querySelectorAll('.routine .chip').forEach(b => b.setAttribute('aria-pressed', b.dataset.r === routine));
    P.forEach((p, i) => {
      const idx = on.indexOf(p.id), off = idx < 0;
      const art = list.querySelector(`[data-id="${p.id}"]`), li = nav.querySelector(`[data-id="${p.id}"]`);
      art.classList.toggle('is-off', off); li.classList.toggle('is-off', off);
      art.querySelector('.js-step').textContent = off ? t('sys.step') + ' —' : `${t('sys.step')} ${idx + 1}`;
    });
  }
  document.querySelectorAll('.routine .chip').forEach(b => b.addEventListener('click', () => {
    routine = b.dataset.r; applyRoutine();
    history.replaceState(null, '', routine === 'all' ? location.pathname : '#r-' + routine);
    const first = routine === 'all' ? P[0].id : R[routine][0];
    const el = document.getElementById(first);
    if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: 'smooth' });
  }));

  let io;
  function spy() {
    if (io) io.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      nav.querySelectorAll('a').forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-40% 0px -55% 0px' });
    list.querySelectorAll('.prod').forEach(a => io.observe(a));
  }

  list.addEventListener('click', e => { const b = e.target.closest('.pg'); if (b && ZL.lightbox) ZL.lightbox([...b.parentElement.querySelectorAll('.pg')].map(x => ({ type: 'img', src: x.dataset.src })), [...b.parentElement.children].indexOf(b)); });
  ZL.onLang(render);
  addEventListener('load', () => {
    const id = location.hash.slice(1);
    if (id && !id.startsWith('r-')) { const el = document.getElementById(id); if (el) el.scrollIntoView(); }
  });
})();
