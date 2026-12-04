<!-- Add your icon at .github/assets/icon.png and uncomment the next three lines
<p align="center">
  <img src=".github/assets/icon.png" width="112" alt="CandleTasks icon">
</p>
-->

<h1 align="center">CandleTasks</h1>

<p align="center">
  <b>A cozy sticky-note to-do app with a daily streak candle.</b><br>
  Type a task in plain words, finish one a day, and keep the flame alive.<br>
  Free and open source. No account, no cloud, no tracking.<br>
  <sub>For Windows 10 and 11.</sub>
</p>

<p align="center">
  <a href="https://github.com/Achiever10123/CandleTasks/releases/latest"><img src="https://img.shields.io/badge/Windows-Installer-0078d4?style=for-the-badge" alt="Download the Windows installer"></a>
  <a href="https://github.com/Achiever10123/CandleTasks/releases/latest/download/CandleTasks-portable.exe"><img src="https://img.shields.io/badge/Windows-Portable-3a6ea5?style=for-the-badge" alt="Download the portable version"></a>
</p>

<p align="center">
  <sub>Every file and older version is on the <a href="https://github.com/Achiever10123/CandleTasks/releases"><b>releases page</b></a> · First launch warning? <a href="#first-launch"><b>Read this</b></a></sub>
</p>

<!-- Add a screenshot at .github/assets/screenshot.png and uncomment
<p align="center">
  <img src=".github/assets/screenshot.png" alt="CandleTasks showing a list of tasks, the streak flame and an alarm" width="100%">
</p>
-->

<p align="center">
  <a href="#whats-new"><b>What's new</b></a> ·
  <a href="#tasks"><b>Tasks</b></a> ·
  <a href="#streak"><b>Streak</b></a> ·
  <a href="#alarms"><b>Alarms</b></a> ·
  <a href="#everyday"><b>Every day</b></a> ·
  <a href="#shortcuts"><b>Shortcuts</b></a> ·
  <a href="#privacy"><b>Privacy</b></a> ·
  <a href="#feedback"><b>Report a bug</b></a> ·
  <a href="CONTRIBUTING.md"><b>Contributing</b></a>
</p>

<p align="center">
  <a href="https://github.com/Achiever10123/CandleTasks/releases/latest"><img alt="Version" src="https://img.shields.io/github/v/release/Achiever10123/CandleTasks?label=version&color=c97b2a"></a>
  <img alt="Windows 10 and 11" src="https://img.shields.io/badge/Windows-10%20%7C%2011-0078d4">
  <img alt="Built with Electron" src="https://img.shields.io/badge/built%20with-Electron-47848f">
  <img alt="License: MIT" src="https://img.shields.io/badge/license-MIT-blue">
  <a href="https://github.com/Achiever10123/CandleTasks/releases"><img src="https://img.shields.io/github/downloads/Achiever10123/CandleTasks/total" alt="Downloads"></a>
</p>

## What is CandleTasks?

Most to-do apps want an account, a subscription and your attention. CandleTasks is a small, warm window
that sits on your desktop like a sticky note and asks for one thing a day: finish *something*.

Type **`call Sam fri 3pm`** and it knows the date and the time. Tick the circle when it's done, and a
candle flame on the title bar grows with every day you keep going. Miss a day and you get a free grace
day, then streak freezes to cover you. Going on holiday? Pause the streak and nothing is lost.

It is one small app with everything in it: lists, repeats, tags, alarms, reminders, a mini mode for a
corner of your screen, and a quick-add shortcut that works from any other app. Your tasks live in a plain
file on your computer.

<table>
<tr>
<td width="25%" valign="top">

**🗣 Plain words**<br>
Write the task the way you'd say it. Dates, times, repeats, tags and priority are picked out for you.

</td>
<td width="25%" valign="top">

**🔥 A streak that forgives**<br>
A grace day, streak freezes you earn and a pause for holidays. Built to motivate, not to nag.

</td>
<td width="25%" valign="top">

**⏰ Alarms**<br>
One-time or repeating, linked to a task, with five sounds, snooze and a window that comes to the front.

</td>
<td width="25%" valign="top">

**🔒 Yours alone**<br>
No account, no cloud, no telemetry. Tasks stay in a file on your PC, or in a folder you choose to sync.

</td>
</tr>
</table>

---

<a name="download"></a>

# ⬇️ Download

<table>
<tr>
<td width="50%" align="center" valign="top">

**🪟 Installer**<br><sub>Windows 10 and 11, 64-bit</sub>

<a href="https://github.com/Achiever10123/CandleTasks/releases/latest"><img src="https://img.shields.io/badge/x64-Installer-0078d4?style=for-the-badge" alt="Windows installer"></a><br>
<sub>Installs for you only (no admin rights needed), adds a Start menu entry and a desktop shortcut, and updates itself.</sub>

</td>
<td width="50%" align="center" valign="top">

**💾 Portable**<br><sub>Windows 10 and 11, 64-bit</sub>

<a href="https://github.com/Achiever10123/CandleTasks/releases/latest/download/CandleTasks-portable.exe"><img src="https://img.shields.io/badge/x64-Portable-3a6ea5?style=for-the-badge" alt="Portable version"></a><br>
<sub>One .exe that runs without installing, good for a USB stick. It tells you when a newer version exists.</sub>

</td>
</tr>
</table>

<p align="center"><sub>Already installed? <b>Settings › App updates</b> checks for a new version and installs it in place. Only the parts that changed are downloaded.</sub></p>

<a name="first-launch"></a>

<details>
<summary><b>⚠️ First launch: the app isn't code-signed</b> <sub>how to allow it on Windows</sub></summary>

CandleTasks is free and has no paid code-signing certificate, so Windows doesn't know who made it and
asks once before opening it. The whole source is in this repository.

1. If your browser warns that the file isn't commonly downloaded, choose **Keep** (in Edge:
   **⋯ › Keep › Show more › Keep anyway**).
2. When the installer shows **Windows protected your PC** (SmartScreen), click **More info**, then
   **Run anyway**.

You do this once; updates open normally.

On Windows 11 with **Smart App Control** turned on, unsigned apps are blocked with no *Run anyway* button.
The only way past it is turning Smart App Control off (Windows Security › App & browser control).

</details>

---

<a name="whats-new"></a>

# ✨ New in 1.2

<table>
<tr>
<td width="33%" valign="top">

**⏰ [Alarms](#alarms)**<br>
Set an alarm from the bell in the title bar, or from any task. Five sounds, a volume you choose, snooze
and a ringing window that comes to the front.

</td>
<td width="33%" valign="top">

**⏸ [Pause your streak](#streak)**<br>
Going away or ill? Pause it and no day counts as missed, for up to 30 days.

</td>
<td width="33%" valign="top">

**🎁 [Free freezes](#streak)**<br>
Everyone starts with one free streak freeze, and you get another after every update. Freezes are now
earned every 3 days instead of 7.

</td>
</tr>
<tr>
<td valign="top">

**🌙 Evening nudge**<br>
If a streak is running and nothing is done by the time you choose, you get one gentle reminder.

</td>
<td valign="top">

**📖 A clearer help page**<br>
Press <kbd>F1</kbd>: collapsible sections, larger text and short lines.

</td>
<td valign="top">

**💬 Report a bug or ask for a feature**<br>
<b>Settings › Report</b> opens a pre-filled issue on GitHub.

</td>
</tr>
</table>

The window-opacity setting has been removed. Everything else, including your tasks and streak, carries
over when you update.

---

<a name="tasks"></a>

# ✅ Tasks

## 🗣 Add tasks in plain words

Type what you would say and press <kbd>Enter</kbd>. A preview under the box shows what was understood
before you add it.

| You type | You get |
|---|---|
| `call Sam fri 3pm` | Due Friday at 3:00 PM |
| `gym every mon wed fri` | Repeats on those days |
| `pay rent monthly on the 1st` | Repeats on day 1 of every month |
| `water plants 3 days after done` | Comes back 3 days after you finish it |
| `report #work !high` | Tagged `work`, high priority |

Priority is `!low`, `!med` or `!high`. Prefer clicking? The **Due**, **Repeat** and **Priority** boxes
under the input do the same.

## 🗂 Organise

- **Lists** are separate boards, shown as tabs. Double-click a tab to rename it. Drag a task onto a tab to move it.
- **Views:** *Today*, *Overdue* and *Next 7 days* gather tasks from every list.
- **Tags:** click a tag to filter by it; right-click it to choose its color.
- **Details:** the chevron on a task opens notes, steps, tags, repeat, due date and *move to list*.
- **Pin, reorder, sort:** pin a task to the top, drag to reorder, sort by priority or due date.
- **Archive and undo:** archive what you're done with and restore it later. <kbd>Ctrl</kbd> + <kbd>Z</kbd> undoes the last action.
- **Search:** <kbd>Ctrl</kbd> + <kbd>F</kbd> filters as you type.

---

<a name="streak"></a>

# 🔥 The streak

<!-- Add a screenshot of the streak window at .github/assets/streak.png and uncomment
<p align="center"><img src=".github/assets/streak.png" alt="The streak window with the flame, freezes and a week of days" width="60%"></p>
-->

Finish at least one task a day to grow your streak. Click the flame to see your week, month and stats.

| | |
|---|---|
| **Grace day** | The first day you miss is forgiven. Your streak is safe. |
| **Streak freezes** | Miss another day in a row and one freeze is used for each extra missed day. You earn a freeze every **3 days** of streak, and hold up to **3**. |
| **Free freeze** | Every new user starts with **1**, and you get another after **every update** (never above 3). |
| **Running out** | With no freeze left to cover a missed day, the streak resets to 0 and starts again at 1 with your next task. |
| **Pause** | Open the flame and press **Pause streak** before a holiday or when you're unwell. No day counts as missed while it is on. It ends when you press **Resume**, finish a task, or after **30 days**. |
| **Evening nudge** | A single reminder at the time you pick (8 PM by default) if a streak is running and nothing is done yet. Silent while paused. |
| **Flame colors** | The flame changes color at 3, 7, 14, 30, 60, 100 and 365 days, with a burst of confetti. |

The streak is worked out from your last completed day, so the freezes shown always match the days
you've missed, even before your next task. The rules are in [`streak-rules.js`](streak-rules.js) and are
covered by tests.

---

<a name="alarms"></a>

# ⏰ Alarms

<!-- Add a screenshot of the alarm list at .github/assets/alarms.png and uncomment
<p align="center"><img src=".github/assets/alarms.png" alt="The alarm list and the ringing alarm window" width="60%"></p>
-->

Click the **bell** in the title bar to open your alarms, or hover any task and click its bell to set an
alarm for that task (at its due time, if it has one).

- **Quick timers:** one tap for 5, 15, 30 minutes or 1 hour.
- **Schedules:** once on a date, every day, weekdays, or the days you pick.
- **Linked to a task:** the alarm shows the task's name. If the task is already done, the alarm stays quiet.
- **When it rings:** you get a desktop notification, the window comes to the front (even from the tray) and
  the taskbar flashes. **Snooze** for 5, 10 or 30 minutes, **Dismiss**, or **Mark task done**.
- **Five sounds and a volume you choose:** Beep, Chime, Bell, Digital or Soft, in **Settings**, with a *Test* button.
  Alarms ring even when the app's speaker icon is muted, and each alarm has its own sound switch.
- **Saved and safe:** alarms are stored with your tasks, so they survive a restart, sync with your sync
  folder and are included in backups. An alarm missed while the app was closed rings when you open it
  (up to 12 hours late for one-time alarms, 1 hour for repeating ones).

---

<a name="everyday"></a>

# 🪟 Every day

- **Mini mode** (<kbd>Ctrl</kbd> + <kbd>M</kbd>) shrinks the window to a quick input and today's tasks.
- **Quick add from any app:** <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>N</kbd> opens a small box to add a task without switching windows.
- **Tray:** with *Minimize to tray* on, the app keeps running quietly. Overdue tasks show as a number badge on the icon.
- **Reminders:** an optional daily reminder, a notification when a task with a due time becomes overdue, and a weekly review on Sundays.
- **Look:** dark or light, theme colors (or your own), several UI styles and a compact mode.
- **Always on top, snap to a screen edge, launch at login:** all in Settings.
- **Sync:** point the app at a Dropbox, OneDrive or Syncthing folder to share tasks and streak between computers.
- **Backup and restore:** one file with your tasks, lists, streak, alarms and preferences.

<a name="shortcuts"></a>

## ⌨️ Keyboard shortcuts

| Shortcut | What it does |
|---|---|
| <kbd>Ctrl</kbd> + <kbd>N</kbd> | New task |
| <kbd>Ctrl</kbd> + <kbd>F</kbd> | Search tasks |
| <kbd>Ctrl</kbd> + <kbd>Z</kbd> | Undo the last action |
| <kbd>Ctrl</kbd> + <kbd>M</kbd> | Mini mode on or off |
| <kbd>Ctrl</kbd> + <kbd>Alt</kbd> + <kbd>N</kbd> | Quick add from any app |
| <kbd>↑</kbd> <kbd>↓</kbd> | Select a task |
| <kbd>Space</kbd> | Complete the selected task |
| <kbd>Del</kbd> | Archive the selected task |
| <kbd>Enter</kbd> | Add a task or save an edit |
| <kbd>Esc</kbd> | Cancel, clear search, close windows |
| <kbd>F1</kbd> | Open the help page |

---

<a name="privacy"></a>

# 🔒 Privacy and security

- Everything stays on your computer unless you point the app at a sync folder. There is **no telemetry and no
  account**. The only network request the app makes is the update check against this project's GitHub
  Releases page, which you can turn off in **Settings › Check for updates automatically**.
- The windows run sandboxed, with no Node access, a strict Content-Security-Policy and no navigation or
  pop-ups. Messages to the main process are accepted only from the app's own pages.
- Anything read from disk (tasks, streak, backups, settings, alarms) is treated as untrusted and validated, because
  sync folders and backup files can be edited by other people or programs.
- **Report** opens your browser on GitHub with text you wrote. Nothing is sent from the app itself.

Found a security problem? Please report it privately rather than in a public issue.

## Where your data is stored

| File | Purpose |
|---|---|
| `%APPDATA%\candletasks\tasks.json` | Your tasks, lists and alarms. This is the file the app reads and writes |
| `%APPDATA%\candletasks\tasks.md` | A human-readable copy, rewritten on every save. Editing it does **not** change your tasks |
| `%APPDATA%\candletasks\streak.json` | Streak history |
| `%APPDATA%\candletasks\settings.json` | App settings |
| `Documents\CandleTasks Backups\` | Backups made from Settings, plus an automatic safety copy before every restore |

If you choose a sync folder, `tasks.json`, `tasks.md` and `streak.json` live there instead. If a data file
ever can't be read, the app keeps a `*.corrupt-<id>.json` copy next to it and refuses to overwrite it from the
quick-add box.

---

<a name="get-started"></a>

# 🚀 Get started

1. **Download** the installer or the portable version ([above](#download)) and open it.
2. **Type a task** and press <kbd>Enter</kbd>. Try `buy milk tomorrow 9am`.
3. **Tick it off.** Your streak starts at 1.
4. **Press <kbd>F1</kbd>** any time for the help page.

<a name="feedback"></a>

# 💬 Report a bug or ask for a feature

Open **Settings › Report**, choose *Report a bug* or *Request a feature*, write a few lines and press
**Open on GitHub**. It opens a new issue in your browser with your words filled in (and, if you leave the
box ticked, the app version and Windows version). You need a free GitHub account to post it.

You can also [open an issue](https://github.com/Achiever10123/CandleTasks/issues/new) directly.
Pull requests are welcome: see [CONTRIBUTING.md](CONTRIBUTING.md).

---

<details>
<summary><h2>🛠 Build and run from source</h2> <sub>Node.js, Electron and the tests</sub></summary>

You need [Node.js](https://nodejs.org) 18 or newer.

```sh
git clone https://github.com/Achiever10123/CandleTasks.git
cd CandleTasks
npm install
npm start          # run the app
npm test           # run the tests
npm run build      # Windows installer and portable .exe in dist/
```

`npm run build:portable` builds just the portable file. The tests need no Electron install: they cover the
plain-word parser, the data validation, the streak and alarm rules, the update flow and the screens' logic.

Unsigned builds show a Windows SmartScreen warning on first run. Code signing is the only fix.

How the code is laid out, and how to publish a release, is in [CONTRIBUTING.md](CONTRIBUTING.md).

</details>

<details>
<summary><h2>🎨 Replace the icon</h2></summary>

1. Create or find a 256×256 `.ico` file (it can contain smaller sizes too).
2. Name it `icon.ico` and drop it in the project folder, replacing the existing one.
3. Run `npm run build` again.

</details>

## License

CandleTasks is free software, licensed under the [MIT License](LICENSE).
