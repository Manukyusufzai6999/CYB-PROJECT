/* =====================================================================
   SafeSight — Simulated security data
   ---------------------------------------------------------------------
   Real security tools (Suricata IDS, Windows Event Log, Microsoft
   Defender, vulnerability scanners) produce technical log lines.
   This file produces REALISTIC BUT FAKE versions of those logs so the
   dashboard can be demonstrated safely without a real network.
   ===================================================================== */
(function () {
  // The office devices being "monitored"
  const DEVICES = [
    { ip: '192.168.1.10', name: 'Main Server',     host: 'SRV-01',      kind: 'server' },
    { ip: '192.168.1.15', name: 'Reception PC',    host: 'WS-RECEP-15', kind: 'pc' },
    { ip: '192.168.1.23', name: 'Accounts Laptop', host: 'LT-ACC-23',   kind: 'laptop' },
    { ip: '192.168.1.31', name: 'Manager Laptop',  host: 'LT-MGR-31',   kind: 'laptop' },
    { ip: '192.168.1.1',  name: 'Wi-Fi Router',    host: 'GW-01',       kind: 'router' },
    { ip: '192.168.1.40', name: 'Office Printer',  host: 'PRN-40',      kind: 'printer' }
  ];

  // Where the (simulated) office is on the world map — change to your own city if you like
  const OFFICE = { lat: 31.5, lon: 74.3 };
  // Approximate location of each attacker IP (cc = country code, translated automatically by the browser)
  const GEO = {
    '185.220.101.4':  { cc: 'DE', lat: 51.2, lon: 10.4 },
    '45.33.32.156':   { cc: 'US', lat: 37.6, lon: -122.0 },
    '103.44.12.9':    { cc: 'VN', lat: 21.0, lon: 105.8 },
    '91.240.118.172': { cc: 'RU', lat: 55.7, lon: 37.6 },
    '194.26.29.113':  { cc: 'NL', lat: 52.4, lon: 4.9 },
    '23.129.64.210':  { cc: 'US', lat: 47.6, lon: -122.3 }
  };
  const PLACE_GEO = {
    'Amsterdam, Netherlands': { cc: 'NL', lat: 52.4, lon: 4.9 },
    'Lagos, Nigeria':         { cc: 'NG', lat: 6.5, lon: 3.4 },
    'São Paulo, Brazil':      { cc: 'BR', lat: -23.5, lon: -46.6 },
    'Hanoi, Vietnam':         { cc: 'VN', lat: 21.0, lon: 105.8 },
    'Bucharest, Romania':     { cc: 'RO', lat: 44.4, lon: 26.1 }
  };
  const EXTERNAL_TYPES = ['brute_force', 'port_scan', 'smb_exposed'];

  // Every alert type: which module (category) it belongs to and how serious it is
  const TYPES = {
    brute_force:         { cat: 'login',   sev: 'high' },
    login_new_location:  { cat: 'login',   sev: 'critical' },
    port_scan:           { cat: 'network', sev: 'medium' },
    smb_exposed:         { cat: 'network', sev: 'high' },
    malicious_domain:    { cat: 'network', sev: 'high' },
    new_device:          { cat: 'network', sev: 'low' },
    malware_quarantined: { cat: 'malware', sev: 'medium' },
    ransomware:          { cat: 'malware', sev: 'critical' },
    vuln_browser:        { cat: 'vuln',    sev: 'high' },
    missing_updates:     { cat: 'vuln',    sev: 'medium' }
  };

  const EXT_IPS = ['185.220.101.4', '45.33.32.156', '103.44.12.9', '91.240.118.172', '194.26.29.113', '23.129.64.210'];
  const PLACES  = ['Amsterdam, Netherlands', 'Lagos, Nigeria', 'São Paulo, Brazil', 'Hanoi, Vietnam', 'Bucharest, Romania'];
  const FILES   = [
    { item: 'invoice_8841.docm',  sig: 'Trojan:Win32/Emotet.RPX!MTB' },
    { item: 'DHL_shipment.zip',   sig: 'TrojanDownloader:JS/Nemucod.AB' },
    { item: 'salary_update.xlsm', sig: 'Trojan:O97M/Qakbot.PDS!MTB' },
    { item: 'setup_crack.exe',    sig: 'Trojan:Win32/AgentTesla!ml' }
  ];
  const SOFTWARE = [
    { item: 'Google Chrome',        cve: 'CVE-2023-4863',  cvss: 8.8, ver: '116.0.5845.96', desc: 'Heap buffer overflow in libwebp' },
    { item: 'Adobe Acrobat Reader', cve: 'CVE-2023-26369', cvss: 7.8, ver: '23.003.20284',  desc: 'Out-of-bounds write' },
    { item: '7-Zip',                cve: 'CVE-2025-0411',  cvss: 7.0, ver: '24.07',         desc: 'Mark-of-the-Web bypass' }
  ];
  const DOMAINS = ['update-secure-login.xyz', 'micros0ft-account.top', 'dhl-parcel-track.info', 'free-gift-cards.click'];

  const pick = (a) => a[Math.floor(Math.random() * a.length)];
  const rnd  = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const hostOf = (ip) => (DEVICES.find((d) => d.ip === ip) || { host: 'unknown-host' }).host;
  const stamp = (ts) => new Date(ts).toISOString().replace('T', ' ').slice(0, 19);
  let counter = 0;
  const newId = () => 'e' + Date.now().toString(36) + (counter++).toString(36);

  /* Build the "technical" version of an event — what a SIEM would show.
     p = parameters (ip of affected device, count, etc.) */
  function technical(type, p, ts) {
    const t = stamp(ts);
    const src = p.src || pick(EXT_IPS);
    switch (type) {
      case 'brute_force': return { src, sport: rnd(40000, 65000), dst: p.ip, dport: 22, proto: 'TCP', sid: 2001219, prio: 2, sensor: 'suricata-01',
        signature: 'ET SCAN Potential SSH Brute Force Attempt',
        raw: `${t} ${hostOf(p.ip)} sshd[${rnd(1000, 9999)}]: Failed password for root from ${src} port ${rnd(40000, 65000)} ssh2 [repeated ${p.count} times]` };
      case 'login_new_location': return { src, sport: rnd(40000, 65000), dst: p.ip, dport: 3389, proto: 'TCP', sid: 4624, prio: 1, sensor: 'winlog-dc01',
        signature: 'EventID 4624 LogonType=10 anomalous geo',
        raw: `${t} EventID=4624 LogonType=10 TargetUser=admin Workstation=${hostOf(p.ip)} SrcIP=${src} Geo=${p.place} ASN=AS${rnd(10000, 65000)} prev_4625_count=${rnd(8, 40)}` };
      case 'port_scan': return { src, sport: rnd(40000, 65000), dst: p.ip, dport: 0, proto: 'TCP', sid: 2009582, prio: 3, sensor: 'suricata-01',
        signature: 'ET SCAN NMAP -sS window 1024',
        raw: `${t} [1:2009582:3] ET SCAN NMAP -sS window 1024 [Classification: Attempted Information Leak] [Priority: 3] {TCP} ${src} -> ${p.ip} ports_probed=${p.count}` };
      case 'smb_exposed': return { src, sport: rnd(40000, 65000), dst: p.ip, dport: 445, proto: 'TCP', sid: 2024218, prio: 1, sensor: 'suricata-01',
        signature: 'ET EXPLOIT Possible ETERNALBLUE MS17-010 Echo Request',
        raw: `${t} [1:2024218:3] ET EXPLOIT Possible ETERNALBLUE MS17-010 Echo Request [Priority: 1] {TCP} ${src}:${rnd(40000, 65000)} -> ${p.ip}:445 conn_count=${p.count}` };
      case 'malicious_domain': return { src: p.ip, sport: rnd(49152, 65000), dst: '192.168.1.1', dport: 53, proto: 'UDP', sid: 2027757, prio: 1, sensor: 'dns-filter',
        signature: 'ET DNS Query for known phishing domain',
        raw: `${t} dnsmasq: query[A] ${(p.item || pick(DOMAINS)).replace('.', '[.]')} from ${p.ip} -> ThreatIntel MATCH category=phishing confidence=92` };
      case 'new_device': return { src: p.ip, sport: 68, dst: '192.168.1.1', dport: 67, proto: 'UDP', sid: 0, prio: 4, sensor: 'dhcpd',
        signature: 'DHCPACK new MAC not in inventory',
        raw: `${t} dhcpd: DHCPACK on ${p.ip} to 3c:5a:b4:${rnd(10, 99)}:${rnd(10, 99)}:0f (unknown-host) via eth0 — MAC not in asset inventory` };
      case 'malware_quarantined': return { src: p.ip, sport: 0, dst: p.ip, dport: 0, proto: '-', sid: 1117, prio: 2, sensor: 'defender',
        signature: p.sig || 'Trojan:Win32/Emotet.RPX!MTB',
        raw: `${t} Microsoft-Windows-Windows Defender EventID=1117 Threat=${p.sig || 'Trojan:Win32/Emotet.RPX!MTB'} Path=C:\\Users\\staff\\Downloads\\${p.item} Action=Quarantine Host=${hostOf(p.ip)}` };
      case 'ransomware': return { src: p.ip, sport: 0, dst: p.ip, dport: 0, proto: '-', sid: 11, prio: 1, sensor: 'sysmon',
        signature: 'Mass file rename *.locked (ransomware behaviour)',
        raw: `${t} Sysmon EventID=11 Image=C:\\ProgramData\\svch0st.exe PID=${rnd(2000, 9000)} TargetFilename=*.locked rate=312/min total=${p.count} Host=${hostOf(p.ip)}` };
      case 'vuln_browser': { const s = SOFTWARE.find((x) => x.item === p.item) || SOFTWARE[0];
        return { src: '-', sport: 0, dst: p.ip, dport: 0, proto: '-', sid: 0, prio: 2, sensor: 'vuln-scanner', cve: s.cve, cvss: s.cvss,
        signature: `${s.cve} ${s.desc}`,
        raw: `${t} VulnScan host=${hostOf(p.ip)} (${p.ip}) ${s.cve} CVSS:3.1/${s.cvss} ${s.desc} — ${s.item} ${s.ver} (KEV: yes)` }; }
      case 'missing_updates': return { src: '-', sport: 0, dst: p.ip, dport: 0, proto: '-', sid: 0, prio: 3, sensor: 'wsus',
        signature: 'Missing cumulative security updates',
        raw: `${t} WSUS host=${hostOf(p.ip)} missing=${p.count} [KB5032189, KB5031356, KB5030211] last_scan=41d compliance=FAILED` };
    }
  }

  // Random parameters for each type (used by the live demo)
  function randomParams(type) {
    const internal = DEVICES.filter((d) => !['Wi-Fi Router', 'Office Printer'].includes(d.name));
    switch (type) {
      case 'brute_force':        return { ip: pick(['192.168.1.10', '192.168.1.31']), count: rnd(12, 260) };
      case 'login_new_location': return { ip: pick(internal).ip, place: pick(PLACES) };
      case 'port_scan':          return { ip: pick(DEVICES).ip, count: pick([256, 1000, 1024, 65535]) };
      case 'smb_exposed':        return { ip: '192.168.1.10', count: rnd(5, 80) };
      case 'malicious_domain':   return { ip: pick(internal).ip, item: pick(DOMAINS) };
      case 'new_device':         return { ip: '192.168.1.' + rnd(60, 120) };
      case 'malware_quarantined': { const f = pick(FILES); return { ip: pick(internal).ip, item: f.item, sig: f.sig }; }
      case 'ransomware':         return { ip: pick(internal).ip, count: rnd(120, 900) };
      case 'vuln_browser':       return { ip: pick(internal).ip, item: pick(SOFTWARE).item };
      case 'missing_updates':    return { ip: pick(internal).ip, count: rnd(2, 7) };
    }
  }

  function makeEvent(type, p, ts, resolved) {
    p = Object.assign({}, randomParams(type), p || {});
    if (EXTERNAL_TYPES.includes(type) && !p.src) p.src = pick(EXT_IPS);
    ts = ts || Date.now();
    return { id: newId(), type, ts, resolved: !!resolved, p, tech: technical(type, p, ts) };
  }

  // The starting situation when the dashboard is opened (or "Reset demo")
  function seed() {
    const m = 60 * 1000, now = Date.now();
    return [
      makeEvent('brute_force',         { ip: '192.168.1.10', count: 47, src: '185.220.101.4' }, now - 25 * m),
      makeEvent('new_device',          { ip: '192.168.1.77' }, now - 40 * m),
      makeEvent('malicious_domain',    { ip: '192.168.1.23', item: 'micros0ft-account.top' }, now - 70 * m),
      makeEvent('port_scan',           { ip: '192.168.1.1', count: 1024, src: '45.33.32.156' }, now - 130 * m),
      makeEvent('vuln_browser',        { ip: '192.168.1.15', item: 'Google Chrome' }, now - 190 * m),
      makeEvent('missing_updates',     { ip: '192.168.1.15', count: 3 }, now - 300 * m),
      makeEvent('malware_quarantined', { ip: '192.168.1.31', item: 'invoice_8841.docm', sig: 'Trojan:Win32/Emotet.RPX!MTB' }, now - 370 * m, true),
      makeEvent('brute_force',         { ip: '192.168.1.10', count: 12 }, now - 480 * m, true),
      makeEvent('port_scan',           { ip: '192.168.1.10', count: 256 }, now - 545 * m, true),
      makeEvent('new_device',          { ip: '192.168.1.64' }, now - 600 * m, true),
      makeEvent('smb_exposed',         { ip: '192.168.1.10', count: 18 }, now - 660 * m, true)
    ].concat(pastWeek(now));
  }
  // Older, already-resolved alerts from the previous 6 days (so the weekly report has data)
  function pastWeek(now) {
    const day = 864e5, out = [], types = Object.keys(TYPES).filter((k) => k !== 'ransomware' && k !== 'login_new_location');
    const midnight = new Date(now); midnight.setHours(0, 0, 0, 0);
    for (let d = 1; d <= 6; d++) {
      const n = 2 + ((d * 7) % 3);
      for (let i = 0; i < n; i++) {
        const ts = midnight.getTime() - d * day + (8 + ((i * 5 + d * 3) % 11)) * 3600e3 + i * 7 * 60e3;
        const ev = makeEvent(types[(d * 3 + i * 2) % types.length], null, ts, true);
        ev.status = 'resolved';
        out.push(ev);
      }
    }
    return out;
  }

  // How often each type appears in the live demo
  const LIVE_WEIGHTS = { port_scan: 3, brute_force: 3, new_device: 2, malware_quarantined: 2, malicious_domain: 2,
    missing_updates: 1, vuln_browser: 1, smb_exposed: 1, login_new_location: 1, ransomware: 0.4 };
  function randomType() {
    const entries = Object.entries(LIVE_WEIGHTS), total = entries.reduce((s, e) => s + e[1], 0);
    let r = Math.random() * total;
    for (const [k, w] of entries) { if ((r -= w) <= 0) return k; }
    return 'port_scan';
  }

  window.SS_DATA = { DEVICES, TYPES, SOFTWARE, FILES, DOMAINS, OFFICE, GEO, PLACE_GEO, makeEvent, seed, randomType, technical };
})();
