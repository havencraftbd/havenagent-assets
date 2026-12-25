(() => {
  const REPO = "havencraftbd/havenagent-assets";
  const FALLBACK = {
    version: "v1.2.3",
    arm64Url: "https://github.com/havencraftbd/havenagent-assets/releases/download/v1.2.3/HavenAgent-v1.2.3.apk",
    arm64Size: "18.7 MB",
    x86Url: "https://github.com/havencraftbd/havenagent-assets/releases/download/v1.2.3/HavenAgent-v1.2.3-x86_64.apk",
    sumsUrl: "https://github.com/havencraftbd/havenagent-assets/releases/download/v1.2.3/SHA256SUMS.txt",
    releaseUrl: "https://github.com/havencraftbd/havenagent-assets/releases/latest",
    notes: [
      "Codex 1-Click Saved Accounts switcher with automatic rotating OAuth refresh-token syncing & clean server restart.",
      "Fixed Terminal status bar overlap so code output stays cleanly below your phone notification bar.",
      "Universal Quick-Switcher button across all 8 tabs (Chat, Files, IDE, Terminal, Browser, Notes, Run, Muse AI)."
    ]
  };

  function formatMB(bytes) {
    if (!bytes || isNaN(bytes)) return "";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function applyRelease(data) {
    const versionEls = document.querySelectorAll("[data-version]");
    versionEls.forEach((el) => { el.textContent = data.version; });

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

  async function loadLatestRelease() {
    applyRelease(FALLBACK);
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!res.ok) return;
      const rel = await res.json();
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const arm64 = assets.find((a) => /^HavenAgent-v.*\.apk$/i.test(a.name) && !a.name.includes("x86_64"));
      const x86 = assets.find((a) => /x86_64\.apk$/i.test(a.name));
      const sums = assets.find((a) => a.name === "SHA256SUMS.txt");

      const parsedNotes = (rel.body || "")
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter((l) => /^[-*•]\s+/.test(l))
        .map((l) => l.replace(/^[-*•]\s+/, "").replace(/\*\*/g, "").trim())
        .filter(Boolean);

      applyRelease({
        version: rel.tag_name || FALLBACK.version,
        arm64Url: arm64 ? arm64.browser_download_url : FALLBACK.arm64Url,
        arm64Size: arm64 ? formatMB(arm64.size) : FALLBACK.arm64Size,
        x86Url: x86 ? x86.browser_download_url : FALLBACK.x86Url,
        sumsUrl: sums ? sums.browser_download_url : FALLBACK.sumsUrl,
        releaseUrl: rel.html_url || FALLBACK.releaseUrl,
        notes: parsedNotes.length ? parsedNotes : FALLBACK.notes
      });
    } catch (_) {
      // Keep clean fallback when offline or rate-limited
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
