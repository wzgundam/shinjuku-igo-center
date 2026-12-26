// 新宿囲碁センター main.js
(function () {
  'use strict';

  // ---- ヒーローの碁盤（13路盤）を描画し、石を一手ずつ置く ----
  const svg = document.getElementById('heroBoard');
  if (svg) {
    const NS = 'http://www.w3.org/2000/svg';
    const N = 13, pad = 20, size = 380, step = (size - pad * 2) / (N - 1);
    const el = (tag, attrs) => {
      const e = document.createElementNS(NS, tag);
      for (const k in attrs) e.setAttribute(k, attrs[k]);
      return e;
    };
    // 石のグラデーション
    const defs = el('defs', {});
    defs.innerHTML =
      '<radialGradient id="gb" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#777"/><stop offset=".6" stop-color="#111"/></radialGradient>' +
      '<radialGradient id="gw" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d8d8d8"/></radialGradient>' +
      '<filter id="sh" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="1.5" dy="2" stdDeviation="1.5" flood-opacity=".35"/></filter>';
    svg.appendChild(defs);
    // 線
    for (let i = 0; i < N; i++) {
      const p = pad + i * step;
      svg.appendChild(el('line', { x1: pad, y1: p, x2: size - pad, y2: p, stroke: '#5a3d10', 'stroke-width': i === 0 || i === N - 1 ? 1.6 : 0.8 }));
      svg.appendChild(el('line', { x1: p, y1: pad, x2: p, y2: size - pad, stroke: '#5a3d10', 'stroke-width': i === 0 || i === N - 1 ? 1.6 : 0.8 }));
    }
    // 星
    [[3, 3], [3, 9], [9, 3], [9, 9], [6, 6]].forEach(([x, y]) =>
      svg.appendChild(el('circle', { cx: pad + x * step, cy: pad + y * step, r: 3, fill: '#5a3d10' })));
    // 打ち手（黒→白交互）
    const moves = [[9, 3], [3, 9], [3, 3], [9, 9], [6, 3], [10, 6], [3, 6], [9, 7], [2, 4], [6, 9], [7, 2], [4, 10], [10, 4], [8, 10]];
    moves.forEach(([x, y], i) => {
      const c = el('circle', {
        cx: pad + x * step, cy: pad + y * step, r: step * 0.47,
        fill: i % 2 === 0 ? 'url(#gb)' : 'url(#gw)', filter: 'url(#sh)', class: 'stone'
      });
      c.style.animationDelay = (0.4 + i * 0.35) + 's';
      svg.appendChild(c);
    });
  }

  // ---- データ描画（data/news.js・data/camp.js） ----
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const tagClass = { black: '', green: 'tag-green', red: 'tag-red', orange: 'tag-orange', blue: 'tag-blue' };
  const fmtDate = d => d ? d.replace(/-/g, '.') : '随時';

  const newsList = document.getElementById('newsList');
  if (newsList && Array.isArray(window.NEWS_DATA) && window.NEWS_DATA.length) {
    newsList.innerHTML = window.NEWS_DATA.slice(0, 8).map(n => {
      const body = n.link ? `<a href="${esc(n.link)}">${esc(n.text)}</a>` : esc(n.text);
      return `<li><time${n.date ? ` datetime="${esc(n.date)}"` : ''}>${fmtDate(esc(n.date))}</time>` +
        `<span class="tag ${tagClass[n.color] || ''}">${esc(n.tag)}</span>${body}</li>`;
    }).join('');
  }

  const camp = window.CAMP_DATA;
  if (camp) {
    const next = document.getElementById('campNext');
    if (next && camp.next && camp.next.show) {
      next.innerHTML = `<div class="camp-next"><span class="camp-next-label">NEXT</span>` +
        `<div><h3>${esc(camp.next.title)}</h3><p class="camp-next-period">${esc(camp.next.period)}</p>` +
        `<p>${esc(camp.next.text)}</p></div></div>`;
    }

    const g = camp.guide, box = document.getElementById('campGuide');
    // 終了した合宿の案内は表示しない（次回の案内を「募集中」「準備中」にすると表示されます）
    if (box && (!g || !g.title || g.status === '終了')) box.remove();
    else if (box && g) {
      const stClass = { '募集中': 'st-open', '準備中': 'st-prep', '終了': 'st-done' }[g.status] || 'st-prep';
      const stLabel = g.status === '終了' ? '開催済み（前回のご案内）' : g.status;
      const list = arr => (arr || []).map(x => `<li>${esc(x)}</li>`).join('');
      const rows = (g.schedule || []).map(r =>
        `<tr${r.day ? ' class="day-start"' : ''}><th>${esc(r.day)}</th><td class="time">${esc(r.time)}</td><td>${esc(r.text)}</td></tr>`).join('');
      box.innerHTML =
        `<div class="guide-head"><span class="guide-status ${stClass}">${esc(stLabel)}</span><h3>${esc(g.title)}</h3></div>` +
        // 空の項目は見出しごと表示しない
        `<dl class="guide-info">` +
          (g.date ? `<dt>日時</dt><dd>${esc(g.date)}</dd>` : '') +
          (g.place || g.address ? `<dt>会場</dt><dd>${esc(g.place)}<br><small>${esc(g.address)}${g.placeTel ? `（TEL ${esc(g.placeTel)}）` : ''}</small></dd>` : '') +
          (g.fees && g.fees.length ? `<dt>参加費</dt><dd><ul class="dot-list">${list(g.fees)}</ul></dd>` : '') +
        `</dl>` +
        (g.notes && g.notes.length ? `<ul class="guide-notes">${list(g.notes)}</ul>` : '') +
        `<div class="guide-cols${rows ? '' : ' single'}">` +
          (rows ? `<div><h4>日程</h4><table class="schedule">${rows}</table></div>` : '') +
          (g.access && g.access.length ? `<div><h4>交通アクセス</h4><ul class="dot-list">${list(g.access)}</ul>` +
            (g.address ? `<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(g.address + ' ' + g.place)}">地図を開く</a>` : '') +
            `</div>` : '') +
        `</div>`;
    }

    const gal = document.getElementById('campGallery');
    if (gal && Array.isArray(camp.photos)) {
      gal.innerHTML = camp.photos.map(p =>
        `<figure><img src="${esc(p.src)}" alt="${esc(p.caption)}" loading="lazy"><figcaption>${esc(p.caption)}</figcaption></figure>`).join('');
    }
  }

  // ---- スマホ用メニュー ----
  const toggle = document.querySelector('.nav-toggle');
  toggle.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', open);
  });
  document.querySelectorAll('.global-nav a').forEach(a =>
    a.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
    }));

  // ---- スクロールで表示 ----
  const targets = document.querySelectorAll('.section-head, .about-grid, .feature, .card, .class-card, .teacher, .gallery figure, .cta-box, .season, .camp-points li, .camp-next');
  targets.forEach(t => t.classList.add('reveal'));
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  targets.forEach(t => io.observe(t));

  // ---- 「ページの先頭へ」リンク ----
  // #top は画面上部に固定したヘッダーなので、アンカー移動ではスクロールしない端末がある。
  // そのため JS で確実に一番上までスクロールさせる。
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('a[href="#top"]').forEach(a =>
    a.addEventListener('click', e => {
      e.preventDefault();
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
      history.replaceState(null, '', location.pathname + location.search);
    }));

  // ---- トップへ戻るボタン ----
  const toTop = document.querySelector('.to-top');
  window.addEventListener('scroll', () => toTop.classList.toggle('show', window.scrollY > 600), { passive: true });

  // ---- ギャラリーの拡大表示 ----
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.innerHTML = '<img alt="">';
  document.body.appendChild(lb);
  document.addEventListener('click', e => {
    const img = e.target.closest('.gallery img');
    if (!img) return;
    lb.querySelector('img').src = img.src;
    lb.querySelector('img').alt = img.alt;
    lb.classList.add('open');
  });
  lb.addEventListener('click', () => lb.classList.remove('open'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') lb.classList.remove('open'); });

  // ---- 著作年 ----
  document.getElementById('year').textContent = new Date().getFullYear();
})();
