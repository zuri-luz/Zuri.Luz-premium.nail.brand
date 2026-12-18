(function () {
  const { t, esc, store, igIcon } = ZL;
  const L = ZL_PALETTE;
  const heartSvg = '<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.6" fill="none" aria-hidden="true"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z"/></svg>';
  const desc = {
    gel: { ru: 'Цветные гели: насыщенная пигментация, стойкость до 4 недель.', en: 'Colour gels: rich pigment, up to 4 weeks of wear.' },
    hema: { ru: 'Гипоаллергенная линия без HEMA и TPO.', en: 'Hypoallergenic line without HEMA or TPO.' },
    biab: { ru: 'Builder in a Bottle: натуральные камуфлирующие оттенки.', en: 'Builder in a Bottle: natural camouflage shades.' },
    acrygel: { ru: 'Для наращивания, коррекции и укрепления.', en: 'For extensions, shape correction and strengthening.' },
    solidity: { ru: 'Плотный кремовый гель для цвета, френча и дизайна. Без HEMA и TPO.', en: 'Dense creamy gel for colour, French and nail art. HEMA- and TPO-free.' }
  };
  const key = (l, i) => l + ':' + i.code;
  const byKey = {}; L.forEach(l => l.items.forEach(i => { byKey[key(l.id, i)] = { ...i, line: l.id, lineTitle: l.title }; }));
  let sel = store.get('zl-sel', []).filter(k => byKey[k]);
  let active = (location.hash.slice(1) && L.some(l => l.id === location.hash.slice(1))) ? location.hash.slice(1) : 'all';
  let q = '';
  const $ = id => document.getElementById(id);

  function chips() {
    $('linechips').innerHTML = [['all', t('col.all')], ...L.map(l => [l.id, l.title])]
      .map(([id, name]) => `<button class="chip" type="button" data-line="${id}" aria-pressed="${id === active}">${esc(name)}</button>`).join('');
  }
  function item(l, i) {
    const k = key(l.id, i), on = sel.includes(k);
    return `<div class="sw-item">
      <button class="tip${i.sparkle ? ' sparkle' : ''}" type="button" style="--c:${i.hex}" data-k="${k}" aria-label="${esc(i.code + ' ' + i.name)}"></button>
      <button class="heart" type="button" data-fav="${k}" aria-pressed="${on}" aria-label="${esc(on ? t('col.remove') : t('col.add'))}: ${esc(i.name)}">${heartSvg}</button>
      <div class="nm">${esc(i.name)}</div><div class="cd">${esc(i.code)}</div>
    </div>`;
  }
  function lines() {
    const qq = q.trim().toLowerCase();
    let html = '', n = 0;
    L.forEach(l => {
      if (active !== 'all' && active !== l.id) return;
      const items = l.items.filter(i => !qq || i.name.toLowerCase().includes(qq) || i.code.toLowerCase().includes(qq) || i.code.replace(/^HF/, '').includes(qq));
      if (!items.length) return;
      n += items.length;
      html += `<div class="line" id="line-${l.id}"><h2>${esc(l.title)}</h2><p>${esc(desc[l.id][ZL.lang])} ${items.length}/${l.items.length}</p>
        <div class="grid-sw">${items.map(i => item(l, i)).join('')}</div></div>`;
    });
    $('lines').innerHTML = n ? html : `<p class="empty-msg">${esc(t('col.none'))}</p>`;
  }
  function selUI() {
    $('selCount').textContent = sel.length;
    $('selList').innerHTML = sel.length ? sel.map(k => {
      const i = byKey[k];
      return `<li><i style="--c:${i.hex}"></i><div>${esc(i.name)}<small>${esc(i.lineTitle)} ${esc(i.code)}</small></div><button type="button" data-rm="${k}" aria-label="${esc(t('col.remove'))}">×</button></li>`;
    }).join('') : `<li style="border:0;color:var(--grey)">${esc(t('col.empty'))}</li>`;
    $('sendIg').innerHTML = igIcon + '<span>' + esc(t('col.send')) + '</span>';
    $('sendIg').href = ZL_IG;
  }
  function listText() {
    return 'ZURI LUZ\n' + sel.map(k => { const i = byKey[k]; return `${i.lineTitle} ${i.code} ${i.name}`; }).join('\n');
  }
  function toggleFav(k) {
    sel = sel.includes(k) ? sel.filter(x => x !== k) : [...sel, k];
    store.set('zl-sel', sel);
    document.querySelectorAll(`[data-fav="${CSS.escape(k)}"]`).forEach(b => {
      const on = sel.includes(k); b.setAttribute('aria-pressed', on);
      b.setAttribute('aria-label', (on ? t('col.remove') : t('col.add')) + ': ' + byKey[k].name);
    });
    selUI(); if (cur === k) modalFav();
  }
  function render() { chips(); lines(); selUI(); }

  // modal
  let cur = null, lastFocus = null;
  function modalFav() { $('mFav').textContent = sel.includes(cur) ? t('col.remove') : t('col.add'); }
  function openModal(k) {
    cur = k; const i = byKey[k]; lastFocus = document.activeElement;
    $('mSw').style.setProperty('--c', i.hex); $('mSw').classList.toggle('sparkle', !!i.sparkle);
    $('mSw').style.background = `linear-gradient(160deg, ${i.hex}, color-mix(in srgb, ${i.hex} 70%, #000))`;
    $('mCode').textContent = i.code; $('mName').textContent = i.name; $('mLine').textContent = i.lineTitle;
    modalFav(); $('modal').classList.add('is-open'); $('mFav').focus();
  }
  function closeModal() { $('modal').classList.remove('is-open'); cur = null; lastFocus && lastFocus.focus(); }
  $('modal').addEventListener('click', e => { if (e.target.id === 'modal' || e.target.closest('[data-close]')) closeModal(); });
  $('mFav').addEventListener('click', () => cur && toggleFav(cur));
  $('mCopy').addEventListener('click', async () => { const i = byKey[cur]; await ZL.copy(`${i.lineTitle} ${i.code} ${i.name}`); ZL.toast(t('col.codecopied')); });

  // drawer
  function openSel() { $('drawer').classList.add('is-open'); $('scrim').classList.add('is-open'); $('drawer').setAttribute('aria-hidden', 'false'); $('closeSel').focus(); }
  function closeSel() { $('drawer').classList.remove('is-open'); $('scrim').classList.remove('is-open'); $('drawer').setAttribute('aria-hidden', 'true'); $('openSel').focus(); }
  $('openSel').addEventListener('click', openSel);
  $('closeSel').addEventListener('click', closeSel);
  $('scrim').addEventListener('click', closeSel);
  $('selList').addEventListener('click', e => { const b = e.target.closest('[data-rm]'); if (b) toggleFav(b.dataset.rm); });
  $('copyList').addEventListener('click', async () => { if (!sel.length) return ZL.toast(t('col.empty')); await ZL.copy(listText()); ZL.toast(t('col.copied')); });
  $('clearList').addEventListener('click', () => { sel = []; store.set('zl-sel', sel); render(); });
  $('sendIg').addEventListener('click', () => { if (sel.length) ZL.copy(listText()); });

  document.addEventListener('keydown', e => { if (e.key === 'Escape') { if ($('modal').classList.contains('is-open')) closeModal(); else if ($('drawer').classList.contains('is-open')) closeSel(); } });
  $('linechips').addEventListener('click', e => {
    const b = e.target.closest('[data-line]'); if (!b) return;
    active = b.dataset.line; chips(); lines();
    history.replaceState(null, '', active === 'all' ? location.pathname : '#' + active);
  });
  $('q').addEventListener('input', e => { q = e.target.value; lines(); });
  $('lines').addEventListener('click', e => {
    const f = e.target.closest('[data-fav]'); if (f) return toggleFav(f.dataset.fav);
    const tip = e.target.closest('.tip'); if (tip) openModal(tip.dataset.k);
  });

  ZL.onLang(render);
})();
