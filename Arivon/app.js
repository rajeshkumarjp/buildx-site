document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1. Scroll Progress Indicator
  const progressBar = document.getElementById("scrollProgress");
  const updateProgress = () => {
    if (!progressBar) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const pct = maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  // 2. Scroll Reveal Choreography (Respects Reduced Motion + Anchor Jump Safety)
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const revealVisibleOrPassed = () => {
    const cutoff = window.innerHeight + 120;
    reveals.forEach((el) => {
      if (!el.classList.contains("in-view") && el.getBoundingClientRect().top <= cutoff) {
        el.classList.add("in-view");
      }
    });
  };

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: "40px 0px 80px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
    window.addEventListener("scroll", revealVisibleOrPassed, { passive: true });
    revealVisibleOrPassed();
  } else {
    reveals.forEach((el) => el.classList.add("in-view"));
  }

  // 3. Mobile Navigation Drawer
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener("click", () => {
      const open = mobileDrawer.classList.toggle("open");
      mobileBtn.setAttribute("aria-expanded", String(open));
    });
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        mobileDrawer.classList.remove("open");
        mobileBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 4. Animated Arivon Aura Constellation (Slow, Calm Cycle + Highlighted Flow Lines)
  const cNodes = Array.from(document.querySelectorAll("#arivonConstellation .c-node"));
  const cLines = Array.from(document.querySelectorAll("#arivonConstellation .c-line"));
  const auraLiveText = document.getElementById("auraLiveText");
  const auraPrompts = [
    "Panel App • Interactive teaching in English or தமிழ்",
    "Teacher App • Quick lesson slides & class clarity",
    "Student App • Guided practice, career & money habits",
    "Principal App • Campus progress overview at a glance",
  ];
  let activeNodeIdx = 0;

  const setActiveConstellation = (idx) => {
    activeNodeIdx = ((idx % 4) + 4) % 4;
    cNodes.forEach((btn) => {
      const i = Number(btn.getAttribute("data-cnode"));
      const isMatch = i === activeNodeIdx;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-pressed", String(isMatch));
    });
    cLines.forEach((line) => {
      const i = Number(line.getAttribute("data-cline"));
      line.classList.toggle("active", i === activeNodeIdx);
    });
    if (auraLiveText) auraLiveText.textContent = auraPrompts[activeNodeIdx];
  };

  let auraTimer = null;
  if (!prefersReducedMotion) {
    auraTimer = setInterval(() => setActiveConstellation(activeNodeIdx + 1), 4800);
  }

  cNodes.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (auraTimer) clearInterval(auraTimer);
      const idx = Number(btn.getAttribute("data-cnode") || 0);
      setActiveConstellation(idx);
      if (!prefersReducedMotion) {
        auraTimer = setInterval(() => setActiveConstellation(activeNodeIdx + 1), 4800);
      }
    });
  });

  // 5. 4-App Ecosystem Switcher with Keyboard Support & Directional Slide
  const ecoImg = document.getElementById("ecoScreenImg");
  const ecoViewport = document.getElementById("ecoViewport");
  const ecoCap = document.getElementById("ecoScreenCaption");
  const ecoWinTitle = document.getElementById("ecoWindowTitle");
  const ecoSubpills = document.getElementById("ecoSubpills");
  const ecoTabs = Array.from(document.querySelectorAll(".eco-tab"));
  const roleOrder = ["panel", "teacher", "student", "principal"];
  let currentRoleIndex = 0;
  let currentSubIndex = 0;

  const animateEcoImage = (src, cap, direction = "next") => {
    if (!ecoImg) return;
    if (ecoViewport) ecoViewport.scrollTop = 0;
    ecoImg.classList.remove("slide-left-in", "slide-right-in");
    ecoImg.src = src;
    if (!prefersReducedMotion) {
      void ecoImg.offsetWidth;
      ecoImg.classList.add(direction === "prev" ? "slide-right-in" : "slide-left-in");
    }
    if (ecoCap) ecoCap.textContent = cap;
  };

  const roleScreens = {
    panel: {
      bar: "ARIVON PANEL APP • SMART BOARD",
      screens: [
        { label: "Smart Board Home", img: "assets/app-panel-home.jpg", cap: "Panel App — Quick classroom launcher with AI Q&A, textbooks, and topic quizzes." },
        { label: "Bilingual AI Q&A", img: "assets/app-ai-chatbot.jpg", cap: "Panel App — Answer student doubts aloud in English or Tamil with step-by-step explanations." },
        { label: "Textbooks Catalog", img: "assets/app-panel-books.jpg", cap: "Panel App — Open curriculum chapters and past exam papers directly on the classroom screen." },
        { label: "Quick Topic Quiz", img: "assets/app-ai-quiz.jpg", cap: "Panel App — Turn any topic into an interactive class poll or quiz in seconds." },
      ],
    },
    teacher: {
      bar: "ARIVON TEACHER APP • CLASSROOM AI",
      screens: [
        { label: "AI Slide Generator", img: "assets/app-ai-slides.jpg", cap: "Teacher App — Prepare clear visual lesson slides automatically to save daily prep time." },
        { label: "Homework Quizzes", img: "assets/app-teacher-quiz.jpg", cap: "Teacher App — Assign targeted practice quizzes to classes in just a few clicks." },
        { label: "Mastery & Gaps", img: "assets/app-teacher-mastery.jpg", cap: "Teacher App — Spot which topics confused students so reteaching stays focused." },
      ],
    },
    student: {
      bar: "ARIVON STUDENT APP • LEARN & GROW",
      screens: [
        { label: "Guided Practice", img: "assets/app-student-quiz.jpg", cap: "Student App — Build daily study consistency through interactive practice and gentle feedback." },
        { label: "Career Guidance", img: "assets/app-student-career.jpg", cap: "Student App — Explore courses, entrance tracks, colleges, and scholarships tailored to marks." },
      ],
    },
    principal: {
      bar: "ARIVON PRINCIPAL APP • CAMPUS INSIGHTS",
      screens: [
        { label: "Campus Overview", img: "assets/app-principal-dashboard.jpg", cap: "Principal App — Track school-wide learning trends and support teachers where help matters most." },
      ],
    },
  };

  const renderRoleSubpills = (roleKey, dir = "next") => {
    const config = roleScreens[roleKey];
    if (!config || !ecoSubpills) return;
    if (ecoWinTitle) ecoWinTitle.textContent = config.bar;
    ecoSubpills.innerHTML = "";
    currentSubIndex = 0;

    config.screens.forEach((item, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = idx === 0 ? "eco-subpill active" : "eco-subpill";
      btn.textContent = item.label;
      btn.addEventListener("click", () => {
        const subDir = idx >= currentSubIndex ? "next" : "prev";
        currentSubIndex = idx;
        ecoSubpills.querySelectorAll(".eco-subpill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        animateEcoImage(item.img, item.cap, subDir);
      });
      ecoSubpills.appendChild(btn);
    });

    const first = config.screens[0];
    if (first) animateEcoImage(first.img, first.cap, dir);
  };

  const selectRoleTab = (tab) => {
    ecoTabs.forEach((t) => {
      const active = t === tab;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    const roleKey = tab.getAttribute("data-role") || "panel";
    const nextIdx = roleOrder.indexOf(roleKey);
    const dir = nextIdx >= currentRoleIndex ? "next" : "prev";
    currentRoleIndex = nextIdx >= 0 ? nextIdx : 0;
    renderRoleSubpills(roleKey, dir);
  };

  ecoTabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectRoleTab(tab));
    tab.addEventListener("keydown", (e) => {
      let targetIdx = null;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") targetIdx = (idx + 1) % ecoTabs.length;
      else if (e.key === "ArrowUp" || e.key === "ArrowLeft") targetIdx = (idx - 1 + ecoTabs.length) % ecoTabs.length;
      else if (e.key === "Home") targetIdx = 0;
      else if (e.key === "End") targetIdx = ecoTabs.length - 1;

      if (targetIdx !== null) {
        e.preventDefault();
        ecoTabs[targetIdx].focus();
        selectRoleTab(ecoTabs[targetIdx]);
      }
    });
  });

  renderRoleSubpills("panel", "next");

  // 6. Purposeful School Pilot / Demo Request Handler
  const pilotForm = document.getElementById("pilotForm");
  const pilotStatus = document.getElementById("pilotStatus");
  if (pilotForm && pilotStatus) {
    pilotForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("pilotName")?.value.trim() || "";
      const school = document.getElementById("pilotSchool")?.value.trim() || "";
      const contact = document.getElementById("pilotContact")?.value.trim() || "";
      if (!name || !school || !contact) return;

      const subject = encodeURIComponent(`Arivon School Demo / Pilot Request — ${school}`);
      const body = encodeURIComponent(
        `Hello Arivon / BuildX Team,\n\nWe would like to request a demo or school pilot.\n\nName & Role: ${name}\nSchool / Organization: ${school}\nPhone / Email: ${contact}\n`
      );
      window.location.href = `mailto:contact@buildx.org.in?subject=${subject}&body=${body}`;
      pilotStatus.textContent = `Ready! Prepared your pilot request for ${school}. If your email app did not open, write to contact@buildx.org.in.`;
      pilotForm.reset();
    });
  }
});
