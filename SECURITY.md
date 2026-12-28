# Security, Privacy & Independent Verification

**HavenAgent** (`ai.havenag`) is maintained by **Haven Team** as a **local-first, zero-tracking, ad-free** Android application. Because the main application source code is proprietary, we document our real security architecture, publish per-release verification artifacts, and provide simple ways for you to inspect every APK independently.

---

## 1. Official Signing Certificate (Pinned)

Every official HavenAgent APK from `v1.0.0` onward is built in GitHub Actions CI and signed with the exact same Haven Team release keystore:

- **Package ID:** `ai.havenag`
- **Certificate DN:** `CN=HavenAgent, O=Haven Team, C=BD`
- **SHA-256 Digest:**
  ```text
  07b383483b904774a35603230eac4ce87c68d38ac883df7247f3718f718a1768
  ```
- **SHA-256 (Colon Format):**
  ```text
  07:B3:83:48:3B:90:47:74:A3:56:03:23:0E:AC:4C:E8:7C:68:D3:8A:C8:83:DF:72:47:F3:71:8F:71:8A:17:68
  ```

Never install an APK claiming to be HavenAgent whose signing certificate SHA-256 does not match the digest above.

---

## 2. Security Architecture & Current Controls

| Layer | Current Implementation |
| :--- | :--- |
| **Android Backup Protection** | `android:allowBackup="false"` is enforced in `AndroidManifest.xml` so Android Cloud Backup and `adb backup` cannot extract app tokens, configs, or private data. |
| **SFTP / SSH Credential Encryption** | Saved SFTP server passwords and passphrases are encrypted using **Android Keystore (`AES`)** (`SftpServerStore`) rather than stored in plaintext. |
| **App-Private Isolation** | Chat history, agent sessions, and CLI configs live inside Android's per-app private data directory (isolated by the Android OS sandbox on non-rooted devices). |
| **Log & Crash Report Scrubbing** | Shared developer logs and crash reports pass through `CrashReportScrubber`, automatically redacting API keys, bearer/OAuth tokens, email addresses, and IP addresses. |
| **Fail-Closed Auto-Updater** | The built-in updater downloads APKs to private app cache and verifies the SHA-256 hash against `SHA256SUMS.txt` / GitHub release digests before handing off to Android's package installer. If verification fails or checksums are missing, installation is refused. Android's package installer also enforces signing-key continuity on in-place updates. |
| **Zero Trackers / Zero Ads** | No Firebase Analytics, no Crashlytics, no Facebook SDK, no ad networks, and no Haven Team proxy/middleman server. |

### Active Security Hardening Roadmap
We are actively hardening two remaining areas for upcoming releases:
1. **Explicit Updater Signature Check:** Adding an in-app `PackageManager` signing-certificate digest check (`07b38348...`) before launching Android's installer UI.
2. **Unified Keystore Encryption:** Migrating app-level preference tokens (`AuthPreferences`) to Android Keystore-backed AES encryption alongside SFTP credentials.

---

## 3. Honest Threat Model & Boundaries

"Local-first" removes middleman servers, **not** every security risk. Please understand these boundaries:

- **Third-Party AI Providers:** When you chat with Google / Antigravity, OpenAI / Codex, DeepSeek, OpenCode, or OpenRouter, your prompts and attached files go directly to that provider under **their** privacy policy and retention terms.
- **Native CLI Config Files:** Official CLI agents (`codex`, `opencode`, `agy`, `dsh`) store their own session/config files inside the app's private Linux home directory in the format required by each upstream CLI. On a **rooted** device, root processes can inspect any app's private storage.
- **Plugins, Skills & MCP Tools:** Installing third-party ZIP plugins, GitHub skills, or external MCP servers grants them access to the tools you approve. Permission previews help you inspect capabilities before installing, but you should **only install plugins/skills from sources you trust** and review destructive terminal/Git/VPS commands before approving them.
- **Multi-Account Switching:** Saved account switching (`Antigravity`, `Codex`, `Muse AI`) manages local sessions on your device for convenience. Users are responsible for complying with each provider's Terms of Service and rate-limit policies.

---

## 4. Per-Release Verification Bundle

Every GitHub release from `v1.2.6` onward automatically attaches:

- **`SHA256SUMS.txt`** — SHA-256 checksums for every APK (`arm64` and `x86_64`).
- **`PERMISSIONS.txt`** — Full list of Android manifest permissions extracted directly from the built APK via `aapt2 dump permissions`.
- **Direct VirusTotal Links** — Automatically generated in every release description from that release's exact APK SHA-256 hashes (`https://www.virustotal.com/gui/file/<SHA256>`).

---

## 5. Verify Any APK Yourself in 2 Minutes

### A. Verify File Integrity (SHA-256)
```bash
# Linux / macOS / Termux
sha256sum -c SHA256SUMS.txt

# Windows PowerShell
Get-FileHash HavenAgent-vX.X.X.apk -Algorithm SHA256
```

### B. Verify the Signing Certificate
```bash
apksigner verify --print-certs HavenAgent-vX.X.X.apk
```
Confirm that `Signer #1 certificate SHA-256 digest` equals:
`07b383483b904774a35603230eac4ce87c68d38ac883df7247f3718f718a1768`

### C. Verify Zero Trackers (Static Analysis)
Inspect the APK with [**Exodus Privacy**](https://reports.exodus-privacy.eu.org/) or [**App Manager**](https://github.com/MuntashirAkon/AppManager) on Android (`0 Trackers`).

### D. Verify Live Network Traffic (Dynamic Analysis)
Run a local VPN traffic monitor such as [**PCAPdroid**](https://github.com/emanuele-f/PCAPdroid) or [**NetGuard**](https://github.com/M66B/NetGuard) filtered to `ai.havenag`. HavenAgent never contacts any Haven Team middleman, proxy, or telemetry server.

---

## 6. Outbound Network Endpoints

HavenAgent only connects directly from your device to:

| Destination | Purpose |
| :--- | :--- |
| `github.com` / `api.github.com` / `objects.githubusercontent.com` | Checking for app updates (`version.json`), downloading official APKs/rootfs assets, optional GitHub CLI / Connectors sign-in, and installing plugins you choose. |
| AI provider APIs you enable (e.g., Google / Antigravity, OpenAI / Codex, DeepSeek, OpenCode, OpenRouter, or your own custom endpoint) | Direct requests from your phone to the AI agents and models you explicitly sign in to or configure. |
| Termux / package mirrors (`packages.termux.dev`, `registry.npmjs.org`, `pypi.org`, etc.) | Only when you install or update Linux/CLI packages inside the terminal or agent environment. |
| User-chosen targets (SFTP servers, websites in the built-in browser, or your own PC/VPS in Remote mode) | Only when you explicitly connect to them. |

---

## 7. Why `targetSdk 28` (Android 9)?

Just like official **Termux**, HavenAgent sets `targetSdk 28` because Android 10+ enforces W^X (`execve` restrictions on app data directories) for apps targeting API 29+, which blocks executing downloaded native Linux binaries (`bash`, `node`, `python`, `git`, AI agent CLIs) without root. This is why Google Play Protect displays *"built for an older version of Android"* during sideloading.

---

## 8. Reporting a Security Vulnerability

If you discover a security issue in HavenAgent:

1. **Do not** open a public issue with exploit details or exposed credentials.
2. Report it privately using [**GitHub Security Advisories**](https://github.com/havencraftbd/havenagent-assets/security/advisories/new) on this repository.
3. Include steps to reproduce, affected version, and Android version. We will investigate and respond promptly.
