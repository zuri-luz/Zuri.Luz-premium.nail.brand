(function () {
  const { t, esc } = ZL;
  const stageKey = { prep: 'st.prep', base: 'st.base', build: 'st.build', colour: 'st.colour', finish: 'st.finish' };
  const chain = document.getElementById('chain');
  ZL.onLang(() => {
    chain.innerHTML = ZL_PRODUCTS.map(p => `<li><a href="system.html#${p.id}"><b>${esc(p.name)}</b><span>${esc(t(stageKey[p.stage]))}</span></a></li>`).join('');
    if (window.ZL_reveal) ZL_reveal(chain);
    drawSpot();
  });

  // Shade spotlight: shades that have a real photo, cycling until the visitor picks one.
  const shades = ZL_PALETTE.flatMap(l => l.items.filter(i => i.photo).map(i => ({ ...i, line: l.title, lid: l.id })));
  const seen = new Set(), pick = [];
  shades.forEach(s => { if (!seen.has(s.photo) || pick.length < 14) { seen.add(s.photo); pick.push(s); } });
  const list = pick.slice(0, 16);
  let cur = 0, timer;
  const dots = document.getElementById('spotDots'), card = document.getElementById('spot');
  dots.innerHTML = list.map((s, i) => `<button type="button" style="background:${s.hex}" aria-label="${esc(s.code + ' ' + s.name)}" data-i="${i}"></button>`).join('');
  function drawSpot() {
    const s = list[cur];
    card.innerHTML = `<div class="spot__media"><img src="assets/img/${s.photo}.jpg" alt="${esc(s.code + ' ' + s.name)}"></div>
      <div class="spot__body"><small>${esc(s.code)}</small><h3>${esc(s.name)}</h3><div class="ln">${esc(s.line)}</div>
      <span class="bigtip" style="width:44px;height:84px;border-radius:var(--nail);background:${s.hex};display:block;box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)"></span>
      <p style="margin-top:20px"><a class="link" href="colors.html#${s.lid}">${esc(t('cta.palette'))}</a></p></div>`;
    dots.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', i === cur));
  }
  dots.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; clearInterval(timer); cur = +b.dataset.i; drawSpot(); });
  card.addEventListener('click', () => { const s = list[cur]; ZL.lightbox([{ type: 'img', src: `assets/img/${s.photo}.jpg`, cap: s.code + ' ' + s.name }]); });
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => { cur = (cur + 1) % list.length; drawSpot(); }, 4200);
  card.style.cursor = 'zoom-in';
})();
