# SafeSight: viva guide

This guide explains **everything in the project in simple words**: the languages used, how the code works,
the cybersecurity ideas behind each alert, the design decisions, the evaluation, and the questions examiners
usually ask. Read it from top to bottom once, then use section 12 to practise.

---

## 1. The project in one minute (learn this by heart)

> "Security tools such as firewalls, intrusion detection systems and antivirus produce very technical alerts,
> for example *'47 failed SSH authentication attempts from 185.220.101.4 on port 22'*. Non-technical users can't
> understand these, so they ignore real threats. **SafeSight** is a human-centred dashboard that **translates technical
> security events into plain language**. Every alert answers three questions: **What happened? Why does it matter?
> What should I do?** It shows a risk score, charts, a timeline and severity indicators, and it works in **six
> languages** (English, Urdu, Hindi, Arabic, Spanish and French), including right-to-left layout.
> To evaluate it, I compared it with a traditional **technical dashboard** in a user study that measured whether
> users can **correctly identify the threat, its severity and the right action**."

---

## 2. Which languages and technologies did I use?

| Technology | What it is | Where it is used |
|---|---|---|
| **HTML5** | The *structure* of a web page (headings, buttons, tables) | Every `.html` file |
| **CSS3** | The *look*: colours, layout, fonts, animations | `assets/css/*.css` and the `<style>` in each design |
| **JavaScript (ES6+)** | The *behaviour*: logic, data, clicks, translation | `assets/js/*.js` |
| **SVG** (Scalable Vector Graphics) | Drawing shapes with code | All charts: gauge, bars, donut, world map, network map, radar |
| **JSON** | A text format for storing data | Saving alerts, settings and study results |

**Browser features (Web APIs) used:**

| API | What it does in SafeSight |
|---|---|
| `localStorage` | Saves alerts, notes, settings, language and study results, so they survive closing the browser |
| `sessionStorage` | Saves the login session when "Keep me signed in" is **not** ticked (cleared when the tab closes) |
| **Web Speech API** (`speechSynthesis`) | The **Read aloud** button speaks the alert in the chosen language. The code picks the best voice automatically (for Urdu: "Microsoft Uzma, Urdu (Pakistan)" in Edge) and speaks sentence by sentence. Settings shows which voice is used and has a **Test voice** button |
| **Web Audio API** | Plays a short beep for critical alerts, generated in code with no sound file |
| **Intl API** (`toLocaleString`, `Intl.DisplayNames`) | Shows numbers, dates and **country names** in the user's language automatically |
| **Blob + URL.createObjectURL** | Creates the **CSV file download** inside the browser |
| `hashchange` event | Page navigation in the app designs (`#/alerts`, `#/settings`, …) |
| `window.print()` | **Print / save as PDF** for the report |

**Why no framework (React, Angular) and no backend?**
- The examiner and supervisor can run it by **double-clicking a file**, with no installation and no internet.
- It's easier to explain: I wrote everything myself, and every line can be traced.
- A real product would use a framework (for example React) and a backend server. I mention this as **future work**.

**Type of application:** a **client-side (front-end) web application**. All processing happens in the browser.
The security data is **simulated**: realistic copies of real log formats, but not from a real network.

---

## 3. Folder structure: what each file does

```
Project FYP/
├── index.html            Home page: choose a design
├── login.html            Sign-in page (for designs 11–13)
├── technical.html        The "technical dashboard" baseline (for comparison)
├── study.html            The user study (evaluation) + results + statistics
├── START-HERE.bat        Opens index.html in the browser
├── designs/              13 dashboard designs (1–5 classic, 6–10 pro, 11–13 app)
└── assets/
    ├── css/
    │   ├── base.css      Basic components: alert card, buttons, gauge, charts
    │   ├── pro.css       World map, network map, scan, radar, heatmap …
    │   └── app.css       Tables, side panel, forms, switches, dark theme
    ├── js/
    │   ├── i18n.js       All alert texts + interface words in 6 languages
    │   ├── i18n-extra.js / i18n-app.js   More translated words
    │   ├── data.js       Generates the simulated security events (the "raw logs")
    │   ├── engine.js     THE BRAIN: technical → human translation, risk score, saving
    │   ├── ui.js         Draws the widgets (alert cards, charts, timeline …)
    │   ├── pro.js        Advanced widgets (map, network, scan, radar …)
    │   └── app.js        Web-app features (pages, table, notes, settings, search …)
    └── previews/         Screenshots used on the home page
```

---

## 4. How the system works (data flow)

```
 data.js                engine.js                         ui.js / pro.js / app.js          design .html
 ─────────              ──────────                        ───────────────────────          ─────────────
 Simulated raw   ──►    1. Store events (localStorage) ──► Draw widgets in every    ──►    Each design just
 security logs          2. Translate technical → human     element marked                  decides WHERE
 (SSH, IDS,             3. Calculate risk score            data-w="…"                      widgets go and
 Defender …)            4. Notify widgets: SS.emit()                                       HOW they look (CSS)
```

**Key idea 1: one engine, many designs.**
Each design is only HTML and CSS. A design places markers such as `<div data-w="gauge"></div>` or
`<div data-w="alerts"></div>`, and `ui.js` fills them in. That's how 13 different designs share the same features
with no duplicated code.

**Key idea 2: the observer pattern (publish/subscribe).**
Widgets register with `SS.on(render)`. When data changes (a new alert, an alert marked fixed, a new language),
the engine calls `SS.emit()`, and every widget re-draws itself. This is the same idea that frameworks like React
use internally.

**Key idea 3: the same data in every tab.**
Data is saved in `localStorage`. The browser fires a `storage` event in other open tabs, so the technical view and a
human view open side by side update together.

---

## 5. The main algorithms (explain these confidently)

### 5.1 Technical → human translation (template-based natural language generation)
Each alert type has a template in each language, with placeholders:

```js
brute_force: {
  t: 'Possible unauthorized login attempt',
  w: 'Someone tried to sign in to {device} {count} times using wrong passwords.',
  y: 'This often means someone is guessing passwords …',
  d: ['Check that you recognise this login activity.', 'Change the password …']
}
```
The engine replaces `{device}` with a friendly name ("192.168.1.10" becomes "Main Server") and `{count}` with the
number, formatted for the chosen language. **Why templates and not AI?** They're predictable, always correct,
fast, work offline, and are easy to check by a native speaker. (Using an LLM is future work.)

### 5.2 Recognising a pasted log line (rule-based classifier)
The "Translate a technical alert" box uses **regular expressions (regex)**: patterns that search text.
The rules are checked in priority order, and the first match decides the alert type:

| If the text contains… | Alert type |
|---|---|
| `ransom`, `.locked`, `mass file rename` | Ransomware |
| `4624`, `successful login`, `geo=` | Login from unusual location |
| `failed password`, `4625`, `brute force` | Password guessing (brute force) |
| `:445`, `smb`, `eternalblue` | File sharing exposed |
| `scan`, `nmap` | Port scan |
| `trojan`, `virus`, `quarantine` | Malware |
| `CVE-…`, `cvss` | Vulnerable software |
| `KB…`, `missing update` | Missing updates |
| `dns`, `phish`, `domain` | Dangerous website |
| `dhcp`, `mac address` | New device |

It also extracts details with regex: the internal IP address (to find the device), the number of attempts, the
country and the file name. The order matters: ransomware is checked first because it is the most serious.

### 5.3 Risk score (0–100)
```
risk = sum of weights of all OPEN alerts   (maximum 100)
weights: Critical = 30, High = 14, Medium = 6, Low = 2

0–24 → Safe   25–49 → Caution   50–74 → At risk   75–100 → Danger
```
Example: 3 High + 2 Medium + 1 Low = 42 + 12 + 2 = **56 → "At risk"**. Marking an alert fixed removes its weight.

### 5.4 Device health and the security grade
- **Device health** = 100 − (Critical 55, High 30, Medium 15, Low 8 for each open alert on that device).
  80 or more is Healthy, 50–79 is Needs attention, and below 50 is At risk.
- **Security health check (radar)** gives 5 areas a score with the same idea: Passwords, Updates, Network,
  Antivirus and Safe browsing. The average becomes a **grade**: A ≥ 90, B ≥ 80, C ≥ 65, D ≥ 50, otherwise F.

### 5.5 The alert status workflow (designs 11–13)
`New → In progress → Resolved`, with the option to **reopen**. Every change is written to the alert's **history**
and to the **activity log** (an audit trail), with time and user. This is how real ticketing and SIEM tools work.

---

## 6. The cybersecurity behind each alert (in simple words)

| Alert in SafeSight | Real technical name | What the attacker is doing | Example in the raw log |
|---|---|---|---|
| Possible unauthorized login attempt | **Brute-force attack** | Guessing passwords many times | `sshd: Failed password for root … [repeated 47 times]` |
| Login from an unusual location | **Account compromise / impossible travel** | Logged in with a stolen password | Windows **Event ID 4624** (successful logon) from a foreign IP |
| Someone is checking your network | **Port scan** (tool: **Nmap**) | Looking for open "doors" (ports) | Suricata: `ET SCAN NMAP -sS` |
| File-sharing service exposed | **SMB on port 445 / EternalBlue (MS17-010)** | The weakness used by **WannaCry** ransomware | `ET EXPLOIT Possible ETERNALBLUE …:445` |
| Connection to a dangerous website | **Phishing / malicious domain** (found through **DNS** logs) | Stealing passwords through a fake site | `query[A] micros0ft-account[.]top … ThreatIntel MATCH` |
| New device joined your network | **Rogue device** (found through **DHCP** logs) | An unknown device using your Wi-Fi | `DHCPACK … (unknown-host)` |
| Virus found and blocked | **Malware quarantined** (e.g. **Emotet** trojan) | A harmful file was caught | Microsoft Defender **Event ID 1117** |
| Files being locked by ransomware | **Ransomware** | Encrypting files and demanding money | Sysmon **Event ID 11**: mass `*.locked` file creation |
| Security update needed | **Known vulnerability**: **CVE** with a **CVSS** score | Using a known software bug | `CVE-2023-4863 CVSS 8.8` (Chrome / libwebp) |
| Missing security updates | **Missing patches** | Old software with known holes | WSUS: `missing=3 [KB5032189 …]` |

**Important terms:**
- **SIEM** (Security Information and Event Management): software that collects logs from many sources (for example Splunk, Wazuh). Our `technical.html` imitates one.
- **IDS** (Intrusion Detection System): watches network traffic for attacks (for example **Suricata**, Snort).
- **CVE**: a public ID for a known vulnerability (`CVE-year-number`).
- **CVSS**: a severity score from 0 to 10 for a vulnerability.
- **Sysmon**: a Windows tool that logs detailed system activity.
- **Event ID 4625 / 4624**: Windows log codes for a failed or successful login.
- **Port**: a numbered "door" on a computer (22 = SSH, 445 = SMB/file sharing, 3389 = Remote Desktop).

---

## 7. Security features inside my own code (examiners like these)

| Feature | What it protects against | Where |
|---|---|---|
| **HTML escaping** (`esc()` function) | **XSS (Cross-Site Scripting)**: text such as `<script>` in a pasted log is shown as text, never run | `ui.js` |
| **CSV-injection protection** | A value starting with `=`, `+`, `-` or `@` could run as a formula in Excel, so we add `'` in front | `app.js` → `exportCsv()` |
| **Login lockout** | **Brute force** on our own login: 5 wrong tries lock it for 30 seconds | `login.html` |
| **Safe redirect check** | **Open redirect**: after login we only go to our own pages (checked with a regex) | `login.html` |
| **Password not in the URL**, `type="password"`, `autocomplete` | Shoulder-surfing and leaking via history | `login.html` |
| **Session vs remember-me** | Uses `sessionStorage` unless "Keep me signed in" is ticked | `login.html` |
| **Activity log (audit trail)** | Accountability: who changed what and when | `app.js` |
| **Confirmation before reset** | Error prevention | Settings page |

**Be honest about this limitation:** *"The login is a client-side demo. In a real system the password would be checked
on a server, stored as a **bcrypt hash**, sent over **HTTPS**, and the session would be a secure cookie or a JWT.
Anyone could read the demo password in the source code, which is acceptable for a prototype but not for production."*
Saying this shows you understand real security.

---

## 8. Human-centred design (HCI) decisions

| Principle | How SafeSight applies it |
|---|---|
| **Plain language** | No jargon: "Someone tried to sign in 47 times", not "SSH brute force" |
| **Three-question model** | Every alert: *What happened? Why does it matter? What should I do?* |
| **Progressive disclosure** | A short summary first; "Explain" and "Technical details" are shown only when needed |
| **Actionable guidance** | "What to do now" lists the most important first steps |
| **Colour + icon + word** | Severity never relies on colour alone, so colour-blind users can still read it |
| **Nielsen's heuristics** | *Visibility of system status* (status bar, risk score), *User control and freedom* (Undo, Reopen), *Error prevention* (confirm reset), *Recognition rather than recall* (icons + labels), *Help* (tooltips, shortcuts) |
| **Accessibility** | 6 languages + right-to-left layout, Read aloud, Large text, keyboard navigation, ARIA labels, respects "reduce motion" |
| **Consistency** | Same alert card and same severity colours in every design |

---

## 9. Evaluation (the user study)

- **Research question:** *Do non-technical users identify security threats more accurately with a human-centred
  dashboard than with a technical dashboard?*
- **Design:** **within-subjects** (every participant sees both formats) and **counterbalanced**
  (group A and group B see different alerts in each format, so every alert is tested both ways). The order is shuffled
  to reduce learning effects.
- **Measures for each alert:** Q1 threat identified correctly, Q2 severity correct, Q3 correct action, time taken, and confidence (1–5).
  At the end, each participant says which format they preferred.
- **Statistics:** a **paired t-test** on each person's accuracy (human-centred minus technical).
  `t = mean of differences ÷ (standard deviation ÷ √n)`. If **p < 0.05**, the difference is statistically significant.
- **Output:** charts on the results page, plus CSV export for Excel or SPSS.

**Hypothesis:** H1: accuracy is higher with the human-centred format. H0: there is no difference.

---

## 10. How to run it in front of the examiner

1. Double-click **`START-HERE.bat`**.
2. Click **Design 11 (Atlas)** and sign in with **admin / safesight**.
3. Show the Overview, then **Simulate an attack** (in the status bar). Three alerts arrive and the score turns red.
4. On **Alerts**, search for "server", sort by severity, click an alert, click **Start working on it**, add a note, mark it resolved, then click **Undo**.
5. **Settings**: change the language to Urdu (the page flips to right-to-left), then switch to Dark mode.
6. Open **technical.html** to show the "before" view, and **study.html** to show the evaluation.

---

## 11. Limitations and future work

| Limitation | Future work |
|---|---|
| Data is simulated | Connect to real tools: **Wazuh**, **Suricata** or the Windows Event Log through a small backend (Node.js or Python) |
| Login is client-side only | A real server with hashed passwords, HTTPS and roles (admin / staff) |
| Rule-based recogniser (10 alert types) | More rules, or machine learning / an LLM to explain unseen alerts |
| Data stored in one browser | A database (for example PostgreSQL) shared by the team |
| Translations not checked by professional translators | Review by native speakers; add more languages |
| Small user study | More participants, real SOC staff, and a SUS (System Usability Scale) questionnaire |

---

## 12. Likely viva questions, with short answers

**About the project**
1. **What problem does your project solve?** Security alerts are too technical for normal users, so they ignore threats. SafeSight explains them in plain language with clear actions.
2. **Who are the users?** Non-technical staff in small offices, home users, and managers without IT knowledge.
3. **What makes it "human-centred"?** Plain language, the three-question model, recommended actions, multiple languages, accessibility features, and the fact that I evaluated it with users.
4. **Why six languages?** Many users understand warnings better in their first language (for example Urdu or Hindi), and Arabic and Urdu need right-to-left layout. This shows the design works for different users.

**About the technology**
5. **Which languages did you use?** HTML for structure, CSS for design, JavaScript for logic, and SVG for charts. There are no frameworks.
6. **Why not React or a backend?** To keep it portable and runnable offline for the demo. A production version would add a backend and could use React.
7. **Where is the data stored?** In the browser's `localStorage` as JSON.
8. **How do the 13 designs share code?** Each design has `data-w` markers. One shared engine fills them, and only the CSS differs.
9. **How does translation work?** Each alert type has a template per language with placeholders (`{device}`, `{count}`) that the engine fills in.
10. **How does right-to-left work?** When Urdu or Arabic is chosen we set `<html dir="rtl">`, and the CSS uses logical properties (`margin-inline-start`) so the layout mirrors automatically.
11. **How did you make the charts?** By hand with SVG: rectangles for bars, arcs for the gauge, circles with dash patterns for the donut. No chart library.
12. **How does the world map work?** The continent outlines are polygons. Dots are drawn where a point is inside a polygon (a point-in-polygon test). Attack lines are curved paths animated from the attacker's country to the office.
13. **How does the page change without reloading?** A **hash router**: the URL changes to `#/alerts`, a `hashchange` event fires, and JavaScript draws that page.
14. **What is the observer pattern in your code?** Widgets subscribe with `SS.on()`, and the engine notifies them with `SS.emit()` when data changes.

**About security**
15. **What is a brute-force attack?** Trying many passwords until one works. We detect it from repeated failed logins.
16. **What is a port scan?** Checking which network ports are open, usually the first step of an attack (tool: Nmap).
17. **What is CVE and CVSS?** CVE is the ID of a known vulnerability. CVSS is its severity score from 0 to 10.
18. **What is ransomware and why is "disconnect the network" the first step?** It encrypts files for money. Disconnecting stops it from spreading to other computers.
19. **What is a SIEM?** A system that collects and analyses logs from many devices (for example Splunk or Wazuh).
20. **What is XSS and how did you prevent it?** Injecting a script into a page. Every text is escaped with the `esc()` function before it is shown.
21. **What is CSV injection?** Spreadsheet formulas hidden in exported data. We neutralise values that start with `= + - @`.
22. **Is your login secure?** It's a demo. It has a lockout and a safe redirect, but real authentication must happen on a server with hashed passwords and HTTPS.
23. **What is an open redirect?** When a site sends users to any URL given in a parameter. Attackers use it for phishing. We only allow our own page names.

**About the evaluation**
24. **How did you evaluate the dashboard?** With a within-subjects, counterbalanced user study comparing technical and human-centred formats.
25. **What did you measure?** Accuracy on threat, severity and action, plus time, confidence and preference.
26. **Why counterbalancing?** So results don't depend on which alerts happened to be shown in which format, or on learning.
27. **Which statistical test, and why?** A paired t-test, because the same people used both formats (paired data).
28. **What does p < 0.05 mean?** There is less than a 5% probability that the difference happened by chance.
29. **What are the threats to validity?** A small sample, simulated alerts, participants from a similar background, and learning effects (reduced by shuffling).

**About design decisions**
30. **Why show colour and icon and text for severity?** About 8% of men are colour-blind, so colour alone isn't enough.
31. **What is progressive disclosure?** Showing simple information first and details only when the user asks.
32. **Why the "Undo" feature?** Nielsen's heuristic "user control and freedom": mistakes should be easy to reverse.
33. **Why does the risk score use weights?** One critical alert (ransomware) is more dangerous than several low ones, so the weights reflect severity.
34. **How did you decide the steps in "What should I do?"** From common guidance (for example national cybersecurity agencies' advice on passwords, updates, phishing and ransomware), written in plain language.

**Tricky ones**
35. **What would you change if you had more time?** Connect real logs (Wazuh), add a backend with real authentication, and run a bigger study.
36. **What was the hardest part?** Supporting six languages including right-to-left, and keeping one engine working across many designs.
37. **Can it handle real data?** The engine takes events in a simple format, so a backend could convert real Wazuh or Suricata alerts into this format.
38. **How is this different from existing tools?** Tools like Splunk show technical data for experts. SafeSight targets non-experts with explanations and actions.

---

## 13. Mini glossary

| Word | Meaning |
|---|---|
| **Front-end** | The part of software that runs in the browser (what the user sees) |
| **Back-end** | The server part (databases, real authentication) |
| **DOM** | The browser's model of the page that JavaScript can change |
| **Event listener** | Code that runs when something happens (a click or a key press) |
| **Regex** | A text-search pattern, for example `/failed password/i` |
| **JSON** | A text format for data: `{"user":"admin"}` |
| **localStorage** | Browser storage that stays after closing the browser |
| **SVG** | Images drawn with code (lines, circles, paths) |
| **RTL** | Right-to-left languages (Urdu, Arabic) |
| **CSV** | A simple spreadsheet file (comma-separated values) |
| **Hash router** | Navigation using `#/page` in the URL, without reloading |
| **Audit trail** | A record of who did what and when |
