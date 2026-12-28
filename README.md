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

**A complete AI coding studio, native Linux terminal, code editor, SFTP file manager, and smart automation workspace — built natively for Android.**

**`100% Free · No Ads · Zero Tracking · Local-First`**

<br />

[![GitHub Releases](https://img.shields.io/badge/GitHub%20Releases-Latest%20APK-F7B724?style=for-the-badge&logo=github&logoColor=111111)](https://github.com/havencraftbd/havenagent-assets/releases/latest)
[![Get it on Obtainium](https://img.shields.io/badge/Obtainium-Auto%20Updates-6C47FF?style=for-the-badge&logo=android&logoColor=white)](https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/havencraftbd/havenagent-assets)
[![Wiki & Docs](https://img.shields.io/badge/Wiki-Full%20Docs-10B981?style=for-the-badge&logo=readthedocs&logoColor=white)](https://github.com/havencraftbd/havenagent-assets/wiki)
[![Official Website](https://img.shields.io/badge/Website-GitHub%20Pages-0EA5E9?style=for-the-badge&logo=googlechrome&logoColor=white)](https://havencraftbd.github.io/havenagent-assets/)

[![VirusTotal](https://img.shields.io/badge/VirusTotal-Per--Release%20Check-22C55E?style=flat-square&logo=virustotal&logoColor=white)](#-security-privacy--verification)
[![Security Policy](https://img.shields.io/badge/Security-Verify%20APK-0F766E?style=flat-square&logo=shield&logoColor=white)](SECURITY.md)
[![Uptodown](https://img.shields.io/badge/Uptodown-Coming%20Soon-00AAD5?style=flat-square&logo=android&logoColor=white)](https://github.com/havencraftbd/havenagent-assets/releases/latest)
[![APKPure](https://img.shields.io/badge/APKPure-Coming%20Soon-24CD77?style=flat-square&logo=android&logoColor=white)](https://github.com/havencraftbd/havenagent-assets/releases/latest)
[![APKMirror](https://img.shields.io/badge/APKMirror-Coming%20Soon-FF8B14?style=flat-square&logo=android&logoColor=white)](https://github.com/havencraftbd/havenagent-assets/releases/latest)
[![Linux Runtime](https://img.shields.io/badge/Runtime-rootfs--v2-0B6DA8?style=flat-square&logo=linux&logoColor=white)](https://github.com/havencraftbd/havenagent-assets/releases/tag/rootfs-v2)

<br />

[Wiki Docs](https://github.com/havencraftbd/havenagent-assets/wiki) •
[Screenshots](#-screenshots) •
[Download](#-download) •
[AI Agents](#-four-real-ai-coding-agents--muse-ai) •
[Features](#-core-features) •
[Security & Verification](SECURITY.md) •
[Permissions](#-permissions-explained) •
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
| **`SHA256SUMS.txt`** | **Verification** | SHA-256 checksums for verifying APK integrity on every release |
| **`PERMISSIONS.txt`** | **Verification** | Exact Android manifest permissions dumped from the release APK via `aapt2` |
| **`havenagent-rootfs-arm64.zip`** | **ARM64** | Full built-in Linux environment *(downloaded automatically inside the app from [`rootfs-v2`](https://github.com/havencraftbd/havenagent-assets/releases/tag/rootfs-v2) with `SHA256SUMS.txt`)* |

### Official Distribution Channels
- **GitHub Releases (Official Primary):** [havencraftbd/havenagent-assets/releases](https://github.com/havencraftbd/havenagent-assets/releases/latest)
- **Obtainium (1-Tap Auto-Updates):** [Add HavenAgent to Obtainium](https://apps.obtainium.imranr.dev/redirect?r=obtainium://add/https://github.com/havencraftbd/havenagent-assets)
- **Official Website (GitHub Pages):** [havencraftbd.github.io/havenagent-assets](https://havencraftbd.github.io/havenagent-assets/)
- **Uptodown / APKPure / APKMirror:** Independent third-party APK mirrors with automated antivirus scanning *(direct store links will be added as listings go live)*

> **Package ID:** `ai.havenag` — installs cleanly side-by-side with Termux and other terminal apps without any conflict.

---

## 🤖 Four Real AI Coding Agents + Muse AI

HavenAgent runs the **official CLIs** inside its native on-device Linux environment and renders their structured streams as a clean, touch-friendly chat with diff cards, tool approvals, subagents, live progress, and **seamless mid-chat agent switching**.

| Agent | Highlights |
| :--- | :--- |
| **Antigravity** | Google's `agy` CLI with **1-click Saved Accounts switching**, live quota tracking, security presets, voice calls, and cloud agents. |
| **Codex** | OpenAI's `codex` CLI with **1-click Saved Accounts switching** (automatic rotating OAuth refresh-token sync & clean server restart to prevent login errors), ChatGPT login, custom providers, plan mode, `/review`, and message queueing. |
| **OpenCode** | Multi-provider coding agent supporting 200+ providers, Ollama/LM Studio, and free models. |
| **DeepSeek Harness** | DeepSeek's `dsh` with 24 built-in providers plus custom OpenAI, Anthropic, or Gemini endpoints. |
| **Muse AI Workspace** | Dedicated **Muse AI** tab with isolated **multi-account switching**, pinned accounts, and background task completion notifications. |

---

## ✨ Core Features

### 💬 Smart Multi-Agent Chat & Voice Control
- **Mid-Chat Agent Switching:** Switch between Antigravity, OpenCode, Codex, and DeepSeek Harness right inside the model picker popup while preserving your conversation context as one unified chat.
- **1-Click Multi-Account Switcher:** Keep multiple accounts signed in and switch in one tap for **Antigravity**, **Codex**, and **Muse AI** — directly from Settings or the Drawer's quick Accounts popup.
- **Structured Agent Chat:** Live streaming responses, collapsible tool cards with syntax-highlighted diffs, interactive approvals, plan mode, image/file/folder attachments, and custom slash commands.
- **Jarvis Hands-Free Assistant:** Control the app by voice, assign long-running background tasks, and listen to progress.
- **Shared Memory & Checkpoints:** Define persistent memory shared across your coding agents, with automatic project snapshots before every prompt so you can undo agent edits in one tap.

### 📁 Modern File Manager, SFTP & Send-to-AI
- **Files Home Dashboard:** Clean home view with storage overview, category filter chips, SFTP servers, and Trash at a glance.
- **Flexible Views & Rich Thumbnails:** Switch between **List**, **Compact**, and **Grid** views with off-main-thread previews for local **Videos** (with play badge), **PDF** first pages, and **APK** app icons.
- **Send Files & Folders to AI Chat:** Select any local or SFTP files/folders right inside the File Manager and send them straight into your active AI Agent chat.
- **Safe Trash (Recycle Bin):** Local deletes offer **Move to Trash** with one-tap **Restore**, permanent delete, and **Empty Trash**.
- **Built-in SFTP Client:** Browse, edit, upload, and manage remote Linux/VPS servers alongside phone & Termux storage.

### 🧭 Universal Quick-Switcher & Seamless Navigation
- **Top-Bar Quick-Switcher (`⊞`) on Every Screen:** Jump between **Chat, Files, IDE, Terminal, Browser, Notes, Run, and Muse AI** in one tap via the compact bottom sheet — without losing your current folder, SFTP path, open file, or terminal session.
- **Optional Floating Switcher Pill:** Prefer a floating drag-anywhere switcher? Toggle it anytime in **Settings**.

### 🛠️ Full On-Device Development Environment
- **Native Linux Terminal (No Root, No proot):** Termux package ecosystem (`pkg`), Python, Node.js, Git, Go, and built-in `termux-*` commands running at native speed — with clean status bar clearance (output never overlaps notification icons), draggable session pill, and customizable extra keys.
- **Touch-Friendly Code Editor (IDE):** Multi-tab editor with syntax highlighting, unified diff viewer, Git staging/commit/pull/push, and GitHub CLI sign-in.
- **Built-in Web Browser & Preview:** Live local preview, built-in DevTools (Eruda), and agent-driven browser automation.
- **Notes & Run Panel:** Persistent notes, interactive to-do checklists, and one-tap project command runner.

### 🔌 Extensibility, MCP & Remote Workflows
- **Built-in MCP Servers:** Give agents instant access to the browser, terminal, files, notes, themes, and phone tools.
- **Custom Plugins & Skills:** Install extensions, MCP tools, and agent skills from ZIP packages or GitHub repositories with permission previews.
- **Android Automation & Wireless ADB:** Pair Wireless Debugging directly from the app to let AI agents inspect screens and run tests.
- **Work Anywhere — Phone, PC, or VPS:** Drive agents running on your computer right from your phone, or host the HavenAgent Go bridge on your own VPS over SSH tunnels.

### 🎨 Personalization, Smart Notifications & In-App Updates
- **Themes & Layout:** Light, dark, and custom themes, custom chat wallpapers, and home screen widgets.
- **Smart On-Demand Background Service:** Background notification runs only while active tasks or sessions need it — stays quiet when idle.
- **Built-in Auto Updater:** Automatic update checks with one-tap download/install, accidental-dismiss protection, and manual **Check for Updates** in Settings → About.
- **Backups & Data Protection:** Export/restore your Linux environment, projects, and chats, plus built-in uninstall safeguards.

---

## 🔐 Security, Privacy & Verification

HavenAgent is **`100% Free · No Ads · Zero Tracking · Local-First`**:

- **Zero Ads & Zero Trackers:** No ad networks, no Firebase Analytics, no Facebook SDK, and no telemetry — independently verify `0 Trackers` with **Exodus Privacy** or **App Manager**, or inspect live traffic with **PCAPdroid** / **NetGuard** (see full [**Security & Verification Guide (`SECURITY.md`)**](SECURITY.md)).
- **No Middleman Server:** Your files, API keys, chats, and OAuth tokens stay strictly on your device (or your own VPS/PC in Remote mode). HavenAgent connects directly from your phone to the AI providers you sign in to.
- **Per-Release VirusTotal & Permissions Audit:** Every GitHub release automatically includes direct **VirusTotal** links for that exact release's APK SHA-256 hashes, `SHA256SUMS.txt`, and `PERMISSIONS.txt` (`aapt2 dump permissions`) so you never rely on an outdated scan.
- **Pinned Signing Certificate (`v1.0.0`+):** Every official release is built in GitHub Actions CI and signed with the same Haven Team release key:
  - **DN:** `CN=HavenAgent, O=Haven Team, C=BD`
  - **SHA-256:** `07b383483b904774a35603230eac4ce87c68d38ac883df7247f3718f718a1768`

```bash
# Verify file checksum (Linux / macOS / Termux)
sha256sum -c SHA256SUMS.txt

# Verify signing certificate
apksigner verify --print-certs HavenAgent-vX.X.X.apk

# Windows PowerShell checksum
Get-FileHash HavenAgent-vX.X.X.apk -Algorithm SHA256
```

> [!NOTE]
> **Third-Party Accounts & ToS:** Multi-account switching features (`Antigravity`, `Codex`, `Muse AI`) manage local login sessions on your device for convenience. Users are responsible for following each AI provider's Terms of Service and rate-limit policies.

### 🛡️ Permissions Explained
Every sensitive permission in HavenAgent is **optional** and requested only when you use the feature that needs it:

| Permission | Required? | Why HavenAgent Requests It |
| :--- | :--- | :--- |
| **Internet (`INTERNET`)** | Required | Connect directly to the AI providers you choose, GitHub, SFTP servers, and Termux package mirrors. |
| **Storage / All Files** | Optional | Browse, edit, zip/unzip, and send files or folders from Phone Storage to AI Chat via the File Manager and IDE. |
| **Notifications (`POST_NOTIFICATIONS`)** | Optional | Show active background task status while agents/terminal run and notify you when long tasks finish. |
| **Microphone (`RECORD_AUDIO`)** | Optional | Voice dictation and Jarvis hands-free voice commands (active only when you tap the mic). |
| **Camera (`CAMERA`)** | Optional | Take photos to attach to AI Chat or use `termux-camera-photo` when invoked. |
| **Display Over Other Apps** | Optional | Only needed if you enable the optional **Floating Chat Bubble** overlay. |
| **Install Unknown Apps** | Optional | Lets HavenAgent's built-in updater install newer official releases directly with one tap. |
| **Battery Unrestricted & Wake Lock** | Recommended | Prevents Android from stopping active Linux builds or long AI coding runs in the background. |
| **Wireless Debugging (ADB)** | Optional | Only used if you explicitly pair Wireless ADB for Android UI automation/testing. |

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
Yes! All official releases from <code>v1.0.0</code> onward are signed with the same Haven Team release key, so installing a newer APK (or using the built-in updater / Obtainium) updates in place while keeping your chats, projects, and Linux environment intact.
</details>

<details>
<summary><b>Does HavenAgent collect any personal data or API keys?</b></summary>
<br />
No. HavenAgent is 100% free, ad-free, zero-tracking, and local-first. Your credentials, API keys, and files stay strictly on your device (or your own server in Remote mode).
</details>

---

## ⚖️ Disclaimer & License

**HavenAgent** is an independent freeware project maintained by **Haven Team** (`100% Free · No Ads · Zero Tracking`). It is not affiliated with, endorsed by, or sponsored by Google, OpenAI, OpenCode, DeepSeek, or any other AI provider. All product names and trademarks belong to their respective owners.

Licensed under the [**HavenAgent Freeware License**](LICENSE) (All Rights Reserved; third-party open-source components remain under their respective licenses).

<div align="center">
  <sub>Made with ❤️ by <strong>Haven Team</strong></sub>
</div>
