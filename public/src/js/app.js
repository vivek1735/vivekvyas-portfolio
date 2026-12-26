/* =========================================================================
 * Vivek Vyas Portfolio — Core Interactive Application Engine
 * ========================================================================= */
(() => {
  'use strict';
  const { SITE, EMAIL, LI, GH, PLACES, ICONS, STOPS, CS_SOON, WORK, PROC, VV_LABS, VV_SCREENS, SITES, SEED_NOTES, BK_SVC } = window.VV_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ss = t => t * t * (3 - 2 * t);
  const range = (v, a, b) => clamp((v - a) / (b - a));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hoverable = matchMedia('(hover: hover)').matches;




  /* ---------- content: Vivek Vyas, Full Stack Developer ---------- */







  const img = k => (String(k).startsWith('/') ? k : /\.[a-z0-9]+$/i.test(k) ? `/v2/vivek/${k}` : `/v2/vivek/${k}.svg`);

  /* ---------- native 60fps compositor scroll (zero wheel-hijack lag) ---------- */
  const lenis = null;
  const Y = () => (lenis ? lenis.scroll : window.scrollY);
  const HW = {};
  const goTo = (y, dur = 0) => { for (const k in HW) delete HW[k]; return lenis ? lenis.scrollTo(y, dur ? { duration: dur, easing: t => 1 - Math.pow(1 - t, 4) } : { immediate: true, force: true }) : scrollTo({ top: y, behavior: dur && !reduce ? 'smooth' : 'auto' }); };
  // once a scroll scene has played, its long scroll track folds away: it never replays, and scrolling back is quick
  const DONE = {};
  // scroll-linked scenes only move forward: scrolling up leaves them as they are,
  // and once you scroll back above a scene it resets and plays again on the way down
  const held = (k, y, resetAt) => { if (y <= resetAt || HW[k] === undefined) HW[k] = y; else HW[k] = Math.max(HW[k], y); return HW[k]; };
  const top = el => el.getBoundingClientRect().top + window.scrollY;

  let vw = innerWidth, vh = innerHeight, mobile = vw < 860;
  // unlit words read a little brighter at night
  const DIMW = () => document.documentElement.dataset.theme === 'dark' ? .34 : .13;
  addEventListener('themechange', () => { lastQ = -1; llLit = -1; });

  /* =========================================================
     1 · THE VALLEY
     ========================================================= */
  const stage = $('#stage'), cam = $('#cam'), scene = $('#scene'), valley = $('#top');
  const layers = $$('.ly', scene).map(el => ({ el, d: +el.dataset.d || 0 }));
  const chips = document.createElement('div'), heroCopy = $('#heroCopy'), places = document.createElement('div'), cue = $('#cue'), hint = $('#hint'), sheet = $('#sheet');
  const shade = $('#shade'); const t0 = performance.now();
  let SW = 0, SH = 0, baseX = 0, baseY = 0, ax = .5, vTop = 0, vRange = 1, pV = 0;
  const cur = { x: 0, y: 0, s: 1.18 }, ptr = { x: 0, y: 0, sx: 0, sy: 0 };
  let focusId = null, rate = 2;
  // "scroll to fly in" appears 4s after the page opens (or at once, if loading took longer); it hides once you scroll and returns if you settle back at the top
  let cueT = 0;
  const cueArm = (wait = 1500) => { clearTimeout(cueT);
    cueT = setTimeout(() => { if (pV < .002 && !focusId && !document.hidden) cue.classList.add('idle'); }, wait); };
  ['scroll', 'wheel', 'keydown', 'touchstart'].forEach(ev => addEventListener(ev, () => cueArm(), { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) cueArm(); });
  cueArm(Math.max(0, 4000 - performance.now()));

  function layoutValley() {
    // phones: the whole valley fits the width and sits above the places bar, so every place is in view
    SW = mobile ? vw * 1.14 : Math.max(vw, vh * 1680 / 944) * 1.06; SH = SW * 944 / 1680;
    cam.style.width = SW + 'px'; cam.style.height = SH + 'px';
    if (mobile) ax = clamp(ax, 0, 1);
    baseX = (vw - SW) * (mobile ? ax : .5); baseY = mobile ? vh - SH - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--navh')) || 92) * .55 : (vh - SH) * .55;
    if (mobile && !cur.ok) cur.s = 1;
    vTop = top(valley); vRange = Math.max(1, valley.offsetHeight - vh);
    if (!cur.ok) { cur.x = baseX - (cur.s - 1) * SW * .5; cur.y = baseY - (cur.s - 1) * SH * .55; cur.ok = true; }
  }
  const clampCam = o => { o.x = Math.min(0, Math.max(vw - o.s * SW, o.x)); o.y = Math.min(0, Math.max(vh - o.s * SH, o.y)); return o; };
  function focusCam(id) {
    const r = $(`.hot[data-id="${id}"]`, scene); const fx = (parseFloat(r.style.left) + parseFloat(r.style.width) / 2) / 100, fy = (parseFloat(r.style.top) + parseFloat(r.style.height) / 2) / 100;
    const s = mobile ? 1.9 : 1.5, P = PLACES[id];
    const sx = mobile ? vw * .5 : (P.side === 'left' ? vw * .68 : vw * .32), sy = mobile ? vh * .2 : vh * .52;
    if (mobile) return { x: clamp(sx - s * fx * SW, vw - s * SW, 0), y: sy - s * fy * SH, s };
    return clampCam({ x: sx - s * fx * SW, y: sy - s * fy * SH, s });
  }

  function fillSheet(id) {
    const P = PLACES[id], S = STOPS[P.j];
    sheet.style.setProperty('--c', P.c);
    $('#s-tag').textContent = P.tag; $('#s-t').textContent = P.t; $('#s-r').textContent = P.r; $('#s-l').textContent = P.h;
    $('#s-d').innerHTML = P.st.map(t => `<p>${t}</p>`).join(''); $('#s-d').hidden = !P.st.length;
    const fun = P.fun || [];
    $('#s-f').innerHTML = fun.length ? `<div class="sf-tabs" role="tablist">${fun.map(([t, c], k) => `<button type="button" role="tab" data-ft="${k}" style="--fc:${c}" aria-selected="${!k}">${t}</button>`).join('')}</div>`
      + fun.map(([, c, items], k) => `<ul class="sf-pane" data-fp="${k}" style="--fc:${c}"${k ? ' hidden' : ''}>${items.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>`).join('') : '';
    $('#s-f').hidden = !fun.length;
    $('#s-n').innerHTML = P.n.map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('');
    const ph = P.photos || (S && S.photos) || [];
    $('#s-p').innerHTML = ph.length ? `<p>Gallery</p><div style="--n:${ph.length}">${ph.map(([src, cap], k) => `<button type="button" class="jc-ph" data-sg="${k}" aria-label="Open photo: ${cap}" style="--r:${[-3, 2, -1.5][k % 3]}deg"><span class="ph${src ? '' : ' empty'}">${src ? `<img src="${img(src)}" alt="" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`}</span><small>${cap}</small></button>`).join('')}</div>` : '';
    $('#s-p').hidden = !ph.length;
    $('#s-n').hidden = !P.n.length;
    const cta = P.links ? `<a class="s-link" href="${GH}" target="_blank" rel="noopener"><i style="background:#24292F"><svg viewBox="0 0 24 24">${ICONS.gh}</svg></i>GitHub</a><a class="s-link" href="${LI}" target="_blank" rel="noopener"><i style="background:#0A66C2"><svg viewBox="0 0 24 24">${ICONS.in}</svg></i>LinkedIn</a><a class="s-link" href="mailto:${EMAIL}"><i style="background:#EA4335"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="#fff" stroke-width="2"/><path d="M3.5 6.5L12 13l8.5-6.5" fill="none" stroke="#fff" stroke-width="2"/></svg></i>Gmail</a>` : P.cs ? `<button type="button" class="btn btn-ink s-cta" data-case="${P.cs}">${P.csL} <span aria-hidden="true">→</span></button>` : P.mail ? `<a class="btn btn-ink s-cta" href="${P.mail}">${P.csL} <span aria-hidden="true">↗</span></a>` : '';
    $('#s-row').innerHTML = cta; $('#s-row').hidden = !cta;
  }

  function focus(id) {
    if (!PLACES[id] || pV > .04) { if (PLACES[id]) { goTo(vTop); setTimeout(() => focus(id), 900); } return; }
    if (focusId === id) return;
    stage.classList.add('still');
    focusId = id; rate = 3; moved = 0; focusAt = performance.now(); clearTimeout(leaveT); leaveT = 0; fillSheet(id);
    sheet.classList.toggle('left', PLACES[id].side === 'left'); sheet.classList.add('on');
    scene.classList.add('focusing');
    layers.forEach(L => { const on = L.el.dataset.id === id; L.el.classList.toggle('on', on); L.el.classList.toggle('lift', on); });
    $$('.pin, #places button').forEach(b => b.classList.toggle('on', b.dataset.id === id));
    heroCopy.style.opacity = 0; hint.style.opacity = 0; chips.style.opacity = 0;
  }
  function unfocus() {
    if (!focusId) return;
    stage.classList.remove('still');
    focusId = null; rate = 2.6; sheet.classList.remove('on'); scene.classList.remove('focusing');
    layers.forEach(L => L.el.classList.remove('on', 'lift'));
    $$('.pin, #places button').forEach(b => b.classList.remove('on'));
    heroCopy.style.opacity = ''; hint.style.opacity = ''; chips.style.opacity = '';
  }
  let hoverT = 0, leaveT = 0;
  $$('.hot, .pin:not(.rpin)', scene).forEach(el => {
    const pinFor = $(`.pin[data-id="${el.dataset.id}"]`, scene);
    el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') pinFor.classList.add('hov'); });
    el.addEventListener('pointerleave', () => pinFor.classList.remove('hov'));
    el.addEventListener('click', () => focus(el.dataset.id));
  });
  let moved = 0, lmx = null, lmy = null, focusAt = 0;
  stage.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    lmx = e.clientX; lmy = e.clientY;
  });
  places.id = 'places'; places.className = 'places'; places.setAttribute('aria-label', 'Places in the valley');
  places.innerHTML = Object.entries(PLACES).map(([id, P]) => `<button type="button" data-id="${id}" style="--c:${P.c}">${id === 'me' ? 'Me' : P.t.replace(/,.*/, '')}</button>`).join('');
  stage.appendChild(places);
  $$('#places button').forEach(b => b.addEventListener('click', () => focusId === b.dataset.id ? unfocus() : focus(b.dataset.id)));
  $('#s-x').addEventListener('click', unfocus);
  // the mouse wheel over an open card scrolls the card, and never the page behind it
  sheet.addEventListener('wheel', e => { const up = e.deltaY < 0, top = sheet.scrollTop <= 0, end = sheet.scrollTop + sheet.clientHeight >= sheet.scrollHeight - 1;
    if ((up && top) || (!up && end)) e.preventDefault(); }, { passive: false });
  sheet.addEventListener('click', e => { const ft = e.target.closest('[data-ft]'); if (ft) { const k = ft.dataset.ft; $$('[data-ft]', sheet).forEach(b => b.setAttribute('aria-selected', b === ft)); $$('[data-fp]', sheet).forEach(u => u.hidden = u.dataset.fp !== k); return; } const w = e.target.closest('[data-walk]'); if (w) { unfocus(); walkTo(+w.dataset.walk); return; } const g = e.target.closest('[data-sg]'); if (g && focusId) { const P = PLACES[focusId]; openLB(P.j, +g.dataset.sg, P.photos && { c: P.c, when: P.tag, place: 'off the clock', title: 'That’s me', photos: P.photos }); return; } const c = e.target.closest('[data-case]'); if (c) openCaseAt(c.dataset.case, c); });
  addEventListener('keydown', e => { if (e.key === 'Escape') unfocus(); });
  stage.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') { ptr.x = e.clientX / vw * 2 - 1; ptr.y = e.clientY / vh * 2 - 1; } });
  stage.addEventListener('click', e => { if (focusId && !e.target.closest('.hot, .pin, .sheet, .places')) unfocus(); });
  // phones: the portrait painting gets its own place pins, pinned to the buildings in it
  (() => {
    const ov = document.createElement('div'); ov.className = 'ph-pins';
    const SPOTS = [['parul', 16, 61, 'l'], ['skillfirst', 66.5, 54.2], ['jarvis', 86.5, 47.6, 'r'], ['devconnect', 49, 65.5], ['me', 79, 86, 'r']];
    ov.innerHTML = SPOTS.map(([id, x, y, a]) => { const p = $(`.pin[data-id="${id}"]`, scene); if (!p) return ''; const c = p.cloneNode(true); $$('.hint', c).forEach(h => h.remove()); c.classList.add('ph-pin'); if (id === 'parul') { const b = $('b', c), t = [...b.childNodes].reverse().find(n => n.nodeType === 3 && n.textContent.trim()); if (t) t.textContent = 'Parul'; } if (a) c.classList.add(a); c.style.left = x + '%'; c.style.top = y + '%'; return c.outerHTML; }).join('')
      + '<button type="button" class="pin ph-pin ph-music l" style="left:16%;top:84%;--c:#7B5CD6"><b><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>Play some music</b></button>';
    $('.ph-hero', stage).after(ov);
    $$('.ph-pin[data-id]', ov).forEach(b => b.addEventListener('click', e => { e.stopPropagation(); focusId === b.dataset.id ? unfocus() : focus(b.dataset.id); }));
    // a pin never sits on the headline or its subtitle: if it would, it hangs below its spot instead
    const clear = () => { const t = $('.hero-copy', stage); if (!t || innerWidth >= 860) return; const lim = t.getBoundingClientRect().bottom + 6;
      $$('.ph-pin', ov).forEach(p => { p.classList.remove('down'); if (p.dataset.id !== 'jarvis' && p.getBoundingClientRect().top < lim) p.classList.add('down'); });
      // and never under the bottom nav: on real phones the browser bars and home bar push the nav up over the lowest pins
      const nav = [...document.querySelectorAll('nav')].find(n => { const r = n.getBoundingClientRect(); return r.height && r.top > innerHeight * .6; });
      const floor = (nav ? nav.getBoundingClientRect().top : innerHeight - 92) - 12;
      $$('.ph-pin', ov).forEach(p => { p.style.translate = ''; const over = p.getBoundingClientRect().bottom - floor; if (over > 0) p.style.translate = `0 ${-Math.ceil(over)}px`; }); };
    addEventListener('resize', clear); addEventListener('load', clear); setTimeout(clear, 900); setTimeout(clear, 2000);
    if (window.visualViewport) visualViewport.addEventListener('resize', clear);
    const mus = $('.ph-music', ov); mus.addEventListener('click', e => { e.stopPropagation(); const r = $('#radioPin'); if (r) r.click(); setTimeout(() => { const on = r && r.classList.contains('on'); mus.lastChild.textContent = on ? 'Now playing' : 'Play some music'; mus.classList.toggle('on', on); }, 60); });
  })();

  // mobile: drag to look around
  let drag0 = null;
  stage.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && mobile && !focusId) drag0 = { x: e.clientX, ax }; });
  stage.addEventListener('pointermove', e => { if (drag0) { ax = clamp(drag0.ax - (e.clientX - drag0.x) / Math.max(1, SW - vw)); baseX = (vw - SW) * ax; } });
  addEventListener('pointerup', () => drag0 = null);
  setTimeout(() => stage.classList.add('ready'), 4700);
  if (!hoverable) hint.innerHTML = hint.innerHTML.replace('click a place', 'tap a place');

  function frameValley(dt, y) {
    pV = mobile ? 0 : clamp((y - vTop) / vRange);
    if (focusId && pV > .04) unfocus();
    const e = ss(pV);
    rate += ((focusId ? 3 : 2.2) - rate) * clamp(dt);
    const T = focusId ? focusCam(focusId) : { x: baseX, y: baseY, s: 1 };
    const settled = Math.abs(T.x - cur.x) < .06 && Math.abs(T.y - cur.y) < .06 && Math.abs(T.s - cur.s) < .0004 && Math.abs(ptr.x - ptr.sx) < .001 && Math.abs(ptr.y - ptr.sy) < .001;
    if (settled && pV === frameValley.lp && focusId === frameValley.lf) return;
    frameValley.lp = pV; frameValley.lf = focusId;
    const k = reduce || settled ? 1 : 1 - Math.exp(-dt * rate);
    cur.x += (T.x - cur.x) * k; cur.y += (T.y - cur.y) * k; cur.s += (T.s - cur.s) * k;
    ptr.sx += (ptr.x - ptr.sx) * (settled ? 1 : clamp(dt * 3)); ptr.sy += (ptr.y - ptr.sy) * (settled ? 1 : clamp(dt * 3));

    cam.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0) scale(${cur.s.toFixed(4)})`;
    cam.classList.toggle('flying', pV > .03);
    // fly-through: each layer grows around the valley's focal point by depth; foreground flies out
    const px = reduce ? 0 : ptr.sx, py = reduce ? 0 : ptr.sy;
    for (const L of layers) {
      const d = L.d, sc = 1 + e * (0.04 + d * .16);
      const drop = 0;
      const tx = -px * d * 26, ty = -py * d * 12 + e * d * 30 + drop;
      L.el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
    }
    const t = range(pV, .02, .3);
    heroCopy.style.transform = `translate3d(0, ${(-t * vh * .35).toFixed(1)}px, 0)`;
    if (!focusId) heroCopy.style.opacity = (1 - t * 1.2).toFixed(3);
    places.style.opacity = pV > .002 ? (1 - range(pV, .0, .08)).toFixed(3) : '';
    places.style.pointerEvents = pV > .06 ? 'none' : '';
    if (Y() > 40 || focusId) cue.classList.remove('idle');
    shade.style.opacity = range(pV, .25, .65).toFixed(3);
    if (!focusId) { const fo = (1 - range(pV, .0, .12)); chips.style.opacity = pV > .002 ? fo.toFixed(3) : ''; hint.style.opacity = pV > .002 ? fo.toFixed(3) : ''; }
  }

  /* =========================================================
     2 · HOW I GOT HERE
     ========================================================= */
  const tell = $('#tell'), tellBox = $('#tellBox'), story = $('#story'), svgD = $('#doodles');
  const words = [], marks = [];
  (function split(node, mark) {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(tok => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { f.appendChild(document.createTextNode(tok)); return; }
          const s = document.createElement('span'); s.className = 'w'; s.textContent = tok; f.appendChild(s); words.push({ el: s, mark });
        });
        n.replaceWith(f);
      } else if (n.classList && n.classList.contains('hl')) { const m = { el: n, last: 0, dd: n.dataset.dd, paths: [] }; marks.push(m); split(n, m); }
    });
  })(tell, null);
  words.forEach((w, i) => { if (w.mark) w.mark.last = i; });
  const stickies = $$('.sticky', tellBox);
  let sTop = 0, sRange = 1;

  const rnd = (a => () => (a = (a * 16807) % 2147483647) / 2147483647)(7);
  function roughEllipse(cx, cy, rx, ry) {
    let d = ''; const n = 36, turns = 1.12, st = -.4;
    for (let i = 0; i <= n; i++) {
      const t = st + (i / n) * Math.PI * 2 * turns, j = 1 + (rnd() - .5) * .06 + (i / n) * .05;
      const x = cx + Math.cos(t) * rx * j, y = cy + Math.sin(t) * ry * j;
      d += (i ? ' L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
    }
    return d;
  }
  function buildDoodles() {
    const B = tellBox.getBoundingClientRect(); svgD.innerHTML = '';
    svgD.setAttribute('viewBox', `0 0 ${B.width} ${B.height}`);
    const add = (d, color, w, m) => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); p.setAttribute('stroke', color); p.setAttribute('stroke-width', w); svgD.appendChild(p); const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; m.paths.push({ p, L }); };
    const rectOf = m => { const rs = [...m.el.getClientRects()]; const r = rs[rs.length - 1]; return { x: r.left - B.left, y: r.top - B.top, w: r.width, h: r.height, first: rs[0] }; };
    marks.forEach(m => {
      m.paths = []; const r = rectOf(m);
      if (m.dd === 'circle') {
        const rs = [...m.el.getClientRects()]; const x0 = Math.min(...rs.map(q => q.left)) - B.left, x1 = Math.max(...rs.map(q => q.right)) - B.left, y0 = Math.min(...rs.map(q => q.top)) - B.top, y1 = Math.max(...rs.map(q => q.bottom)) - B.top;
        add(roughEllipse((x0 + x1) / 2, (y0 + y1) / 2, (x1 - x0) / 2 + 18, (y1 - y0) / 2 + 12), '#FF6B4A', 4, m);
      } else if (m.dd === 'gear') {
        const cx = r.x + r.w + 8, cy = r.y - 6, R = Math.max(14, r.h * .28); let d = '';
        for (let i = 0; i <= 48; i++) { const t = i / 48 * Math.PI * 2, rr = R * (i % 6 < 3 ? 1 : .78); d += (i ? ' L' : 'M') + (cx + Math.cos(t) * rr).toFixed(1) + ' ' + (cy + Math.sin(t) * rr).toFixed(1); }
        add(d, '#13233A', 3, m); add(roughEllipse(cx, cy, R * .35, R * .35), '#13233A', 3, m);
      } else if (m.dd === 'under') {
        const y = r.y + r.h - 2; let d = `M${r.x} ${y}`; const seg = 26;
        for (let x = r.x; x < r.x + r.w; x += seg) d += ` q ${seg / 2} ${(x / seg) % 2 ? 9 : -9} ${seg} 0`;
        add(d, '#13233A', 3.5, m);
      } else if (m.dd === 'stars' && !mobile) {
        const sx = r.x + r.w + 14, sy = r.y + 4, star = (x, y, s) => `M${x} ${y - s}L${x} ${y + s}M${x - s} ${y}L${x + s} ${y}M${x - s * .6} ${y - s * .6}L${x + s * .6} ${y + s * .6}M${x + s * .6} ${y - s * .6}L${x - s * .6} ${y + s * .6}`;
        add(star(sx + 10, sy + 6, 13), '#FF6B4A', 3.5, m); add(star(sx + 36, sy - 16, 8), '#2F7FD8', 3, m); add(star(sx + 4, sy - 24, 6), '#13233A', 2.5, m);
      } else if (m.dd === 'scribble' && !mobile) {
        const y = r.y + r.h * .98; add(`M${r.x - 6} ${y} C ${r.x + r.w * .3} ${y + 10}, ${r.x + r.w * .6} ${y - 6}, ${r.x + r.w + 8} ${y + 4} M${r.x + 4} ${y + 12} C ${r.x + r.w * .4} ${y + 18}, ${r.x + r.w * .7} ${y + 6}, ${r.x + r.w} ${y + 14}`, '#FF6B4A', 3.5, m);
      }
    });
  }
  // phones: a reveal starts when its block comes into view and plays on its own, the scroll never holds it
  const PLAY = {};
  function playIn(el, k, ms) { if (!PLAY[k]) { const r = el.getBoundingClientRect(); if (r.top < vh * .8 && r.bottom > 0) PLAY[k] = performance.now(); else return 0; } return clamp((performance.now() - PLAY[k]) / ms); }
  function layoutStory() { sTop = top(story); sRange = Math.max(1, story.offsetHeight - vh); buildDoodles(); lastQ = -1; }
  let lastQ = -1;
  function frameStory(y) {
    const q = playIn(tell, 'st', 2800);
    if (Math.abs(q - lastQ) < .001) return; lastQ = q;
    const lit = q * words.length * 1.05;
    const b0 = DIMW(); words.forEach((w, i) => { w.el.style.opacity = (b0 + (1 - b0) * clamp(lit - i)).toFixed(3); });
    marks.forEach(m => {
      const on = lit >= m.last + 1; m.el.classList.toggle('on', on);
      const t = clamp((lit - m.last - 1) / 3);
      m.paths.forEach((P, k) => { const tt = clamp(t * m.paths.length - k); P.p.style.strokeDashoffset = (P.L * (1 - ss(tt))).toFixed(1); });
    });
    stickies.forEach(s => { if (q >= +s.dataset.at) s.classList.add('in'); });
    const mh = $('#moveHint'); if (q > .8 && !mh.classList.contains('in')) placeHint(); mh.classList.toggle('in', q > .8);
  }
  // "these notes move" sits on the left edge of the yellow note, pointing into it
  function placeHint() {
    const mh = $('#moveHint'), note = stickies[0]; if (!mh || !note) return;
    mh.style.left = (note.offsetLeft - mh.offsetWidth + 16) + 'px';
    mh.style.top = (note.offsetTop + note.offsetHeight * .72 - mh.offsetHeight / 2) + 'px';
  }
  addEventListener('resize', () => { if ($('#moveHint').classList.contains('in')) placeHint(); });
  function draggable(el, onMove) {
    let s = null;
    el.addEventListener('pointerdown', e => {
      if (e.target.closest('a, button')) return;
      e.preventDefault(); el.setPointerCapture(e.pointerId); el.classList.add('drag');
      const cs = getComputedStyle(el); s = { x: e.clientX, y: e.clientY, tx: parseFloat(cs.getPropertyValue('--tx')) || 0, ty: parseFloat(cs.getPropertyValue('--ty')) || 0 };
      el.style.zIndex = ++draggable.z;
    });
    el.addEventListener('pointermove', e => { if (!s) return; el.style.setProperty('--tx', (s.tx + e.clientX - s.x) + 'px'); el.style.setProperty('--ty', (s.ty + e.clientY - s.y) + 'px'); el.dataset.moved = 1; onMove && onMove(); });
    const end = () => { s = null; el.classList.remove('drag'); };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  }
  draggable.z = 10;
  stickies.forEach(s => { draggable(s); s.addEventListener('pointerdown', () => $('#moveHint').classList.add('done'), { once: true }); });
  $$('.item', $('#desk')).forEach(el => {
    el.style.transform = 'translate(var(--tx,0), var(--ty,0)) rotate(var(--r,0deg))';
    draggable(el);
    if (el.classList.contains('vinyl')) { let d0 = null;
      el.addEventListener('pointerdown', e => { d0 = [e.clientX, e.clientY]; });
      el.addEventListener('pointerup', e => { if (e.target.closest('a, button')) return; if (d0 && Math.hypot(e.clientX - d0[0], e.clientY - d0[1]) < 6) el.classList.toggle('ask'); d0 = null; });
      el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.classList.toggle('ask'); } });
      $('.vn-x', el).addEventListener('click', () => el.classList.remove('ask')); }
    if (el.classList.contains('mag')) el.addEventListener('pointerdown', () => { el.classList.remove('wig'); void el.offsetWidth; el.classList.add('wig'); });
  });

  /* =========================================================
     3 · THE JOURNEY (a map you discover)
     ========================================================= */
  const journey = $('#journey'), jTrack = $('#jTrack'), mapview = $('#mapview'), world3 = $('#world3'), mapArt = $('#mapArt'), jcard = $('#jcard'), jcIn = $('#jcIn'), compass = $('#compass'), needle = $('#needle'), meTip = $('#meTip'), polsEl = $('#pols');
  const N = STOPS.length, MW = 4720, MH = 3900;
  // the route is a heart: it starts at the tip, climbs the Delhi lobe, crosses the river, and comes home down the Gurgaon side
  const HX = MW / 2, HY = 1780, HKX = 110, HKY = 100;
  const heartAt = t => [HX + 16 * Math.sin(t) ** 3 * HKX, HY - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * HKY];
  const heartPts = Array.from({ length: 721 }, (_, k) => heartAt(Math.PI + 2 * Math.PI * k / 720));
  const heartLen = [0]; for (let k = 1; k < heartPts.length; k++) heartLen.push(heartLen[k - 1] + Math.hypot(heartPts[k][0] - heartPts[k - 1][0], heartPts[k][1] - heartPts[k - 1][1]));
  const heartPoint = f => { const L = f * heartLen[heartLen.length - 1]; let k = 1; while (k < heartLen.length - 1 && heartLen[k] < L) k++; const a = heartPts[k - 1], b = heartPts[k], u = (L - heartLen[k - 1]) / Math.max(1e-6, heartLen[k] - heartLen[k - 1]); return [Math.round(a[0] + (b[0] - a[0]) * u), Math.round(a[1] + (b[1] - a[1]) * u)]; };
  const HEART_F = [.10, .24, .38, .50, .62, .76, .90];
  STOPS.forEach((st, i) => { st.at = heartPoint(HEART_F[i]); });
  const heartD = 'M' + heartPts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z';
  const jHead = $('#jHead'), jFade = $('#jFade');
  let spot, spotG; const spotC = { x: STOPS[0].at[0], y: STOPS[0].at[1] };
  let jCar = false, jpos = -1, jposT = -1, jdrag = false, jIdx = -1;
  const holeR = STOPS.map(() => 0);
  let jTop = 0, jRange = 1, carve, casing, ghost, fogPath, holes = [], pathLen = 0, stopL = [], jmarks = [], pois = [], lastCard = -2, heading = 0, polFor = -2;
  const mrand = (a => () => (a = (a * 16807) % 2147483647) / 2147483647)(42);
  const blob = (cx, cy, rx, ry, amp, seed) => { let d = ''; for (let a = 0; a <= 64; a++) { const t = a / 64 * Math.PI * 2, w = 1 + amp * (Math.sin(3 * t + seed) * .6 + Math.sin(5 * t + seed * 2) * .3 + Math.sin(8 * t + seed) * .1); d += (a ? 'L' : 'M') + (cx + Math.cos(t) * rx * w).toFixed(1) + ' ' + (cy + Math.sin(t) * ry * w).toFixed(1); } return d + 'Z'; };
  const grad = c => `linear-gradient(145deg, color-mix(in srgb, ${c} 55%, #fff), ${c})`;
  (function drawMap() {
    const FONT = 'Bricolage Grotesque, sans-serif', LAND = '#FDFCF9', PARK = '#CDE8C4', PARK2 = '#BEDCA0', WATER = '#AAD3F2', WATER_E = '#86C1EA';
    let h = `<defs><radialGradient id="hole"><stop offset="0" stop-color="#000"/><stop offset=".35" stop-color="#000"/><stop offset=".7" stop-color="#777"/><stop offset="1" stop-color="#fff"/></radialGradient>
      <mask id="fogMask" maskUnits="userSpaceOnUse" x="-900" y="-900" width="${MW + 1800}" height="${MH + 1800}"><rect x="-900" y="-900" width="${MW + 1800}" height="${MH + 1800}" fill="#fff"/>
      <path id="fogPath" fill="none" stroke="#000" stroke-opacity=".5" stroke-width="260" stroke-linecap="round" stroke-linejoin="round"/>${STOPS.map((_, i) => `<circle id="hole${i}" r="0" fill="url(#hole)"/>`).join('')}</mask>
      <radialGradient id="spotG" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="820"><stop offset="0" stop-color="${LAND}" stop-opacity="0"/><stop offset=".4" stop-color="${LAND}" stop-opacity="0"/><stop offset="1" stop-color="${LAND}" stop-opacity=".86"/></radialGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EAF3FD"/><stop offset="1" stop-color="#C9DDF2"/></linearGradient></defs>`;
    h += `<rect x="-3000" y="-3000" width="${MW + 6000}" height="${MH + 6000}" fill="${LAND}"/>`;
    // two cities: a tight street grid with building footprints between the streets
    const CITIES = [[HX - 1050, HY + 150, 1380], [HX + 1050, HY + 150, 1380]];
    h += `<defs><radialGradient id="cityG"><stop offset="0" stop-color="#ECE8E1"/><stop offset=".8" stop-color="#EEEAE3"/><stop offset="1" stop-color="${LAND}" stop-opacity="0"/></radialGradient>${CITIES.map(([cx, cy, R], k) => `<clipPath id="cityC${k}"><circle cx="${cx}" cy="${cy}" r="${R}"/></clipPath>`).join('')}</defs>`;
    const ST = 150, AR = 600, dens = (x, y) => Math.max(...CITIES.map(([cx, cy, R]) => 1 - Math.hypot(x - cx, y - cy) / (R * 1.25)));
    let bld = '', minor = '', major = '';
    for (let x0 = -ST * 2; x0 < MW + ST * 2; x0 += ST) for (let y0 = -ST * 2; y0 < MH + ST * 2; y0 += ST) {
      const dn = dens(x0 + ST / 2, y0 + ST / 2); if (mrand() > .12 + dn * .95) continue;
      const n = dn < .2 ? 1 : mrand() < .35 ? 1 : 2 + Math.floor(mrand() * 2), m = 18;
      for (let q = 0; q < n; q++) { const w = (ST - m * 2) / (n > 2 ? 2 : n) - 6, hh = n > 2 ? (ST - m * 2) / 2 - 6 : ST - m * 2 - mrand() * 40;
        const bx = x0 + m + (n > 2 ? (q % 2) * (w + 12) : q * (w + 12)), by = y0 + m + (n > 2 ? Math.floor(q / 2) * (hh + 12) : 0);
        if (mrand() < .9) bld += `<rect x="${bx.toFixed(0)}" y="${by.toFixed(0)}" width="${Math.max(10, w).toFixed(0)}" height="${Math.max(10, hh).toFixed(0)}" rx="4"/>`; }
    }
    for (let g = -ST * 2; g <= Math.max(MW, MH) + ST * 2; g += ST) { const isA = g % AR === 0; const seg = (g <= MW + ST * 2 ? `M${g} -400V${MH + 400}` : '') + (g <= MH + ST * 2 ? `M-400 ${g}H${MW + 400}` : ''); if (isA) major += seg; else minor += seg; }
    CITIES.forEach(([cx, cy, R]) => { major += `M${cx - R} ${cy - R * .7}L${cx + R} ${cy + R * .8}`; });
    // the grid fades out softly at the edges of the map, so it never ends in a hard line
    h += `<defs><radialGradient id="edgeG" cx=".5" cy=".5" r=".62"><stop offset=".72" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="edgeM" maskUnits="userSpaceOnUse" x="-400" y="-400" width="${MW + 800}" height="${MH + 800}"><rect x="-400" y="-400" width="${MW + 800}" height="${MH + 800}" fill="url(#edgeG)"/></mask></defs>
      <g mask="url(#edgeM)"><g fill="#E3DED5">${bld}</g>
      <path d="${minor}" fill="none" stroke="#E2DDD3" stroke-width="12"/><path d="${minor}" fill="none" stroke="#FFFFFF" stroke-width="8"/>
      <path d="${major}" fill="none" stroke="#DCD5C9" stroke-width="22"/><path d="${major}" fill="none" stroke="#FFFFFF" stroke-width="16"/></g>`;
    // parks and water, flat like a real map
    [[HX - 1020, HY + 820, 300, 140], [HX + 1000, HY - 60, 280, 160], [520, 520, 360, 190], [MW - 520, 560, 340, 180], [560, MH - 420, 380, 160], [MW - 560, MH - 380, 360, 150], [HX - 1500, HY + 380, 170, 110], [HX + 1420, HY + 700, 190, 110]].forEach(([cx, cy, rx, ry], k) => {
      h += `<path d="${blob(cx, cy, rx, ry, .1, k * 1.7)}" fill="${PARK}"/>`; });
    h += `<path d="${blob(HX - 1000, HY - 80, 230, 120, .1, 3)}" fill="${WATER}"/>`;
    // the river splits Delhi from Gurgaon, right down the middle
    const river = `M${HX - 40} -300 C ${HX + 70} 500, ${HX - 70} 1300, ${HX} 2100 S ${HX + 60} 3200, ${HX - 20} ${MH + 400}`;
    h += `<path d="${river}" fill="none" stroke="${WATER}" stroke-width="80" stroke-linecap="round"/>`;
    // the expressway between the two cities
    const main = `M-300 ${HY + 420} C ${MW * .25} ${HY + 360}, ${MW * .5} ${HY + 480}, ${MW * .75} ${HY + 400} S ${MW + 200} ${HY + 380}, ${MW + 400} ${HY + 420}`;
    h += `<path d="${main}" fill="none" stroke="#EDC458" stroke-width="30" stroke-linecap="round"/><path d="${main}" fill="none" stroke="#FCDE86" stroke-width="24" stroke-linecap="round"/>`;
    h += `<g transform="translate(${HX - 260} ${HY + 420})"><rect x="-30" y="-14" width="60" height="28" rx="6" fill="#fff" stroke="#E4B847" stroke-width="2.5"/><text y="7" text-anchor="middle" font-family="${FONT}" font-weight="800" font-size="17" fill="#8A6A1E">NH48</text></g>`;
    // the route runs on a road of its own
    h += `<path d="${heartD}" fill="none" stroke="#DCD5C9" stroke-width="34" stroke-linejoin="round"/><path d="${heartD}" fill="none" stroke="#FFFFFF" stroke-width="27" stroke-linejoin="round"/>`;
    // labels: quiet grey with a paper halo, like a real map
    h += `<g font-family="${FONT}" font-weight="700" fill="#8C9096" stroke="${LAND}" stroke-width="10" paint-order="stroke" stroke-linejoin="round" letter-spacing="14" text-anchor="middle" font-size="46"><text x="${HX - 1000}" y="${HY + 250}">VADODARA</text><text x="${HX + 1000}" y="${HY + 250}">FARIDABAD</text></g>`;
    h += `<g font-family="${FONT}" font-weight="600" font-size="22" fill="#6E9FCB" text-anchor="middle"><text x="${HX - 1000}" y="${HY - 72}">Sursagar Lake</text></g>`;
    window.__mapRoads = { main, river };
    // ---- the trail
    const d = heartD;
    // ---- landmarks, drawn flat in the map's own style
    const box = (x, y, w, hh, dd, f, sd, rf) => { const dx = dd * .55, dy = -dd * .4; return `<path d="M${x} ${y - hh}h${w}v${hh}h${-w}z" fill="${f}"/><path d="M${x + w} ${y - hh}l${dx} ${dy}v${hh}l${-dx} ${-dy}z" fill="${sd}"/><path d="M${x} ${y - hh}l${dx} ${dy}h${w}l${-dx} ${-dy}z" fill="${rf}"/>`; };
    const wins = (x, y, cols, rows, cw, ch, gx, gy, c) => { let o = ''; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) o += `<rect x="${x + i * (cw + gx)}" y="${y + j * (ch + gy)}" width="${cw}" height="${ch}" rx="2" fill="${c}"/>`; return o; };
    const tree = (x, y, r = 16, c = '#8CC26C') => `<rect x="${x - 2}" y="${y - 6}" width="4" height="12" fill="#8B6B45"/><circle cx="${x}" cy="${y - r}" r="${r}" fill="${c}"/><circle cx="${x - r * .35}" cy="${y - r * 1.2}" r="${r * .5}" fill="#A9D48A"/>`;
    const pad = (x, y, rx = 170, ry = 58, c = '#EADFC8') => `<rect x="${x - rx}" y="${y - ry * .9}" width="${rx * 2 + 30}" height="${ry * 1.5}" rx="22" fill="${c}" stroke="#DDCFB3" stroke-width="3"/><rect x="${x - 18}" y="${y + ry * .6}" width="36" height="34" fill="#F4EEE2"/>`;
    const logoSign = (src, cx, cy, sz, post) => `${post ? `<rect x="${cx - 2.5}" y="${cy + sz / 2}" width="5" height="${post}" fill="#6B7280"/>` : ''}<clipPath id="lc-${src}"><rect x="${cx - sz / 2}" y="${cy - sz / 2}" width="${sz}" height="${sz}" rx="${sz * .24}"/></clipPath><rect x="${cx - sz / 2 - 5}" y="${cy - sz / 2 - 5}" width="${sz + 10}" height="${sz + 10}" rx="${sz * .3}" fill="#fff" stroke="#E6DCC8" stroke-width="2"/><image href="${img(src)}" x="${cx - sz / 2}" y="${cy - sz / 2}" width="${sz}" height="${sz}" clip-path="url(#lc-${src})" preserveAspectRatio="xMidYMid slice"/>`;
    const house = (x, y, w, hh, wall, roof, win) => `<rect x="${x}" y="${y - hh}" width="${w}" height="${hh}" fill="${wall}"/><path d="M${x - 10} ${y - hh + 2}L${x + w / 2} ${y - hh - w * .42}L${x + w + 10} ${y - hh + 2}z" fill="${roof}"/>` + wins(x + 12, y - hh + 14, 2, 1, 22, 20, w - 70, 0, win) + `<rect x="${x + w / 2 - 12}" y="${y - 32}" width="24" height="32" rx="3" fill="${roof}"/>`;
    // ---- places: clean front-view illustrations, one soft palette, no blocky extrusions
    const gnd = (x, y, w) => `<ellipse cx="${x}" cy="${y + 3}" rx="${w / 2}" ry="${Math.max(10, w * .075)}" fill="#3A2A12" opacity=".09"/>`;
    const tr = (x, y, s = 1, c = '#7DB968') => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-24" width="6" height="24" rx="3" fill="#8A6A48"/><circle cy="-42" r="21" fill="${c}"/><circle cx="-8" cy="-49" r="8" fill="#fff" opacity=".2"/></g>`;
    const bush = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cy="-8" rx="17" ry="10" fill="#8AC474"/><ellipse cx="-5" cy="-12" rx="6" ry="3.5" fill="#fff" opacity=".22"/></g>`;
    const grid = (x, y, cols, rows, w, h, gx, gy, c, r = 2.5, hi = false) => { let o = ''; for (let a = 0; a < cols; a++) for (let b = 0; b < rows; b++) { const X = x + a * (w + gx), Y = y + b * (h + gy); o += `<rect x="${X}" y="${Y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`; if (hi) o += `<path d="M${X + 3} ${Y + h - 3}L${X + w - 3} ${Y + 3}" stroke="#fff" stroke-width="1.6" opacity=".45"/>`; } return o; };
    const arches = (x, y, n, w, h, gap, c) => { let o = ''; for (let a = 0; a < n; a++) { const X = x + a * (w + gap); o += `<path d="M${X} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}z" fill="${c}"/>`; } return o; };
    const LM = {
      parul: (x, y) => gnd(x, y, 330) + tr(x - 170, y, 1.05) + tr(x + 175, y, .9, '#8CC66F') + bush(x - 118, y) + bush(x + 125, y, .9) +
        `<rect x="${x - 135}" y="${y - 82}" width="270" height="82" rx="4" fill="#D66C4E"/><rect x="${x - 141}" y="${y - 90}" width="282" height="11" rx="3" fill="#B4513A"/>` +
        arches(x - 120, y - 70, 4, 18, 28, 12, '#FCEBD6') + arches(x + 29, y - 70, 4, 18, 28, 12, '#FCEBD6') + grid(x - 120, y - 30, 4, 1, 18, 18, 12, 0, '#FCEBD6') + grid(x + 29, y - 30, 4, 1, 18, 18, 12, 0, '#FCEBD6') +
        `<rect x="${x - 30}" y="${y - 178}" width="60" height="178" rx="3" fill="#E3805F"/><rect x="${x + 16}" y="${y - 178}" width="14" height="178" fill="#C8654A"/>` +
        `<path d="M${x - 38} ${y - 178}L${x} ${y - 226}L${x + 38} ${y - 178}z" fill="#9C4430"/><rect x="${x - 38}" y="${y - 182}" width="76" height="8" rx="2" fill="#B4513A"/>` +
        `<circle cx="${x}" cy="${y - 146}" r="16" fill="#FFF8EC" stroke="#9C4430" stroke-width="3"/><path d="M${x} ${y - 155}v9h7" stroke="#13233A" stroke-width="2.6" fill="none" stroke-linecap="round"/>` +
        arches(x - 11, y - 118, 1, 22, 34, 0, '#FCEBD6') + `<path d="M${x - 16} ${y}V${y - 26}a16 16 0 0 1 32 0V${y}z" fill="#6E2C1F"/><rect x="${x - 50}" y="${y - 4}" width="100" height="6" rx="2" fill="#EADCC6"/>` +
        `<path d="M${x} ${y - 226}v-26" stroke="#6E2C1F" stroke-width="3"/><path d="M${x} ${y - 252}h24l-6 7 6 7h-24z" fill="#FFD23F"/>`,
      ieee: (x, y) => gnd(x, y, 270) + tr(x - 130, y, .95) + bush(x + 115, y) +
        `<rect x="${x - 95}" y="${y - 112}" width="190" height="112" rx="6" fill="#EAF4FB"/><rect x="${x - 103}" y="${y - 124}" width="206" height="15" rx="6" fill="#00629B"/>` +
        `<rect x="${x - 74}" y="${y - 92}" width="92" height="58" rx="6" fill="#13233A"/><path d="M${x - 64} ${y - 52}C${x - 48} ${y - 84} ${x - 32} ${y - 44} ${x - 16} ${y - 76}S${x + 6} ${y - 54} ${x + 10} ${y - 68}" fill="none" stroke="#FFD23F" stroke-width="3" stroke-linecap="round"/>` +
        `<rect x="${x + 32}" y="${y - 68}" width="38" height="68" rx="5" fill="#00629B"/><circle cx="${x + 60}" cy="${y - 34}" r="2.8" fill="#FFD23F"/>` +
        logoSign('logo-ieee', x, y - 156, 46, 20),
      azure: (x, y) => gnd(x, y, 290) + tr(x - 140, y) + bush(x + 132, y) +
        `<defs><linearGradient id="azG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D9EEFF"/><stop offset="1" stop-color="#6CB8EE"/></linearGradient></defs>` +
        `<rect x="${x - 105}" y="${y - 44}" width="210" height="44" rx="4" fill="#EEF5FC"/><rect x="${x - 26}" y="${y - 34}" width="52" height="34" rx="3" fill="#0078D4"/>` +
        `<rect x="${x - 68}" y="${y - 208}" width="136" height="168" rx="6" fill="url(#azG)"/><rect x="${x + 42}" y="${y - 208}" width="26" height="168" fill="#469CE0" opacity=".45"/>` +
        grid(x - 56, y - 194, 5, 8, 16, 12, 6, 7, '#F5FAFF', 2) +
        logoSign('logo-azure', x, y - 238, 48, 14),
      skillfirst: (x, y) => gnd(x, y, 280) + tr(x - 134, y, .95) + tr(x + 138, y, .85, '#8CC66F') +
        `<rect x="${x - 92}" y="${y - 178}" width="184" height="178" rx="6" fill="#FFFFFF"/><rect x="${x + 66}" y="${y - 178}" width="26" height="178" fill="#E6EEF7"/><rect x="${x - 98}" y="${y - 188}" width="196" height="14" rx="4" fill="#1667A8"/>` +
        Array.from({ length: 3 }, (_, r) => grid(x - 74, y - 166 + r * 38, 3, 1, 34, 22, 14, 0, ['#DCEEFF', '#FFE9B8', '#D9F5E5'][r], 4)).join('') +
        `<rect x="${x - 22}" y="${y - 38}" width="44" height="38" rx="4" fill="#1667A8"/>` +
        logoSign('logo-skillfirst', x, y - 218, 46, 14),
      devconnect: (x, y) => gnd(x, y, 300) + tr(x - 152, y) + tr(x + 154, y, .9, '#8CC66F') +
        `<rect x="${x - 114}" y="${y - 112}" width="228" height="112" rx="6" fill="#FFF4EA"/><rect x="${x - 120}" y="${y - 122}" width="240" height="14" rx="5" fill="#EE5A2B"/>` +
        `<rect x="${x - 96}" y="${y - 84}" width="72" height="50" rx="5" fill="#13233A"/><rect x="${x - 86}" y="${y - 74}" width="40" height="6" rx="3" fill="#FFD23F"/><rect x="${x - 86}" y="${y - 62}" width="52" height="5" rx="2.5" fill="#9FD3FF"/><rect x="${x - 86}" y="${y - 51}" width="32" height="5" rx="2.5" fill="#4ADE80"/>` +
        `<rect x="${x + 24}" y="${y - 84}" width="72" height="50" rx="5" fill="#FFE0D1"/><circle cx="${x + 48}" cy="${y - 59}" r="8" fill="#EE5A2B"/><circle cx="${x + 74}" cy="${y - 68}" r="6" fill="#2F7FD8"/><circle cx="${x + 74}" cy="${y - 49}" r="6" fill="#4F9E4A"/>` +
        `<rect x="${x - 16}" y="${y - 54}" width="32" height="54" rx="4" fill="#B53C18"/>` +
        logoSign('logo-devconnect', x, y - 154, 48, 18),
      jarvis: (x, y) => gnd(x, y, 270) + tr(x - 130, y, .95) + bush(x + 122, y) +
        `<rect x="${x - 86}" y="${y - 124}" width="172" height="124" rx="8" fill="#1B133A"/><rect x="${x - 94}" y="${y - 136}" width="188" height="16" rx="6" fill="#7B5CD6"/>` +
        `<circle cx="${x}" cy="${y - 68}" r="36" fill="#2E1F63" stroke="#67E8F9" stroke-width="3" stroke-dasharray="6 4"/><circle cx="${x}" cy="${y - 68}" r="18" fill="#67E8F9" opacity=".88"/><circle cx="${x}" cy="${y - 68}" r="8" fill="#FFFFFF"/>` +
        logoSign('logo-jarvis', x, y - 170, 48, 20),
      connect: (x, y) => gnd(x, y, 250) + tr(x + 125, y, .9, '#8CC66F') +
        `<rect x="${x - 80}" y="${y - 102}" width="160" height="102" rx="6" fill="#E8F8F0"/><rect x="${x - 88}" y="${y - 114}" width="176" height="15" rx="6" fill="#2E9E6B"/>` +
        `<rect x="${x - 62}" y="${y - 84}" width="78" height="54" rx="6" fill="#13233A"/><text x="${x - 23}" y="${y - 52}" text-anchor="middle" font-family="ui-monospace, monospace" font-weight="800" font-size="16" fill="#4ADE80">&lt;VV/&gt;</text>` +
        `<rect x="${x + 28}" y="${y - 64}" width="32" height="64" rx="5" fill="#2E9E6B"/><circle cx="${x + 52}" cy="${y - 32}" r="2.8" fill="#FFD23F"/>`
    };
    let lmH = '', rtH = '';
    STOPS.forEach((st, i) => { rtH += `<circle class="ripple" id="rip${i}" cx="${st.at[0]}" cy="${st.at[1] - 60}" r="90" fill="none" stroke="${st.c}" stroke-width="6"/>`; lmH += `<g class="lm" id="lm${i}">${LM[st.id](st.at[0], st.at[1] - 40)}</g>`; });
    // start and finish flags
    h += `<g font-family="${FONT}" font-weight="800" font-size="22"><g transform="translate(${HX - 70} ${HY + 1720})"><path d="M0 0v-70" stroke="#13233A" stroke-width="4"/><path d="M0 -70h54l-10 14 10 14h-54z" fill="#FF6B4A"/><text x="8" y="-49" fill="#fff" font-size="16">2023</text></g>
      <g transform="translate(${HX + 40} ${HY + 1720})"><path d="M0 0v-70" stroke="#13233A" stroke-width="4"/><path d="M0 -70h70l-10 14 10 14h-70z" fill="#4285F4"/><text x="8" y="-49" fill="#fff" font-size="16">NOW</text></g></g>`;
    rtH += `<path id="ghostPath" d="${d}" fill="none" stroke="#4285F4" stroke-opacity=".62" stroke-width="4" stroke-dasharray="10 10" stroke-linecap="round" vector-effect="non-scaling-stroke"/>`;
    rtH += `<path id="casing" d="${d}" fill="none" stroke="#1A5FD0" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path id="carve" d="${d}" fill="none" stroke="#4285F4" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
    mapArt.setAttribute('viewBox', `0 0 ${MW} ${MH}`); mapArt.innerHTML = h;
    // the base map is drawn once into a bitmap (per theme), so moving the camera only slides an image and never repaints thousands of shapes
    (function bakeMap() {
      const DARK = { fill: { '#FDFCF9': '#1C1C1C', '#E3DED5': '#262626', '#CDE8C4': '#1E2B22', '#AAD3F2': '#1A2733', '#fff': '#2A2D32', '#8C9096': '#8A9099', '#6E9FCB': '#8A9099', '#8A6A1E': '#C9B27A' },
        stroke: { '#E2DDD3': '#17181A', '#DCD5C9': '#17181A', '#FFFFFF': '#333333', '#AAD3F2': '#1A2733', '#EDC458': '#5C4A1F', '#FCDE86': '#7A6328', '#FDFCF9': '#1C1C1C', '#E4B847': '#7A6328' } };
      const svgFor = dark => { let b = h.replace(/<defs><radialGradient id="hole">[\s\S]*?<\/defs>/, '');
        if (dark) { const keep = []; b = b.replace(/<mask[\s\S]*?<\/mask>/g, m => (keep.push(m), `@@M${keep.length - 1}@@`));
          b = b.replace(/(fill|stroke)="(#[0-9A-Fa-f]{3,6})"/g, (m, a, c) => { const t = DARK[a][c] || DARK[a][c.toUpperCase()]; return t ? `${a}="${t}"` : m; });
          b = b.replace(/@@M(\d+)@@/g, (m, i) => keep[+i]); }
        // decode the svg straight at the bitmap size: a full-size decode is ~75MB and can kill a phone's tab
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${MW} ${MH}" width="${Math.round(MW * R)}" height="${Math.round(MH * R)}">${b}</svg>`; };
      const cache = {}; let cv = null;
      const R = Math.min(innerWidth < 860 ? .4 : .5, 2400 / MW);
      const bake = () => { const dark = document.documentElement.dataset.theme === 'dark', key = dark ? 'd' : 'l';
        const show = c => { if (cv && cv !== c) cv.remove(); cv = c; if (!c.isConnected) mapArt.after(c); mapArt.style.visibility = 'hidden'; };
        if (cache[key]) return show(cache[key]);
        const img = new Image(); img.decoding = 'async';
        img.onload = () => { const c = document.createElement('canvas'); c.className = 'mapbake'; c.width = Math.round(MW * R); c.height = Math.round(MH * R);
          const x = c.getContext('2d'); if (!x) { mapArt.style.visibility = ''; return; } x.drawImage(img, 0, 0, c.width, c.height); x.scale(R, R); URL.revokeObjectURL(img.src);
          // the edges dissolve into the page: solid in the middle, fading out towards every side
          x.globalCompositeOperation = 'destination-in'; x.save(); x.translate(MW / 2, MH / 2); x.scale(MW / 2, MH / 2);
          const g = x.createRadialGradient(0, 0, 0, 0, 0, 1); g.addColorStop(0, '#000'); g.addColorStop(.58, '#000'); g.addColorStop(.8, 'rgba(0,0,0,.55)'); g.addColorStop(.97, 'rgba(0,0,0,0)');
          x.fillStyle = g; x.fillRect(-1, -1, 2, 2); x.restore(); x.globalCompositeOperation = 'source-over';
          // hand the pixels to a plain image and free the canvas: the browser can drop and re-decode an image under memory pressure, a canvas it can't
          c.toBlob(b => { const out = new Image(); out.className = 'mapbake'; out.alt = ''; out.decoding = 'async';
            const done = () => { c.width = c.height = 0; if (innerWidth < 860) for (const k in cache) if (k !== key) { URL.revokeObjectURL(cache[k].src); delete cache[k]; }
              cache[key] = out; if ((document.documentElement.dataset.theme === 'dark') === dark) show(out); };
            if (!b) { cache[key] = c; if ((document.documentElement.dataset.theme === 'dark') === dark) show(c); return; }
            out.onload = done; out.onerror = () => { mapArt.style.visibility = ''; }; out.src = URL.createObjectURL(b); }, 'image/webp', .9); };
        img.onerror = () => { mapArt.style.visibility = ''; };
        img.src = URL.createObjectURL(new Blob([svgFor(dark)], { type: 'image/svg+xml' }));
      };
      setTimeout(bake, 350); addEventListener('themechange', bake);
    })();
    const layer = (id, html, z) => { const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); el.id = id; el.setAttribute('class', 'maplayer'); el.setAttribute('viewBox', `0 0 ${MW} ${MH}`); el.setAttribute('aria-hidden', 'true'); if (z) el.style.zIndex = z; el.innerHTML = html; world3.insertBefore(el, meTip); return el; };
    layer('routeArt', rtH);
    layer('lmArt', lmH);
    const sp = document.createElement('div'); sp.className = 'spot2'; sp.id = 'spot'; $('#jPin').insertBefore(sp, $('#jFade'));
    world3.style.width = MW + 'px'; world3.style.height = MH + 'px';
    spot = $('#spot'); carve = $('#carve'); casing = $('#casing'); ghost = $('#ghostPath');
    pathLen = carve.getTotalLength();
    [carve, casing].forEach(p => { p.style.strokeDasharray = pathLen; p.style.strokeDashoffset = pathLen; });
    stopL = STOPS.map(st => { let best = 0, bd = 1e12; for (let l = 0; l <= pathLen; l += 4) { const q = carve.getPointAtLength(l), dd = (q.x - st.at[0]) ** 2 + (q.y - st.at[1]) ** 2; if (dd < bd) { bd = dd; best = l; } } return best; });
    const pinShape = c => `<svg viewBox="0 0 54 66"><path d="M27 64C27 64 4 40 4 25a23 23 0 0 1 46 0c0 15-23 39-23 39z" fill="${c}" stroke="#fff" stroke-width="3"/></svg>`;
    STOPS.forEach((st, i) => {
      const m = document.createElement('button'); m.className = 'mk'; m.type = 'button'; m.style.setProperty('--c', st.c); m.style.left = st.at[0] + 'px'; m.style.top = st.at[1] + 'px';
      m.setAttribute('aria-label', `Go to ${st.when}: ${st.name}`);
      m.innerHTML = `<span class="halo"></span><span class="dot"></span><span class="pinhead">${pinShape(st.c)}${st.logo ? `<img class="lg" src="${img(st.logo)}" alt="">` : `<span class="ic"><svg viewBox="0 0 24 24">${ICONS[st.icon]}</svg></span>`}</span><span class="nm">${st.name}</span>`;
      m.addEventListener('click', () => { if (!dragMoved) walkTo(i); }); world3.insertBefore(m, meTip); jmarks.push(m);
      st.pois.forEach(([x, y, ic, tip, url, col]) => {
        const p = document.createElement(url ? 'a' : 'button'); p.className = 'poi' + (url ? ' link' : ''); p.style.setProperty('--c', col || st.c); p.style.left = (st.at[0] + x) + 'px'; p.style.top = (st.at[1] + y) + 'px'; p.dataset.stop = i;
        if (url) { p.href = url; p.target = '_blank'; p.rel = 'noopener'; p.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[ic]}</svg>${tip} ↗`; }
        else { p.type = 'button'; p.setAttribute('aria-label', tip); p.innerHTML = `<svg viewBox="0 0 24 24">${ICONS[ic]}</svg><span class="tip">${tip}</span>`;
          p.addEventListener('click', e => { e.stopPropagation(); if (dragMoved) return; const on = !p.classList.contains('tipon'); pois.forEach(q => q.classList.remove('tipon')); p.classList.toggle('tipon', on); }); }
        world3.insertBefore(p, meTip); pois.push(p); });
    });
  })();
  const lms = STOPS.map((_, i) => $('#lm' + i)), rips = STOPS.map((_, i) => $('#rip' + i)), found = STOPS.map(() => false);
  // timeline
  const jtlDots = $('#jtlDots'), jtlYr = $('#jtlYr');
  const tlBtns = STOPS.map((st, i) => { const li = document.createElement('li'); const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--c', st.c); b.setAttribute('aria-label', `${st.when}, ${st.name}`); b.title = `${st.when} · ${st.name}`; b.addEventListener('click', () => walkTo(i)); li.appendChild(b); jtlDots.appendChild(li); return b; });
  // polaroids
  const photoHTML = (st, [src, cap]) => src ? `<img src="${img(src)}" alt="${cap}" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`;
  function showPols(i) {
    if (polFor === i) return; polFor = i;
    polsEl.classList.remove('in');
    clearTimeout(showPols.t);
    if (i < 0) { showPols.t = setTimeout(() => polsEl.innerHTML = '', 400); return; }
    const st = STOPS[i], left = false;
    showPols.t = setTimeout(() => {
      polsEl.style.left = st.at[0] + 'px'; polsEl.style.top = (st.at[1] - st.lift + 20) + 'px';
      const spots = left ? [[-470, -20, 6], [-330, 30, -8], [-190, -30, 4], [-60, 40, -5]] : mobile ? [[-190, 10, -8], [-150, 50, 4], [-110, 0, 9], [-70, 40, -5]] : [[235, 20, -7], [360, -40, 4], [485, 30, 9], [610, -30, -5]];
      if (left && st.photos.length < 4) spots.shift();
      polsEl.innerHTML = st.photos.map((ph, k) => `<button class="pol" type="button" style="--k:${k};--x:${spots[k][0]}px;--y:${spots[k][1]}px;--r:${spots[k][2]}deg;--g:${grad(st.c)}" data-i="${k}" aria-label="Open photo: ${ph[1]}"><span class="ph${ph[0] ? '' : ' empty'}">${photoHTML(st, ph)}</span><span>${ph[1]}</span></button>`).join('');
      requestAnimationFrame(() => requestAnimationFrame(() => polsEl.classList.add('in')));
    }, 280);
  }
  polsEl.addEventListener('click', e => { const b = e.target.closest('.pol'); if (b && polFor >= 0) openLB(polFor, +b.dataset.i); });
  // photo viewer
  const lb = $('#lb'), lbTrack = $('#lbTrack'), lbCount = $('#lbCount');
  let lbN = 0;
  function openLB(i, start, alt) {
    const st = alt || STOPS[i]; lbN = st.photos.length;
    lb.style.setProperty('--g', grad(st.c));
    $('#lbWhen').textContent = `${st.when} · ${st.place}`; $('#lbTitle').textContent = st.title;
    lbTrack.innerHTML = st.photos.map(([src, cap], n) => `<figure class="lb-slide" style="margin:0"><div class="frame" style="--rot:${[-1.6, 1.2, -.8][n % 3]}deg">${src ? `<img src="${img(src)}" alt="${cap}">` : `<div class="empty"><svg viewBox="0 0 24 24">${ICONS.camera}</svg>Photo coming soon</div>`}<figcaption>${cap}</figcaption></div></figure>`).join('');
    lb.classList.add('open'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden';
    requestAnimationFrame(() => { lbTrack.scrollLeft = start * lbTrack.clientWidth; lbCount.textContent = `${start + 1} / ${lbN}`; $('#lbX').focus({ preventScroll: true }); });
  }
  function closeLB() { if (!lb.classList.contains('open')) return; lb.classList.remove('open'); if (!picked) { document.documentElement.style.overflow = ''; lenis && lenis.start(); } }
  const lbGo = d => lbTrack.scrollBy({ left: d * lbTrack.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
  lbTrack.addEventListener('scroll', () => { lbCount.textContent = `${Math.round(lbTrack.scrollLeft / Math.max(1, lbTrack.clientWidth)) + 1} / ${lbN}`; }, { passive: true });
  $('#lbPrev').addEventListener('click', () => lbGo(-1)); $('#lbNext').addEventListener('click', () => lbGo(1)); $('#lbX').addEventListener('click', closeLB);
  lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-slide') || e.target === lbTrack) closeLB(); });
  addEventListener('keydown', e => { if (!lb.classList.contains('open')) return; if (e.key === 'Escape') closeLB(); if (e.key === 'ArrowRight') lbGo(1); if (e.key === 'ArrowLeft') lbGo(-1); });
  // the card
  const CASE_OF = { devconnect: 'devconnect', skillfirst: 'skillfirst', jarvis: 'jarvis', gridlock: 'gridlock', hiver: 'hiver' };
  function cardHTML(i) {
    const st = STOPS[i];
    const tile = st.logo ? `<span class="tile"><img src="${img(st.logo)}" alt="${st.name} logo"></span>` : `<span class="tile"><svg viewBox="0 0 24 24">${ICONS[st.icon]}</svg></span>`;
    return `<div class="jc-top">${tile}<p><b>${st.name}</b>${st.when} · ${st.place}</p><em>${String(i + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}</em></div>
      <div class="jc-bd"><h3>${st.title}</h3><p class="txt">${st.txt}</p><button type="button" class="jc-more" aria-expanded="false">Read more</button>
      ${st.share ? `<div class="jc-share"><a href="${GH}" target="_blank" rel="noopener"><i style="background:#24292F"><svg viewBox="0 0 24 24">${ICONS.gh}</svg></i><div>@vivek1735<span>MERN, AI &amp; open-source repos on GitHub</span></div><em>↗</em></a><a href="${LI}" target="_blank" rel="noopener"><i style="background:#0A66C2"><svg viewBox="0 0 24 24">${ICONS.in}</svg></i><div>Vivek Vyas<span>Projects, certs &amp; updates on LinkedIn</span></div><em>↗</em></a></div>` : ''}
      ${st.stats ? `<ul class="jc-stats">${st.stats.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>` : ''}
      ${st.photos && st.photos.length ? `<div class="jc-gal"><p>Highlights</p><div style="--n:${st.photos.length}">${st.photos.map(([src, cap], k) => `<button type="button" class="jc-ph" data-lb="${k}" aria-label="Open highlight: ${cap}" style="--r:${[-3, 2, -1.5][k % 3]}deg"><span class="ph${src ? '' : ' empty'}">${src ? `<img src="${img(src)}" alt="" loading="lazy">` : `<svg viewBox="0 0 24 24">${ICONS.camera}</svg>`}</span><small>${cap}</small></button>`).join('')}</div></div>` : ''}
      ${st.work ? `<div class="jc-act">${CASE_OF[st.work] ? `<button type="button" class="cbtn" data-case="${CASE_OF[st.work]}">View deep dive<svg viewBox="0 0 24 24">${ICONS.arrowR}</svg></button>` : `<a class="cbtn" href="${st.work}" target="_blank" rel="noopener">${st.workLabel || 'View build'}<svg viewBox="0 0 24 24">${ICONS.arrowR}</svg></a>`}</div>` : ''}</div>`;
  }
  function showCard(i) {
    if (lastCard === i) return; const first = lastCard < 0; lastCard = i;
    jcard.classList.toggle('in', i >= 0);
    if (i < 0) return;
    jcard.style.setProperty('--c', STOPS[i].c);
    if (jCar) { clearTimeout(showCard.t); jcIn.innerHTML = cardHTML(i); jcard.scrollTop = 0; jcard.classList.remove('open', 'swap'); return; }
    jcard.classList.add('swap'); clearTimeout(showCard.t);
    showCard.t = setTimeout(() => { jcIn.innerHTML = cardHTML(i); jcard.scrollTop = 0; jcard.classList.remove('swap'); }, first ? 0 : 260);
  }
  jcard.addEventListener('click', e => { const oc = e.target.closest('[data-case]'); if (oc) { openCaseAt(oc.dataset.case, oc); return; } const mo = e.target.closest('.jc-more'); if (mo) { const o = jcard.classList.toggle('open'); mo.setAttribute('aria-expanded', o); mo.textContent = o ? 'Show less' : 'Read more'; if (!o) jcard.scrollTop = 0; return; } const s = e.target.closest('[data-step]'); if (s) walkTo(+s.dataset.step); const p = e.target.closest('[data-photos]'); if (p) openLB(+p.dataset.photos, 0); const g = e.target.closest('[data-lb]'); if (g && lastCard >= 0) openLB(lastCard, +g.dataset.lb); });
  // map controls
  let uz = 1, pan = { x: 0, y: 0 }, dragMoved = false, drag = null, lastActive = -2;
  $('#mapIn').addEventListener('click', () => uz = clamp(uz * 1.3, .55, 2.4));
  $('#mapOut').addEventListener('click', () => uz = clamp(uz / 1.3, .55, 2.4));
  $('#mapRe').addEventListener('click', () => { uz = 1; pan.x = 0; pan.y = 0; });
  mapview.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || e.target.closest('.poi, .mk, .pol')) return; drag = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y }; dragMoved = false; mapview.classList.add('drag'); });
  addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) dragMoved = true; pan.x = drag.px + dx; pan.y = drag.py + dy; });
  addEventListener('pointerup', () => { if (drag) { drag = null; mapview.classList.remove('drag'); setTimeout(() => dragMoved = false, 0); } });
  mapview.addEventListener('click', e => { if (!e.target.closest('.poi')) pois.forEach(q => q.classList.remove('tipon')); });
  function layoutJourney() {
    jCar = vw <= 860;
    journey.classList.toggle('jcm', jCar);
    $('.j-how').textContent = jCar ? 'Tap Start or swipe through each stop.' : 'Scroll down to draw the path.';
    jTrack.style.height = jCar ? '' : (N * 48 + 130) + 'vh';
    jTop = top(jTrack); jRange = Math.max(1, jTrack.offsetHeight - vh);
    headB = jHead.offsetTop + jHead.offsetHeight; jFade.style.setProperty('--hb', headB + 'px');
    frameJourney.lp = -1;
  }
  const PH = { hold: .04, zoom: .11, walk: .84 };
  function phase(p) {
    if (p < PH.hold) return { pos: -1, k: 0, out: 0 };
    if (p < PH.zoom) { const k = ss((p - PH.hold) / (PH.zoom - PH.hold)); return { pos: -1 + k, k, out: 0 }; }
    if (p < PH.walk) { const t = (p - PH.zoom) / (PH.walk - PH.zoom) * (N - 1), i = Math.min(N - 2, Math.floor(t)), f = t - i; return { pos: i + f - .55 * Math.sin(2 * Math.PI * f) / (2 * Math.PI), k: 1, out: 0 }; }
    const o = clamp((p - PH.walk) / .10);
    return { pos: N - 1 + o, k: 1, out: ss(o) };
  }
  const lenAt = pos => {
    if (pos <= 0) return pos < -.999 ? 0 : stopL[0] * (1 + pos);
    if (pos >= N - 1) return stopL[N - 1] + (pathLen - stopL[N - 1]) * clamp(pos - (N - 1));
    const i = Math.min(N - 2, Math.floor(pos)), f = pos - i;
    return stopL[i] + (stopL[i + 1] - stopL[i]) * f;
  };
  const cam3 = { x: 0, y: 0, s: 0, ok: false };
  const cardW = () => mobile ? 0 : Math.min(26 * 16, vw - 32) + 44;
  function viewFor(cx, cy, s) { const L = cardW(), fx = mobile ? vw * .5 : L + (vw - L) * .36, fy = mobile ? vh * .33 : vh * .58; return { x: fx - cx * s, y: fy - cy * s, s }; }
  let headB = 220;
  function overview() {
    const t = headB + 28, b = mobile ? 132 : 150;
    const HW = 3820, HH = 3340, cy = 1860;
    const s = Math.min((vw - 48) / HW, Math.max(200, vh - t - b) / HH);
    return { x: vw / 2 - HX * s, y: t + (vh - t - b) / 2 - cy * s, s };
  }
  function frameJourney(dt, y) {
    if (jCar) { const ke = reduce ? 1 : 1 - Math.exp(-dt * (jdrag ? 22 : 4.2)); jpos += (jposT - jpos) * ke; if (Math.abs(jposT - jpos) < .0005) jpos = jposT; }
    const p = jCar ? (jpos <= -.999 ? 0 : jpos >= N - .001 ? 1 : .5) : clamp((y - jTop) / jRange);
    if (cam3.ok && !jdrag && (!jCar || jpos === jposT) && p === frameJourney.lp && pan.x === frameJourney.px && pan.y === frameJourney.py && uz === frameJourney.uz && frameJourney.settled) return;
    frameJourney.lp = p; frameJourney.px = pan.x; frameJourney.py = pan.y; frameJourney.uz = uz;
    const ph = jCar ? (jpos < 0 ? { pos: jpos, k: ss(jpos + 1), out: 0 } : jpos > N - 1 ? { pos: jpos, k: 1, out: ss(clamp(jpos - (N - 1))) } : { pos: jpos, k: 1, out: 0 }) : phase(p);
    const L = lenAt(Math.max(ph.pos, 0)), tip = carve.getPointAtLength(Math.min(pathLen - .01, Math.max(.01, L)));
    const O = overview(), Z = (mobile ? .5 : jCar ? .52 : clamp(vw / 3000, .44, .6)) * uz;
    const dip = 0;
    const F = viewFor(tip.x, tip.y, Z * (1 - dip));
    const k = ph.out ? 1 - ph.out : ph.k;
    const hk = ss(clamp(k * 1.6));
    jHead.style.opacity = (1 - hk).toFixed(3); jHead.style.transform = `translate3d(0, ${(-hk * 40).toFixed(1)}px, 0)`; jFade.style.opacity = (1 - ss(k)).toFixed(3);
    world3.classList.toggle('far', k < .5); journey.classList.toggle('jfar', k < .5); journey.classList.toggle('jstart', ph.pos <= -.995 && !ph.out);
    const T = { x: O.x + (F.x - O.x) * k + pan.x, y: O.y + (F.y - O.y) * k + pan.y, s: O.s + (F.s - O.s) * k };
    if (!cam3.ok) Object.assign(cam3, T, { ok: true });
    const camStill = Math.abs(T.x - cam3.x) < .1 && Math.abs(T.y - cam3.y) < .1 && Math.abs(T.s - cam3.s) < .0004;
    const e = reduce || camStill ? 1 : 1 - Math.exp(-dt * 6);
    cam3.x += (T.x - cam3.x) * e; cam3.y += (T.y - cam3.y) * e; cam3.s += (T.s - cam3.s) * e;
    world3.style.transform = `translate3d(${cam3.x.toFixed(1)}px, ${cam3.y.toFixed(1)}px, 0) scale(${cam3.s.toFixed(4)})`;
    const inv = Math.round(clamp(1 / cam3.s, .55, 3) * 20) / 20; if (inv !== frameJourney.inv) { frameJourney.inv = inv; world3.style.setProperty('--inv', inv.toFixed(3)); }
    // phones: the route jumps straight to the next stop instead of repainting on every frame of the glide
    const carved = jCar && mobile ? (jposT < 0 ? 0 : lenAt(jposT)) : ph.pos < 0 ? stopL[0] * clamp(ph.pos + 1) : L;
    const q = mobile ? 14 : 4, off = (Math.round((pathLen - carved) / q) * q).toFixed(0);
    if (off !== frameJourney.off) { frameJourney.off = off; carve.style.strokeDashoffset = off; casing.style.strokeDashoffset = off; }
    const go = ph.out > .4 ? '0' : (1 - ph.k * .8).toFixed(2); if (go !== frameJourney.go) { frameJourney.go = go; ghost.style.opacity = go; }
    const settled = ph.k > .95 && !ph.out && Math.abs(ph.pos - Math.round(ph.pos)) < .06;
    const active = ph.pos < -.35 || ph.out > .3 ? -1 : Math.min(N - 1, Math.round(ph.pos));
    if (active !== lastActive) { lastActive = active; pan.x = 0; pan.y = 0; pois.forEach(q => q.classList.remove('tipon')); }
    lms.forEach((g, i) => { const reached = ph.pos >= i - .08 && ph.k > .5 && ph.out < .3; g.classList.toggle('seen', reached); g.classList.toggle('all', ph.k < .5 || ph.out > .3);
      g.classList.toggle('act', i === Math.round(ph.pos) && ph.k > .9 && ph.out < .3);
      if (reached && !found[i]) { found[i] = true; rips[i].classList.remove('go'); requestAnimationFrame(() => rips[i].classList.add('go')); } if (!reached && ph.pos < i - .5) found[i] = false; });
    jmarks.forEach((m, i) => { const seen = ph.k < .5 || ph.out > .3 || ph.pos >= i - .08; m.classList.toggle('seen', seen); m.classList.toggle('on', i === active); m.classList.toggle('dim', ph.k > .5 && !ph.out && ph.pos < i - .08); });
    pois.forEach(q => { q.classList.toggle('seen', ph.pos >= +q.dataset.stop - .08 && ph.k > .9 && !ph.out); q.classList.toggle('here', +q.dataset.stop === active); });
    world3.classList.toggle('focus', active >= 0);
    if (active >= 0) { const a = STOPS[active].at, e2 = reduce ? 1 : clamp(dt * 3.5); spotC.x += (a[0] + 190 - spotC.x) * e2; spotC.y += (a[1] - 120 - spotC.y) * e2; }
    if (active >= 0) { const sx = (cam3.x + spotC.x * cam3.s).toFixed(0), sy = (cam3.y + spotC.y * cam3.s).toFixed(0), sr = (900 * cam3.s).toFixed(0), key = sx + ',' + sy + ',' + sr; if (key !== frameJourney.sp) { frameJourney.sp = key; spot.style.setProperty('--sx', sx + 'px'); spot.style.setProperty('--sy', sy + 'px'); spot.style.setProperty('--sr', sr + 'px'); } }
    spot.classList.toggle('on', active >= 0 && ph.k > .9);
    showPols(-1);
    meTip.style.opacity = ph.pos > -.5 && ph.out < .5 ? 1 : 0;
    { const mt = `translate3d(${tip.x.toFixed(1)}px, ${tip.y.toFixed(1)}px, 0) translate(-50%, -50%) scale(var(--inv, 1))`; if (mt !== frameJourney.mt) { frameJourney.mt = mt; meTip.style.transform = mt; } }
    const ahead = carve.getPointAtLength(Math.min(pathLen, L + 40)), want = ph.pos < 0 || ph.out ? 0 : Math.atan2(ahead.x - tip.x, -(ahead.y - tip.y)) * 180 / Math.PI;
    let dh = ((want - heading + 540) % 360) - 180; heading += dh * (reduce || Math.abs(dh) < .15 ? 1 : clamp(dt * 4));
    needle.style.transform = `rotate(${heading.toFixed(1)}deg)`; meTip.style.setProperty('--hd', heading.toFixed(1) + 'deg');
    frameJourney.settled = camStill && Math.abs(dh) < .15 && (active < 0 || (Math.abs(STOPS[active].at[0] + 190 - spotC.x) < 1 && Math.abs(STOPS[active].at[1] - 120 - spotC.y) < 1));
    compass.classList.toggle('in', p > .005 && p < .999);
    tlBtns.forEach((b, i) => { b.classList.toggle('on', i === active); b.classList.toggle('done', ph.pos >= i - .08 && ph.k > .5); });
    const yt = active >= 0 ? `${STOPS[active].when} · ${STOPS[active].place}` : ph.out > .5 ? '♥ Full heart · 2023 → now' : '2023 → now';
    if (yt !== frameJourney.yt) { frameJourney.yt = yt; jtlYr.textContent = yt; }
    showCard(active);
    if (jCar) { const f = ph.pos < 0 ? 0 : ph.pos - Math.round(ph.pos), dx = (-f * 150).toFixed(1), da = Math.max(0, 1 - Math.abs(f) * 2.1).toFixed(3);
      if (dx !== frameJourney.dx || da !== frameJourney.da) { frameJourney.dx = dx; frameJourney.da = da; jcIn.style.transform = `translate3d(${dx}px, 0, 0)`; jcIn.style.opacity = da; } }
    journey.classList.toggle('over', !jCar && ph.out > .6);
  }
  const stopP = i => i < 0 ? 0 : PH.zoom + Math.min(N - 1.001, i + .1) / (N - 1) * (PH.walk - PH.zoom);
  function carTo(i) {
    if (jIdx < 0 && i >= 0 && Math.abs(Y() - jTop) > vh * .35) goTo(jTop, 1);
    jIdx = clamp(i, -1, N); jposT = jIdx; frameJourney.settled = false;
    $('#jcPrev').disabled = jIdx < 0;
    $('#jcCount').textContent = jIdx < 0 ? '' : jIdx === N ? '♥ Full heart' : `${jIdx + 1} / ${N}`;
    $('#jcNext').innerHTML = jIdx < 0 ? 'Start the journey <span aria-hidden="true">→</span>' : jIdx === N - 1 ? 'Complete the heart <span aria-hidden="true">♥</span>' : jIdx === N ? 'See my work <span aria-hidden="true">↓</span>' : 'Next stop <span aria-hidden="true">→</span>';
    journey.classList.toggle('started', jIdx >= 0);
  }
  const jcarEl = $('.jcar');
  if (jcarEl) jcarEl.addEventListener('pointerdown', e => e.stopPropagation());
  $('#jtlView').addEventListener('click', () => { if (jCar) { carTo(0); goTo(jTop); } else walkTo(0); });
  $('#jcPrev').addEventListener('click', e => { e.stopPropagation(); carTo(jIdx - 1); });
  $('#jcNext').addEventListener('click', e => { e.stopPropagation(); if (jIdx === N) goTo(top($('#work'))); else carTo(jIdx + 1); });
  // swipe between stops: the map and card follow the finger, then glide to the next stop or spring back
  let sw = null, swEat = false;
  const jPinEl = $('#jPin');
  jPinEl.addEventListener('pointerdown', e => { if (!jCar || e.pointerType === 'mouse' || e.target.closest('.jcar, .mapctl, a, .jtl')) return; sw = { x: e.clientX, y: e.clientY, t: performance.now(), ax: null, base: jIdx, vx: 0, lx: e.clientX, lt: performance.now() }; });
  jPinEl.addEventListener('pointermove', e => { if (!sw) return; const dx = e.clientX - sw.x, dy = e.clientY - sw.y;
    if (!sw.ax) { if (Math.hypot(dx, dy) < 8) return; sw.ax = Math.abs(dx) > Math.abs(dy) * 1.15 ? 'x' : 'y'; if (sw.ax === 'x') { jdrag = true; try { jPinEl.setPointerCapture(e.pointerId); } catch (_) {} } }
    if (sw.ax !== 'x') return;
    const now = performance.now(); sw.vx = sw.vx * .6 + ((e.clientX - sw.lx) / Math.max(1, now - sw.lt)) * .4; sw.lx = e.clientX; sw.lt = now;
    let t = sw.base - dx / Math.min(vw * .75, 520); const lo = Math.max(-1, sw.base - 1), hi = Math.min(N - 1, sw.base + 1);
    if (t < lo) t = lo - (lo - t) * .25; if (t > hi) t = hi + (t - hi) * .25; jposT = t; });
  const swEnd = e => { if (!sw) return; const s0 = sw; sw = null; if (s0.ax !== 'x') return; jdrag = false; swEat = true; setTimeout(() => swEat = false, 50);
    const dx = e.clientX - s0.x, far = Math.abs(dx) > Math.min(vw * .16, 90), fast = Math.abs(s0.vx) > .35;
    const go = (far || fast) ? (dx < 0 ? 1 : -1) : 0, to = clamp(s0.base + go, -1, N - 1);
    if (to === -1 && s0.base === 0) carTo(0); else carTo(to); };
  jPinEl.addEventListener('pointerup', swEnd); jPinEl.addEventListener('pointercancel', swEnd);
  jPinEl.addEventListener('click', e => { if (swEat) { e.stopPropagation(); e.preventDefault(); } }, true);
  function reopenJourney() {
    if (!DONE.j) return; DONE.j = 0; delete HW.j;
    const y = Y(); layout(); if (Y() !== y) { lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y); }
  }
  function walkTo(i) {
    reopenJourney();
    if (jCar) { carTo(i); if (Math.abs(Y() - jTop) > vh * .5) goTo(jTop); return; }
    i = clamp(i, 0, N - 1);
    const t = Math.min(N - 1.001, i + .1), p = PH.zoom + t / (N - 1) * (PH.walk - PH.zoom);
    goTo(jTop + (i === 0 ? PH.zoom + .01 : p) * jRange, 2.2);
  }

  /* =========================================================
     4 · WORK (the box)
     ========================================================= */
  const box3 = $('#box3'), boxFit = $('#boxFit'), boxStage = $('#boxStage'), boxTrack = $('#boxTrack'), boxCap = $('#boxCap'), csEl = $('#cs');
  const BW = 660, BD = 260, BH = 96, CW = 224, CH = 304, VIEW_Z = 30, VIEW_X = 57;
  const face = (cls, w, h, x, y, z, rot, html = '') => { const el = document.createElement('div'); el.className = 'f ' + cls; el.style.width = w + 'px'; el.style.height = h + 'px';
    el.style.left = (x - w / 2) + 'px'; el.style.top = (y - h) + 'px'; el.style.transform = `translate3d(0,0,${z}px) ${rot}`; el.innerHTML = html; box3.appendChild(el); return el; };
  face('wall-i', BW, BH, BW / 2, 0, 0, 'rotateX(-90deg)');
  face('wall-i', BD, BH, 0, BD / 2, 0, 'rotateZ(90deg) rotateX(-90deg)');
  const lid = face('box-lid', BW, BD, BW / 2, 0, BH, 'rotateX(-180deg)');
  const SUNK = -(CH - BH + 40);
  // the back of a card, shown on hover: the numbers it moved, or for unshipped work what changed and the targets
  const wkBack = w => { const res = (w.res || []).slice(0, 2);
    if (!res.length && !w.wins) return '';
    const body = res.length ? `<ul class="wb-n">${res.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul>`
      : `<ul class="wb-l">${w.wins.map(t => `<li><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${t}</li>`).join('')}</ul><div class="wb-g">${w.goals.map(([b, t]) => `<span><b>${b}</b>${t}</span>`).join('')}</div><small class="wb-t">Targets, launching soon</small>`;
    return `<div class="wk-bk" aria-hidden="true"><p class="wb-k">${res.length ? 'The numbers' : 'What changed'}</p>${body}<span class="wb-go">Open case study →</span></div>`; };
  const wks = WORK.map((w, i) => {
    const x = 108 + i * ((BW - 216) / (WORK.length - 1));
    const el = document.createElement('button'); el.className = 'wk' + (w.cls ? ' ' + w.cls : ''); el.type = 'button';
    el.style.setProperty('--bg', w.bg); el.style.setProperty('--glow', w.glow); el.style.setProperty('--c', w.c);
    el.style.left = (x - CW / 2) + 'px'; el.style.top = (BD / 2 - CH) + 'px';
    el.setAttribute('aria-label', `${w.name}, open case study`);
    const [kind, main, sub] = w.face;
    el.innerHTML = `<div class="wk-top">${w.logo ? `<img class="wk-logo" src="${img(w.logo)}" alt="">` : `<span class="wk-ic"><svg viewBox="0 0 24 24">${ICONS[w.icon]}</svg></span>`}<span class="wk-tag">${String(i + 1).padStart(2, '0')}</span></div>
      <div><p class="wk-hand" style="margin:0 0 8px">${w.name}</p><div class="wk-${kind}">${main}</div><p class="wk-sub" style="margin-bottom:0">${sub}</p></div>${wkBack(w)}`;
    box3.appendChild(el);
    return { el, w, i, x, z: SUNK };
  });
  face('wall-o', BD, BH, BW, BD / 2, 0, 'rotateZ(-90deg) rotateX(-90deg)');
  face('wall-o', BW, BH, BW / 2, BD, 0, 'rotateX(-90deg)', '<span class="brand">Systems I built</span>');
  const stand = z => `translate3d(0px, 0px, ${z}px) rotateZ(-90deg) rotateX(-90deg) rotateY(0deg)`;
  const faced = k => `translate3d(${(BW / 2 - k.x).toFixed(1)}px, ${BD * .95}px, 210px) rotateZ(${-VIEW_Z}deg) rotateX(${-VIEW_X}deg) rotateY(0deg)`;
  // a card sunk into the box is clipped at the box floor, so nothing ever pokes out underneath
  const rim = (k, z) => { k.el.style.clipPath = z < 0 ? `inset(${z <= SUNK ? 0 : -90}px -90px ${-z}px -90px)` : (k.el.style.clipPath ? 'inset(-90px -90px 0px -90px)' : ''); };
  wks.forEach(k => { k.el.style.transform = stand(k.z); rim(k, k.z); });
  let boxOpen = false, picked = null, hoverK = null, boxS = 1;
  const BOX_TOP = [['O(1)', 'cursor pagination, DevConnect'], ['3 RBAC', 'role dashboards, SkillFirst'], ['6×', 'Microsoft Azure Certified']];
  const boxInfo = document.createElement('div'); boxInfo.className = 'box-info'; boxStage.appendChild(boxInfo);
  boxInfo.innerHTML = `<ol class="bi-list">${WORK.map((w, i) => `<li><button type="button" data-k="${i}" style="--c:${w.c}"><b>${String(i + 1).padStart(2, '0')}</b><em>${w.name}</em><span>${w.co}</span></button></li>`).join('')}</ol>`;
  { const sh = $('#work .sec-head'); sh.classList.add('bi-head'); boxInfo.prepend(sh); }
  boxInfo.addEventListener('pointerover', e => { const b = e.target.closest('[data-k]'); if (!b || picked || !boxOpen) return; const k = wks[+b.dataset.k]; if (hoverK !== k) { hoverK && hoverK.leave(); k.enter(); } });
  boxInfo.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) pick(wks[+b.dataset.k]); });
  function setCap(k) {
    boxInfo.style.setProperty('--c', k ? k.w.c : 'var(--coral)');
    $$('[data-k]', boxInfo).forEach(b => b.classList.toggle('on', k && +b.dataset.k === k.i));
  }

  function openBox() {
    if (boxOpen) return; boxOpen = true; boxStage.classList.add('opened');
    lid.style.transform = `translate3d(0,0,${BH}px) rotateX(-72deg)`;
    wks.forEach((k, i) => setTimeout(() => { if (picked !== k) { k.z = 0; k.el.style.transition = 'transform 1.2s cubic-bezier(.2, .9, .25, 1), clip-path 1.2s cubic-bezier(.2, .9, .25, 1), box-shadow .5s, filter .5s'; k.el.style.transform = stand(0); rim(k, 0); setTimeout(() => { if (k.z === 0) k.el.style.clipPath = ''; }, 1300); } }, 800 + i * 130));
  }
  wks.forEach(k => {
    const enter = () => { if (picked || !boxOpen) return; hoverK = k; k.el.classList.add('hover'); k.el.style.transform = stand(70); rim(k, 70); setCap(k); };
    const leave = () => { if (picked) return; k.el.classList.remove('hover'); k.el.style.transform = stand(k.z); rim(k, k.z); if (hoverK === k) { hoverK = null; setCap(null); } };
    k.enter = enter; k.leave = leave;
    k.el.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse' && hoverK !== k) { hoverK && hoverK.leave(); enter(); } });
    k.el.addEventListener('focus', enter); k.el.addEventListener('blur', leave);
    k.el.addEventListener('click', () => pick(k));
  });
  // hover stays on a card until the pointer reaches another card or leaves the box, so a lifted card never flickers
  boxStage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || !hoverK || picked) return; if (!e.target.closest('#box3, .box-info')) hoverK.leave(); });
  boxStage.addEventListener('pointerleave', () => { if (hoverK && !picked) hoverK.leave(); });
  // the box is measured once (lid open, cards lifted), then centred and scaled into the gap between the heading and the project list
  let boxExt = null, boxSW = 0, boxCur = 0, boxPos = '';
  function boxMeasure() {
    const parts = [...box3.children].filter(e => !e.classList.contains('box-shadow')), saved = parts.map(e => [e.style.transition, e.style.transform]);
    const fitT = boxFit.style.transform, b3T = box3.style.transform; boxFit.style.transform = 'none'; box3.style.transform = '';
    parts.forEach(e => { e.style.transition = 'none'; if (e === lid) e.style.transform = `translate3d(0,0,${BH}px) rotateX(-72deg)`; else if (e.classList.contains('wk')) e.style.transform = stand(70); });
    const o = boxFit.getBoundingClientRect(); let l = 1e9, t = 1e9, r = -1e9, b = -1e9;
    parts.forEach(e => { const q = e.getBoundingClientRect(); l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); });
    parts.forEach((e, i) => { e.style.transform = saved[i][1]; });
    void box3.offsetWidth; parts.forEach((e, i) => { e.style.transition = saved[i][0]; });
    boxFit.style.transform = fitT; box3.style.transform = b3T;
    boxExt = { l: l - o.left, t: t - o.top, w: r - l, h: b - t };
  }
  function boxZone() {
    const st = boxStage.getBoundingClientRect(), vis = el => el && el.offsetParent !== null && getComputedStyle(el).display !== 'none';
    const hd = $('.bi-head', boxInfo); let top = (hd ? hd.getBoundingClientRect().bottom - st.top : 0) + (mobile ? 18 : 28);
    const list = $('.bi-list', boxInfo), bot = (vis(list) ? list.getBoundingClientRect().top : st.bottom) - st.top - (mobile ? 10 : 18);
    return { x: 16, y: top, w: st.width - 32, h: Math.max(120, bot - top) };
  }
  // the box spins into view with the scroll, then follows the pointer a little; it settles square whenever a card is picked
  const bRot = { x: VIEW_X, z: VIEW_Z, ok: false }, bPtr = { x: 0, y: 0, tx: 0, ty: 0 };
  boxStage.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; bPtr.tx = e.clientX / vw * 2 - 1; bPtr.ty = e.clientY / vh * 2 - 1; }, { passive: true });
  boxStage.addEventListener('pointerleave', () => { bPtr.tx = 0; bPtr.ty = 0; });
  function boxSpin(dt, q) {
    const settle = picked || reduce, e = 1;
    const pe = 1 - Math.exp(-dt * 3); bPtr.x += (bPtr.tx - bPtr.x) * pe; bPtr.y += (bPtr.ty - bPtr.y) * pe;
    const tilt = settle || !boxOpen ? 0 : 1;
    const tx = VIEW_X - bPtr.y * 2.5 * tilt, tz = VIEW_Z + bPtr.x * 4.5 * tilt;
    const k = !bRot.ok || !dt || reduce ? 1 : 1 - Math.exp(-dt * (picked ? 12 : 6)); bRot.ok = true;
    bRot.x += (tx - bRot.x) * k; bRot.z += (tz - bRot.z) * k;
    const t = `rotateX(${bRot.x.toFixed(2)}deg) rotateZ(${bRot.z.toFixed(2)}deg)`; if (t !== boxSpin.t) { boxSpin.t = t; box3.style.transform = t; }
  }
  let boxTrackTop = 0, boxTrackH = 1, boxZoneCache = null;
  function layoutWork() {
    boxTrackTop = top(boxTrack); boxTrackH = Math.max(1, boxTrack.offsetHeight);
    boxZoneCache = boxZone();
    if (!boxExt) boxMeasure();
  }
  function boxScale(dt, y) {
    const sy = y === undefined ? Y() : y, q = clamp((vh - (boxTrackTop - sy)) / boxTrackH);
    boxSpin(dt || 0, q);
    if (picked) return boxS;
    if (!boxExt) boxMeasure();
    const z = boxZoneCache || (boxZoneCache = boxZone()), fit = Math.min(z.w / boxExt.w, z.h / boxExt.h, mobile ? 1.1 : 1.15);
    const want = mobile ? fit : fit * (.5 + .5 * ss(clamp(q / .42)));
    if (Math.abs(want - boxCur) < .0004 && boxPos) return boxS;
    boxCur = !boxCur || !dt || reduce ? want : boxCur + (want - boxCur) * (1 - Math.exp(-dt * 7));
    const x = z.x + z.w / 2 - boxCur * (boxExt.l + boxExt.w / 2), y0 = z.y + z.h / 2 - boxCur * (boxExt.t + boxExt.h / 2), pos = x.toFixed(1) + ',' + y0.toFixed(1);
    if (pos !== boxPos) { boxPos = pos; boxFit.style.left = x.toFixed(1) + 'px'; boxFit.style.top = y0.toFixed(1) + 'px'; }
    if (Math.abs(boxCur - boxSW) > .0004) { boxSW = boxCur; boxS = boxCur; boxFit.style.transform = `scale(${boxCur.toFixed(4)})`; } return boxS; }
  const pickEase = 'cubic-bezier(.55, 0, .15, 1)';

  /* ---------- Vivek Vyas · Interactive Engineering Case Studies ---------- */
  const fbHTML = (id, secs) => `<section class="fb" data-fb="${id}" data-rv><div class="fb-in">
    <div class="fb-intro"><p class="fb-k">Engineering feedback</p><h3>How would you architect it?</h3><p class="fb-s">Spotted an edge case, scaling idea or role you’d like to chat about? Drop a note — it goes straight to my inbox.</p>
      <div class="fb-me"><img src="/v2/vivek/vivek-photo.jpg" alt="Vivek Vyas"><span><b>Vivek Vyas</b><small>I read and reply to every note myself</small></span></div></div>
    <form class="fb-f" novalidate>
      <fieldset><legend class="fb-lg">Which part caught your eye?</legend><div class="fb-chips">${secs.map(t => `<button type="button" class="fb-c" aria-pressed="false">${t}</button>`).join('')}</div></fieldset>
      <label class="fb-fl"><span>Your take</span><textarea name="t" maxlength="800" rows="4" placeholder="What would you optimize or ask about…"></textarea></label>
      <div class="fb-row"><label class="fb-fl"><span>Name <i>*</i></span><input name="n" maxlength="60" placeholder="Your name" autocomplete="name" required></label><label class="fb-fl"><span>Email <i>*</i></span><input name="e" type="email" maxlength="120" placeholder="you@email.com" autocomplete="email" required></label></div>
      <div class="fb-end"><p class="fb-err" role="alert"></p><button type="submit" class="fb-go">Send to Vivek <span aria-hidden="true">→</span></button></div>
    </form>
    <div class="fb-done" hidden><span>✓</span><b>Thanks for reaching out!</b><p>I’ve got your note and will reply soon.</p></div></div></section>`;
  csEl.addEventListener('input', e => { if (e.target.closest('.fb')) e.target.classList.remove('bad'); });
  csEl.addEventListener('click', e => { const c = e.target.closest('.fb-c'); if (c) { const on = c.getAttribute('aria-pressed') !== 'true'; c.setAttribute('aria-pressed', on); c.classList.toggle('on', on); } });
  csEl.addEventListener('submit', async e => {
    const f = e.target.closest('.fb-f'); if (!f) return; e.preventDefault();
    const sec = f.closest('.fb'), err = $('.fb-err', f), go = $('.fb-go', f);
    const text = f.t.value.trim(), parts = $$('.fb-c.on', f).map(b => b.textContent), name = f.n.value.trim(), email = f.e.value.trim();
    $$('.bad', f).forEach(x => x.classList.remove('bad'));
    const miss = [];
    if (!text && !parts.length) miss.push([f.t, 'Pick a topic or write a line first.']);
    if (!name) miss.push([f.n, 'Add your name.']);
    if (!email) miss.push([f.e, 'Add your email so I can reply.']); else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) miss.push([f.e, 'That email doesn’t look right.']);
    if (miss.length) { miss.forEach(([el]) => el.classList.add('bad')); err.textContent = miss[0][1]; miss[0][0].focus(); return; }
    err.textContent = ''; go.disabled = true; go.firstChild.textContent = 'Sending… ';
    const body = { cs: sec.dataset.fb, parts, text: text.slice(0, 800), name: name.slice(0, 60), email: email.slice(0, 120), at: Date.now() };
    let ok = false;
    if (noteDb && noteUid && noteCanWrite) { try { await noteDb.collection('feedback/' + noteUid + '/items').add(body); ok = true; } catch (_) {} }
    if (!ok) { location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Engineering note on ' + sec.dataset.fb)}&body=${encodeURIComponent((parts.length ? 'Topics: ' + parts.join(', ') + '\n\n' : '') + text + (name ? '\n\n— ' + name + ' (' + email + ')' : ''))}`; }
    f.hidden = true; const dn = $('.fb-done', sec); $('b', dn).textContent = `Thanks, ${name.split(' ')[0]}!`; dn.hidden = false;
  });



  function vvCleanup() { (vvCleanup.fns || []).forEach(fn => { try { fn(); } catch (_) {} }); vvCleanup.fns = []; }


  function vvScreensHTML(id) {
    const s = VV_SCREENS[id]; if (!s) return '';
    return `<section class="vv-panel vv-screens">
      <p class="vv-panel-k">${s.kicker}</p>
      <h3>${s.title}</h3>
      <p class="vv-sub">${s.sub}</p>
      <div class="vv-screens-grid${s.items.length % 2 ? ' odd' : ''}">${s.items.map(([src, t, d], idx) => `<button type="button" class="vv-screen-card" data-cs-lb="${id}:${idx}" aria-label="Zoom ${t}"><img src="/v2/vivek/${src}" alt="${t}" loading="lazy"><span class="vv-screen-cap"><span>${t}<small>${d}</small></span><em>Zoom ↗</em></span></button>`).join('')}</div>
    </section>`;
  }

  function vvLabHTML(w) {
    const lab = VV_LABS[w.id];
    if (!lab) return '';
    if (w.id === 'devconnect') {
      return `<div class="vv-cs cs-in">
        ${vvScreensHTML('devconnect')}
        <section class="vv-panel" id="vvLab">
          <p class="vv-panel-k">${lab.kicker}</p>
          <h3>${lab.title}</h3>
          <p class="vv-sub">${lab.sub}</p>
          <div class="vv-tabs" role="tablist">${lab.tabs.map((t, i) => `<button type="button" role="tab" data-tab="${t.id}" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}">${t.label}</button>`).join('')}</div>
          <div class="vv-sim" id="vvDcSim"></div>
        </section>
        <section class="vv-panel">
          <p class="vv-panel-k">Production API &amp; QA Hardening</p>
          <h3>100% Zod validated, covered by 26 integration tests.</h3>
          <p class="vv-sub">Every endpoint below is verified against an isolated mongodb-memory-server using Vitest + Supertest, behind Helmet headers, SameSite cookies and reverse-proxy rate-limiting.</p>
          <div class="vv-routes">${lab.routes.map(([m, u, d]) => `<div class="vv-route"><b>${m}</b>${u}<small>${d}</small></div>`).join('')}</div>
        </section>
      </div>`;
    }
    if (w.id === 'skillfirst') {
      return `<div class="vv-cs cs-in">
        ${vvScreensHTML('skillfirst')}
        <section class="vv-panel" id="vvLab">
          <p class="vv-panel-k">${lab.kicker}</p>
          <h3>${lab.title}</h3>
          <p class="vv-sub">${lab.sub}</p>
          <div class="vv-tabs" role="tablist">${lab.roles.map((r, i) => `<button type="button" role="tab" data-role="${r.id}" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}">${r.label}</button>`).join('')}</div>
          <div class="vv-sim" id="vvSfSim"></div>
        </section>
      </div>`;
    }
    if (w.id === 'jarvis') {
      return `<div class="vv-cs cs-in">
        <section class="vv-panel" id="vvLab">
          <p class="vv-panel-k">${lab.kicker}</p>
          <h3>${lab.title}</h3>
          <p class="vv-sub">${lab.sub}</p>
          <div class="vv-tabs" role="tablist">${lab.flows.map((f, i) => `<button type="button" role="tab" data-flow="${f.id}" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}">${f.label}</button>`).join('')}</div>
          <div class="vv-sim" id="vvJvSim"></div>
        </section>
      </div>`;
    }
    if (w.id === 'gridlock') {
      return `<div class="vv-cs cs-in">
        <section class="vv-panel" id="vvLab">
          <p class="vv-panel-k">${lab.kicker}</p>
          <h3>${lab.title}</h3>
          <p class="vv-sub">${lab.sub}</p>
          <div class="vv-tabs" role="tablist">${lab.stages.map((s, i) => `<button type="button" role="tab" data-stage="${s.id}" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}">${s.label}</button>`).join('')}</div>
          <div class="vv-sim" id="vvGlSim"></div>
        </section>
      </div>`;
    }
    if (w.id === 'hiver') {
      return `<div class="vv-cs cs-in">
        <section class="vv-panel" id="vvLab">
          <p class="vv-panel-k">${lab.kicker}</p>
          <h3>${lab.title}</h3>
          <p class="vv-sub">${lab.sub}</p>
          <div class="vv-tabs" role="tablist">${lab.tweets.map((t, i) => `<button type="button" role="tab" data-tweet="${t.id}" aria-selected="${i === 0}" class="${i === 0 ? 'on' : ''}">${t.label}</button>`).join('')}</div>
          <div class="vv-sim" id="vvHvSim"></div>
        </section>
      </div>`;
    }
    return '';
  }

  function initVVCase(w) {
    vvCleanup();
    const root = csEl;
    if (w.id === 'devconnect') {
      const sim = $('#vvDcSim', root); if (!sim) return;
      let tab = 'cursor', extraPosts = 0, authVer = 1, authState = 'active', uploadWebp = true, etagStep = 0;
      const render = () => {
        if (tab === 'cursor') {
          const all = [];
          for (let n = 106 + extraPosts; n >= 101; n--) all.push(n);
          const page1 = [106, 105, 104];
          const offsetP2 = all.slice(3, 6);
          const cursorP2 = all.filter(n => n < 104).slice(0, 3);
          sim.innerHTML = `<div class="vv-sim-box">
            <h4>Live Feed Drift Simulator</h4>
            <p>User already loaded <b>Page 1</b> (#106, #105, #104). Click below to insert live posts before they scroll to <b>Page 2</b>:</p>
            <div class="vv-sim-ctrl">
              <button type="button" class="vv-sim-btn" data-dc="insert">+ Insert Live Post (#${107 + extraPosts})</button>
              <button type="button" class="vv-sim-btn alt" data-dc="reset">Reset Feed</button>
            </div>
            <div class="vv-feed-grid">
              <div class="vv-feed-col"><h5>Offset SKIP(3) ${extraPosts > 0 ? '<span class="vv-badge-err">DRIFT!</span>' : '<span class="vv-badge-ok">O(n) scan</span>'}</h5><ul>${offsetP2.map(id => `<li class="${page1.includes(id) ? 'dup' : ''}">Post #${id}${page1.includes(id) ? ' (duplicate!)' : ''}</li>`).join('')}</ul></div>
              <div class="vv-feed-col"><h5>DevConnect Cursor <span class="vv-badge-ok">O(1) · 0 drift</span></h5><ul>${cursorP2.map(id => `<li class="ok">Post #${id} ✓</li>`).join('')}</ul></div>
            </div>
          </div>
          <pre class="vv-sim-code"><span class="vv-">// Compound index on MongoDB</span>
PostSchema.index({ <span class="vv-">createdAt</span>: -1, <span class="vv-">_id</span>: -1 });

<span class="vv-">// O(1) cursor query (after Post #104)</span>
Post.find({
  $or: [
    { createdAt: { $lt: cursor.createdAt } },
    { createdAt: cursor.createdAt, _id: { $lt: cursor._id } }
  ]
}).sort({ createdAt: -1, _id: -1 }).limit(<span class="vv-">10</span>);

<span class="vv-">// Inserted since Page 1: ${extraPosts} · Duplicate items: 0</span></pre>`;
        } else if (tab === 'auth') {
          const msg = authState === 'reused'
            ? '<span class="vv-badge-err">REUSE DETECTED · FAMILY REVOKED</span>'
            : authState === 'logout'
              ? '<span class="vv-badge-ok">BROADCASTCHANNEL · ALL TABS LOGGED OUT</span>'
              : `<span class="vv-badge-ok">ACTIVE · ROTATION v${authVer}</span>`;
          sim.innerHTML = `<div class="vv-sim-box">
            <h4>Dual-Token Rotation &amp; Multi-Tab Sync</h4>
            <p>Access JWT lives strictly in JS memory (15m, immune to localStorage XSS). The 7-day refresh token is SHA-256 hashed in MongoDB and rotated in an HttpOnly SameSite cookie.</p>
            <div>${msg}</div>
            <div class="vv-sim-ctrl">
              <button type="button" class="vv-sim-btn" data-dc="rotate">Rotate Refresh Token</button>
              <button type="button" class="vv-sim-btn" data-dc="reuse">Simulate Reuse Attack</button>
              <button type="button" class="vv-sim-btn alt" data-dc="logout">BroadcastChannel Logout</button>
            </div>
          </div>
          <pre class="vv-sim-code"><span class="vv-">// Live Session Telemetry</span>
accessToken:    <span class="vv-">${authState === 'active' ? '"eyJhbG... (in-memory · 15m TTL)"' : 'null (purged)'}</span>
refreshCookie:  <span class="vv-">${authState === 'active' ? `HttpOnly; SameSite=Lax; v${authVer}` : 'cleared (Max-Age=0)'}</span>
mongoHash:      <span class="vv-">${authState === 'active' ? `sha256(rt_v${authVer}) [family: fam_7a9c]` : authState === 'reused' ? 'REVOKED — old rt_v1 replayed!' : 'revoked by user'}</span>
broadcastSync:  <span class="vv-">${authState === 'logout' ? "channel.postMessage({ type: 'LOGOUT' }) -> 3 tabs synced" : 'listening on BroadcastChannel("devconnect-auth")'}</span></pre>`;
        } else if (tab === 'upload') {
          sim.innerHTML = `<div class="vv-sim-box">
            <h4>Zero-Buffer Direct Signed Cloudinary Uploads</h4>
            <p>Instead of piping megabytes through Express RAM, the browser compresses images to WebP (&lt;1MB), requests a short-lived HMAC-SHA1 signature, and uploads straight to Cloudinary.</p>
            <div class="vv-sim-ctrl">
              <button type="button" class="vv-sim-btn" data-dc="upToggle">${uploadWebp ? 'Compare vs Uncompressed Server Upload' : 'Switch Back to DevConnect WebP Pipeline'}</button>
            </div>
            <div class="vv-flow">
              <span class="vv-node">${uploadWebp ? 'Canvas WebP (0.42 MB)' : 'Raw PNG (4.80 MB)'}</span><span class="vv-arw">→</span>
              <span class="vv-node">${uploadWebp ? 'HMAC-SHA1 Sign (2 KB)' : 'Multer RAM Buffer'}</span><span class="vv-arw">→</span>
              <span class="vv-node">${uploadWebp ? 'Direct Cloudinary PUT' : 'Node Event Loop Spike'}</span>
            </div>
          </div>
          <pre class="vv-sim-code"><span class="vv-">// Backend cryptographic upload signature</span>
<span class="vv-">const</span> payload = <span class="vv-">'folder=devconnect&amp;timestamp='</span> + ts + apiSecret;
<span class="vv-">const</span> signature = crypto
  .createHash(<span class="vv-">'sha1'</span>).update(payload).digest(<span class="vv-">'hex'</span>);

<span class="vv-">// Measured telemetry</span>
Client Payload:  <span class="vv-">${uploadWebp ? '0.42 MB WebP (-91% bandwidth)' : '4.80 MB PNG (heavy)'}</span>
Node.js RAM:     <span class="${uploadWebp ? 'vv-ok' : 'vv-hlc'}">${uploadWebp ? '0 MB image bytes buffered' : '4.80 MB/req memory pressure'}</span></pre>`;
        } else {
          const states = [
            { status: '200 OK', badge: 'Initial Fetch', quota: '59 / 60 remaining', note: 'Stores ETag W/"a94f2c" + JSON payload in cache.' },
            { status: '304 Not Modified', badge: 'Cache Hit · 0 Quota Used', quota: '59 / 60 remaining (-95% API usage)', note: 'Sends If-None-Match header; GitHub confirms unchanged for free.' },
            { status: '200 OK (Stale Fallback)', badge: 'Graceful Degradation', quota: 'Upstream rate-limited -> served cached profile', note: 'User profile stays fast and green even during GitHub API outages.' }
          ];
          const cur = states[etagStep % states.length];
          sim.innerHTML = `<div class="vv-sim-box">
            <h4>GitHub REST API Conditional ETag Caching</h4>
            <p>GitHub caps unauthenticated API calls tightly. DevConnect stores response ETags and sends <code>If-None-Match</code> headers, slashing upstream quota burn by up to 95%.</p>
            <div><span class="vv-badge-ok">${cur.status} · ${cur.badge}</span></div>
            <div class="vv-sim-ctrl">
              <button type="button" class="vv-sim-btn" data-dc="etagNext">Simulate Next Request (${(etagStep % 3) + 1}/3) →</button>
            </div>
          </div>
          <pre class="vv-sim-code"><span class="vv-">// Conditional upstream fetch</span>
<span class="vv-">const</span> res = <span class="vv-">await</span> fetch(<span class="vv-">'https://api.github.com/users/vivek1735'</span>, {
  headers: cached?.etag ? { <span class="vv-">'If-None-Match'</span>: cached.etag } : {}
});

<span class="vv-">Response</span>: <span class="vv-">${cur.status}</span>
<span class="vv-">Quota</span>:    <span class="vv-">${cur.quota}</span>
<span class="vv-">// ${cur.note}</span></pre>`;
        }
      };
      $('#vvLab', root).addEventListener('click', e => {
        const t = e.target.closest('[data-tab]');
        if (t) { tab = t.dataset.tab; $$('[data-tab]', root).forEach(b => { const on = b === t; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); }); render(); return; }
        const a = e.target.closest('[data-dc]'); if (!a) return;
        const k = a.dataset.dc;
        if (k === 'insert') extraPosts++;
        else if (k === 'reset') extraPosts = 0;
        else if (k === 'rotate') { authState = 'active'; authVer++; }
        else if (k === 'reuse') authState = 'reused';
        else if (k === 'logout') authState = 'logout';
        else if (k === 'upToggle') uploadWebp = !uploadWebp;
        else if (k === 'etagNext') etagStep++;
        render();
      });
      render();
    } else if (w.id === 'skillfirst') {
      const sim = $('#vvSfSim', root), roles = VV_LABS.skillfirst.roles; if (!sim) return;
      const show = id => {
        const r = roles.find(x => x.id === id) || roles[0];
        sim.innerHTML = `<div class="vv-sim-box">
          <div><span class="vv-badge-ok">${r.badge}</span></div>
          <h4>${r.title}</h4>
          <p>${r.desc}</p>
          <ul class="vv-list">${r.caps.map(c => `<li><i></i><span>${c}</span></li>`).join('')}</ul>
          <div class="vv-feed-col" style="margin-top:6px"><h5>Middleware Route Access</h5><ul>${r.routes.map(([rt, ok]) => `<li class="${ok ? 'ok' : 'dup'}">${ok ? '200 ALLOW' : '403 DENY '} · ${rt}</li>`).join('')}</ul></div>
        </div>
        <pre class="vv-sim-code">${r.code}</pre>`;
      };
      $('#vvLab', root).addEventListener('click', e => {
        const b = e.target.closest('[data-role]'); if (!b) return;
        $$('[data-role]', root).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        show(b.dataset.role);
      });
      show(roles[0].id);
    } else if (w.id === 'jarvis') {
      const sim = $('#vvJvSim', root), flows = VV_LABS.jarvis.flows; if (!sim) return;
      const show = id => {
        const f = flows.find(x => x.id === id) || flows[0];
        sim.innerHTML = `<div class="vv-sim-box">
          <h4>${f.title}</h4>
          <p>${f.desc}</p>
          <div class="vv-flow">${f.nodes.map((n, i) => `<span class="vv-node">${n}</span>${i < f.nodes.length - 1 ? '<span class="vv-arw">→</span>' : ''}`).join('')}</div>
        </div>
        <pre class="vv-sim-code">${f.code}</pre>`;
      };
      $('#vvLab', root).addEventListener('click', e => {
        const b = e.target.closest('[data-flow]'); if (!b) return;
        $$('[data-flow]', root).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        show(b.dataset.flow);
      });
      show(flows[0].id);
    } else if (w.id === 'gridlock') {
      const sim = $('#vvGlSim', root), stages = VV_LABS.gridlock.stages; if (!sim) return;
      const show = id => {
        const s = stages.find(x => x.id === id) || stages[0];
        sim.innerHTML = `<div class="vv-sim-box">
          <h4>${s.title}</h4>
          <p>${s.desc}</p>
          <div class="vv-flow">${s.nodes.map((n, i) => `<span class="vv-node">${n}</span>${i < s.nodes.length - 1 ? '<span class="vv-arw">→</span>' : ''}`).join('')}</div>
        </div>
        <pre class="vv-sim-code">${s.code}</pre>`;
      };
      $('#vvLab', root).addEventListener('click', e => {
        const b = e.target.closest('[data-stage]'); if (!b) return;
        $$('[data-stage]', root).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        show(b.dataset.stage);
      });
      show(stages[0].id);
    } else if (w.id === 'hiver') {
      const sim = $('#vvHvSim', root), tweets = VV_LABS.hiver.tweets; if (!sim) return;
      const show = id => {
        const t = tweets.find(x => x.id === id) || tweets[0];
        sim.innerHTML = `<div class="vv-sim-box">
          <div><span class="${t.escalate ? 'vv-badge-err' : 'vv-badge-ok'}">${t.escalate ? 'ESCALATE TO HUMAN' : 'GROUNDED AUTO-DRAFT'} · ${t.intent}</span></div>
          <h4>${t.title}</h4>
          <p><b>Inbound Tweet:</b> ${t.tweet}</p>
          <p>${t.desc}</p>
          <div class="vv-flow">${t.nodes.map((n, i) => `<span class="vv-node">${n}</span>${i < t.nodes.length - 1 ? '<span class="vv-arw">→</span>' : ''}`).join('')}</div>
        </div>
        <pre class="vv-sim-code">${t.code}</pre>`;
      };
      $('#vvLab', root).addEventListener('click', e => {
        const b = e.target.closest('[data-tweet]'); if (!b) return;
        $$('[data-tweet]', root).forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
        show(b.dataset.tweet);
      });
      show(tweets[0].id);
    }
  }

  // the case-study top bar: a round back button on the left; the project's name and the Day/Night switch on the right
  const CS_NAME = { devconnect: 'DevConnect', skillfirst: 'SkillFirst', jarvis: 'J.A.R.V.I.S', gridlock: 'GridLock AI', hiver: 'Twitter Support AI' };
  function csBar(w) {
    const bar = $('.cs-bar', csEl); if (!bar) return;
    const close = $('#csClose', bar); if (close) { close.setAttribute('aria-label', 'Back'); close.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>'; }
    [...bar.children].forEach(c => { if (c !== close && !c.classList.contains('c3-prog')) c.classList.add('cs-old'); });
    const r = document.createElement('div'); r.className = 'cs-right';
    r.innerHTML = `<span class="cs-ttl">${CS_NAME[w.id] || w.name}</span><button type="button" class="cs-theme" aria-label="Switch theme"><span class="ct-i"><svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg><svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg></span><span class="ct-l"><span class="ct-n">Night</span><span class="ct-d">Day</span></span></button>`;
    bar.appendChild(r);
    if (!$('.cs-prog', csEl)) { const pg = document.createElement('div'); pg.className = 'cs-prog'; pg.innerHTML = '<i></i>'; csEl.prepend(pg); }
    $('.cs-prog', csEl).style.setProperty('--pc', w.c || 'var(--coral)'); csBar.p = 0; csBar.y = 0;
    if (!csBar.sc) csEl.addEventListener('scroll', csBar.sc = () => { const pg = $('.cs-prog i', csEl); if (!pg) return;
      const y = csEl.scrollTop, max = Math.max(1, csEl.scrollHeight - csEl.clientHeight), raw = y >= max - 2 ? 1 : y / max;
      csBar.p = y < csBar.y - 1 || y < 2 ? raw : Math.max(csBar.p, raw); csBar.y = y;
      pg.style.transform = `scaleX(${csBar.p.toFixed(4)})`; }, { passive: true });
    $('.cs-theme', r).addEventListener('click', () => { const t = $('#themeBtn'); if (t) t.click(); });
  }

  function csHTML(w) {
    const i = WORK.indexOf(w);
    const more = WORK.filter(x => x.id !== w.id).slice(0, 4);
    const acts = [
      w.live ? `<a class="pri" href="${w.live}" target="_blank" rel="noopener">Open live app ↗</a>` : '',
      w.repo ? `<a class="${w.live ? 'sec' : 'pri'}" href="${w.repo}" target="_blank" rel="noopener">View source on GitHub ↗</a>` : '',
      `<a class="sec" href="/resume.html" target="_blank" rel="noopener">Resume (PDF) ↗</a>`
    ].filter(Boolean).join('');
    return `<div class="cs-bar"><button class="cs-close" id="csClose" type="button"><span class="ar" aria-hidden="true">←</span>Back to the box</button></div>
      <header class="cs-hero cs-in"><span class="k"><i><svg viewBox="0 0 24 24">${ICONS[w.icon]}</svg></i>${String(i + 1).padStart(2, '0')} · ${w.co}</span><h2>${w.name}</h2><p class="pitch">${w.pitch}</p>
        <div class="vv-hero-act">${acts}</div>
        <ul class="cs-meta">${w.meta.map(([b, t]) => `<li><b>${b}</b>${t}</li>`).join('')}</ul></header>
      ${vvLabHTML(w)}
      <div class="cs-body cs-in"><div>
        <section class="cs-sec"><h3>The challenge</h3><p>${w.problem}</p></section>
        <section class="cs-sec"><h3>What I engineered</h3><ol>${w.did.map(t => `<li>${t}</li>`).join('')}</ol></section>
        ${w.res.length ? `<section class="cs-sec"><h3>Key guarantees</h3><ul class="cs-res">${w.res.map(([b, t]) => `<li><b>${b}</b><span>${t}</span></li>`).join('')}</ul></section>` : ''}
        ${w.tech && w.tech.length ? `<section class="cs-sec"><h3>Tech stack</h3><ul class="vv-tags">${w.tech.map(t => `<li>${t}</li>`).join('')}</ul></section>` : ''}
        <section class="cs-sec"><h3>Links</h3><div class="cs-end">${w.live ? `<a href="${w.live}" target="_blank" rel="noopener">Open live app ↗</a>` : ''}${w.repo ? `<a href="${w.repo}" target="_blank" rel="noopener">View on GitHub ↗</a>` : ''}<button type="button" data-close>Back to the box</button></div></section>
        <div class="vv-more-wrap">
          <p class="c3-morek">Inspect another build</p>
          <div class="c3-more">${more.map(x => `<button type="button" class="c3-wc" data-switch="${x.id}" style="--bg:${x.bg};--g:${x.glow}"><span class="wc-top">${x.logo ? `<img src="${img(x.logo)}" alt="">` : `<i class="wc-ic"><svg viewBox="0 0 24 24">${ICONS[x.icon]}</svg></i>`}<em>${x.status}</em></span><span class="wc-face ${x.face[0]}"><b>${x.face[1]}</b><small>${x.face[2]}</small></span><span class="wc-name"><b>${x.name}</b><small>${x.co}</small></span><span class="wc-go">Inspect architecture →</span></button>`).join('')}</div>
        </div>
        ${fbHTML(w.name, ['Architecture', 'Auth & Security', 'Performance', 'Tech Stack', 'Hiring / Role'])}
      </div></div>`;
  }

  const rectClip = r => `inset(${r.top.toFixed(1)}px ${(innerWidth - r.right).toFixed(1)}px ${(innerHeight - r.bottom).toFixed(1)}px ${r.left.toFixed(1)}px round 18px)`;
  function pick(k) {
    if (picked || !boxOpen) return;
    picked = k; k.el.classList.remove('hover'); k.el.classList.add('out');
    boxScale();
    // 1: lift straight out of the box
    k.el.style.transform = stand(CH + 40);
    setTimeout(() => {
      // 2: turn to face you, in front of the box
      const lift = 190;
      k.el.style.transform = `translate3d(${(BW / 2 - k.x).toFixed(1)}px, ${BD * .9}px, ${lift}px) rotateZ(${-VIEW_Z}deg) rotateX(${-VIEW_X}deg) rotateY(0deg)`;
      setTimeout(() => expand(k), 1450);
    }, reduce ? 0 : 520);
  }
  function expand(k) {
    const r = k.el.getBoundingClientRect();
    csEl.style.setProperty('--t', k.w.t); csEl.style.setProperty('--c', k.w.c);
    csEl.innerHTML = csHTML(k.w); csEl.scrollTop = 0; initVVCase(k.w); csBar(k.w);
    csEl.style.transition = 'none'; csEl.style.clipPath = rectClip(r); csEl.classList.add('open');
    const g = k.el.cloneNode(true); g.classList.add('wk-ghost'); g.classList.remove('hover'); g.removeAttribute('aria-label');
    Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', opacity: 1 });
    document.body.appendChild(g);
    csEl.offsetWidth;
    k.el.style.opacity = 0;
    csEl.style.transition = 'clip-path .9s cubic-bezier(.7, 0, .2, 1)';
    csEl.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
    const ga = g.animate([{ left: r.left + 'px', top: r.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '24px', opacity: 1 },
      { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', opacity: 1, offset: .6 },
      { left: '0px', top: '0px', width: innerWidth + 'px', height: innerHeight + 'px', borderRadius: '0px', opacity: 0 }], { duration: reduce ? 1 : 1300, easing: 'cubic-bezier(.7, 0, .2, 1)', fill: 'forwards' });
    ga.onfinish = () => g.remove();
    lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; setRoute(k.w);
    setTimeout(() => { csEl.classList.add('ready'); $('#csClose').focus({ preventScroll: true }); }, 520);
  }
  let csFrom = null;
  function openCaseAt(id, from) {
    const k = wks.find(x => x.w.id === id); if (!k || picked) return;
    picked = k; csFrom = from; const r = from.getBoundingClientRect(); setRoute(k.w);
    csEl.style.setProperty('--t', k.w.t); csEl.style.setProperty('--c', k.w.c);
    csEl.innerHTML = csHTML(k.w); csEl.scrollTop = 0; initVVCase(k.w); csBar(k.w);
    csEl.style.transition = 'none'; csEl.style.clipPath = rectClip(r); csEl.classList.add('open'); csEl.offsetWidth;
    csEl.style.transition = 'clip-path .9s cubic-bezier(.7, 0, .2, 1)'; csEl.style.clipPath = 'inset(0px 0px 0px 0px round 0px)';
    lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden';
    setTimeout(() => { csEl.classList.add('ready'); $('#csClose').focus({ preventScroll: true }); }, 520);
  }
  function closeCase() {
    if (!picked) return; const k = picked; setRoute(null, 'replace');
    if (csFrom) { const from = csFrom; csFrom = null; csEl.classList.remove('ready');
      const r = from.getBoundingClientRect(); csEl.style.transition = 'clip-path .7s cubic-bezier(.7, 0, .2, 1)'; csEl.style.clipPath = rectClip(r);
      setTimeout(() => { csEl.classList.remove('open'); csEl.innerHTML = ''; vvCleanup(); document.documentElement.style.overflow = ''; lenis && lenis.start();
        wks.forEach(w => { if (w.el.style.opacity === '0') { w.el.style.opacity = 1; w.el.style.transform = stand(boxOpen ? 0 : w.z); } }); picked = null; setCap(null); from.focus({ preventScroll: true }); }, 720);
      return; }
    csEl.classList.remove('ready');
    const r = k.el.getBoundingClientRect();
    csEl.style.transition = 'clip-path .75s cubic-bezier(.7, 0, .2, 1)'; csEl.style.clipPath = rectClip(r);
    setTimeout(() => {
      k.el.style.opacity = 1; csEl.classList.remove('open'); csEl.innerHTML = ''; vvCleanup();
      document.documentElement.style.overflow = ''; lenis && lenis.start();
      const a = k.el.animate([{ transform: faced(k) }, { transform: stand(CH + 60), offset: .55 }, { transform: stand(0) }], { duration: reduce ? 1 : 1400, easing: pickEase, fill: 'forwards' });
      a.onfinish = () => { k.el.style.transform = stand(0); rim(k, 0); k.z = 0; a.cancel(); k.el.style.transition = ''; picked = null; setCap(null); k.el.focus({ preventScroll: true }); };
    }, 760);
  }
  function switchCase(id) {
    const k = wks.find(x => x.w.id === id); if (!k || !picked || k === picked) return;
    vvCleanup(); picked.el.style.opacity = 1; picked.el.style.transform = stand(0); rim(picked, 0); picked.z = 0;
    picked = k; k.el.style.transform = faced(k); k.el.style.opacity = 0; setRoute(k.w, 'replace');
    csEl.style.setProperty('--t', k.w.t); csEl.style.setProperty('--c', k.w.c);
    csEl.innerHTML = csHTML(k.w); csEl.scrollTop = 0; initVVCase(k.w); csBar(k.w);
    $('#csClose').focus({ preventScroll: true });
  }

  /* ---------- addresses: every case study and section gets its own link and tab title ---------- */

  const CS_SLUG = { devconnect: 'devconnect', skillfirst: 'skillfirst', jarvis: 'jarvis', gridlock: 'gridlock', hiver: 'twitter-support-ai' };
  const SEC_PATH = { journey: ['journey', 'The journey'], work: ['work', 'Projects'], life: ['about', 'About me'], hello: ['contact', 'Say hi'] };
  const ROUTED = location.protocol.startsWith('http');
  const HOME_TITLE = SITE + ' — Full Stack Developer';
  const csTitle = w => `${CS_NAME[w.id] || w.name} · ${w.co.split(' · ')[0]} | ${SITE}`;
  const idFromPath = () => { const m = location.pathname.match(/^\/work\/([a-z0-9-]+)\/?$/); if (!m) return null; return Object.keys(CS_SLUG).find(k => CS_SLUG[k] === m[1]) || null; };
  const setRoute = (w, how = 'push') => {
    document.title = w ? csTitle(w) : HOME_TITLE;
    if (!ROUTED) return;
    const path = w ? `/work/${CS_SLUG[w.id]}` : '/';
    if (location.pathname === path) return;
    try { history[how === 'push' ? 'pushState' : 'replaceState']({ cs: w ? w.id : null }, '', path + (w ? '' : location.search)); } catch (_) {}
  };
  const csAnchor = () => { let a = document.getElementById('csAnchor'); if (!a) { a = document.createElement('i'); a.id = 'csAnchor'; a.setAttribute('aria-hidden', 'true'); Object.assign(a.style, { position: 'fixed', left: '50%', top: '50%', width: '2px', height: '2px', pointerEvents: 'none' }); document.body.appendChild(a); } return a; };
  addEventListener('popstate', () => {
    const id = idFromPath();
    if (id) { if (!picked) openCaseAt(id, csAnchor()); else if (picked.w.id !== id) switchCase(id); document.title = csTitle(wks.find(x => x.w.id === id).w); }
    else { if (picked) closeCase(); document.title = HOME_TITLE; }
  });
  $$('[data-go]').forEach(a => a.addEventListener('click', () => { const sp = SEC_PATH[a.dataset.go]; document.title = sp ? `${sp[1]} | ${SITE}` : HOME_TITLE;
    if (ROUTED) { try { history.replaceState(null, '', sp ? '/' + sp[0] : '/'); } catch (_) {} } }));
  if (ROUTED) addEventListener('load', () => setTimeout(() => {
    const id = idFromPath(); if (id) { openCaseAt(id, csAnchor()); document.title = csTitle(wks.find(x => x.w.id === id).w); return; }
    const sec = Object.keys(SEC_PATH).find(k => location.pathname.replace(/\/$/, '') === '/' + SEC_PATH[k][0]);
    if (sec) { const el = sec === 'work' ? $('#boxTrack') : $('#' + sec); if (el) { goTo(top(el) + (sec === 'journey' ? 4 : 0)); document.title = `${SEC_PATH[sec][1]} | ${SITE}`; } }
  }, 350));
  csEl.addEventListener('click', e => {
    const sc = e.target.closest('[data-cs-lb]');
    if (sc) {
      const [id, idx] = sc.dataset.csLb.split(':'), s = VV_SCREENS[id], w = WORK.find(x => x.id === id);
      if (s && w) openLB(0, +idx, { c: w.c, when: w.co, place: 'Product Showcase', title: w.name, photos: s.items.map(([src, t]) => [src, t]) });
      return;
    }
    if (e.target.closest('#csClose, [data-close]')) closeCase();
    const sw = e.target.closest('[data-switch]'); if (sw) switchCase(sw.dataset.switch);
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && picked && !lb.classList.contains('open')) closeCase(); });
  // Flagship DevConnect showcase screen switcher in #lastlook
  (() => {
    const imgEl = $('#llShotImg'), btnEl = $('#llShotBtn'), sc = VV_SCREENS.devconnect;
    if (!imgEl || !btnEl || !sc) return;
    let cur = 0;
    $$('[data-llshot]').forEach(b => b.addEventListener('click', () => {
      cur = +b.dataset.llshot;
      imgEl.src = '/v2/vivek/' + sc.items[cur][0];
      imgEl.alt = sc.items[cur][1];
      $$('[data-llshot]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-selected', on); });
    }));
    btnEl.addEventListener('click', () => openLB(0, cur, { c: '#EE5A2B', when: 'MERN · Live on Vercel', place: 'Product Showcase', title: 'DevConnect', photos: sc.items.map(([src, t]) => [src, t]) }));
  })();
  function frameWork(dt, y) {
    boxScale(dt, y);
    const stageTop = Math.max(0, boxTrackTop - y);
    boxInfo.classList.toggle('in', stageTop < vh * .2);
    if (!boxOpen && stageTop < vh * (mobile ? .6 : .3)) openBox();
  }

  /* =========================================================
     4b · CERTIFICATIONS & LIVE BUILDS
     ========================================================= */

  const brandSec = $('#brand'), brandRow = $('#brandRow'), brandProg = $('#brandProg');
  brandRow.innerHTML = SITES.map(x => `<a class="site" href="${x.href}" target="_blank" rel="noopener" style="--dy:${x.dy}px;--r:${x.r}deg">${x.st}<div class="win"><div class="chrome"><i></i><i></i><i></i><span>${x.url}</span></div><div class="page">${x.html}</div></div><div class="cap"><b>${x.name}</b><span>${x.kind} · open ↗</span></div></a>`).join('');
  let bTop = 0, bRange = 1, bShift = 0;
  let bManual = false;
  function layoutBrand() {
    bManual = true; brandSec.classList.toggle('manual', bManual);
    if (bManual) { brandSec.style.height = ''; brandRow.style.transform = ''; bTop = top(brandSec); bRange = 1; bShift = 0; return; }
    bShift = Math.max(0, brandRow.scrollWidth - vw);
    brandSec.style.height = (vh + bShift * 1.1) + 'px';
    bTop = top(brandSec); bRange = Math.max(1, brandSec.offsetHeight - vh);
  }
  const bcur = { x: 0 };
  const bStep = d => { const c = brandRow.querySelector('.site'); brandRow.scrollBy({ left: d * (c ? c.offsetWidth + 40 : vw * .6), behavior: reduce ? 'auto' : 'smooth' }); };
  $('#bPrev').addEventListener('click', () => bStep(-1)); $('#bNext').addEventListener('click', () => bStep(1));
  const bEnds = () => { $('#bPrev').disabled = brandRow.scrollLeft < 8; $('#bNext').disabled = brandRow.scrollLeft > brandRow.scrollWidth - brandRow.clientWidth - 8; };
  brandRow.addEventListener('scroll', bEnds, { passive: true }); setTimeout(bEnds, 500);
  let bAuto = 0, bStop = false;
  ['pointerdown', 'wheel', 'touchstart'].forEach(ev => brandRow.addEventListener(ev, () => { bStop = true; clearInterval(bAuto); }, { passive: true }));
  [$('#bPrev'), $('#bNext')].forEach(b => b.addEventListener('click', () => { bStop = true; clearInterval(bAuto); }));
  new IntersectionObserver((es, o) => es.forEach(e => { if (!e.isIntersecting || bStop || reduce) return; o.disconnect();
    setTimeout(() => { if (bStop) return; bAuto = setInterval(() => { if (bStop || brandRow.scrollLeft > brandRow.scrollWidth - brandRow.clientWidth - 8) { clearInterval(bAuto); if (!bStop) setTimeout(() => brandRow.scrollTo({ left: 0, behavior: 'smooth' }), 1400); return; } bStep(1); }, 2200); }, 900); }), { threshold: .45 }).observe(brandRow);
  function frameBrand(dt, y) {
    if (bManual) return;
    const q = clamp((y - bTop) / bRange);
    const k = reduce ? 1 : 1 - Math.exp(-dt * 8);
    bcur.x += (-q * bShift - bcur.x) * k;
    brandRow.style.transform = `translate3d(${bcur.x.toFixed(1)}px, 0, 0)`;
    brandProg.style.setProperty('--p', (q * 100).toFixed(1) + '%');
  }

  /* =========================================================
     5 · HOW I WORK
     ========================================================= */
  /* =========================================================
     5 · MY STACK (a gift that opens on scroll)
     ========================================================= */
  const TOOL_ROLE = { React: 'Frontend', 'Node.js': 'Backend', Express: 'REST APIs', MongoDB: 'Database', Mongoose: 'ODM', MySQL: 'Relational DB', 'Tailwind CSS': 'Styling', 'TanStack Query': 'State & Cache', JavaScript: 'Language', Python: 'AI & APIs', 'C / C++': 'Systems', FastAPI: 'Async API', 'Three.js': '3D WebGL', 'Microsoft Azure': 'Cloud & AI', Vitest: 'Testing', Supertest: 'API Tests', 'Git & GitHub': 'Version Control', 'VS Code': 'Editor' };
  const TOOLS = [
    { n: 'React', bg: '#20232A', how: 'My go-to UI library for DevConnect, SkillFirst dashboards and interactive Three.js interfaces.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#61DAFB" stroke-width="1.5"><circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)"/></svg>' },
    { n: 'Node.js', bg: '#1D3324', how: 'Powering REST backends, HMAC-SHA1 upload signing, JWT rotation and concurrent refresh handling.', icon: '<svg viewBox="0 0 24 24"><path fill="#5FA04E" d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2zm0 2.6L18.2 8.2v7.6L12 19.4l-6.2-3.6V8.2L12 4.6z"/><text x="12" y="14.5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="7.5" fill="#fff">JS</text></svg>' },
    { n: 'Express', bg: '#18181B', how: 'Clean routing, RBAC guards, Helmet headers, IP/user rate-limiting and 100% Zod validation.', icon: '<svg viewBox="0 0 24 24"><text x="12" y="16" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="11.5" fill="#fff">ex</text></svg>' },
    { n: 'MongoDB', bg: '#0A2E1F', how: 'Compound (createdAt, _id) indexes for O(1) cursor pagination, $text search and atomic counters.', icon: '<svg viewBox="0 0 24 24"><path fill="#00ED64" d="M12.3 2.2c-.3-.4-.6 0-.6 0C9 5.5 7.2 8.9 7.2 12.4c0 3.7 2.2 6.5 4.4 7.7v1.7h.8v-1.7c2.2-1.2 4.4-4 4.4-7.7 0-3.5-1.8-6.9-4.5-10.2z"/><path fill="#00684A" d="M12 2.4v17.7c2.2-1.2 4.4-4 4.4-7.7 0-3.5-1.8-6.9-4.4-10z"/></svg>' },
    { n: 'Mongoose', bg: '#7A1616', how: 'Schema modeling, refresh-token family storage, cascade comment cleanup and validation.', icon: '<svg viewBox="0 0 24 24"><text x="12" y="15.5" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="10" fill="#FFE0D6">Mng</text></svg>' },
    { n: 'MySQL', bg: '#0D4A73', how: 'Structured relational schemas, joins, indexing and normalized transactional queries.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.8"><ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8V6M5 12c0 1.55 3.13 2.8 7 2.8s7-1.25 7-2.8"/></svg>' },
    { n: 'Tailwind CSS', bg: '#0E2439', how: 'Rapid responsive layouts, clean component tokens and zero CSS bloat.', icon: '<svg viewBox="0 0 24 24"><path fill="#38BDF8" d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C13.39 10.85 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.61 7.15 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35C8.39 16.85 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.61 13.15 9.47 12 7 12z"/></svg>' },
    { n: 'TanStack Query', bg: '#FF4154', how: 'Infinite cursor feeds, optimistic likes, background cache invalidation and server state sync.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><path d="M12 5v4M12 15v4M5 12h4M15 12h4"/></svg>' },
    { n: 'JavaScript', bg: '#F7DF1E', how: 'Full-stack ES6+ across React clients, BroadcastChannel tab sync and Express APIs.', icon: '<svg viewBox="0 0 24 24"><text x="13" y="18" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="13" fill="#13233A">JS</text></svg>' },
    { n: 'Python', bg: 'linear-gradient(145deg,#3776AB,#FFD43B)', how: 'Powering J.A.R.V.I.S agents, FastAPI backends, OpenCV face auth, GridLock AI & NLP pipelines.', icon: '<svg viewBox="0 0 24 24"><text x="12" y="16" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="11.5" fill="#fff">Py</text></svg>' },
    { n: 'C / C++', bg: '#00599C', how: 'Core computer science fundamentals, algorithms, data structures and systems thinking.', icon: '<svg viewBox="0 0 24 24"><text x="12" y="15.8" text-anchor="middle" font-family="Bricolage Grotesque, sans-serif" font-weight="800" font-size="10.5" fill="#fff">C++</text></svg>' },
    { n: 'FastAPI', bg: '#009688', how: 'High-speed async Python endpoints and WebSocket bridges powering J.A.R.V.I.S.', icon: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#fff" stroke-width="2"/><path fill="#fff" d="M13 6.5L8.5 13h3.2l-.7 4.5L15.5 11h-3.2z"/></svg>' },
    { n: 'Three.js', bg: '#121218', how: 'Interactive 3D visuals inside React — built the 3D J.A.R.V.I.S assistant interface.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#67E8F9" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l8.5 15.5H3.5z"/><path d="M12 10.5l4.2 8H7.8z"/></svg>' },
    { n: 'Microsoft Azure', bg: '#0078D4', how: '6× Certified (AZ-104, AI-200 & 4× Fundamentals) — cloud infra, security & AI deployment.', icon: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="7.2" height="7.2" rx="1" fill="#F25022"/><rect x="12.8" y="4" width="7.2" height="7.2" rx="1" fill="#7FBA00"/><rect x="4" y="12.8" width="7.2" height="7.2" rx="1" fill="#9FD3FF"/><rect x="12.8" y="12.8" width="7.2" height="7.2" rx="1" fill="#FFB900"/></svg>' },
    { n: 'Vitest', bg: '#2B3A14', how: 'Fast automated test runner verifying auth rotation, cursor feeds and Zod validation.', icon: '<svg viewBox="0 0 24 24"><path fill="#FCC72B" d="M4 5l8 15 8-15h-4.2L12 12.6 8.2 5z"/><path fill="#729B1B" d="M9.5 5L12 9.8 14.5 5z"/></svg>' },
    { n: 'Supertest', bg: '#27272A', how: 'End-to-end HTTP assertions across 26 DevConnect integration tests against memory MongoDB.', icon: '<svg viewBox="0 0 24 24" fill="none" stroke="#4ADE80" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>' },
    { n: 'Git & GitHub', bg: '#181C22', how: 'Clean branches, PR workflows, plus server-side GitHub REST ETag caching (-95% quota).', icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>' },
    { n: 'VS Code', bg: '#0065A9', how: 'Daily command center for debugging, terminals, REST testing and shipping code.', icon: '<svg viewBox="0 0 24 24"><path fill="#fff" d="M17.5 3.5L9.8 10.7 5.5 7.4 3.5 8.5l4 3.5-4 3.5 2 1.1 4.3-3.3 7.7 7.2 3-1.5V5zM17.5 8.4v7.2L13 12z"/></svg>' }
  ];
  const giftStageEl = $('#giftStage'), beam = $('#beam'), stackTrack = $('#stackTrack'), stackHead = $('#stackHead'), gift = $('#gift'), lidG = $('#lid'), gGlow = $('#gGlowEl'), burst = $('#burst'), ring = $('#ring'), toolTip = $('#toolTip'), giftCap = $('#giftCap'), confetti = $('#confetti');
  let stTop = 0, stRange = 1, RX = 420, RY = 250, tipFor = -1;
  if (!hoverable) $('#giftCapV').textContent = 'Tap';
  // two rows of an arc that rises out of the box: a wide back row and a tighter front row
  const MOUTH = -70;
  const BUNCH = [[5, 6, 5, 1], [4, 5, 4, 3, 1]].map(rows => rows.flatMap((n, r) => Array.from({ length: n }, (_, k) => [r, k - (n - 1) / 2])));
  let BS = 104, BCY = -380;
  // an organic cloud of balloons (a sunflower spread inside an ellipse), all tied back to the box
  // the tools land in a neat, glassy grid above the box, like a home screen
  let TS = 1, BRX = 0, BRY = 0, COLS = 6, PX = 104, PY = 106, GTOP = -420, GIFT_LIFT = 0;
  const toolPos = i => { const n = TOOLS.length, rows = Math.ceil(n / COLS), r = Math.floor(i / COLS), inRow = r < rows - 1 ? COLS : n - COLS * (rows - 1), c = i % COLS;
    return [(c - (inRow - 1) / 2) * PX, GTOP + r * PY + PY / 2]; };
  const toolPosOld = i => { if (mobile) { const row = i < 4 ? 0 : i < 8 ? 1 : 2, inRow = row < 2 ? 4 : TOOLS.length - 8, k = row < 2 ? i % 4 : i - 8; return [(k - (inRow - 1) / 2) * Math.min(86, vw * .22), -210 - (2 - row) * 100]; }
    const a = (188 + 164 * i / (TOOLS.length - 1)) * Math.PI / 180; return [Math.cos(a) * RX, MOUTH + Math.sin(a) * RY]; };
  const toolEls = TOOLS.map((t, i) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'tool'; b.style.setProperty('--bg', t.bg); b.style.setProperty('--i', i);
    b.setAttribute('aria-label', `${t.n}: ${t.how}`);
    b.innerHTML = `<span class="ti">${t.icon}</span><span class="tn">${t.n.replace('Microsoft ', '')}</span>`;
    b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') showTip(i); });
    b.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') showTip(-1); });
    b.addEventListener('focus', () => showTip(i)); b.addEventListener('blur', () => showTip(-1));
    b.addEventListener('click', () => showTip(tipFor === i ? -1 : i));
    ring.appendChild(b); return b;
  });
  Array.from({ length: 14 }, (_, k) => { const el = document.createElement('i'); el.style.cssText = `--x0:${((k * 37) % 120) - 60}px;--x1:${((k * 71) % 260) - 130}px;--d:${(-k * .41).toFixed(2)}s;--s:${(.4 + (k * 29 % 10) / 14).toFixed(2)}`; confetti.appendChild(el); });
  const strSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); strSvg.setAttribute('class', 'strings'); strSvg.setAttribute('aria-hidden', 'true'); ring.before(strSvg);
  const strings = TOOLS.map(() => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); strSvg.appendChild(p); return p; });
  function showTip(i) {
    tipFor = i; toolEls.forEach((b, k) => b.classList.toggle('on', k === i)); ring.classList.toggle('hov', i >= 0);
    if (i < 0 || !toolEls[i].classList.contains('set')) { toolTip.classList.remove('in'); giftCap.classList.remove('hide'); ring.classList.toggle('hov', false); return; }
    const t = TOOLS[i];
    $('#ttN').textContent = t.n; $('#ttP').textContent = t.how; $('#ttC').textContent = TOOL_ROLE[t.n] || ''; $('#ttI').innerHTML = t.icon; toolTip.style.setProperty('--bg', t.bg);
    // sit right next to the hovered icon: outside edge first, flip inward if there's no room
    const [px, py] = toolPos(i), w = mobile ? 220 : 300, gap = mobile ? 40 : 58;
    let tx, ty = py;
    if (mobile) { tx = clamp(px, -vw / 2 + w / 2 + 12, vw / 2 - w / 2 - 12); ty = py < GTOP + PY ? py + gap + 60 : py - gap - 56; }
    else { const out = px >= 0 ? 1 : -1; tx = px + out * (gap + w / 2); if (Math.abs(tx) + w / 2 > vw / 2 - 16) tx = px - out * (gap + w / 2); }
    toolTip.style.left = tx.toFixed(0) + 'px'; toolTip.style.top = ty.toFixed(0) + 'px';
    toolTip.classList.add('in'); giftCap.classList.add('hide');
  }
  let giftTap = false, giftQ = 0, giftGo = false;
  const giftBtn = document.createElement('button'); giftBtn.type = 'button'; giftBtn.className = 'gift-tap'; giftBtn.innerHTML = '<i></i>Tap to unwrap'; $('#giftStage').parentElement.appendChild(giftBtn);
  const unwrap = () => { if (giftTap && !giftGo) { giftGo = true; giftBtn.classList.add('gone'); } };
  giftBtn.addEventListener('click', unwrap); $('#giftStage').addEventListener('click', unwrap);
  function layoutStack() {
    giftTap = true; $('#stack').classList.toggle('tap', giftTap);
    stTop = top(stackTrack); stRange = Math.max(1, stackTrack.offsetHeight - vh);
    RX = mobile ? vw * .44 : Math.min(vw * .42, 620); RY = mobile ? Math.min(vh * .46, 380) : Math.min(vh * .58, 480);
    COLS = mobile ? (vh < 720 ? 6 : 5) : 9; PX = mobile ? Math.min(74, (vw - 24) / COLS) : Math.min(112, (vw - 80) / 9); PY = mobile ? 84 : 116; BS = 1; BRX = COLS * PX / 2;
    // heading, icon rows and gift stack as one tight group: the gift sits right under the last row of icons
    const pinBox = $('#giftStage').parentElement.getBoundingClientRect(), headB = stackHead.getBoundingClientRect().bottom - pinBox.top;
    const giftTop = mobile ? 125 : 170, gapTop = mobile ? 18 : 30, gapMid = mobile ? 24 : 44, rows = Math.ceil(TOOLS.length / COLS);
    // short screens: tighten and shrink the icon grid so it always sits fully above the gift
    const room = pinBox.height - (mobile ? 120 : 150) - (headB + gapTop + gapMid + giftTop), basePY = PY;
    if (rows * PY > room) PY = Math.max(mobile ? 42 : 62, room / rows);
    TS = Math.min(1, PY / basePY); PX = Math.max(PX * TS, Math.min(PX, (vw - 24) / COLS) * TS);
    const gridH = rows * PY;
    const stageY = Math.min(pinBox.height - (mobile ? 120 : 150), headB + gapTop + gridH + gapMid + giftTop);
    $('#giftStage').style.top = stageY + 'px';
    GTOP = headB + gapTop - stageY; GIFT_LIFT = Math.max(0, stageY - (headB + gapTop + giftTop));
    if (giftTap && !giftGo) { const gb = gift.getBoundingClientRect(), pb = giftBtn.parentElement.getBoundingClientRect(); if (gb.height) giftBtn.style.top = (gb.bottom - pb.top + 18).toFixed(0) + 'px'; }
    frameStack.lastQ = -1;
  }
  function frameStack(y) {
    if (giftTap && giftGo) { if (!giftGo.t) giftGo = { t: performance.now() }; const u = reduce ? 1 : Math.min(1, (performance.now() - giftGo.t) / 7000); giftQ = u < 1 ? .5 - .5 * Math.cos(Math.PI * u) : 1; }
    const q = giftTap ? giftQ : clamp((y - stTop) / stRange);
    if (q === frameStack.lastQ && (q === 0 || q >= 1)) return;
    frameStack.lastQ = q;
    const now = performance.now() / 1000;
    const rise = ss(range(q, 0, .05)), shake = range(q, .03, .17), open = ss(range(q, .16, .25)), drop = ss(range(q, .14, .28));
    giftStageEl.style.transform = `translate3d(0, ${(-(1 - drop) * GIFT_LIFT).toFixed(1)}px, 0)`;
    const amp = reduce ? 0 : shake * (1 - open) * 3.5, rot = Math.sin(now * 23) * amp, hop = Math.abs(Math.sin(now * 11.5)) * amp * 1.4;
    gift.style.transform = `translate3d(0, ${((1 - rise) * vh * .08 - hop).toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${(.9 + .1 * rise).toFixed(3)})`;
    lidG.style.transform = `translate(${(open * 90).toFixed(1)}px, ${(-open * 150 + Math.sin(open * Math.PI) * -40 + ss(range(q, .25, .38)) * 110).toFixed(1)}px) rotate(${(open * 28).toFixed(1)}deg)`;
    gGlow.setAttribute('opacity', open.toFixed(3)); burst.style.opacity = (open * .95).toFixed(3); burst.style.scale = (.55 + .45 * open).toFixed(3);
    $('#giftStage').classList.toggle('open', open > .6); beam.style.opacity = (open * .8).toFixed(3);
    const hk = 0; stackHead.style.opacity = (1 - hk).toFixed(3); stackHead.style.transform = `translate3d(0, ${(-hk * 40).toFixed(1)}px, 0)`;
    giftCap.style.opacity = 0;
    toolEls.forEach((el, i) => {
      const s0 = .27 + i * .028, f = ss(range(q, s0, s0 + .11)), [tx, ty] = toolPos(i);
      const cx = tx * .25, cy = ty - 60, sx = 0, sy = MOUTH, u = 1 - f;
      const x = u * u * sx + 2 * u * f * cx + f * f * tx, yy = u * u * sy + 2 * u * f * cy + f * f * ty;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${yy.toFixed(1)}px, 0) scale(${((.2 + .8 * f) * TS).toFixed(3)}) rotate(${(u * (tx < 0 ? -40 : 40)).toFixed(1)}deg)`;
      el.style.opacity = f > 0 ? Math.min(1, f * 5).toFixed(2) : 0; el.style.pointerEvents = f > .98 ? '' : 'none';
      const set = f > .98; if (el.classList.contains('set') !== set) { el.classList.toggle('set', set); if (!set && tipFor === i) showTip(-1); }
    });
  }

  const procLine = $('#procLine'), procFg = $('#procFg'), procBg = $('#procBg'); let pNodes = [], pLen = 0, pTop = 0, procH = 1;
  PROC.forEach(([b, s, c], i) => { const n = document.createElement('div'); n.className = 'pnode' + (i % 2 ? ' up' : ''); n.style.setProperty('--c', c); n.innerHTML = `<span class="dot"></span><b>${b}</b><span>${s}</span>`; procLine.appendChild(n); pNodes.push(n); });
  function layoutProc() {
    pTop = top(procLine); procH = Math.max(1, procLine.offsetHeight); frameProc.lastQ = -1;
    if (mobile) return;
    const w = procLine.clientWidth, h = procLine.clientHeight, mid = h * .5, amp = h * .16, n = PROC.length;
    const pts = PROC.map((_, i) => [w * (.04 + .92 * i / (n - 1)), mid + (i % 2 ? -amp : amp)]);
    let d = `M 0 ${mid}`; let prev = [0, mid];
    pts.forEach(p => { const mx = (prev[0] + p[0]) / 2; d += ` C ${mx} ${prev[1]}, ${mx} ${p[1]}, ${p[0]} ${p[1]}`; prev = p; });
    d += ` C ${w} ${prev[1]}, ${w} ${mid}, ${w + 20} ${mid}`;
    procBg.setAttribute('d', d); procFg.setAttribute('d', d); $('#procSvg').setAttribute('viewBox', `0 0 ${w} ${h}`);
    pLen = procFg.getTotalLength(); procFg.style.strokeDasharray = pLen; procFg.style.strokeDashoffset = pLen;
    pNodes.forEach((nd, i) => { nd.style.left = pts[i][0] + 'px'; nd.style.top = (pts[i][1] - 13) + 'px'; if (i % 2) nd.style.top = (pts[i][1] + 13) + 'px'; });
  }
  function frameProc(y) {
    const q = clamp((y + vh * .8 - pTop) / (procH + vh * .35));
    if (q === frameProc.lastQ) return; frameProc.lastQ = q;
    if (!mobile && pLen) procFg.style.strokeDashoffset = (pLen * (1 - q)).toFixed(1);
    pNodes.forEach((n, i) => n.classList.toggle('in', q > (i + .3) / PROC.length));
  }

  /* ---------- highlights that paint as they enter ---------- */
  const lateHl = ['#journeyHl', '#workHl', '#brandHl', '#stackHl', '#llHl', '#procHl', '#notesHl', '#lifeHl'].map(s => $(s));
  const helloRq = $('#helloRq'); helloRq.style.animation = 'none';
  const cloudsFootEl = $('#cloudsFoot'), cloudsFoot = $$('#cloudsFoot img');
  let dockY = 0, lateHlTops = [], helloRqTop = 1e9, cloudsFootTop = 1e9;
  const dock = $('.bar .nav');
  const navLinks = $$('.bar .nav a[data-go]'), navInd = $('#navInd'); let navOn = null, navTops = [];
  function layoutMisc() {
    navTops = navLinks.map(a => top($('#' + a.dataset.go)));
    lateHlTops = lateHl.map(h => h ? top(h) : 1e9);
    helloRqTop = helloRq ? top(helloRq) : 1e9;
    cloudsFootTop = cloudsFootEl ? top(cloudsFootEl) : 1e9;
    frameMisc.lastY = -1;
  }
  function frameMisc(y) {
    if (y === frameMisc.lastY) return; frameMisc.lastY = y;
    if (!navTops.length) layoutMisc();
    let cur = null; navLinks.forEach((a, k) => { if (a.offsetParent && navTops[k] <= y + vh * .5) cur = a; });
    if (y < vh * .5) cur = navLinks.find(a => a.dataset.go === 'top') || null;
    if (cur !== navOn) { navOn = cur; navLinks.forEach(a => a.classList.toggle('on', a === cur)); navInd.classList.toggle('on', !!cur); if (cur) { navInd.style.width = cur.offsetWidth + 'px'; navInd.style.transform = `translateX(${cur.offsetLeft}px)`; } }
    if (y > dockY + 3 && y > vh * .5) dock.dataset.dn = 1; else if (y < dockY - 3) dock.dataset.dn = '';
    dock.classList.remove('away'); dockY = y;
    lateHl.forEach((h, i) => { if (h && !h.classList.contains('on') && lateHlTops[i] - y < vh * .78) h.classList.add('on'); });
    if (!helloRq.dataset.done && helloRqTop - y < vh * .8) { helloRq.dataset.done = 1; helloRq.classList.add('painted'); }
    const ft = cloudsFootTop - y;
    if (ft < vh && ft > -vh) {
      const fq = clamp(1 - ft / vh);
      cloudsFoot.forEach(im => im.style.transform = `translate3d(0, ${(-(fq) * vh * +im.dataset.sp).toFixed(1)}px, 0)` + (im.dataset.f ? ' scaleX(-1)' : ''));
    }
  }
  const st = document.createElement('style'); st.textContent = '#helloRq::before{animation:none}#helloRq.painted::before{animation:paint 1s var(--ease) .1s forwards}'; document.head.appendChild(st);

  /* ---------- copy email ---------- */
  $('#copy').addEventListener('click', e => {
    const b = e.currentTarget, text = $('#mailText').textContent;
    const done = () => { b.classList.add('ok'); b.title = 'Copied'; setTimeout(() => { b.classList.remove('ok'); b.title = 'Copy email'; }, 1800); };
    try { navigator.clipboard.writeText(text).then(done, () => selectMail()); } catch (_) { selectMail(); }
  });
  function selectMail() { const r = document.createRange(); r.selectNodeContents($('#mailText')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); }

  /* ---------- LastLook: a line that reveals itself ---------- */
  const llRevTrack = $('#llRevTrack'), llRevEl = $('#llRev');
  let llTop = 0, llRange = 1, rvTop = 0, rvRange = 1, llLit = -1;
  const llWords = [];
  (function split(node) { [...node.childNodes].forEach(n => { if (n.nodeType === 3) { const f = document.createDocumentFragment(); n.textContent.split(/(\s+)/).forEach(tok => { if (!tok) return; if (/^\s+$/.test(tok)) { f.appendChild(document.createTextNode(tok)); return; } const w = document.createElement('span'); w.className = 'w'; w.textContent = tok; llWords.push(w); f.appendChild(w); }); n.replaceWith(f); } else if (n.classList && n.classList.contains('w')) llWords.push(n); else split(n); }); })(llRevEl);
  const llMarks = $$('.hl', llRevEl).map(el => ({ el, last: llWords.indexOf($$('.w', el).pop()) }));
  function layoutLL() { const sec = $('#lastlook'); llTop = top(sec); llRange = Math.max(1, sec.offsetHeight - vh); rvTop = top(llRevTrack); rvRange = Math.max(1, llRevTrack.offsetHeight - vh); }
  const llRoles = $('#llRoles');
  function frameLL(y) {
    if (!llRoles.classList.contains('in') && llRoles.getBoundingClientRect().top < vh * .82) llRoles.classList.add('in');
    const p = playIn(llRevEl, 'll', 2600), lit = p * llWords.length * 1.05;
    if (Math.abs(lit - llLit) < .05) return; llLit = lit;
    const b1 = DIMW(); llWords.forEach((w, i) => { w.style.opacity = (b1 + (1 - b1) * clamp(lit - i)).toFixed(3); });
    llMarks.forEach(m => m.el.classList.toggle('on', lit >= m.last + 1));
  }

  const lookEyes = $$('#llRev .oo s');
  addEventListener('pointermove', e => {
    const r = llRevEl.getBoundingClientRect(); if (r.bottom < -100 || r.top > vh + 100) return;
    lookEyes.forEach(b => { const p = b.parentElement.getBoundingClientRect(), dx = e.clientX - (p.left + p.width / 2), dy = e.clientY - (p.top + p.height / 2), a = Math.atan2(dy, dx), m = Math.min(1, Math.hypot(dx, dy) / 260) * p.width * .2;
      b.style.setProperty('--ex', (Math.cos(a) * m).toFixed(1) + 'px'); b.style.setProperty('--ey', (Math.sin(a) * m * 1.2).toFixed(1) + 'px'); });
  }, { passive: true });

  /* ---------- the notes wall ---------- */
  const NOTE_COLORS = ['#FFE98A', '#FFD1C4', '#CFE7FF', '#D9CCFF', '#C9EBD2', '#FFE0B8'];
  const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const hashStr = str => { let h = 2166136261; for (const ch of String(str)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  function avatarSVG(seed) {
    let a = hashStr(seed || 'x'); const r = () => ((a = Math.imul(a ^ (a >>> 15), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909), (a >>> 0) / 4294967296));
    const bg = ['#FFD23F', '#9FD3FF', '#FFB4A0', '#BDEBC0', '#D9CCFF', '#FFC98A'][Math.floor(r() * 6)], skin = ['#F6D2B4', '#E4AE84', '#C98B62', '#8D5A3B', '#FBE3CF'][Math.floor(r() * 5)];
    const hairC = ['#1B1B1F', '#5A3A22', '#A0703F', '#E0B35A', '#C44A2C', '#6B7A99'][Math.floor(r() * 6)], hs = Math.floor(r() * 4), ey = r() > .5, mouth = Math.floor(r() * 3);
    const hair = [`<path d="M18 30c0-10 6-17 14-17s14 7 14 17c-4-5-9-7-14-7s-10 2-14 7z" fill="${hairC}"/>`, `<path d="M17 32c-1-12 6-20 15-20s16 8 15 20l-3-6c-6 1-18 1-24 0z" fill="${hairC}"/><path d="M17 32c0 8 1 16 3 20h-4c-2-6-2-14 1-20zM47 32c0 8-1 16-3 20h4c2-6 2-14-1-20z" fill="${hairC}"/>`,
      `<path d="M19 26c2-8 8-12 13-12s11 4 13 12H19z" fill="${hairC}"/><path d="M17 26h30v4H17z" fill="${hairC}"/>`, `<circle cx="32" cy="13" r="6" fill="${hairC}"/><path d="M19 29c1-9 7-14 13-14s12 5 13 14c-5-3-8-4-13-4s-8 1-13 4z" fill="${hairC}"/>`][hs];
    const eyes = ey ? '<circle cx="27" cy="33" r="2.2" fill="#1B1B1F"/><circle cx="37" cy="33" r="2.2" fill="#1B1B1F"/>' : '<path d="M24.5 33.5q2.5-2.5 5 0M34.5 33.5q2.5-2.5 5 0" stroke="#1B1B1F" stroke-width="1.8" fill="none" stroke-linecap="round"/>';
    const m = ['<path d="M28 40q4 4 8 0" stroke="#1B1B1F" stroke-width="1.8" fill="none" stroke-linecap="round"/>', '<ellipse cx="32" cy="41" rx="3.2" ry="2.4" fill="#1B1B1F"/>', '<path d="M27 40q5 5 10 0z" fill="#fff" stroke="#1B1B1F" stroke-width="1.4" stroke-linejoin="round"/>'][mouth];
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" fill="${bg}"/><path d="M14 64c2-11 9-16 18-16s16 5 18 16z" fill="${['#13233A', '#FF6B4A', '#2A7BD1', '#2E9E6B', '#7B5CD6'][Math.floor(r() * 5)]}"/><rect x="28" y="42" width="8" height="8" fill="${skin}"/><ellipse cx="32" cy="33" rx="13" ry="14" fill="${skin}"/>${hair}${eyes}<circle cx="24" cy="38" r="2.4" fill="#FF8A7A" opacity=".45"/><circle cx="40" cy="38" r="2.4" fill="#FF8A7A" opacity=".45"/>${m}</svg>`;
  }
  const safePhoto = p => typeof p === 'string' && (/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p) || /^v2\/[a-z0-9/_-]+\.webp$/.test(p)) ? p : '';
  const faceHTML = n => { const p = safePhoto(n.photo); return p ? `<img src="${p}" alt="">` : avatarSVG(n.avatar || n.name); };
  const fmtDate = t => { try { return new Date(t).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }); } catch (_) { return ''; } };
  const nwRows = [$('#nwRow1'), $('#nwRow2')];

  let wallNotes = SEED_NOTES.slice(), localNotes = [], freshId = null;
  try { localNotes = JSON.parse(localStorage.getItem('vv-notes') || '[]').filter(n => n && n.note); } catch (_) {}
  // company logos come from Simple Icons (free, open source), loaded only when someone types a company
  const SI = 'https://cdn.jsdelivr.net/npm/simple-icons@13';
  const coSlug = t => String(t).replace(/\+/g, 'plus').replace(/^\./, 'dot-').replace(/\./g, 'dot').replace(/&/g, 'and').replace(/ß/g, 'ss').replace(/[łŀ]/g, 'l').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const okBrand = b => b && /^[a-z0-9]{1,60}$/.test(b.s) && /^[0-9A-Fa-f]{6}$/.test(b.h) ? { s: b.s, h: b.h } : null;
  const logoHTML = (name, b, cls = 'co') => { b = okBrand(b); const ch = esc((String(name).trim()[0] || '?').toUpperCase());
    return b ? `<i class="${cls}" style="--bh:#${b.h}"><img src="${SI}/icons/${b.s}.svg" alt="" loading="lazy" onerror="this.replaceWith(document.createTextNode('${ch}'))"></i>` : `<i class="${cls} mono">${ch}</i>`; };
  const workHTML = n => { const co = String(n.company || '').trim(), ro = String(n.role || '').trim(); if (!co && !ro) return '';
    return `<small class="nw-work">${co ? logoHTML(co, n.brand) : ''}<span>${esc(ro)}${ro && co ? ' · ' : ''}${co ? `<em>${esc(co)}</em>` : ''}</span></small>`; };
  // keep the wall readable: no keyboard mashing, no one-word or number-only notes (the server applies the same rules)
  const KROWS = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm', 'poiuytrewq', 'lkjhgfdsa', 'mnbvcxz'];
  const junkWord = w => { const L = w.replace(/[^A-Za-z]/g, ''); if (L.length >= 4 && KROWS.some(r => r.includes(L.toLowerCase()))) return true; if (L.length < 6) return false; let flips = 0;
    for (let i = 1; i < L.length; i++) if ((L[i] === L[i].toUpperCase()) !== (L[i - 1] === L[i - 1].toUpperCase())) flips++;
    const vowels = (L.match(/[aeiouy]/gi) || []).length / L.length, run = Math.max(0, ...(L.match(/[^aeiou]+/gi) || []).map(r => r.length));
    return (flips >= 4 && L.length >= 8) || (vowels < .25 && run >= 7 && L.length >= 8); };
  const junkText = t => String(t || '').split(/\s+/).some(junkWord);
  const noteShort = t => { t = String(t || '').trim(); return t.length < 8 || t.split(/\s+/).filter(w => /\p{L}/u.test(w)).length < 2; };
  // notes taken down by hand (the server hides the same ones)
  const NOTE_BLOCK = ['lihwak', 'testing the functionality and and validation'];
  const noteBlocked = n => { const t = [n.note, n.name, n.company, n.role].join(' ').toLowerCase(); return NOTE_BLOCK.some(w => t.includes(w)); };
  // one Tamil note on the wall, shown in English (the original was cut off at the 200-character limit)
  const NOTE_EN = [['படைப்பாற்றல், நேர்த்தியான', 'This portfolio is the finest expression of creativity, elegant design and meticulous craftsmanship. Its unique artistry and flawless creation are beautifully reflected in it.']];
  const noteEn = n => { const t = String(n.note || '').replace(/^["“\s]+/, ''), hit = NOTE_EN.find(([k]) => t.startsWith(k)); return hit ? { ...n, note: hit[1] } : n; };
  const noteOk = n => !noteBlocked(n) && !noteShort(n.note) && /\p{L}/u.test(String(n.name || '')) && ![n.note, n.name, n.company, n.role].some(junkText);
  function noteCard(n, k) {
    if (n.ghost) return `<button type="button" class="nw-card nw-ghost" data-open style="--r:${k % 2 ? 1.5 : -1.5}deg"><div><p>Your note could be here.</p><span>Write one ↗</span></div></button>`;
    const c = n._c || NOTE_COLORS[hashStr(n.id || n.name) % NOTE_COLORS.length];
    return `<figure class="nw-card${n.id === freshId ? ' fresh' : ''}" data-read tabindex="0" role="button" aria-label="Read the note from ${esc(n.name)}" style="--nc:${c};--r:${((hashStr(n.id || n.name) % 7) - 3) * .8}deg;margin:0"><p>${esc(n.note)}</p><figcaption class="nw-by"><span class="av">${faceHTML(n)}</span><span><b>${esc(n.name)}</b>${workHTML(n) || `<small>${n.local ? 'Saved on this device' : esc(fmtDate(n.at))}</small>`}</span></figcaption></figure>`;
  }
  function renderWall() {
    const seen = new Set(), all = [...localNotes.map(n => ({ ...n, local: true })), ...wallNotes].filter(n => { const key = n.id; if (seen.has(key)) return false; seen.add(key); return true; })
      .filter(noteOk).map(noteEn).sort((a, b) => (b.at || 0) - (a.at || 0));
    window.__wallAll = () => all; const list = all.slice(0, 40); while (list.length < 10) list.push({ ghost: true });
    const rows = [[], []]; list.forEach((n, i) => rows[i % 2].push(n));
    // there is always a blank note to write on, first in the top row and halfway along the bottom one
    if (!rows[0].some(n => n.ghost)) rows[0].unshift({ ghost: true });
    if (!rows[1].some(n => n.ghost)) rows[1].splice(Math.ceil(rows[1].length / 2), 0, { ghost: true });
    // colours: each note keeps a colour from its id, nudged so no two neighbours match (the row loops, so the last also differs from the first)
    rows.forEach(row => { const L = NOTE_COLORS.length; let prev = -1;
      row.forEach((n, i) => { if (n.ghost) { prev = -1; return; } let c = hashStr(n.id || n.name) % L; if (c === prev) c = (c + 1) % L; n._ci = c; n._c = NOTE_COLORS[c]; prev = c; });
      const ns = row.filter(n => !n.ghost), f = ns[0], l = ns[ns.length - 1];
      if (ns.length > 2 && f._ci === l._ci) { l._ci = (l._ci + 1) % L; if (l._ci === ns[ns.length - 2]._ci) l._ci = (l._ci + 1) % L; l._c = NOTE_COLORS[l._ci]; } });
    rows.forEach((r, k) => { const html = r.map((n, i) => noteCard(n, i + k)).join(''); nwRows[k].innerHTML = html + html; nwRows[k].style.setProperty('--dur', Math.max(40, r.length * 11) + 's'); });
    requestAnimationFrame(() => $$('.nw-card[data-read] > p', $('#notes')).forEach(p => p.parentNode.classList.toggle('clip', p.scrollHeight > p.clientHeight + 2)));
    $$('.nw-track > .nw-card', $('#notes')).forEach((c, i) => { if (i >= 0 && c.closest('.nw-track') && [...c.parentNode.children].indexOf(c) >= c.parentNode.children.length / 2) c.setAttribute('aria-hidden', 'true'); });
  }
  renderWall();
  // shared storage: the artifact's database when this viewer may write, otherwise this device only
  let noteDb = null, noteUid = null, noteCanWrite = false;
  (async () => {
    if (!(window.claude && window.claude.use)) return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db) return; noteDb = db;
    try { noteUid = user ? await user.id() : null; const cw = user ? await user.can('data.write') : null; noteCanWrite = !!noteUid && cw !== false; } catch (_) {}
    db.collection('notes').orderBy('at', 'desc').limit(60).onSnapshot(snap => { wallNotes = snap.docs.map(d => ({ id: d.id, ...d.data() })).filter(n => n && typeof n.note === 'string'); renderWall(); }, () => {});
  })();
  // on the live site: the shared wall lives at /api/notes, so every browser and device sees the same notes
  let noteApi = false;
  const loadWall = async () => {
    try { const r = await fetch('/api/notes', { cache: 'no-store' }); if (!r.ok) return; const d = await r.json(); if (!d || !Array.isArray(d.notes)) return;
      noteApi = true; wallNotes = [...d.notes.filter(n => n && typeof n.note === 'string'), ...SEED_NOTES]; renderWall(); } catch (_) {}
  };
  document.fonts && document.fonts.ready.then(() => { $$('.nw-card[data-read] > p', $('#notes')).forEach(p => p.parentNode.classList.toggle('clip', p.scrollHeight > p.clientHeight + 2)); });
  if (!(window.claude && window.claude.use) && location.protocol.startsWith('http')) {
    loadWall(); setInterval(() => { if (!document.hidden) loadWall(); }, 30000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) loadWall(); });
  }
  // the form

  /* ---------- reach out / hiring modal ---------- */

  let bkEl = null, bkLast = null;
  const bkClose = () => { if (!bkEl) return; bkEl.classList.remove('open'); bkEl.setAttribute('aria-hidden', 'true'); if (bkLast) bkLast.focus(); };
  const bkBuild = () => {
    bkEl = document.createElement('div'); bkEl.className = 'nw-modal bk-modal'; bkEl.setAttribute('role', 'dialog'); bkEl.setAttribute('aria-modal', 'true'); bkEl.setAttribute('aria-labelledby', 'bkTitle'); bkEl.dataset.lenisPrevent = '';
    bkEl.innerHTML = `<form class="nw-sheet bk-sheet" novalidate>
      <button class="nw-x" type="button" data-bk-x aria-label="Close">&times;</button>
      <div class="bk-step1">
        <p class="nw-k">Let’s connect</p>
        <h3 id="bkTitle">Talk roles, APIs or builds.</h3>
        <p class="bk-lead">I’m seeking an <b>entry-level Full Stack Developer role</b> and love collaborating on ambitious web &amp; AI systems.</p>
        <div class="nw-two">
          <label class="nw-f"><span>Your name or company</span><input name="co" maxlength="60" autocomplete="organization" required></label>
          <label class="nw-f"><span>Your role</span><input name="role" maxlength="60" autocomplete="organization-title" placeholder="Recruiter, Founder, Dev…" required></label>
        </div>
        <div class="nw-f"><span>What would you like to discuss? <em>pick any</em></span><div class="bk-svc" role="group" aria-label="Topics">${BK_SVC.map(t => `<button type="button" aria-pressed="false">${t}</button>`).join('')}</div></div>
        <p class="nw-err" role="alert"></p>
        <button class="nw-go" type="submit">Compose email to Vivek →</button>
        <p class="nw-fine">Or reach out directly: <a href="tel:+916266774820">+91 62667 74820</a> · <a href="${LI}" target="_blank" rel="noopener">LinkedIn ↗</a></p>
      </div>
    </form>`;
    document.body.appendChild(bkEl);
    const f = $('form', bkEl), err = $('.nw-err', bkEl);
    bkEl.addEventListener('click', e => { if (e.target === bkEl || e.target.closest('[data-bk-x]')) bkClose(); });
    $$('.bk-svc button', bkEl).forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); err.textContent = ''; }));
    f.addEventListener('submit', e => { e.preventDefault();
      const co = f.co.value.trim(), role = f.role.value.trim(), svc = $$('.bk-svc button[aria-pressed="true"]', bkEl).map(b => b.textContent);
      if (!co) { err.textContent = 'Add your name or company.'; f.co.focus(); return; }
      if (!role) { err.textContent = 'Add your role.'; f.role.focus(); return; }
      if (!svc.length) { err.textContent = 'Pick at least one topic.'; return; }
      err.textContent = '';
      const subj = `${svc[0]} — ${co}`;
      const body = `Hi Vivek,\n\nI'm reaching out from ${co} (${role}) regarding: ${svc.join(', ')}.\n\nLet's connect!`;
      location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(body)}`;
      bkClose();
    });
    addEventListener('keydown', e => { if (e.key === 'Escape' && bkEl.classList.contains('open')) bkClose(); });
  };
  document.addEventListener('click', e => { const a = e.target.closest('a[data-book]'); if (!a) return; e.preventDefault(); bkLast = a; if (!bkEl) bkBuild();
    bkEl.classList.remove('cal'); bkEl.classList.add('open'); bkEl.setAttribute('aria-hidden', 'false'); setTimeout(() => $('input[name="co"]', bkEl).focus(), 60); });

  /* ---------- 6x Microsoft Certified badge: confetti, shimmer and 3D credential card ---------- */
  (() => {
    const badge = $('#wopBadge'); if (!badge) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const confetti = (x, y, n = 90) => { if (still) return;
      const cv = document.createElement('canvas'); cv.className = 'wop-cv'; const dpr = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.appendChild(cv);
      const g = cv.getContext('2d'); g.scale(dpr, dpr); const C = ['#00A4EF', '#F25022', '#7FBA00', '#FFB900', '#9FD3FF', '#FFFFFF', '#FFD23F'];
      const P = Array.from({ length: n }, () => { const a = -Math.PI / 2 + (Math.random() - .5) * 2.3, v = 5 + Math.random() * 9;
        return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2, w: 5 + Math.random() * 6, h: 3 + Math.random() * 4, r: Math.random() * 6, vr: (Math.random() - .5) * .45, c: C[(Math.random() * C.length) | 0], round: Math.random() < .25, life: 0, max: 110 + Math.random() * 70 }; });
      const step = () => { g.clearRect(0, 0, innerWidth, innerHeight); let alive = 0;
        for (const p of P) { p.life++; if (p.life > p.max) continue; alive++; p.vy += .26; p.vx *= .985; p.vy *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
          g.globalAlpha = Math.min(1, (p.max - p.life) / 30); g.fillStyle = p.c; g.save(); g.translate(p.x, p.y); g.rotate(p.r);
          if (p.round) { g.beginPath(); g.arc(0, 0, p.w / 2.4, 0, 6.3); g.fill(); } else g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); }
        if (alive) requestAnimationFrame(step); else cv.remove(); };
      requestAnimationFrame(step); };
    const tb = $('#themeBtn'), np = $('#np'), vc = $('#vc'), GAP = 16;
    const place = () => { if (!tb) return; const c = getComputedStyle(tb), tbRight = parseFloat(c.right) || 0, tbTop = parseFloat(c.top) || 0;
      { let edge = tbRight + tb.offsetWidth; if (np && !np.hidden && np.offsetWidth) edge += GAP + np.offsetWidth; if (vc && vc.classList.contains('in') && vc.offsetWidth) edge += GAP + vc.offsetWidth;
        badge.style.right = Math.round(edge + GAP) + 'px'; badge.style.top = Math.round(tbTop + (tb.offsetHeight - badge.offsetHeight) / 2) + 'px'; }
      badge.classList.add('ready'); };
    addEventListener('resize', place); addEventListener('themechange', () => setTimeout(place, 60));
    if (document.fonts) document.fonts.ready.then(place);
    if (window.ResizeObserver) { const ro = new ResizeObserver(place); [vc, np, tb, badge].forEach(el => el && ro.observe(el)); }
    [vc, np].forEach(el => el && new MutationObserver(place).observe(el, { attributes: true, attributeFilter: ['hidden', 'class'] })); place(); setTimeout(place, 400);
    const mid = el => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    let seen = false; try { seen = !!localStorage.getItem('vv-cert-seen'); } catch (_) {}
    if (!seen) setTimeout(() => {
      const cs = $('#cs'); if (document.hidden || scrollY > 4 || (cs && cs.classList.contains('open')) || getComputedStyle(badge).visibility === 'hidden') return;
      badge.classList.add('new'); confetti(...mid(badge), 80); try { localStorage.setItem('vv-cert-seen', '1'); } catch (_) {}
      setTimeout(() => badge.classList.remove('new'), 14000); }, 3200);
    let m = null, last = null;
    const build = () => { m = document.createElement('div'); m.className = 'wop-modal'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'wopT'); m.dataset.lenisPrevent = '';
      m.innerHTML = `<button type="button" class="wop-x" aria-label="Close">&times;</button>
        <div class="wop-card"><div class="wop-tilt"><img class="wop-pill" src="/v2/vivek/cert-pill.svg" alt="Microsoft Certified credential card for Vivek Vyas: AZ-104, AI-200, AI-900, DP-900, PL-900, SC-900 and NPTEL" draggable="false"><i class="wop-glint" aria-hidden="true"></i></div></div>
        <p class="wop-cap" id="wopT">6× <b>Microsoft Certified</b></p>
        <p class="wop-sub">Tap any badge below to inspect the official verified PDF certificate directly.</p>
        <div class="wop-certs">
          <a class="wop-cert" href="https://drive.google.com/file/d/17CRy4wa2byZNE9x3wTH4D_yLMhc9AoLZ/view" target="_blank" rel="noopener"><b>AZ-104</b> Azure Admin Assoc ↗</a>
          <a class="wop-cert" href="https://drive.google.com/file/d/18SjF1xAJi-z4RSjCGe0JsdtfaoAQXd2L/view" target="_blank" rel="noopener"><b>AI-200</b> Azure AI Dev Assoc ↗</a>
          <a class="wop-cert" href="https://drive.google.com/file/d/19Li-p18xIKop9qzaZTk1D3Fvp6lWNQko/view" target="_blank" rel="noopener"><b>AI-900</b> Azure AI ↗</a>
          <a class="wop-cert" href="https://drive.google.com/file/d/1eAqxpeLyNEVYuGFqJS5aRIMSEaHEusQ5/view" target="_blank" rel="noopener"><b>DP-900</b> Azure Data ↗</a>
          <a class="wop-cert" href="https://drive.google.com/file/d/1xX5L00sLqdJ-tz-al3mqN5pJ8956CPDk/view" target="_blank" rel="noopener"><b>PL-900</b> Power Platform ↗</a>
          <a class="wop-cert" href="https://drive.google.com/file/d/177HvYSqCTvaRIaOVN1ro_5piaBijHNMw/view" target="_blank" rel="noopener"><b>SC-900</b> Security &amp; IAM ↗</a>
        </div>
        <div class="wop-acts">
          <a class="wop-link pri" href="https://drive.google.com/drive/folders/1KPY4rw58iuarGn0lOLMOHPSSSiNMTLbW" target="_blank" rel="noopener">Open All 6 PDFs on Drive ↗</a>
          <a class="wop-link" href="/resume.html" target="_blank" rel="noopener">View Resume ↗</a>
        </div>`;
      document.body.appendChild(m);
      m.addEventListener('click', e => { if (e.target === m || e.target.closest('.wop-x')) close(); });
      m.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; const r = $('.wop-card', m).getBoundingClientRect(); const dx = (e.clientX - (r.left + r.width / 2)) / innerWidth, dy = (e.clientY - (r.top + r.height / 2)) / innerHeight;
        const t = $('.wop-tilt', m); t.style.setProperty('--ry', (dx * 36).toFixed(1) + 'deg'); t.style.setProperty('--rx', (-dy * 28).toFixed(1) + 'deg'); });
      m.addEventListener('pointerleave', () => { const t = $('.wop-tilt', m); t.style.setProperty('--ry', '0deg'); t.style.setProperty('--rx', '0deg'); });
      addEventListener('keydown', e => { if (e.key === 'Escape' && m.classList.contains('open')) close(); }); };
    const open = () => { if (!m) build(); last = document.activeElement; badge.classList.remove('new'); try { localStorage.setItem('vv-cert-seen', '1'); } catch (_) {}
      document.documentElement.style.overflow = 'hidden'; lenis && lenis.stop();
      m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); setTimeout(() => $('.wop-x', m).focus({ preventScroll: true }), 80);
      setTimeout(() => confetti(innerWidth / 2, innerHeight * .42, 110), 450); };
    const close = () => { if (!m) return; m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); document.documentElement.style.overflow = ''; lenis && lenis.start(); if (last && last.focus) last.focus({ preventScroll: true }); };
    badge.addEventListener('click', e => { e.stopPropagation(); open(); });
  })();
  const nwModal = $('#nwModal'), nwForm = $('#nwForm'), nwAv = $('#nwAv'), nwErr = $('#nwErr'), nwFine = $('#nwFine');
  document.body.appendChild(nwModal); // lifted out of the section so no stacking context can clip it
  let nwSeed = Math.random().toString(36).slice(2, 9), nwPhoto = '';
  const drawAv = () => { nwAv.innerHTML = nwPhoto ? `<img src="${nwPhoto}" alt="">` : avatarSVG(nwSeed); $('#nwClear').hidden = !nwPhoto; };
  function openNotes() { $('#nwDone').hidden = true; nwForm.classList.remove('done'); drawAv(); nwErr.textContent = ''; nwFine.textContent = noteCanWrite || noteApi ? 'Your email stays private. Your name, photo and note go up on the wall.' : 'Your email stays private. On this preview your note is saved on this device.'; nwModal.classList.add('open'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; setTimeout(() => $('#nwName').focus(), 200); }
  function closeNotes() { nwModal.classList.remove('open'); lenis && lenis.start(); document.documentElement.style.overflow = ''; $('#nwOpen').focus({ preventScroll: true }); }
  $('#nwOpen').addEventListener('click', openNotes);
  $('#notes').addEventListener('click', e => { if (e.target.closest('[data-open]')) openNotes(); const c = e.target.closest('[data-read]'); if (c) readNote(c); });
  $('#notes').addEventListener('keydown', e => { const c = e.target.closest('[data-read]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); readNote(c); } });
  // tap a note to read all of it: the same card, bigger and never cut off
  const nwRead = document.createElement('div'); nwRead.className = 'nw-read'; nwRead.setAttribute('role', 'dialog'); nwRead.setAttribute('aria-modal', 'true'); nwRead.setAttribute('aria-label', 'Note'); document.body.appendChild(nwRead);
  let readFrom = null;
  function readNote(c) { readFrom = c; nwRead.innerHTML = `<div class="nw-rd" style="${c.getAttribute('style').replace(/margin:0/, '')}">${c.innerHTML}<button type="button" class="nw-rd-x" aria-label="Close">&times;</button></div>`;
    nwRead.classList.add('open'); lenis && lenis.stop(); $('.nw-rd-x', nwRead).focus({ preventScroll: true }); }
  function closeRead() { if (!nwRead.classList.contains('open')) return; nwRead.classList.remove('open'); lenis && lenis.start(); readFrom && readFrom.focus({ preventScroll: true }); }
  nwRead.addEventListener('click', e => { if (e.target === nwRead || e.target.closest('.nw-rd-x')) closeRead(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeRead(); });

  // view all notes: every note at once, pinned in a grid, scrolling on as you go
  (() => {
    const btn = $('#nwView'); if (!btn) return;
    const m = document.createElement('div'); m.className = 'nw-all'; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'nwAllT'); m.setAttribute('aria-hidden', 'true'); m.dataset.lenisPrevent = '';
    m.innerHTML = '<div class="nw-all-h"><div><h3 id="nwAllT">The wall</h3><small id="nwAllN"></small></div><button type="button" class="nw-all-x" aria-label="Close">&times;</button></div><div class="nw-all-body"><div class="nw-all-grid"></div><div class="nw-all-more"></div></div>';
    document.body.appendChild(m);
    const body = $('.nw-all-body', m), grid = $('.nw-all-grid', m), more = $('.nw-all-more', m), CH = 24; let list = [], shown = 0, io = null;
    const fill = () => { const cols = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').length), L = NOTE_COLORS.length;
      const part = list.slice(shown, shown + CH); grid.insertAdjacentHTML('beforeend', part.map((n, j) => { const i = shown + j; return noteCard({ ...n, _c: NOTE_COLORS[(i + Math.floor(i / cols)) % L] }, i); }).join('')); shown += part.length;
      $$('.nw-card[data-read] > p', grid).forEach(p => p.parentNode.classList.toggle('clip', p.scrollHeight > p.clientHeight + 2)); };
    let last = null;
    const open = () => { list = (window.__wallAll ? window.__wallAll() : []); grid.innerHTML = ''; shown = 0; $('#nwAllN').textContent = list.length + (list.length === 1 ? ' note' : ' notes') + ' pinned'; fill(); body.scrollTop = 0;
      last = document.activeElement; m.classList.add('open'); m.setAttribute('aria-hidden', 'false'); lenis && lenis.stop(); document.documentElement.style.overflow = 'hidden'; setTimeout(() => $('.nw-all-x', m).focus({ preventScroll: true }), 80);
      if (window.IntersectionObserver) { io = new IntersectionObserver(es => { if (es[0].isIntersecting && shown < list.length) fill(); }, { root: body, rootMargin: '400px' }); io.observe(more); } };
    const close = () => { if (!m.classList.contains('open')) return; m.classList.remove('open'); m.setAttribute('aria-hidden', 'true'); io && io.disconnect(); lenis && lenis.start(); document.documentElement.style.overflow = ''; last && last.focus && last.focus({ preventScroll: true }); };
    btn.addEventListener('click', open);
    m.addEventListener('click', e => { if (e.target.closest('.nw-all-x')) { close(); return; } const c = e.target.closest('[data-read]'); if (c) { readNote(c); return; } if (!e.target.closest('.nw-card, .nw-all-h')) close(); });
    m.addEventListener('keydown', e => { const c = e.target.closest('[data-read]'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); readNote(c); } });
    addEventListener('keydown', e => { if (e.key === 'Escape' && !nwRead.classList.contains('open')) close(); }, true);
  })();
  $('#nwClose').addEventListener('click', closeNotes);
  $('#nwHome').addEventListener('click', () => { closeNotes(); if (lenis) lenis.scrollTo(0, { duration: reduce ? 0 : 1.6 }); else scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });
  nwModal.addEventListener('click', e => { if (e.target === nwModal) closeNotes(); });
  addEventListener('keydown', e => { if (e.key === 'Escape' && nwModal.classList.contains('open')) closeNotes(); });
  $('#nwShuffle').addEventListener('click', () => { nwPhoto = ''; nwSeed = Math.random().toString(36).slice(2, 9); drawAv(); });
  $('#nwClear').addEventListener('click', () => { nwPhoto = ''; $('#nwPhoto').value = ''; drawAv(); });
  $('#nwNote').addEventListener('input', e => { $('#nwCount').textContent = `${e.target.value.length} / 200`; });
  // where do you work: suggestions with logos, exact matches pick up the brand automatically
  const nwCo = $('#nwCo'), nwSug = $('#nwSug'), nwLg = $('#nwLg');
  let coList = null, coLoading = null, coBrand = null, sugAt = -1, sugItems = [];
  const loadCo = () => coLoading || (coLoading = fetch(`${SI}/_data/simple-icons.json`).then(r => r.json()).then(d => { coList = (d.icons || d).map(x => ({ t: x.title, s: x.slug || coSlug(x.title), h: x.hex, a: [].concat((x.aliases && x.aliases.aka) || []) })); }).catch(() => { coList = []; }));
  function setBrand(b) { coBrand = b; nwLg.innerHTML = b ? logoHTML(b.t, b, 'co').replace(/^<i class="co"/, '<i class="co"') : ''; nwLg.classList.toggle('on', !!b); nwCo.parentElement.classList.toggle('has', !!b); }
  function closeSug() { nwSug.hidden = true; nwCo.setAttribute('aria-expanded', 'false'); sugAt = -1; }
  function showSug() {
    const q = nwCo.value.trim().toLowerCase(); if (!coList || q.length < 1) { closeSug(); return; }
    const starts = [], has = [];
    for (const x of coList) { const t = x.t.toLowerCase(); if (t.startsWith(q) || x.a.some(a => a.toLowerCase().startsWith(q))) starts.push(x); else if (q.length > 2 && t.includes(q)) has.push(x); if (starts.length > 6) break; }
    sugItems = [...starts, ...has].slice(0, 6); sugAt = -1;
    if (!sugItems.length) { closeSug(); return; }
    nwSug.innerHTML = sugItems.map((x, i) => `<li role="option" id="nwSug${i}" data-i="${i}">${logoHTML(x.t, x)}<span>${esc(x.t)}</span></li>`).join('');
    nwSug.hidden = false; nwCo.setAttribute('aria-expanded', 'true');
  }
  function pickSug(i) { const x = sugItems[i]; if (!x) return; nwCo.value = x.t; setBrand(x); closeSug(); $('#nwRole').focus(); }
  nwCo.addEventListener('focus', () => { loadCo().then(() => { if (document.activeElement === nwCo) showSug(); }); });
  nwCo.addEventListener('input', () => { const v = nwCo.value.trim().toLowerCase(); const exact = coList && coList.find(x => x.t.toLowerCase() === v); setBrand(exact || null); if (coList) showSug(); else loadCo().then(showSug); });
  nwCo.addEventListener('keydown', e => { if (nwSug.hidden) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); sugAt = (sugAt + (e.key === 'ArrowDown' ? 1 : -1) + sugItems.length) % sugItems.length; $$('li', nwSug).forEach((li, i) => li.classList.toggle('on', i === sugAt)); nwCo.setAttribute('aria-activedescendant', 'nwSug' + sugAt); }
    else if (e.key === 'Enter' && sugAt >= 0) { e.preventDefault(); pickSug(sugAt); }
    else if (e.key === 'Escape') { e.stopPropagation(); closeSug(); } });
  nwSug.addEventListener('mousedown', e => { const li = e.target.closest('li'); if (li) { e.preventDefault(); pickSug(+li.dataset.i); } });
  nwCo.addEventListener('blur', () => setTimeout(closeSug, 120));
  $('#nwPhoto').addEventListener('change', e => {
    const f = e.target.files && e.target.files[0]; if (!f || !/^image\//.test(f.type)) return;
    const url = URL.createObjectURL(f), im = new Image();
    im.onload = () => { const S = 160, cv = document.createElement('canvas'); cv.width = cv.height = S; const g = cv.getContext('2d'), m = Math.min(im.width, im.height);
      g.drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, S, S); nwPhoto = cv.toDataURL('image/jpeg', .82); URL.revokeObjectURL(url); drawAv(); };
    im.onerror = () => { URL.revokeObjectURL(url); nwErr.textContent = 'That image didn’t load. Try another one.'; };
    im.src = url;
  });
  nwForm.addEventListener('submit', async e => {
    e.preventDefault();
    const name = $('#nwName').value.trim(), email = $('#nwEmail').value.trim(), note = $('#nwNote').value.trim();
    if (!name) { nwErr.textContent = 'Add your name.'; $('#nwName').focus(); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { nwErr.textContent = 'That email doesn’t look right.'; $('#nwEmail').focus(); return; }
    if (!note) { nwErr.textContent = 'Write a little something.'; $('#nwNote').focus(); return; }
    if (noteShort(note)) { nwErr.textContent = 'Write a little more, at least a couple of words.'; $('#nwNote').focus(); return; }
    if (junkText(note) || junkText(name) || junkText($('#nwCo').value) || junkText($('#nwRole').value)) { nwErr.textContent = 'That doesn’t look like real words. Try again?'; $('#nwNote').focus(); return; }
    const go = $('#nwGo'); go.disabled = true; nwErr.textContent = '';
    const company = $('#nwCo').value.trim().slice(0, 40), role = $('#nwRole').value.trim().slice(0, 40);
    // no logo picked? still try to recognise the company by name, alias or its Simple Icons slug
    if (company && !coBrand) { await loadCo(); const q = company.toLowerCase(), qs = coSlug(company);
      coBrand = (coList || []).find(x => x.t.toLowerCase() === q || x.s === qs || x.a.some(a => a.toLowerCase() === q)) || null;
      if (!coBrand) { const hit = (coList || []).filter(x => x.t.toLowerCase().startsWith(q)); if (q.length > 2 && hit.length === 1) coBrand = hit[0]; } }
    const brand = okBrand(coBrand);
    const body = { name: name.slice(0, 40), note: note.slice(0, 200), photo: nwPhoto, avatar: nwSeed, at: Date.now(), ...(company && { company }), ...(role && { role }), ...(company && brand && { brand }) };
    let saved = false;
    if (noteDb && noteCanWrite) {
      try { await noteDb.doc('notes/' + noteUid).set(body); try { await noteDb.doc('contacts/' + noteUid).set({ name: body.name, email, at: body.at }); } catch (_) {} freshId = noteUid; saved = true; }
      catch (err) { if (err && err.code === 'quota_exceeded') { nwErr.textContent = 'The wall is full right now. Try again later.'; go.disabled = false; return; } noteCanWrite = false; }
    }
    if (!saved && noteApi) {
      try {
        const r = await fetch('/api/notes', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, email }) });
        if (r.status === 429) { nwErr.textContent = 'You’ve pinned a few already. Try again in an hour.'; go.disabled = false; return; }
        if (r.status === 400) { nwErr.textContent = 'That doesn’t look like a real note. Try again?'; go.disabled = false; return; }
        if (r.ok) { const d = await r.json(); if (d && d.note) { wallNotes = [d.note, ...wallNotes.filter(n => n.id !== d.note.id)]; freshId = d.note.id; saved = true; } }
      } catch (_) {}
      // the live wall is there but this note didn't make it: say so, rather than pinning it only in this browser
      if (!saved) { nwErr.textContent = 'Couldn’t pin it right now. Try again in a minute.'; go.disabled = false; return; }
    }
    if (!saved) { const id = 'local-' + body.at; localNotes = [{ id, ...body }, ...localNotes].slice(0, 5); freshId = id; try { localStorage.setItem('vv-notes', JSON.stringify(localNotes)); } catch (_) {} }
    renderWall(); go.disabled = false; nwForm.reset(); setBrand(null); nwPhoto = ''; $('#nwCount').textContent = '0 / 200';
    $('#nwDoneT').textContent = 'Pinned, ' + name.split(/\s+/)[0] + '.'; nwForm.classList.add('done'); $('#nwDone').hidden = false; setTimeout(() => $('.nw-follow', nwForm).focus({ preventScroll: true }), 120);
  });



  /* ---------- browsers without text-wrap: pretty: glue the last two words of each line of copy ---------- */
  if (!(window.CSS && CSS.supports && CSS.supports('text-wrap', 'pretty'))) {
    const glue = root => root.querySelectorAll('p, li, figcaption, blockquote, small, h1, h2, h3, h4, h5').forEach(el => {
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); let last = null; for (let n; (n = w.nextNode());) if (n.textContent.trim()) last = n;
      if (last && /\S \S+\s*$/.test(last.textContent)) last.textContent = last.textContent.replace(/ (\S+\s*)$/, '\u00A0$1'); });
    glue(document); new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && glue(n)))).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- visitors: increments +1 on every page open (same or any device) ---------- */
  (() => {
    const el = document.getElementById('vc'); if (!el || !location.protocol.startsWith('http') || (window.claude && window.claude.use)) return;
    const MIN = 1, BASE = 229;
    let show = n => { if (!(n >= MIN)) return; const b = el.querySelector('b'), t0 = performance.now(), D = reduce ? 0 : 900;
      el.classList.add('in'); const tick = now => { const k = D ? Math.min(1, (now - t0) / D) : 1, e = 1 - Math.pow(1 - k, 3); const v = Math.round(n * e); b.textContent = innerWidth < 860 && v >= 1000 ? (Math.floor(v / 100) / 10).toFixed(1).replace(/\.0$/, '') + 'k' : v.toLocaleString('en-IN'); if (k < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); };
    // sits just left of the theme button (and of the music pill while it's showing), centred on the same row
    const tb = document.getElementById('themeBtn'), np = document.getElementById('np');
    const GAP = 16;
    const place = () => { const c = getComputedStyle(tb); let edge = parseFloat(c.right) + tb.offsetWidth;  // resting layout, not mid-animation
      if (np && !np.hidden && np.offsetWidth) { np.style.right = Math.round(edge + GAP) + 'px'; edge += GAP + np.offsetWidth; }
      el.style.height = tb.offsetHeight + 'px'; el.style.right = Math.round(edge + GAP) + 'px'; el.style.top = c.top;
      // if it would run into the avatar on the left, show just the number
      const logo = document.querySelector('.bar .logo'), lr = logo && logo.offsetWidth ? logo.getBoundingClientRect().right + 8 : 0;
      el.classList.remove('tight'); if (lr && el.getBoundingClientRect().left < lr) el.classList.add('tight'); };
    addEventListener('resize', place); addEventListener('themechange', () => setTimeout(place, 50));
    if (np) new MutationObserver(place).observe(np, { attributes: true, attributeFilter: ['hidden', 'class'] });
    if (document.fonts) document.fonts.ready.then(place);
    const show0 = show; show = n => { place(); show0(n); };
    const fallbackTick = () => { let n = BASE; try { n = Math.max(BASE, parseInt(localStorage.getItem('vv-visit-count') || String(BASE), 10) || BASE); n += 1; localStorage.setItem('vv-visit-count', String(n)); } catch (_) { n = BASE + 1; } show(n); };
    setTimeout(async () => { try {
      const r = await fetch('/api/visits', { method: 'POST', cache: 'no-store' }); if (!r.ok) { fallbackTick(); return; } const d = await r.json();
      if (d && typeof d.count === 'number') show(d.count); else fallbackTick(); } catch (_) { fallbackTick(); } }, 500);
  })();

  /* ---------- birds around the heading: a loose flock that wanders, flaps and glides ---------- */
  (() => {
    const box = $('#skyBirds'), copy = $('#heroCopy'); if (!box || reduce) return;
    const B = Array.from({ length: mobile ? 1 : 2 }, (_, i) => {
      const el = document.createElement('div'); el.className = 'sb'; const sz = (mobile ? 18 : 22) + Math.random() * 14; el.style.width = sz + 'px'; el.style.setProperty('--fl', (.32 + Math.random() * .26).toFixed(2) + 's');
      el.innerHTML = '<svg viewBox="0 0 24 12"><path class="w" d="M1 7Q6 1 12 7Q18 1 23 7"/></svg>'; box.appendChild(el);
      return { el, x: Math.random() * vw * .6, y: vh * (.05 + Math.random() * .3), a: Math.random() * Math.PI * 2, v: 34 + Math.random() * 26, t: Math.random() * 10, g: 0 };
    });
    let last = performance.now(), cr = copy.getBoundingClientRect();
    addEventListener('resize', () => { cr = copy.getBoundingClientRect(); }, { passive: true });
    (function fly(now) {
      const dt = Math.min(.05, (now - last) / 1000); last = now;
      if (!document.hidden && !picked && Y() < vh && !box.parentElement.classList.contains('still')) {
        const L = Math.max(0, cr.left - 60), R = Math.min(vw, cr.right + vw * .12), T = Math.max(20, cr.top - vh * .14), Bo = Math.min(vh * .62, cr.bottom + vh * .06);
        const cx = B.reduce((s, b) => s + b.x, 0) / B.length, cy = B.reduce((s, b) => s + b.y, 0) / B.length;
        B.forEach(b => {
          b.t += dt; let tx = Math.cos(b.a), ty = Math.sin(b.a);
          b.a += (Math.sin(b.t * .7 + b.v) * .9 + Math.sin(b.t * 1.9) * .4) * dt;
          const want = (dx, dy) => { const da = Math.atan2(dy, dx) - b.a; b.a += Math.atan2(Math.sin(da), Math.cos(da)) * dt * 1.4; };
          if (b.x < L || b.x > R || b.y < T || b.y > Bo) want((L + R) / 2 - b.x, (T + Bo) / 2 - b.y);
          else if (Math.hypot(cx - b.x, cy - b.y) > 90) want(cx - b.x, cy - b.y);
          if (b.g > 0) b.g -= dt; else if (Math.random() < dt * .4) b.g = 1.6 + Math.random() * 2;
          const sp = b.v * (b.g > 0 ? .85 : 1); b.x += Math.cos(b.a) * sp * dt; b.y += Math.sin(b.a) * sp * dt * .55;
          b.el.classList.toggle('glide', b.g > 0);
          const flip = Math.cos(b.a) < 0 ? -1 : 1, tilt = Math.sin(b.a) * 14 * flip;
          b.el.style.transform = `translate3d(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px, 0) scaleX(${flip}) rotate(${tilt.toFixed(1)}deg)`;
        });
      }
      requestAnimationFrame(fly);
    })(last);
  })();

  /* ---------- music on the hill: Vivek's track with smooth fade-in/out ---------- */
  (() => {
    const radio = $('#radio'), pinR = $('#radioPin'), np = $('#np'), lbl = $('.rpl', pinR);
    document.body.appendChild(np); // out of the top bar's layer, so it can sit above an open case study
    if (!radio || !pinR) return;
    const audio = new Audio('/v2/vivek/theme-song.mp3');
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;
    let on = false, fadeRaf = 0;
    const TARGET_VOL = .72;
    function fadeTo(target, ms, done) {
      cancelAnimationFrame(fadeRaf);
      const from = audio.volume, t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / Math.max(1, ms));
        audio.volume = Math.max(0, Math.min(1, from + (target - from) * k));
        if (k < 1) fadeRaf = requestAnimationFrame(step);
        else if (done) done();
      };
      fadeRaf = requestAnimationFrame(step);
    }
    function start() {
      on = true; ui();
      const p = audio.play();
      if (p && p.catch) p.catch(() => { on = false; ui(); });
      fadeTo(TARGET_VOL, 900);
    }
    function stop() {
      on = false; ui();
      fadeTo(0, 500, () => { if (!on) audio.pause(); });
    }
    function ui() {
      radio.classList.toggle('on', on); pinR.classList.toggle('on', on); pinR.setAttribute('aria-pressed', on); lbl.textContent = on ? 'Now playing' : 'Play some music';
      np.hidden = false; np.classList.toggle('paused', !on); np.setAttribute('aria-label', on ? 'Pause music' : 'Play music'); $('.np-t', np).textContent = on ? 'BGM' : 'Paused';
    }
    const toggle = e => { e && e.stopPropagation(); on ? stop() : start(); };
    pinR.addEventListener('click', toggle); np.addEventListener('click', toggle); radio.addEventListener('click', toggle);
  })();

  /* ---------- keycaps: they work on your keyboard too ---------- */
  const keysMat = $('#keysMat');
  addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea/i.test(document.activeElement.tagName)) return;
    const r = keysMat.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) return;
    const k = $(`.key[data-k="${e.key.toLowerCase()}"]`, keysMat); if (!k) return;
    k.classList.add('down'); setTimeout(() => { k.classList.remove('down'); k.target ? window.open(k.href, '_blank', 'noopener') : (location.href = k.href); }, 170);
  });

  /* ---------- nav ---------- */
  $$('[data-go]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); unfocus(); const id = a.dataset.go; goTo(id === 'top' ? 0 : id === 'work' ? top($('#boxTrack')) : top($('#' + id)) + (id === 'journey' ? 4 : 0)); }));

  /* ---------- loop ---------- */
  function layout() {
    vw = innerWidth; vh = innerHeight; mobile = vw < 860;
    navTops = []; navOn = undefined;
    layoutValley(); layoutStory(); layoutJourney(); layoutWork(); layoutBrand(); layoutStack(); layoutLL(); layoutProc(); layoutMisc(); boxScale(0);
    frameValley.lp = -1; frameJourney.settled = false;
  }
  let last = performance.now(), lastY = -1;
  // fold a finished scene down to one screen, keeping what's on screen exactly where it is
  function fold(k, el, ref, extra) {
    if (DONE[k] || el.getBoundingClientRect().bottom > vh + 2) return;
    const y = Y(), before = top(ref);
    el.style.height = '100vh'; el.style.height = '100svh'; if (extra) extra();
    DONE[k] = 1; const delta = before - top(ref);
    if (lenis) lenis.scrollTo(y - delta, { immediate: true, force: true }); else scrollTo(0, y - delta);
    layout();
  }
  function frame(t) {
    const dt = Math.min(.05, (t - last) / 1000); last = t;
    if (document.hidden || picked) { requestAnimationFrame(frame); return; }
    const y = Y();
    if (y < vTop + vRange + vh) frameValley(dt, 0);
    if (y > sTop - vh && y < sTop + sRange + vh) frameStory(y);
    if (y > jTop - vh && y < jTop + jRange + vh) frameJourney(dt, y);
    if (y > boxTrackTop - vh && y < boxTrackTop + boxTrackH + vh) frameWork(dt, y);
    if (y > bTop - vh && y < bTop + bRange + vh) frameBrand(dt, y);
    if (y > stTop - vh && y < stTop + Math.max(stRange, vh) + vh) frameStack(y);
    if (y > llTop - vh && y < llTop + llRange + vh) frameLL(y);
    if (y > pTop - vh * 1.2 && y < pTop + procH + vh) frameProc(y);
    frameMisc(y);
    requestAnimationFrame(frame);
  }
  let lt = 0;
  addEventListener('resize', () => { cancelAnimationFrame(lt); lt = requestAnimationFrame(layout); }, { passive: true });
  addEventListener('load', layout);
  document.fonts && document.fonts.ready.then(layout);
  layout(); requestAnimationFrame(frame);

  /* ---------- idle scroll cue ---------- */
  setTimeout(() => {
    const c = document.getElementById('cue');
    if (c && scrollY < 4 && !document.hidden) c.classList.add('idle');
  }, 4200);
})();
