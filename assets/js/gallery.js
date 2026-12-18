(function () {
  const G = [
    ['img', 'sand', 'The Coloured Gel Bottle'], ['video', 'nude-1', 'BIAB Nude I'], ['img', 'berries', 'HF020 Shimmer Red'],
    ['video', 'chocolate', 'Chocolate'], ['img', 'stack-blue', 'ZURI LUZ'], ['video', 'kiwi', '029–033'],
    ['img', 'white-spheres', 'ZURI LUZ'], ['video', 'reds', '046–049'], ['img', 'underwater', 'HF020 Shimmer Red'],
    ['video', 'milky', 'BIAB Milky'], ['img', 'cocktail', 'Gel Polish, Solid Design Gel'], ['video', 'red-glitter', 'Shimmer'],
    ['img', 'swatch-hand', '030–034'], ['video', 'pink-gel', 'AcryGel'], ['img', 'acrygel', 'AcryGel'],
    ['video', 'silver-glitter', 'Glitter'], ['img', 'palette-card', 'Palette'], ['video', 'nude-2', 'BIAB Nude II'],
    ['video', 'berries', 'HF020'], ['video', 'clear', 'BIAB Clear'], ['video', 'cacao', '007 Cacao']
  ];
  const el = document.getElementById('gal');
  const play = '<span class="play" aria-hidden="true"><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z" fill="#050000"/></svg></span>';
  el.innerHTML = G.map(([k, s, a], i) => `<button class="gi" type="button" data-i="${i}" data-kind="${k === 'img' ? 'photo' : 'video'}" aria-label="${a}">
    ${k === 'img' ? `<img src="assets/img/${s}.jpg" alt="${a}" loading="lazy">`
      : `<video data-auto muted loop playsinline preload="none" poster="assets/video/${s}.jpg" src="assets/video/${s}.mp4"></video>${play}`}</button>`).join('');

  let filter = 'all', idx = 0;
  const visible = () => G.map((g, i) => i).filter(i => filter === 'all' || (filter === 'photo') === (G[i][0] === 'img'));
  document.querySelectorAll('.gfilter .chip').forEach(b => b.addEventListener('click', () => {
    filter = b.dataset.f;
    document.querySelectorAll('.gfilter .chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    el.querySelectorAll('.gi').forEach(g => { g.hidden = !(filter === 'all' || g.dataset.kind === filter); });
  }));

  const lb = document.getElementById('lb'), stage = document.getElementById('lbStage');
  let last;
  function show(i) {
    idx = i; const [k, s, a] = G[i]; const v = visible();
    stage.innerHTML = k === 'img' ? `<img src="assets/img/${s}.jpg" alt="${a}">`
      : `<video src="assets/video/${s}.mp4" poster="assets/video/${s}.jpg" autoplay muted loop playsinline controls></video>`;
    document.getElementById('lbCount').textContent = `${v.indexOf(i) + 1} / ${v.length}`;
  }
  function step(d) { const v = visible(); show(v[(v.indexOf(idx) + d + v.length) % v.length]); }
  function close() { lb.classList.remove('is-open'); stage.innerHTML = ''; document.body.style.overflow = ''; last && last.focus(); }
  el.addEventListener('click', e => { const g = e.target.closest('.gi'); if (!g) return; last = g; show(+g.dataset.i); lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; document.getElementById('lbClose').focus(); });
  document.getElementById('lbClose').onclick = close;
  document.getElementById('lbPrev').onclick = () => step(-1);
  document.getElementById('lbNext').onclick = () => step(1);
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1);
  });
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
})();
