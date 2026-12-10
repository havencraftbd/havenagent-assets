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
[![License: GPLv3](https://img.shields.io/badge/License-GPLv3-2CD4C6?style=for-the-badge)](LICENSE)

<br />

[Download](#-download) •
[AI Agents](#-five-real-ai-coding-agents) •
[Features](#-core-features) •
[Install Guide](#-quick-installation) •
[FAQ](#-faq) •
[Report a Bug](https://github.com/havencraftbd/havenagent-assets/issues/new?template=bug_report.md)

</div>

---

## 📦 Download

All official **HavenAgent** APKs and Linux runtime packages are published right here on the [**Releases**](https://github.com/havencraftbd/havenagent-assets/releases) page.

| File | Target Device | Recommended For |
| :--- | :--- | :--- |
| **`HavenAgent-vX.X.X.apk`** | **ARM64 / ARMv7** | Standard Android phones & tablets *(most users)* |
| **`HavenAgent-vX.X.X-x86_64.apk`** | **x86_64** | Android emulators & Intel/AMD Chromebooks |
| **`havenagent-rootfs-arm64.zip`** | **ARM64** | Full built-in Linux environment *(downloaded automatically inside the app from [`rootfs-v2`](https://github.com/havencraftbd/havenagent-assets/releases/tag/rootfs-v2))* |

> **Package ID:** `ai.havenag` — installs cleanly side-by-side with Termux and other terminal apps without any conflict.

---

## 🤖 Five Real AI Coding Agents

HavenAgent runs the **official CLIs** inside its native on-device Linux environment and renders their structured streams as a clean, touch-friendly chat with diff cards, tool approvals, subagents, and live progress.

| Agent | Highlights |
| :--- | :--- |
| **Antigravity** | Google's `agy` CLI with live quota tracking, security presets, and cloud agents. |
| **Claude Code** | Anthropic's `claude` CLI supporting Claude plans, Console API, OpenRouter, DeepSeek, Kimi, and GLM. |
| **OpenCode** | Open-source multi-provider agent supporting 200+ providers, Ollama/LM Studio, and free models. |
| **Codex** | OpenAI's `codex` CLI with ChatGPT login, plan mode, `/review`, and message queueing. |
| **DeepSeek Harness** | DeepSeek's `dsh` with 24 built-in providers plus custom OpenAI, Anthropic, or Gemini endpoints. |

---

## ✨ Core Features

### 💬 Smart Chat & Jarvis Voice Control
- **Structured Agent Chat:** Live streaming responses, collapsible tool cards with syntax-highlighted diffs, interactive approvals, plan mode, image/file attachments, and custom slash commands.
- **Jarvis Hands-Free Assistant:** Control the entire app by voice, assign long-running background tasks, and listen to progress even with your screen off.
- **Shared Memory & Global Context:** Define standing instructions and persistent memory shared across all your coding agents.
- **Checkpoints & Rollback:** Automatic project snapshots before every prompt so you can undo agent edits in one tap.

### 🛠️ Full On-Device Development Environment
- **Native Linux Terminal (No Root, No proot):** Full Termux package ecosystem (`pkg`), Python, Node.js, Git, Go, and built-in `termux-*` commands running at native speed.
- **Touch-Friendly Code Editor:** Multi-tab editor with syntax highlighting, unified diff viewer, Git staging/commit/pull/push, and one-tap GitHub CLI sign-in.
- **Built-in Web Browser & Preview:** Live local preview, built-in DevTools (Eruda), and agent-driven browser automation with Playwright/Puppeteer.
- **Files & Notes:** Integrated file explorer, archive tools, persistent notes, and interactive to-do checklists accessible to both you and your agents.

### 🔌 Extensibility, MCP & Automation
- **Built-in MCP Servers:** Give agents instant access to the browser, terminal, files, notes, themes, and phone tools with a single toggle.
- **Custom Plugins & Skills:** Install extensions, MCP tools, and agent skills from ZIP packages or GitHub repositories with full permission previews.
- **Android Automation & Wireless ADB:** Pair Wireless Debugging directly from the app and let AI agents inspect screens, tap, type, and run tests.
- **Reverse Engineering (REA):** Optional modular toolkit for APK inspection and Flutter, React Native, or native binary analysis.

### 🌐 Work Anywhere — Phone, PC, or VPS
- **Connect to PC:** Drive agents running on your computer right from your phone with synced chat history.
- **Remote Server Mode:** Host the HavenAgent Go bridge on your own VPS over SSH tunnels so heavy tasks keep running while your phone sleeps.

### 🎨 Personalization & Privacy
- **Themes & Wallpapers:** Light, dark, and custom color themes with custom chat wallpapers, floating chat bubbles, and home screen widgets.
- **Backups & Data Protection:** Export/restore your Linux environment, projects, and chats, plus built-in accidental-uninstall safeguards.
- **Zero Tracking:** No analytics, no telemetry, and no third-party data collection.

---

## 📲 Quick Installation

1. Open the [**Latest Release**](https://github.com/havencraftbd/havenagent-assets/releases/latest) and download **`HavenAgent-vX.X.X.apk`** (or the `x86_64` build for emulators).
2. Tap the downloaded APK on your Android device and allow **Install unknown apps** if prompted.
3. Launch **HavenAgent** and follow the first-run setup to install the built-in Linux environment.
4. Go to **Settings → Agents** to enable and sign in to your preferred AI coding agents.

> [!NOTE]
> **Google Play Protect notice during install:** HavenAgent targets Android 9 (`targetSdk 28`) — just like official **Termux** — so Android allows running native Linux binaries (`bash`, `git`, `node`, `python`, AI agent CLIs) inside the app without root. If Google Play Protect shows *"This app was built for an older version of Android"* or asks to scan the APK, tap **More details → Install anyway** (or **Scan app**).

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
Yes! All official releases from <code>v1.0.0</code> onward are signed with the same Haven Team release key, so installing a newer APK updates in place while keeping your chats, projects, and Linux environment intact.
</details>

<details>
<summary><b>Does HavenAgent collect any personal data or API keys?</b></summary>
<br />
No. HavenAgent has zero analytics or telemetry. Your credentials, API keys, and files stay strictly on your device (or your own server in Remote mode).
</details>

---

## ⚖️ Disclaimer & License

**HavenAgent** is an independent project maintained by **Haven Team**. It is not affiliated with, endorsed by, or sponsored by Google, Anthropic, OpenAI, OpenCode, DeepSeek, or any other AI provider. All product names and trademarks belong to their respective owners.

Licensed under the [**GNU General Public License v3.0**](LICENSE) (GPL-3.0-or-later).

<div align="center">
  <sub>Made with ❤️ by <strong>Haven Team</strong></sub>
</div>
