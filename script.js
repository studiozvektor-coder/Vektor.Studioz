/* ==========================================================================
   VEKTOR v2 — Portfolio Configuration, Video Showcase & Questionnaire Logic
   --------------------------------------------------------------------------
   EDIT HERE ONLY: Update the studio links, SHOW_LONG_FORM_DEMO_SLOTS, and
   PROJECTS array below without touching HTML.
   ========================================================================== */

const STUDIO_EMAIL = "contact.vektorstudio@gmail.com";
const INSTAGRAM_URL = "https://instagram.com/vektor.studio";

/**
 * Paste your public Google Drive Portfolio folder URL below.
 */
const DRIVE_PORTFOLIO_URL = "https://drive.google.com/drive/folders/YOUR_PORTFOLIO_FOLDER_ID";

/**
 * Paste your Calendly / Cal.com booking URL below.
 */
const BOOKING_URL = "https://calendly.com/your-vektor-link";

/**
 * Optional: Paste a Formspree or Web3Forms endpoint URL to submit the
 * questionnaire silently in the background. Leave "" to use the zero-setup
 * pre-filled Email + Copy & Instagram DM workflow.
 */
const FORM_ENDPOINT = "";

/**
 * Set to false if you want ONLY your uploaded 9:16 videos displayed and
 * prefer to hide the optional 16:9 Long-Form placeholder slots until ready.
 */
const SHOW_LONG_FORM_DEMO_SLOTS = true;

/**
 * Uploaded & Showcase Projects
 * --------------------------------------------------------------------------
 * The first 3 entries point directly to the web-optimized MP4s & thumbnails
 * generated from your "Media videos/" folder.
 */
const REAL_UPLOADED_PROJECTS = [
  {
    title: "Robert Kiyosaki — Raw Camera vs Final Edit",
    category: "Short-Form",
    tags: ["Data Motion"],
    aspectRatio: "9:16",
    niche: "Finance & Wealth Authority",
    summary: "Side-by-side raw footage transformation: cinematic color grade, lower-third ID, captions & SFX.",
    duration: "01:00",
    youtubeUrl: "",
    localVideo: "./videos/robert-before-after-9x16.mp4",
    thumbnail: "./thumbs/robert-before-after-9x16.jpg"
  },
  {
    title: "2022–2024 Timeline Motion Breakdown",
    category: "Short-Form",
    tags: ["Data Motion"],
    aspectRatio: "9:16",
    niche: "Business & Podcast Clips",
    summary: "Custom glassmorphic year-scrubber timeline overlay paired with dynamic emphasis captions.",
    duration: "00:17",
    youtubeUrl: "",
    localVideo: "./videos/year-01-final-edit.mp4",
    thumbnail: "./thumbs/year-01-final-edit.jpg"
  },
  {
    title: "Kinetic Typography Retention Cut",
    category: "Short-Form",
    tags: [],
    aspectRatio: "9:16",
    niche: "Finance & Creator Storytelling",
    summary: "High-contrast kinetic word reveals, beat-synced pacing & crisp vocal clarity.",
    duration: "00:17",
    youtubeUrl: "",
    localVideo: "./videos/final-edit-9x16.mp4",
    thumbnail: "./thumbs/final-edit-9x16.jpg"
  }
];

/**
 * Optional Long-Form (16:9) slots — swap youtubeUrl or localVideo anytime.
 */
const LONG_FORM_SLOTS = [
  {
    title: "Inside the 2026 Treasury Yield Shock",
    category: "Long-Form",
    tags: ["Data Motion"],
    aspectRatio: "16:9",
    niche: "Macroeconomics & Markets",
    summary: "18-min documentary cut featuring animated yield curves & dark-mode HUDs.",
    duration: "18:24",
    youtubeUrl: "",
    localVideo: "",
    thumbnail: ""
  },
  {
    title: "From $0 to $4.2M ARR: Bootstrapped SaaS Post-Mortem",
    category: "Long-Form",
    tags: [],
    aspectRatio: "16:9",
    niche: "Founder Case Study",
    summary: "Cold-open tension hook, P&L breakdown overlays & narrative sound design.",
    duration: "14:10",
    youtubeUrl: "",
    localVideo: "",
    thumbnail: ""
  },
  {
    title: "Risk Management Rules Institutional Desks Never Break",
    category: "Long-Form",
    tags: ["Data Motion"],
    aspectRatio: "16:9",
    niche: "Quantitative & Prop Trading",
    summary: "Multi-cam podcast polish elevated with custom Kelly-criterion motion visuals.",
    duration: "22:05",
    youtubeUrl: "",
    localVideo: "",
    thumbnail: ""
  }
];

const PROJECTS = SHOW_LONG_FORM_DEMO_SLOTS
  ? [...REAL_UPLOADED_PROJECTS, ...LONG_FORM_SLOTS]
  : [...REAL_UPLOADED_PROJECTS];

/* ==========================================================================
   Application Logic
   ========================================================================== */

(() => {
  "use strict";

  const workGrid = document.getElementById("workGrid");
  const filterTabs = Array.from(document.querySelectorAll(".filter-tab"));
  const modal = document.getElementById("videoModal");
  const modalStage = document.getElementById("modalStage");
  const modalCategory = document.getElementById("modalCategory");
  const modalNiche = document.getElementById("modalNiche");
  const modalTitle = document.getElementById("modalTitle");
  const modalSummary = document.getElementById("modalSummary");
  const modalExternalLink = document.getElementById("modalExternalLink");
  const modalBookBtn = document.getElementById("modalBookBtn");
  const navToggle = document.getElementById("navToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const consoleTabs = Array.from(document.querySelectorAll("[data-console-target]"));
  const panelQuestionnaire = document.getElementById("panelQuestionnaire");
  const panelContact = document.getElementById("panelContact");
  const briefForm = document.getElementById("briefForm");
  const formFeedback = document.getElementById("formFeedback");
  const copyDmBtn = document.getElementById("copyDmBtn");

  let activeFilter = "All";
  let lastFocusedEl = null;
  let activeModalCategory = null;

  function extractYouTubeId(url) {
    if (!url || typeof url !== "string") return null;
    const trimmed = url.trim();
    if (!trimmed) return null;

    const patterns = [
      /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/,
      /[?&]v=([A-Za-z0-9_-]{11})/
    ];

    for (const pattern of patterns) {
      const match = trimmed.match(pattern);
      if (match && match[1]) return match[1];
    }
    return null;
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function matchesFilter(project, filter) {
    if (filter === "All") return true;
    if (project.category === filter) return true;
    if (Array.isArray(project.tags) && project.tags.includes(filter)) return true;
    return false;
  }

  function updateFilterCounts() {
    filterTabs.forEach((tab) => {
      const filter = tab.dataset.filter;
      const countEl = tab.querySelector("[data-count]");
      if (!countEl) return;
      const count = PROJECTS.filter((project) => matchesFilter(project, filter)).length;
      countEl.textContent = String(count);
    });
  }

  function buildPosterFallback(project, index) {
    const isPortrait = project.aspectRatio === "9:16";
    const strokeColor = index % 2 === 0 ? "#10B981" : "#3B82F6";
    const chartPath = isPortrait
      ? "M4 86 L36 70 L66 76 L98 46 L132 54 L168 22 L206 30 L244 8"
      : "M4 72 L46 64 L82 48 L118 55 L162 28 L204 34 L256 10";

    return `
      <div class="project-card__poster">
        <div class="poster-grid-lines"></div>
        <div class="project-card__hud">
          <span class="mono-badge ${index % 2 === 0 ? "mono-badge--emerald" : "mono-badge--blue"}">
            ${escapeHtml(project.category)}
          </span>
          <span class="hud-pill">${escapeHtml(project.duration || project.aspectRatio)}</span>
        </div>
        <svg class="poster-chart" viewBox="0 0 260 96" fill="none" aria-hidden="true">
          <path d="${chartPath} L256 96 L4 96 Z" fill="${strokeColor}" fill-opacity="0.08" />
          <path class="chart-line" d="${chartPath}" stroke="${strokeColor}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        <div class="project-card__hud">
          <span class="hud-pill">AE // MOTION</span>
          <span class="hud-pill hud-pill--accent">${escapeHtml(project.aspectRatio)}</span>
        </div>
      </div>
    `;
  }

  function renderProjects(filter) {
    const filtered = PROJECTS
      .map((project, originalIndex) => ({ project, originalIndex }))
      .filter(({ project }) => matchesFilter(project, filter));

    if (filtered.length === 0) {
      workGrid.innerHTML = `
        <div class="work-empty">
          <p>No projects tagged under <strong>${escapeHtml(filter)}</strong> yet.</p>
        </div>
      `;
      return;
    }

    workGrid.innerHTML = filtered
      .map(({ project, originalIndex }, visualIndex) => {
        const ytId = extractYouTubeId(project.youtubeUrl);
        const aspect = project.aspectRatio === "9:16" ? "9:16" : "16:9";
        const customThumb = project.thumbnail ? project.thumbnail.trim() : "";
        const ytThumb = ytId ? `https://img.youtube.com/vi/${ytId}/maxresdefault.jpg` : "";
        const thumbSrc = customThumb || ytThumb;
        const localVideo = project.localVideo ? project.localVideo.trim() : "";
        const hasMediaSource = Boolean(ytId || localVideo);

        return `
          <article
            class="project-card"
            tabindex="0"
            role="button"
            aria-label="Play ${escapeHtml(project.title)} (${escapeHtml(project.category)})"
            data-project-index="${originalIndex}"
            style="animation-delay: ${Math.min(visualIndex * 55, 280)}ms"
          >
            <div class="project-card__media" data-aspect="${aspect}">
              ${buildPosterFallback(project, originalIndex)}

              ${
                thumbSrc
                  ? `<img
                      class="project-card__thumb"
                      src="${escapeHtml(thumbSrc)}"
                      alt="${escapeHtml(project.title)} preview thumbnail"
                      loading="lazy"
                      data-yt-id="${ytId ? escapeHtml(ytId) : ""}"
                    />`
                  : ""
              }

              ${
                localVideo
                  ? `<video
                      class="project-card__preview-video"
                      muted
                      loop
                      playsinline
                      preload="metadata"
                      data-src="${escapeHtml(localVideo)}"
                    ></video>`
                  : ""
              }

              ${
                thumbSrc
                  ? `<div class="project-card__hud-top">
                      <span class="hud-pill">${escapeHtml(project.category)}</span>
                      <span class="hud-pill hud-pill--accent">${hasMediaSource ? "▶ " : ""}${escapeHtml(project.duration || aspect)}</span>
                    </div>`
                  : ""
              }

              <div class="project-card__play">
                <span class="play-circle" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M5.5 3.6L14.5 9L5.5 14.4V3.6Z" fill="currentColor"/>
                  </svg>
                </span>
              </div>

              <div class="project-card__scrubber" aria-hidden="true">
                <div class="project-card__scrubber-fill"></div>
              </div>
            </div>

            <div class="project-card__body">
              <div class="project-card__meta">
                <span class="project-card__niche">${escapeHtml(project.niche)}</span>
                <span class="project-card__ratio">${escapeHtml(aspect)}${hasMediaSource ? "" : " · DEMO SLOT"}</span>
              </div>
              <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
              <p class="project-card__summary">${escapeHtml(project.summary)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    bindCardInteractions();
  }

  function bindCardInteractions() {
    const cards = workGrid.querySelectorAll(".project-card");

    cards.forEach((card) => {
      const index = Number(card.dataset.projectIndex);
      const thumbImg = card.querySelector(".project-card__thumb");
      const previewVideo = card.querySelector(".project-card__preview-video");

      if (thumbImg) {
        thumbImg.addEventListener("error", () => {
          const ytId = thumbImg.dataset.ytId;
          if (ytId && !thumbImg.dataset.triedHq) {
            thumbImg.dataset.triedHq = "true";
            thumbImg.src = `https://img.youtube.com/vi/${ytId}/hqdefault.jpg`;
          } else {
            thumbImg.remove();
          }
        });
      }

      if (previewVideo) {
        const startPreview = () => {
          if (!previewVideo.getAttribute("src") && previewVideo.dataset.src) {
            previewVideo.setAttribute("src", previewVideo.dataset.src);
          }
          const playPromise = previewVideo.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise
              .then(() => card.classList.add("is-playing"))
              .catch(() => card.classList.remove("is-playing"));
          } else {
            card.classList.add("is-playing");
          }
        };

        const stopPreview = () => {
          card.classList.remove("is-playing");
          previewVideo.pause();
          try {
            previewVideo.currentTime = 0;
          } catch (_) {
            // Ignore seek errors before metadata is loaded
          }
        };

        card.addEventListener("pointerenter", (e) => {
          if (e.pointerType === "mouse") startPreview();
        });
        card.addEventListener("pointerleave", stopPreview);
        previewVideo.addEventListener("error", () => {
          card.classList.remove("is-playing");
          previewVideo.remove();
        });
      }

      card.addEventListener("click", () => openModal(index, card));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(index, card);
        }
      });
    });
  }

  function openModal(index, triggerEl) {
    const project = PROJECTS[index];
    if (!project) return;

    lastFocusedEl = triggerEl || document.activeElement;
    activeModalCategory = project.category;

    const aspect = project.aspectRatio === "9:16" ? "9:16" : "16:9";
    const ytId = extractYouTubeId(project.youtubeUrl);
    const localVideo = project.localVideo ? project.localVideo.trim() : "";

    modalStage.setAttribute("data-aspect", aspect);
    modalCategory.textContent = project.category;
    modalNiche.textContent = project.niche;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    if (ytId) {
      modalStage.innerHTML = `
        <iframe
          src="https://www.youtube.com/embed/${escapeHtml(ytId)}?autoplay=1&rel=0&modestbranding=1&playsinline=1"
          title="${escapeHtml(project.title)}"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      `;
      modalExternalLink.href = project.youtubeUrl;
      modalExternalLink.hidden = false;
    } else if (localVideo) {
      modalStage.innerHTML = `
        <video
          src="${escapeHtml(localVideo)}"
          controls
          autoplay
          playsinline
        ></video>
      `;
      modalExternalLink.hidden = true;
    } else {
      modalStage.innerHTML = `
        <div class="modal__placeholder">
          <span class="mono-badge mono-badge--emerald">${escapeHtml(aspect)} DEMO SLOT READY</span>
          <p>
            Add your unlisted <code>youtubeUrl</code> or <code>localVideo</code> path on <code>LONG_FORM_SLOTS</code> inside <code>script.js</code>.
          </p>
        </div>
      `;
      modalExternalLink.hidden = true;
    }

    modal.hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modalCloseBtn")?.focus();
  }

  function closeModal(options = {}) {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    modalStage.innerHTML = "";

    if (!options.skipRestoreFocus && lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
    lastFocusedEl = null;
  }

  function initFilters() {
    updateFilterCounts();

    filterTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const nextFilter = tab.dataset.filter;
        if (!nextFilter || nextFilter === activeFilter) return;

        activeFilter = nextFilter;
        filterTabs.forEach((t) => {
          const isActive = t.dataset.filter === activeFilter;
          t.classList.toggle("is-active", isActive);
          t.setAttribute("aria-selected", String(isActive));
        });

        renderProjects(activeFilter);
      });
    });
  }

  function initModal() {
    modal.querySelectorAll("[data-modal-close]").forEach((el) => {
      el.addEventListener("click", () => {
        const isAnchor = el.tagName === "A" && el.getAttribute("href")?.startsWith("#");
        closeModal({ skipRestoreFocus: isAnchor });
      });
    });

    if (modalBookBtn) {
      modalBookBtn.addEventListener("click", () => {
        if (activeModalCategory === "Short-Form") {
          const shortRadio = briefForm?.querySelector('input[name="videoType"][value^="Short-Form"]');
          if (shortRadio) shortRadio.checked = true;
        } else if (activeModalCategory === "Long-Form") {
          const longRadio = briefForm?.querySelector('input[name="videoType"][value^="Long-Form"]');
          if (longRadio) longRadio.checked = true;
        }
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
  }

  /* ------------------------------------------------------------------------
     Tabbed Conversion Console (Project Questionnaire | Contact Us Tab)
     ------------------------------------------------------------------------ */
  function activateConsoleTab(target) {
    const isContact = target === "contact";

    consoleTabs.forEach((tab) => {
      const active = tab.dataset.consoleTarget === target;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    if (panelQuestionnaire) panelQuestionnaire.hidden = isContact;
    if (panelContact) panelContact.hidden = !isContact;
  }

  function initConsoleTabs() {
    consoleTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        activateConsoleTab(tab.dataset.consoleTarget);
      });
    });

    document.querySelectorAll("[data-open-tab]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const target = trigger.getAttribute("data-open-tab");
        if (target) activateConsoleTab(target);
      });
    });

    if (window.location.hash === "#contact") {
      activateConsoleTab("contact");
    }
  }

  /* ------------------------------------------------------------------------
     Questionnaire Validation & Zero-Setup Hybrid Delivery
     ------------------------------------------------------------------------ */
  function showFormFeedback(message, isError = false) {
    if (!formFeedback) return;
    formFeedback.innerHTML = message;
    formFeedback.classList.toggle("is-error", isError);
    formFeedback.hidden = false;
  }

  function readBriefData() {
    if (!briefForm) return null;
    const nameInput = document.getElementById("clientName");
    const notesInput = document.getElementById("clientNotes");
    const videoTypeInput = briefForm.querySelector('input[name="videoType"]:checked');
    const budgetInput = briefForm.querySelector('input[name="budget"]:checked');

    const name = nameInput ? nameInput.value.trim() : "";
    const videoType = videoTypeInput ? videoTypeInput.value : "";
    const budget = budgetInput ? budgetInput.value : "";
    const notes = notesInput ? notesInput.value.trim() : "";

    if (!name) {
      showFormFeedback("Please enter your <strong>Name</strong> before sending.", true);
      nameInput?.focus();
      return null;
    }
    if (!videoType) {
      showFormFeedback("Please select what <strong>kind of video</strong> you need (Short-Form, Long-Form, or Both).", true);
      return null;
    }
    if (!budget) {
      showFormFeedback("Please choose a <strong>monthly budget</strong> option.", true);
      return null;
    }

    return { name, videoType, budget, notes };
  }

  function formatBriefText(data) {
    const lines = [
      "VEKTOR Project Brief",
      "--------------------",
      `Name: ${data.name}`,
      `Video Format: ${data.videoType}`,
      `Monthly Budget: ${data.budget}`
    ];
    if (data.notes) {
      lines.push(`Channel / Notes: ${data.notes}`);
    }
    return lines.join("\n");
  }

  function initQuestionnaire() {
    if (!briefForm) return;

    briefForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = readBriefData();
      if (!data) return;

      const bodyText = formatBriefText(data);
      const endpoint = (FORM_ENDPOINT || "").trim();

      if (endpoint) {
        const submitBtn = document.getElementById("submitEmailBtn");
        if (submitBtn) submitBtn.disabled = true;
        try {
          const res = await fetch(endpoint, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(data)
          });
          if (!res.ok) throw new Error("Submit failed");
          showFormFeedback(
            `Thanks <strong>${escapeHtml(data.name)}</strong>! Your brief was sent—expect a reply within 24 hours.`
          );
          briefForm.reset();
        } catch (_) {
          showFormFeedback(
            `Could not send via webhook right now. Opening your email draft to <strong>${escapeHtml(STUDIO_EMAIL)}</strong> instead.`
          );
          window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(
            `VEKTOR Brief — ${data.name} (${data.videoType})`
          )}&body=${encodeURIComponent(bodyText)}`;
        } finally {
          if (submitBtn) submitBtn.disabled = false;
        }
        return;
      }

      // Zero-setup mailto draft
      const subject = `VEKTOR Project Brief — ${data.name} (${data.videoType})`;
      showFormFeedback(
        `Brief ready for <strong>${escapeHtml(data.name)}</strong>! Opening your email client to send to <strong>${escapeHtml(STUDIO_EMAIL)}</strong>.`
      );
      window.location.href = `mailto:${STUDIO_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
    });

    if (copyDmBtn) {
      copyDmBtn.addEventListener("click", async () => {
        const data = readBriefData();
        if (!data) return;

        const text = formatBriefText(data);
        try {
          await navigator.clipboard.writeText(text);
          showFormFeedback(
            `Brief copied to clipboard! <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" class="inline-accent-link">Open @vektor.studio on Instagram ↗</a> and paste it in DM.`
          );
        } catch (_) {
          showFormFeedback(
            `Copy manually or <a href="${escapeHtml(INSTAGRAM_URL)}" target="_blank" rel="noopener noreferrer" class="inline-accent-link">DM @vektor.studio on Instagram ↗</a>.`
          );
        }
      });
    }
  }

  function initScrollReveal() {
    const targets = document.querySelectorAll(".reveal");
    if (!targets.length) return;

    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -36px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  function initMobileNav() {
    if (!navToggle || !mobileMenu) return;

    const setMenuState = (open) => {
      navToggle.setAttribute("aria-expanded", String(open));
      mobileMenu.hidden = !open;
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setMenuState(!isOpen);
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setMenuState(false));
    });
  }

  function initStudioLinks() {
    const driveUrl = (DRIVE_PORTFOLIO_URL || "").trim();
    const bookingUrl = (BOOKING_URL || "").trim();

    if (driveUrl) {
      document.querySelectorAll("[data-drive-link]").forEach((el) => {
        el.setAttribute("href", driveUrl);
      });
    }

    const bookingCtaBtn = document.getElementById("bookingCtaBtn");
    if (bookingCtaBtn && bookingUrl) {
      bookingCtaBtn.setAttribute("href", bookingUrl);
    }

    if (copyEmailBtn) {
      copyEmailBtn.addEventListener("click", async () => {
        const email = copyEmailBtn.dataset.copy || STUDIO_EMAIL;
        try {
          await navigator.clipboard.writeText(email);
          copyEmailBtn.textContent = "Copied!";
          setTimeout(() => {
            copyEmailBtn.textContent = "Copy Email";
          }, 1800);
        } catch (_) {
          window.location.href = `mailto:${email}`;
        }
      });
    }

    const yearEl = document.getElementById("yearNow");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  // Boot
  initFilters();
  renderProjects(activeFilter);
  initModal();
  initConsoleTabs();
  initQuestionnaire();
  initScrollReveal();
  initMobileNav();
  initStudioLinks();
})();
