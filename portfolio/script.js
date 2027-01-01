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
  cvPath: "assets/aistudio/Cv_e4cd584e.pdf",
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

  // Mini Games
  initSoundToggle();
  initTicTacToe();
  const racingController = initCarRacing();
  initMemoryGame();
  initGameTabs(racingController);
});
