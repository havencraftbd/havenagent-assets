(() => {
  const REPO = "havencraftbd/havenagent-assets";
  const FALLBACK = {
    version: "v1.2.6",
    arm64Name: "HavenAgent-v1.2.6.apk",
    arm64Url: "https://github.com/havencraftbd/havenagent-assets/releases/download/v1.2.6/HavenAgent-v1.2.6.apk",
    arm64Size: "18.7 MB",
    arm64Sha256: "9de2872812f22523e1ec7d9dc428817967ec15786320a451b79aeade20c48574",
    x86Name: "HavenAgent-v1.2.6-x86_64.apk",
    x86Url: "https://github.com/havencraftbd/havenagent-assets/releases/download/v1.2.6/HavenAgent-v1.2.6-x86_64.apk",
    x86Size: "19.4 MB",
    sumsUrl: "https://github.com/havencraftbd/havenagent-assets/releases/download/v1.2.6/SHA256SUMS.txt",
    permsUrl: "https://github.com/havencraftbd/havenagent-assets/releases/download/v1.2.6/PERMISSIONS.txt",
    releaseUrl: "https://github.com/havencraftbd/havenagent-assets/releases/latest",
    notes: [
      "Fixed Light Theme readability across Terminal UI: floating tab pill, quick-switcher icon, sessions drawer, dialogs, and text input bar.",
      "Hardened mid-chat agent switching so prompt draft carry only triggers when the active chat actually switches.",
      "Added per-release Security & Verification bundle: SHA256SUMS.txt, PERMISSIONS.txt, pinned signing certificate SHA-256, and direct VirusTotal links."
    ]
  };

  const ROOTFS_FALLBACK = {
    name: "havenagent-rootfs-arm64.zip",
    url: "https://github.com/havencraftbd/havenagent-assets/releases/download/rootfs-v2/havenagent-rootfs-arm64.zip",
    size: "381.5 MB"
  };

  function formatMB(bytes) {
    if (!bytes || isNaN(bytes)) return "";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function applyRelease(data) {
    document.querySelectorAll("[data-version]").forEach((el) => {
      el.textContent = data.version;
    });

    const armBtn = document.getElementById("hero-download-arm64");
    const navBtn = document.getElementById("nav-download-btn");
    const x86Link = document.getElementById("download-x86");
    const sumsLink = document.getElementById("download-sha256");
    const sizeLabel = document.getElementById("arm64-size");

    if (armBtn) armBtn.href = data.arm64Url;
    if (navBtn) navBtn.href = data.arm64Url;
    if (x86Link) x86Link.href = data.x86Url;
    if (sumsLink) sumsLink.href = data.sumsUrl;
    if (sizeLabel && data.arm64Size) sizeLabel.textContent = `ARM64 · ${data.arm64Size}`;

    // Dynamic per-release VirusTotal links
    if (data.arm64Sha256) {
      const vtUrl = `https://www.virustotal.com/gui/file/${data.arm64Sha256}`;
      const trustVt = document.getElementById("trust-vt-link");
      const vtBtn = document.getElementById("vt-report-btn");
      if (trustVt) trustVt.href = vtUrl;
      if (vtBtn) vtBtn.href = vtUrl;
    }
    const vtApkName = document.getElementById("vt-apk-name");
    if (vtApkName) vtApkName.textContent = data.arm64Name;

    // Direct Files & Linux Runtime rows
    const fArmName = document.getElementById("file-arm64-name");
    const fArmSize = document.getElementById("file-arm64-size");
    const fArmBtn = document.getElementById("file-arm64-btn");
    if (fArmName) fArmName.textContent = data.arm64Name;
    if (fArmSize) fArmSize.textContent = data.arm64Size;
    if (fArmBtn) fArmBtn.href = data.arm64Url;

    const fX86Name = document.getElementById("file-x86-name");
    const fX86Size = document.getElementById("file-x86-size");
    const fX86Btn = document.getElementById("file-x86-btn");
    if (fX86Name) fX86Name.textContent = data.x86Name;
    if (fX86Size) fX86Size.textContent = data.x86Size;
    if (fX86Btn) fX86Btn.href = data.x86Url;

    const fSumsBtn = document.getElementById("file-sums-btn");
    if (fSumsBtn) fSumsBtn.href = data.sumsUrl;

    const fPermsBtn = document.getElementById("file-perms-btn");
    if (fPermsBtn && data.permsUrl) fPermsBtn.href = data.permsUrl;

    const notesList = document.getElementById("release-notes-list");
    if (notesList && data.notes && data.notes.length) {
      notesList.innerHTML = "";
      data.notes.slice(0, 6).forEach((line) => {
        const li = document.createElement("li");
        li.textContent = line;
        notesList.appendChild(li);
      });
    }
  }

  function applyRootfs(data) {
    const heroRootfs = document.getElementById("download-rootfs-hero");
    const fName = document.getElementById("file-rootfs-name");
    const fSize = document.getElementById("file-rootfs-size");
    const fBtn = document.getElementById("file-rootfs-btn");
    if (heroRootfs) heroRootfs.href = data.url;
    if (fName) fName.textContent = data.name;
    if (fSize) fSize.textContent = data.size;
    if (fBtn) fBtn.href = data.url;
  }

  async function loadLatestRelease() {
    applyRelease(FALLBACK);
    applyRootfs(ROOTFS_FALLBACK);

    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (res.ok) {
        const rel = await res.json();
        const assets = Array.isArray(rel.assets) ? rel.assets : [];
        const arm64 = assets.find((a) => /^HavenAgent-v.*\.apk$/i.test(a.name) && !a.name.includes("x86_64"));
        const x86 = assets.find((a) => /x86_64\.apk$/i.test(a.name));
        const sums = assets.find((a) => a.name === "SHA256SUMS.txt");
        const perms = assets.find((a) => a.name === "PERMISSIONS.txt");
        const arm64Sha256 = arm64 && typeof arm64.digest === "string"
          ? arm64.digest.replace(/^sha256:/i, "").trim()
          : FALLBACK.arm64Sha256;

        const changelogSection = (rel.body || "").split(/\r?\n---\r?\n/)[0];
        const parsedNotes = changelogSection
          .split(/\r?\n/)
          .map((l) => l.trim())
          .filter((l) => /^(?:[-*•]|\d+\.)\s+/.test(l))
          .map((l) => l.replace(/^(?:[-*•]|\d+\.)\s+/, "").replace(/\*\*/g, "").trim())
          .filter(Boolean);

        applyRelease({
          version: rel.tag_name || FALLBACK.version,
          arm64Name: arm64 ? arm64.name : FALLBACK.arm64Name,
          arm64Url: arm64 ? arm64.browser_download_url : FALLBACK.arm64Url,
          arm64Size: arm64 ? formatMB(arm64.size) : FALLBACK.arm64Size,
          arm64Sha256: arm64Sha256 || FALLBACK.arm64Sha256,
          x86Name: x86 ? x86.name : FALLBACK.x86Name,
          x86Url: x86 ? x86.browser_download_url : FALLBACK.x86Url,
          x86Size: x86 ? formatMB(x86.size) : FALLBACK.x86Size,
          sumsUrl: sums ? sums.browser_download_url : FALLBACK.sumsUrl,
          permsUrl: perms ? perms.browser_download_url : FALLBACK.permsUrl,
          releaseUrl: rel.html_url || FALLBACK.releaseUrl,
          notes: parsedNotes.length ? parsedNotes : FALLBACK.notes
        });
      }
    } catch (_) {
      // Keep fallback when offline or rate-limited
    }

    try {
      const rRes = await fetch(`https://api.github.com/repos/${REPO}/releases/tags/rootfs-v2`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (rRes.ok) {
        const rel = await rRes.json();
        const assets = Array.isArray(rel.assets) ? rel.assets : [];
        const zip = assets.find((a) => /\.zip$/i.test(a.name));
        if (zip) {
          applyRootfs({
            name: zip.name,
            url: zip.browser_download_url,
            size: formatMB(zip.size) || ROOTFS_FALLBACK.size
          });
        }
      }
    } catch (_) {
      // Keep rootfs fallback
    }
  }

  // Mobile nav toggle
  const menuBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive Hero Phone Screenshot Switcher
  const heroImg = document.getElementById("hero-phone-img");
  const stageTabs = document.querySelectorAll(".stage-tab");
  stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      stageTabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");
      if (heroImg) {
        heroImg.src = tab.dataset.src;
        heroImg.alt = tab.dataset.caption;
      }
    });
  });

  // Lightbox for screenshots
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");
  const lbClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    if (!lightbox || !lbImg) return;
    lbImg.src = src;
    lbImg.alt = caption || "HavenAgent screenshot";
    if (lbCap) lbCap.textContent = caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (heroImg) {
    heroImg.addEventListener("click", () => openLightbox(heroImg.src, heroImg.alt));
  }

  document.querySelectorAll(".shot-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const cap = card.querySelector("figcaption");
      if (img) openLightbox(img.src, cap ? cap.textContent : img.alt);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  // Copy SHA-256 verification snippet
  const copyBtn = document.getElementById("copy-sha-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = "sha256sum -c SHA256SUMS.txt";
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = "Copied!";
        setTimeout(() => { copyBtn.textContent = "Copy"; }, 1800);
      } catch (_) {
        copyBtn.textContent = "Copy failed";
      }
    });
  }

  loadLatestRelease();
})();
