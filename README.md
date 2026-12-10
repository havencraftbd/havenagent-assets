<div align="center">

<img src="assets/icon.svg" alt="HavenAgent Logo" width="116" />

# HavenAgent

<sub>
  <a href="https://github.com/havencraftbd/havenagent-assets/releases/latest">
    <img src="https://img.shields.io/github/v/release/havencraftbd/havenagent-assets?style=flat-square&color=22B8F0&label=Version" alt="Latest Version" />
  </a>
  &nbsp;·&nbsp;
  <strong>by Haven Team</strong>
</sub>

<br /><br />

**A complete AI coding studio, Linux terminal, code editor, and smart automation workspace — built natively for Android.**

[![Download APK](https://img.shields.io/badge/Download-Latest%20APK-F7B724?style=for-the-badge&logo=android&logoColor=111111)](https://github.com/havencraftbd/havenagent-assets/releases/latest)
[![Linux Runtime](https://img.shields.io/badge/Runtime-rootfs--v2-0B6DA8?style=for-the-badge&logo=linux&logoColor=white)](https://github.com/havencraftbd/havenagent-assets/releases/tag/rootfs-v2)
[![Early Preview](https://img.shields.io/badge/Status-Early%20Preview-2CD4C6?style=for-the-badge)](https://github.com/havencraftbd/havenagent-assets/releases)

<br />

[Screenshots](#-screenshots) •
[Download](#-download) •
[AI Agents](#-four-real-ai-coding-agents) •
[Features](#-core-features) •
[Install Guide](#-quick-installation) •
[Troubleshooting](#-android-12-phantom-process-killer) •
[Report a Bug](https://github.com/havencraftbd/havenagent-assets/issues/new?template=bug_report.md)

</div>

---

## 📸 Screenshots

<table width="100%">
  <tr>
    <td width="50%" align="center">
      <b>Clean AI Chat &amp; Live Metrics</b><br />
      <img src="assets/screenshots/chat.png" alt="HavenAgent Chat Screen" width="260" />
    </td>
    <td width="50%" align="center">
      <b>Mid-Chat Multi-Agent Switcher</b><br />
      <img src="assets/screenshots/agent-switch.png" alt="Mid-chat Agent & Model Switcher" width="260" />
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <b>Built-in Code Editor &amp; Linux Terminal</b><br />
      <img src="assets/screenshots/ide-terminal.png" alt="IDE & Linux Terminal" width="260" />
    </td>
    <td width="50%" align="center">
      <b>Page Overview Switcher</b><br />
      <img src="assets/screenshots/page-overview.png" alt="Page Overview Switcher" width="260" />
    </td>
  </tr>
</table>

---

## 📦 Download

All official **HavenAgent** APKs and Linux runtime packages are published right here on the [**Releases**](https://github.com/havencraftbd/havenagent-assets/releases) page.

| File | Target Device | Recommended For |
| :--- | :--- | :--- |
| **`HavenAgent-vX.X.X.apk`** | **ARM64 / ARMv7** | Standard Android phones & tablets *(most users)* |
| **`HavenAgent-vX.X.X-x86_64.apk`** | **x86_64** | Android emulators & Intel/AMD Chromebooks |
| **`SHA256SUMS.txt`** | **Verification** | SHA-256 checksums for verifying APK integrity *(included starting after `v1.0.3`)* |
| **`havenagent-rootfs-arm64.zip`** | **ARM64** | Full built-in Linux environment *(downloaded automatically inside the app from [`rootfs-v2`](https://github.com/havencraftbd/havenagent-assets/releases/tag/rootfs-v2))* |

> **Package ID:** `ai.havenag` — installs cleanly side-by-side with Termux and other terminal apps without any conflict.

### 🔐 Verify Download Integrity (SHA-256)

Each new release includes a `SHA256SUMS.txt` file. You can verify your downloaded APK before installing:

```bash
# Linux / macOS / Termux
sha256sum -c SHA256SUMS.txt

# Windows PowerShell
Get-FileHash HavenAgent-vX.X.X.apk -Algorithm SHA256
```

---

## 🤖 Four Real AI Coding Agents

HavenAgent runs the **official CLIs** inside its native on-device Linux environment and renders their structured streams as a clean, touch-friendly chat with diff cards, tool approvals, subagents, live progress, and **seamless mid-chat agent switching**.

| Agent | Highlights |
| :--- | :--- |
| **Antigravity** | Google's `agy` CLI with live quota tracking, security presets, voice calls, and cloud agents. |
| **OpenCode** | Open-source multi-provider agent supporting 200+ providers, Ollama/LM Studio, and free models. |
| **Codex** | OpenAI's `codex` CLI with ChatGPT login, plan mode, `/review`, and message queueing. |
| **DeepSeek Harness** | DeepSeek's `dsh` with 24 built-in providers plus custom OpenAI, Anthropic, or Gemini endpoints. |

---

## ✨ Core Features

### 💬 Smart Chat & Jarvis Voice Control
- **Mid-Chat Agent Switching:** Switch between Antigravity, OpenCode, Codex, and DeepSeek Harness right inside the model picker popup while preserving your conversation context as one unified chat.
- **Structured Agent Chat:** Live streaming responses, collapsible tool cards with syntax-highlighted diffs, interactive approvals, plan mode, image/file attachments, and custom slash commands.
- **Jarvis Hands-Free Assistant:** Control the app by voice, assign background tasks, and listen to progress.
- **Shared Memory & Global Context:** Define standing instructions and persistent memory shared across your coding agents.
- **Checkpoints & Rollback:** Automatic project snapshots before every prompt so you can undo agent edits in one tap.

### 🛠️ Full On-Device Development Environment
- **Native Linux Terminal (No Root, No proot):** Termux package ecosystem (`pkg`), Python, Node.js, Git, Go, and built-in `termux-*` commands running at native speed.
- **Touch-Friendly Code Editor:** Multi-tab editor with syntax highlighting, unified diff viewer, Git staging/commit/pull/push, and GitHub CLI sign-in.
- **Built-in Web Browser & Preview:** Live local preview, built-in DevTools (Eruda), and agent-driven browser automation.
- **Files & Notes:** Integrated file explorer, archive tools, persistent notes, and interactive to-do checklists.

### 🔌 Extensibility, MCP & Automation
- **Built-in MCP Servers:** Give agents instant access to the browser, terminal, files, notes, themes, and phone tools.
- **Custom Plugins & Skills:** Install extensions, MCP tools, and agent skills from ZIP packages or GitHub repositories with permission previews.
- **Android Automation & Wireless ADB:** Pair Wireless Debugging directly from the app to let AI agents inspect screens and run tests.
- **Reverse Engineering (REA):** Optional modular toolkit for APK inspection and binary analysis.

### 🌐 Work Anywhere — Phone, PC, or VPS
- **Connect to PC:** Drive agents running on your computer right from your phone with synced chat history.
- **Remote Server Mode:** Host the HavenAgent Go bridge on your own VPS over SSH tunnels so heavy tasks keep running while your phone sleeps.

### 🎨 Personalization & In-App Updates
- **Themes & Layout:** Light, dark, and custom themes, clean top-bar page overview switcher (or optional floating pill in Settings), and home screen widgets.
- **Built-in Auto Updater:** Automatic update checks with one-tap download/install, a 24-hour snooze when dismissed, and manual **Check for Updates** in Settings → About.
- **Backups & Data Protection:** Export/restore your Linux environment, projects, and chats, plus built-in uninstall safeguards.
- **Zero Analytics:** No ads, no analytics SDKs, and no telemetry.

---

## 📲 Quick Installation

1. Open the [**Latest Release**](https://github.com/havencraftbd/havenagent-assets/releases/latest) and download **`HavenAgent-vX.X.X.apk`** (or the `x86_64` build for emulators).
2. Tap the downloaded APK on your Android device and allow **Install unknown apps** if prompted.
3. Launch **HavenAgent** and follow the first-run setup (you can skip optional permissions or Linux download and set them up later in Settings).
4. Go to **Settings → Agents** to enable and sign in to your preferred AI coding agents.

> [!NOTE]
> **Google Play Protect notice during install:** HavenAgent targets Android 9 (`targetSdk 28`) — just like official **Termux** — so Android allows running native Linux binaries (`bash`, `git`, `node`, `python`, AI agent CLIs) inside the app without root. If Google Play Protect shows *"This app was built for an older version of Android"* or asks to scan the APK, tap **More details → Install anyway** (or **Scan app**).

---

## 🛠️ Android 12+ Phantom Process Killer

On **Android 12, 13, 14, and 15**, the OS enforces a background child-process limit ("Phantom Process Killer") that can terminate long-running Linux/agent tasks with `signal 9` — the same OS behavior that affects Termux.

**Recommended fix (one-time, no root needed):**
1. Enable **Developer Options** on your phone.
2. Look for **"Disable child process restrictions"** inside Developer Options and turn it **ON** (available on Android 14+ / many ROMs).
3. On Android 12–13 without that toggle, run once via ADB from PC (or Wireless ADB):
   ```bash
   adb shell "/system/bin/device_config set_sync_disabled_for_tests persistent"
   adb shell "/system/bin/device_config put activity_manager max_phantom_processes 2147483647"
   ```
4. Also set **HavenAgent** battery usage to **Unrestricted** in Android App Info.

---

## 📋 Requirements

- **OS:** Android 7.0 (API 24) or higher
- **Architecture:** ARM64 (`arm64-v8a`, recommended for full local Linux environment), ARMv7 (`armeabi-v7a`, for Remote/PC mode), or `x86_64`
- **Storage:** ~1.5 GB+ free space recommended for the full Linux runtime and agent CLIs

---

## ❓ FAQ

<details>
<summary><b>Which APK should I download?</b></summary>
<br />
Almost all modern Android phones use <b>ARM64</b> — download the standard <code>HavenAgent-vX.X.X.apk</code>. Only choose <code>-x86_64.apk</code> if you are running on an x86_64 Android emulator or Chromebook.
</details>

<details>
<summary><b>Can I update HavenAgent without losing my data?</b></summary>
<br />
Yes! All official releases from <code>v1.0.0</code> onward are signed with the same Haven Team release key, so installing a newer APK (or using the built-in updater) updates in place while keeping your chats, projects, and Linux environment intact.
</details>

<details>
<summary><b>Does HavenAgent collect any personal data or API keys?</b></summary>
<br />
No. HavenAgent has zero analytics or telemetry SDKs. Your credentials, API keys, and files stay strictly on your device (or your own server in Remote mode).
</details>

---

## ⚖️ Preview Status, Disclaimer & License

**HavenAgent** is currently in **Early Preview** (active development by **Haven Team**) while core features are being stabilized. It builds upon open-source GPL-3.0 components (including Termux libraries). The full application source repository is being prepared for public release once v1.x stabilizes (corresponding source is available upon request under [`LICENSE`](LICENSE)).

HavenAgent is an independent project and is not affiliated with, endorsed by, or sponsored by Google, OpenAI, OpenCode, DeepSeek, or any other AI provider. All product names and trademarks belong to their respective owners.

<div align="center">
  <sub>Made with ❤️ by <strong>Haven Team</strong></sub>
</div>
