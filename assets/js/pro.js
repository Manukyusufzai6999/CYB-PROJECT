/* =====================================================================
   SafeSight — PRO widgets (used by designs 6–10, usable in any design)
   ---------------------------------------------------------------------
   map        animated world map: where attacks come from
   network    clickable network map of the office devices
   devices    device health cards (click = show that device's alerts)
   ring       animated circular risk score
   donut      open alerts by seriousness
   heatmap    activity of the last 7 days × 24 hours
   posture    radar "security health check" + grade A–F
   sparks     KPI cards with mini trend lines  (data-only="0..3" for one card)
   ticker     scrolling live feed
   scan       "Run security scan" button with radar animation
   threatbar  4-step threat level meter
   tips       rotating security tips
   modules    the 4 protection modules (login, network, malware, updates)
   bell       notification bell with dropdown
   clock      live clock
   report     print / save as PDF
   ===================================================================== */
(function () {
  const SS = window.SS, U = SS.ui, W = U.W, esc = U.esc, ico = U.ico, D = SS.D;
  const t = (k, v) => SS.t(k, v), num = (n) => SS.num(n);

  Object.assign(U.ICON, {
    server:  '<rect x="4" y="4" width="16" height="7" rx="1.5"/><rect x="4" y="13" width="16" height="7" rx="1.5"/><path d="M8 7.5h.01M8 16.5h.01"/>',
    pc:      '<rect x="3" y="4" width="18" height="12" rx="1.5"/><path d="M8 20h8M12 16v4"/>',
    laptop:  '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/>',
    printer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="1.5"/><path d="M7 14h10v7H7z"/>',
    phone:   '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    router:  '<rect x="3" y="13" width="18" height="7" rx="1.5"/><path d="M7 16.5h.01M11 16.5h.01M8.5 9.5a5 5 0 0 1 7 0M6 7a8.5 8.5 0 0 1 12 0"/>',
    bell:    '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    cloud:   '<path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 9.5a4 4 0 0 1-.5 8.5z"/>',
    bulb:    '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    up:      '<path d="m6 15 6-6 6 6"/>',
    down:    '<path d="m6 9 6 6 6-6"/>',
    radar:   '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 12 18.5 5.5"/><circle cx="12" cy="12" r="1"/>',
    print:   '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="1.5"/><path d="M7 14h10v7H7z"/>',
    pin:     '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    lock2:   '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    clock:   '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
  });

  const SEVW = { critical: 55, high: 30, medium: 15, low: 8 };
  const SEV_COLOR = { low: 'var(--good)', medium: 'var(--warn)', high: 'var(--serious)', critical: 'var(--crit)' };
  const LVL_COLOR = { safe: 'var(--good)', caution: 'var(--warn)', atRisk: 'var(--serious)', danger: 'var(--crit)' };
  const rank = (s) => SS.SEV_ORDER.indexOf(s);
  const rerender = (name) => document.querySelectorAll(`[data-w="${name}"]`).forEach((el) => W[name](el));

  function countUp(node, from, to) {
    if (!node) return;
    if (from === to) { node.textContent = num(to); return; }
    const t0 = performance.now(), d = 800;
    (function step(now) {
      const k = Math.min(1, (now - t0) / d), e = 1 - Math.pow(1 - k, 3);
      node.textContent = num(Math.round(from + (to - from) * e));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- devices ---------- */
  function devList() {
    const list = D.DEVICES.map((d) => Object.assign({}, d));
    SS.open().forEach((e) => {
      if (e.type === 'new_device' && !list.find((d) => d.ip === e.p.ip)) list.push({ ip: e.p.ip, name: e.p.ip, kind: 'phone', unknown: true });
    });
    return list;
  }
  function devStats(ip) {
    const open = SS.open().filter((e) => e.p && e.p.ip === ip);
    let worst = null, pen = 0;
    open.forEach((e) => { const s = SS.meta(e).sev; pen += SEVW[s]; if (worst === null || rank(s) < rank(worst)) worst = s; });
    const health = Math.max(0, 100 - pen);
    return { open: open.length, worst, health, st: health >= 80 ? 'healthy' : health >= 50 ? 'watch' : 'risk' };
  }
  const devName = (d) => (d.unknown ? d.ip : SS.deviceLabel(d.ip, SS.lang));

  /* ---------- geography ---------- */
  function origin(ev) {
    if (ev.type === 'login_new_location') return D.PLACE_GEO[ev.p.place] || null;
    const ip = (ev.p && ev.p.src) || (ev.tech && ev.tech.src);
    return D.GEO[ip] || null;
  }
  function country(cc) { try { return new Intl.DisplayNames([SS.lang], { type: 'region' }).of(cc); } catch (e) { return cc; } }

  // Simplified continent outlines [lon, lat] — turned into a dotted world map
  const LAND = [
    [[-168,66],[-162,70],[-140,70],[-125,72],[-95,72],[-80,73],[-65,62],[-60,55],[-55,50],[-65,45],[-70,42],[-76,35],[-81,31],[-80,25],[-83,29],[-90,29],[-97,26],[-97,21],[-92,18],[-88,15],[-83,9],[-79,8],[-85,12],[-90,14],[-95,16],[-105,20],[-110,24],[-112,31],[-118,33],[-123,38],[-124,42],[-124,48],[-130,54],[-138,59],[-150,60],[-158,57],[-165,60]],
    [[-55,60],[-45,60],[-20,70],[-18,77],[-30,83],[-60,82],[-72,78],[-55,68]],
    [[-80,9],[-75,11],[-62,10],[-52,5],[-35,-5],[-35,-10],[-40,-22],[-48,-28],[-58,-38],[-65,-42],[-68,-52],[-72,-54],[-75,-48],[-73,-38],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0],[-78,7]],
    [[-10,36],[-9,43],[-2,44],[-4,48],[2,51],[5,53],[8,57],[5,62],[10,64],[15,68],[25,71],[30,70],[40,68],[45,62],[50,55],[45,45],[40,41],[28,41],[26,38],[22,37],[20,40],[15,40],[16,38],[12,44],[8,44],[3,43],[-1,37],[-6,36]],
    [[-5,50],[1,51],[2,53],[-2,56],[-3,58],[-6,58],[-5,55],[-3,54],[-5,52]],
    [[-10,52],[-6,52],[-6,55],[-9,55]],
    [[-17,21],[-16,12],[-13,8],[-8,4],[0,5],[9,4],[10,0],[13,-8],[12,-17],[15,-27],[18,-34],[22,-34],[28,-33],[33,-26],[35,-18],[40,-15],[40,-5],[44,0],[51,11],[44,11],[38,18],[35,24],[32,31],[25,32],[20,31],[11,33],[10,37],[0,36],[-6,36],[-10,30],[-13,27]],
    [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]],
    [[28,41],[36,36],[35,32],[34,28],[39,21],[43,13],[45,13],[52,16],[57,19],[59,22],[56,26],[51,24],[48,29],[50,30],[57,25],[62,25],[67,24],[70,21],[73,16],[77,8],[80,10],[80,15],[87,21],[92,22],[94,17],[97,16],[98,8],[100,4],[104,1],[103,8],[100,13],[105,9],[109,12],[108,16],[106,20],[110,21],[117,24],[121,30],[122,37],[118,38],[122,40],[126,38],[127,35],[129,35],[130,42],[135,44],[140,48],[141,53],[136,55],[143,59],[155,59],[163,62],[178,65],[180,69],[160,70],[140,72],[113,74],[105,78],[95,76],[80,73],[70,73],[60,70],[50,68],[45,62],[50,55],[45,45],[40,41]],
    [[130,31],[132,34],[135,34],[140,35],[141,38],[141,41],[140,42],[142,45],[145,44],[143,42],[140,40],[140,36],[136,33]],
    [[95,5],[98,4],[104,-2],[106,-6],[102,-4],[96,2]],
    [[109,1],[111,2],[117,7],[119,5],[116,-4],[111,-3]],
    [[105,-6],[114,-7],[114,-8],[106,-7]],
    [[131,-1],[141,-3],[150,-10],[143,-9],[138,-8],[132,-4]],
    [[120,18],[122,18],[126,7],[122,7]],
    [[114,-22],[122,-18],[130,-12],[137,-12],[136,-16],[141,-12],[146,-19],[153,-26],[151,-34],[146,-39],[140,-38],[135,-35],[129,-32],[115,-34],[113,-26]],
    [[172,-34],[178,-38],[174,-42],[168,-46],[166,-45],[172,-40]]
  ];
  const px = (lon) => (lon + 180) * 2, py = (lat) => (80 - lat) * 2;
  function inPoly(x, y, poly) {
    let c = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const [xi, yi] = poly[i], [xj, yj] = poly[j];
      if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  let DOTS = null;
  function dots() {
    if (DOTS) return DOTS;
    let s = '';
    for (let lat = 78; lat > -58; lat -= 3) for (let lon = -178; lon < 180; lon += 3)
      if (LAND.some((p) => inPoly(lon, lat, p))) s += `<circle cx="${px(lon)}" cy="${py(lat)}" r="1.2"/>`;
    return (DOTS = s);
  }

  /* =================================================================
     WIDGETS
     ================================================================= */
  W.map = function (el) {
    const groups = {};
    SS.events().forEach((e) => {
      const o = origin(e); if (!o) return;
      const g = groups[o.cc] || (groups[o.cc] = { cc: o.cc, lat: o.lat, lon: o.lon, n: 0, open: 0, worst: 'low' });
      g.n++; if (!e.resolved) g.open++;
      const s = SS.meta(e).sev; if (rank(s) < rank(g.worst)) g.worst = s;
    });
    const arr = Object.values(groups).sort((a, b) => b.n - a.n);
    const ox = px(D.OFFICE.lon), oy = py(D.OFFICE.lat);
    let arcs = '', marks = '';
    arr.forEach((g, i) => {
      const x = px(g.lon), y = py(g.lat), col = SEV_COLOR[g.worst];
      const mx = (x + ox) / 2, my = (y + oy) / 2 - Math.hypot(ox - x, oy - y) * 0.35;
      const d = `M${x.toFixed(1)},${y.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${ox},${oy}`;
      arcs += `<path class="m-arc${g.open ? ' is-open' : ''}" d="${d}" style="stroke:${col}"/>`;
      if (g.open) arcs += `<circle class="m-shot" r="2.8" style="fill:${col}"><animateMotion dur="${(2 + i * 0.4).toFixed(1)}s" repeatCount="indefinite" path="${d}"/></circle>`;
      marks += `<g class="m-src" data-tip="${esc(country(g.cc))} · ${g.n} ${esc(t('attacksWord'))}">
        <circle class="m-pulse" cx="${x}" cy="${y}" r="${5 + Math.min(g.n, 5)}" style="fill:${col}"/><circle class="m-dot" cx="${x}" cy="${y}" r="3.4" style="fill:${col}"/></g>`;
    });
    const office = `<g class="m-office" data-tip="${esc(t('office'))}"><circle class="m-pulse" cx="${ox}" cy="${oy}" r="11"/><circle class="m-home" cx="${ox}" cy="${oy}" r="5"/></g>`;
    const max = arr.length ? arr[0].n : 1;
    const rows = arr.slice(0, 5).map((g) => `<div class="ml-row sev-${g.worst}"><span class="ml-name"><span class="sev-dot"></span>${esc(country(g.cc))}</span>
      <span class="ml-bar"><span style="width:${(g.n / max) * 100}%"></span></span><b>${num(g.n)}</b></div>`).join('');
    el.innerHTML = `<div class="map${el.dataset.legend === 'side' ? ' map-side' : ''}${el.dataset.legend === 'none' ? ' map-nolegend' : ''}">
      <svg viewBox="0 0 720 280" class="map-svg" dir="ltr" role="img" aria-label="${esc(t('ch_map'))}"><g class="m-land">${dots()}</g>${arcs}${marks}${office}</svg>
      <div class="map-legend"><h4>${esc(t('topSources'))}</h4>${rows || `<p class="empty">${esc(t('noOrigins'))}</p>`}
        <p class="ml-office">${ico('pin')}${esc(t('office'))}</p></div></div>`;
  };

  W.network = function (el) {
    const devs = devList(), router = devs.find((d) => d.kind === 'router'), others = devs.filter((d) => d !== router).slice(0, 8);
    const R = { x: 320, y: 150 }, I = { x: 320, y: 40 };
    const ext = SS.open().some((e) => origin(e));
    let links = `<path class="n-link n-ext${ext ? ' hot' : ''}" d="M${I.x},${I.y + 22} L${R.x},${R.y - 32}"/>`;
    if (ext) links += `<circle class="n-pkt bad" r="3.5"><animateMotion dur="1.6s" repeatCount="indefinite" path="M${I.x},${I.y + 22} L${R.x},${R.y - 32}"/></circle>`;
    let nodes = '';
    const node = (d, x, y, r) => {
      const s = devStats(d.ip), col = s.worst ? SEV_COLOR[s.worst] : 'var(--good)';
      return `<g class="n-node${s.worst ? ' has-alert' : ''}${SS.deviceFilter === d.ip ? ' is-sel' : ''}" transform="translate(${x},${y})" data-act="device" data-ip="${d.ip}"
        data-tip="${esc(devName(d))} · ${d.ip} · ${esc(t('k_open'))}: ${s.open}" style="--nc:${col}">
        ${s.worst ? `<circle class="n-halo" r="${r + 9}"/>` : ''}<circle class="n-bg" r="${r}"/><circle class="n-ring" r="${r}"/>
        <svg x="${-r * 0.5}" y="${-r * 0.5}" width="${r}" height="${r}" viewBox="0 0 24 24" class="n-ico">${U.ICON[d.kind] || U.ICON.pc}</svg>
        ${s.open ? `<g transform="translate(${r * 0.72},${-r * 0.72})"><circle class="n-badge" r="9"/><text class="n-badge-t" text-anchor="middle" dy="3.6">${s.open}</text></g>` : ''}
        <text class="n-lbl" y="${r + 18}" text-anchor="middle">${esc(devName(d))}</text></g>`;
    };
    others.forEach((d, i) => {
      const tt = others.length === 1 ? 0.5 : i / (others.length - 1);
      const x = 60 + tt * 520, y = 236 + Math.sin(tt * Math.PI) * 52;
      const s = devStats(d.ip), path = `M${R.x},${R.y} Q${x},${R.y + 24} ${x},${y}`;
      links += `<path class="n-link${s.worst ? ' hot' : ''}" d="${path}" style="${s.worst ? 'stroke:' + SEV_COLOR[s.worst] : ''}"/>`;
      links += `<circle class="n-pkt${s.worst ? ' bad' : ''}" r="2.6" style="${s.worst ? 'fill:' + SEV_COLOR[s.worst] : ''}"><animateMotion dur="${(2.4 + i * 0.3).toFixed(1)}s" repeatCount="indefinite" path="${path}"/></circle>`;
      nodes += node(d, x, y, 24);
    });
    const internet = `<g class="n-node n-net" transform="translate(${I.x},${I.y})" data-tip="${esc(t('internet'))}"><circle class="n-bg" r="22"/><circle class="n-ring" r="22" style="stroke:var(--muted)"/>
      <svg x="-11" y="-11" width="22" height="22" viewBox="0 0 24 24" class="n-ico">${U.ICON.globe}</svg><text class="n-lbl" x="34" dy="4">${esc(t('internet'))}</text></g>`;
    el.innerHTML = `<svg viewBox="0 0 640 345" class="net" dir="ltr" role="img" aria-label="${esc(t('ch_network'))}">${links}${internet}${router ? node(router, R.x, R.y, 30) : ''}${nodes}</svg>`;
  };

  W.devices = function (el) {
    const C = 2 * Math.PI * 15;
    el.innerHTML = `<div class="devs">${devList().map((d) => {
      const s = devStats(d.ip);
      return `<button class="dev st-${s.st}${SS.deviceFilter === d.ip ? ' is-sel' : ''}" data-act="device" data-ip="${d.ip}">
        <span class="dev-ico">${ico(d.kind)}</span>
        <span class="dev-txt"><b>${esc(devName(d))}</b><small dir="ltr">${d.ip}</small></span>
        <span class="dev-ring"><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" class="dr-t"/><circle cx="18" cy="18" r="15" class="dr-v" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - s.health / 100)}" transform="rotate(-90 18 18)"/></svg><b>${num(s.health)}</b></span>
        <span class="dev-st"><span class="st-dot"></span>${esc(t('dev_' + s.st))}</span>
      </button>`;
    }).join('')}</div>`;
  };

  W.ring = function (el) {
    const { score, level } = SS.risk(), r = 54, C = 2 * Math.PI * r, prev = el._prev == null ? 0 : el._prev;
    el.innerHTML = `<div class="ring lvl-${level}"><svg viewBox="0 0 140 140" dir="ltr">
        <circle cx="70" cy="70" r="${r}" class="ring-track"/><circle cx="70" cy="70" r="${r + 10}" class="ring-ticks"/>
        <circle cx="70" cy="70" r="${r}" class="ring-val" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - score / 100)}" transform="rotate(-90 70 70)" style="stroke:${LVL_COLOR[level]};--from:${C * (1 - prev / 100)}"/></svg>
      <div class="ring-c"><b class="ring-num">${num(prev)}</b><span>${esc(t('outOf'))}</span><em><span class="lvl-dot" style="background:${LVL_COLOR[level]}"></span>${esc(t('lvl_' + level))}</em></div></div>`;
    countUp(el.querySelector('.ring-num'), prev, score);
    el._prev = score;
  };

  W.donut = function (el) {
    const c = SS.counts().bySev, total = Object.values(c).reduce((a, b) => a + b, 0), r = 42, C = 2 * Math.PI * r;
    const used = SS.SEV_ORDER.filter((s) => c[s]).length;
    let off = 0, segs = '';
    SS.SEV_ORDER.forEach((s) => {
      if (!c[s]) return;
      const len = (C * c[s]) / total, gap = used > 1 ? 3 : 0;
      segs += `<circle cx="60" cy="60" r="${r}" class="d-seg" style="stroke:${SEV_COLOR[s]}" stroke-dasharray="${Math.max(0, len - gap)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 60 60)" data-tip="${esc(t('sev_' + s))}: ${c[s]}"/>`;
      off += len;
    });
    el.innerHTML = `<div class="donut"><div class="donut-fig"><svg viewBox="0 0 120 120" dir="ltr"><circle cx="60" cy="60" r="${r}" class="d-track"/>${segs}</svg>
      <div class="donut-c"><b>${num(total)}</b><span>${esc(t('k_open'))}</span></div></div>
      <ul class="donut-leg">${SS.SEV_ORDER.map((s) => `<li class="sev-${s}"><span class="sev-dot"></span>${ico(s)}<span>${esc(t('sev_' + s))}</span><b>${num(c[s])}</b></li>`).join('')}</ul></div>`;
  };

  W.heatmap = function (el) {
    const now = new Date(), day = 864e5;
    const D0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - 6 * day;
    const g = [];
    for (let d = 0; d < 7; d++) {
      g[d] = [];
      const dd = new Date(D0 + d * day).getDate();
      for (let h = 0; h < 24; h++) {
        const future = d === 6 && h > now.getHours();
        const seed = Math.abs(Math.sin((dd * 7.13 + d) * 91.7 + h * 12.9898) * 43758.5453) % 1;
        const mult = h >= 8 && h <= 18 ? 1 : h >= 19 && h <= 22 ? 0.5 : 0.2;
        g[d][h] = future ? -1 : Math.round(seed * 5 * mult);
      }
    }
    SS.state.events.forEach((e) => {
      const d = Math.floor((e.ts - D0) / day), h = new Date(e.ts).getHours();
      if (d >= 0 && d < 7 && g[d][h] >= 0) g[d][h] += 2;
    });
    const max = Math.max(1, ...g.flat());
    let rows = '';
    g.forEach((row, d) => {
      let lbl; try { lbl = new Date(D0 + d * day).toLocaleDateString(SS.lang, { weekday: 'short' }); } catch (e) { lbl = ''; }
      rows += `<span class="hm-day">${esc(lbl)}</span>` + row.map((v, h) => {
        const lvl = v < 0 ? 'f' : v === 0 ? 0 : Math.ceil((v / max) * 4);
        return `<span class="hm-c hm-${lvl}"${v >= 0 ? ` data-tip="${esc(lbl)} ${String(h).padStart(2, '0')}:00 · ${v} ${esc(t('alertsWord'))}"` : ''}></span>`;
      }).join('');
    });
    const xl = Array.from({ length: 24 }, (_, h) => `<span>${h % 6 === 0 ? String(h).padStart(2, '0') : ''}</span>`).join('');
    el.innerHTML = `<div class="heat" dir="ltr"><div class="hm-grid">${rows}<span></span>${xl}</div>
      <div class="hm-leg"><span>0</span>${[0, 1, 2, 3, 4].map((l) => `<span class="hm-c hm-${l}"></span>`).join('')}<span>${max}</span></div></div>`;
  };

  const DIMS = [['p_passwords', ['brute_force', 'login_new_location']], ['p_updates', ['vuln_browser', 'missing_updates']],
    ['p_network', ['port_scan', 'smb_exposed', 'new_device']], ['p_antivirus', ['malware_quarantined', 'ransomware']], ['p_browsing', ['malicious_domain']]];
  function postureScores() {
    const open = SS.open();
    return DIMS.map(([k, types]) => ({ k, v: Math.max(10, 100 - open.filter((e) => types.includes(e.type)).reduce((s, e) => s + SEVW[SS.meta(e).sev], 0)) }));
  }
  W.posture = function (el) {
    const P = postureScores(), avg = Math.round(P.reduce((s, p) => s + p.v, 0) / P.length);
    const letter = avg >= 90 ? 'A' : avg >= 80 ? 'B' : avg >= 65 ? 'C' : avg >= 50 ? 'D' : 'F';
    const cx = 150, cy = 122, R = 86, ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / P.length;
    const pt = (i, f) => [cx + Math.cos(ang(i)) * R * f, cy + Math.sin(ang(i)) * R * f];
    const poly = (f) => P.map((_, i) => pt(i, f).map((n) => n.toFixed(1)).join(',')).join(' ');
    let svg = [0.25, 0.5, 0.75, 1].map((f) => `<polygon class="rd-grid" points="${poly(f)}"/>`).join('');
    svg += P.map((_, i) => { const [x, y] = pt(i, 1); return `<line class="rd-axis" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>`; }).join('');
    svg += `<polygon class="rd-area" points="${P.map((p, i) => pt(i, p.v / 100).map((n) => n.toFixed(1)).join(',')).join(' ')}"/>`;
    svg += P.map((p, i) => { const [x, y] = pt(i, p.v / 100); return `<circle class="rd-pt" cx="${x}" cy="${y}" r="4" data-tip="${esc(t(p.k))}: ${p.v}/100"/>`; }).join('');
    svg += P.map((p, i) => {
      const [x, y] = pt(i, 1.17), anchor = Math.abs(x - cx) < 12 ? 'middle' : x > cx ? 'start' : 'end';
      return `<text class="rd-lbl" x="${x}" y="${y + 4}" text-anchor="${anchor}">${esc(t(p.k))}</text><text class="rd-val" x="${x}" y="${y + 18}" text-anchor="${anchor}">${p.v}</text>`;
    }).join('');
    el.innerHTML = `<div class="posture"><svg viewBox="-70 0 440 250" class="radar" dir="ltr" role="img" aria-label="${esc(t('ch_posture'))}">${svg}</svg>
      <div class="grade g-${letter}"><b>${letter}</b><span>${esc(t('grade'))} · ${num(avg)}/100</span></div></div>`;
  };

  function hourly(fn, val) {
    const H = 3600e3, start = Math.floor(Date.now() / H) * H - 11 * H, b = new Array(12).fill(0);
    SS.state.events.forEach((e) => { if (fn && !fn(e)) return; const i = Math.floor((e.ts - start) / H); if (i >= 0 && i < 12) b[i] += val ? val(e) : 1; });
    return b;
  }
  function spark(series) {
    const w = 120, h = 34, max = Math.max(1, ...series), stp = w / (series.length - 1);
    const pts = series.map((v, i) => [i * stp, h - 3 - (v / max) * (h - 8)]);
    const line = pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');
    const last = pts[pts.length - 1];
    return `<svg class="sc-spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" dir="ltr"><polygon class="sp-area" points="0,${h} ${line} ${w},${h}"/>
      <polyline class="sp-line" points="${line}"/><circle class="sp-dot" cx="${last[0]}" cy="${last[1]}" r="2.6"/></svg>`;
  }
  W.sparks = function (el) {
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const devs = devList(), healthy = devs.filter((d) => devStats(d.ip).st === 'healthy').length;
    const cards = [
      { icon: 'high', label: t('alertsToday'), v: SS.state.events.filter((e) => e.ts >= today.getTime()).length, s: hourly() },
      { icon: 'critical', label: t('k_critical'), v: SS.counts().urgent, s: hourly((e) => ['critical', 'high'].includes(SS.meta(e).sev)) },
      { icon: 'lock2', label: t('blockedLogins'), v: SS.state.events.filter((e) => e.type === 'brute_force').reduce((s, e) => s + (e.p.count || 0), 0), s: hourly((e) => e.type === 'brute_force', (e) => e.p.count || 0) },
      { icon: 'shield', label: t('protectedDev'), v: healthy, of: devs.length, bar: devs.map((d) => devStats(d.ip).st) }
    ];
    const prev = el._prev || [];
    const only = el.dataset.only != null ? [+el.dataset.only] : [0, 1, 2, 3];
    el.innerHTML = `<div class="sparks">${only.map((i) => {
      const c = cards[i];
      let trend = '';
      if (c.s) {
        const a = c.s.slice(6).reduce((x, y) => x + y, 0), b = c.s.slice(0, 6).reduce((x, y) => x + y, 0);
        const pct = b ? Math.round(((a - b) / b) * 100) : a ? 100 : 0;
        trend = `<span class="sc-trend ${pct > 0 ? 'up' : pct < 0 ? 'down' : ''}">${ico(pct >= 0 ? 'up' : 'down')}<b dir="ltr">${pct > 0 ? '+' : ''}${pct}%</b> ${esc(t('vsPrev'))}</span>`;
      } else {
        trend = `<span class="sc-seg">${c.bar.map((s) => `<i class="st-${s}"></i>`).join('')}</span>`;
      }
      return `<div class="spark-card"><div class="sc-top"><span class="sc-ico">${ico(c.icon)}</span><span class="sc-lbl">${esc(c.label)}</span></div>
        <div class="sc-mid"><b class="sc-num" data-i="${i}">${num(prev[i] || 0)}</b>${c.of ? `<span class="sc-of">/ ${num(c.of)}</span>` : ''}${c.s ? spark(c.s) : ''}</div>${trend}</div>`;
    }).join('')}</div>`;
    only.forEach((i) => countUp(el.querySelector(`.sc-num[data-i="${i}"]`), prev[i] || 0, cards[i].v));
    el._prev = cards.map((c) => c.v);
  };

  W.ticker = function (el) {
    const list = SS.events().slice(0, 10);
    const items = list.map((e) => {
      const m = SS.meta(e);
      return `<span class="tk-item sev-${m.sev}"><span class="sev-dot"></span><time>${SS.clock(e.ts)}</time>${esc(SS.human(e).title)}<em>${esc(SS.deviceLabel(e.p.ip, SS.lang))}</em></span>`;
    }).join('');
    el.innerHTML = `<div class="ticker"><span class="tk-lbl"><span class="live-dot"></span>${esc(t('ch_feed'))}</span>
      <div class="tk-vp"><div class="tk-track" style="animation-duration:${Math.max(30, list.length * 6)}s">${items}${items}</div></div></div>`;
  };

  /* ---------- security scan ---------- */
  let scan = { running: false, pct: 0, done: false, last: null };
  const STEPS = ['scan1', 'scan2', 'scan3', 'scan4'];
  W.scan = function (el) {
    const live = el.querySelector('.scan.is-running');
    if (live && scan.running) { // update in place so the animation stays smooth
      live.querySelector('.scan-core b').textContent = Math.floor(scan.pct) + '%';
      live.querySelector('.scan-txt small').textContent = t(STEPS[Math.min(3, Math.floor(scan.pct / 25))]);
      live.querySelector('.scan-prog span').style.width = scan.pct + '%';
      return;
    }
    const n = SS.open().length;
    const sub = scan.running ? t(STEPS[0]) : scan.done ? `${n ? t('scanFound', { n: num(n) }) : t('scanClean')} · ${t('lastScan')}: ${SS.ago(scan.last)}` : t('scan1') + ' · ' + t('scan3') + ' · ' + t('scan4');
    el.innerHTML = `<div class="scan${scan.running ? ' is-running' : ''}${scan.done ? ' is-done' : ''}">
      <button class="scan-btn" data-act="scan" ${scan.running ? 'disabled' : ''} aria-label="${esc(t('scanBtn'))}">
        <span class="scan-rings"></span><span class="scan-sweep"></span>
        <span class="scan-core">${scan.running ? `<b>${Math.floor(scan.pct)}%</b>` : ico('radar')}</span></button>
      <div class="scan-txt"><b>${esc(scan.running ? t('scanning') : scan.done ? t('scanDone') : t('scanBtn'))}</b><small>${esc(sub)}</small>
        ${scan.running ? `<span class="scan-prog"><span style="width:${scan.pct}%"></span></span>` : ''}</div></div>`;
  };
  U.acts.scan = function () {
    if (scan.running) return;
    scan = { running: true, pct: 0, done: false, last: null };
    rerender('scan');
    const iv = setInterval(() => {
      scan.pct = Math.min(100, scan.pct + 1.4);
      if (scan.pct >= 100) {
        clearInterval(iv); scan.running = false; scan.done = true; scan.last = Date.now();
        if (Math.random() < 0.6) {
          const ev = D.makeEvent(['missing_updates', 'vuln_browser', 'new_device'][Math.floor(Math.random() * 3)]);
          SS.add(ev); U.toastEvent(ev);
        } else U.render();
        return;
      }
      rerender('scan');
    }, 70);
  };

  W.threatbar = function (el) {
    const { score, level } = SS.risk(), L = ['safe', 'caution', 'atRisk', 'danger'];
    el.innerHTML = `<div class="tbar"><div class="tbar-head"><span>${esc(t('threatLevel'))}</span><b>${esc(t('lvl_' + level))}</b></div>
      <div class="tbar-track">${L.map((l) => `<span class="tb-seg tb-${l}${l === level ? ' on' : ''}"></span>`).join('')}<span class="tb-mark" style="inset-inline-start:${score}%"></span></div>
      <div class="tbar-lbls">${L.map((l) => `<span${l === level ? ' class="on"' : ''}>${esc(t('lvl_' + l))}</span>`).join('')}</div></div>`;
  };

  let tipI = 0;
  W.tips = function (el) {
    el.innerHTML = `<div class="tips"><div class="tips-head">${ico('bulb')}<span>${esc(t('tipsTitle'))}</span><span class="tips-n">${tipI + 1}/5</span></div>
      <p class="tips-text">${esc(t('tip' + (tipI + 1)))}</p>
      <div class="tips-dots">${[0, 1, 2, 3, 4].map((i) => `<button class="tdot${i === tipI ? ' on' : ''}" data-act="tip" data-i="${i}" aria-label="${i + 1}"></button>`).join('')}</div></div>`;
  };
  U.acts.tip = (b) => { tipI = +b.dataset.i; rerender('tips'); };
  setInterval(() => { tipI = (tipI + 1) % 5; rerender('tips'); }, 9000);

  W.modules = function (el) {
    el.innerHTML = `<div class="mods">${SS.CATS.map((k) => {
      const open = SS.open().filter((e) => SS.meta(e).cat === k);
      let worst = null; open.forEach((e) => { const s = SS.meta(e).sev; if (worst === null || rank(s) < rank(worst)) worst = s; });
      return `<button class="mod ${open.length ? 'sev-' + worst + ' has-issues' : 'is-ok'}${SS.filter === k ? ' is-sel' : ''}" data-act="modfilter" data-cat="${k}">
        <span class="mod-ico">${ico(k)}</span><b>${esc(t('cat_' + k))}</b><small>${esc(t('mod_' + k + '_d'))}</small>
        <span class="mod-st">${open.length ? ico(worst) + esc(t('mod_issues', { n: num(open.length) })) : ico('check') + esc(t('mod_ok'))}</span></button>`;
    }).join('')}</div>`;
  };
  U.acts.modfilter = (b) => {
    SS.filter = SS.filter === b.dataset.cat ? 'all' : b.dataset.cat; SS.deviceFilter = null; U.render();
    const a = document.querySelector('[data-w="alerts"]'); if (a) a.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  U.acts.device = (b) => {
    const ip = b.dataset.ip; SS.deviceFilter = SS.deviceFilter === ip ? null : ip; SS.filter = 'all'; U.render();
    const a = document.querySelector('[data-w="alerts"]'); if (a && SS.deviceFilter) a.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  };

  /* ---------- bell ---------- */
  const seen = new Set(); let bellOpen = false, seenInit = false;
  W.bell = function (el) {
    if (!seenInit) { SS.state.events.forEach((e) => seen.add(e.id)); seenInit = true; }
    const unseen = SS.state.events.filter((e) => !seen.has(e.id)).length;
    el.innerHTML = `<div class="bell${bellOpen ? ' open' : ''}"><button class="bell-btn" data-act="bell" aria-label="${esc(t('notifications'))}">${ico('bell')}${unseen ? `<span class="bell-n">${unseen}</span>` : ''}</button>
      ${bellOpen ? `<div class="bell-menu"><h4>${esc(t('notifications'))}</h4>${SS.events().slice(0, 6).map((e) => {
        const m = SS.meta(e);
        return `<button class="bell-item sev-${m.sev}" data-act="goto" data-id="${e.id}"><span class="sev-dot"></span><span><b>${esc(SS.human(e).title)}</b><small>${esc(SS.ago(e.ts))} · ${esc(t('sev_' + m.sev))}</small></span></button>`;
      }).join('')}</div>` : ''}</div>`;
  };
  U.acts.bell = () => { bellOpen = !bellOpen; if (bellOpen) SS.state.events.forEach((e) => seen.add(e.id)); rerender('bell'); };
  document.addEventListener('click', (e) => {
    if (bellOpen && (!e.target.closest('.bell') || e.target.closest('.bell-item'))) { bellOpen = false; rerender('bell'); }
  });

  W.clock = function (el) { try { el.textContent = new Date().toLocaleTimeString(SS.lang, { hour: '2-digit', minute: '2-digit', second: '2-digit' }); } catch (e) { el.textContent = new Date().toLocaleTimeString(); } };
  setInterval(() => rerender('clock'), 1000);

  W.report = function (el) { el.innerHTML = `<button class="btn btn-ghost" data-act="report">${ico('print')}<span>${esc(t('report'))}</span></button>`; };
  U.acts.report = () => window.print();

  SS.pro = { devList, devStats, origin, postureScores };
})();
