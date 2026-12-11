// Full-window BC timeline. Labels stay a constant size and are placed again
// on each zoom so the angled tags do not cover one another.
(function () {
  const data = JSON.parse(document.getElementById('dos-data').textContent);
  const stage = document.getElementById('stage');
  const world = document.getElementById('world');
  const svg = document.getElementById('svg');
  const tags = document.getElementById('tags');
  const readout = document.getElementById('readout');
  const ANGLE = 36;

  const years = data.marks.flatMap((m) => [m.start, m.end]);
  const maxBC = Math.max(...years) + 40;
  const minBC = Math.min(...years) - 40;
  const leftPad = 36;
  const rightPad = 220;

  let scale = 4;
  let minScale = 0.35;
  let camX = 0;
  let camY = 0;
  let worldW = 0;
  let worldH = 0;
  let axisY = 0;
  let placed = [];
  let bars = [];
  let drag = null;
  const pointers = new Map();
  let pinch = null;
  let textScale = 1;
  const TEXT_STEPS = [0.8, 0.9, 1, 1.15, 1.3, 1.5, 1.75, 2];

  function xOf(bc) {
    return leftPad + (maxBC - bc) * scale;
  }
  function bcOf(worldX) {
    return maxBC - (worldX - leftPad) / scale;
  }
  function fmt(bc) {
    const hi = Math.max(...years);
    const lo = Math.min(...years);
    const n = Math.round(Math.min(hi, Math.max(lo, bc)));
    return n + ' BC';
  }
  function shownPhrase(phrases) {
    const joined = phrases.join(' · ');
    return joined.length <= 42 ? joined : phrases[0];
  }
  function rot(x, y, w, h, deg) {
    const rad = (deg * Math.PI) / 180;
    const c = Math.cos(rad);
    const s = Math.sin(rad);
    return [[0, -h / 2], [w, -h / 2], [w, h / 2], [0, h / 2]].map(([px, py]) => [
      x + px * c - py * s,
      y + px * s + py * c,
    ]);
  }
  function overlap(a, b, pad) {
    const polys = [a, b];
    for (let p = 0; p < 2; p++) {
      const poly = polys[p];
      for (let i = 0; i < poly.length; i++) {
        const [x1, y1] = poly[i];
        const [x2, y2] = poly[(i + 1) % poly.length];
        const ex = x2 - x1;
        const ey = y2 - y1;
        const len = Math.hypot(ex, ey) || 1;
        const ax = -ey / len;
        const ay = ex / len;
        let a0 = Infinity;
        let a1 = -Infinity;
        let b0 = Infinity;
        let b1 = -Infinity;
        for (const [x, y] of a) {
          const t = x * ax + y * ay;
          if (t < a0) a0 = t;
          if (t > a1) a1 = t;
        }
        for (const [x, y] of b) {
          const t = x * ax + y * ay;
          if (t < b0) b0 = t;
          if (t > b1) b1 = t;
        }
        if (a1 + pad <= b0 || b1 + pad <= a0) return false;
      }
    }
    return true;
  }

  function buildTags() {
    tags.replaceChildren();
    const frag = document.createDocumentFragment();
    for (const m of data.marks) {
      const a = document.createElement('a');
      a.className = 'dos-tag';
      a.href = m.href;
      a.dataset.kind = m.type;
      if (m.reported) a.dataset.reported = 'true';
      const bits = [m.type === 'event' ? 'Event' : 'Person', m.name, m.phrases.join('; '), m.cites.join('; ')];
      if (m.note) bits.push(m.note);
      a.setAttribute('aria-label', bits.join('. '));
      const shape = document.createElement('span');
      shape.className = 'dos-shape';
      shape.setAttribute('aria-hidden', 'true');
      const copy = document.createElement('span');
      copy.className = 'dos-copy';
      const name = document.createElement('span');
      name.className = 'dos-name';
      name.textContent = m.name;
      const date = document.createElement('span');
      date.className = 'dos-date';
      date.textContent = shownPhrase(m.phrases);
      copy.append(name, date);
      const metaBits = [];
      if (m.reported) metaBits.push('reported, not his date');
      if (metaBits.length) {
        const meta = document.createElement('span');
        meta.className = 'dos-meta';
        meta.textContent = metaBits.join(' · ');
        copy.append(meta);
      }
      a.append(shape, copy);
      a.title = [m.phrases.join(' · '), m.cites.join('; '), m.note].filter(Boolean).join(' — ');
      a.style.left = '-4000px';
      a.style.top = '0px';
      frag.append(a);
      m.el = a;
    }
    tags.append(frag);
  }

  function measure() {
    for (const m of data.marks) {
      m.w = m.el.offsetWidth;
      m.h = m.el.offsetHeight;
    }
  }

  function layoutBars() {
    const spans = [];
    const seen = new Map();
    for (const m of data.marks) {
      if (m.kind === 'point') continue;
      const key = [m.start, m.end, m.kind, m.reported ? 1 : 0].join('|');
      if (!seen.has(key)) {
        const bar = { start: m.start, end: m.end, kind: m.kind, reported: m.reported, key };
        seen.set(key, bar);
        spans.push(bar);
      }
      m.bar = seen.get(key);
    }
    spans.sort((a, b) => b.start - a.start || a.end - b.end);
    const lanes = [];
    for (const bar of spans) {
      let lane = 0;
      for (;;) {
        const used = lanes[lane] || [];
        const hit = used.some((o) => !(bar.end > o.start || bar.start < o.end));
        if (!hit) break;
        lane += 1;
      }
      (lanes[lane] || (lanes[lane] = [])).push(bar);
      bar.lane = lane;
    }
    for (const bar of spans) {
      const side = bar.lane % 2 === 0 ? -1 : 1;
      const slot = Math.floor(bar.lane / 2);
      bar.y = side * (32 + slot * 8);
      bar.side = side;
    }
    bars = spans;
    return 32 + Math.ceil(lanes.length / 2) * 8;
  }

  function layoutLabels(reach) {
    const base = reach + 20;
    placed = [];
    const onBar = new Map();
    for (const m of data.marks) {
      if (!m.bar) continue;
      const list = onBar.get(m.bar) || [];
      list.push(m);
      onBar.set(m.bar, list);
    }
    for (const [bar, list] of onBar) {
      list.sort((a, b) => a.name.localeCompare(b.name) || a.phrases[0].localeCompare(b.phrases[0]));
      const n = list.length;
      list.forEach((m, i) => {
        const t = n === 1 ? 0.5 : 0.14 + (0.72 * i) / (n - 1);
        m.anchor = bar.start + (bar.end - bar.start) * t;
      });
    }
    const order = data.marks
      .map((m, i) => ({ m, i, x: xOf(m.kind === 'point' ? m.year : m.anchor) }))
      .sort((a, b) => a.x - b.x || a.i - b.i);
    order.forEach((item, n) => { item.n = n; });
    for (const item of order) {
      const { m, x } = item;
      const prefer = m.bar ? m.bar.side : (item.n % 2 === 0 ? -1 : 1);
      let chosen = null;
      for (let step = 0; step < 70 && !chosen; step++) {
        for (const side of [prefer, -prefer]) {
          const y = side * (base + step * 8);
          const deg = side < 0 ? -ANGLE : ANGLE;
          const poly = rot(x, y, m.w, m.h, deg);
          const ys = poly.map((p) => p[1]);
          const minY = Math.min(...ys);
          const maxY = Math.max(...ys);
          if (minY < reach && maxY > -reach) continue;
          const pad = 8;
          const hit = placed.some((p) => overlap(poly, p.poly, pad));
          if (hit) continue;
          chosen = { x, y, deg, poly, minY, maxY, side };
          break;
        }
      }
      if (!chosen) {
        const y = prefer * (base + 60 * 8);
        const deg = prefer < 0 ? -ANGLE : ANGLE;
        const poly = rot(x, y, m.w, m.h, deg);
        chosen = { x, y, deg, poly, minY: Math.min(...poly.map((p) => p[1])), maxY: Math.max(...poly.map((p) => p[1])), side: prefer };
      }
      chosen.m = m;
      placed.push(chosen);
      m.place = chosen;
    }
  }

  function applyGeometry() {
    let minY = 0;
    let maxY = 0;
    for (const p of placed) {
      if (p.minY < minY) minY = p.minY;
      if (p.maxY > maxY) maxY = p.maxY;
    }
    for (const b of bars) {
      if (b.y - 4 < minY) minY = b.y - 4;
      if (b.y + 4 > maxY) maxY = b.y + 4;
    }
    const shift = 28 - minY;
    axisY = shift;
    worldH = Math.ceil(maxY + shift + 28);
    worldW = Math.ceil(leftPad + (maxBC - minBC) * scale + rightPad);
    world.style.width = worldW + 'px';
    world.style.height = worldH + 'px';
    for (const p of placed) {
      p.m.el.style.left = p.x + 'px';
      p.m.el.style.top = (p.y + shift - p.m.h / 2) + 'px';
      p.m.el.style.transform = 'rotate(' + p.deg + 'deg)';
    }
    draw(shift);
  }

  function svgEl(name, attrs) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', name);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
    return el;
  }

  function draw(shift) {
    svg.setAttribute('width', worldW);
    svg.setAttribute('height', worldH);
    svg.replaceChildren();
    const axis = axisY;
    svg.append(svgEl('line', { x1: 0, y1: axis, x2: worldW, y2: axis, stroke: '#d4af37', 'stroke-width': 1 * textScale }));
    const target = 92;
    const steps = [1, 2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000];
    const raw = target / scale;
    const step = steps.find((s) => s >= raw) || 1000;
    const first = Math.ceil(minBC / step) * step;
    for (let bc = first; bc <= maxBC; bc += step) {
      const x = xOf(bc);
      svg.append(svgEl('line', { x1: x, y1: axis - 5 * textScale, x2: x, y2: axis + 5 * textScale, stroke: '#c9a24a', 'stroke-width': 1 * textScale }));
      const label = svgEl('text', {
        x, y: axis + 8 + 8 * textScale, fill: '#c9a24a', 'font-size': 10 * textScale, 'font-family': 'Palatino, Georgia, serif',
        'font-weight': 400, 'text-anchor': 'middle', 'letter-spacing': '0.08em',
      });
      label.textContent = fmt(bc);
      svg.append(label);
      if (step >= 50) {
        const minor = step / 5;
        if (minor * scale >= 8) {
          for (let k = 1; k < 5; k++) {
            const mx = xOf(bc - k * minor);
            if (mx < leftPad || mx > worldW - rightPad + 40) continue;
            svg.append(svgEl('line', { x1: mx, y1: axis - 3 * textScale, x2: mx, y2: axis + 3 * textScale, stroke: 'rgba(201,162,74,0.4)', 'stroke-width': 1 * textScale }));
          }
        }
      }
    }
    for (const bar of bars) {
      const x1 = xOf(bar.start);
      const x2 = xOf(bar.end);
      const y = bar.y + shift;
      svg.append(svgEl('line', {
        x1, y1: y, x2, y2: y,
        stroke: bar.reported ? 'rgba(196,180,138,0.75)' : '#d4af37',
        'stroke-width': (bar.kind === 'century' ? 1.25 : 2.25) * textScale,
        'stroke-dasharray': bar.kind === 'century' || bar.reported ? (2 * textScale) + ' ' + (4 * textScale) : 'none',
        'stroke-linecap': 'round',
      }));
    }
    for (const p of placed) {
      const y0 = p.m.kind === 'point' ? axis : p.m.bar.y + shift;
      const leader = svgEl('line', {
        x1: p.x, y1: y0, x2: p.x, y2: p.y + shift,
        stroke: p.m.reported ? 'rgba(196,180,138,0.55)' : 'rgba(212,175,55,0.55)',
        'stroke-width': 1 * textScale,
        'stroke-dasharray': p.m.reported ? (1 * textScale) + ' ' + (3 * textScale) : 'none',
      });
      p.leader = leader;
      svg.append(leader);
      if (p.m.kind === 'point') {
        svg.append(svgEl('circle', {
          cx: p.x, cy: axis, r: (p.m.reported ? 2.2 : 2.6) * textScale,
          fill: 'none',
          stroke: p.m.reported ? '#c4b48a' : '#e4d7b0',
          'stroke-width': 1 * textScale,
          'stroke-dasharray': p.m.reported ? (1 * textScale) + ' ' + (2 * textScale) : 'none',
        }));
      }
    }
  }

  function layout() {
    world.style.width = '8000px';
    measure();
    const reach = layoutBars();
    layoutLabels(reach);
    applyGeometry();
  }

  function clampCam() {
    const viewW = stage.clientWidth;
    const viewH = stage.clientHeight;
    if (worldW <= viewW) camX = (worldW - viewW) / 2;
    else camX = Math.min(worldW - viewW, Math.max(0, camX));
    if (worldH <= viewH) camY = (worldH - viewH) / 2;
    else camY = Math.min(worldH - viewH, Math.max(0, camY));
  }

  function labelInside(el) {
    const sr = stage.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) return false;
    const iw = Math.min(r.right, sr.right) - Math.max(r.left, sr.left);
    const ih = Math.min(r.bottom, sr.bottom) - Math.max(r.top, sr.top);
    // Keep a tag drawn while any part of it is still on the page.
    return iw > 0 && ih > 0;
  }

  function fadeEdges() {
    for (const p of placed) {
      const on = labelInside(p.m.el);
      p.m.el.style.opacity = on ? '1' : '0';
      p.m.el.style.pointerEvents = on ? '' : 'none';
      if (on) p.m.el.removeAttribute('aria-hidden');
      else p.m.el.setAttribute('aria-hidden', 'true');
      if (p.leader) p.leader.style.display = on ? '' : 'none';
    }
  }

  function applyCam() {
    clampCam();
    world.style.transform = 'translate(' + (-camX) + 'px,' + (-camY) + 'px)';
    const left = bcOf(camX);
    const right = bcOf(camX + stage.clientWidth);
    readout.textContent = fmt(left) + ' – ' + fmt(right);
    fadeEdges();
  }

  function fitScale() {
    return Math.max(0.35, (stage.clientWidth - leftPad - rightPad) / (maxBC - minBC));
  }

  function zoomTo(next, anchorX) {
    const maxS = 32;
    next = Math.min(maxS, Math.max(minScale, next));
    if (Math.abs(next - scale) < 0.0001) return;
    const worldX = camX + anchorX;
    const bc = bcOf(worldX);
    scale = next;
    layout();
    camX = xOf(bc) - anchorX;
    applyCam();
  }

  function excursion() {
    let n = 0;
    for (const p of placed) n = Math.max(n, Math.abs(p.minY), Math.abs(p.maxY));
    return n;
  }

  function contentHeight() {
    let minY = 0;
    let maxY = 0;
    for (const p of placed) {
      if (p.minY < minY) minY = p.minY;
      if (p.maxY > maxY) maxY = p.maxY;
    }
    for (const b of bars) {
      if (b.y - 6 < minY) minY = b.y - 6;
      if (b.y + 6 > maxY) maxY = b.y + 6;
    }
    return maxY - minY + 64;
  }

  function fitsVertically() {
    return contentHeight() <= stage.clientHeight - 12;
  }

  function frameStart() {
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of placed) {
      for (const [x, y] of p.poly) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
    const top = Math.min(minY, 0) + axisY - 16;
    camX = Math.max(0, minX - 20);
    camY = top;
    applyCam();
  }

  function comfortable() {
    const minS = Math.min(fitScale(), 1.2);
    let lo = minS;
    let hi = 24;
    scale = hi;
    layout();
    if (!fitsVertically()) {
      minScale = scale;
      frameStart();
      return;
    }
    for (let i = 0; i < 11; i++) {
      scale = (lo + hi) / 2;
      layout();
      if (fitsVertically()) hi = scale;
      else lo = scale;
    }
    scale = hi;
    layout();
    minScale = scale;
    frameStart();
  }

  function fitAll() {
    comfortable();
  }

  stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left;
    if (e.ctrlKey || e.metaKey) {
      zoomTo(scale * (e.deltaY < 0 ? 1.12 : 1 / 1.12), x);
      return;
    }
    if (e.shiftKey) camY += e.deltaY;
    else camX += Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    applyCam();
  }, { passive: false });

  // Panning, clicking, and zooming on the stage must never select text or start a native drag.
  const DRAG_SLOP = 4; // px of travel before a press on a tag counts as a drag rather than a click
  let press = null; // { id, x, y, link, moved }
  let suppressClick = false;

  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    suppressClick = false;
    // For a mouse, this stops the browser from starting a text selection. Touch presses are left
    // alone, because WebKit drops the tap's click when a touch pointerdown is cancelled; CSS
    // user-select and touch-callout keep touch from selecting. Focus is kept for keyboard users:
    // a pressed tag keeps focus, and a press on the stage itself focuses the stage.
    if (e.pointerType === 'mouse' && e.cancelable) e.preventDefault();
    const link = e.target.closest('a');
    if (link) {
      if (document.activeElement !== link) link.focus({ preventScroll: true });
    } else if (document.activeElement !== stage) {
      stage.focus({ preventScroll: true });
    }
    if (!link) stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    stage.classList.add('is-drag');
    if (pointers.size === 2) {
      drag = null;
      if (press) press.moved = true;
      const pts = [...pointers.values()];
      pinch = { dist: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1, scale, mid: (pts[0].x + pts[1].x) / 2 };
    } else {
      press = { id: e.pointerId, x: e.clientX, y: e.clientY, link, moved: false };
      // A press on a tag pans only once it moves past DRAG_SLOP, so a plain click still opens the tag.
      drag = link ? null : { x: e.clientX, y: e.clientY, camX, camY };
    }
  });
  stage.addEventListener('pointermove', (e) => {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size >= 2 && pinch) {
      const pts = [...pointers.values()];
      const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y) || 1;
      const rect = stage.getBoundingClientRect();
      const mid = (pts[0].x + pts[1].x) / 2 - rect.left;
      zoomTo(pinch.scale * (dist / pinch.dist), mid);
      return;
    }
    if (press && press.link && !press.moved && press.id === e.pointerId) {
      if (Math.hypot(e.clientX - press.x, e.clientY - press.y) <= DRAG_SLOP) return;
      press.moved = true;
      drag = { x: press.x, y: press.y, camX, camY };
      try { press.link.setPointerCapture(e.pointerId); } catch { /* pointer already gone */ }
    }
    if (!drag) return;
    camX = drag.camX - (e.clientX - drag.x);
    camY = drag.camY - (e.clientY - drag.y);
    applyCam();
  });
  function endPointer(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) {
      if (press && press.link && press.moved && e.type === 'pointerup') suppressClick = true;
      press = null;
      drag = null;
      stage.classList.remove('is-drag');
    }
  }
  stage.addEventListener('pointerup', endPointer);
  stage.addEventListener('pointercancel', endPointer);
  // A drag that began on a tag must not open the tag when the button is released.
  stage.addEventListener('click', (e) => {
    if (!suppressClick) return;
    suppressClick = false;
    if (e.detail === 0) return; // keyboard activation (Enter) is never suppressed
    e.preventDefault();
    e.stopPropagation();
  }, true);
  stage.addEventListener('dragstart', (e) => e.preventDefault());
  stage.addEventListener('selectstart', (e) => e.preventDefault());
  stage.addEventListener('dblclick', (e) => {
    if (e.cancelable) e.preventDefault();
    const sel = window.getSelection();
    if (sel && sel.rangeCount && stage.contains(sel.anchorNode)) sel.removeAllRanges();
  });

  window.addEventListener('keydown', (e) => {
    if (e.target.closest('a, button, summary, details, input, textarea')) return;
    const step = Math.max(40, stage.clientWidth * 0.12);
    if (e.key === 'ArrowLeft') { camX -= step; applyCam(); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { camX += step; applyCam(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { camY -= step; applyCam(); e.preventDefault(); }
    else if (e.key === 'ArrowDown') { camY += step; applyCam(); e.preventDefault(); }
    else if (e.key === '+' || e.key === '=') { zoomTo(scale * 1.2, stage.clientWidth / 2); e.preventDefault(); }
    else if (e.key === '-' || e.key === '_') { zoomTo(scale / 1.2, stage.clientWidth / 2); e.preventDefault(); }
    else if (e.key === '0' || e.key === 'Home') { fitAll(); e.preventDefault(); }
  });

  document.getElementById('zoom-in').addEventListener('click', () => zoomTo(scale * 1.25, stage.clientWidth / 2));
  document.getElementById('zoom-out').addEventListener('click', () => zoomTo(scale / 1.25, stage.clientWidth / 2));
  document.getElementById('zoom-fit').addEventListener('click', fitAll);

  const sizeDown = document.getElementById('size-down');
  const sizeUp = document.getElementById('size-up');
  function applyTextScale(next) {
    const idx = TEXT_STEPS.indexOf(textScale);
    const target = TEXT_STEPS[Math.min(TEXT_STEPS.length - 1, Math.max(0, idx + next))];
    if (target === textScale) return;
    const leftBC = bcOf(camX);
    const axisScreen = axisY - camY;
    const oldMin = minScale;
    const atMin = Math.abs(scale - minScale) < 0.001;
    textScale = target;
    document.documentElement.style.setProperty('--ts', String(textScale));
    sizeDown.disabled = TEXT_STEPS.indexOf(textScale) === 0;
    sizeUp.disabled = TEXT_STEPS.indexOf(textScale) === TEXT_STEPS.length - 1;
    fitChrome();
    const keep = scale;
    measure();
    comfortable();
    if (!atMin && keep > minScale) {
      scale = keep;
    } else if (!atMin && keep <= minScale) {
      scale = minScale;
    }
    layout();
    camX = xOf(leftBC);
    camY = axisY - axisScreen;
    applyCam();
  }
  function fitChrome() {
    const bar = document.querySelector('.topbar').getBoundingClientRect();
    const dock = document.querySelector('.dock').getBoundingClientRect();
    stage.style.top = Math.ceil(bar.bottom + 6) + 'px';
    stage.style.bottom = Math.ceil(window.innerHeight - dock.top + 6) + 'px';
  }
  sizeDown.addEventListener('click', () => applyTextScale(-1));
  sizeUp.addEventListener('click', () => applyTextScale(1));

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { fitChrome(); comfortable(); }, 80);
  });

  buildTags();
  const start = () => { fitChrome(); measure(); comfortable(); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(start);
  else start();
})();
