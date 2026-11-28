/* =====================================================================
   SafeSight — Translation engine (the "brain")
   ---------------------------------------------------------------------
   1. Keeps the list of security events (saved in the browser, so every
      page/design shows the SAME data, even in different tabs).
   2. Converts a technical event into a human explanation:
        What happened? / Why does it matter? / What should I do?
   3. Calculates the overall risk score (0–100).
   4. Recognises raw log lines pasted by the user (the "Translate" box).
   ===================================================================== */
(function () {
  const D = window.SS_DATA, I = window.SS_I18N;
  const KEY = 'ss_state_v3', LKEY = 'ss_lang';
  const listeners = [];

  const SEV_ORDER  = ['critical', 'high', 'medium', 'low'];
  const SEV_WEIGHT = { critical: 30, high: 14, medium: 6, low: 2 };
  const CATS = ['login', 'network', 'malware', 'vuln'];

  // Words used when a pasted log line does not contain a detail
  const GENERIC = {
    software: { en: 'this software', ur: 'یہ سافٹ ویئر', hi: 'यह सॉफ़्टवेयर', ar: 'هذا البرنامج', es: 'este programa', fr: 'ce logiciel' },
    file:     { en: 'a suspicious file', ur: 'ایک مشکوک فائل', hi: 'एक संदिग्ध फ़ाइल', ar: 'ملف مشبوه', es: 'un archivo sospechoso', fr: 'un fichier suspect' },
    place:    { en: 'another country', ur: 'کسی دوسرے ملک', hi: 'किसी दूसरे देश', ar: 'بلد آخر', es: 'otro país', fr: 'un autre pays' },
    device:   { en: 'one of your computers', ur: 'آپ کے ایک کمپیوٹر', hi: 'आपके एक कंप्यूटर', ar: 'أحد أجهزتك', es: 'uno de tus equipos', fr: "l'un de vos ordinateurs" },
    count:    { en: 'several', ur: 'کئی', hi: 'कई', ar: 'عدة', es: 'varias', fr: 'plusieurs' }
  };

  const fill = (s, v) => String(s).replace(/\{(\w+)\}/g, (m, k) => (v && v[k] != null ? v[k] : m));

  const SS = (window.SS = {
    D, I, SEV_ORDER, CATS,
    state: null,
    lang: localStorage.getItem(LKEY) || 'en',
    devNames: (() => { try { return JSON.parse(localStorage.getItem('ss_devnames')) || {}; } catch (e) { return {}; } })(),
    filter: 'all',

    /* ---------- events / sync ---------- */
    on(fn) { listeners.push(fn); },
    emit() { listeners.forEach((f) => f(SS)); },
    load() {
      try {
        const s = JSON.parse(localStorage.getItem(KEY));
        if (s && Array.isArray(s.events)) { SS.state = s; return; }
      } catch (e) { /* ignore broken data */ }
      SS.reset(false);
    },
    save() { localStorage.setItem(KEY, JSON.stringify(SS.state)); },
    reset(emit = true) { SS.state = { events: D.seed() }; SS.save(); if (emit) SS.emit(); },
    add(ev) { SS.state.events.unshift(ev); SS.state.events = SS.state.events.slice(0, 200); SS.save(); SS.emit(); return ev; },
    resolve(id, val = true) {
      const ev = SS.state.events.find((e) => e.id === id);
      if (ev) { ev.resolved = val; ev.status = val ? 'resolved' : 'new'; SS.save(); SS.emit(); }
    },
    events() { return SS.state.events.slice().sort((a, b) => b.ts - a.ts); },
    open() { return SS.events().filter((e) => !e.resolved); },

    /* ---------- language ---------- */
    langMeta(code) { return I.langs.find((l) => l.code === (code || SS.lang)) || I.langs[0]; },
    setLang(code) {
      SS.lang = code; localStorage.setItem(LKEY, code); SS.applyDir(); SS.emit();
    },
    applyDir() {
      const m = SS.langMeta();
      document.documentElement.lang = m.code;
      document.documentElement.dir = m.dir;
    },
    t(key, vars) {
      const L = I.ui[SS.lang] || I.ui.en;
      return fill(L[key] != null ? L[key] : (I.ui.en[key] != null ? I.ui.en[key] : key), vars);
    },
    num(n) { try { return Number(n).toLocaleString(SS.lang); } catch (e) { return String(n); } },
    ago(ts) {
      const min = Math.round((Date.now() - ts) / 60000);
      if (min < 1) return SS.t('justNow');
      if (min < 60) return SS.t('minAgo', { n: SS.num(min) });
      return SS.t('hAgo', { n: SS.num(Math.floor(min / 60)) });
    },
    clock(ts) { const d = new Date(ts); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); },

    /* ---------- technical -> human ---------- */
    meta(ev) { return D.TYPES[ev.type]; },
    deviceLabel(ip, L) {
      if (!ip) return GENERIC.device[L] || GENERIC.device.en;
      if (SS.devNames[ip]) return SS.devNames[ip]; // name chosen by the user on the Devices page
      const d = D.DEVICES.find((x) => x.ip === ip);
      return d ? d.name : ip;
    },
    human(ev, lang) {
      const L = lang || SS.lang;
      const tpl = (I.alerts[L] || I.alerts.en)[ev.type];
      const g = (k) => GENERIC[k][L] || GENERIC[k].en;
      const p = ev.p || {};
      const vars = {
        device: SS.deviceLabel(p.ip, L),
        count: p.count != null ? SS.num(p.count) : g('count'),
        place: p.place || g('place'),
        item: p.item || (ev.type === 'malware_quarantined' ? g('file') : g('software'))
      };
      return { title: fill(tpl.t, vars), what: fill(tpl.w, vars), why: fill(tpl.y, vars), do: tpl.d.map((x) => fill(x, vars)) };
    },

    /* ---------- risk score ---------- */
    risk(evs) {
      const open = (evs || SS.state.events).filter((e) => !e.resolved);
      const score = Math.min(100, open.reduce((s, e) => s + SEV_WEIGHT[SS.meta(e).sev], 0));
      const level = score < 25 ? 'safe' : score < 50 ? 'caution' : score < 75 ? 'atRisk' : 'danger';
      return { score, level };
    },
    counts() {
      const open = SS.open();
      const bySev = {}, byCat = {};
      SEV_ORDER.forEach((s) => (bySev[s] = 0));
      CATS.forEach((c) => (byCat[c] = 0));
      open.forEach((e) => { const m = SS.meta(e); bySev[m.sev]++; byCat[m.cat]++; });
      return {
        open: open.length,
        urgent: bySev.critical + bySev.high,
        resolved: SS.state.events.filter((e) => e.resolved).length,
        devices: D.DEVICES.length,
        bySev, byCat
      };
    },

    /* ---------- raw log recogniser (rule-based) ---------- */
    RULES: [
      ['ransomware',          /ransom|\.locked|mass file (rename|encrypt)|encrypting files/i],
      ['login_new_location',  /4624|successful (login|logon)|accepted password|unusual location|impossible travel|geo=/i],
      ['brute_force',         /failed password|authentication fail|failed login|4625|brute.?force|invalid user/i],
      ['smb_exposed',         /:445\b|port 445|\bsmb\b|eternalblue|ms17-010/i],
      ['port_scan',           /\bscan|nmap|syn scan|probe|ports_probed/i],
      ['malware_quarantined', /trojan|virus|malware|quarantin|\bworm\b|defender|spyware/i],
      ['vuln_browser',        /cve-\d{4}-\d+|cvss|vulnerab|buffer overflow|remote code execution/i],
      ['missing_updates',     /missing .*update|\bkb\d{6,}|patch(es)? missing|wsus|out of date/i],
      ['malicious_domain',    /\bdns\b|domain|phish|\bc2\b|malicious url|threatintel/i],
      ['new_device',          /dhcp|new device|mac address|\barp\b|unknown-host/i]
    ],
    analyze(text) {
      if (!text || !text.trim()) return null;
      const rule = SS.RULES.find((r) => r[1].test(text));
      if (!rule) return null;
      const type = rule[0];
      const ips = text.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) || [];
      const isPrivate = (ip) => /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/.test(ip);
      const inside = ips.find(isPrivate);
      const cm = text.match(/(?:repeated|x|count=|total=|missing=|ports_probed=|conn_count=)\s*(\d+)/i) ||
                 text.match(/(\d+)\s*(?:times|failed|attempts|ports|connections|files|updates)/i);
      const placeM = text.match(/geo[=:]\s*([^=]+?)(?:\s+\w+=|$)/i);
      const low = text.toLowerCase();
      const sw = D.SOFTWARE.find((s) => text.includes(s.cve) ||
        s.item.toLowerCase().split(' ').some((w) => w.length > 3 && w !== 'reader' && low.includes(w)));
      const fileM = text.match(/([\w-]+\.(?:exe|docm|xlsm|zip|js|dll|scr|vbs|bat))/i);
      const p = {
        ip: inside || null,
        count: cm ? Number(cm[1]) : null,
        place: placeM ? placeM[1].trim() : null,
        item: type === 'vuln_browser' ? (sw ? sw.item : null) : type === 'malware_quarantined' ? (fileM ? fileM[1] : null) : null
      };
      return { id: 'preview', type, ts: Date.now(), resolved: false, p, tech: { raw: text.trim() } };
    }
  });

  // Optional: open any page with ?lang=ur (or hi, ar, es, fr) to start in that language
  const qp = new URLSearchParams(location.search).get('lang');
  if (qp && I.ui[qp]) { SS.lang = qp; localStorage.setItem(LKEY, qp); }
  if (!I.ui[SS.lang]) SS.lang = 'en';

  SS.load();
  SS.applyDir();

  // Keep all open tabs in sync (e.g. technical view + human view side by side)
  window.addEventListener('storage', (e) => {
    if (e.key === KEY) { SS.load(); SS.emit(); }
    if (e.key === LKEY && e.newValue) { SS.lang = e.newValue; SS.applyDir(); SS.emit(); }
  });
})();
