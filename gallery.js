(function () {
  const { t, esc } = ZL;
  // [type, file, caption, category]
  const G = [
    ['img', 'cocktail', 'Gel Polish and Solid Design Gel', 'gel'], ['video', 'bottle-clouds', 'The Coloured Gel Bottle', 'gel'],
    ['img', 'stack-blue', 'The Coloured Gel Bottle', 'gel'], ['video', 'biab-3in1', 'BIAB 3 in 1', 'biab'],
    ['img', 'biab-a', 'BIAB 002, 003, 005, 006', 'biab'], ['video', 'french-navy', 'French', 'art'],
    ['img', 'acrygel-tube', 'AcryGel 010 Pink Stardust', 'acrygel'], ['video', 'acrygel-colors', 'AcryGel', 'acrygel'],
    ['img', 'gel-fan', 'Gel Polish 001–008', 'gel'], ['video', 'dark-design', 'Nail art', 'art'],
    ['img', 'sand-portrait', 'The Coloured Gel Bottle', 'gel'], ['video', 'solid-gel-flowers', 'Solid Design Gel', 'art'],
    ['img', 'acry-002', 'AcryGel 002 Pink', 'acrygel'], ['video', 'red-swirl', 'Gel Polish', 'gel'],
    ['img', 'biab-b', 'BIAB 004, 007–010', 'biab'], ['video', 'pink-flowers', 'HEMA Free', 'gel'],
    ['img', 'gel-038', '038 Crimson Velvet', 'gel'], ['video', 'shiny-top', 'Shiny No Wipe Top Coat', 'prep'],
    ['img', 'white-spheres', 'ZURI LUZ', 'gel'], ['video', 'acrygel-how', 'AcryGel', 'acrygel'],
    ['img', 'gel-042', '042 Olivewood', 'gel'], ['video', 'chrome-art', 'Nail art', 'art'],
    ['img', 'acry-003', 'AcryGel 003 Nude 2', 'acrygel'], ['video', 'biab-how', 'BIAB', 'biab'],
    ['img', 'swatch-hand', 'Gel Polish 030–034', 'gel'], ['video', 'gel-021-024', 'Gel Polish 021–024', 'gel'],
    ['img', 'underwater', 'HF020 Shimmer Red', 'gel'], ['video', 'solid-gel-art', 'Solid Design Gel', 'art'],
    ['img', 'gel-007', '007 Cacao', 'gel'], ['video', 'prep-process', 'PH Bond and Primer', 'prep'],
    ['img', 'acry-004', 'AcryGel 004 Nude Pink', 'acrygel'], ['video', 'white-design', 'Nail art', 'art'],
    ['img', 'berries', 'HF020 Shimmer Red', 'gel'], ['video', 'biab-tips', 'BIAB', 'biab'],
    ['img', 'gel-001-004', 'Gel Polish 001–004', 'gel'], ['video', 'acrygel-jars', 'AcryGel 001, 005, 009', 'acrygel'],
    ['img', 'acrygel', 'AcryGel', 'acrygel'], ['video', 'coral-fired', '003 Coral Fired', 'gel'],
    ['img', 'acry-006', 'AcryGel 006 Peach Whisper', 'acrygel'], ['video', 'bella-maria', '005 Bella Maria', 'gel'],
    ['img', 'gel-005-008', 'Gel Polish 005–008', 'gel'], ['video', 'gel-029-033', 'Gel Polish 029–033', 'gel'],
    ['img', 'sand', 'The Coloured Gel Bottle', 'gel'], ['video', 'top-jar', 'Top Coat', 'prep'],
    ['img', 'acry-007', 'AcryGel 007 Opal Shimmer', 'acrygel'], ['video', 'glitter-jar', 'Glitter', 'gel'],
    ['img', 'acry-008', 'AcryGel 008 Nude Hues', 'acrygel'], ['video', 'silver-shine', 'Silver', 'gel'],
    ['img', 'acry-009', 'AcryGel 009 White Shimmer', 'acrygel'], ['video', 'reds', 'Gel Polish 046–049', 'gel'],
    ['img', 'acry-010', 'AcryGel 010 Pink Stardust', 'acrygel'], ['video', 'nude-1', 'BIAB Nude I', 'biab'],
    ['img', 'acry-005', 'AcryGel 005 Milky Veil', 'acrygel'], ['video', 'milky', 'BIAB Milky', 'biab'],
    ['img', 'palette-card', 'Palette', 'gel'], ['video', 'chocolate', 'Chocolate', 'gel'],
    ['video', 'kiwi', 'Gel Polish 029–033', 'gel'], ['video', 'nude-2', 'BIAB Nude II', 'biab'],
    ['video', 'clear', 'BIAB Clear', 'biab'], ['video', 'pink-gel', 'AcryGel', 'acrygel'],
    ['video', 'red-glitter', 'Shimmer', 'gel'], ['video', 'silver-glitter', 'Glitter', 'gel'],
    ['video', 'cacao', '007 Cacao', 'gel'], ['video', 'berries', 'HF020', 'gel']
  ];
  const el = document.getElementById('gal');
  const play = '<span class="play" aria-hidden="true"><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z" fill="#24213a"/></svg></span>';
  el.innerHTML = G.map(([k, s, a, c], i) => `<button class="gi" type="button" data-i="${i}" data-kind="${k === 'img' ? 'photo' : 'video'}" data-cat="${c}" aria-label="${esc(a)}">
    ${k === 'img' ? `<img src="assets/img/${s}.jpg" alt="${esc(a)}" loading="lazy">`
      : `<video data-auto muted loop playsinline preload="none" poster="assets/video/${s}.jpg" src="assets/video/${s}.mp4"></video>${play}`}
    <span class="gcap">${esc(a)}</span></button>`).join('');
  el.classList.add('rv-kids');

  let filter = 'all';
  const visible = () => G.map((g, i) => i).filter(i => filter === 'all' || (filter === 'photo' && G[i][0] === 'img') || (filter === 'video' && G[i][0] === 'video') || G[i][3] === filter);
  document.querySelector('.gfilter').addEventListener('click', e => {
    const b = e.target.closest('[data-f]'); if (!b) return;
    filter = b.dataset.f;
    document.querySelectorAll('.gfilter .chip').forEach(x => x.setAttribute('aria-pressed', x === b));
    const v = new Set(visible());
    el.querySelectorAll('.gi').forEach(g => { g.hidden = !v.has(+g.dataset.i); });
  });
  el.addEventListener('click', e => {
    const g = e.target.closest('.gi'); if (!g) return;
    const v = visible();
    ZL.lightbox(v.map(i => G[i][0] === 'img' ? { type: 'img', src: `assets/img/${G[i][1]}.jpg`, cap: G[i][2] } : { type: 'video', src: `assets/video/${G[i][1]}.mp4`, poster: `assets/video/${G[i][1]}.jpg`, cap: G[i][2] }), v.indexOf(+g.dataset.i));
  });
})();
