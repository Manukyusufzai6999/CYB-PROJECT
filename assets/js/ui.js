/* =====================================================================
   SafeSight — Shared dashboard widgets
   ---------------------------------------------------------------------
   Any HTML element with  data-w="widgetName"  is filled in here.
   That is how 5 completely different designs share the same features:
   each design only decides WHERE widgets go and HOW they look (CSS).

   Widgets: lang, gauge, score, levelword, headline, subline, status,
            kpis, kpi, filters, alerts, actions, timeline, hourly,
            severity, categories, live, simulate, reset, analyzer,
            date, dnav
   Text:    any element with data-i18n="key" gets translated.
   ===================================================================== */
(function () {
  const SS = window.SS;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------- simple line icons (drawn by hand, no internet needed) ---------- */
  const ICON = {
    login:    '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    network:  '<path d="M2.5 9a14 14 0 0 1 19 0"/><path d="M5.5 12.5a9.5 9.5 0 0 1 13 0"/><path d="M8.8 16a5 5 0 0 1 6.4 0"/><path d="M12 19.5h.01"/>',
    malware:  '<rect x="8" y="7" width="8" height="13" rx="4"/><path d="M12 7V4M8 11H4M8 16H4M16 11h4M16 16h4M9.5 4.5 11 7M14.5 4.5 13 7"/>',
    vuln:     '<path d="M12 3l8 3v6c0 4.4-3.4 8.2-8 9-4.6-.8-8-4.6-8-9V6z"/><path d="M12 8v5M12 16.5h.01"/>',
    low:      '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.5 2.5L16 9.5"/>',
    medium:   '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V13M12 16.5h.01"/>',
    high:     '<path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.5h.01"/>',
    critical: '<path d="M8 3h8l5 5v8l-5 5H8l-5-5V8z"/><path d="M12 8v5M12 16.5h.01"/>',
    speak:    '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>',
    code:     '<path d="m8 7-5 5 5 5M16 7l5 5-5 5"/>',
    check:    '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    chevron:  '<path d="m6 9 6 6 6-6"/>',
    play:     '<path d="M7 5v14l12-7z"/>',
    pause:    '<path d="M8 5v14M16 5v14"/>',
    bolt:     '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    reset:    '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>',
    globe:    '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z"/>',
    home:     '<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',
    x:        '<path d="M6 6l12 12M18 6 6 18"/>',
    shield:   '<path d="M12 3l8 3v6c0 4.4-3.4 8.2-8 9-4.6-.8-8-4.6-8-9V6z"/>',
    wand:     '<path d="m4 20 11-11M14 4l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM19 11l.7 1.3 1.3.7-1.3.7L19 15l-.7-1.3-1.3-.7 1.3-.7z"/>'
  };
  const ico = (n) => `<i class="ico ico-${n}" aria-hidden="true"><svg viewBox="0 0 24 24">${ICON[n] || ''}</svg></i>`;

  const DESIGNS = [
    { id: 'harbor',     file: 'design-exploration/1-harbor.html',     name: 'Harbor' },
    { id: 'nightwatch', file: 'design-exploration/2-nightwatch.html', name: 'Nightwatch' },
    { id: 'signal',     file: 'design-exploration/3-signal.html',     name: 'Signal' },
    { id: 'daybook',    file: 'design-exploration/4-daybook.html',    name: 'Daybook' },
    { id: 'tiles',      file: 'design-exploration/5-tiles.html',      name: 'Tiles' },
    { id: 'aurora',     file: 'design-exploration/6-aurora.html',     name: 'Aurora' },
    { id: 'command',    file: 'design-exploration/7-command.html',    name: 'Cyber Command' },
    { id: 'pulse',      file: 'design-exploration/8-pulse.html',      name: 'Pulse' },
    { id: 'orbit',      file: 'design-exploration/9-orbit.html',      name: 'Orbit' },
    { id: 'guardian',   file: 'design-exploration/10-guardian.html',  name: 'Guardian' },
    { id: 'atlas',      file: 'designs/11-atlas.html',     name: 'Atlas' },
    { id: 'haven',      file: 'design-exploration/12-haven.html',     name: 'Haven' },
    { id: 'clarity',    file: 'design-exploration/13-clarity.html',   name: 'Clarity' }
  ];

  const SAMPLES = [
    { label: 'SSH log',      text: 'Nov 24 10:42:13 srv01 sshd[2213]: Failed password for root from 185.220.101.4 port 51544 ssh2 [repeated 47 times]' },
    { label: 'IDS alert',    text: '[1:2024218:3] ET EXPLOIT Possible ETERNALBLUE MS17-010 Echo Request {TCP} 91.240.118.172:50412 -> 192.168.1.10:445' },
    { label: 'Vuln scan',    text: 'VulnScan host=WS-RECEP-15 (192.168.1.15) CVE-2023-4863 CVSS:3.1/8.8 Heap buffer overflow in libwebp — Google Chrome 116.0.5845.96' },
    { label: 'Sysmon',       text: 'Sysmon EventID=11 Image=C:\\ProgramData\\svch0st.exe TargetFilename=*.locked rate=312/min total=540 Host=LT-ACC-23 (192.168.1.23)' }
  ];

  const LEVEL_COLOR = { safe: 'var(--good)', caution: 'var(--warn)', atRisk: 'var(--serious)', danger: 'var(--crit)' };
  const openIds = new Set(), rawIds = new Set();
  let analyzed = null, liveTimer = null, firstExpandDone = false;

  /* =================================================================
     Alert card — the heart of the human-centred design
     ================================================================= */
  function alertCard(ev, o = {}) {
    const h = SS.human(ev), m = SS.meta(ev);
    const isOpen = o.expanded || openIds.has(ev.id);
    const showRaw = rawIds.has(ev.id);
    const device = SS.deviceLabel(ev.p && ev.p.ip, SS.lang);
    return `
    <article class="alert sev-${m.sev}${ev.resolved ? ' is-resolved' : ''}${isOpen ? ' is-open' : ''}" data-id="${ev.id}">
      <header class="alert-head">
        <span class="sev-badge">${ico(m.sev)}${esc(SS.t('sev_' + m.sev))}</span>
        <span class="alert-cat">${ico(m.cat)}${esc(SS.t('cat_' + m.cat))}</span>
        ${o.preview ? '' : `<time class="alert-time" title="${new Date(ev.ts).toLocaleString()}">${esc(SS.ago(ev.ts))}</time>`}
      </header>
      <h3 class="alert-title">${esc(h.title)}</h3>
      <div class="alert-body">
        <section class="q q-what"><h4>${esc(SS.t('q_what'))}</h4><p>${esc(h.what)}</p></section>
        <div class="alert-more">
          <section class="q q-why"><h4>${esc(SS.t('q_why'))}</h4><p>${esc(h.why)}</p></section>
          <section class="q q-do"><h4>${esc(SS.t('q_do'))}</h4><ol>${h.do.map((d) => `<li>${esc(d)}</li>`).join('')}</ol></section>
        </div>
      </div>
      ${showRaw ? `<pre class="alert-raw" dir="ltr">${esc(ev.tech.raw)}</pre>` : ''}
      ${o.noActions ? '' : `<footer class="alert-actions">
        ${o.expanded ? '' : `<button class="btn btn-explain" data-act="toggle" data-id="${ev.id}">${ico('chevron')}${esc(SS.t(isOpen ? 'less' : 'explain'))}</button>`}
        <button class="btn btn-ghost" data-act="speak" data-id="${ev.id}">${ico('speak')}${esc(SS.t('readAloud'))}</button>
        <button class="btn btn-ghost" data-act="raw" data-id="${ev.id}">${ico('code')}${esc(SS.t('technical'))}</button>
        ${o.preview ? '' : `<button class="btn btn-resolve" data-act="resolve" data-id="${ev.id}">${ico('check')}${esc(SS.t(ev.resolved ? 'resolved' : 'resolve'))}</button>`}
      </footer>`}
      <span class="alert-device" hidden>${esc(device)}</span>
    </article>`;
  }

  /* =================================================================
     Widgets
     ================================================================= */
  const W = {
    lang(el) {
      const cur = SS.lang;
      el.innerHTML = `<label class="lang">${ico('globe')}<span class="sr">${esc(SS.t('language'))}</span>
        <select data-act="lang" aria-label="${esc(SS.t('language'))}">
          ${SS.I.langs.map((l) => `<option value="${l.code}"${l.code === cur ? ' selected' : ''}>${l.name}</option>`).join('')}
        </select></label>`;
    },

    gauge(el) {
      const { score, level } = SS.risk();
      const r = 80, cx = 100, cy = 100, a = Math.PI * (score / 100);
      const x = cx - r * Math.cos(a), y = cy - r * Math.sin(a);
      const arc = score > 0 ? `<path d="M20 100 A80 80 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)}" class="g-val" style="stroke:${LEVEL_COLOR[level]}"/>` : '';
      el.innerHTML = `<div class="gauge" role="img" aria-label="${esc(SS.t('riskScore'))}: ${score} ${esc(SS.t('outOf'))}">
        <svg viewBox="0 0 200 112" dir="ltr"><path d="M20 100 A80 80 0 0 1 180 100" class="g-track"/>${arc}</svg>
        <div class="gauge-text"><span class="gauge-num">${SS.num(score)}</span><span class="gauge-of">${esc(SS.t('outOf'))}</span></div>
        <div class="gauge-lvl lvl-${level}"><span class="lvl-dot"></span>${esc(SS.t('lvl_' + level))}</div>
      </div>`;
    },
    score(el) { el.textContent = SS.num(SS.risk().score); },
    levelword(el) { el.textContent = SS.t('lvl_' + SS.risk().level); },
    headline(el) { el.textContent = SS.t('hs_' + SS.risk().level); },
    subline(el) { el.textContent = SS.t('ss_' + SS.risk().level); },
    status(el) {
      const l = SS.risk().level;
      el.innerHTML = `<h2 class="status-head">${esc(SS.t('hs_' + l))}</h2><p class="status-sub">${esc(SS.t('ss_' + l))}</p>`;
    },
    date(el) {
      try { el.textContent = new Date().toLocaleDateString(SS.lang, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }); }
      catch (e) { el.textContent = new Date().toDateString(); }
    },

    kpis(el) {
      const c = SS.counts();
      const items = [['open', c.open, 'k_open'], ['urgent', c.urgent, 'k_critical'], ['resolved', c.resolved, 'k_resolved'], ['devices', c.devices, 'k_devices']];
      el.innerHTML = `<div class="kpis">${items.map(([k, v, l]) =>
        `<div class="kpi kpi-${k}"><span class="kpi-num">${SS.num(v)}</span><span class="kpi-lbl">${esc(SS.t(l))}</span></div>`).join('')}</div>`;
    },
    kpi(el) {
      const c = SS.counts(), k = el.dataset.k;
      const map = { open: ['open', 'k_open'], urgent: ['urgent', 'k_critical'], resolved: ['resolved', 'k_resolved'], devices: ['devices', 'k_devices'] };
      const [f, l] = map[k] || map.open;
      el.innerHTML = `<div class="kpi kpi-${k}"><span class="kpi-num">${SS.num(c[f])}</span><span class="kpi-lbl">${esc(SS.t(l))}</span></div>`;
    },

    filters(el) {
      const c = SS.counts();
      const cats = ['all'].concat(SS.CATS);
      el.innerHTML = `<div class="chips" role="tablist">${cats.map((k) => {
        const n = k === 'all' ? c.open : c.byCat[k];
        return `<button class="chip${SS.filter === k ? ' is-active' : ''}" role="tab" aria-selected="${SS.filter === k}" data-act="filter" data-cat="${k}">
          ${k === 'all' ? '' : ico(k)}<span>${esc(SS.t('cat_' + k))}</span><span class="chip-n">${SS.num(n)}</span></button>`;
      }).join('')}</div>`;
    },

    alerts(el) {
      let list = SS.events();
      if (SS.filter !== 'all') list = list.filter((e) => SS.meta(e).cat === SS.filter);
      let devChip = '';
      if (SS.deviceFilter) {
        list = list.filter((e) => e.p && e.p.ip === SS.deviceFilter);
        devChip = `<button class="chip is-active dev-filter" data-act="cleardev">${ico('x')}${esc(SS.t('showingDevice'))} ${esc(SS.deviceLabel(SS.deviceFilter, SS.lang))}</button>`;
      }
      if (el.dataset.show === 'open') list = list.filter((e) => !e.resolved);
      list = list.filter((e) => !e.resolved).concat(list.filter((e) => e.resolved));
      const limit = +el.dataset.limit || 50;
      list = list.slice(0, limit);
      if (el.dataset.expand === 'first' && !firstExpandDone && list[0] && !list[0].resolved) { openIds.add(list[0].id); firstExpandDone = true; }
      el.innerHTML = devChip + (list.length
        ? `<div class="alert-list">${list.map((e) => alertCard(e, { expanded: el.dataset.expand === 'all' })).join('')}</div>`
        : `<p class="empty">${ico('low')}${esc(SS.t('noAlerts'))}</p>`);
    },

    actions(el) {
      const ord = SS.SEV_ORDER;
      const seen = new Set();
      const list = SS.open().sort((a, b) => ord.indexOf(SS.meta(a).sev) - ord.indexOf(SS.meta(b).sev) || b.ts - a.ts)
        .filter((e) => { const k = SS.human(e).do[0]; if (seen.has(k)) return false; seen.add(k); return true; }) // no repeated steps
        .slice(0, +el.dataset.limit || 3);
      if (!list.length) { el.innerHTML = `<p class="empty">${ico('low')}${esc(SS.t('noActions'))}</p>`; return; }
      el.innerHTML = `<ol class="actions">${list.map((e, i) => {
        const h = SS.human(e), m = SS.meta(e);
        return `<li class="sev-${m.sev}"><button class="action-item" data-act="goto" data-id="${e.id}">
          <span class="action-step">${SS.num(i + 1)}</span>
          <span class="action-text"><strong>${esc(h.do[0])}</strong><small><span class="sev-dot"></span>${esc(h.title)}</small></span>
        </button></li>`;
      }).join('')}</ol>`;
    },

    timeline(el) {
      const list = SS.events().slice(0, +el.dataset.limit || 12);
      el.innerHTML = `<ol class="tl">${list.map((e) => {
        const h = SS.human(e), m = SS.meta(e);
        return `<li class="sev-${m.sev}${e.resolved ? ' is-resolved' : ''}">
          <time>${SS.clock(e.ts)}</time><span class="tl-dot">${e.resolved ? ico('check') : ''}</span>
          <button class="tl-body" data-act="goto" data-id="${e.id}"><strong>${esc(h.title)}</strong>
          <small>${esc(SS.deviceLabel(e.p.ip, SS.lang))} · ${esc(SS.t('sev_' + m.sev))}${e.resolved ? ' · ' + esc(SS.t('resolved')) : ''}</small></button>
        </li>`;
      }).join('')}</ol>`;
    },

    hourly(el) {
      const w = Math.max(260, el.clientWidth || 420), h = +el.dataset.height || 160;
      const padL = 26, padR = 6, padT = 12, padB = 24;
      const H = 3600e3, now = Date.now(), start = Math.floor(now / H) * H - 11 * H;
      const b = Array.from({ length: 12 }, (_, i) => ({ t: start + i * H, n: 0 }));
      SS.state.events.forEach((e) => { const i = Math.floor((e.ts - start) / H); if (i >= 0 && i < 12) b[i].n++; });
      const max = Math.max(4, ...b.map((x) => x.n)), top = Math.ceil(max / 2) * 2;
      const ih = h - padT - padB, cw = (w - padL - padR) / 12, bw = Math.min(26, cw * 0.6);
      const yOf = (v) => padT + ih - (v / top) * ih;
      let g = '';
      [0, top / 2, top].forEach((v) => {
        g += `<line x1="${padL}" x2="${w - padR}" y1="${yOf(v)}" y2="${yOf(v)}" class="c-grid${v === 0 ? ' c-base' : ''}"/>
              <text x="${padL - 8}" y="${yOf(v) + 4}" class="c-axis" text-anchor="end">${v}</text>`;
      });
      let bars = '';
      b.forEach((x, i) => {
        const bx = padL + i * cw + (cw - bw) / 2, bh = (x.n / top) * ih, by = padT + ih - bh, r = Math.min(4, bh, bw / 2);
        if (x.n > 0) bars += `<path class="c-bar" d="M${bx},${by + bh} V${by + r} Q${bx},${by} ${bx + r},${by} H${bx + bw - r} Q${bx + bw},${by} ${bx + bw},${by + r} V${by + bh} Z"/>`;
        if (i % 3 === 2 || i === 11) bars += `<text x="${bx + bw / 2}" y="${h - 6}" class="c-axis" text-anchor="middle">${SS.clock(x.t)}</text>`;
        bars += `<rect x="${padL + i * cw}" y="${padT}" width="${cw}" height="${ih}" class="c-hit" data-tip="${SS.clock(x.t)}–${SS.clock(x.t + H)} · ${x.n} ${esc(SS.t('alertsWord'))}"/>`;
      });
      el.innerHTML = `<svg class="chart" viewBox="0 0 ${w} ${h}" width="100%" height="${h}" dir="ltr" role="img" aria-label="${esc(SS.t('ch_hourly'))}">${g}${bars}</svg>`;
    },

    severity(el) {
      const c = SS.counts().bySev, max = Math.max(1, ...Object.values(c));
      el.innerHTML = `<div class="bars">${SS.SEV_ORDER.map((s) => `
        <div class="bar-row sev-${s}" data-tip="${esc(SS.t('sev_' + s))}: ${c[s]}">
          <span class="bar-lbl">${ico(s)}${esc(SS.t('sev_' + s))}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${(c[s] / max) * 100}%"></span></span>
          <span class="bar-n">${SS.num(c[s])}</span>
        </div>`).join('')}</div>`;
    },
    categories(el) {
      const c = SS.counts().byCat, max = Math.max(1, ...Object.values(c));
      el.innerHTML = `<div class="bars bars-cat">${SS.CATS.map((k) => `
        <div class="bar-row" data-tip="${esc(SS.t('cat_' + k))}: ${c[k]}">
          <span class="bar-lbl">${ico(k)}${esc(SS.t('cat_' + k))}</span>
          <span class="bar-track"><span class="bar-fill" style="width:${(c[k] / max) * 100}%"></span></span>
          <span class="bar-n">${SS.num(c[k])}</span>
        </div>`).join('')}</div>`;
    },

    live(el) {
      el.innerHTML = `<button class="btn btn-live${liveTimer ? ' is-on' : ''}" data-act="live">${ico(liveTimer ? 'pause' : 'play')}
        <span>${esc(SS.t(liveTimer ? 'liveOn' : 'liveOff'))}</span>${liveTimer ? '<span class="live-dot"></span>' : ''}</button>`;
    },
    simulate(el) { el.innerHTML = `<button class="btn btn-attack" data-act="simulate">${ico('bolt')}<span>${esc(SS.t('simulate'))}</span></button>`; },
    reset(el) { el.innerHTML = `<button class="btn btn-ghost" data-act="reset">${ico('reset')}<span>${esc(SS.t('reset'))}</span></button>`; },

    analyzer(el) {
      if (!el.dataset.ready) {
        el.dataset.ready = '1';
        el.innerHTML = `<div class="an">
          <p class="an-hint"></p>
          <textarea class="an-input" dir="ltr" rows="3" spellcheck="false" placeholder="e.g. sshd: Failed password for root from 185.220.101.4 ..."></textarea>
          <div class="an-row"><button class="btn btn-primary an-btn" data-act="analyze">${ico('wand')}<span></span></button>
          <span class="an-samples"><span class="an-samples-lbl"></span>${SAMPLES.map((s, i) => `<button class="chip chip-sm" data-act="sample" data-i="${i}">${esc(s.label)}</button>`).join('')}</span></div>
          <div class="an-result" aria-live="polite"></div></div>`;
      }
      el.querySelector('.an-hint').textContent = SS.t('an_hint');
      el.querySelector('.an-btn span').textContent = SS.t('an_btn');
      el.querySelector('.an-samples-lbl').textContent = SS.t('an_samples');
      const out = el.querySelector('.an-result');
      if (analyzed === false) out.innerHTML = `<p class="an-unknown">${ico('medium')}${esc(SS.t('an_unknown'))}</p>`;
      else if (analyzed) out.innerHTML = alertCard(analyzed, { expanded: true, preview: true });
      else out.innerHTML = '';
    },

    dnav(el) {
      const base = el.dataset.base || '';
      const cur = document.body.dataset.design;
      el.innerHTML = `<nav class="dnav" aria-label="${esc(SS.t('designs'))}">
        <a href="${base}index.html" title="${esc(SS.t('designs'))}">${ico('home')}</a>
        ${DESIGNS.map((d, i) => `<a href="${base}${d.file}" class="${d.id === cur ? 'is-cur' : ''}" title="${d.name}">${i + 1}</a>`).join('')}
        <a href="${base}technical.html" class="${cur === 'technical' ? 'is-cur' : ''}" title="${esc(SS.t('techView'))}">${ico('code')}</a>
        <a href="${base}study.html" title="${esc(SS.t('study'))}">${ico('check')}</a>
      </nav>`;
    }
  };

  /* =================================================================
     Render everything on the page
     ================================================================= */
  function render() {
    document.body.dataset.level = SS.risk().level;
    document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = SS.t(el.dataset.i18n); });
    document.querySelectorAll('[data-w]').forEach((el) => { const f = W[el.dataset.w]; if (f) f(el); });
  }

  /* ---------- tooltip ---------- */
  const tip = document.createElement('div'); tip.id = 'ss-tip'; tip.setAttribute('role', 'tooltip');
  document.addEventListener('mouseover', (e) => { const t = e.target.closest('[data-tip]'); if (t) { tip.textContent = t.dataset.tip; tip.classList.add('on'); } });
  document.addEventListener('mouseout', (e) => { if (e.target.closest('[data-tip]')) tip.classList.remove('on'); });
  document.addEventListener('mousemove', (e) => { if (tip.classList.contains('on')) { tip.style.left = e.clientX + 14 + 'px'; tip.style.top = e.clientY + 14 + 'px'; } });

  /* ---------- toasts (pop-up for new alerts) ---------- */
  function toast(html, cls, id) {
    let box = document.getElementById('ss-toasts');
    if (!box) { box = document.createElement('div'); box.id = 'ss-toasts'; document.body.appendChild(box); }
    const t = document.createElement('button');
    t.className = 'toast ' + (cls || '');
    if (id) { t.dataset.act = 'goto'; t.dataset.id = id; }
    t.innerHTML = html;
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 400); }, 5500);
  }
  function toastEvent(ev) {
    if (SS.settings && SS.settings.popups === false) return; // user turned pop-ups off in Settings
    const m = SS.meta(ev), h = SS.human(ev);
    toast(`<span class="toast-k">${ico(m.sev)}${esc(SS.t('newAlert'))} · ${esc(SS.t('sev_' + m.sev))}</span><strong>${esc(h.title)}</strong>`, 'sev-' + m.sev, ev.id);
  }

  /* ---------- read aloud (Web Speech API) ----------
     Picks the best voice for the chosen language. Microsoft Edge has natural voices
     for Urdu (ur-PK), Arabic, Hindi, Spanish and French; Chrome only has some of them. */
  const hasSpeech = 'speechSynthesis' in window;
  let VOICES = [];
  function loadVoices() { if (hasSpeech) VOICES = speechSynthesis.getVoices(); return VOICES; }
  if (hasSpeech) speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); render(); });
  function voiceFor(meta) {
    const list = VOICES.length ? VOICES : loadVoices();
    const norm = (v) => v.lang.replace('_', '-').toLowerCase();
    const cands = list.filter((v) => norm(v).split('-')[0] === meta.code);
    // prefer: exact country (ur-PK) > natural/neural voices > Google voices
    const score = (v) => (norm(v) === meta.speech.toLowerCase() ? 4 : 0) + (/natural|neural/i.test(v.name) ? 2 : 0) + (/google/i.test(v.name) ? 1 : 0);
    return cands.sort((a, b) => score(b) - score(a))[0] || null;
  }
  function speakText(parts) {
    if (!hasSpeech) { toast('Read aloud is not supported in this browser.'); return false; }
    speechSynthesis.cancel();
    const m = SS.langMeta(), v = voiceFor(m);
    if (!v && m.code !== 'en') { toast(esc(SS.t('voiceMissing', { l: m.name }))); return false; }
    const rate = SS.settings && SS.settings.voice === 'slow' ? 0.8 : 1;
    // speak sentence by sentence (long texts can stop half-way in some browsers)
    parts.join('\n').split(/(?<=[.!?؟۔।])\s+|\n/).map((s) => s.trim()).filter(Boolean).forEach((s) => {
      const u = new SpeechSynthesisUtterance(s);
      u.lang = v ? v.lang : m.speech; if (v) u.voice = v; u.rate = rate;
      speechSynthesis.speak(u);
    });
    return true;
  }
  function speak(ev) {
    const h = SS.human(ev);
    speakText([h.title, SS.t('q_what'), h.what, SS.t('q_why'), h.why, SS.t('q_do')].concat(h.do));
  }

  const findEv = (id) => (id === 'preview' ? analyzed : SS.state.events.find((e) => e.id === id));

  function goTo(id) {
    SS.filter = 'all'; openIds.add(id); render();
    const card = document.querySelector(`[data-w="alerts"] .alert[data-id="${id}"]`);
    if (card) { card.scrollIntoView({ behavior: 'smooth', block: 'center' }); card.classList.add('flash'); setTimeout(() => card.classList.remove('flash'), 1600); }
  }

  /* ---------- live demo + attack simulation ---------- */
  function addLive(type, p) { const ev = SS.D.makeEvent(type, p); SS.add(ev); toastEvent(ev); return ev; }
  function toggleLive() {
    if (liveTimer) { clearInterval(liveTimer); liveTimer = null; }
    else { addLive(SS.D.randomType()); liveTimer = setInterval(() => addLive(SS.D.randomType()), 6000); }
    render();
  }
  function simulateAttack() {
    const ip = '192.168.1.23';
    addLive('brute_force', { ip, count: 230 });
    setTimeout(() => addLive('login_new_location', { ip, place: 'Lagos, Nigeria' }), 2200);
    setTimeout(() => addLive('ransomware', { ip, count: 540 }), 4400);
  }

  /* ---------- one click handler for the whole page ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b || b.tagName === 'SELECT') return;
    const id = b.dataset.id, ev = id && findEv(id);
    switch (b.dataset.act) {
      case 'toggle': openIds.has(id) ? openIds.delete(id) : openIds.add(id); render(); break;
      case 'raw': rawIds.has(id) ? rawIds.delete(id) : rawIds.add(id); render(); break;
      case 'speak': if (ev) speak(ev); break;
      case 'resolve': if (ev) SS.resolve(id, !ev.resolved); break;
      case 'filter': SS.filter = b.dataset.cat; render(); break;
      case 'goto': goTo(id); break;
      case 'live': toggleLive(); break;
      case 'simulate': simulateAttack(); break;
      case 'reset': openIds.clear(); rawIds.clear(); firstExpandDone = false; SS.reset(); break;
      case 'sample': {
        const box = b.closest('.an'); box.querySelector('.an-input').value = SAMPLES[+b.dataset.i].text;
        analyzed = SS.analyze(SAMPLES[+b.dataset.i].text) || false; render(); break;
      }
      case 'analyze': {
        const txt = b.closest('.an').querySelector('.an-input').value;
        analyzed = txt.trim() ? (SS.analyze(txt) || false) : null; render(); break;
      }
      case 'cleardev': SS.deviceFilter = null; render(); break;
      default: if (SS.ui.acts[b.dataset.act]) SS.ui.acts[b.dataset.act](b, ev, e);
    }
  });
  document.addEventListener('change', (e) => { if (e.target.matches('select[data-act="lang"]')) SS.setLang(e.target.value); });

  let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(render, 150); });
  setInterval(render, 60000); // refresh "5 min ago" labels
  loadVoices();

  SS.on(render);
  SS.ui = { alertCard, render, ico, esc, toast, toastEvent, DESIGNS, ICON, W, acts: {}, goTo, openIds, voiceFor, speakText };
  document.addEventListener('DOMContentLoaded', () => { document.body.appendChild(tip); render(); });
})();
