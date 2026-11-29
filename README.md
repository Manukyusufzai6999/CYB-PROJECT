# SafeSight: a human-centred cybersecurity dashboard for non-technical users

**Final Year Project.** It turns technical security alerts (IP addresses, ports, CVE codes) into plain language
that anyone can understand, in **6 languages**. It also includes a **user study** that measures whether people
identify threats more accurately with it.

---

## 1. How to run it (no installation needed)

1. Open the `Project FYP` folder.
2. **Double-click `START-HERE.bat`** (or double-click `index.html`).
3. The dashboard opens in **Microsoft Edge**. Edge is recommended because it has natural voices for **Urdu**, Arabic,
   Hindi, Spanish and French, which **Read aloud** needs. Read aloud in these voices needs an internet connection.
   Chrome works for everything else, but it has no Urdu or Arabic voice.

That's it. There's no internet, server or installation involved. It works offline on any laptop.

> If the browser shows a blank page, right-click `index.html` → *Open with* → *Google Chrome* or *Microsoft Edge*.

---

## 2. What's inside

| Page | What it is |
|---|---|
| `index.html` | Home page. Introduces SafeSight and opens **Atlas** (the presented design). |
| `login.html` | **Sign-in page** for the app designs (demo account: `admin` / `safesight`) |
| `designs/11-atlas.html` | **Design 11 · Atlas** ✅ recommended: light security console with tabs (the light version of Design 7) |
| `design-exploration/12-haven.html` | **Design 12 · Haven** ✅: warm sidebar app, roomy and comfortable |
| `design-exploration/13-clarity.html` | **Design 13 · Clarity** ✅: minimal and very readable, with a mobile-app layout on phones |
| `design-exploration/6-aurora.html` | **Design 6 · Aurora** ⭐: dark frosted-glass panels on a glowing background |
| `design-exploration/7-command.html` | **Design 7 · Cyber Command** ⭐: a security operations centre wall (neon green on black) |
| `design-exploration/8-pulse.html` | **Design 8 · Pulse** ⭐: a bright modern app with a gradient hero |
| `design-exploration/9-orbit.html` | **Design 9 · Orbit** ⭐: the network map is the centre of the screen |
| `design-exploration/10-guardian.html` | **Design 10 · Guardian** ⭐: a friendly antivirus-app style with a big scan button |
| `design-exploration/1-harbor.html` | **Design 1 · Harbor**: calm and warm, with a sidebar (like a banking app) |
| `design-exploration/2-nightwatch.html` | **Design 2 · Nightwatch**: dark control-room style |
| `design-exploration/3-signal.html` | **Design 3 · Signal**: a traffic light and big text, the simplest design |
| `design-exploration/4-daybook.html` | **Design 4 · Daybook**: a newspaper-style daily security report |
| `design-exploration/5-tiles.html` | **Design 5 · Tiles**: a modern bento grid |
| `technical.html` | **Technical dashboard**: the same data shown like a real SIEM tool (the "before" for comparison) |
| `study.html` | **User study**: tests users and compares technical vs human-centred (exports CSV) |

All designs share the **same data**. Only the look and layout differ.
**Atlas is the design that is presented.** The home page links only to Atlas. The other designs stay in the `design-exploration` folder as a record of the design process, and you can still open them directly.
On the technical dashboard and the user study, the small black bar at the bottom-left (⌂ 🛡 ‹› ✓) jumps between Home, Atlas, the technical view and the study.

### Real web-app features in the App designs (11–13) ✅
These designs are complete multi-page web applications:
- **Sign-in page** with a demo account, show/hide password, "Keep me signed in", and a **lockout after 5 wrong attempts**
- **5 pages:** Overview · Alerts · Devices · Reports · Settings. You can bookmark each one, and the browser's Back button works.
- **Alerts table:** search (it also searches the raw logs, so IPs work too), filters (severity, type, status, device),
  sortable columns, pagination, select several alerts and **mark them resolved at once**, then **Undo**
- **Alert detail panel:** the full explanation, a status workflow **New → In progress → Resolved**, **notes**,
  a **history** of changes, and the original log line
- **Export to CSV** (protected against "CSV injection")
- **Devices page:** network map, health bars, and **rename a device**. The new name then appears in all alerts.
- **Reports page:** last 7 days, alerts per day, by type, most affected devices, the **activity log** (an audit trail of who did what), and print/PDF
- **Settings page:** language, **light/dark theme**, **large text**, pop-ups on/off, **sound for critical alerts**, read-aloud speed, reset data, sign out.
  Settings are saved, so they are still there after you close the browser.
- **Ctrl + K search** across pages, alerts and devices, plus **keyboard shortcuts** (press `?` to see them)
- Loading skeletons and smooth page transitions. Animations turn off automatically for users who choose "reduce motion" in their system settings.

### Extra features in the Pro designs (6–10) ⭐
- **Live attack map:** a world map with animated lines showing where attacks come from (country names are translated automatically)
- **Network map:** your office devices drawn as a network. Devices with problems glow, and moving dots show the traffic.
  **Click a device** to see only that device's alerts.
- **Device health cards:** a health score (0–100) for every device
- **Security scan button:** a radar animation with progress steps. It sometimes finds a new issue, which makes a good demo.
- **Security health check:** a radar chart (Passwords, Updates, Network, Antivirus, Safe browsing) with a **grade from A to F**
- **Animated risk ring**, **threat-level meter**, **severity donut chart**
- **KPI cards with mini trend charts** (alerts today, urgent, login attempts blocked, healthy devices)
- **Weekly activity heatmap** (7 days × 24 hours)
- **Live feed ticker**, **notification bell** with an unread count, **live clock**
- **Protection modules** (Design 10): the 4 modules as cards. Click one to filter the alerts.
- **Security tips carousel** and **Download report** (print or save as PDF)

### Features (in every design)
- **Security monitoring (4 modules):** login attempts, network events, viruses & malware, weak spots (vulnerabilities)
- **Risk visualisation:** risk score gauge (0–100), charts, timeline, severity indicators (colour **plus** icon **plus** word)
- **Recommendations:** each alert answers *What happened? Why does it matter? What should I do?*
- **"What to do now":** the 3 most important steps, ordered by seriousness
- **Language switcher:** English, اردو (Urdu), हिन्दी (Hindi), العربية (Arabic), Español, Français.
  Urdu and Arabic automatically switch the page to right-to-left.
- **Read aloud:** the browser speaks the alert (helps users with low literacy)
- **Technical details button:** shows the original raw log line, so you can see the translation side by side
- **Alert translator:** paste any raw log line and it explains it
- **Mark as fixed:** the risk score goes down when the user deals with an alert
- **Live demo** and **Simulate an attack** buttons for presentations

---

## 3. Demo script for your supervisor (about 5 minutes)

1. **Open `index.html`.** Show the before/after example at the top: the raw log line becomes the plain-language explanation.
2. **Open the technical dashboard** (‹› button). Say: *"This is how normal security tools show events.
   A non-technical person can't tell what is dangerous."*
3. **Open Design 11 (Atlas).** Sign in with `admin` / `safesight`. Show the Alerts page: search for "server",
   sort a column, click an alert to open the detail panel, click **Start working on it**, add a note, then **Mark as resolved**
   and click **Undo**. Show **Reports** and **Settings** (switch to Dark and to Large text).
   *(Optional)* Show a Pro design too, such as **Design 6 (Aurora) or Design 7 (Cyber Command)**. Say: *"Same events, but explained."* Click **Explain** on an alert
   to show the three questions: What happened / Why it matters / What to do. Point out the attack map and the network map,
   then **click a device** on the network map to filter its alerts. Click **Run security scan**.
4. **Change the language** to اردو or العربية. The whole dashboard, including the alerts, is translated
   and the layout flips to right-to-left.
5. Click **Simulate an attack**. Three alerts arrive (password guessing, then a strange login, then ransomware).
   The risk score turns red, and "What to do now" says to disconnect the laptop.
6. Click **Mark as fixed** on alerts and watch the risk score drop.
7. Scroll to **Translate a technical alert**. Click the **Sysmon** example, or paste any log line.
8. *(Optional)* Mention that Atlas was chosen after exploring 12 other visual directions (in the `design-exploration` folder).
9. **Open the User study** (✓ button). Explain the method (section 4) and show the Results page.
10. When you're done, click **Reset demo** to return to the starting data.

**Tip:** open `technical.html` and a design in **two browser windows side by side**, then click *Simulate an attack*.
Both update at the same time, which shows that the data is the same and only the presentation differs.

---

## 4. The evaluation ("measure whether users can correctly identify threats")

`study.html` runs a small **within-subjects, counterbalanced experiment**:

- Each participant sees **8 alerts**: **4 in technical format and 4 in human-centred format**.
- Participants alternate between group **A** and group **B**, so every alert is tested in both formats across participants.
  The order is shuffled to avoid learning effects.
- For each alert they answer:
  1. *What is happening?* (identifying the threat)
  2. *How serious is it?* (judging severity)
  3. *What should you do?* (choosing the right action)
  4. Confidence from 1 to 5. The time taken is also recorded automatically.
- At the end they say which format was easier.

The **Results** tab shows accuracy for each question, average time, confidence, preference, and a
**paired t-test** that tells you whether the difference is statistically significant (p < 0.05).
Click **Download (CSV)** to open the results in Excel or SPSS for your report.

**Suggested study:** 10–20 non-technical participants (friends, family, other departments).
Before the real study, run 1–2 sessions yourself to practise, then click **Delete all results**.

> Results are saved in the browser of the laptop you use. Run all sessions on the **same laptop and browser**,
> and download the CSV regularly as a backup.

---

## 5. How it works (for your report and viva)

```
 Simulated security tools           Translation engine                 Dashboard (5 designs)
 (SSH log, IDS, Windows events, ──► engine.js                     ──►  ui.js widgets + CSS theme
  antivirus, vulnerability scan)     1. recognise alert type           risk gauge, charts, timeline,
 data.js                             2. fill plain-language template   alert cards, language switch
                                       in the chosen language (i18n.js)
                                     3. calculate risk score
```

- **`assets/js/data.js`**: generates realistic but **simulated** security events (in the same formats as Suricata IDS,
  Windows Event Log, Microsoft Defender, Sysmon, DNS and a vulnerability scanner). No real network is monitored.
- **`assets/js/engine.js`**: the translation engine. A **rule-based classifier** (pattern matching) recognises
  the alert type, then fills a human template with the details (device name, number of attempts…).
  The **risk score** adds a weight for each open alert (Critical 30, High 14, Medium 6, Low 2), up to a maximum of 100.
  The levels are Safe (under 25), Caution (25–49), At risk (50–74) and Danger (75 or more).
- **`assets/js/i18n.js`**: every sentence in 6 languages. To add a language, copy the English block and translate it.
- **`assets/js/ui.js`**: draws the widgets (gauge, bar charts, timeline, alert cards, translator, live demo).
- **`assets/js/pro.js`** and **`assets/css/pro.css`**: the Pro widgets (world map, network map, scan, radar, heatmap,
  sparklines, ticker, bell, modules). All charts are hand-drawn SVG, with no chart library.
- **`assets/js/i18n-extra.js`**: translations for the Pro widgets.
- **`assets/js/app.js`**, **`assets/css/app.css`** and **`assets/js/i18n-app.js`**: the web-app layer (router, alerts table, detail panel,
  devices, reports, settings, activity log, search, shortcuts) and its translations.
- **`VIVA-GUIDE.md`**: everything you need to explain the project in your viva.
- **`assets/css/base.css`** and the `<style>` in each design file control how each design looks.

**Design principles you can mention:** plain language with no jargon; progressive disclosure (short summary first,
details on demand); severity shown by colour **plus** icon **plus** word (colour-blind safe); action-oriented recommendations;
multilingual with right-to-left support; read-aloud for accessibility; consistent risk levels everywhere.

**Limitations and future work:** the data is simulated (future work: connect to real Wazuh or Suricata logs);
the rule-based recogniser covers 10 alert types (future work: machine-learning or LLM-based translation);
results are stored locally in the browser.

**Technologies:** HTML5, CSS3 and plain JavaScript. There are no frameworks or libraries, and it works offline.
