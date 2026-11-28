/* =====================================================================
   SafeSight — Multi-page app layer (used by designs 11, 12, 13)
   ---------------------------------------------------------------------
   Adds the "real product" features on top of the dashboard widgets:
     • Hash router  (#/overview, #/alerts, #/devices, #/reports, #/settings)
     • Alerts table: search, filters, sorting, pagination, bulk actions
     • Alert detail panel (drawer): status workflow, notes, history
     • Undo for "resolve", CSV export (with formula-injection protection)
     • Devices page with rename, Reports page, Settings page (saved)
     • Activity log (audit trail), command palette (Ctrl+K), shortcuts
     • Sound for critical alerts (Web Audio API), session / sign out
   ===================================================================== */
(function () {
  const SS = window.SS, U = SS.ui, W = U.W, esc = U.esc, ico = U.ico, PRO = SS.pro;
  const t = (k, v) => SS.t(k, v), num = (n) => SS.num(n);
  const PAGE_LIST = ['overview', 'alerts', 'devices', 'reports', 'settings'];

  Object.assign(U.ICON, {
    search:   '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    gear:     '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.9 4.9 7 7M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    logout:   '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 17l5-5-5-5M15 12H3"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
    chart:    '<path d="M4 20V10M10 20V4M16 20v-7M2 20h20"/>',
    sun:      '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon:     '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    note:     '<path d="M5 4h10l4 4v12H5z"/><path d="M14 4v5h5M8 13h8M8 17h5"/>'
  });

  /* ---------------- 1. session (who is signed in) ---------------- */
  const readJSON = (store, k) => { try { return JSON.parse(store.getItem(k)); } catch (e) { return null; } };
  SS.session = readJSON(localStorage, 'ss_session') || readJSON(sessionStorage, 'ss_session');
  const userName = () => (SS.session ? SS.session.user : 'guest');

  /* ---------------- 2. settings (saved in localStorage) ---------------- */
  const DEFAULTS = { theme: 'light', text: 'normal', popups: true, sound: true, voice: 'normal' };
  SS.settings = Object.assign({}, DEFAULTS, readJSON(localStorage, 'ss_settings') || {});
  function applySettings() {
    document.documentElement.dataset.theme = SS.settings.theme;
    document.documentElement.dataset.text = SS.settings.text;
  }
  applySettings();
  function setSetting(k, v) {
    SS.settings[k] = v;
    localStorage.setItem('ss_settings', JSON.stringify(SS.settings));
    applySettings(); logAct('act_setting'); toastMsg(t('saved')); renderPage(); U.render();
  }

  /* ---------------- 3. status workflow, notes, activity log ---------------- */
  const ST_ORDER = ['new', 'progress', 'resolved'];
  const statusOf = (e) => e.status || (e.resolved ? 'resolved' : 'new');
  const findEv = (id) => SS.state.events.find((e) => e.id === id);
  function logAct(key, vars) {
    const s = SS.state; s.log = s.log || [];
    s.log.unshift({ ts: Date.now(), user: userName(), key, vars: vars || {} });
    s.log = s.log.slice(0, 150); SS.save();
  }
  function setStatus(id, st) {
    const e = findEv(id); if (!e) return null;
    const prev = statusOf(e); if (prev === st) return prev;
    e.status = st; e.resolved = st === 'resolved';
    (e.history = e.history || []).push({ ts: Date.now(), user: userName(), key: 'h_status', s: st });
    logAct('h_status', { s: st, id });
    SS.save(); SS.emit(); return prev;
  }
  function addNote(id, text) {
    const e = findEv(id); text = (text || '').trim(); if (!e || !text) return;
    (e.notes = e.notes || []).push({ ts: Date.now(), user: userName(), text: text.slice(0, 500) });
    (e.history = e.history || []).push({ ts: Date.now(), user: userName(), key: 'h_note' });
    logAct('act_note', { id }); drafts[id] = ''; SS.save(); SS.emit();
  }
  const logText = (l) => {
    let s = t(l.key, { s: l.key === 'h_status' ? t('st_' + l.vars.s) : l.vars.s });
    const e = l.vars.id && findEv(l.vars.id);
    if (e) s += ' — ' + SS.human(e).title;
    return s;
  };

  /* ---------------- small UI helpers ---------------- */
  const pill = (s) => `<span class="pill st-${s}"><span class="pill-dot"></span>${esc(t('st_' + s))}</span>`;
  const sevCell = (sev) => `<span class="sev-cell sev-${sev}">${ico(sev)}${esc(t('sev_' + sev))}</span>`;
  const fullTime = (ts) => { try { return new Date(ts).toLocaleString(SS.lang, { dateStyle: 'medium', timeStyle: 'short' }); } catch (e) { return new Date(ts).toLocaleString(); } };
  function toastBox() { let b = document.getElementById('ss-toasts'); if (!b) { b = document.createElement('div'); b.id = 'ss-toasts'; document.body.appendChild(b); } return b; }
  function toastMsg(msg, undoFn) {
    const el = document.createElement('div');
    el.className = 'toast toast-row'; el.setAttribute('role', 'status');
    el.innerHTML = `<span>${ico('check')} ${esc(msg)}</span>${undoFn ? `<button class="toast-btn">${esc(t('undo'))}</button>` : ''}`;
    if (undoFn) el.querySelector('button').onclick = () => { undoFn(); el.remove(); };
    toastBox().appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 400); }, undoFn ? 7000 : 3000);
  }
  function beep() { // two short tones, made with the Web Audio API (no sound file needed)
    try {
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      [[0, 880], [0.2, 660]].forEach(([d, f]) => {
        const o = ac.createOscillator(), g = ac.createGain(), s = ac.currentTime + d;
        o.frequency.value = f; g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.18, s + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.16);
        o.connect(g).connect(ac.destination); o.start(s); o.stop(s + 0.18);
      });
    } catch (e) { /* sound not available */ }
  }

  /* =================================================================
     ALERTS PAGE — table with search, filters, sort, pages, bulk actions
     ================================================================= */
  const TS = { q: '', sev: '', cat: '', st: '', dev: '', sort: 'ts', dir: -1, page: 1, sel: new Set() };
  const PER_PAGE = 10;
  function filtered() {
    const q = TS.q.trim().toLowerCase();
    const list = SS.state.events.filter((e) => {
      const m = SS.meta(e);
      if (TS.sev && m.sev !== TS.sev) return false;
      if (TS.cat && m.cat !== TS.cat) return false;
      if (TS.st && statusOf(e) !== TS.st) return false;
      if (TS.dev && e.p.ip !== TS.dev) return false;
      if (q) {
        const h = SS.human(e);
        const hay = [h.title, h.what, SS.deviceLabel(e.p.ip, SS.lang), e.p.ip, t('cat_' + m.cat), t('sev_' + m.sev), t('st_' + statusOf(e)), e.tech.raw].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const key = {
      sev: (e) => SS.SEV_ORDER.indexOf(SS.meta(e).sev), title: (e) => SS.human(e).title, cat: (e) => t('cat_' + SS.meta(e).cat),
      dev: (e) => SS.deviceLabel(e.p.ip, SS.lang), ts: (e) => e.ts, st: (e) => ST_ORDER.indexOf(statusOf(e))
    }[TS.sort];
    return list.sort((a, b) => { const x = key(a), y = key(b); return (typeof x === 'string' ? x.localeCompare(y, SS.lang) : x - y) * TS.dir; });
  }
  function alertRow(e) {
    const m = SS.meta(e), h = SS.human(e), s = statusOf(e);
    return `<tr class="sev-${m.sev}${TS.sel.has(e.id) ? ' is-sel' : ''}${s === 'resolved' ? ' is-done' : ''}" data-act="open" data-id="${e.id}" tabindex="0">
      <td class="c-chk"><input type="checkbox" data-act="sel" data-id="${e.id}" ${TS.sel.has(e.id) ? 'checked' : ''} aria-label="select"></td>
      <td>${sevCell(m.sev)}</td>
      <td class="c-title"><b>${esc(h.title)}</b><small>${esc(h.what)}</small></td>
      <td class="c-hide">${ico(m.cat)} ${esc(t('cat_' + m.cat))}</td>
      <td>${esc(SS.deviceLabel(e.p.ip, SS.lang))}</td>
      <td class="c-time" title="${esc(fullTime(e.ts))}">${esc(SS.ago(e.ts))}</td>
      <td>${pill(s)}</td></tr>`;
  }
  function alertsPage(view) {
    const list = filtered(), pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    TS.page = Math.min(Math.max(1, TS.page), pages);
    const start = (TS.page - 1) * PER_PAGE, rows = list.slice(start, start + PER_PAGE);
    const select = (k, opts, all) => `<select class="input" data-f="${k}" aria-label="${esc(all)}"><option value="">${esc(all)}</option>
      ${opts.map(([v, l]) => `<option value="${v}"${TS[k] === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`;
    const th = (k, label, cls) => `<th class="${cls || ''}"><button class="th-sort${TS.sort === k ? ' is-on' : ''}" data-act="sort" data-k="${k}">${esc(label)}${TS.sort === k ? ico(TS.dir > 0 ? 'up' : 'down') : ''}</button></th>`;
    const allOn = rows.length > 0 && rows.every((e) => TS.sel.has(e.id));
    const open = SS.open().length;
    let nums = '';
    for (let p = 1; p <= pages; p++) nums += `<button class="btn btn-sm page-n${p === TS.page ? ' is-on' : ''}" data-act="page" data-p="${p}">${num(p)}</button>`;
    view.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('nav_alerts'))}</h1><p class="page-sub">${num(open)} ${esc(t('k_open'))} · ${num(SS.state.events.length)} ${esc(t('alertsWord'))}</p></div>
        <div class="page-actions"><button class="btn" data-act="export">${ico('download')}${esc(t('exportCsv'))}</button></div></div>
      <div class="toolbar">
        <label class="search-box">${ico('search')}<input id="aq" class="input" type="search" value="${esc(TS.q)}" placeholder="${esc(t('search'))}" autocomplete="off"></label>
        ${select('sev', SS.SEV_ORDER.map((s) => [s, t('sev_' + s)]), t('f_allSev'))}
        ${select('cat', SS.CATS.map((c) => [c, t('cat_' + c)]), t('f_allCat'))}
        ${select('st', ST_ORDER.map((s) => [s, t('st_' + s)]), t('f_allSt'))}
        ${select('dev', PRO.devList().map((d) => [d.ip, d.unknown ? d.ip : SS.deviceLabel(d.ip, SS.lang)]), t('f_allDev'))}
      </div>
      ${TS.sel.size ? `<div class="bulkbar"><b>${esc(t('selected', { n: num(TS.sel.size) }))}</b>
        <button class="btn btn-primary btn-sm" data-act="bulkresolve">${ico('check')}${esc(t('bulkResolve'))}</button>
        <button class="btn btn-sm" data-act="clearsel">${esc(t('clearSel'))}</button></div>` : ''}
      <div class="table-card"><table class="tbl">
        <thead><tr><th class="c-chk"><input type="checkbox" data-act="selall" ${allOn ? 'checked' : ''} aria-label="select all"></th>
          ${th('sev', t('col_sev'))}${th('title', t('col_alert'))}${th('cat', t('col_cat'), 'c-hide')}${th('dev', t('col_dev'))}${th('ts', t('col_time'))}${th('st', t('col_status'))}</tr></thead>
        <tbody>${rows.length ? rows.map(alertRow).join('') : `<tr><td colspan="7" class="td-empty">${ico('search')}<span>${esc(t('noResults'))}</span></td></tr>`}</tbody>
      </table></div>
      <div class="pager"><span>${esc(t('showing', { a: num(list.length ? start + 1 : 0), b: num(Math.min(start + PER_PAGE, list.length)), n: num(list.length) }))}</span>
        <div class="pager-btns"><button class="btn btn-sm" data-act="page" data-p="${TS.page - 1}" ${TS.page <= 1 ? 'disabled' : ''}>${esc(t('prev'))}</button>${nums}
        <button class="btn btn-sm" data-act="page" data-p="${TS.page + 1}" ${TS.page >= pages ? 'disabled' : ''}>${esc(t('next'))}</button></div></div>`;
  }
  function exportCsv() {
    // Values starting with = + - @ could run as formulas in Excel ("CSV injection"), so we prefix them with '
    const safe = (v) => { v = String(v == null ? '' : v); if (/^[=+\-@]/.test(v)) v = "'" + v; return `"${v.replace(/"/g, '""')}"`; };
    const rows = [['time', 'severity', 'category', 'title', 'device', 'ip', 'status', 'what_happened', 'first_action', 'raw_log']]
      .concat(filtered().map((e) => { const h = SS.human(e), m = SS.meta(e); return [new Date(e.ts).toISOString(), m.sev, m.cat, h.title, SS.deviceLabel(e.p.ip, SS.lang), e.p.ip, statusOf(e), h.what, h.do[0], e.tech.raw]; }));
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob(['﻿' + rows.map((r) => r.map(safe).join(',')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
    a.download = `safesight-alerts-${new Date().toISOString().slice(0, 10)}.csv`; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    logAct('act_export'); toastMsg(t('act_export'));
  }

  /* =================================================================
     ALERT DETAIL DRAWER
     ================================================================= */
  let drawerId = null; const drafts = {};
  function openDrawer(id) { drawerId = id; renderDrawer(); }
  function closeDrawer() { drawerId = null; renderDrawer(); }
  function renderDrawer() {
    let d = document.getElementById('drawer'), ov = document.getElementById('drawer-ov');
    if (!drawerId || !findEv(drawerId)) {
      drawerId = null;
      if (d) { d.classList.remove('open'); ov.classList.remove('open'); setTimeout(() => { if (!drawerId) { d.remove(); ov.remove(); } }, 260); }
      return;
    }
    if (!d) {
      ov = document.createElement('div'); ov.id = 'drawer-ov'; ov.dataset.act = 'closedrawer';
      d = document.createElement('aside'); d.id = 'drawer'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
      document.body.append(ov, d);
      requestAnimationFrame(() => { d.classList.add('open'); ov.classList.add('open'); });
    }
    const e = findEv(drawerId), h = SS.human(e), m = SS.meta(e), s = statusOf(e);
    const typing = document.activeElement && document.activeElement.id === 'note-in';
    const hist = [{ ts: e.ts, key: 'h_created', user: 'system' }].concat(e.history || []).slice().reverse();
    d.innerHTML = `
      <header class="dr-head"><div class="dr-badges"><span class="sev-badge sev-${m.sev}">${ico(m.sev)}${esc(t('sev_' + m.sev))}</span>${pill(s)}</div>
        <button class="icon-btn" data-act="closedrawer" aria-label="${esc(t('close'))}">${ico('x')}</button></header>
      <div class="dr-body">
        <p class="dr-kicker">${esc(t('details'))}</p>
        <h2 class="dr-title">${esc(h.title)}</h2>
        <dl class="dr-meta">
          <div><dt>${esc(t('col_dev'))}</dt><dd>${esc(SS.deviceLabel(e.p.ip, SS.lang))} <span class="muted" dir="ltr">${esc(e.p.ip || '')}</span></dd></div>
          <div><dt>${esc(t('col_cat'))}</dt><dd>${esc(t('cat_' + m.cat))}</dd></div>
          <div><dt>${esc(t('meta_detected'))}</dt><dd>${esc(fullTime(e.ts))}</dd></div></dl>
        <div class="dr-actions">
          ${s === 'new' ? `<button class="btn" data-act="setstatus" data-id="${e.id}" data-s="progress">${ico('play')}${esc(t('startWork'))}</button>` : ''}
          ${s !== 'resolved' ? `<button class="btn btn-primary" data-act="setstatus" data-id="${e.id}" data-s="resolved">${ico('check')}${esc(t('markResolved'))}</button>`
                             : `<button class="btn" data-act="setstatus" data-id="${e.id}" data-s="new">${ico('reset')}${esc(t('reopen'))}</button>`}
          <button class="btn btn-ghost" data-act="speak" data-id="${e.id}">${ico('speak')}${esc(t('readAloud'))}</button></div>
        <section class="dr-sec"><h3>${esc(t('q_what'))}</h3><p>${esc(h.what)}</p></section>
        <section class="dr-sec"><h3>${esc(t('q_why'))}</h3><p>${esc(h.why)}</p></section>
        <section class="dr-sec dr-do"><h3>${esc(t('q_do'))}</h3><ol>${h.do.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></section>
        <details class="dr-sec dr-raw"><summary>${ico('code')} ${esc(t('tech_raw'))}</summary><pre dir="ltr">${esc(e.tech.raw)}</pre></details>
        <section class="dr-sec"><h3>${esc(t('notes'))}</h3>
          ${(e.notes || []).length ? `<ul class="notes">${e.notes.map((n) => `<li><p>${esc(n.text)}</p><small>${esc(n.user)} · ${esc(fullTime(n.ts))}</small></li>`).join('')}</ul>` : `<p class="muted">${esc(t('noNotes'))}</p>`}
          <div class="note-form"><textarea id="note-in" class="input" rows="2" maxlength="500" placeholder="${esc(t('addNote'))}">${esc(drafts[e.id] || '')}</textarea>
          <button class="btn btn-primary btn-sm" data-act="addnote" data-id="${e.id}">${esc(t('save'))}</button></div></section>
        <section class="dr-sec"><h3>${esc(t('history'))}</h3>
          <ol class="hist">${hist.map((x) => `<li><span class="hist-dot"></span><div><b>${esc(t(x.key, { s: t('st_' + x.s) }))}</b><small>${esc(fullTime(x.ts))} · ${esc(x.user)}</small></div></li>`).join('')}</ol></section>
      </div>`;
    if (typing) { const ta = d.querySelector('#note-in'); ta.focus(); ta.setSelectionRange(ta.value.length, ta.value.length); }
  }

  /* =================================================================
     DEVICES PAGE
     ================================================================= */
  let renaming = null;
  function devicesPage(view) {
    const devs = PRO.devList();
    const last = (ip) => { const e = SS.events().find((x) => x.p && x.p.ip === ip); return e ? SS.ago(e.ts) : '—'; };
    view.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('nav_devices'))}</h1><p class="page-sub">${num(devs.length)} · ${esc(t('ch_devices'))}</p></div></div>
      <div class="card"><div class="card-title">${ico('network')}${esc(t('ch_network'))}</div><div data-w="network"></div></div>
      <div class="table-card"><table class="tbl tbl-dev">
        <thead><tr><th>${esc(t('dev_name'))}</th><th>${esc(t('dev_ip'))}</th><th class="c-hide">${esc(t('dev_type'))}</th><th>${esc(t('dev_health'))}</th><th>${esc(t('dev_open'))}</th><th class="c-hide">${esc(t('dev_last'))}</th><th></th></tr></thead>
        <tbody>${devs.map((d) => {
          const s = PRO.devStats(d.ip), name = d.unknown ? d.ip : SS.deviceLabel(d.ip, SS.lang);
          const nameCell = renaming === d.ip
            ? `<span class="rename"><input id="rn-in" class="input input-sm" value="${esc(name)}" maxlength="32" data-ip="${d.ip}">
               <button class="btn btn-primary btn-sm" data-act="renamesave" data-ip="${d.ip}">${esc(t('save'))}</button><button class="btn btn-sm" data-act="renamecancel">${esc(t('cancel'))}</button></span>`
            : `<span class="dev-cell"><span class="dev-ic">${ico(d.kind)}</span><b>${esc(name)}</b>${d.unknown ? '' : `<button class="link-btn" data-act="rename" data-ip="${d.ip}">${esc(t('rename'))}</button>`}</span>`;
          return `<tr class="st-${s.st}"><td>${nameCell}</td><td class="mono" dir="ltr">${d.ip}</td><td class="c-hide">${esc(t('k_' + d.kind))}</td>
            <td><span class="health"><span class="health-bar"><span style="width:${s.health}%"></span></span><b>${num(s.health)}</b></span></td>
            <td>${s.open ? `<span class="count-badge">${num(s.open)}</span>` : num(0)}</td><td class="c-hide">${esc(last(d.ip))}</td>
            <td class="c-end"><button class="btn btn-sm" data-act="devalerts" data-ip="${d.ip}">${esc(t('viewAlerts'))}</button></td></tr>`;
        }).join('')}</tbody></table></div>`;
    if (renaming) { const i = view.querySelector('#rn-in'); if (i) { i.focus(); i.select(); } }
  }
  function saveRename(ip) {
    const i = document.getElementById('rn-in'); if (!i) return;
    const v = i.value.trim().replace(/\s+/g, ' ');
    if (v) SS.devNames[ip] = v; else delete SS.devNames[ip];
    localStorage.setItem('ss_devnames', JSON.stringify(SS.devNames));
    logAct('act_rename', { s: v || ip }); renaming = null; SS.emit();
  }

  /* =================================================================
     REPORTS PAGE
     ================================================================= */
  function reportsPage(view) {
    const DAY = 864e5, now = new Date(), d0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - 6 * DAY;
    const evs = SS.state.events.filter((e) => e.ts >= d0);
    const resolved = evs.filter((e) => statusOf(e) === 'resolved').length;
    const crit = evs.filter((e) => SS.meta(e).sev === 'critical').length;
    const byType = {}; evs.forEach((e) => { byType[e.type] = (byType[e.type] || 0) + 1; });
    const common = Object.entries(byType).sort((a, b) => b[1] - a[1])[0];
    const days = Array.from({ length: 7 }, (_, i) => ({ ts: d0 + i * DAY, n: 0 }));
    evs.forEach((e) => { const i = Math.floor((e.ts - d0) / DAY); if (days[i]) days[i].n++; });
    const maxD = Math.max(1, ...days.map((d) => d.n));
    const dayLbl = (ts) => { try { return new Date(ts).toLocaleDateString(SS.lang, { weekday: 'short' }); } catch (e) { return ''; } };
    const byCat = SS.CATS.map((c) => [c, evs.filter((e) => SS.meta(e).cat === c).length]), maxC = Math.max(1, ...byCat.map((x) => x[1]));
    const byDev = {}; evs.forEach((e) => { if (e.p.ip) byDev[e.p.ip] = (byDev[e.p.ip] || 0) + 1; });
    const topDev = Object.entries(byDev).sort((a, b) => b[1] - a[1]).slice(0, 5), maxDev = topDev.length ? topDev[0][1] : 1;
    const H = 170;
    const chart = `<svg class="day-chart" viewBox="0 0 420 ${H + 30}" dir="ltr" role="img" aria-label="${esc(t('rep_byDay'))}">
      <line x1="0" x2="420" y1="${H}" y2="${H}" class="c-base"/>
      ${days.map((d, i) => { const bh = (d.n / maxD) * (H - 24), x = 14 + i * 58, y = H - bh;
        return `<g data-tip="${esc(dayLbl(d.ts))} · ${d.n} ${esc(t('alertsWord'))}"><rect class="c-bar${i === 6 ? ' is-today' : ''}" x="${x}" y="${y}" width="34" height="${Math.max(bh, 0)}" rx="4"/>
          ${d.n ? `<text class="c-val" x="${x + 17}" y="${y - 6}" text-anchor="middle">${d.n}</text>` : ''}<text class="c-axis" x="${x + 17}" y="${H + 18}" text-anchor="middle">${esc(dayLbl(d.ts))}</text></g>`; }).join('')}</svg>`;
    const kpi = (label, value, sub) => `<div class="kpi-card"><span>${esc(label)}</span><b>${value}</b>${sub ? `<small>${esc(sub)}</small>` : ''}</div>`;
    view.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('rep_title'))}</h1><p class="page-sub">${esc(t('rep_period'))} · ${esc(new Date(d0).toLocaleDateString(SS.lang))} – ${esc(now.toLocaleDateString(SS.lang))}</p></div>
        <div class="page-actions"><button class="btn" data-act="export">${ico('download')}${esc(t('exportCsv'))}</button><button class="btn btn-primary" data-act="report">${ico('print')}${esc(t('rep_print'))}</button></div></div>
      <div class="kpi-grid">${kpi(t('rep_total'), num(evs.length))}${kpi(t('rep_resolvedRate'), num(evs.length ? Math.round((resolved / evs.length) * 100) : 0) + '%', `${num(resolved)} / ${num(evs.length)}`)}
        ${kpi(t('rep_critical'), num(crit))}${kpi(t('rep_common'), common ? esc(SS.human({ type: common[0], p: {} }).title) : '—', common ? `${num(common[1])} ${t('alertsWord')}` : '')}</div>
      <div class="grid-2">
        <div class="card"><div class="card-title">${ico('chart')}${esc(t('rep_byDay'))}</div>${chart}</div>
        <div class="card"><div class="card-title">${ico('medium')}${esc(t('rep_byCat'))}</div><div class="bars">${byCat.map(([c, n]) => `
          <div class="bar-row"><span class="bar-lbl">${ico(c)}${esc(t('cat_' + c))}</span><span class="bar-track"><span class="bar-fill" style="width:${(n / maxC) * 100}%"></span></span><span class="bar-n">${num(n)}</span></div>`).join('')}</div></div>
        <div class="card"><div class="card-title">${ico('pc')}${esc(t('rep_topDev'))}</div><div class="bars">${topDev.map(([ip, n]) => `
          <div class="bar-row"><span class="bar-lbl">${esc(SS.deviceLabel(ip, SS.lang))}</span><span class="bar-track"><span class="bar-fill" style="width:${(n / maxDev) * 100}%"></span></span><span class="bar-n">${num(n)}</span></div>`).join('')}</div></div>
        <div class="card"><div class="card-title">${ico('reset')}${esc(t('rep_activity'))}</div>
          ${(SS.state.log || []).length ? `<table class="tbl tbl-mini"><thead><tr><th>${esc(t('col_time'))}</th><th>${esc(t('rep_user'))}</th><th>${esc(t('rep_action'))}</th></tr></thead><tbody>
            ${SS.state.log.slice(0, 10).map((l) => `<tr><td class="c-time">${esc(SS.ago(l.ts))}</td><td>${esc(l.user)}</td><td>${esc(logText(l))}</td></tr>`).join('')}</tbody></table>`
            : `<p class="muted">—</p>`}</div>
      </div>`;
  }

  /* =================================================================
     SETTINGS PAGE
     ================================================================= */
  function voiceRow() { // shows which voice will read alerts in the chosen language
    const m = SS.langMeta(), v = U.voiceFor(m);
    const status = v ? `<p class="voice-ok">${ico('check')} ${esc(t('voiceOk', { v: v.name }))}</p>` : `<p class="voice-miss">${ico('medium')} ${esc(t('voiceMissing', { l: m.name }))}</p>`;
    return `<div class="set-row"><div class="set-txt"><b>${esc(t('voiceLbl'))} · ${esc(m.name)}</b>${status}</div>
      <div class="set-ctl"><button class="btn" data-act="testvoice">${ico('speak')}${esc(t('testVoice'))}</button></div></div>`;
  }
  function settingsPage(view) {
    const seg = (k, opts) => `<div class="seg" role="radiogroup">${opts.map(([v, l]) => `<button class="seg-btn${SS.settings[k] === v ? ' is-on' : ''}" role="radio" aria-checked="${SS.settings[k] === v}" data-act="set" data-k="${k}" data-v="${v}">${esc(l)}</button>`).join('')}</div>`;
    const sw = (k) => `<button class="switch${SS.settings[k] ? ' is-on' : ''}" role="switch" aria-checked="${!!SS.settings[k]}" data-act="set" data-k="${k}" data-v="${!SS.settings[k]}"><span></span></button>`;
    const row = (l, d, c) => `<div class="set-row"><div class="set-txt"><b>${esc(t(l))}</b><p>${esc(t(d))}</p></div><div class="set-ctl">${c}</div></div>`;
    const sec = (title, body) => `<section class="card set-sec"><h2 class="set-h">${esc(t(title))}</h2>${body}</section>`;
    const u = SS.session ? SS.session.user : 'guest';
    view.innerHTML = `
      <div class="page-head"><div><h1>${esc(t('set_title'))}</h1></div></div>
      ${sec('sec_display', row('set_lang', 'set_lang_d', '<div data-w="lang"></div>') + row('set_theme', 'set_theme_d', seg('theme', [['light', t('th_light')], ['dark', t('th_dark')]])) +
        row('set_text', 'set_text_d', seg('text', [['normal', t('ts_normal')], ['large', t('ts_large')]])))}
      ${sec('sec_notif', row('set_popups', 'set_popups_d', sw('popups')) + row('set_sound', 'set_sound_d', sw('sound')) + row('set_voice', 'set_voice_d', seg('voice', [['slow', t('vs_slow')], ['normal', t('vs_normal')]])) + voiceRow())}
      ${sec('sec_data', row('set_reset', 'set_reset_d', `<button class="btn btn-danger" data-act="resetdata">${ico('reset')}${esc(t('set_reset'))}</button>`))}
      ${sec('sec_account', `<div class="set-row"><div class="acct"><span class="avatar">${esc(u.charAt(0).toUpperCase())}</span><div><b>${esc(u)}</b><p>${esc(t('signedInAs', { u }))}</p></div></div>
        <div class="set-ctl"><button class="btn" data-act="logout">${ico('logout')}${esc(t('logout'))}</button></div></div>`)}`;
  }

  /* =================================================================
     OVERVIEW PAGE — each design provides its own <template id="tpl-overview">
     ================================================================= */
  function overviewPage(view) {
    const tpl = document.getElementById('tpl-overview');
    view.innerHTML = '';
    if (tpl) view.appendChild(tpl.content.cloneNode(true));
  }

  /* ---------------- extra widgets used in overview templates ---------------- */
  W.greeting = (el) => {
    const h = new Date().getHours(), key = h < 12 ? 'greet_morning' : h < 17 ? 'greet_afternoon' : 'greet_evening';
    const n = SS.session ? SS.session.user : '';
    el.textContent = t(key) + (n ? ', ' + n.charAt(0).toUpperCase() + n.slice(1) : '');
  };
  W.updated = (el) => { el.textContent = t('lastUpdated', { t: SS.clock(Date.now()) }); };
  W.opencount = (el) => { const n = SS.open().length; el.textContent = num(n); el.hidden = !n; };
  W.recent = (el) => {
    const list = SS.events().slice(0, +el.dataset.limit || 6);
    el.innerHTML = `<table class="tbl tbl-recent"><tbody>${list.map((e) => {
      const m = SS.meta(e), h = SS.human(e);
      return `<tr data-act="open" data-id="${e.id}" tabindex="0" class="${statusOf(e) === 'resolved' ? 'is-done' : ''}"><td>${sevCell(m.sev)}</td>
        <td class="c-title"><b>${esc(h.title)}</b><small>${esc(SS.deviceLabel(e.p.ip, SS.lang))}</small></td><td class="c-time">${esc(SS.ago(e.ts))}</td><td>${pill(statusOf(e))}</td></tr>`;
    }).join('')}</tbody></table>`;
  };
  W.nextstep = (el) => {
    const ord = SS.SEV_ORDER, e = SS.open().sort((a, b) => ord.indexOf(SS.meta(a).sev) - ord.indexOf(SS.meta(b).sev) || b.ts - a.ts)[0];
    if (!e) { el.innerHTML = `<p class="empty">${ico('low')}${esc(t('noActions'))}</p>`; return; }
    const h = SS.human(e), m = SS.meta(e);
    el.innerHTML = `<div class="next sev-${m.sev}"><span class="next-ico">${ico(m.sev)}</span><div class="next-txt"><small>${esc(t('nextStep'))}</small><b>${esc(h.do[0])}</b><span>${esc(h.title)}</span></div>
      <button class="btn btn-primary" data-act="open" data-id="${e.id}">${esc(t('showMe'))}</button></div>`;
  };
  let userOpen = false;
  W.user = (el) => {
    const u = SS.session ? SS.session.user : 'guest';
    el.innerHTML = `<div class="user-menu${userOpen ? ' open' : ''}"><button class="user-btn" data-act="usermenu" aria-haspopup="menu" aria-expanded="${userOpen}">
      <span class="avatar">${esc(u.charAt(0).toUpperCase())}</span><span class="user-name">${esc(u)}</span>${ico('chevron')}</button>
      ${userOpen ? `<div class="menu" role="menu"><p class="menu-h">${esc(t('signedInAs', { u }))}</p>
        <a class="menu-i" href="#/settings" role="menuitem">${ico('gear')}${esc(t('nav_settings'))}</a>
        <button class="menu-i" data-act="shortcuts" role="menuitem">${ico('keyboard')}${esc(t('shortcuts'))}</button>
        <a class="menu-i" href="../technical.html" role="menuitem">${ico('code')}${esc(t('techView'))}</a>
        <a class="menu-i" href="../study.html" role="menuitem">${ico('check')}${esc(t('study'))}</a>
        <button class="menu-i" data-act="logout" role="menuitem">${ico('logout')}${esc(t('logout'))}</button></div>` : ''}</div>`;
  };
  W.themebtn = (el) => {
    const dark = SS.settings.theme === 'dark';
    el.innerHTML = `<button class="icon-btn" data-act="set" data-k="theme" data-v="${dark ? 'light' : 'dark'}" aria-label="${esc(t('set_theme'))}" title="${esc(t('set_theme'))}">${ico(dark ? 'sun' : 'moon')}</button>`;
  };
  W.searchbtn = (el) => {
    el.innerHTML = `<button class="search-trigger" data-act="palette">${ico('search')}<span>${esc(t('search'))}</span><kbd>Ctrl K</kbd></button>`;
  };

  /* =================================================================
     ROUTER
     ================================================================= */
  const PAGES = { overview: overviewPage, alerts: alertsPage, devices: devicesPage, reports: reportsPage, settings: settingsPage };
  const route = () => { const r = location.hash.replace(/^#\/?/, '').split('?')[0]; return PAGES[r] ? r : 'overview'; };
  const skeleton = () => `<div class="skel"><div class="sk sk-h"></div><div class="sk-row"><div class="sk sk-card"></div><div class="sk sk-card"></div><div class="sk sk-card"></div></div><div class="sk sk-block"></div></div>`;
  function renderPage(anim) {
    const view = document.getElementById('view'); if (!view) return;
    const r = route();
    document.querySelectorAll('[data-nav]').forEach((a) => { const on = a.dataset.nav === r; a.classList.toggle('is-active', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    const act = document.activeElement, caret = act && act.id === 'aq' ? act.selectionStart : null;
    const draw = () => {
      PAGES[r](view);
      view.querySelectorAll('[data-icon]').forEach((el) => { if (!el.dataset.iconDone) { el.insertAdjacentHTML('afterbegin', ico(el.dataset.icon)); el.dataset.iconDone = 1; } });
      U.render();
      if (caret != null) { const i = document.getElementById('aq'); if (i) { i.focus(); i.setSelectionRange(caret, caret); } }
    };
    if (anim) {
      view.classList.remove('enter'); view.innerHTML = skeleton();
      setTimeout(() => { draw(); void view.offsetWidth; view.classList.add('enter'); window.scrollTo({ top: 0 }); }, 240);
    } else draw();
    document.title = 'SafeSight · ' + t('nav_' + r);
  }
  window.addEventListener('hashchange', () => { userOpen = false; renderPage(true); });

  /* =================================================================
     COMMAND PALETTE (Ctrl+K) and SHORTCUTS dialog
     ================================================================= */
  let pal = null, palFlat = [];
  function palItems() {
    const q = pal.q.trim().toLowerCase();
    const icons = { overview: 'home', alerts: 'high', devices: 'pc', reports: 'chart', settings: 'gear' };
    const pages = PAGE_LIST.map((p, i) => ({ label: t('nav_' + p), sub: String(i + 1), icon: icons[p], go: () => { location.hash = '#/' + p; } }))
      .filter((x) => !q || x.label.toLowerCase().includes(q));
    const alerts = SS.events().filter((e) => { if (!q) return true; const h = SS.human(e); return (h.title + ' ' + SS.deviceLabel(e.p.ip, SS.lang) + ' ' + e.tech.raw).toLowerCase().includes(q); })
      .slice(0, q ? 6 : 4).map((e) => ({ label: SS.human(e).title, sub: SS.deviceLabel(e.p.ip, SS.lang) + ' · ' + SS.ago(e.ts), icon: SS.meta(e).sev, go: () => openDrawer(e.id) }));
    const devs = q ? PRO.devList().filter((d) => (SS.deviceLabel(d.ip, SS.lang) + ' ' + d.ip).toLowerCase().includes(q)).slice(0, 4)
      .map((d) => ({ label: d.unknown ? d.ip : SS.deviceLabel(d.ip, SS.lang), sub: d.ip, icon: d.kind, go: () => { TS.dev = d.ip; TS.page = 1; location.hash = '#/alerts'; renderPage(); } })) : [];
    return [[t('pages'), pages], [t('nav_alerts'), alerts], [t('nav_devices'), devs]].filter((g) => g[1].length);
  }
  function drawPalList() {
    const m = document.getElementById('palette'); if (!m) return;
    palFlat = [];
    const html = palItems().map(([g, items]) => `<div class="pal-g">${esc(g)}</div>` + items.map((it) => {
      const i = palFlat.push(it) - 1;
      return `<button class="pal-item${i === pal.idx ? ' is-on' : ''}" data-pi="${i}">${ico(it.icon)}<span><b>${esc(it.label)}</b><small>${esc(it.sub)}</small></span></button>`;
    }).join('')).join('');
    const list = m.querySelector('.pal-list');
    list.innerHTML = html || `<p class="pal-empty">${esc(t('noMatch'))}</p>`;
    list.querySelectorAll('[data-pi]').forEach((b) => { b.onclick = () => choosePal(+b.dataset.pi); });
    const on = list.querySelector('.is-on'); if (on) on.scrollIntoView({ block: 'nearest' });
  }
  function openPalette() {
    pal = { q: '', idx: 0 };
    const m = document.createElement('div'); m.id = 'palette'; m.className = 'modal-ov';
    m.innerHTML = `<div class="palette" role="dialog" aria-modal="true" aria-label="${esc(t('search'))}">
      <label class="pal-in">${ico('search')}<input id="pal-q" placeholder="${esc(t('search'))}" autocomplete="off"><kbd>Esc</kbd></label><div class="pal-list"></div></div>`;
    document.body.appendChild(m);
    m.addEventListener('click', (e) => { if (e.target === m) closePalette(); });
    const inp = m.querySelector('#pal-q');
    inp.addEventListener('input', () => { pal.q = inp.value; pal.idx = 0; drawPalList(); });
    drawPalList(); inp.focus();
  }
  function closePalette() { pal = null; const m = document.getElementById('palette'); if (m) m.remove(); }
  function choosePal(i) { const it = palFlat[i]; closePalette(); if (it) it.go(); }
  function openShortcuts() {
    closeModal();
    const m = document.createElement('div'); m.id = 'sc-modal'; m.className = 'modal-ov';
    const row = (keys, label) => `<div class="sc-row"><span>${esc(t(label))}</span><span>${keys.map((k) => `<kbd>${k}</kbd>`).join(' ')}</span></div>`;
    m.innerHTML = `<div class="dialog" role="dialog" aria-modal="true"><div class="dialog-h"><h2>${esc(t('shortcuts'))}</h2><button class="icon-btn" data-act="closemodal">${ico('x')}</button></div>
      ${row(['Ctrl', 'K'], 'sc_search')}${row(['/'], 'sc_search')}${row(['1', '–', '5'], 'sc_nav')}${row(['Esc'], 'sc_close')}${row(['?'], 'sc_help')}</div>`;
    m.addEventListener('click', (e) => { if (e.target === m) closeModal(); });
    document.body.appendChild(m);
  }
  function closeModal() { const m = document.getElementById('sc-modal'); if (m) m.remove(); }

  /* =================================================================
     ACTIONS (all clicks go through ui.js → U.acts)
     ================================================================= */
  Object.assign(U.acts, {
    open: (b) => openDrawer(b.dataset.id),
    closedrawer: () => closeDrawer(),
    setstatus: (b) => {
      const id = b.dataset.id, s = b.dataset.s, prev = setStatus(id, s);
      if (s === 'resolved' && prev && prev !== 'resolved') toastMsg(t('resolvedToast'), () => setStatus(id, prev));
    },
    addnote: (b) => addNote(b.dataset.id, (document.getElementById('note-in') || {}).value),
    sel: (b) => { b.checked ? TS.sel.add(b.dataset.id) : TS.sel.delete(b.dataset.id); renderPage(); },
    selall: (b) => {
      const list = filtered(), start = (TS.page - 1) * PER_PAGE;
      list.slice(start, start + PER_PAGE).forEach((e) => (b.checked ? TS.sel.add(e.id) : TS.sel.delete(e.id))); renderPage();
    },
    clearsel: () => { TS.sel.clear(); renderPage(); },
    bulkresolve: () => {
      const prev = []; TS.sel.forEach((id) => { const e = findEv(id); if (e) prev.push([id, statusOf(e)]); });
      prev.forEach(([id]) => setStatus(id, 'resolved')); TS.sel.clear(); renderPage();
      toastMsg(t('nResolvedToast', { n: num(prev.length) }), () => prev.forEach(([id, s]) => setStatus(id, s)));
    },
    sort: (b) => { const k = b.dataset.k; if (TS.sort === k) TS.dir *= -1; else { TS.sort = k; TS.dir = k === 'ts' ? -1 : 1; } renderPage(); },
    page: (b) => { TS.page = +b.dataset.p; renderPage(); document.querySelector('.table-card') && document.querySelector('.table-card').scrollIntoView({ block: 'nearest' }); },
    export: () => exportCsv(),
    rename: (b) => { renaming = b.dataset.ip; renderPage(); },
    renamesave: (b) => saveRename(b.dataset.ip),
    renamecancel: () => { renaming = null; renderPage(); },
    devalerts: (b) => { TS.dev = b.dataset.ip; TS.page = 1; location.hash = '#/alerts'; },
    device: (b) => { TS.dev = b.dataset.ip; TS.page = 1; if (route() === 'alerts') renderPage(); else location.hash = '#/alerts'; },
    set: (b) => { let v = b.dataset.v; if (v === 'true') v = true; if (v === 'false') v = false; setSetting(b.dataset.k, v); },
    resetdata: () => {
      if (!confirm(t('confirmReset'))) return;
      TS.sel.clear(); closeDrawer(); SS.reset(); logAct('act_reset'); SS.emit(); toastMsg(t('act_reset'));
    },
    usermenu: () => { userOpen = !userOpen; document.querySelectorAll('[data-w="user"]').forEach(W.user); },
    shortcuts: () => { userOpen = false; document.querySelectorAll('[data-w="user"]').forEach(W.user); openShortcuts(); },
    closemodal: () => closeModal(),
    testvoice: () => { const l = SS.risk().level; U.speakText([t('hs_' + l), t('ss_' + l)]); },
    palette: () => openPalette(),
    logout: () => {
      logAct('logout'); // keeps a record in the activity log ("Sign out")
      localStorage.removeItem('ss_session'); sessionStorage.removeItem('ss_session');
      location.href = '../login.html';
    }
  });

  /* ---------------- inputs & keyboard ---------------- */
  let qTimer;
  document.addEventListener('input', (e) => {
    if (e.target.id === 'aq') { clearTimeout(qTimer); const v = e.target.value; qTimer = setTimeout(() => { TS.q = v; TS.page = 1; renderPage(); }, 180); }
    if (e.target.id === 'note-in' && drawerId) drafts[drawerId] = e.target.value;
  });
  document.addEventListener('change', (e) => {
    const f = e.target.dataset && e.target.dataset.f;
    if (f) { TS[f] = e.target.value; TS.page = 1; renderPage(); }
  });
  document.addEventListener('click', (e) => {
    if (userOpen && !e.target.closest('.user-menu')) { userOpen = false; document.querySelectorAll('[data-w="user"]').forEach(W.user); }
  });
  document.addEventListener('keydown', (e) => {
    const a = document.activeElement, typing = a && /INPUT|TEXTAREA|SELECT/.test(a.tagName);
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal ? closePalette() : openPalette(); return; }
    if (pal) {
      if (e.key === 'Escape') closePalette();
      else if (e.key === 'ArrowDown') { e.preventDefault(); pal.idx = Math.min(palFlat.length - 1, pal.idx + 1); drawPalList(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); pal.idx = Math.max(0, pal.idx - 1); drawPalList(); }
      else if (e.key === 'Enter') { e.preventDefault(); choosePal(pal.idx); }
      return;
    }
    if (e.key === 'Escape') { if (document.getElementById('sc-modal')) closeModal(); else if (drawerId) closeDrawer(); else if (renaming) { renaming = null; renderPage(); } return; }
    if (typing) {
      if (e.key === 'Enter' && a.id === 'rn-in') saveRename(a.dataset.ip);
      if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && a.id === 'note-in') addNote(drawerId, a.value);
      return;
    }
    if (e.key === 'Enter' && a && a.matches('tr[data-act="open"]')) openDrawer(a.dataset.id);
    else if (e.key === '/') { e.preventDefault(); openPalette(); }
    else if (e.key === '?') openShortcuts();
    else if (/^[1-5]$/.test(e.key) && !e.ctrlKey && !e.altKey) location.hash = '#/' + PAGE_LIST[+e.key - 1];
  });

  /* ---------------- react to data changes ---------------- */
  const known = new Set(SS.state.events.map((e) => e.id));
  SS.on(() => {
    SS.state.events.forEach((e) => {
      if (known.has(e.id)) return;
      known.add(e.id);
      if (SS.meta(e).sev === 'critical' && SS.settings.sound) beep();
    });
    if (route() !== 'overview') renderPage();
    renderDrawer();
  });

  document.addEventListener('DOMContentLoaded', () => { renderPage(false); document.getElementById('view') && document.getElementById('view').classList.add('enter'); });

  SS.app = { statusOf, setStatus, logAct, openDrawer };
})();
