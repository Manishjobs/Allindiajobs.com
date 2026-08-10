/* ==========================================================================
   AllIndiaJobs.com — script.js
   100% vanilla JS. No backend, no API calls, no frameworks.
   Sections: 1) Data  2) Renderers  3) Header/Nav  4) Slider  5) Ticker
   6) Tabs  7) FAQ  8) Reveal-on-scroll  9) Counters  10) Scroll-top
   11) Dark mode  12) Forms  13) Preloader  14) Init
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------------------------------------------------------------
     1) SAMPLE JOB DATA (placeholder/demo content only — no backend)
     --------------------------------------------------------------------- */
  const JOBS = [
    { title: "Junior Engineer (Civil/Elec/Mech)", org: "Railway Recruitment Board", cat: "railway", qualification: "Diploma / B.Tech", lastDate: "25 Aug 2026", vacancies: "1,458", tag: "New" },
    { title: "NTPC (Graduate) CBT-1", org: "Indian Railways", cat: "railway", qualification: "Any Graduate", lastDate: "30 Aug 2026", vacancies: "11,558", tag: "New" },
    { title: "Group D Level-1 Posts", org: "Railway Recruitment Cell", cat: "railway", qualification: "10th Pass / ITI", lastDate: "05 Sep 2026", vacancies: "32,438", tag: "Closing Soon" },
    { title: "Probationary Officer", org: "State Bank of India", cat: "banking", qualification: "Any Graduate", lastDate: "18 Aug 2026", vacancies: "2,000", tag: "New" },
    { title: "Clerk (Junior Associate)", org: "IBPS", cat: "banking", qualification: "Any Graduate", lastDate: "22 Aug 2026", vacancies: "6,128", tag: "New" },
    { title: "Specialist Officer (IT)", org: "Reserve Bank of India", cat: "banking", qualification: "B.E/B.Tech (CS/IT)", lastDate: "10 Aug 2026", vacancies: "312", tag: "Closing Soon" },
    { title: "Combined Graduate Level (CGL)", org: "Staff Selection Commission", cat: "ssc", qualification: "Any Graduate", lastDate: "20 Aug 2026", vacancies: "17,727", tag: "New" },
    { title: "CHSL (10+2) Recruitment", org: "Staff Selection Commission", cat: "ssc", qualification: "12th Pass", lastDate: "28 Aug 2026", vacancies: "3,712", tag: "New" },
    { title: "Multi Tasking Staff (MTS)", org: "Staff Selection Commission", cat: "ssc", qualification: "10th Pass", lastDate: "12 Aug 2026", vacancies: "9,583", tag: "Closing Soon" },
    { title: "Civil Services Examination", org: "Union Public Service Commission", cat: "upsc", qualification: "Any Graduate", lastDate: "15 Aug 2026", vacancies: "1,056", tag: "New" },
    { title: "Combined Defence Services (CDS-II)", org: "UPSC", cat: "upsc", qualification: "Graduate / Final Year", lastDate: "19 Aug 2026", vacancies: "459", tag: "New" },
    { title: "Engineering Services Exam", org: "UPSC", cat: "upsc", qualification: "B.E / B.Tech", lastDate: "02 Sep 2026", vacancies: "215", tag: "Closing Soon" },
    { title: "Agniveer Vayu Intake 02/2026", org: "Indian Air Force", cat: "defence", qualification: "12th Pass (Science)", lastDate: "24 Aug 2026", vacancies: "2,500", tag: "New" },
    { title: "Agniveer (Army) Rally Recruitment", org: "Indian Army", cat: "defence", qualification: "10th / 12th Pass", lastDate: "29 Aug 2026", vacancies: "8,000", tag: "New" },
    { title: "Sailor MR / SSR Entry", org: "Indian Navy", cat: "defence", qualification: "10th / 12th Pass", lastDate: "14 Aug 2026", vacancies: "1,120", tag: "Closing Soon" },
    { title: "Constable (General Duty)", org: "Delhi Police", cat: "police", qualification: "12th Pass", lastDate: "21 Aug 2026", vacancies: "4,300", tag: "New" },
    { title: "Sub-Inspector (Civil/Armed)", org: "UP Police Recruitment Board", cat: "police", qualification: "Any Graduate", lastDate: "27 Aug 2026", vacancies: "2,430", tag: "New" },
    { title: "CISF Head Constable", org: "Central Industrial Security Force", cat: "police", qualification: "12th Pass", lastDate: "08 Aug 2026", vacancies: "1,149", tag: "Closing Soon" },
    { title: "Trained Graduate Teacher (TGT)", org: "Kendriya Vidyalaya Sangathan", cat: "teaching", qualification: "Graduate + B.Ed", lastDate: "23 Aug 2026", vacancies: "3,062", tag: "New" },
    { title: "Post Graduate Teacher (PGT)", org: "Navodaya Vidyalaya Samiti", cat: "teaching", qualification: "Post Graduate + B.Ed", lastDate: "31 Aug 2026", vacancies: "1,377", tag: "New" },
    { title: "Assistant Professor", org: "State Public Service Commission", cat: "teaching", qualification: "Ph.D / NET-JRF", lastDate: "16 Aug 2026", vacancies: "540", tag: "Closing Soon" },
    { title: "Income Tax Inspector", org: "Central Board of Direct Taxes", cat: "central", qualification: "Any Graduate", lastDate: "26 Aug 2026", vacancies: "860", tag: "New" },
    { title: "Postal Assistant / Sorting Assistant", org: "Department of Posts", cat: "central", qualification: "12th Pass", lastDate: "13 Aug 2026", vacancies: "4,020", tag: "Closing Soon" },
    { title: "Junior Accountant", org: "State Public Service Commission", cat: "state", qualification: "B.Com Graduate", lastDate: "17 Aug 2026", vacancies: "678", tag: "New" }
  ];

  /* ---------------------------------------------------------------------
     2) RENDERERS
     --------------------------------------------------------------------- */
  function jobCardHTML(job) {
    const pillClass = job.tag === "Closing Soon" ? "pill-closing" : "pill-new";
    return `
      <article class="job-card reveal">
        <div class="job-card-top">
          <div><p class="job-org">${job.org}</p><h3>${job.title}</h3></div>
          <span class="pill ${pillClass}">${job.tag}</span>
        </div>
        <ul class="job-meta">
          <li><b>Qualification:</b> ${job.qualification}</li>
          <li><b>Vacancies:</b> ${job.vacancies}</li>
          <li><b>Last Date:</b> ${job.lastDate}</li>
        </ul>
        <div class="job-card-actions">
          <a href="#" class="btn btn-outline" onclick="return false;">View Details</a>
          <a href="#" class="btn btn-orange" onclick="return false;">Apply Now</a>
        </div>
      </article>`;
  }

  function renderJobs() {
    // Latest jobs — most recent 6
    const latestGrid = document.getElementById("latest-jobs-grid");
    if (latestGrid) {
      latestGrid.innerHTML = JOBS.slice(0, 6).map(jobCardHTML).join("");
    }
    // Trending jobs — a different slice for variety
    const trendingGrid = document.getElementById("trending-jobs-grid");
    if (trendingGrid) {
      trendingGrid.innerHTML = JOBS.slice(6, 12).map(jobCardHTML).join("");
    }
    // Category-specific grids driven by data-jobcat attribute
    document.querySelectorAll("[data-jobcat]").forEach((grid) => {
      const cat = grid.getAttribute("data-jobcat");
      const items = JOBS.filter((j) => j.cat === cat).slice(0, 3);
      grid.innerHTML = items.length
        ? items.map(jobCardHTML).join("")
        : `<p style="color:var(--text-muted)">More listings will appear here soon.</p>`;
    });
    // Re-run reveal observer on newly injected nodes
    observeReveals();
  }

  /* ---------------------------------------------------------------------
     3) HEADER / MOBILE NAV
     --------------------------------------------------------------------- */
  function initMobileNav() {
    const hamburger = document.getElementById("hamburger");
    const mobileNav = document.getElementById("mobile-nav");
    const overlay = document.getElementById("overlay");
    const closeBtn = document.getElementById("mobile-close");

    function openNav() {
      mobileNav.classList.add("open");
      overlay.classList.add("show");
      hamburger.classList.add("active");
      hamburger.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }
    function closeNav() {
      mobileNav.classList.remove("open");
      overlay.classList.remove("show");
      hamburger.classList.remove("active");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
    hamburger.addEventListener("click", () => {
      mobileNav.classList.contains("open") ? closeNav() : openNav();
    });
    closeBtn.addEventListener("click", closeNav);
    overlay.addEventListener("click", closeNav);
    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));

    // Accordion-style submenus inside mobile nav
    document.querySelectorAll(".mn-section > a").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        link.parentElement.classList.toggle("open");
      });
    });
  }

  /* ---------------------------------------------------------------------
     4) HERO SLIDER
     --------------------------------------------------------------------- */
  function initSlider() {
    const slides = document.querySelectorAll(".hero-slider .slide");
    const dotsWrap = document.getElementById("slider-dots");
    if (!slides.length || !dotsWrap) return;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.setAttribute("aria-label", "Go to slide " + (i + 1));
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => showSlide(i));
      dotsWrap.appendChild(dot);
    });
    const dots = dotsWrap.querySelectorAll("button");
    let current = 0;
    let timer;

    function showSlide(index) {
      slides[current].classList.remove("active");
      dots[current].classList.remove("active");
      current = (index + slides.length) % slides.length;
      slides[current].classList.add("active");
      dots[current].classList.add("active");
    }
    function next() { showSlide(current + 1); }

    function startAuto() { timer = setInterval(next, 4500); }
    function stopAuto() { clearInterval(timer); }

    startAuto();
    const sliderEl = document.querySelector(".hero-slider");
    sliderEl.addEventListener("mouseenter", stopAuto);
    sliderEl.addEventListener("mouseleave", startAuto);
  }

  /* ---------------------------------------------------------------------
     5) NOTICE TICKER — duplicate content for seamless CSS loop
     --------------------------------------------------------------------- */
  function initTicker() {
    const track = document.getElementById("ticker-track");
    if (!track) return;
    track.innerHTML += track.innerHTML; // duplicate for seamless scroll
  }

  /* ---------------------------------------------------------------------
     6) TABS (Results / Admit Card / Answer Key)
     --------------------------------------------------------------------- */
  function initTabs() {
    const buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const targetId = btn.getAttribute("data-tab");
        document.querySelectorAll(".tab-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        document.getElementById(targetId).classList.add("active");
      });
    });
  }

  /* ---------------------------------------------------------------------
     7) FAQ ACCORDION
     --------------------------------------------------------------------- */
  function initFAQ() {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const q = item.querySelector(".faq-q");
      q.addEventListener("click", () => {
        const wasOpen = item.classList.contains("open");
        document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"));
        if (!wasOpen) item.classList.add("open");
      });
    });
  }

  /* ---------------------------------------------------------------------
     8) REVEAL-ON-SCROLL ANIMATIONS
     --------------------------------------------------------------------- */
  let revealObserver;
  function observeReveals() {
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }
    document.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => revealObserver.observe(el));
  }

  /* ---------------------------------------------------------------------
     9) ANIMATED COUNTERS (hero stats)
     --------------------------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count"), 10);
          const duration = 1200;
          const start = performance.now();
          function tick(now) {
            const progress = Math.min((now - start) / duration, 1);
            el.textContent = Math.floor(progress * target).toLocaleString("en-IN");
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target.toLocaleString("en-IN") + "+";
          }
          requestAnimationFrame(tick);
          counterObserver.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    counters.forEach((c) => counterObserver.observe(c));
  }

  /* ---------------------------------------------------------------------
     10) SCROLL TO TOP BUTTON
     --------------------------------------------------------------------- */
  function initScrollTop() {
    const btn = document.getElementById("scroll-top");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      btn.classList.toggle("show", window.scrollY > 480);
    }, { passive: true });
    btn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------------------------------------------------------------
     11) DARK MODE TOGGLE (persists for the session only — no tracking)
     --------------------------------------------------------------------- */
  function initDarkMode() {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;
    const root = document.documentElement;

    function applyTheme(theme) {
      if (theme === "dark") {
        root.setAttribute("data-theme", "dark");
        toggle.textContent = "☀️";
      } else {
        root.removeAttribute("data-theme");
        toggle.textContent = "🌙";
      }
    }

    let saved = null;
    try { saved = window.localStorage.getItem("aij-theme"); } catch (e) { /* storage unavailable */ }
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    applyTheme(saved || (prefersDark ? "dark" : "light"));

    toggle.addEventListener("click", () => {
      const isDark = root.getAttribute("data-theme") === "dark";
      const next = isDark ? "light" : "dark";
      applyTheme(next);
      try { window.localStorage.setItem("aij-theme", next); } catch (e) { /* storage unavailable */ }
    });
  }

  /* ---------------------------------------------------------------------
     12) FORMS — search / newsletter / contact (frontend-only, no backend)
     --------------------------------------------------------------------- */
  function initForms() {
    // Hero search — scrolls to Latest Jobs section (design-only, no real filtering backend)
    const searchForm = document.getElementById("search-form");
    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("latest-jobs").scrollIntoView({ behavior: "smooth" });
      });
    }

    // Newsletter — demo only
    const newsletterForm = document.getElementById("newsletter-form");
    if (newsletterForm) {
      newsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = document.getElementById("newsletter-email").value;
        const msg = document.getElementById("newsletter-msg");
        msg.textContent = "Thanks! " + email + " has been added to the demo alert list.";
        newsletterForm.reset();
      });
    }

    // Contact form — demo only
    const contactForm = document.getElementById("contact-form");
    if (contactForm) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("contact-msg").textContent =
          "Thank you! Your message has been noted (demo form — not connected to a server).";
        contactForm.reset();
      });
    }
  }

  /* ---------------------------------------------------------------------
     13) PRELOADER + DYNAMIC YEAR + TODAY'S DATE
     --------------------------------------------------------------------- */
  function initMisc() {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    const dateEl = document.getElementById("today-date");
    if (dateEl) {
      dateEl.textContent = new Date().toLocaleDateString("en-IN", {
        day: "2-digit", month: "short", year: "numeric"
      });
    }

    window.addEventListener("load", () => {
      const preloader = document.getElementById("preloader");
      if (preloader) setTimeout(() => preloader.classList.add("hide"), 350);
    });
  }

  /* ---------------------------------------------------------------------
     14) INIT
     --------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    renderJobs();
    initMobileNav();
    initSlider();
    initTicker();
    initTabs();
    initFAQ();
    initCounters();
    initScrollTop();
    initDarkMode();
    initForms();
    initMisc();
    observeReveals();
  });
})();
