/* ==========================================================================
   Rehan Irfan — Unified Portfolio & Mini Games JavaScript
   Pure Vanilla JavaScript — Zero frameworks, zero external APIs, zero JSON
   ========================================================================== */

// Configure Tailwind CSS Play CDN for class-based dark mode before body renders
if (typeof tailwind !== "undefined") {
  tailwind.config = { darkMode: "class" };
}

// Apply saved theme and intro lock immediately before first paint (no flash)
(function prepareInitialState() {
  try {
    var savedTheme = localStorage.getItem("portfolio_theme");
    if (savedTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      document.documentElement.classList.add("dark");
    }
    var reduce =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      document.documentElement.classList.add("intro-active");
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();

// ---------- 1. Single Source of Truth (Verified CV Data Only) ----------
const CV_DATA = {
  name: "Rehan Irfan",
  title: "Web Developer",
  location: "Pakistan, Karachi",
  email: "Rehanirfan029@gmail.com",
  phone: "03020326141",
  cvFilename: "Rehan-Irfan-CV.pdf",
  summary:
    "Motivated and detail-oriented Web Developer with a strong interest in designing and developing responsive, user-friendly websites. Skilled in HTML, CSS, JavaScript, and modern web development practices, with a focus on clean code and attractive interfaces.",
  skills: [
    "HTML5 & CSS3",
    "JavaScript",
    "Responsive Web Design",
    "Website Development",
    "Basic UI/UX Design",
    "Problem solving",
  ],
  languages: ["English", "Spanish", "German"],
  hobbies: ["Reading books", "Writing"],
  education: {
    degree: "Matriculation / Secondary School Certificate (SSC)",
    institution: "Karachi Cambridge School",
    location: "Karachi",
    year: "2026",
  },
  courses: [
    "Web Development Course — HTML, CSS & JavaScript",
    "Basic Computer Applications and Internet Skills",
    "Introduction to Front-End Web Development",
    "Practical Website Design and Development Projects",
  ],
  experience: {
    role: "Web Developer — Personal & Academic Projects",
    period: "2026 – Present",
    points: [
      "Designed and developed responsive websites using HTML, CSS, and JavaScript.",
      "Created user-friendly web pages with clean layouts and easy navigation.",
      "Developed small web projects to practice front-end development and problem-solving.",
      "Tested websites for functionality, responsiveness, and basic browser compatibility.",
      "Fixed layout and coding issues and improved website performance.",
    ],
  },
  projects: [
    {
      id: "responsive-sites",
      category: "layouts",
      categoryLabel: "Web Layouts",
      period: "2026 – Present",
      title: "Responsive Multi-Device Websites",
      summary:
        "Personal and academic websites engineered with semantic HTML5, CSS3, and responsive layouts that adapt smoothly across desktop, tablet, and mobile screens.",
      stack: "HTML5 · CSS3 · Responsive Design",
      highlights: [
        "Structured with accessible HTML5 markup and clean CSS layouts.",
        "Tested across screen sizes for visual balance and readability.",
        "Built for basic cross-browser compatibility and fast loading.",
      ],
      ctaLabel: "Ask about this work",
      ctaHref: "#contact",
    },
    {
      id: "navigation-ui",
      category: "layouts",
      categoryLabel: "Web Layouts",
      period: "2026 – Present",
      title: "User-Friendly Web Pages & Navigation",
      summary:
        "Clean interface layouts focused on clear typography, easy-to-follow navigation menus, and debugging visual or spacing glitches for reliable browsing.",
      stack: "HTML5 · CSS3 · Basic UI/UX Design",
      highlights: [
        "Emphasis on clean spacing, contrast, and straightforward navigation.",
        "Resolved layout bugs and refined CSS styling during testing.",
        "Direct reflection of practical coursework in website design.",
      ],
      ctaLabel: "Discuss a layout",
      ctaHref: "#contact",
    },
    {
      id: "frontend-practice",
      category: "interactive",
      categoryLabel: "Interactive",
      period: "2026 – Present",
      title: "Front-End Practice & Problem-Solving Apps",
      summary:
        "Small interactive web builds created to strengthen JavaScript fundamentals, event handling, DOM manipulation, and step-by-step debugging skills.",
      stack: "JavaScript · DOM API · Problem Solving",
      highlights: [
        "Built small browser tools to practice real-world logic flows.",
        "Improved website behavior and performance by fixing coding issues.",
        "Documented cleanly for easy reading and future customization.",
      ],
      ctaLabel: "Contact Rehan",
      ctaHref: "#contact",
    },
    {
      id: "portfolio-arcade",
      category: "interactive",
      categoryLabel: "Interactive",
      period: "Live in this portfolio",
      title: "Interactive Portfolio Mini Games Suite",
      summary:
        "Three self-contained browser games included right on this site: unbeatable Tic-Tac-Toe, a 2D Canvas Car Racing game with touch controls, and a 3D-flip Memory Card game.",
      stack: "HTML5 Canvas · CSS3 3D · Vanilla JavaScript",
      highlights: [
        "Works completely offline with zero external APIs or frameworks.",
        "Saves scores and personal bests directly in browser localStorage.",
        "Supports keyboard, mouse, and mobile touch controls seamlessly.",
      ],
      ctaLabel: "Play Mini Games",
      ctaHref: "#games",
    },
  ],
};

// Optional hook for future verified social profiles (leave empty to hide unverified links)
// Example: const SOCIAL_LINKS = [{ label: "GitHub", url: "https://github.com/your-username" }];
const SOCIAL_LINKS = [];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- 2. Utility: Toast Notifications ----------
let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2400);
}

// ---------- 3. Cinematic 6-Second Black & Silver Intro ----------
function initCinematicIntro() {
  const intro = document.getElementById("cinematic-intro");
  const skipBtn = document.getElementById("skip-intro-btn");
  const replayBtns = document.querySelectorAll("[data-replay-intro]");
  const loader = document.getElementById("page-loader");
  if (!intro) return false;

  const INTRO_DURATION = 6000;
  let endTimer = null;
  let skipTimer = null;

  function lockScroll() {
    document.documentElement.classList.add("intro-active");
    document.body.classList.add("intro-active");
  }

  function unlockScroll() {
    document.documentElement.classList.remove("intro-active");
    document.body.classList.remove("intro-active");
  }

  function finishIntro(immediate = false) {
    window.clearTimeout(endTimer);
    window.clearTimeout(skipTimer);
    intro.setAttribute("aria-hidden", "true");

    if (immediate) {
      intro.classList.remove("is-playing", "is-skipping");
      intro.classList.add("is-finished");
      unlockScroll();
      return;
    }

    intro.classList.remove("is-playing");
    intro.classList.add("is-finished");
    unlockScroll();
  }

  function skipIntro() {
    if (!intro.classList.contains("is-playing")) return;
    window.clearTimeout(endTimer);
    intro.classList.remove("is-playing");
    intro.classList.add("is-skipping");
    skipTimer = window.setTimeout(() => {
      finishIntro(true);
    }, 300);
  }

  function playIntro(isReplay = false) {
    window.clearTimeout(endTimer);
    window.clearTimeout(skipTimer);

    if (prefersReducedMotion && !isReplay) {
      finishIntro(true);
      return false;
    }

    // Hide quick page loader so only the cinematic intro appears
    if (loader) loader.classList.add("is-hidden");

    if (isReplay) {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    lockScroll();
    intro.setAttribute("aria-hidden", "false");
    intro.classList.remove("is-finished", "is-skipping", "is-playing");

    // Trigger clean CSS animation restart for fresh playback
    void intro.offsetWidth;
    intro.classList.add("is-playing");
    skipBtn?.focus({ preventScroll: true });

    const duration = prefersReducedMotion ? 1600 : INTRO_DURATION;
    endTimer = window.setTimeout(() => {
      finishIntro(false);
    }, duration);

    return true;
  }

  skipBtn?.addEventListener("click", skipIntro);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && intro.classList.contains("is-playing")) {
      skipIntro();
    }
  });

  replayBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playIntro(true);
    });
  });

  // Replay intro cleanly if page is restored from browser back/forward cache
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) {
      playIntro(false);
    }
  });

  // Always play the full 6-second intro on every page load / refresh
  return playIntro(false);
}

// ---------- 3b. Brief Loading Screen (fallback when intro is already seen) ----------
function initLoader(skipLoader = false) {
  const loader = document.getElementById("page-loader");
  if (!loader) return;
  if (skipLoader || prefersReducedMotion) {
    loader.classList.add("is-hidden");
    return;
  }
  window.setTimeout(() => {
    loader.classList.add("is-hidden");
  }, 420);
}

// ---------- 4. Dual Theme Toggle (Dark Obsidian <-> Light Mode) ----------
function initTheme() {
  const root = document.documentElement;
  const toggleButtons = document.querySelectorAll("[data-theme-toggle]");
  const labels = document.querySelectorAll("[data-theme-label]");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function syncThemeUI() {
    const isDark = root.classList.contains("dark");
    labels.forEach((el) => {
      el.textContent = isDark ? "Light mode" : "Dark mode";
    });
    if (themeMeta) {
      themeMeta.setAttribute("content", isDark ? "#07090d" : "#f4f7fa");
    }
  }

  toggleButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      root.classList.toggle("dark");
      const next = root.classList.contains("dark") ? "dark" : "light";
      try {
        localStorage.setItem("portfolio_theme", next);
      } catch {
        // Ignore storage errors in private browsing
      }
      syncThemeUI();
    });
  });

  syncThemeUI();
}

// ---------- 5. Mobile Menu Drawer ----------
function initMobileMenu() {
  const btn = document.getElementById("mobile-menu-btn");
  const menu = document.getElementById("mobile-menu");
  const openIcon = document.getElementById("icon-menu-open");
  const closeIcon = document.getElementById("icon-menu-close");
  if (!btn || !menu) return;

  function setOpen(isOpen) {
    btn.setAttribute("aria-expanded", String(isOpen));
    menu.classList.toggle("hidden", !isOpen);
    openIcon?.classList.toggle("hidden", isOpen);
    closeIcon?.classList.toggle("hidden", !isOpen);
  }

  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    setOpen(!expanded);
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && btn.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      btn.focus();
    }
  });
}

// ---------- 6. Typing Effect in Hero ----------
function initTypingEffect() {
  const target = document.getElementById("typing-text");
  if (!target) return;

  const phrases = ["Full Stack Web Developer"];

  if (prefersReducedMotion) {
    target.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = phrases[0].length;
  let isDeleting = true;

  function tick() {
    const current = phrases[phraseIndex];

    if (isDeleting) {
      charIndex -= 1;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(tick, 360);
        return;
      }
      window.setTimeout(tick, 34);
    } else {
      charIndex += 1;
      target.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        isDeleting = true;
        window.setTimeout(tick, 1900);
        return;
      }
      window.setTimeout(tick, 62);
    }
  }

  window.setTimeout(tick, 1800);
}

// ---------- 7. Interactive Responsive Preview Switcher (Hero Showcase) ----------
function initResponsivePreview() {
  const shell = document.getElementById("responsive-preview-shell");
  const grid = document.getElementById("preview-grid");
  const widthLabel = document.getElementById("preview-width-label");
  const buttons = document.querySelectorAll("[data-preview-btn]");
  if (!shell || !grid || !buttons.length) return;

  const presets = {
    desktop: { width: "1440px", gridClass: "mt-3 grid grid-cols-3 gap-2" },
    tablet: { width: "768px", gridClass: "mt-3 grid grid-cols-2 gap-2" },
    mobile: { width: "390px", gridClass: "mt-3 grid grid-cols-1 gap-2" },
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.previewBtn;
      const preset = presets[mode];
      if (!preset) return;

      shell.setAttribute("data-device", mode);
      grid.className = preset.gridClass;

      // Adapt hero wireframe span on narrow mobile layout
      const firstBlock = grid.firstElementChild;
      if (firstBlock) {
        firstBlock.classList.toggle("col-span-2", mode !== "mobile");
      }

      if (widthLabel) widthLabel.textContent = preset.width;

      buttons.forEach((other) => {
        const active = other === btn;
        other.setAttribute("aria-selected", String(active));
        other.className = active
          ? "rounded-md bg-[var(--accent)] px-2.5 py-1 text-xs font-semibold text-slate-950 transition-colors whitespace-nowrap"
          : "rounded-md px-2.5 py-1 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap";
      });
    });
  });
}

// ---------- 8. Subtle Ambient Floating Particles (Hero Canvas) ----------
function initParticles() {
  const canvas = document.getElementById("particle-canvas");
  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let rafId = null;
  let particles = [];

  function resize() {
    const rect = canvas.parentElement?.getBoundingClientRect();
    if (!rect) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(36, Math.max(16, Math.floor(width / 42)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.4 + 0.9,
    }));
  }

  function frame() {
    if (document.hidden) {
      rafId = window.requestAnimationFrame(frame);
      return;
    }

    const isDark = document.documentElement.classList.contains("dark");
    const dotColor = isDark ? "rgba(34, 211, 238, 0.36)" : "rgba(8, 145, 178, 0.25)";
    const lineRgb = isDark ? "34, 211, 238" : "8, 145, 178";

    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = dotColor;
      ctx.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 115) {
          const alpha = (1 - dist / 115) * (isDark ? 0.12 : 0.08);
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    rafId = window.requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener("resize", resize);
  rafId = window.requestAnimationFrame(frame);

  window.addEventListener("beforeunload", () => {
    if (rafId) window.cancelAnimationFrame(rafId);
  });
}

// ---------- 9. Scroll Reveals, ScrollSpy & Back-to-Top ----------
function initScrollBehaviors() {
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  const backToTop = document.getElementById("back-to-top");
  const navLinks = document.querySelectorAll(".nav-link");
  const spySections = ["about", "skills", "projects", "games", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function onScroll() {
    const scrollY = window.scrollY;
    if (backToTop) {
      backToTop.classList.toggle("is-visible", scrollY > 460);
    }

    let currentId = "";
    for (const section of spySections) {
      if (section.offsetTop - 130 <= scrollY) {
        currentId = section.id;
      }
    }
    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });
}

// ---------- 10. Desktop-Only Custom Cursor Ring ----------
function initCustomCursor() {
  const ring = document.getElementById("cursor-ring");
  const isFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (!ring || !isFinePointer || prefersReducedMotion) return;

  let mx = 0;
  let my = 0;
  let rx = 0;
  let ry = 0;
  let started = false;

  document.addEventListener("pointermove", (event) => {
    mx = event.clientX;
    my = event.clientY;
    if (!started) {
      rx = mx;
      ry = my;
      started = true;
      ring.classList.add("is-active");
    }
  });

  document.addEventListener("pointerleave", () => {
    ring.classList.remove("is-active");
  });

  document.addEventListener("pointerover", (event) => {
    const interactive = event.target.closest("a, button, select, input, textarea, [role='tab']");
    ring.classList.toggle("is-hover", Boolean(interactive));
  });

  function render() {
    rx += (mx - rx) * 0.22;
    ry += (my - ry) * 0.22;
    ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
    window.requestAnimationFrame(render);
  }
  window.requestAnimationFrame(render);
}

// ---------- 11. Projects Rendering, Filter Tabs & Detail Modal ----------
function initProjects() {
  const grid = document.getElementById("projects-grid");
  const filterButtons = document.querySelectorAll("[data-project-filter]");
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("modal-close-btn");
  const modalMeta = document.getElementById("modal-project-meta");
  const modalTitle = document.getElementById("modal-project-title");
  const modalDesc = document.getElementById("modal-project-desc");
  const modalHighlights = document.getElementById("modal-project-highlights");
  const modalStack = document.getElementById("modal-project-stack");
  const modalCta = document.getElementById("modal-project-cta");

  if (!grid) return;
  let lastFocused = null;

  function openModal(project) {
    if (!modal) return;
    lastFocused = document.activeElement;
    modalMeta.textContent = `${project.categoryLabel} · ${project.period}`;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.summary;
    modalStack.textContent = project.stack;
    modalCta.textContent = project.ctaLabel;
    modalCta.setAttribute("href", project.ctaHref);

    modalHighlights.innerHTML = "";
    project.highlights.forEach((item) => {
      const li = document.createElement("li");
      li.className = "flex gap-2.5";
      const dot = document.createElement("span");
      dot.className = "mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]";
      dot.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      text.textContent = item;
      li.append(dot, text);
      modalHighlights.appendChild(li);
    });

    modal.classList.add("is-open");
    closeBtn?.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("is-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  function renderCards(filter) {
    const list =
      filter === "all"
        ? CV_DATA.projects
        : CV_DATA.projects.filter((project) => project.category === filter);

    grid.innerHTML = "";
    list.forEach((project) => {
      const card = document.createElement("article");
      card.className =
        "glass-panel glass-interactive flex flex-col justify-between rounded-2xl p-6 sm:p-7";

      const top = document.createElement("div");
      const meta = document.createElement("p");
      meta.className = "text-xs font-medium text-[var(--accent)]";
      meta.textContent = `${project.categoryLabel} · ${project.period}`;

      const title = document.createElement("h3");
      title.className = "mt-2.5 font-display text-xl font-semibold text-[var(--text-primary)]";
      title.textContent = project.title;

      const summary = document.createElement("p");
      summary.className = "mt-3 text-sm leading-relaxed text-[var(--text-secondary)]";
      summary.textContent = project.summary;
      top.append(meta, title, summary);

      const bottom = document.createElement("div");
      bottom.className =
        "mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--glass-border)] pt-4";

      const stack = document.createElement("span");
      stack.className = "text-xs text-[var(--text-muted)]";
      stack.textContent = project.stack;

      const actionWrap = document.createElement("div");
      actionWrap.className = "flex items-center gap-3";

      const detailsBtn = document.createElement("button");
      detailsBtn.type = "button";
      detailsBtn.className =
        "text-xs font-semibold text-[var(--accent)] transition-opacity hover:opacity-80 whitespace-nowrap";
      detailsBtn.textContent = "Details →";
      detailsBtn.addEventListener("click", () => openModal(project));
      actionWrap.appendChild(detailsBtn);

      bottom.append(stack, actionWrap);
      card.append(top, bottom);
      grid.appendChild(card);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.projectFilter;
      filterButtons.forEach((other) => {
        const active = other === btn;
        other.setAttribute("aria-selected", String(active));
        other.className = active
          ? "filter-tab rounded-md bg-[var(--accent)] px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-colors whitespace-nowrap"
          : "filter-tab rounded-md px-3.5 py-1.5 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap";
      });
      renderCards(filter);
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });
  modalCta?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeModal();
    }
  });

  renderCards("all");
}

// ---------- 12. Contact Form (Mailto Composer) & Copy Helpers ----------
function initContact() {
  const copyEmailBtn = document.getElementById("copy-email-btn");
  const copyDraftBtn = document.getElementById("copy-draft-btn");
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
      showToast(successMsg);
    }
  }

  copyEmailBtn?.addEventListener("click", () => {
    copyText(CV_DATA.email, "Email address copied to clipboard.");
  });

  copyDraftBtn?.addEventListener("click", () => {
    const name = document.getElementById("contact-name")?.value.trim() || "Visitor";
    const email = document.getElementById("contact-email")?.value.trim() || "";
    const subject = document.getElementById("contact-subject")?.value.trim() || "Portfolio Inquiry";
    const message = document.getElementById("contact-message")?.value.trim() || "";
    if (!message) {
      if (feedback) feedback.textContent = "Write a short message first to copy it.";
      return;
    }
    const formatted = `To: ${CV_DATA.email}\nSubject: ${subject}\nFrom: ${name}${email ? ` (${email})` : ""}\n\n${message}`;
    copyText(formatted, "Message draft copied to clipboard.");
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject =
      document.getElementById("contact-subject").value.trim() ||
      `Portfolio inquiry from ${name}`;
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      if (feedback) feedback.textContent = "Please fill in your name, email, and message.";
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (feedback) feedback.textContent = "Please enter a valid email address.";
      return;
    }

    const body = `${message}\n\n---\nFrom: ${name}\nReply-To: ${email}`;
    const mailtoUrl = `mailto:${CV_DATA.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (feedback) {
      feedback.textContent = "Opening your email client with the prepared message draft.";
    }
    showToast("Email draft ready.");
    window.location.href = mailtoUrl;
  });

  // Render optional future social links if configured
  if (SOCIAL_LINKS.length > 0) {
    console.info("Verified social links loaded:", SOCIAL_LINKS.length);
  }
}

// ---------- 13. Local AI Portfolio Assistant (Zero API, Verified CV Data) ----------
function getAssistantReply(rawInput) {
  const q = rawInput.toLowerCase().trim();

  if (/^(hi|hello|hey|salam|assalam|good\s+(morning|afternoon|evening))/.test(q)) {
    return `Hello! I'm Rehan Irfan's local portfolio assistant. Ask me about his skills, education, coursework, experience, projects, languages, hobbies, mini games, or contact details.`;
  }
  if (q.includes("name") || q.includes("who is") || q.includes("about rehan")) {
    return `${CV_DATA.name} is a ${CV_DATA.title} based in ${CV_DATA.location}. ${CV_DATA.summary}`;
  }
  if (q.includes("skill") || q.includes("tech") || q.includes("html") || q.includes("css") || q.includes("javascript") || q.includes("ui/ux")) {
    return `Rehan's CV lists these core skills: ${CV_DATA.skills.join(", ")}.`;
  }
  if (q.includes("education") || q.includes("school") || q.includes("ssc") || q.includes("matric") || q.includes("degree") || q.includes("study")) {
    const e = CV_DATA.education;
    return `Education: ${e.degree} from ${e.institution}, ${e.location} (${e.year}).`;
  }
  if (q.includes("certif") || q.includes("course") || q.includes("training")) {
    return `Courses & training recorded on Rehan's CV:\n• ${CV_DATA.courses.join("\n• ")}`;
  }
  if (q.includes("experience") || q.includes("work") || q.includes("job") || q.includes("role")) {
    return `${CV_DATA.experience.role} (${CV_DATA.experience.period}):\n• ${CV_DATA.experience.points.slice(0, 3).join("\n• ")}`;
  }
  if (q.includes("project") || q.includes("built") || q.includes("portfolio")) {
    return `Rehan's documented work covers Responsive Multi-Device Websites, User-Friendly Web Pages & Navigation, Front-End Practice & Problem-Solving Apps, plus the three live Mini Games right here in this portfolio.`;
  }
  if (q.includes("game") || q.includes("tic") || q.includes("car") || q.includes("race") || q.includes("memory")) {
    return `Scroll to the Mini Games section to play Tic-Tac-Toe (vs Normal or Smart bot), a 2D Canvas Car Racing game (keyboard & touch controls), and a Memory Card Matching game with timer and move counter.`;
  }
  if (q.includes("language") || q.includes("speak")) {
    return `Rehan speaks ${CV_DATA.languages.join(", ")}.`;
  }
  if (q.includes("hobb") || q.includes("interest") || q.includes("free time")) {
    return `Rehan's hobbies listed on his CV are ${CV_DATA.hobbies.join(" and ")}.`;
  }
  if (q.includes("contact") || q.includes("email") || q.includes("phone") || q.includes("call") || q.includes("hire") || q.includes("reach")) {
    return `You can contact ${CV_DATA.name} at:\n• Email: ${CV_DATA.email}\n• Phone: ${CV_DATA.phone}\n• Location: ${CV_DATA.location}`;
  }
  if (q.includes("location") || q.includes("where") || q.includes("city") || q.includes("country")) {
    return `Rehan Irfan is based in ${CV_DATA.location}.`;
  }
  if (q.includes("cv") || q.includes("resume") || q.includes("download")) {
    return `You can download Rehan's uploaded CV PDF anytime using the "Download CV" button in the top navigation bar, hero section, or contact area.`;
  }

  return `I can only answer using verified details from Rehan Irfan's CV. Try asking about his skills, education, courses, experience, projects, languages, hobbies, mini games, or contact info.`;
}

function initAssistant() {
  const toggleBtn = document.getElementById("assistant-toggle");
  const closeBtn = document.getElementById("assistant-close");
  const drawer = document.getElementById("assistant-drawer");
  const messagesEl = document.getElementById("assistant-messages");
  const form = document.getElementById("assistant-form");
  const input = document.getElementById("assistant-input");
  const quickBtns = document.querySelectorAll("[data-quick-ask]");
  if (!toggleBtn || !drawer || !messagesEl) return;

  function appendMessage(role, text) {
    const row = document.createElement("div");
    row.className = role === "user" ? "flex justify-end" : "flex justify-start";

    const bubble = document.createElement("div");
    bubble.className =
      role === "user"
        ? "max-w-[85%] whitespace-pre-line rounded-xl rounded-br-sm bg-[var(--accent)] px-3 py-2 font-medium text-slate-950"
        : "max-w-[88%] whitespace-pre-line rounded-xl rounded-bl-sm border border-[var(--glass-border)] bg-[var(--bg-canvas)] px-3 py-2 text-[var(--text-secondary)]";
    bubble.textContent = text;

    row.appendChild(bubble);
    messagesEl.appendChild(row);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function setDrawerOpen(isOpen) {
    drawer.classList.toggle("is-open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      window.setTimeout(() => input?.focus(), 140);
    }
  }

  function handleQuery(query) {
    const trimmed = query.trim();
    if (!trimmed) return;
    appendMessage("user", trimmed);
    const reply = getAssistantReply(trimmed);
    window.setTimeout(() => appendMessage("bot", reply), 180);
  }

  // Initial welcome message
  appendMessage(
    "bot",
    "Hi! I can help you explore Rehan Irfan's CV—skills, education, courses, experience, projects, languages, mini games, and contact details."
  );

  toggleBtn.addEventListener("click", () => {
    const open = drawer.classList.contains("is-open");
    setDrawerOpen(!open);
  });

  closeBtn?.addEventListener("click", () => {
    setDrawerOpen(false);
    toggleBtn.focus();
  });

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!input) return;
    const text = input.value;
    input.value = "";
    handleQuery(text);
  });

  quickBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      handleQuery(btn.dataset.quickAsk || btn.textContent || "");
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && drawer.classList.contains("is-open")) {
      setDrawerOpen(false);
      toggleBtn.focus();
    }
  });
}

/* ==========================================================================
   Rehan Irfan — Interactive Mini Games Engine (Vanilla JavaScript)
   Games: 1) Tic-Tac-Toe  2) 2D Car Racing  3) Memory Card Matching
   No external APIs or frameworks — persisted locally with localStorage
   ========================================================================== */

// ---------- Safe Plain-Text localStorage Helpers ----------
function readText(key, fallback = "") {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? raw : fallback;
  } catch {
    return fallback;
  }
}

function writeText(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Ignore storage quota errors
  }
}

// ---------- Optional Synthesized Sound Feedback (Web Audio API) ----------
let audioCtx = null;
let soundEnabled = readText("portfolio_sound_muted", "false") !== "true";

function playTone(freq, duration = 0.08, type = "sine", volume = 0.055) {
  if (!soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Silently skip audio if blocked by browser policy
  }
}

function initSoundToggle() {
  const btn = document.getElementById("sound-toggle-btn");
  const iconOn = document.getElementById("sound-icon-on");
  const iconOff = document.getElementById("sound-icon-off");
  const label = document.getElementById("sound-toggle-label");
  if (!btn) return;

  function sync() {
    btn.setAttribute("aria-pressed", String(soundEnabled));
    iconOn?.classList.toggle("hidden", !soundEnabled);
    iconOff?.classList.toggle("hidden", soundEnabled);
    if (label) label.textContent = soundEnabled ? "Sound On" : "Muted";
  }

  btn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    writeText("portfolio_sound_muted", !soundEnabled ? "true" : "false");
    sync();
    if (soundEnabled) playTone(560, 0.07, "sine", 0.05);
  });

  sync();
}

// ==========================================================================
// GAME 1: Tic-Tac-Toe (Player vs Computer — Smart Minimax & Normal Modes)
// ==========================================================================
function initTicTacToe() {
  const boardEl = document.getElementById("ttt-board");
  const statusEl = document.getElementById("ttt-status");
  const scoreXEl = document.getElementById("ttt-score-x");
  const scoreOEl = document.getElementById("ttt-score-o");
  const scoreDrawEl = document.getElementById("ttt-score-draw");
  const restartBtn = document.getElementById("ttt-restart");
  const resetScoresBtn = document.getElementById("ttt-reset-scores");
  const difficultySelect = document.getElementById("ttt-difficulty");
  if (!boardEl) return;

  const WIN_LINES = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];

  let board = Array(9).fill(null);
  let gameOver = false;
  let botThinking = false;
  let winningLine = [];
  let botTimer = null;
  let scores = (() => {
    const parts = readText("portfolio_ttt_scores", "0,0,0").split(",").map(Number);
    return {
      x: Number.isFinite(parts[0]) ? parts[0] : 0,
      o: Number.isFinite(parts[1]) ? parts[1] : 0,
      draw: Number.isFinite(parts[2]) ? parts[2] : 0,
    };
  })();

  function updateScoreUI() {
    if (scoreXEl) scoreXEl.textContent = String(scores.x);
    if (scoreOEl) scoreOEl.textContent = String(scores.o);
    if (scoreDrawEl) scoreDrawEl.textContent = String(scores.draw);
  }

  function checkWinner(state) {
    for (const line of WIN_LINES) {
      const [a, b, c] = line;
      if (state[a] && state[a] === state[b] && state[a] === state[c]) {
        return { winner: state[a], line };
      }
    }
    if (state.every((cell) => cell !== null)) {
      return { winner: "DRAW", line: [] };
    }
    return null;
  }

  function minimax(state, isMax) {
    const result = checkWinner(state);
    if (result) {
      if (result.winner === "O") return 10;
      if (result.winner === "X") return -10;
      return 0;
    }

    if (isMax) {
      let best = -Infinity;
      for (let i = 0; i < 9; i += 1) {
        if (!state[i]) {
          state[i] = "O";
          best = Math.max(best, minimax(state, false));
          state[i] = null;
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i += 1) {
        if (!state[i]) {
          state[i] = "X";
          best = Math.min(best, minimax(state, true));
          state[i] = null;
        }
      }
      return best;
    }
  }

  function pickBotMove() {
    const empty = board
      .map((value, idx) => (value === null ? idx : -1))
      .filter((idx) => idx !== -1);
    if (!empty.length) return -1;

    const mode = difficultySelect?.value || "smart";

    // Normal mode: occasionally takes a random move so players can win more easily
    if (mode === "normal" && Math.random() < 0.55) {
      return empty[Math.floor(Math.random() * empty.length)];
    }

    // Check immediate win / block first
    for (const idx of empty) {
      const clone = board.slice();
      clone[idx] = "O";
      if (checkWinner(clone)?.winner === "O") return idx;
    }
    for (const idx of empty) {
      const clone = board.slice();
      clone[idx] = "X";
      if (checkWinner(clone)?.winner === "X") return idx;
    }

    // Unbeatable Minimax decision
    let bestScore = -Infinity;
    let bestIdx = empty[0];
    for (const idx of empty) {
      const clone = board.slice();
      clone[idx] = "O";
      const moveScore = minimax(clone, false);
      if (moveScore > bestScore) {
        bestScore = moveScore;
        bestIdx = idx;
      }
    }
    return bestIdx;
  }

  function renderBoard() {
    boardEl.innerHTML = "";
    board.forEach((value, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ttt-cell";
      if (value === "X") btn.classList.add("is-x");
      if (value === "O") btn.classList.add("is-o");
      if (winningLine.includes(idx)) btn.classList.add("is-win");
      btn.textContent = value || "";
      btn.disabled = Boolean(value) || gameOver || botThinking;
      btn.setAttribute(
        "aria-label",
        value ? `Square ${idx + 1}: ${value}` : `Square ${idx + 1}: empty`
      );
      btn.addEventListener("click", () => handlePlayerMove(idx));
      boardEl.appendChild(btn);
    });
  }

  function finishRound(result) {
    gameOver = true;
    winningLine = result.line;
    if (result.winner === "X") {
      scores.x += 1;
      if (statusEl) statusEl.textContent = "You win! Great move.";
      playTone(660, 0.14, "triangle", 0.06);
      window.setTimeout(() => playTone(880, 0.18, "triangle", 0.06), 110);
    } else if (result.winner === "O") {
      scores.o += 1;
      if (statusEl) statusEl.textContent = "Computer wins this round. Try again!";
      playTone(240, 0.22, "sawtooth", 0.04);
    } else {
      scores.draw += 1;
      if (statusEl) statusEl.textContent = "It's a draw — well played.";
      playTone(420, 0.12, "sine", 0.05);
    }
    writeText("portfolio_ttt_scores", `${scores.x},${scores.o},${scores.draw}`);
    updateScoreUI();
    renderBoard();
  }

  function handlePlayerMove(idx) {
    if (gameOver || botThinking || board[idx]) return;
    board[idx] = "X";
    playTone(520, 0.07, "sine", 0.05);

    const outcome = checkWinner(board);
    if (outcome) {
      finishRound(outcome);
      return;
    }

    botThinking = true;
    if (statusEl) statusEl.textContent = "Computer is thinking...";
    renderBoard();

    botTimer = window.setTimeout(() => {
      const move = pickBotMove();
      if (move !== -1) {
        board[move] = "O";
        playTone(360, 0.07, "triangle", 0.045);
      }
      botThinking = false;

      const botOutcome = checkWinner(board);
      if (botOutcome) {
        finishRound(botOutcome);
        return;
      }

      if (statusEl) statusEl.textContent = "Your turn — place X on any square.";
      renderBoard();
    }, 360);
  }

  function restartRound() {
    window.clearTimeout(botTimer);
    board = Array(9).fill(null);
    gameOver = false;
    botThinking = false;
    winningLine = [];
    if (statusEl) statusEl.textContent = "Your turn — place X on any square.";
    renderBoard();
  }

  restartBtn?.addEventListener("click", restartRound);
  resetScoresBtn?.addEventListener("click", () => {
    scores = { x: 0, o: 0, draw: 0 };
    writeText("portfolio_ttt_scores", "0,0,0");
    updateScoreUI();
    restartRound();
  });

  updateScoreUI();
  renderBoard();
}

// ==========================================================================
// GAME 2: 2D Car Racing Game (Canvas 2D + Keyboard & Mobile Touch Controls)
// ==========================================================================
function initCarRacing() {
  const canvas = document.getElementById("racing-canvas");
  const scoreEl = document.getElementById("race-score");
  const bestEl = document.getElementById("race-best");
  const speedEl = document.getElementById("race-speed");
  const statusEl = document.getElementById("race-status");
  const startBtn = document.getElementById("race-start");
  const pauseBtn = document.getElementById("race-pause");
  const restartBtn = document.getElementById("race-restart");
  const leftBtn = document.getElementById("race-left");
  const rightBtn = document.getElementById("race-right");
  const overlay = document.getElementById("race-overlay");
  const overlayTitle = document.getElementById("race-overlay-title");
  const overlaySubtitle = document.getElementById("race-overlay-subtitle");
  const overlayBtn = document.getElementById("race-overlay-btn");

  if (!canvas) return null;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const W = canvas.width;
  const H = canvas.height;
  const ROAD_LEFT = 36;
  const ROAD_WIDTH = W - ROAD_LEFT * 2;
  const LANE_COUNT = 3;
  const LANE_WIDTH = ROAD_WIDTH / LANE_COUNT;
  const CAR_W = 46;
  const CAR_H = 74;

  // Game State Machine: READY | PLAYING | PAUSED | GAME_OVER
  let state = "READY";
  let rafId = null;
  let lastTime = 0;
  let score = 0;
  let bestScore = (() => {
    const parsed = Number.parseInt(readText("portfolio_race_best", "0"), 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
  })();
  let roadOffset = 0;
  let spawnTimer = 0;
  let speedLevel = 1;
  let obstacles = [];
  let sparks = [];

  const player = {
    lane: 1,
    x: laneCenterX(1),
    y: H - 102,
  };

  function laneCenterX(laneIdx) {
    return ROAD_LEFT + LANE_WIDTH * laneIdx + LANE_WIDTH / 2;
  }

  function updateHUD() {
    if (scoreEl) scoreEl.textContent = String(Math.floor(score));
    if (bestEl) bestEl.textContent = String(bestScore);
    if (speedEl) speedEl.textContent = `${speedLevel}x`;
  }

  function setOverlay(visible, title = "", subtitle = "", btnLabel = "Start Game") {
    if (!overlay) return;
    overlay.classList.toggle("hidden", !visible);
    overlay.classList.toggle("flex", visible);
    if (overlayTitle) overlayTitle.textContent = title;
    if (overlaySubtitle) overlaySubtitle.textContent = subtitle;
    if (overlayBtn) overlayBtn.textContent = btnLabel;
  }

  function moveLane(dir) {
    if (state !== "PLAYING") return;
    const nextLane = Math.max(0, Math.min(LANE_COUNT - 1, player.lane + dir));
    if (nextLane !== player.lane) {
      player.lane = nextLane;
      playTone(430 + nextLane * 60, 0.045, "sine", 0.035);
    }
  }

  function drawCar(cx, topY, bodyColor, roofColor, isPlayer = false) {
    const x = cx - CAR_W / 2;
    const r = 10;

    // Subtle ground shadow
    ctx.fillStyle = "rgba(0,0,0,0.45)";
    ctx.beginPath();
    ctx.roundRect(x + 3, topY + 5, CAR_W, CAR_H, r);
    ctx.fill();

    // Wheels
    ctx.fillStyle = "#020617";
    ctx.fillRect(x - 3, topY + 11, 5, 16);
    ctx.fillRect(x + CAR_W - 2, topY + 11, 5, 16);
    ctx.fillRect(x - 3, topY + CAR_H - 27, 5, 16);
    ctx.fillRect(x + CAR_W - 2, topY + CAR_H - 27, 5, 16);

    // Body shell
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(x, topY, CAR_W, CAR_H, r);
    ctx.fill();

    // Subtle highlight stroke
    ctx.strokeStyle = isPlayer ? "rgba(103, 232, 249, 0.7)" : "rgba(255,255,255,0.18)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Cabin / roof
    ctx.fillStyle = roofColor;
    ctx.beginPath();
    ctx.roundRect(x + 7, topY + 19, CAR_W - 14, 34, 6);
    ctx.fill();

    // Windshield glare
    ctx.fillStyle = "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(x + 9, topY + (isPlayer ? 21 : 42), CAR_W - 18, 7);

    // Headlights / brake lights
    if (isPlayer) {
      ctx.fillStyle = "rgba(103, 232, 249, 0.9)";
      ctx.fillRect(x + 7, topY + 2, 10, 4);
      ctx.fillRect(x + CAR_W - 17, topY + 2, 10, 4);
      ctx.fillStyle = "rgba(244, 63, 94, 0.85)";
      ctx.fillRect(x + 8, topY + CAR_H - 5, 9, 3);
      ctx.fillRect(x + CAR_W - 17, topY + CAR_H - 5, 9, 3);
    } else {
      ctx.fillStyle = "rgba(253, 224, 71, 0.9)";
      ctx.fillRect(x + 7, topY + CAR_H - 5, 9, 4);
      ctx.fillRect(x + CAR_W - 16, topY + CAR_H - 5, 9, 4);
    }
  }

  function render() {
    // Obsidian shoulders
    ctx.fillStyle = "#06090e";
    ctx.fillRect(0, 0, W, H);

    // Asphalt surface
    ctx.fillStyle = "#0f1723";
    ctx.fillRect(ROAD_LEFT, 0, ROAD_WIDTH, H);

    // Side rails
    ctx.fillStyle = "rgba(34, 211, 238, 0.45)";
    ctx.fillRect(ROAD_LEFT - 2, 0, 2, H);
    ctx.fillRect(ROAD_LEFT + ROAD_WIDTH, 0, 2, H);

    // Dashed lane dividers
    ctx.fillStyle = "rgba(148, 163, 184, 0.28)";
    const dashH = 34;
    const gap = 36;
    const step = dashH + gap;
    for (let lane = 1; lane < LANE_COUNT; lane += 1) {
      const lx = ROAD_LEFT + lane * LANE_WIDTH - 2;
      for (let y = (roadOffset % step) - step; y < H; y += step) {
        ctx.fillRect(lx, y, 4, dashH);
      }
    }

    // Obstacles
    obstacles.forEach((obs) => {
      drawCar(laneCenterX(obs.lane), obs.y, obs.body, obs.roof, false);
    });

    // Player car
    drawCar(player.x, player.y, "#06b6d4", "#083344", true);

    // Collision burst particles
    sparks.forEach((s) => {
      ctx.globalAlpha = Math.max(0, s.life);
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;
  }

  function spawnObstacleWave() {
    const laneA = Math.floor(Math.random() * LANE_COUNT);
    const palette = [
      { body: "#475569", roof: "#1e293b" },
      { body: "#64748b", roof: "#0f172a" },
      { body: "#e11d48", roof: "#4c0519" },
      { body: "#f59e0b", roof: "#451a03" },
    ];
    const colorA = palette[Math.floor(Math.random() * palette.length)];
    obstacles.push({ lane: laneA, y: -CAR_H - 10, body: colorA.body, roof: colorA.roof });

    // Occasionally spawn a second car while always leaving at least 1 lane clear
    if (score > 120 && Math.random() < 0.42) {
      const openLanes = [0, 1, 2].filter((l) => l !== laneA);
      const laneB = openLanes[Math.floor(Math.random() * openLanes.length)];
      const colorB = palette[(palette.indexOf(colorA) + 1) % palette.length];
      obstacles.push({ lane: laneB, y: -CAR_H - 22, body: colorB.body, roof: colorB.roof });
    }
  }

  function triggerCrash() {
    state = "GAME_OVER";
    playTone(130, 0.3, "sawtooth", 0.08);
    if (score > bestScore) {
      bestScore = Math.floor(score);
      writeText("portfolio_race_best", bestScore);
    }

    sparks = Array.from({ length: 18 }, () => ({
      x: player.x,
      y: player.y + 18,
      vx: (Math.random() - 0.5) * 240,
      vy: (Math.random() - 0.5) * 240,
      size: Math.random() * 3.5 + 1.5,
      color: Math.random() > 0.5 ? "#22d3ee" : "#fb7185",
      life: 1,
    }));

    updateHUD();
    if (pauseBtn) {
      pauseBtn.disabled = true;
      pauseBtn.textContent = "Pause";
    }
    if (statusEl) statusEl.textContent = `Crash! Final score: ${Math.floor(score)}.`;
    setOverlay(true, "Game Over", `Final score: ${Math.floor(score)} · Best: ${bestScore}`, "Race Again");
  }

  function step(timestamp) {
    if (!lastTime) lastTime = timestamp;
    const dt = Math.min((timestamp - lastTime) / 1000, 0.05);
    lastTime = timestamp;

    if (state === "PLAYING") {
      speedLevel = 1 + Math.min(5, Math.floor(score / 180));
      const roadSpeed = 230 + (speedLevel - 1) * 58;
      roadOffset += roadSpeed * dt;
      score += dt * (22 + speedLevel * 6);

      // Smooth lane steering
      const targetX = laneCenterX(player.lane);
      player.x += (targetX - player.x) * Math.min(1, dt * 16);

      // Spawn obstacles
      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnObstacleWave();
        spawnTimer = Math.max(0.68, 1.38 - (speedLevel - 1) * 0.14);
      }

      // Move obstacles & check collision
      const px = player.x - CAR_W / 2 + 5;
      const py = player.y + 6;
      const pw = CAR_W - 10;
      const ph = CAR_H - 12;

      for (let i = obstacles.length - 1; i >= 0; i -= 1) {
        const obs = obstacles[i];
        obs.y += roadSpeed * 0.88 * dt;
        const ox = laneCenterX(obs.lane) - CAR_W / 2 + 5;
        const oy = obs.y + 6;

        if (px < ox + pw && px + pw > ox && py < oy + ph && py + ph > oy) {
          triggerCrash();
          break;
        }
        if (obs.y > H + 80) {
          obstacles.splice(i, 1);
        }
      }

      updateHUD();
    } else if (state === "GAME_OVER" && sparks.length > 0) {
      sparks.forEach((s) => {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt * 1.9;
      });
      sparks = sparks.filter((s) => s.life > 0);
    }

    render();
    if (state === "PLAYING" || sparks.length > 0) {
      rafId = window.requestAnimationFrame(step);
    } else {
      rafId = null;
    }
  }

  function ensureLoop() {
    if (!rafId) {
      lastTime = 0;
      rafId = window.requestAnimationFrame(step);
    }
  }

  function startGame() {
    if (state === "PLAYING") return;
    if (state === "READY" || state === "GAME_OVER") {
      resetState(false);
    }
    state = "PLAYING";
    setOverlay(false);
    if (pauseBtn) {
      pauseBtn.disabled = false;
      pauseBtn.textContent = "Pause";
    }
    if (startBtn) startBtn.textContent = "Running";
    if (statusEl) statusEl.textContent = "Dodge oncoming cars — stay in the clear lane!";
    playTone(540, 0.08, "triangle", 0.05);
    ensureLoop();
  }

  function pauseGame(silent = false) {
    if (state !== "PLAYING") return;
    state = "PAUSED";
    if (pauseBtn) pauseBtn.textContent = "Resume";
    if (startBtn) startBtn.textContent = "Start";
    if (!silent && statusEl) statusEl.textContent = "Paused. Press Resume when ready.";
    setOverlay(true, "Paused", `Current score: ${Math.floor(score)}`, "Resume");
    render();
  }

  function resetState(showReadyOverlay = true) {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    state = "READY";
    score = 0;
    speedLevel = 1;
    roadOffset = 0;
    spawnTimer = 0.55;
    obstacles = [];
    sparks = [];
    player.lane = 1;
    player.x = laneCenterX(1);
    updateHUD();
    if (pauseBtn) {
      pauseBtn.disabled = true;
      pauseBtn.textContent = "Pause";
    }
    if (startBtn) startBtn.textContent = "Start";
    if (statusEl) statusEl.textContent = "Press Start to hit the road.";
    if (showReadyOverlay) {
      setOverlay(true, "Ready to Race", "Avoid obstacle cars to climb your score", "Start Game");
    }
    render();
  }

  startBtn?.addEventListener("click", startGame);
  overlayBtn?.addEventListener("click", startGame);
  pauseBtn?.addEventListener("click", () => {
    if (state === "PLAYING") pauseGame();
    else if (state === "PAUSED") startGame();
  });
  restartBtn?.addEventListener("click", () => {
    resetState(false);
    startGame();
  });

  leftBtn?.addEventListener("click", () => moveLane(-1));
  rightBtn?.addEventListener("click", () => moveLane(1));

  // Keyboard controls
  document.addEventListener("keydown", (event) => {
    const racingVisible = !document.getElementById("panel-racing")?.classList.contains("hidden");
    if (!racingVisible) return;

    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
      if (state === "PLAYING") {
        event.preventDefault();
        moveLane(-1);
      }
    } else if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
      if (state === "PLAYING") {
        event.preventDefault();
        moveLane(1);
      }
    } else if (event.key === " " && (state === "PLAYING" || state === "PAUSED")) {
      event.preventDefault();
      if (state === "PLAYING") pauseGame();
      else startGame();
    }
  });

  // Mobile swipe support on canvas
  let touchStartX = null;
  canvas.addEventListener(
    "touchstart",
    (event) => {
      touchStartX = event.touches[0]?.clientX ?? null;
    },
    { passive: true }
  );
  canvas.addEventListener(
    "touchend",
    (event) => {
      if (touchStartX === null) return;
      const endX = event.changedTouches[0]?.clientX ?? touchStartX;
      const delta = endX - touchStartX;
      if (Math.abs(delta) > 28) {
        moveLane(delta > 0 ? 1 : -1);
      }
      touchStartX = null;
    },
    { passive: true }
  );

  // Auto-pause if tab becomes hidden
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state === "PLAYING") {
      pauseGame(true);
    }
  });

  resetState(true);
  return { pause: () => pauseGame(true) };
}

// ==========================================================================
// GAME 3: Memory Card Matching Game (3D Flip + Timer + Move Counter)
// ==========================================================================
function initMemoryGame() {
  const boardEl = document.getElementById("memory-board");
  const timeEl = document.getElementById("mem-time");
  const movesEl = document.getElementById("mem-moves");
  const pairsEl = document.getElementById("mem-pairs");
  const bestEl = document.getElementById("mem-best");
  const statusEl = document.getElementById("mem-status");
  const restartBtn = document.getElementById("mem-restart");
  if (!boardEl) return;

  // 8 crisp inline SVG developer/geometric symbols (trusted static strings)
  const SYMBOLS = [
    {
      id: "code",
      label: "Code brackets",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/></svg>`,
    },
    {
      id: "bolt",
      label: "Lightning bolt",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/></svg>`,
    },
    {
      id: "globe",
      label: "Globe",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>`,
    },
    {
      id: "layers",
      label: "Layers",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    },
    {
      id: "compass",
      label: "Compass",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    },
    {
      id: "terminal",
      label: "Terminal",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`,
    },
    {
      id: "diamond",
      label: "Diamond",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 22 12 12 22 2 12 12 2"/></svg>`,
    },
    {
      id: "grid",
      label: "Grid",
      svg: `<svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`,
    },
  ];

  let deck = [];
  let flipped = [];
  let matchedCount = 0;
  let moves = 0;
  let seconds = 0;
  let timerId = null;
  let flipLock = false;
  let bestRecord = (() => {
    const raw = readText("portfolio_memory_best", "");
    if (!raw) return null;
    const parts = raw.split(",").map(Number);
    if (parts.length !== 2 || !Number.isFinite(parts[0]) || !Number.isFinite(parts[1])) {
      return null;
    }
    return { moves: parts[0], seconds: parts[1] };
  })();

  function formatTime(sec) {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${String(mins).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
  }

  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function updateHUD() {
    if (timeEl) timeEl.textContent = formatTime(seconds);
    if (movesEl) movesEl.textContent = String(moves);
    if (pairsEl) pairsEl.textContent = `${matchedCount}/8`;
    if (bestEl) {
      bestEl.textContent = bestRecord
        ? `Best record: ${bestRecord.moves} moves in ${formatTime(bestRecord.seconds)}`
        : "Best record: No completed game yet";
    }
  }

  function startTimerIfNeeded() {
    if (timerId !== null) return;
    timerId = window.setInterval(() => {
      seconds += 1;
      if (timeEl) timeEl.textContent = formatTime(seconds);
    }, 1000);
  }

  function stopTimer() {
    if (timerId !== null) {
      window.clearInterval(timerId);
      timerId = null;
    }
  }

  function handleCardClick(cardBtn, symbol) {
    if (
      flipLock ||
      cardBtn.classList.contains("is-flipped") ||
      cardBtn.classList.contains("is-matched")
    ) {
      return;
    }

    startTimerIfNeeded();
    cardBtn.classList.add("is-flipped");
    cardBtn.setAttribute("aria-label", `Revealed: ${symbol.label}`);
    flipped.push({ cardBtn, symbol });
    playTone(480, 0.055, "sine", 0.045);

    if (flipped.length < 2) return;

    moves += 1;
    updateHUD();
    const [first, second] = flipped;

    if (first.symbol.id === second.symbol.id) {
      first.cardBtn.classList.add("is-matched");
      second.cardBtn.classList.add("is-matched");
      first.cardBtn.disabled = true;
      second.cardBtn.disabled = true;
      flipped = [];
      matchedCount += 1;
      playTone(690, 0.11, "triangle", 0.055);
      updateHUD();

      if (matchedCount === SYMBOLS.length) {
        stopTimer();
        window.setTimeout(() => playTone(880, 0.2, "triangle", 0.06), 120);
        if (
          !bestRecord ||
          moves < bestRecord.moves ||
          (moves === bestRecord.moves && seconds < bestRecord.seconds)
        ) {
          bestRecord = { moves, seconds };
          writeText("portfolio_memory_best", `${bestRecord.moves},${bestRecord.seconds}`);
          updateHUD();
        }
        if (statusEl) {
          statusEl.textContent = `Completed in ${moves} moves and ${formatTime(seconds)}!`;
        }
      } else if (statusEl) {
        statusEl.textContent = `Pair matched! ${8 - matchedCount} remaining.`;
      }
    } else {
      flipLock = true;
      if (statusEl) statusEl.textContent = "Not a match — try remembering their spots.";
      window.setTimeout(() => {
        first.cardBtn.classList.remove("is-flipped");
        second.cardBtn.classList.remove("is-flipped");
        first.cardBtn.setAttribute("aria-label", "Hidden card");
        second.cardBtn.setAttribute("aria-label", "Hidden card");
        flipped = [];
        flipLock = false;
      }, 680);
    }
  }

  function setupBoard() {
    stopTimer();
    flipped = [];
    matchedCount = 0;
    moves = 0;
    seconds = 0;
    flipLock = false;
    deck = shuffle([...SYMBOLS, ...SYMBOLS]);
    boardEl.innerHTML = "";

    deck.forEach((symbol) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "memory-card";
      btn.setAttribute("aria-label", "Hidden card");

      const inner = document.createElement("div");
      inner.className = "memory-card-inner";

      const front = document.createElement("div");
      front.className = "memory-card-face memory-card-front text-[var(--text-muted)]";
      front.innerHTML = `<span class="font-mono-tabular text-sm opacity-60">?</span>`;

      const back = document.createElement("div");
      back.className = "memory-card-face memory-card-back";
      back.innerHTML = symbol.svg;

      inner.append(front, back);
      btn.appendChild(inner);
      btn.addEventListener("click", () => handleCardClick(btn, symbol));
      boardEl.appendChild(btn);
    });

    updateHUD();
    if (statusEl) statusEl.textContent = "Click any card to start the timer.";
  }

  restartBtn?.addEventListener("click", setupBoard);
  setupBoard();
}

// ---------- Game Tab Switcher ----------
function initGameTabs(racingController) {
  const tabs = document.querySelectorAll("[data-game-tab]");
  const panels = document.querySelectorAll("[data-game-panel]");
  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.gameTab;

      // Pause Car Racing automatically when switching away
      if (target !== "racing") {
        racingController?.pause();
      }

      tabs.forEach((other) => {
        const active = other === tab;
        other.setAttribute("aria-selected", String(active));
        other.className = active
          ? "game-tab rounded-md bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors whitespace-nowrap"
          : "game-tab rounded-md px-3.5 py-2 text-xs font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)] whitespace-nowrap";
      });

      panels.forEach((panel) => {
        const isMatch = panel.dataset.gamePanel === target;
        panel.classList.toggle("hidden", !isMatch);
        panel.classList.toggle("grid", isMatch);
      });
    });
  });
}

// ---------- 14. Boot Portfolio & Mini Games ----------
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const introPlaying = initCinematicIntro();
  initLoader(introPlaying);
  initTheme();
  initMobileMenu();
  initTypingEffect();
  initResponsivePreview();
  initParticles();
  initScrollBehaviors();
  initCustomCursor();
  initProjects();
  initContact();
  initAssistant();
  initCvDownload();

  // Mini Games
  initSoundToggle();
  initTicTacToe();
  const racingController = initCarRacing();
  initMemoryGame();
  initGameTabs(racingController);
});

// ---------- 15. Embedded CV PDF Download (Standalone 3-File Support) ----------
function initCvDownload() {
  const buttons = document.querySelectorAll("[data-download-cv]");
  if (!buttons.length) return;

  let cachedUrl = null;
  function getCvBlobUrl() {
    if (cachedUrl) return cachedUrl;
    const raw = atob(EMBEDDED_CV_BASE64);
    const bytes = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) {
      bytes[i] = raw.charCodeAt(i);
    }
    const blob = new Blob([bytes], { type: "application/pdf" });
    cachedUrl = URL.createObjectURL(blob);
    return cachedUrl;
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      try {
        const url = getCvBlobUrl();
        const link = document.createElement("a");
        link.href = url;
        link.download = CV_DATA.cvFilename || "Rehan-Irfan-CV.pdf";
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast("Downloading Rehan-Irfan-CV.pdf…");
      } catch {
        showToast("Unable to download CV in this browser.");
      }
    });
  });
}

const EMBEDDED_CV_BASE64 = "JVBERi0xLjcNCiW1tbW1DQoxIDAgb2JqDQo8PC9UeXBlL0NhdGFsb2cvUGFnZXMgMiAwIFIvTGFuZyhlbikgL1N0cnVjdFRyZWVSb290IDUxIDAgUi9NYXJrSW5mbzw8L01hcmtlZCB0cnVlPj4vTWV0YWRhdGEgMjIyIDAgUi9WaWV3ZXJQcmVmZXJlbmNlcyAyMjMgMCBSPj4NCmVuZG9iag0KMiAwIG9iag0KPDwvVHlwZS9QYWdlcy9Db3VudCAxL0tpZHNbIDMgMCBSXSA+Pg0KZW5kb2JqDQozIDAgb2JqDQo8PC9UeXBlL1BhZ2UvUGFyZW50IDIgMCBSL1Jlc291cmNlczw8L0ZvbnQ8PC9GMSA1IDAgUi9GMiA5IDAgUi9GMyAxMiAwIFIvRjQgMTkgMCBSL0Y1IDI3IDAgUi9GNiAzMiAwIFIvRjcgMzcgMCBSL0Y4IDQxIDAgUi9GOSA0NiAwIFIvRjEwIDQ4IDAgUj4+L0V4dEdTdGF0ZTw8L0dTNyA3IDAgUi9HUzggOCAwIFIvR1MxNyAxNyAwIFIvR1MxOCAxOCAwIFI+Pi9YT2JqZWN0PDwvSW1hZ2UxMSAxMSAwIFIvTWV0YTI0IDI0IDAgUi9NZXRhMjUgMjUgMCBSL01ldGEyNiAyNiAwIFIvSW1hZ2UzOSAzOSAwIFI+Pi9Qcm9jU2V0Wy9QREYvVGV4dC9JbWFnZUIvSW1hZ2VDL0ltYWdlSV0gPj4vTWVkaWFCb3hbIDAgMCA2MTIgNzkyXSAvQ29udGVudHMgNCAwIFIvR3JvdXA8PC9UeXBlL0dyb3VwL1MvVHJhbnNwYXJlbmN5L0NTL0RldmljZVJHQj4+L1RhYnMvUy9TdHJ1Y3RQYXJlbnRzIDA+Pg0KZW5kb2JqDQo0IDAgb2JqDQo8PC9GaWx0ZXIvRmxhdGVEZWNvZGUvTGVuZ3RoIDEwMDc5Pj4NCnN0cmVhbQ0KeJztXVuLZDlyfm+Y/5CPtqFydL9AUdBd3W1svOD1jPGD8cPQ7I5tetf2esF/3/FFhHR0Mo+ysvKyTznQUxk6OlIoFIqbQjq7H3/671/+uHt+/vE3r3/3eWd+/Idf/vjr7q9+98enf/7pr19edp8+v+7+54cPZm/wX7VuZ3aJ/p+r2/3pdz98+Je/2f3xhw+ffv7hw49f7c5RvbD7+fc/fLBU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rUUR+VaVzXmYxUj/H5MIRHINCmVuZHN0cmVhbQ0KZW5kb2JqDQo1IDAgb2JqDQo8PC9UeXBlL0ZvbnQvU3VidHlwZS9UcnVlVHlwZS9OYW1lL0YxL0Jhc2VGb250L0JDREVFRStDYWxpYnJpLUl0YWxpYy9FbmNvZGluZy9XaW5BbnNpRW5jb2RpbmcvRm9udERlc2NyaXB0b3IgNiAwIFIvRmlyc3RDaGFyIDMyL0xhc3RDaGFyIDMyL1dpZHRocyAyMDEgMCBSPj4NCmVuZG9iag0KNiAwIG9iag0KPDwvVHlwZS9Gb250RGVzY3JpcHRvci9Gb250TmFtZS9CQ0RFRUUrQ2FsaWJyaS1JdGFsaWMvRmxhZ3MgMzIvSXRhbGljQW5nbGUgLTExL0FzY2VudCA3NTAvRGVzY2VudCAtMjUwL0NhcEhlaWdodCA3NTAvQXZnV2lkdGggNTIxL01heFdpZHRoIDE5ODQvRm9udFdlaWdodCA0MDAvWEhlaWdodCAyNTAvU3RlbVYgNTIvRm9udEJCb3hbIC03MjUgLTI1MCAxMjYwIDc1MF0gL0ZvbnRGaWxlMiAyMDIgMCBSPj4NCmVuZG9iag0KNyAwIG9iag0KPDwvVHlwZS9FeHRHU3RhdGUvQk0vTm9ybWFsL2NhIDE+Pg0KZW5kb2JqDQo4IDAgb2JqDQo8PC9UeXBlL0V4dEdTdGF0ZS9CTS9Ob3JtYWwvQ0EgMT4+DQplbmRvYmoNCjkgMCBvYmoNCjw8L1R5cGUvRm9udC9TdWJ0eXBlL1RydWVUeXBlL05hbWUvRjIvQmFzZUZvbnQvQkNERkVFK0NhbGlicmkvRW5jb2RpbmcvV2luQW5zaUVuY29kaW5nL0ZvbnREZXNjcmlwdG9yIDEwIDAgUi9GaXJzdENoYXIgMzIvTGFzdENoYXIgMzIvV2lkdGhzIDIwNiAwIFI+Pg0KZW5kb2JqDQoxMCAwIG9iag0KPDwvVHlwZS9Gb250RGVzY3JpcHRvci9Gb250TmFtZS9CQ0RGRUUrQ2FsaWJyaS9GbGFncyAzMi9JdGFsaWNBbmdsZSAwL0FzY2VudCA3NTAvRGVzY2VudCAtMjUwL0NhcEhlaWdodCA3NTAvQXZnV2lkdGggNTIxL01heFdpZHRoIDE3NDMvRm9udFdlaWdodCA0MDAvWEhlaWdodCAyNTAvU3RlbVYgNTIvRm9udEJCb3hbIC01MDMgLTI1MCAxMjQwIDc1MF0gL0ZvbnRGaWxlMiAyMDQgMCBSPj4NCmVuZG9iag0KMTEgMCBvYmoNCjw8L1R5cGUvWE9iamVjdC9TdWJ0eXBlL0ltYWdlL1dpZHRoIDQ3NS9IZWlnaHQgMzE3L0NvbG9yU3BhY2UvRGV2aWNlUkdCL0JpdHNQZXJDb21wb25lbnQgOC9GaWx0ZXIvRENURGVjb2RlL0ludGVycG9sYXRlIHRydWUvTGVuZ3RoIDEyMzM1Pj4NCnN0cmVhbQ0K/9j/4AAQSkZJRgABAQEA3ADcAAD/2wBDAAgGBgcGBQgHBwcJCQgKDBQNDAsLDBkSEw8UHRofHh0aHBwgJC4nICIsIxwcKDcpLDAxNDQ0Hyc5PTgyPC4zNDL/2wBDAQkJCQwLDBgNDRgyIRwhMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjIyMjL/wAARCAE9AdsDASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwD3+iiigAooooAKKKKACiiigAooooAKKKKACiiigAoornfFfie38P2BO8G5fiNP60AZ/jfxFFp1obdZFDsPmyegrw2/8Ui+vng06H7TOeszD5I6taoL/wAY3kitOyWobMsgPLH0FQJo9tpcZitpniQdQQrE/nW9Ki5amNWuoK3UZFpySN515N9plH8QOEH4YqeW6srRSq7c4+7HkVnzyQZAadn9AcVny3ESj5dw9yf6ZruUFFaHnyqOTuy1NrV20uIpVCgcKQeB9alXU96gyqFf1weaxZJpXBC3BGeoCgf0qsyMSfnlP/AzQ4y6FxqQW50n9oQEYJBPTGT/AFpr3FlL94KfrXMtEeu6QAdyxNNLBTzM/wBMms+WRqqsex0pWykH3AT7NVeSCAHK+avuGzWKs0I6zOfxNSrNH/C7f99GqUWDqRNBjIowt2wz2Y5oEkiLyUcnvnFUNy91f60pl9JGH+9VcslsZ88HuXTOMEsjrnjI5qIm2ZTuKN7Hg1ArTOPlkjb8dpoMVz/HDuH1zRzPqJxW6FxsyYjle6k5B/wq3Z6rPZ8I8kQ/u/eQ1n+WM8xMpPcNinhZo23IQ2OzcGs6lKM1qjSlVnB6M7HTfE4UqJRGG/56LlQfrXRw6pBcBfNJXd0dH3D8a82tdRtPMCT5gkzjd1Q/UVv2ixoVCOsRfkAnMcn0NePXoRTPZpV5NXO2SWa2G+MrcxE8heCB7itS2v4LoYVxuHWOQ/pXIQWlyxNxaySKw4aMMRu9we9bcX7/APdXaqz4B6bX/wDr1wyXLsdSkpE2oeFNI1VjK0Qt7gdJYjtb9Kpxz+I/DDBHVtU0/PDgEyKPp3roLSyzENsjsOoxwRVqPYj7WeUeh64qOfuMdps9tqkImhi2sOSqnayn0IOK3YXeCPc6sVPRh1H1rKl0kzx+dYyiG4x94dG9iKZp+vssrWWoxG3uU4DZ+Vqm9iHrsa9yxlhPCSp/eQ4YfhWnoNyXtzAzbjH0PtXLXl4YnZkysuMlk5Vx/jV7RL8G6hlJ2iQYYH1qKeIUKyFOm3TOzooor3TzgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigDM13WIND0qa8mP3R8i/3m7CvnTXtZ1DW7+e7uG+Zicf3UHoK9B8da1/a2tNZRtm1swRkHhn7/lXDTm3ixumCtnPloDk1rTp87M6tTkRSsdQsms1tIJDIU6xk7dxPcjvVG8e4dyq2ajHQLEck/lU0q2m8SRWEbSZzuZef5VSvbrV5BiOVYUxwFGD+dd8YyijzpSjNlYWd84x9llH1XFNbTZgMyukf1OKrtY383Mt2Wz6uSfyqP+yGVstPz7jmqu+wrQW7LBtoU5M6fg2acI7cjmUfliqzWyw/8tBn03c0iQhj87kKOvc07slRi+pZ+y23UOp9yaiZrWM/62D/AL5H+NVri4gxtFuu3oN3JNZ8otn6xbfpmodSSNo0ovua3nxtwjRH6cU0vIP+WJI/2awXigHILj3xmlXt5U447NxWTxDRqsKnsbBZif8Aj2k/KoWuFjbDIw9iKrxC+X5gmVPfdxV6NLmVgrxDBP8AEayljLdTaGD7oZHcWsi7WI/HirMEmDiCeSPnpnIq4mjW7jayYkIyRirKeGdhDLbSnHfHSuWeNvudVPBpbEMcl0MCWGG4Q90G1qn3WTL8weBj/DICB+B6Vah0G4DB9z9ehrTXTrxotjQqynruFYSxj6M2WEXYwLixtZUMjEPx6gn86gX7VYQkWjLPAeWt5Oc/T3roW8MI5OY2XPUKcCmr4a8s5QuD2rCWJUtzRUbbFTRPELCWNYGmQxk7oSfnT6eoru722h8U6My2t0o1FU3xvHwQ3YMOuDXKtogf5vsxEg6TR/K4q9a2E6TxO4aOaMfLdRjace/+cVzzmr3Roou1mHg/xzfxar/YHiCErMrFFkYYYH0Nd/Za/YvqUljdEpcRng9Nw7H3rk9e07+03tLz7Mh1KLGLiPgOO2alj0251N4prmAJNHx5inGaxqTi3eJUIu1memRmMjdA6hj1APDf/XrL1c2t2u24UGVON4XkVk2NneWqrHlmUtkZJ6Vbuo2I5b951Iz0rKVR8trFxgk9zJldo0Ku4lTqpXgj61DbzXVtKmxWEYYEDtWikA89wq/MOdzDOaR7WXzi0L4H9xuRXBUozl7yNm1ax6fZymazhkPVkBNT1jeHbzz9OSN8CWMYYZrZr6nDz56UWeNOPLJoKKKK3ICiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAqhrF2LLSp5s4bbhfqelX+9cP8RdYXT7KKPP3skj+VJjW55xeXCW8zoBvkYlmOOB7msi9lH+uVozuGWMh25qjeaqDL5cS+dOwyqDt7tWHfQ3t7chWl3kjLEfdU+lb0ZNaoyrRUlZl+41UgKB5Ckn5sPu/lWTNqrAkgs/PHYVZg0LcBvdmYdcA4FaVvpkNvysSkj+Jhmu5VJNHD7CMWZEE2o3IyqBE/vEU5rSZj87s59BWrNcRx5yc4qjJdFuo2r9KPaJbl+wlLZFI2kafNMyrj86hlnH3Y4iYx68VLLLGciPG49/vH/61QJYTzHJ4z3YZP/1qxqYmMUbU8DJvUhLMRwij8aaElfoD/wB9Vt22hA9fmNblroAOCy4ArgqY930PQp5fBas45NPuHTJ4UfWtCz8PS3ZBMQwf7y13FvoiufmXCdh3rZtdNWLhUHHrXNLETmdMcPCOxy1j4XhigKMiknrxRD4UKzfK/wApOeFFdwLXgAfnUyWyr2rBps3sjGsdBt7ZBtQE+p61prZKAAEGPpV9IsCpAlHswKK2UY/hFPWzT+7V3aKVVxzRyICsLCJuqipBpsJ/hBqyg6VYRMmnyRIZTTSYj/CKnTR0bhY8j3rTgiAPqfSr0abmG4/L6CocEZylYx4tBQjCxAKPUcU6WzFupUY9ciulkZAm1O3pWPeHJPQmodKKJhUbZlSNJlVU7imec/pVYwkk7jmTHJPYelWJfMiXjiRzim2q/ao1aTIPU7fY1zyjqdKehCQMLIDjaaWZtkoVSBuAOQKvyW5kjkQHt1xUKQ5tkJ6pwRii1gTJrK5ktrlZFOCDz6Gu0trhLmFZEPXr7VxgiyodVyT1rV0e7MNz5Dn5W4/GunDVeSXK9mYV6akro6SiiivVPPCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAr56+LniYSeIZIIW3mDEaKO7d6+gZm2QSP/dUmvk7UpVm8S3eqTgusUpMaH+NyTj9aiT6FRRZtbT+zrIQsd9/cjdM/XYD2q9FbxxRBXyF/hQfePvUSK8RIZt9y53Sv/dz2p7P5akgkseh9f8A61dFN2RnJXJWdVX5tuB/COFH19TWdd3wII3/APAUqhqN+sZwd0rn7qA1zl3qV0CQZVgB/gQc/nWkqtgjTNuSZmOQpUerdar5DHux+uaxoDNcOCzs3+8c10dhpzNjIz+FcVXEpaHdSoEtpZtIygKP0NdHY6USF+Us30p1jYbFHyn8q6C1R0GFhP5iuGVVzZ2KCiiG20jGN+P90CtZLNVUZAGKfEs5x8ij61bSBmwXbNOKEyGGHJyOF9fWriRjoBhaURY4zwKlUcYrREjNmTxwBTgvapB6ClCU7DEA/KnYp+BjFJQ0A3oeaUdKOKXOKQCj2qxEefequH8wEEeXjkY5zVhaTJZoQN8mB97vVlJdjfKeR29azI2IIq2kqsADUGTRobx5BYtx9ay5n3vk1NI52gE4HTjvUDIdvI69KdrkpWM6/kxKO4xyBTdPuFDsisQuMhvak1Ff3YbPI6VVtJktZlZ1PlsMZ9qwmrO5unobMc/MiyYA6gj6U/KlN4HylRVRwGj2Kd3dW9Rmp9PBaBonPK9qwbZSJYzuzhsAnNSKQkquo6NkGkt49yMvG0Hj3FSqFR9jDBHIOOoqLsbOpjbdGreop1R2+PITHpUte/F3imeS9woooqhBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAFbUATptyB18psflXybqalL1c5EcTmVh6ntX1xKu+F0/vKRXyzr0Yj8QSW0qhdkhZ/opP/ANasp7ouAQM8UCvN/rH+Zl/pVO+uJeVVsufvHsoqO61ErLsU/viMn29K5zXdWABs4G/66sO/tWsZaCZDqGqojNDancx+/KTyfpVK0ge5kyeSTVeCLew9T0rrtF0zocfU1hXq8qOihTcncs6VpH3SR+ldlYaaEx8oo06xCqOMYrdghC4FeW5Obuekkoodb2wUAAdK0oYgBUcKVeiTAFbU4kSY5FGOBUgj/CnotSBa6UiCIIfWjy+eanxS4p2AjC4FOApSe1IHGSKdhAwNMxUhpoByTmhoYnAGT2pRhlyDweadgYoA/SlYBV44qVQR1/CmKOasRrkc1DJY3bx6VLGcdTSFOnen+ThAxHNQQTeU8vC//rpXiY24zk7adE5DDdxVoDKZXkdDTTM5MwbqHfG/r6elV4rQT2X+0vT6VrTRYclsYPXFV4o9gO1sI5xn0Pasps1jsNt4DHCockkZUH8KliMa5x97HJxQ+Ui3Bcgtz7VLGiBBtBIbjNcr3NELBcJ80ZwGB6eoqvf3axXlrGGySTkCpzBGwyRyvT3rE1rFtPZv234z35rN3LSTZ6FYPvtV9hVqsXw/c+da7TnIHQ1tV7mGnz0kzyqseWbQUUUVuZhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFACV8s/EtjpvjvUy/TduGPTsPzr6nr5y+PWiTL4jhvIlPl3UYDHHGRxUTQ0eUtqDxWklwx/fzk7fYetYhJY5PJNT3cnmTED7iDav0FRxIZJVVRkk01og3ZuaHYea4Zh17+leh6XYKqrtFc9oNhgoCMBeo9a7yxt9iDjFeVXnzyPWox5Yl62hCqBjtV2NOelJDFwOKuxRYohBsuTHQx1dRABTIwFFTKR611RhYzbHgUuOBSbqXdzWiQh/0pKbuo3GmA6m470Eg0m6gBe9FGfekzSAX8aX3pmeetIXxSBkwNTKwAqoJM08SY6GpaJZox/Mhx19KnABAFZ8MxBBzV2KUHB4yazaIaJhFuXkc9KswNgbSOOh+tRxgE571ejgBGSOtRZt6GU5JLUz7iAtu44xkYqjsKAqy/KOQDXRM0S8MBwKz5WV5GwgqasEuo6VRvSxTRhIu5sZAIwKdtAJC8ZqBo/JkYk8EjFPySwJOCa5WzqFOew+YDNcv4rncXFnFs3KX3Ej2rqkOWJIx6GuW18b9ct4lBGIzz25NZTlypsqG52HhxlymxsgpnFdLXN+GrN4gZXXAC7QfWujr18Bf2KbPOxLXtNBaKKK7TAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAK88+LemLe+Ho5tuWiY4/GvQ6wPGVp9s8MXaYyVXcKmauhrc+K722MF5KuOAxrqtG8NJNbLqMfzKVyq+/en65paJcrclCY922UCvSfD/h+O00QW0eSh+ZSfQ1hUm+XQ3pxXNdmLpFgyKNy811lrb8DP8qltdMEKgYrQWJUHSuKFJt6ndzpIjRRGoJx+NTqVAzmsPUNQVJsB+Ae3eqM+t+TGWPT/a4xXZGFiHI6vei85/CmNewxjll/OvNb/wAYSsGSKQKAetYT+IrmQ83DDnqOlbqGhi6yR7KNVtyPvVYW5VxlTkdRXjdvr8gA8yXDDo4PX8K3tK8VlJVjkf5TyvvWUnYqNS56MLpSu7tTkuVbpXPQ6lG8jIG68jmrMUxCZz+FYe1NkbRejfWYl4Ao3Zpkt84/1acnvR7RFWNYyAd6YZwM81lC7Zx8x59M1VS8MMzROfcE+hpe1RLNz7SMZzxWfcaxFHIUDAkdawLjWBbxzKW5VuBXIaprE0EexTmeQkn2JpxqXZnJ2PQX8RQqxAcHHXnpVNvG9qjY6qeAa8ze+mWIIWc5OWI71VDXk7/LDKfTit4uL3MXOXQ9gtvGNtcvtV9v16Vt2utF2UoMj1FeO6ZpF4SrSbkU9OK7XTbOe3CEStx696yqSgtjSHM9z0/TtQWRgZDtroo5VkGVxXmNvd3G4Bsf410Wnam8WMnI9CawjVUWKpRc1odNcRZJYdDVfy8P1zUsF6l0gwcH0prrhv51nWa5uaJnTbj7rKlzAyp0+b2qlG5xgnP4VszAG34PI71j8gn5QPXFYS3OilK6Jg3z8Z571Ba6OdR103D8RxoBn1qdWAlAwcHkGt3SogluzYGWaroUVVmovYK03CN0XUjWNAqgACn0UV7aVlZHmhRRRTAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKhuoRcWk0LdHQqamooA+bdV05ftt1auvKOVYH2PWu+0tFOk22MY8sfyrN8f6a1h4oMyLiO5XeD796v+HpA+kRL/cyp/OuZxOiDLD4UZPQCsC91h5GMUCnJGM4rfvFPGOh4NZX2eKIkooBPXFQ5KKN4q5zq2l24ZnVQ/8AeJrC1TSL65Yjz0Vc8Y712Ny+3owUAfhWUkzXdwYbOL7Q46kHCr9TWPt5t+6bezTWpxEvhK8bI+1Ag/7NV/8AhF3hP725HHoteqw6CzJuvLjHqkQ4/Omz2Oi2YJmMK46maQf1q060iHCijzMadZxDa8x6+uKmhsbByPLmPB7SdK6m8uvDVwxjS4sS3oGFZ0ui2jDfFGhB5DIetZ1I1FuzWMab2L2n2zAKRMWKjCk+ldFAjtjc3A/Wudsbd7YBVJK+hrfspcEKxJHauS8r6luKRqxW/BwKV4cjj1qzbDI4q39nGScde1dSjdGbdmYMsDbDjhuxrIuopHGScMO9dfcRKIzxXM35Ks1c9WLQ46nPz2o8xnJJY9ayZY7WKUs6gt6mtadpJpDHEOScE0sGmW8H7+4IGOpkPFTTpyZpyx6lK0WCU/Jau3+7HXQ2VlFtBazkH/AKy5fG2nWEotbON7ufoEiWqM/xTuLNws2kNHkZAaTBx+Vd0MLpqzCdaKeh2fk2qrggx57EYpBAQMwyBh6A1z+kfFHS9QlWG7ia2Zu74Za61YtL1GMSRMoJGRJC1TPDtCjUUtinHOyna+c/StG1uyDnIqpJa3cHGUuofycf41JCiE/LuU/3WFc0otGt0dPp1yS4IY4+tdNEVljB745NcNZyMrgds11mnS/KDng9s1ClyvUxrQurl2Vf3bLjgjmslYyrbccZ4rVuQfLY9iMVn+p9qme5NHYQAZBzXRWS7bSMeozXLXVylvHuP4CtTStcjmhVJF2kDHWt8E1Go3IeIpylC6N6iooriKcExuGxwcVLXsJpq6PPaadmFFFFMQUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUx5Y0+84H1NAHJfELTBd6MtyB+8t2zn2NcZ4ZfEc8R7HIrv/ABLqVs+my2qNvdxjjtXnmihodXliII3JkZ+tZysbwTRuynIxWbcKACfyrVkQ1n3MTYJxn2rjqJs6qZhvpzX8mZ3KW4PKjgtSalr2jeGrP95JFEAPliQfM34U69ivpwViYxqeM964GXwBd399LcahfFyzcY9PxopRjHcupzPYTWfE/inW9Jn1DTYzaaZF/c++w9fXFcXHcWclp9p1Cee6uGJHlFzx75r1jStNvtJsTpx8ue1wdu4c4PY1Ul8DaHKdzWmwnrtciupVYHM6M2zyaa4juQixWscO3qV6mvYrDwNHBpdvNY6jNBMYlZt7ZQnHpTrXwlodoPksI256vzWy6wFcSD5RwBu4FKU4vQ1o0ZRd2YEF+9le/YtTVAc4SaM5Vv8ACujW2wFdT16Ed6ZFYWMowLONlPX5eDWpHCCFjVcAenauWcE9jpbLVhkYz1IrVxxVKFApG0dKtj0rSnG0SGrla6XKGufubUSMQ3Q100yErWXPDnPb3rGpHUFocRrl5/ZKeXaWzT3T9Aqkge5pmj2cNxtudVaW4uDzskQhE+grp3ilT7oVvqKgaaVfvQdPSrg1Ev4lY43xX4be7vYNR0RFiuE4dANoPvXJ3Hg7XrqcyzqhZu5fNetmcHrEaVZIj1U1r9YsYvDJu55pofhEWFw82pL5p24REUkZ962bTwtqhlklsp5bVP4FLV3MZjbABb6YzWjGgA4QtWcq1wVFR2Od0bTvE8Kbru7ikA6Bh/WujQTcCeIAj+Ic1dt94BUpgHpz0qwI2ycjHpWT97UpOxWgjORjnFdRpMRONw4rKgiAIOMfhXQWXbHpUKmnNXMq07RZbuUBgYYrKlxHb7uhHetmVN8RA64rn9Sz5G3/AGqeJglK5lhXzOxhTs8s25uTWB4l1i40+2NvaNtduHcdR7CuikBji3gZkbhP8a5zxNZgaM8mMspBJ71zyuo6H0WAjTdaKnsXvhlr8ov3sbiUt5gyNx7165XzZ4YvWtPEVpIpx84Br6RjbdGreozXZls24uL6HNxLhI0MSpR+0h9FFFekfNhRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFACE4BPpXhGu+INW/wCEwuTDOxiEpXyyeMCvdn+430rw+az8zXLqVhz5jdfrXFjJSSXKetlUISlJyRv2l0ZY1MgIZhn2pgQf23C4H8DA1NaQBrRQR2pYYWW/DMMhVOGpwbsrirRWtjQcCoHjDHpU5pAOabWpjEpSQDHArPlthGckk/hW6V4qFolznFJwNYs51oOeInPPrim/ZnI+WED6mt9ox6Uzyx6Vn7I05jA/s+5kPzOqD2FTxaZDEcsC7erGtkQ+opRbg1cYWByZQWI8AD8KsxxeWvuatCIL2pdnNDi2TcSJcDNTL96hRxSZG6tlGyGtSZkylUpYhzxWnGNydarSpyRWNRdTNPUyZLUE5FQm37EZrX8v0pDECelQi7mR9jRjyopP7OTqFH5VqmHFASm4XKuZ8dkq9BVmOHbVgJ7VIqChQRDGIDgDmrcYbGGAI7UxUHpVyFARkflTsZsdFEGII6+latkh2n0qiifOMGtS0ACnjnNZxV6iMqr90sBjyMYrD1sLFbGVziMHDGtmU9B0qjfwx3dlJayYxIpx9RWdeXNPkIw3uyTOVa8hmfKn2FVdXg+16LdIvXyyR+FYjPJbXTRE8q2K6TTWFxbOp53KR+lYqV9GfQul7FxqLpY8q0ZGk1e2A6+Yv86+mrcFbeMHsorxTwJ4ea98Rs5U+TbSEscdweK9vHAxXVl0XaUhcUYmNWtCEei/MWiiivSPlgooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBDyCK8m1OD7Jr11GQeXJH416zXnvjW38nVUnA4kXk1hXjeNz0ctnao490V7dxHapn0pqXkb3SxAHJBOaiJ/0OPHcVBZqBeZPXBArBz1SOqVNOMmbK04Co0OVqQHFaI40Ic00inMfmpO2apGqRGRQEFSAUU7DGBaDx0pTTSaTGLQaYCelTrHjlqIq7E3YbjC80wA59KlkxjimdK1aSHFmlpm3zlVwDn1rSv9KSSEyQrhwOQO9YdtIY5A2eRXUwSo0akP1HQmsnY5a14y5kckV2nBGDUb9a6e70uO4zInyvXM3cbwSsjDBFQ4NGlOop6DKKiEnNPDUJnRYd9KkX3qLPNSKc81RLJ1HNW4RjiqaNV1DlMr1qJszkWUAyOmKvW7YXrkds1nq3PoB6VPHMfyrlc+R3RnKHMrFuU5P9azdQcrJCR7ipxLvfBzms3W5thhjV9rODg+lcnM5yuaUadpKJxupRh9TmZe7VtaOhjt3kbgAZNOXw/M2JAyyL1zmrEjIxj0+35YsBIR/Kujl1uz1p11OKpx+Zt+DNNWx0gy7MSXEjSk/U8V0lR28Qht44wMBVAqWvVpQUIKKPnK9V1ajm+oUUUVoZBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABWB4q0032mF0XMkXIxW/SMoYEEZB60pK6sXTm6c1JHl9svnWvljh07VTcPDKGGcg10WuaadOv/ADoeEc5qrG9vc/LIgDVxyhd26nrqpeN1swhcOoYdCM1Lu4qpHhHZF5UHipt1LmOa2pKME5pfyqMHmn5yK1iygLAEAnrSZpT0pjNgcdapsoCaYeuKaW/GlQZOai92V0JrdQCzHr2zTZ5/TFQSu8IJHINcZrnia8idoNNtjPPnBJ4UfWlKpy6FQpOTudolyOhp/mg1xXh3UPEE8rjV7a3SLGVeNuc/SukE4XAJqHUa3BxNMS+lTJqDQ9D+tZUkzJA7IMsB8ufXtXn9zaeMvPa4OqRDnIiC/KPbpWcm5dQUU9D2yx1ndw3NUddeOS6V0x8y5IriPD+tXrRrFfR7Zx1KdDXShmmbe/pVUZyfuszlQUJ8xCeDTlNSPFkVB91sGrkrGidycdKcGK9Bn2qMHjNK2cfKBmjmIZZVunFXYW+QHrWeoPH1/KrVu5Q7TjB/Wspy0JauWg2BnHNO3nOfwPvTG/UjpQmeM9a4akmy4xLsRBGR1zWfrUTSGFgvCg8+lX4zTbmeJJRHIMgjNTSV2TFuM7oq6fKxt3gJwWGFPoab4f0t49QZplOVOeasLZg/PCcqa3bFMR7iPm6V30YOU0pdBVq/LGXL1LlFFFemeWFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQBQ1ayW9snTGWAytcWIBCjgD95nFeh1yuuWn2e581V+R+/vWc4XdzpoVGvdOfMflbSTn1oOf896fcEeWTn3qMHIBrkqKzOpolByKVSRkZ47VGGA6mnFuKlSGhzN3qJm9qRmOeuaZvGeTT5y0iQLlqnUYFRR881LnFb01pcUmI4DDBrKuNFgmcvgBj3rSZwBxUJkNVJRe4oylHYpf2bsXAbGKpzxtCDgk45rTeVj3qvKpdsAcHrXNUgmtC1J31K8bySBVPC960Et4nTDd6qoMEjtU8ZK8elKEbCk30LUNnBHyqAfhVkEDgVXSQ4pykueK6VZbGbbe5Y+9UMyVKpwKa7Ag0paoE7Mrjg9aeG445qtM5jfOeKkSQEA1zNmu5ZVyQOlWosMQDVEH0q9bkY9KwqS0FYtBNvBOT61ItRg4+XqPX2p+QOh47VyTZSRZj6fjWNqc7nUdiqThRwK2YulbFraQbFkMSlyOSRWmEpupKxlKqqT5mjndM+1sQEjbHuK6qFWWIBvvd6kChegAor2qVFQOGtW9o72sLRRRWxiFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAVDc20d1CYpRkGpqKBp22OQv/C1yAxtZQw9GrDkjeFvLcYZODXpVcZ4jtfIvzIo4kG6uWtCyujqp1pTdmYx2sOaMmm+1ANclzqQueOeKYfvAZpxNVJJCJOvShMov+aqDrTTOGPHPNZUtxjg84qxbyoq7mOOM10xqImxbIJPQ0oiYjOKzpddghBwOe1UJPEkjN8rqoNVzJlxozlsb7Wx6imfZz3HIrBGuzMf+PkfTFSprUox+8DevtTsmbLDTNn7Pk9OtSC347CsB9bl7yr+FVm1SaQ5V5HI7KM0rIPqs3udWITxinKhQZxXMLPqzLmGKTj1pr6rrduuXtGZR70m32M5YeS2Z0kkzR9v1qs98A+DnmuQl8feXIYptPnZgcfIuajj8SX2pXqpBpE8cXVpJRtrOUmZ+za3OrludxwwxjoaktpN1ZkbFwA4wcVo2w2iudyuUtDSiHPatCLB4Bx2rPtydwrSQYHTkVhNjROp7AcDipF6+1RrTx1rmkyi1Dy4HvXRRrtjUe1c/ZKZLlB710denlsfikefi3qkFFFFeocgUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFYviO18+x81Rloz+lbVMmjEsLxsOGGKmceaLRUZcskzzM9elJx1qa9gNtdyRNnKtUAxXmNWZ6cXdC44qCdMjIFT5xSHDUhmLdWzzq0asVLDqOorFk8H6xKhWHXplB7MgrtEhG/OKtKAo4xWtOK3YczWxwWn+Bbq3mL6hqEl0vZRwK6SLR9MhQA2qceorYZwKhdkIO5RXRGcYm0KsupnNpWmEki1jzUEul2WcLFgd8GrM7IjHBb8KpSXqI23EhJ/2ap16Z1wqruC6baI2fKBPbNX4FtocbUVfYCsz7YGbhHI9+KuQTgdEA9zUPEQWwVKsbb3NeItIPlXHual+yROP3vz+3aqMdy/FWEkJ5JrP29zglJt6En2CyTlYEB9hUEtrHztTH0FWh70rdKlyuRqYskADZ29Kkj6c9KszR5NQrHk4rnkrFovWnJyK0lf5T6HvWfbqVAABx7VeQZ57VyzZaJhxTweeajp6HJFYMZsaRHulL+grZqhpabbcn1NX697BQ5aK8zya8r1GFFFFdZiFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQByniqwIZbtBweHwK5bkHOfwr065t0ubd4XGVYYrz3UbKSwuniccdj6iuHEU2nzI7cPO65WU+c0opOKUHPSuU6SVKlL8VCPelzgVqpaBYc386ryIeobmpd3ajYWpO7KWhQlVjxggVWNvnsPatfyfakNsewAo9k2VdGSLfkDFTJCR2rRW1XvTxbgUexYmytHHzVpRinrEB2p2zPBpqDRDYmeKCxp+zAoCUNMVyPYWH1pUtjkEirkEXPOMVPsXt2rKpsCZDHHgcfkamVdowKX+VKf1rimzZCVNCozk9BUQAxljxUkb72HHFQlccnodJp//AB7D61aqtYf8ewq1X0OH/hRPGqfGwooorcgKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigBKoarpkeo2xQgCQfdatCilJJqzGm07o8tuIZLWd4pBtdTyKap44rq/FumrJCLqMASDg+9casnODwR1FebUp8krHoU6nNG5cXBqTYDzVNJOevFW1YD8alGhIsS9afsx0qLdzTw/rW0Wg1JNoFNJxTTJmonetOdJFJE2R1pygZzmqQlCk5qYTAgelT7VMbRa4oBquJhjrijzR2NS6iJsWdwpQBjmqnm8/1qRZaylUQuU0IsbeKk3DPHQ1TVxtJzj8aV5gF6gAeprknUuyoxLDEZ4NRSzpFy557CsubVhu2w/Mf73ao0ZpTuYktURhc02NPzmmbk4XsKv2w5FZUI6Vp2xwRxVNJITeh1Fh/wAe4q1WdZXMUYSJ2CtJ93PetGvYwzTpI8iorTYUUUV0EBRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFAGdrcfmaXL7c153PErnnqOhFemXy77GZfVTXnMq4dh71x4la3OzDapmc26E89PWnx3a4xmrDKDkEVUmsUY5jbY36GuW502LYnB70hue2ax5jd2nLRsy+q81SfWkQ7Xyp9xUttDTOiN2B3pjXYxnNcxLrUbD5WFU5NYc8K+KylVaL0Ohm1RElxuAqwmoqwzuB4rimnEjZZ857Zpftzxqdj9OxNZe0YXO4F7nktxS/bRj7wrhF1a5ZsKCx/OtG3XVLnG2Eqvq3FHO2Fzqvto65qxDdhmwprFtdKuWIa4uD/urWtFapCMIMZ6n1p+8xXL7XccSfMdzf3RVGW4muTtb5Vz90UeUM57mpFj9qcYFDIYRmrqLgcUxQB0qQcVskInj4PNadtjHXPtWZGeea0bU56VE1oBZ1e3luNCkmtyRPbHzVx3x1H5VZ8MeIo9WtVjkYCcD1+9WlpiAwuCMg8HNeaXMUmgeKbm1jYou/zIT7HmvTwqapJnnztKTieuUVkaLrCahAqucTAcj1rXrpTuc7VgooopiCiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAKKKKACiiigAooooAinx9nkz/dNedTj96/1rvtSnENjIc8leK4Fjuyc1z4mPuqR04aXvNEBWk28dKlxSFa4TtISmRVaeygmBEkSNn1FXvrTGXv1oEYc2gWTci3T8BVCXw3aHomPxrpmqE1jOKLicsfDUOeN2PrU0OgW6EFlzj1rowinpS7BXO4FXRRtrCGIfLGB+FX0iHpQMVInWrSExyRiphGMUIKlxxWqRJAU5z6UlSN6UzHpTsMUcCniminrVICRBWnaHpnis1DitfRIDdXO4g+WnJ9zVKm5uyInNRV2dPZR+XbLkYJ5Ned/EpPJ1fTbpOC0bKT9D/8AXr0roK81+KUqibS1z8x3n+VevQglaJ5vNeVx+lXDCGOZDhhgiu40zVEvY9rECUdR6151oUm6xT2FannSW8okjYgjkVjfllY1lHmPQ6KxNJ1xLtRFOQsvr2Nbea1TuYNNBRRRTEFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFFFFABRRRQAUUUUAFRXFxFa27zzuEjQZZieAKjvrk2dnLOF3FFzjOM14R4y8Zapq6TI7+VAuQIkPH4+tdGHw8qz8jmxGIVFeZ6HpHiVfFMmpTxf8esUvlRe4A5NU3QxTPEexyPpWF8JhjwnM/drls/kK6nU4x5YlHDKavF0VKDS6E4Ou41E31KPtRinDkZorwGj307kZGaTHNS4ptIZC0eenWqskbDsavEcVG3pWclcadih5m3tQJcmpZUU9qiWJQa52nc0TRMgz/hVhIz1PFRIfarC81SRLJFAHApTQtBrRCIzSd6caO9UgBadkUzOKks4hd3BRzhVGSB3rajSdSVkZVKihFyY+2t5Lx8J8sYPzP/AIV2OlQJBAEQYArJgVUAVQAo6AVuWf8Aq69d0Y0o2W55SryrSu9i5nivFvinqiyeJorZW/49oQD9WP8AhXsrsQua+YvEuoS3/iy8ml+9JdFTz0AOAP0rbC07tvyHKVmkej+HyRZRgntWxJ92sbRPltU+grXc8VwVF7x2LYgEhRtykgj0rpNI8R42wXbZHQP6Vy0hwTUBcqeKFoKST3PWUdZEDIwZT0Ipa4TQtauYHWL78ZOME13SNvQNjGa0TuYSjyjqKKKZIUUUUAFFFFABRRRQAUUUUAFFFFAH/9kNCmVuZHN0cmVhbQ0KZW5kb2JqDQoxMiAwIG9iag0KPDwvVHlwZS9Gb250L1N1YnR5cGUvVHlwZTAvQmFzZUZvbnQvQkNER0VFK0NhbGlicmktQm9sZC9FbmNvZGluZy9JZGVudGl0eS1IL0Rlc2NlbmRhbnRGb250cyAxMyAwIFIvVG9Vbmljb2RlIDIwNyAwIFI+Pg0KZW5kb2JqDQoxMyAwIG9iag0KWyAxNCAwIFJdIA0KZW5kb2JqDQoxNCAwIG9iag0KPDwvQmFzZUZvbnQvQkNER0VFK0NhbGlicmktQm9sZC9TdWJ0eXBlL0NJREZvbnRUeXBlMi9UeXBlL0ZvbnQvQ0lEVG9HSURNYXAvSWRlbnRpdHkvRFcgMTAwMC9DSURTeXN0ZW1JbmZvIDE1IDAgUi9Gb250RGVzY3JpcHRvciAxNiAwIFIvVyAyMDkgMCBSPj4NCmVuZG9iag0KMTUgMCBvYmoNCjw8L09yZGVyaW5nKElkZW50aXR5KSAvUmVnaXN0cnkoQWRvYmUpIC9TdXBwbGVtZW50IDA+Pg0KZW5kb2JqDQoxNiAwIG9iag0KPDwvVHlwZS9Gb250RGVzY3JpcHRvci9Gb250TmFtZS9CQ0RHRUUrQ2FsaWJyaS1Cb2xkL0ZsYWdzIDMyL0l0YWxpY0FuZ2xlIDAvQXNjZW50IDc1MC9EZXNjZW50IC0yNTAvQ2FwSGVpZ2h0IDc1MC9BdmdXaWR0aCA1MzYvTWF4V2lkdGggMTc4MS9Gb250V2VpZ2h0IDcwMC9YSGVpZ2h0IDI1MC9TdGVtViA1My9Gb250QkJveFsgLTUxOSAtMjUwIDEyNjMgNzUwXSAvRm9udEZpbGUyIDIwOCAwIFI+Pg0KZW5kb2JqDQoxNyAwIG9iag0KPDwvVHlwZS9FeHRHU3RhdGUvQk0vTm9ybWFsL2NhIDA+Pg0KZW5kb2JqDQoxOCAwIG9iag0KPDwvVHlwZS9FeHRHU3RhdGUvQk0vTm9ybWFsL0NBIDA+Pg0KZW5kb2JqDQoxOSAwIG9iag0KPDwvVHlwZS9Gb250L1N1YnR5cGUvVHlwZTAvQmFzZUZvbnQvQkNESEVFK0NhbGlicmkvRW5jb2RpbmcvSWRlbnRpdHktSC9EZXNjZW5kYW50Rm9udHMgMjAgMCBSL1RvVW5pY29kZSAyMDMgMCBSPj4NCmVuZG9iag0KMjAgMCBvYmoNClsgMjEgMCBSXSANCmVuZG9iag0KMjEgMCBvYmoNCjw8L0Jhc2VGb250L0JDREhFRStDYWxpYnJpL1N1YnR5cGUvQ0lERm9udFR5cGUyL1R5cGUvRm9udC9DSURUb0dJRE1hcC9JZGVudGl0eS9EVyAxMDAwL0NJRFN5c3RlbUluZm8gMjIgMCBSL0ZvbnREZXNjcmlwdG9yIDIzIDAgUi9XIDIwNSAwIFI+Pg0KZW5kb2JqDQoyMiAwIG9iag0KPDwvT3JkZXJpbmcoSWRlbnRpdHkpIC9SZWdpc3RyeShBZG9iZSkgL1N1cHBsZW1lbnQgMD4+DQplbmRvYmoNCjIzIDAgb2JqDQo8PC9UeXBlL0ZvbnREZXNjcmlwdG9yL0ZvbnROYW1lL0JDREhFRStDYWxpYnJpL0ZsYWdzIDMyL0l0YWxpY0FuZ2xlIDAvQXNjZW50IDc1MC9EZXNjZW50IC0yNTAvQ2FwSGVpZ2h0IDc1MC9BdmdXaWR0aCA1MjEvTWF4V2lkdGggMTc0My9Gb250V2VpZ2h0IDQwMC9YSGVpZ2h0IDI1MC9TdGVtViA1Mi9Gb250QkJveFsgLTUwMyAtMjUwIDEyNDAgNzUwXSAvRm9udEZpbGUyIDIwNCAwIFI+Pg0KZW5kb2JqDQoyNCAwIG9iag0KPDwvVHlwZS9YT2JqZWN0L1N1YnR5cGUvRm9ybS9SZXNvdXJjZXM8PC9FeHRHU3RhdGU8PC9HUzggOCAwIFI+Pj4+L0JCb3hbIDAgMCAxMS42NTIgMTEuNjQ1XSAvTWF0cml4WyA2LjE3OTQgMCAwIDYuMTgyOCAwIDBdIC9GaWx0ZXIvRmxhdGVEZWNvZGUvTGVuZ3RoIDUxMz4+DQpzdHJlYW0NCnic7VQxctwwDOw1oz/wBQhBggTwAj/AT/BMnCKuUuT72SWlO9dp7Q4rLgHuAoKW9/Mw8cgSUscsH4QRA1BHKyZpjFvYI7YW5Y20DYeTtq94JW1nW6Qu2nvRKmZWfhPX7sTDSpOsg/FE6N53iEtNpul9YPnkW9U716K1tnCbK7fJrFlcwueGT1WAv87j53lUUSt/z+PHy2uU9z/noeXlPL6MA6/n4dKQo0s0KnVo7EAOCS41eOIWjNsdo9CUnDecUJrXFcR2JVtSYw5887iUhjopvZGeHXHCnkc8bd8iZEEe8QrinGVnwwO3VpPWeTTqSq6onCUlsm04kSTF+ywKq3g0cKRig98tl68qTQnbDBzVSXdyx8MRz11Ll3r0H7V0OYS6QVrv66lx0Uaj3kmWO7W2hiZVXBjw5JLHfpt0WAcNTrcrbgxxPAXkXXJI4hZU4QhpOBaYJbpteCUqbbN8PVpXwx0E0ioyh3Q0RUnB3GEq67I3pXNglocpU1lhdzQlOYYS207oQ4NNdNv5aUgev8735HxPzn9MDlYOF9ZqfIUTH6sOzMB22hsRS3PphDXwEQ/DXuWSXWlzP6yrX581xs2tSLqzLH1ZCcfYbcVSxN5sons18g1O3O3Gw+kiIPdsZ8xF/gCuu/E3jrm2MMpjbeciPlW9Pf6SLyMWjf0HMpiEmg0KZW5kc3RyZWFtDQplbmRvYmoNCjI1IDAgb2JqDQo8PC9UeXBlL1hPYmplY3QvU3VidHlwZS9Gb3JtL1Jlc291cmNlczw8L0V4dEdTdGF0ZTw8L0dTOCA4IDAgUj4+Pj4vQkJveFsgMCAwIDExLjY1MiAxMS42NDVdIC9NYXRyaXhbIDYuMTc5NCAwIDAgNi4xODI4IDAgMF0gL0ZpbHRlci9GbGF0ZURlY29kZS9MZW5ndGggNTk2Pj4NCnN0cmVhbQ0KeJztVTGSHDEIzKdq/qAXYAkhIb3gHnBP2Cqfg73Igb/vBqSdPTtx5GiTLVpAqwExW9LHeUya3FKhxiN9nofCaKnSyCPdt7dTHk8wggF/nAdTkYkTFsuWlS1DzC/UZwXsjhpVKUmIG4Ox9m0r5Twj6mYCiupFMakhyfnvX26L6wtpN30lbi/dtbN5wwWtciELjERcIC1NZFjmAONC940akKeq04K8Oi+kD4MKiJLytqP2CLvtCx4kT/eFgEETrINGXQoMToo+K/G4UKOB3FIoZiIk+XIyKf+JwMqr6oxMsMW8AmYIdZTR8r/gI/hZYEj+fh4ZA0i/zuPb2/tIHz+Rld7O4/WIXo/oXx/R+5bSfTqfBjvPBRsJRtqp98sefVgvAmLOHtbFbJt8sIV9s87mvl0dMuZKCfvBtmH3sOwXhYBL280FxwmGxCYWw+cSKGYIc5rd2exWlgj1qKbm0qam2MMUr7SRjiWii8Hh+hqb7VFSqx3rIuNmULWbVM9QtHcLM9v7w3m7sDPDKuLWU+wPCp/OFlB9+5ACmYMywsAGmWH7pYKwgGggW0uxBGE+yDZs8ahwntuCqK2q/brqsFdWQIzIXVVNjpeW7ZYeVcerUFKxoXDTEIBdYJt22dXMKE62y5pn1YjYeFkkyFQtLPu0i6eU4p2OaYesNjzHZxuVlOrl17psr5mdOlxSrLCa5WG31ZlAM6/1N4hqunVGvevibzy6LvHdinIC4rs2d0rYweZhttkox0c9hz/Iyunpqd72F/u1ba9te23bf9k2/LX9Bmj5FvYNCmVuZHN0cmVhbQ0KZW5kb2JqDQoyNiAwIG9iag0KPDwvVHlwZS9YT2JqZWN0L1N1YnR5cGUvRm9ybS9SZXNvdXJjZXM8PC9FeHRHU3RhdGU8PC9HUzggOCAwIFI+Pj4+L0JCb3hbIDAgMCAxMS42NTIgMTEuNjQ1XSAvTWF0cml4WyA2LjE3OTQgMCAwIDYuMTgyOCAwIDBdIC9GaWx0ZXIvRmxhdGVEZWNvZGUvTGVuZ3RoIDIzOT4+DQpzdHJlYW0NCnic7VHLbUQxCLxbcg9UQAzGgCvYAraElbI5JKcc0n7wT/tqiHLyjBjNDJjgmVNDlwaK7PA1GB8maDqg6YaGVeGR02FdYckdRWD5TBgajXczxc5bfuDyWWwGLPmMvfQJzccp2NF3wUK2mCDXAcUYarj0yDOb1hVroaCljxGXEcqkgVsZ5nI20bCu2GP0ObyVOxB6401jTwrn0cpkjCJq9ZnwMURdaDHFwkcfWGlbhcqwXIMcyU+NScVPQ8fqfTePmzG9ljKUVve+imp1neFyn3Ww95wKksBPTm+3u8PzOyeCW07/f/3n/vqe0y//TbLHDQplbmRzdHJlYW0NCmVuZG9iag0KMjcgMCBvYmoNCjw8L1R5cGUvRm9udC9TdWJ0eXBlL1R5cGUwL0Jhc2VGb250L0JDRElFRStDYWxpYnJpLUJvbGRJdGFsaWMvRW5jb2RpbmcvSWRlbnRpdHktSC9EZXNjZW5kYW50Rm9udHMgMjggMCBSL1RvVW5pY29kZSAyMTEgMCBSPj4NCmVuZG9iag0KMjggMCBvYmoNClsgMjkgMCBSXSANCmVuZG9iag0KMjkgMCBvYmoNCjw8L0Jhc2VGb250L0JDRElFRStDYWxpYnJpLUJvbGRJdGFsaWMvU3VidHlwZS9DSURGb250VHlwZTIvVHlwZS9Gb250L0NJRFRvR0lETWFwL0lkZW50aXR5L0RXIDEwMDAvQ0lEU3lzdGVtSW5mbyAzMCAwIFIvRm9udERlc2NyaXB0b3IgMzEgMCBSL1cgMjEzIDAgUj4+DQplbmRvYmoNCjMwIDAgb2JqDQo8PC9PcmRlcmluZyhJZGVudGl0eSkgL1JlZ2lzdHJ5KEFkb2JlKSAvU3VwcGxlbWVudCAwPj4NCmVuZG9iag0KMzEgMCBvYmoNCjw8L1R5cGUvRm9udERlc2NyaXB0b3IvRm9udE5hbWUvQkNESUVFK0NhbGlicmktQm9sZEl0YWxpYy9GbGFncyAzMi9JdGFsaWNBbmdsZSAtMTEvQXNjZW50IDc1MC9EZXNjZW50IC0yNTAvQ2FwSGVpZ2h0IDc1MC9BdmdXaWR0aCA1MzcvTWF4V2lkdGggMjAyMS9Gb250V2VpZ2h0IDcwMC9YSGVpZ2h0IDI1MC9TdGVtViA1My9Gb250QkJveFsgLTY5MSAtMjUwIDEzMzAgNzUwXSAvRm9udEZpbGUyIDIxMiAwIFI+Pg0KZW5kb2JqDQozMiAwIG9iag0KPDwvVHlwZS9Gb250L1N1YnR5cGUvVHlwZTAvQmFzZUZvbnQvQkNESkVFK1N5bWJvbE1UL0VuY29kaW5nL0lkZW50aXR5LUgvRGVzY2VuZGFudEZvbnRzIDMzIDAgUi9Ub1VuaWNvZGUgMjE1IDAgUj4+DQplbmRvYmoNCjMzIDAgb2JqDQpbIDM0IDAgUl0gDQplbmRvYmoNCjM0IDAgb2JqDQo8PC9CYXNlRm9udC9CQ0RKRUUrU3ltYm9sTVQvU3VidHlwZS9DSURGb250VHlwZTIvVHlwZS9Gb250L0NJRFRvR0lETWFwL0lkZW50aXR5L0RXIDEwMDAvQ0lEU3lzdGVtSW5mbyAzNSAwIFIvRm9udERlc2NyaXB0b3IgMzYgMCBSL1cgMjE3IDAgUj4+DQplbmRvYmoNCjM1IDAgb2JqDQo8PC9PcmRlcmluZyhJZGVudGl0eSkgL1JlZ2lzdHJ5KEFkb2JlKSAvU3VwcGxlbWVudCAwPj4NCmVuZG9iag0KMzYgMCBvYmoNCjw8L1R5cGUvRm9udERlc2NyaXB0b3IvRm9udE5hbWUvQkNESkVFK1N5bWJvbE1UL0ZsYWdzIDMyL0l0YWxpY0FuZ2xlIDAvQXNjZW50IDEwMDUvRGVzY2VudCAtMjE2L0NhcEhlaWdodCA2OTMvQXZnV2lkdGggNjAwL01heFdpZHRoIDExMTMvRm9udFdlaWdodCA0MDAvWEhlaWdodCAyNTAvU3RlbVYgNjAvRm9udEJCb3hbIDAgLTIxNiAxMTEzIDY5M10gL0ZvbnRGaWxlMiAyMTYgMCBSPj4NCmVuZG9iag0KMzcgMCBvYmoNCjw8L1R5cGUvRm9udC9TdWJ0eXBlL1RydWVUeXBlL05hbWUvRjcvQmFzZUZvbnQvQkNES0VFK0FyaWFsTVQvRW5jb2RpbmcvV2luQW5zaUVuY29kaW5nL0ZvbnREZXNjcmlwdG9yIDM4IDAgUi9GaXJzdENoYXIgMzIvTGFzdENoYXIgMzIvV2lkdGhzIDIyMSAwIFI+Pg0KZW5kb2JqDQozOCAwIG9iag0KPDwvVHlwZS9Gb250RGVzY3JpcHRvci9Gb250TmFtZS9CQ0RLRUUrQXJpYWxNVC9GbGFncyAzMi9JdGFsaWNBbmdsZSAwL0FzY2VudCA5MDUvRGVzY2VudCAtMjEwL0NhcEhlaWdodCA3MjgvQXZnV2lkdGggNDQxL01heFdpZHRoIDI2NjUvRm9udFdlaWdodCA0MDAvWEhlaWdodCAyNTAvTGVhZGluZyAzMy9TdGVtViA0NC9Gb250QkJveFsgLTY2NSAtMjEwIDIwMDAgNzI4XSAvRm9udEZpbGUyIDIxOSAwIFI+Pg0KZW5kb2JqDQozOSAwIG9iag0KPDwvVHlwZS9YT2JqZWN0L1N1YnR5cGUvSW1hZ2UvV2lkdGggMi9IZWlnaHQgMi9Db2xvclNwYWNlWy9JbmRleGVkL0RldmljZVJHQiAxIDwwMDAwMDBGRkZGRkY+XSAvQml0c1BlckNvbXBvbmVudCAxL0ludGVycG9sYXRlIGZhbHNlL1NNYXNrIDQwIDAgUi9MZW5ndGggMj4+DQpzdHJlYW0NCgAADQplbmRzdHJlYW0NCmVuZG9iag0KNDAgMCBvYmoNCjw8L1R5cGUvWE9iamVjdC9TdWJ0eXBlL0ltYWdlL1dpZHRoIDEwMi9IZWlnaHQgMTIyL0NvbG9yU3BhY2UvRGV2aWNlR3JheS9CaXRzUGVyQ29tcG9uZW50IDEvRmlsdGVyL0ZsYXRlRGVjb2RlL0xlbmd0aCAxMjM+Pg0Kc3RyZWFtDQp4nO3SMQ6AIAwF0BqGjhyBm8jR5GgcpUdgdDCiLPYzMIiYOPgHkrfQpi2RxtCPr8HnknuYy+sewSbAsiums8oFk3NsQhTikyLYBEW5wgowQ8FNVO04AOcKgoiIgIC58YZIr4E6FszS2nYPqt962mmh5/wJ8mM4DhLncksNCmVuZHN0cmVhbQ0KZW5kb2JqDQo0MSAwIG9iag0KPDwvVHlwZS9Gb250L1N1YnR5cGUvVHlwZTAvQmFzZUZvbnQvQkNETEVFK0FyaWFsTVQvRW5jb2RpbmcvSWRlbnRpdHktSC9EZXNjZW5kYW50Rm9udHMgNDIgMCBSL1RvVW5pY29kZSAyMTggMCBSPj4NCmVuZG9iag0KNDIgMCBvYmoNClsgNDMgMCBSXSANCmVuZG9iag0KNDMgMCBvYmoNCjw8L0Jhc2VGb250L0JDRExFRStBcmlhbE1UL1N1YnR5cGUvQ0lERm9udFR5cGUyL1R5cGUvRm9udC9DSURUb0dJRE1hcC9JZGVudGl0eS9EVyAxMDAwL0NJRFN5c3RlbUluZm8gNDQgMCBSL0ZvbnREZXNjcmlwdG9yIDQ1IDAgUi9XIDIyMCAwIFI+Pg0KZW5kb2JqDQo0NCAwIG9iag0KPDwvT3JkZXJpbmcoSWRlbnRpdHkpIC9SZWdpc3RyeShBZG9iZSkgL1N1cHBsZW1lbnQgMD4+DQplbmRvYmoNCjQ1IDAgb2JqDQo8PC9UeXBlL0ZvbnREZXNjcmlwdG9yL0ZvbnROYW1lL0JDRExFRStBcmlhbE1UL0ZsYWdzIDMyL0l0YWxpY0FuZ2xlIDAvQXNjZW50IDkwNS9EZXNjZW50IC0yMTAvQ2FwSGVpZ2h0IDcyOC9BdmdXaWR0aCA0NDEvTWF4V2lkdGggMjY2NS9Gb250V2VpZ2h0IDQwMC9YSGVpZ2h0IDI1MC9MZWFkaW5nIDMzL1N0ZW1WIDQ0L0ZvbnRCQm94WyAtNjY1IC0yMTAgMjAwMCA3MjhdIC9Gb250RmlsZTIgMjE5IDAgUj4+DQplbmRvYmoNCjQ2IDAgb2JqDQo8PC9UeXBlL0ZvbnQvU3VidHlwZS9UcnVlVHlwZS9OYW1lL0Y5L0Jhc2VGb250L0JDRE1FRStDYWxpYnJpLUJvbGRJdGFsaWMvRW5jb2RpbmcvV2luQW5zaUVuY29kaW5nL0ZvbnREZXNjcmlwdG9yIDQ3IDAgUi9GaXJzdENoYXIgMzIvTGFzdENoYXIgMzIvV2lkdGhzIDIxNCAwIFI+Pg0KZW5kb2JqDQo0NyAwIG9iag0KPDwvVHlwZS9Gb250RGVzY3JpcHRvci9Gb250TmFtZS9CQ0RNRUUrQ2FsaWJyaS1Cb2xkSXRhbGljL0ZsYWdzIDMyL0l0YWxpY0FuZ2xlIC0xMS9Bc2NlbnQgNzUwL0Rlc2NlbnQgLTI1MC9DYXBIZWlnaHQgNzUwL0F2Z1dpZHRoIDUzNy9NYXhXaWR0aCAyMDIxL0ZvbnRXZWlnaHQgNzAwL1hIZWlnaHQgMjUwL1N0ZW1WIDUzL0ZvbnRCQm94WyAtNjkxIC0yNTAgMTMzMCA3NTBdIC9Gb250RmlsZTIgMjEyIDAgUj4+DQplbmRvYmoNCjQ4IDAgb2JqDQo8PC9UeXBlL0ZvbnQvU3VidHlwZS9UcnVlVHlwZS9OYW1lL0YxMC9CYXNlRm9udC9CQ0RORUUrQ2FsaWJyaS1Cb2xkL0VuY29kaW5nL1dpbkFuc2lFbmNvZGluZy9Gb250RGVzY3JpcHRvciA0OSAwIFIvRmlyc3RDaGFyIDMyL0xhc3RDaGFyIDMyL1dpZHRocyAyMTAgMCBSPj4NCmVuZG9iag0KNDkgMCBvYmoNCjw8L1R5cGUvRm9udERlc2NyaXB0b3IvRm9udE5hbWUvQkNETkVFK0NhbGlicmktQm9sZC9GbGFncyAzMi9JdGFsaWNBbmdsZSAwL0FzY2VudCA3NTAvRGVzY2VudCAtMjUwL0NhcEhlaWdodCA3NTAvQXZnV2lkdGggNTM2L01heFdpZHRoIDE3ODEvRm9udFdlaWdodCA3MDAvWEhlaWdodCAyNTAvU3RlbVYgNTMvRm9udEJCb3hbIC01MTkgLTI1MCAxMjYzIDc1MF0gL0ZvbnRGaWxlMiAyMDggMCBSPj4NCmVuZG9iag0KNTAgMCBvYmoNCjw8L0F1dGhvcihSZWhhbiBBcmFpbikgL0NyZWF0b3Io/v8ATQBpAGMAcgBvAHMAbwBmAHQArgAgAFcAbwByAGQAIAAyADAAMgAxKSAvQ3JlYXRpb25EYXRlKEQ6MjAyNjA4MjYxOTM0MjUrMDUnMDAnKSAvTW9kRGF0ZShEOjIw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b2JqDQo5OCAwIG9iag0KWyAyLjgwMDEgNjkuMDM1IDIzMS4zIDcyLjg4NV0gDQplbmRvYmoNCjEwNCAwIG9iag0KPDwvTy9MaXN0L0xpc3ROdW1iZXJpbmcvRGlzYz4+DQplbmRvYmoNCjExMCAwIG9iag0KPDwvTy9MaXN0L0xpc3ROdW1iZXJpbmcvRGlzYz4+DQplbmRvYmoNCjExOCAwIG9iag0KPDwvTy9MYXlvdXQvUGxhY2VtZW50L0Jsb2NrL0JCb3ggMTE5IDAgUj4+DQplbmRvYmoNCjExOSAwIG9iag0KWyAwIDE5NC4wMyAyMjguMyAxOTcuMjNdIA0KZW5kb2JqDQoxMjQgMCBvYmoNCjw8L08vTGlzdC9MaXN0TnVtYmVyaW5nL0Rpc2M+Pg0KZW5kb2JqDQoxNDYgMCBvYmoNCjw8L08vTGF5b3V0L1BsYWNlbWVudC9CbG9jay9CQm94IDE0NyAwIFI+Pg0KZW5kb2JqDQoxNDcgMCBvYmoNClsgMC45NDk5MiAzNzcuNDggMjI2LjY1IDM3OC42OF0gDQplbmRvYmoNCjE1MiAwIG9iag0KPDwvTy9MYXlvdXQvUGxhY2VtZW50L0Jsb2NrL0JCb3ggMTUzIDAgUj4+DQplbmRvYmoNCjE1MyAwIG9iag0KWyAzMyA0NDYuNDkgNjIuMTUgNDc1LjY0XSANCmVuZG9iag0KMTU1IDAgb2JqDQo8PC9PL0xheW91dC9QbGFjZW1lbnQvQmxvY2svQkJveCAxNTYgMCBSPj4NCmVuZG9iag0KMTU2IDAgb2JqDQpbIDM2LjQgNDgyLjQzIDU3LjE0MiA1MDEuMThdIA0KZW5kb2JqDQoxNTggMCBvYmoNCjw8L08vTGF5b3V0L1BsYWNlbWVudC9CbG9jay9CQm94IDE1OSAwIFI+Pg0KZW5kb2JqDQoxNTkgMCBvYmoNClsgMzcuNSA1MDguMTMgNTYuOTUgNTI3LjU4XSANCmVuZG9iag0KMTcxIDAgb2JqDQo8PC9PL0xheW91dC9QbGFjZW1lbnQvQmxvY2svQkJveCAxNzIgMCBSPj4NCmVuZG9iag0KMTcyIDAgb2JqDQpbIDIzNS41IDIwOS42NCA2MDkuMDUgMjEwLjg5XSANCmVuZG9iag0KMTc2IDAgb2JqDQo8PC9PL0xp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ZG9iag0KMjIwIDAgb2JqDQpbIDBbIDc1MF0gIDNbIDI3OF0gIDQyWyA3NzhdICA1NFsgNjY3XSAgNjhbIDU1Nl0gIDcyWyA1NTZdICA3NVsgNTU2IDIyMl0gIDgwWyA4MzMgNTU2XSAgODNbIDU1Nl0gIDg1WyAzMzMgNTAwXSBdIA0KZW5kb2JqDQoyMjEgMCBvYmoNClsgMjc4XSANCmVuZG9iag0KMjIyIDAgb2JqDQo8PC9UeXBlL01ldGFkYXRhL1N1YnR5cGUvWE1ML0xlbmd0aCAzMDYxPj4NCnN0cmVhbQ0KPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz48eDp4bXBtZXRhIHhtbG5zOng9ImFkb2JlOm5zOm1ldGEvIiB4OnhtcHRrPSIzLjEtNzAxIj4KPHJkZjpSREYgeG1sbnM6cmRmPSJodHRwOi8vd3d3LnczLm9yZy8xOTk5LzAyLzIyLXJkZi1zeW50YXgtbnMjIj4KPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgIHhtbG5zOnBkZj0iaHR0cDovL25zLmFkb2JlLmNvbS9wZGYvMS4zLyI+CjxwZGY6UHJvZHVjZXI+TWljcm9zb2Z0wq4gV29yZCAyMDIxPC9wZGY6UHJvZHVjZXI+PC9yZGY6RGVzY3JpcHRpb24+CjxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiICB4bWxuczpkYz0iaHR0cDovL3B1cmwub3JnL2RjL2VsZW1lbnRzLzEuMS8iPgo8ZGM6Y3JlYXRvcj48cmRmOlNlcT48cmRmOmxpPlJlaGFuIEFyYWluPC9yZGY6bGk+PC9yZGY6U2VxPjwvZGM6Y3JlYXRvcj48L3JkZjpEZXNjcmlwdGlvbj4KPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgIHhtbG5zOnhtcD0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wLyI+Cjx4bXA6Q3JlYXRvclRvb2w+TWljcm9zb2Z0wq4gV29yZCAyMDIxPC94bXA6Q3JlYXRvclRvb2w+PHhtcDpDcmVhdGVEYXRlPjIwMjYtMDgtMjZUMTk6MzQ6MjUrMDU6MDA8L3htcDpDcmVhdGVEYXRlPjx4bXA6TW9kaWZ5RGF0ZT4yMDI2LTA4LTI2VDE5OjM0OjI1KzA1OjAwPC94bXA6TW9kaWZ5RGF0ZT48L3JkZjpEZXNjcmlwdGlvbj4KPHJkZjpEZXNjcmlwdGlvbiByZGY6YWJvdXQ9IiIgIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIj4KPHhtcE1NOkRvY3VtZW50SUQ+dXVpZDowMDlBRTYzQy1GMUYwLTQ0OTctODAzOC1CNTMzQzI4NDAzN0E8L3htcE1NOkRvY3VtZW50SUQ+PHhtcE1NOkluc3RhbmNlSUQ+dXVpZDowMDlBRTYzQy1GMUYwLTQ0OTctODAzOC1CNTMzQzI4NDAzN0E8L3htcE1NOkluc3RhbmNlSUQ+PC9yZGY6RGVzY3JpcHRpb24+CiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAo8L3JkZjpSREY+PC94OnhtcG1ldGE+PD94cGFja2V0IGVuZD0idyI/Pg0KZW5kc3RyZWFtDQplbmRvYmoNCjIyMyAwIG9iag0KPDwvRGlzcGxheURvY1RpdGxlIHRydWU+Pg0KZW5kb2JqDQoyMjQgMCBvYmoNCjw8L1R5cGUvWFJlZi9TaXplIDIyNC9XWyAxIDQgMl0gL1Jvb3QgMSAwIFIvSW5mbyA1MCAwIFIvSURbPDNDRTY5QTAwRjBGMTk3NDQ4MDM4QjUzM0MyODQwMzdBPjwzQ0U2OUEwMEYwRjE5NzQ0ODAzOEI1MzNDMjg0MDM3QT5dIC9GaWx0ZXIvRmxhdGVEZWNvZGUvTGVuZ3RoIDU3Nz4+DQpzdHJlYW0NCnicNdRJTFNRFMbx1wdFxREBFRVEqVqGVhERRVHEERFnEVFLodUi0BZoS8UhUSilJBhNDIkbNTEx0bhxZ1xo0rg1ISExxsRhYVy5cuPKgO+ev7eL/nJOv3PefV1cw7A+s7M26zvHMBTP4KtgvhTKWoRyO8wIFVXQJbgYd5uC56fQHoa7gpcB7y2hIwIv4LvQ6YdhwVcCQcHvEQIOobtO6Pkt9N6BJ0KwCSaF0AMhXAA18Fno4wn9ufBWGHgjRG4LUXbGeGysAX4Igy4hXgrfhGtfhKEJ4br1KtZ/YtQaEYhCDAZhAP4n49bcDZ+ubFY1kpBlI2ndNFX1S5oJp25mqKqV5qRuzoFMsEMWzIUFMA/mQzYsVMvS7JzROxfBYsiFJZADS2E1rLTGR916fBnkQT4UwHJYAaugUI175RCjj/SWYiiCNeACh0pO6WQJrIV1sB5KrWTS1EknbICNUAblUAFuNVctR0pG9fhm2AQHYZ+KPNWRKqiELbANtkI17IAa2A67oBZ2wh6og93QAPWwFw7AfjikTvZR3mEsTx/wCByGRmhSkUaSKZ08qqrXNP/oZrNVpZzSTAV08zgcg7NwAk7CKTgNZ+ActECr2vmQ1Z/06hCch17rt/Fs/dtFaIML0A6XwAOd4IUOuAw+8EMXXIEA9MBV6IYg9EEY+tUBubrGb8Ir+CBMce9ONyts7+4J6XyoFN4/VpgxiZjxYaA5JHdrhjktZDqgXrCHhMI2SApFf4VEFkzAc+G+dbf+A8efl2ENCmVuZHN0cmVhbQ0KZW5kb2JqDQp4cmVmDQowIDIyNQ0KMDAwMDAwMDA1MSA2NTUzNSBmDQowMDAwMDAwMDE3IDAwMDAwIG4NCjAwMDAwMDAxNjUgMDAwMDAgbg0KMDAwMDAwMDIyMSAwMDAwMCBuDQowMDAwMDAwNjgzIDAwMDAwIG4NCjAwMDAwMTA4MzggMDAwMDAgbg0KMDAwMDAxMTAxMyAwMDAwMCBuDQowMDAwMDExMjYyIDAwMDAwIG4NCjAwMDAwMTEzMTUgMDAwMDAgbg0KMDAwMDAxMTM2OCAwMDAwMCBuDQowMDAwMDExNTM3IDAwMDAwIG4NCjAwMDAwMTE3NzggMDAwMDAgbg0KMDAwMDAyNDI5MyAwMDAwMCBuDQowMDAwMDI0NDMxIDAwMDAwIG4NCjAwMDAwMjQ0NjEgMDAwMDAgbg0KMDAwMDAyNDYyNyAwMDAwMCBuDQowMDAwMDI0NzAxIDAwMDAwIG4NCjAwMDAwMjQ5NDcgMDAwMDAgbg0KMDAwMDAyNTAwMSAwMDAwMCBuDQowMDAwMDI1MDU1IDAwMDAwIG4NCjAwMDAwMjUxODggMDAwMDAgbg0KMDAwMDAyNTIxOCAwMDAwMCBuDQowMDAwMDI1Mzc5IDAwMDAwIG4NCjAwMDAwMjU0NTMgMDAwMDAgbg0KMDAwMDAyNTY5NCAwMDAwMCBuDQowMDAwMDI2NDA0IDAwMDAwIG4NCjAwMDAwMjcxOTcgMDAwMDAgbg0KMDAwMDAyNzYzMyAwMDAwMCBuDQowMDAwMDI3Nzc3IDAwMDAwIG4NCjAwMDAwMjc4MDcgMDAwMDAgbg0KMDAwMDAyNzk3OSAwMDAwMCBuDQowMDAwMDI4MDUzIDAwMDAwIG4NCjAwMDAwMjgzMDcgMDAwMDAgbg0KMDAwMDAyODQ0MSAwMDAwMCBuDQowMDAwMDI4NDcxIDAwMDAwIG4NCjAwMDAwMjg2MzMgMDAwMDAgbg0KMDAwMDAyODcwNyAwMDAwMCBuDQowMDAwMDI4OTQ3IDAwMDAwIG4NCjAwMDAwMjkxMTcgMDAwMDAgbg0KMDAwMDAyOTM2OSAwMDAwMCBuDQowMDAwMDI5NTY4IDAwMDAwIG4NCjAwMDAwMjk4NTUgMDAwMDAgbg0KMDAwMDAyOTk4OCAwMDAwMCBuDQowMDAwMDMwMDE4IDAwMDAwIG4NCjAwMDAwMzAxNzkgMDAwMDAgbg0KMDAwMDAzMDI1MyAwMDAwMCBuDQowMDAwMDMwNTA1IDAwMDAwIG4NCjAwMDAwMzA2ODYgMDAwMDAgbg0KMDAwMDAzMDk0MCAwMDAwMCBuDQowMDAwMDMxMTE2IDAwMDAwIG4NCjAwMDAwMzEzNjIgMDAwMDAgbg0KMDAwMDAwMDA1MiA2NTUzNSBmDQowMDAwMDAwMDUzIDY1NTM1IGYNCjAwMDAwMDAwNTQgNjU1MzUgZg0KMDAwMDAwMDA1NSA2NTUzNSBmDQowMDAwMDAwMDU2IDY1NTM1IGYNCjAwMDAwMDAwNTcgNjU1MzUgZg0KMDAwMDAwMDA1OCA2NTUzNSBmDQowMDAwMDAwMDU5IDY1NTM1IGYNCjAwMDAwMDAwNjIgNjU1MzUgZg0KMDAwMDAzMzY2OCAwMDAwMCBuDQowMDAwMDMzNzI5IDAwMDAwIG4NCjAwMDAwMDAwNjUgNjU1MzUgZg0KMDAwMDAzMzc3MSAwMDAwMCBuDQowMDAwMDMzODMyIDAwMDAwIG4NCjAwMDAwMDAwNjggNjU1MzUgZg0KMDAwMDAzMzg4MCAwMDAwMCBuDQowMDAwMDMzOTQxIDAwMDAwIG4NCjAwMDAwMDAwNjkgNjU1MzUgZg0KMDAwMDAwMDA3MCA2NTUzNSBmDQowMDAwMDAwMDcxIDY1NTM1IGYNCjAwMDAwMDAwNzIgNjU1MzUgZg0KMDAwMDAwMDA3MyA2NTUzNSBmDQowMDAwMDAwMDc0IDY1NTM1IGYNCjAwMDAwMDAwNzUgNjU1MzUgZg0KMDAwMDAwMDA3NiA2NTUzNSBmDQowMDAwMDAwMDc3IDY1NTM1IGYNCjAwMDAwMDAwODAgNjU1MzUgZg0KMDAwMDAzMzk4NSAwMDAwMCBuDQowMDAwMDM0MDQ2IDAwMDAwIG4NCjAwMDAwMDAwODEgNjU1MzUgZg0KMDAwMDAwMDA4MiA2NTUzNSBmDQowMDAwMDAwMDgzIDY1NTM1IGYNCjAwMDAwMDAwODQgNjU1MzUgZg0KMDAwMDAwMDA4NSA2NTUzNSBmDQowMDAwMDAwMDg2IDY1NTM1IGYNCjAwMDAwMDAwODcgNjU1MzUgZg0KMDAwMDAwMDA4OSA2NTUzNSBmDQowMDAwMDM0MDk0IDAwMDAwIG4NCjAwMDAwMDAwOTAgNjU1MzUgZg0KMDAwMDAwMDA5MSA2NTUzNSBmDQowMDAwMDAwMDkyIDY1NTM1IGYNCjAwMDAwMDAwOTMgNjU1MzUgZg0KMDAwMDAwMDA5NCA2NTUzNSBmDQowMDAwMDAwMDk1IDY1NTM1IGYNCjAwMDAwMDAwOTYgNjU1MzUgZg0KMDAwMDAwMDA5OSA2NTUzNSBmDQowMDAwMDM0MTQ0IDAwMDAwIG4NCjAwMDAwMzQyMDUgMDAwMDAgbg0KMDAwMDAwMDEwMCA2NTUzNSBmDQowMDAwMDAwMTAxIDY1NTM1IGYNCjAwMDAwMDAxMDIgNjU1MzUgZg0KMDAwMDAwMDEwMyA2NTUzNSBmDQowMDAwMDAwMTA1IDY1NTM1IGYNCjAwMDAwMzQyNTUgMDAwMDAgbg0KMDAwMDAwMDEwNiA2NTUzNSBmDQowMDAwMDAwMTA3IDY1NTM1IGYNCjAwMDAwMDAxMDggNjU1MzUgZg0KMDAwMDAwMDEwOSA2NTUzNSBmDQowMDAwMDAwMTExIDY1NTM1IGYNCjAwMDAwMzQzMDYgMDAwMDAgbg0KMDAwMDAwMDExMiA2NTUzNSBmDQowMDAwMDAwMTEzIDY1NTM1IGYNCjAwMDAwMDAxMTQgNjU1MzUgZg0KMDAwMDAwMDExNSA2NTUzNSBmDQowMDAwMDAwMTE2IDY1NTM1IGYNCjAwMDAwMDAxMTcgNjU1MzUgZg0KMDAwMDAwMDEyMCA2NTUzNSBmDQowMDAwMDM0MzU3IDAwMDAwIG4NCjAwMDAwMzQ0MjAgMDAwMDAgbg0KMDAwMDAwMDEyMSA2NTUzNSBmDQowMDAwMDAwMTIyIDY1NTM1IGYNCjAwMDAwMDAxMjMgNjU1MzUgZg0KMDAwMDAwMDEyNSA2NTUzNSBmDQowMDAwMDM0NDY2IDAwMDAwIG4NCjAwMDAwMDAxMjYgNjU1MzUgZg0KMDAwMDAwMDEyNyA2NTUzNSBmDQowMDAwMDAwMTI4IDY1NTM1IGYNCjAwMDAwMDAxMjkgNjU1MzUgZg0KMDAwMDAwMDEzMCA2NTUzNSBmDQowMDAwMDAwMTMxIDY1NTM1IGYNCjAwMDAwMDAxMzIgNjU1MzUgZg0KMDAwMDAwMDEzMyA2NTUzNSBmDQowMDAwMDAwMTM0IDY1NTM1IGYNCjAwMDAwMDAxMzUgNjU1MzUgZg0KMDAwMDAwMDEzNiA2NTUzNSBmDQowMDAwMDAwMTM3IDY1NTM1IGYNCjAwMDAwMDAxMzggNjU1MzUgZg0KMDAwMDAwMDEzOSA2NTUzNSBmDQowMDAwMDAwMTQwIDY1NTM1IGYNCjAwMDAwMDAxNDEgNjU1MzUgZg0KMDAwMDAwMDE0MiA2NTUzNSBmDQowMDAwMDAwMTQzIDY1NTM1IGYNCjAwMDAwMDAxNDQgNjU1MzUgZg0KMDAwMDAwMDE0NSA2NTUzNSBmDQowMDAwMDAwMTQ4IDY1NTM1IGYNCjAwMDAwMzQ1MTcgMDAwMDAgbg0KMDAwMDAzNDU4MCAwMDAwMCBuDQowMDAwMDAwMTQ5IDY1NTM1IGYNCjAwMDAwMDAxNTAgNjU1MzUgZg0KMDAwMDAwMDE1MSA2NTUzNSBmDQowMDAwMDAwMTU0IDY1NTM1IGYNCjAwMDAwMzQ2MzMgMDAwMDAgbg0KMDAwMDAzNDY5NiAwMDAwMCBuDQowMDAwMDAwMTU3IDY1NTM1IGYNCjAwMDAwMzQ3NDMgMDAwMDAgbg0KMDAwMDAzNDgwNiAwMDAwMCBuDQowMDAwMDAwMTYwIDY1NTM1IGYNCjAwMDAwMzQ4NTYgMDAwMDAgbg0KMDAwMDAzNDkxOSAwMDAwMCBuDQowMDAwMDAwMTYxIDY1NTM1IGYNCjAwMDAwMDAxNjIgNjU1MzUgZg0KMDAwMDAwMDE2MyA2NTUzNSBmDQowMDAwMDAwMTY0IDY1NTM1IGYNCjAwMDAwMDAxNjUgNjU1MzUgZg0KMDAwMDAwMDE2NiA2NTUzNSBmDQowMDAwMDAwMTY3IDY1NTM1IGYNCjAwMDAwMDAxNjggNjU1MzUgZg0KMDAwMDAwMDE2OSA2NTUzNSBmDQowMDAwMDAwMTcwIDY1NTM1IGYNCjAwMDAwMDAxNzMgNjU1MzUgZg0KMDAwMDAzNDk2OCAwMDAwMCBuDQowMDAwMDM1MDMxIDAwMDAwIG4NCjAwMDAwMDAxNzQgNjU1MzUgZg0KMDAwMDAwMDE3NSA2NTUzNSBmDQowMDAwMDAwMTc3IDY1NTM1IGYNCjAwMDAwMzUwODIgMDAwMDAgbg0KMDAwMDAwMDE3OCA2NTUzNSBmDQowMDAwMDAwMTc5IDY1NTM1IGYNCjAwMDAwMDAxODAgNjU1MzUgZg0KMDAwMDAwMDE4MSA2NTUzNSBmDQowMDAwMDAwMTgyIDY1NTM1IGYNCjAwMDAwMDAxODMgNjU1MzUgZg0KMDAwMDAwMDE4NCA2NTUzNSBmDQowMDAwMDAwMTg1IDY1NTM1IGYNCjAwMDAwMDAxODYgNjU1MzUgZg0KMDAwMDAwMDE4NyA2NTUzNSBmDQowMDAwMDAwMTg4IDY1NTM1IGYNCjAwMDAwMDAxODkgNjU1MzUgZg0KMDAwMDAwMDE5MCA2NTUzNSBmDQowMDAwMDAwMTkxIDY1NTM1IGYNCjAwMDAwMDAxOTIgNjU1MzUgZg0KMDAwMDAwMDE5MyA2NTUzNSBmDQowMDAwMDAwMTk0IDY1NTM1IGYNCjAwMDAwMDAxOTUgNjU1MzUgZg0KMDAwMDAwMDE5NiA2NTUzNSBmDQowMDAwMDAwMTk3IDY1NTM1IGYNCjAwMDAwMDAxOTggNjU1MzUgZg0KMDAwMDAwMDAwMCA2NTUzNSBmDQowMDAwMDM1MTMzIDAwMDAwIG4NCjAwMDAwMzUxOTYgMDAwMDAgbg0KMDAwMDAzNTI0OCAwMDAwMCBuDQowMDAwMDM1Mjc2IDAwMDAwIG4NCjAwMDAwNTMyMTMgMDAwMDAgbg0KMDAwMDA1MzgzNyAwMDAwMCBuDQowMDAwMTE0MzE5IDAwMDAwIG4NCjAwMDAxMTQ5NjUgMDAwMDAgbg0KMDAwMDExNDk5MyAwMDAwMCBuDQowMDAwMTE1NjE0IDAwMDAwIG4NCjAwMDAxNjExMDEgMDAwMDAgbg0KMDAwMDE2MTY2NiAwMDAwMCBuDQowMDAwMTYxNjk0IDAwMDAwIG4NCjAwMDAxNjIxNzMgMDAwMDAgbg0KMDAwMDE5NzMzMCAwMDAwMCBuDQowMDAwMTk3NjY4IDAwMDAwIG4NCjAwMDAxOTc2OTYgMDAwMDAgbg0KMDAwMDE5Nzk5OCAwMDAwMCBuDQowMDAwMjA0MTIyIDAwMDAwIG4NCjAwMDAyMDQxNjYgMDAwMDAgbg0KMDAwMDIwNDU0MCAwMDAwMCBuDQowMDAwMjMwNDA2IDAwMDAwIG4NCjAwMDAyMzA1NDAgMDAwMDAgbg0KMDAwMDIzMDU2OCAwMDAwMCBuDQowMDAwMjMzNzEzIDAwMDAwIG4NCjAwMDAyMzM3NTkgMDAwMDAgbg0KdHJhaWxlcg0KPDwvU2l6ZSAyMjUvUm9vdCAxIDAgUi9JbmZvIDUwIDAgUi9JRFs8M0NFNjlBMDBGMEYxOTc0NDgwMzhCNTMzQzI4NDAzN0E+PDNDRTY5QTAwRjBGMTk3NDQ4MDM4QjUzM0MyODQwMzdBPl0gPj4NCnN0YXJ0eHJlZg0KMjM0NTM5DQolJUVPRg0KeHJlZg0KMCAwDQp0cmFpbGVyDQo8PC9TaXplIDIyNS9Sb290IDEgMCBSL0luZm8gNTAgMCBSL0lEWzwzQ0U2OUEwMEYwRjE5NzQ0ODAzOEI1MzNDMjg0MDM3QT48M0NFNjlBMDBGMEYxOTc0NDgwMzhCNTMzQzI4NDAzN0E+XSAvUHJldiAyMzQ1MzkvWFJlZlN0bSAyMzM3NTk+Pg0Kc3RhcnR4cmVmDQoyMzkxOTkNCiUlRU9G";
