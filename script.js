/* ==========================================================================
   Rehan Irfan — Portfolio Controller & Local CV Assistant
   Pure Vanilla JavaScript (ES Module) — Zero frameworks, zero external APIs
   ========================================================================== */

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

// ---------- 3. Brief Loading Screen ----------
function initLoader() {
  const loader = document.getElementById("page-loader");
  if (!loader) return;
  const delay = prefersReducedMotion ? 0 : 420;
  window.setTimeout(() => {
    loader.classList.add("is-hidden");
  }, delay);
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

// ---------- 14. Boot Portfolio ----------
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initLoader();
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
});
