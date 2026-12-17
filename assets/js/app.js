(function () {
  "use strict";

  var profile = window.PORTFOLIO_PROFILE || {};
  var aboutData = window.PORTFOLIO_ABOUT || {};
  var eduData = Array.isArray(window.PORTFOLIO_EDUCATION)
    ? window.PORTFOLIO_EDUCATION.slice()
    : [];
  var expData = Array.isArray(window.PORTFOLIO_EXPERIENCE)
    ? window.PORTFOLIO_EXPERIENCE.slice()
    : [];
  var baseProjects = Array.isArray(window.PORTFOLIO_PROJECTS)
    ? window.PORTFOLIO_PROJECTS.slice()
    : [];
  var certs = Array.isArray(window.PORTFOLIO_CERTIFICATIONS)
    ? window.PORTFOLIO_CERTIFICATIONS.slice()
    : [];

  var EXCLUDED_SLUGS = {
    hbdnaura: true,
    ultahnau21: true,
    ultahmeira: true,
    "gds-dashboard": true
  };

  var REEL_IDS = [
    "tirtakepri",
    "silsilahraja",
    "stockify",
    "videoanalyze",
    "SITEI-RPKI-with-kali-linux",
    "batikloka"
  ];

  var I18N = {
    id: {
      skipLink: "Langsung ke konten utama",
      navAbout: "Tentang",
      navEdu: "Pendidikan",
      navExp: "Pengalaman",
      navProjects: "Proyek",
      navCerts: "Sertifikasi",
      navContact: "Kontak",
      btnPdfShort: "PDF",
      btnMenu: "Menu",
      btnPreviewPdf: "Pratinjau & Unduh PDF",
      btnConfirmDownloadPdf: "Unduh PDF",
      btnOpenPdfTab: "Buka di Tab Baru",
      btnPrintOnly: "Cetak",
      pdfModalTitle: "Pratinjau PDF Portofolio",
      btnExploreProjects: "Jelajah 28 Proyek",
      heroLine1: "MY",
      heroLine2: "PORTFOLIO",
      heroSub:
        "Sarjana Teknik Informatika Universitas Riau yang saat ini bekerja sebagai Staff Teknologi Informasi di Perumda Air Minum Tirta Kepri. Berfokus pada pengembangan aplikasi mobile, website fullstack Laravel, serta keamanan jaringan.",
      heroArchMeta: "STAFF TI PERUMDA TIRTA KEPRI / SARJANA TEKNIK INFORMATIKA",
      idxAbout: "01 / PROFIL RINGKAS",
      titleAbout: "ABOUT ME",
      factOriginLabel: "Domisili & Asal",
      factBirthLabel: "Usia",
      factFocusLabel: "Fokus Utama",
      idxEdu: "02 / RIWAYAT PENDIDIKAN",
      titleEdu: "EDUCATION",
      eduRangeLabel: "2019 - 2026",
      idxExp: "03 / PENGALAMAN KERJA, MAGANG & ORGANISASI",
      titleExp: "EXPERIENCE",
      expOrderLabel: "TERBARU KE TERLAMA",
      idxShowreel: "04 / SOROTAN PROYEK (CASE STUDY SPREADS)",
      titleProjects: "MOBILE & WEBSITE APPS DEVELOPMENT",
      btnPrev: "Prev",
      btnNext: "Next",
      railRoleLabel: "Peran / Posisi",
      railStackLabel: "Teknologi",
      railPubLabel: "Tautan Publikasi",
      railDescLabel: "Deskripsi",
      btnFullDetails: "Rincian Lengkap",
      btnOpenLink: "Buka Tautan",
      idxArchive: "05 / KATALOG KRONOLOGIS LENGKAP",
      titleArchive: "PROYEK 2026 HINGGA 2023",
      labelSearch: "Cari Proyek",
      searchPlaceholder: "Laravel, Flutter, Batikloka, RPKI, 2023...",
      labelCategory: "Kategori",
      optAllCat: "Semua kategori",
      optSecurityCat: "Keamanan & Riset AI",
      labelSort: "Urutan",
      optSortDesc: "Terbaru ke Terlama",
      optSortAsc: "Terlama ke Terbaru",
      tabAllYears: "Semua (28)",
      btnSyncGithub: "Sync GitHub",
      loadingTitle: "Memuat pembaruan GitHub API",
      loadingDesc: "Menyinkronkan repositori publik ramandaputra terbaru.",
      errorTitle: "Sinkronisasi GitHub dibatasi atau gagal",
      btnRetry: "Coba Lagi",
      btnClose: "Tutup",
      emptyTitle: "Tidak ada karya yang cocok",
      btnReset: "Reset Filter",
      idxFilm: "06 / KARYA DOKUMENTER",
      titleFilm: "FILM & VISUAL 2023-2025",
      filmSource: "Sumber: ramandaputra/portofolio",
      btnWatchVideo: "Tonton Video",
      btnDetails: "Rincian",
      btnPub: "Publikasi",
      btnCertDetails: "Rincian Kredensial",
      idxCerts: "07 / KREDENSIAL RESMI",
      titleCerts: "CERTIFICATIONS",
      titleThankYou: "THANK YOU",
      btnCopyEmail: "Salin Email",
      contactFormHeading: "Kirim Pesan Langsung",
      formNameLabel: "Nama",
      formNamePh: "Nama lengkap Anda",
      formEmailLabel: "Email",
      formSubjectLabel: "Subjek",
      formSubjectPh: "Kolaborasi aplikasi / website / visual",
      formMessageLabel: "Pesan",
      formMessagePh: "Tulis pesan singkat Anda...",
      formSubmitBtn: "Kirim Pesan",
      formSendingBtn: "Mengirim...",
      modalHighlightsHead: "Rincian Teknis",
      modalCategoryLabel: "Kategori",
      modalRoleLabel: "Peran",
      modalStackLabel: "Teknologi",
      modalUpdatedLabel: "Pembaruan",
      motionPause: "Jeda",
      motionPlay: "Putar",
      motionPauseFull: "Jeda Gerak",
      motionPlayFull: "Putar Gerak",
      themeDark: "Mode Gelap",
      themeLight: "Mode Terang",
      worksCountSuffix: "karya",
      copiedPrefix: "Tersalin: ",
      emptySearchPrefix: 'Tidak ada proyek yang cocok dengan kata kunci "',
      emptyFilterDefault:
        "Tidak ada proyek yang cocok dengan kombinasi filter saat ini.",
      modalOpenRepo: "Buka Repositori GitHub",
      modalOpenPub: "Buka Tautan Publikasi",
      pdfGenerating: "Menyiapkan slide PDF landscape...",
      pdfDone: "PDF landscape berhasil diunduh: ",
      pdfFallbackPrint:
        "Membuka dialog cetak landscape karena library PDF tidak termuat.",
      errSummaryLead: "Periksa kolom berikut:",
      errName: "Isi nama lengkap minimal 2 karakter.",
      errEmail: "Masukkan alamat email yang valid.",
      errSubject: "Isi subjek singkat minimal 3 karakter.",
      errMessage: "Tulis pesan minimal 10 karakter.",
      formSuccessMsg: "Pesan berhasil dikirim langsung ke rajahafizputra@gmail.com. Terima kasih!",
      formSendError: "Gagal mengirim pesan otomatis. Periksa koneksi internet atau kirim langsung via email:"
    },
    en: {
      skipLink: "Skip to main content",
      navAbout: "About Me",
      navEdu: "Education",
      navExp: "Experience",
      navProjects: "Projects",
      navCerts: "Certifications",
      navContact: "Contact",
      btnPdfShort: "PDF",
      btnMenu: "Menu",
      btnPreviewPdf: "Preview & Download PDF",
      btnConfirmDownloadPdf: "Download PDF",
      btnOpenPdfTab: "Open in New Tab",
      btnPrintOnly: "Print",
      pdfModalTitle: "Portfolio PDF Preview",
      btnExploreProjects: "Explore 28 Works",
      heroLine1: "MY",
      heroLine2: "PORTFOLIO",
      heroSub:
        "Bachelor of Informatics Engineering graduate from the University of Riau, currently working as an Information Technology Staff at Perumda Air Minum Tirta Kepri. Focused on mobile apps, Laravel fullstack web development, and network security.",
      heroArchMeta: "IT STAFF PERUMDA TIRTA KEPRI / BACHELOR OF INFORMATICS",
      idxAbout: "01 / PERSONAL OVERVIEW",
      titleAbout: "ABOUT ME",
      factOriginLabel: "Location & Origin",
      factBirthLabel: "Age",
      factFocusLabel: "Core Focus",
      idxEdu: "02 / ACADEMIC BACKGROUND",
      titleEdu: "EDUCATION",
      eduRangeLabel: "2019 - 2026",
      idxExp: "03 / WORK, INTERNSHIP & ORGANIZATIONS",
      titleExp: "EXPERIENCE",
      expOrderLabel: "NEWEST TO OLDEST",
      idxShowreel: "04 / FEATURED CASE STUDY SPREADS",
      titleProjects: "MOBILE & WEBSITE APPS DEVELOPMENT",
      btnPrev: "Prev",
      btnNext: "Next",
      railRoleLabel: "Role / Position",
      railStackLabel: "Tech Stack",
      railPubLabel: "Publication Link",
      railDescLabel: "Description",
      btnFullDetails: "Full Details",
      btnOpenLink: "Open Link",
      idxArchive: "05 / COMPLETE CHRONOLOGICAL ARCHIVE",
      titleArchive: "PROJECTS 2026 TO 2023",
      labelSearch: "Search Projects",
      searchPlaceholder: "Laravel, Flutter, Batikloka, RPKI, 2023...",
      labelCategory: "Category",
      optAllCat: "All categories",
      optSecurityCat: "Security & AI Research",
      labelSort: "Order",
      optSortDesc: "Newest to Oldest",
      optSortAsc: "Oldest to Newest",
      tabAllYears: "All (28)",
      btnSyncGithub: "Sync GitHub",
      loadingTitle: "Fetching GitHub API updates",
      loadingDesc: "Syncing latest public repositories for ramandaputra.",
      errorTitle: "GitHub API sync limited or unavailable",
      btnRetry: "Retry",
      btnClose: "Close",
      emptyTitle: "No matching projects found",
      btnReset: "Reset Filters",
      idxFilm: "06 / DOCUMENTARY WORKS",
      titleFilm: "FILM & VISUAL 2023-2025",
      filmSource: "Source: ramandaputra/portofolio",
      btnWatchVideo: "Watch Video",
      btnDetails: "Details",
      btnPub: "Publication",
      btnCertDetails: "View Credential",
      idxCerts: "07 / OFFICIAL CREDENTIALS",
      titleCerts: "CERTIFICATIONS",
      titleThankYou: "THANK YOU",
      btnCopyEmail: "Copy Email",
      contactFormHeading: "Send Direct Message",
      formNameLabel: "Name",
      formNamePh: "Your full name",
      formEmailLabel: "Email",
      formSubjectLabel: "Subject",
      formSubjectPh: "Web / mobile app / visual collaboration",
      formMessageLabel: "Message",
      formMessagePh: "Write a short message...",
      formSubmitBtn: "Send Message",
      formSendingBtn: "Sending...",
      modalHighlightsHead: "Technical Highlights",
      modalCategoryLabel: "Category",
      modalRoleLabel: "Role",
      modalStackLabel: "Tech Stack",
      modalUpdatedLabel: "Last Updated",
      motionPause: "Pause",
      motionPlay: "Play",
      motionPauseFull: "Pause Motion",
      motionPlayFull: "Play Motion",
      themeDark: "Dark Mode",
      themeLight: "Light Mode",
      worksCountSuffix: "works",
      copiedPrefix: "Copied: ",
      emptySearchPrefix: 'No works match search query "',
      emptyFilterDefault: "No works match the current filter selection.",
      modalOpenRepo: "Open GitHub Repository",
      modalOpenPub: "Open Publication Link",
      pdfGenerating: "Building 16:9 landscape PDF slides...",
      pdfDone: "Landscape PDF downloaded: ",
      pdfFallbackPrint:
        "Opening browser landscape print preview as PDF fallback.",
      errSummaryLead: "Please check these fields:",
      errName: "Enter at least 2 characters for your name.",
      errEmail: "Enter a valid email address.",
      errSubject: "Enter a subject of at least 3 characters.",
      errMessage: "Write a message of at least 10 characters.",
      formSuccessMsg: "Message sent directly to rajahafizputra@gmail.com. Thank you!",
      formSendError: "Unable to send automatically. Check your connection or send directly via email:"
    }
  };

  var CATEGORY_EN_MAP = {
    "Website & Enterprise": "Website & Enterprise",
    "Mobile Apps": "Mobile Apps",
    "Keamanan & Riset AI": "Security & AI Research",
    "Film & Visual": "Film & Visual"
  };

  var initialLang =
    document.documentElement.getAttribute("lang") === "en" ? "en" : "id";

  var state = {
    lang: initialLang,
    projects: baseProjects,
    year: "all",
    category: "all",
    sort: "desc",
    query: "",
    reelIndex: 0,
    isLoading: false,
    errorMessage: "",
    syncNote: ""
  };

  var lastTriggerEl = null;
  var reelTimer = null;
  var revealObserver = null;

  function revealAllImmediately(rootEl) {
    (rootEl || document).querySelectorAll("[data-reveal]").forEach(function (el) {
      el.classList.add("is-revealed");
      if (revealObserver) revealObserver.unobserve(el);
    });
  }

  function initRevealObserver() {
    if (isMotionPaused() || typeof window.IntersectionObserver !== "function") {
      document.documentElement.classList.remove("reveal-ready");
      revealAllImmediately(document);
      return;
    }

    document.documentElement.classList.add("reveal-ready");
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
            } else {
              entry.target.classList.remove("is-revealed");
            }
          });
        },
        { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
      );
    }
    observeReveals(document);
  }

  function observeReveals(rootEl) {
    var scope = rootEl || document;
    var targets = scope.querySelectorAll("[data-reveal]");
    if (!targets.length) return;

    if (isMotionPaused() || !revealObserver) {
      targets.forEach(function (el) {
        el.classList.add("is-revealed");
      });
      return;
    }

    targets.forEach(function (el) {
      revealObserver.observe(el);
    });
  }

  function t(key) {
    return (I18N[state.lang] && I18N[state.lang][key]) || I18N.id[key] || key;
  }

  function pickLang(idText, enText) {
    return state.lang === "en" ? enText || idText : idText;
  }

  function translateCategory(cat) {
    return state.lang === "en" ? CATEGORY_EN_MAP[cat] || cat : cat;
  }

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function isMotionPaused() {
    return (
      document.documentElement.getAttribute("data-motion") === "paused" ||
      prefersReducedMotion()
    );
  }

  function formatDateLocale(isoString, langOverride) {
    var lg = langOverride || state.lang;
    if (!isoString) return lg === "en" ? "Not recorded" : "Tidak tercatat";
    var d = new Date(isoString);
    if (Number.isNaN(d.getTime())) return isoString;
    var monthsId = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    ];
    var monthsEn = [
      "Jan", "Feb", "Mar", "Apr", "May", "Jun",
      "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
    ];
    var months = lg === "en" ? monthsEn : monthsId;
    var day = String(d.getUTCDate()).padStart(2, "0");
    return lg === "en"
      ? months[d.getUTCMonth()] + " " + day + ", " + d.getUTCFullYear()
      : day + " " + months[d.getUTCMonth()] + " " + d.getUTCFullYear();
  }

  function createEl(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function createSvgEl(tag, attrs) {
    var el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs || {}).forEach(function (k) {
      el.setAttribute(k, attrs[k]);
    });
    return el;
  }

  function buildMotifSvg(motif) {
    var svg = createSvgEl("svg", {
      width: "26",
      height: "26",
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "#07416B",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    });

    if (motif === "mobile" || motif === "batikloka") {
      svg.appendChild(
        createSvgEl("rect", { x: "6", y: "2", width: "12", height: "20", rx: "2.5" })
      );
      svg.appendChild(
        createSvgEl("circle", { cx: "12", cy: "18", r: "1", fill: "#07416B" })
      );
      return svg;
    }

    if (motif === "security" || motif === "videoanalyze") {
      svg.appendChild(
        createSvgEl("path", {
          d: "M12 2L4 5v6c0 5 3.4 9.6 8 11 4.6-1.4 8-6 8-11V5l-8-3z"
        })
      );
      svg.appendChild(createSvgEl("polyline", { points: "9 12 11 14 15 10" }));
      return svg;
    }

    if (motif === "film") {
      svg.appendChild(
        createSvgEl("rect", { x: "2", y: "5", width: "20", height: "14", rx: "2" })
      );
      svg.appendChild(
        createSvgEl("polygon", {
          points: "10,9 15,12 10,15",
          fill: "#FFC300",
          stroke: "#07416B"
        })
      );
      return svg;
    }

    if (motif === "silsilah") {
      svg.appendChild(
        createSvgEl("circle", { cx: "12", cy: "5", r: "2.5", fill: "#FFC300" })
      );
      svg.appendChild(createSvgEl("circle", { cx: "6", cy: "18", r: "2.5" }));
      svg.appendChild(createSvgEl("circle", { cx: "18", cy: "18", r: "2.5" }));
      svg.appendChild(
        createSvgEl("path", { d: "M12 7.5V12M6 15.5V12h12v3.5" })
      );
      return svg;
    }

    svg.appendChild(
      createSvgEl("rect", { x: "3", y: "4", width: "18", height: "15", rx: "2" })
    );
    svg.appendChild(
      createSvgEl("line", { x1: "3", y1: "9", x2: "21", y2: "9" })
    );
    svg.appendChild(
      createSvgEl("circle", { cx: "6.5", cy: "6.5", r: "1", fill: "#FFC300" })
    );
    return svg;
  }

  function updateMotionUI(paused) {
    var btn = document.getElementById("motion-toggle");
    var label = document.getElementById("motion-toggle-label");
    var mobBtn = document.getElementById("mobile-motion-toggle");
    var mobLabel = document.getElementById("mobile-motion-label");

    if (btn && label) {
      btn.setAttribute("aria-pressed", String(paused));
      btn.setAttribute(
        "aria-label",
        paused ? t("motionPlayFull") : t("motionPauseFull")
      );
      label.textContent = paused ? t("motionPlay") : t("motionPause");
    }
    if (mobBtn && mobLabel) {
      mobBtn.setAttribute("aria-pressed", String(paused));
      mobLabel.textContent = paused
        ? t("motionPlayFull")
        : t("motionPauseFull");
    }
  }

  function updateThemeUI(isDark) {
    var btn = document.getElementById("theme-toggle");
    var mobBtn = document.getElementById("mobile-theme-toggle");
    var mobLabel = document.getElementById("mobile-theme-label");
    var nextLabel = isDark ? t("themeLight") : t("themeDark");

    if (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute("aria-label", nextLabel);
      btn.title = nextLabel;
      var moon = btn.querySelector(".icon-moon");
      var sun = btn.querySelector(".icon-sun");
      if (moon) moon.hidden = isDark;
      if (sun) sun.hidden = !isDark;
    }
    if (mobBtn && mobLabel) {
      mobBtn.setAttribute("aria-pressed", String(isDark));
      mobLabel.textContent = nextLabel;
    }
  }

  function initThemeControl() {
    var root = document.documentElement;
    var isDark = root.getAttribute("data-theme") === "dark";
    updateThemeUI(isDark);

    function toggleTheme() {
      var currentlyDark = root.getAttribute("data-theme") === "dark";
      var next = currentlyDark ? "light" : "dark";
      root.setAttribute("data-theme", next);
      updateThemeUI(next === "dark");
      try {
        localStorage.setItem("rp-portfolio-theme", next);
      } catch (_err) {}
    }

    var btn = document.getElementById("theme-toggle");
    var mobBtn = document.getElementById("mobile-theme-toggle");
    if (btn) btn.addEventListener("click", toggleTheme);
    if (mobBtn) mobBtn.addEventListener("click", toggleTheme);
  }

  function initMotionControl() {
    var root = document.documentElement;
    var paused = root.getAttribute("data-motion") === "paused";
    updateMotionUI(paused);

    function toggleMotion() {
      var currentlyPaused = root.getAttribute("data-motion") === "paused";
      var next = currentlyPaused ? "running" : "paused";
      root.setAttribute("data-motion", next);
      updateMotionUI(next === "paused");
      try {
        localStorage.setItem("rp-portfolio-motion", next);
      } catch (_err) {}
      if (next === "paused") {
        stopReelAuto();
        revealAllImmediately(document);
        var frame = document.getElementById("hero-frame");
        if (frame) frame.style.transform = "";
      } else {
        initRevealObserver();
        startReelAuto();
      }
    }

    var btn = document.getElementById("motion-toggle");
    var mobBtn = document.getElementById("mobile-motion-toggle");
    if (btn) btn.addEventListener("click", toggleMotion);
    if (mobBtn) mobBtn.addEventListener("click", toggleMotion);
  }

  function applyLanguageUI() {
    document.documentElement.setAttribute("lang", state.lang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var text = t(key);
      if (text) el.textContent = text;
    });

    var searchEl = document.getElementById("archive-search");
    if (searchEl) searchEl.placeholder = t("searchPlaceholder");
    var nameInput = document.getElementById("contact-name");
    if (nameInput) nameInput.placeholder = t("formNamePh");
    var subjectInput = document.getElementById("contact-subject");
    if (subjectInput) subjectInput.placeholder = t("formSubjectPh");
    var msgInput = document.getElementById("contact-message");
    if (msgInput) msgInput.placeholder = t("formMessagePh");

    var stripUni = document.getElementById("strip-uni");
    var stripDeg = document.getElementById("strip-degree");
    if (stripUni) {
      stripUni.textContent = pickLang(
        profile.university || "Universitas Riau",
        profile.universityEn || "University Of Riau"
      );
    }
    if (stripDeg) {
      stripDeg.textContent = pickLang(
        profile.degreeId || "Sarjana Teknik Informatika",
        profile.degreeEn || "Bachelor of Informatics Engineering"
      );
    }

    var langBtn = document.getElementById("lang-toggle");
    var idSpan = document.getElementById("lang-toggle-code");
    if (langBtn && idSpan) {
      var altSpan = langBtn.querySelector(".lang-alt, .lang-code:last-child");
      var spans = langBtn.querySelectorAll("span");
      langBtn.setAttribute("aria-pressed", String(state.lang === "en"));
      langBtn.setAttribute(
        "aria-label",
        state.lang === "en"
          ? "Ganti bahasa ke Indonesia"
          : "Switch preview language to English"
      );
      if (spans.length >= 3) {
        spans[0].className =
          state.lang === "id" ? "lang-code mono" : "lang-alt mono";
        spans[2].className =
          state.lang === "en" ? "lang-code mono" : "lang-alt mono";
      } else if (altSpan) {
        idSpan.textContent = state.lang.toUpperCase();
      }
    }

    updateMotionUI(document.documentElement.getAttribute("data-motion") === "paused");
    updateThemeUI(document.documentElement.getAttribute("data-theme") === "dark");
    renderAbout();
    renderEducation();
    renderExperience();
    renderReelSlide(state.reelIndex);
    renderCertifications();
    renderArchive();
  }

  function initLanguageControl() {
    var btn = document.getElementById("lang-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        state.lang = state.lang === "id" ? "en" : "id";
        try {
          localStorage.setItem("rp-portfolio-lang", state.lang);
        } catch (_err) {}
        applyLanguageUI();
      });
    }
  }

  function calculateAge(birthDateStr) {
    var parts = String(birthDateStr || "2004-04-01").split("-");
    var birthYear = parseInt(parts[0], 10) || 2004;
    var birthMonth = (parseInt(parts[1], 10) || 4) - 1;
    var birthDay = parseInt(parts[2], 10) || 1;
    var today = new Date();
    var age = today.getFullYear() - birthYear;
    var monthDiff = today.getMonth() - birthMonth;
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDay)) {
      age -= 1;
    }
    return age;
  }

  function renderAbout() {
    var headEl = document.getElementById("about-headline");
    var bioEl = document.getElementById("about-bio");
    var birthEl = document.getElementById("fact-birth");
    var pillarsEl = document.getElementById("about-pillars-grid");

    if (headEl) {
      headEl.textContent = pickLang(aboutData.headlineId, aboutData.headlineEn);
    }
    if (bioEl) {
      bioEl.textContent = pickLang(aboutData.bioId, aboutData.bioEn);
    }
    if (birthEl) {
      var age = calculateAge(profile.birthDate || "2004-04-01");
      birthEl.textContent = pickLang(age + " Tahun", age + " Years Old");
    }
    if (!pillarsEl) return;

    pillarsEl.textContent = "";
    (aboutData.pillars || []).forEach(function (item, idx) {
      var card = createEl("article", "pillar-card");
      card.setAttribute("data-reveal", "right");
      card.style.setProperty("--reveal-delay", idx * 90 + "ms");
      card.appendChild(
        createEl("h3", "pillar-title", pickLang(item.titleId, item.titleEn))
      );
      card.appendChild(
        createEl("p", "pillar-detail", pickLang(item.detailId, item.detailEn))
      );
      pillarsEl.appendChild(card);
    });
    observeReveals(pillarsEl);
  }

  function renderEducation() {
    var grid = document.getElementById("education-grid");
    if (!grid) return;
    grid.textContent = "";

    eduData.forEach(function (item, idx) {
      var card = createEl("article", "edu-card");
      card.setAttribute("data-reveal", "");
      card.style.setProperty("--reveal-delay", idx * 100 + "ms");
      var top = createEl("div", "card-badge-row");
      top.appendChild(
        createEl(
          "span",
          "year-badge-gold mono",
          pickLang(item.periodId, item.periodEn)
        )
      );
      top.appendChild(createEl("span", "stack-text mono", item.location));
      card.appendChild(top);

      card.appendChild(createEl("h3", "edu-school", item.institution));
      card.appendChild(
        createEl("p", "edu-program", pickLang(item.programId, item.programEn))
      );
      card.appendChild(
        createEl("p", "edu-note", pickLang(item.noteId, item.noteEn))
      );
      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  function renderExperience() {
    var grid = document.getElementById("experience-grid");
    if (!grid) return;
    grid.textContent = "";

    expData.forEach(function (item, idx) {
      var card = createEl("article", "exp-card");
      card.setAttribute("data-reveal", idx % 2 === 0 ? "left" : "right");
      card.style.setProperty("--reveal-delay", (idx % 2) * 90 + "ms");
      var top = createEl("div", "card-badge-row");
      top.appendChild(
        createEl("span", "cert-seal", pickLang(item.typeId, item.typeEn))
      );
      top.appendChild(
        createEl(
          "span",
          "year-badge-gold mono",
          pickLang(item.periodId, item.periodEn)
        )
      );
      card.appendChild(top);

      card.appendChild(createEl("h3", "exp-org", item.organization));
      card.appendChild(
        createEl("p", "exp-role", pickLang(item.roleId, item.roleEn))
      );
      card.appendChild(
        createEl("p", "exp-summary", pickLang(item.summaryId, item.summaryEn))
      );
      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  function initScrollEffects() {
    var bar = document.getElementById("scroll-progress-bar");
    var frame = document.getElementById("hero-frame");

    function updateProgress() {
      if (!bar) return;
      var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      var ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }

    window.addEventListener("scroll", updateProgress, { passive: true });
    updateProgress();

    if (frame) {
      frame.addEventListener("pointermove", function (event) {
        if (isMotionPaused()) return;
        var rect = frame.getBoundingClientRect();
        var dx = (event.clientX - rect.left) / rect.width - 0.5;
        var dy = (event.clientY - rect.top) / rect.height - 0.5;
        frame.style.transform =
          "perspective(720px) rotateY(" +
          (dx * 5).toFixed(2) +
          "deg) rotateX(" +
          (-dy * 5).toFixed(2) +
          "deg)";
      });

      frame.addEventListener("pointerleave", function () {
        frame.style.transform = "";
      });
    }
  }

  function initMobileNav() {
    var toggle = document.getElementById("menu-toggle");
    var drawer = document.getElementById("mobile-drawer");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      toggle.setAttribute("aria-expanded", String(open));
      drawer.hidden = !open;
    }

    toggle.addEventListener("click", function () {
      var isOpen = toggle.getAttribute("aria-expanded") === "true";
      setOpen(!isOpen);
    });

    drawer.addEventListener("click", function (event) {
      if (event.target.closest("a[href]") || event.target.closest("[data-preview-pdf]")) {
        setOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !drawer.hidden) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function initMarquee() {
    var primary = document.getElementById("marquee-primary");
    var clone = document.getElementById("marquee-clone");
    if (!primary || !clone) return;

    var picks = state.projects.slice(0, 8).concat(state.projects.slice(-4));

    function fillContainer(container, interactive) {
      container.textContent = "";
      picks.forEach(function (proj) {
        var btn = createEl("button", "marquee-item");
        btn.type = "button";
        if (interactive) {
          btn.setAttribute("data-open-project", proj.id);
          btn.setAttribute("aria-label", proj.title);
        } else {
          btn.tabIndex = -1;
          btn.setAttribute("aria-hidden", "true");
        }
        btn.appendChild(createEl("span", "marquee-year", String(proj.year)));
        btn.appendChild(createEl("span", "", proj.title));
        container.appendChild(btn);
      });
    }

    fillContainer(primary, true);
    fillContainer(clone, false);
  }

  function restartReelProgress() {
    var bar = document.getElementById("reel-progress-bar");
    if (!bar) return;
    bar.classList.remove("is-running");
    if (isMotionPaused()) return;
    void bar.offsetWidth;
    bar.classList.add("is-running");
  }

  function renderReelSlide(idx, direction) {
    var prevIdx = state.reelIndex;
    state.reelIndex = (idx + REEL_IDS.length) % REEL_IDS.length;
    var projectId = REEL_IDS[state.reelIndex];
    var project =
      state.projects.find(function (p) {
        return p.id === projectId;
      }) || state.projects[0];
    if (!project) return;

    var spreadBody = document.getElementById("spread-body");
    if (spreadBody && !isMotionPaused() && direction) {
      spreadBody.classList.remove("slide-in-next", "slide-in-prev");
      void spreadBody.offsetWidth;
      spreadBody.classList.add(
        direction === "prev" ? "slide-in-prev" : "slide-in-next"
      );
    }

    for (var i = 0; i < REEL_IDS.length; i++) {
      var sc = document.getElementById("scene-" + i);
      if (sc) {
        var active = i === state.reelIndex;
        sc.hidden = !active;
        sc.classList.toggle("is-active", active);
      }
    }

    document.querySelectorAll("[data-reel-index]").forEach(function (dot) {
      var dIdx = Number(dot.getAttribute("data-reel-index"));
      dot.setAttribute("aria-pressed", String(dIdx === state.reelIndex));
    });

    document.getElementById("reel-title").textContent = project.title;
    document.getElementById("reel-subtitle").textContent = pickLang(
      project.subtitle || project.category,
      project.subtitleEn || translateCategory(project.category)
    );
    document.getElementById("reel-year").textContent = String(project.year);
    document.getElementById("reel-role").textContent = pickLang(
      project.role || "Developer",
      project.roleEn || project.role || "Developer"
    );
    document.getElementById("reel-stack").textContent = (
      project.stack || []
    ).join(" / ");

    var pubUrl = project.demoUrl || project.githubUrl || "";
    var pubTextEl = document.getElementById("reel-pub-text");
    pubTextEl.textContent = pubUrl
      ? pubUrl.replace(/^https?:\/\//, "")
      : "- (Internal / Group Capstone)";

    document.getElementById("reel-summary").textContent = pickLang(
      project.summary,
      project.summaryEn
    );

    var detailBtn = document.getElementById("reel-detail-btn");
    detailBtn.setAttribute("data-open-project", project.id);

    var extLink = document.getElementById("reel-external-link");
    if (pubUrl) {
      extLink.hidden = false;
      extLink.href = pubUrl;
    } else {
      extLink.hidden = true;
    }

    if (prevIdx !== state.reelIndex || direction) {
      restartReelProgress();
    }
  }

  function stopReelAuto() {
    if (reelTimer) {
      clearInterval(reelTimer);
      reelTimer = null;
    }
    var bar = document.getElementById("reel-progress-bar");
    if (bar) bar.classList.remove("is-running");
  }

  function startReelAuto() {
    stopReelAuto();
    if (isMotionPaused()) return;
    restartReelProgress();
    reelTimer = setInterval(function () {
      renderReelSlide(state.reelIndex + 1, "next");
    }, 3000);
  }

  function initShowreel() {
    var prevBtn = document.getElementById("reel-prev");
    var nextBtn = document.getElementById("reel-next");
    var deck = document.querySelector(".spread-card");

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        renderReelSlide(state.reelIndex - 1, "prev");
        startReelAuto();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        renderReelSlide(state.reelIndex + 1, "next");
        startReelAuto();
      });
    }

    document.querySelectorAll("[data-reel-index]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        var targetIdx = Number(tab.getAttribute("data-reel-index"));
        var dir = targetIdx < state.reelIndex ? "prev" : "next";
        renderReelSlide(targetIdx, dir);
        startReelAuto();
      });
    });

    if (deck) {
      deck.addEventListener("mouseenter", stopReelAuto);
      deck.addEventListener("mouseleave", startReelAuto);
      deck.addEventListener("focusin", stopReelAuto);
      deck.addEventListener("focusout", function (event) {
        if (!deck.contains(event.relatedTarget)) {
          startReelAuto();
        }
      });
    }

    renderReelSlide(0);
    startReelAuto();
  }

  function buildCertPreviewSvg(cert) {
    var palettes = {
      navy: { primary: "#07416B", accent: "#FFC300", paper: "#F8FAFC", sealText: "#07416B" },
      blue: { primary: "#0B5394", accent: "#38BDF8", paper: "#F5F9FF", sealText: "#07416B" },
      red: { primary: "#991B1B", accent: "#FFC300", paper: "#FFFBF5", sealText: "#991B1B" },
      gold: { primary: "#07416B", accent: "#D97706", paper: "#FFFDF5", sealText: "#FFFFFF" }
    };
    var pal = palettes[cert.accent] || palettes.navy;

    var svg = createSvgEl("svg", {
      viewBox: "0 0 360 225",
      class: "card-preview-media",
      role: "img",
      "aria-label": pickLang(cert.title, cert.titleEn)
    });

    svg.appendChild(createSvgEl("rect", { x: "0", y: "0", width: "360", height: "225", fill: pal.primary }));
    svg.appendChild(createSvgEl("rect", { x: "14", y: "14", width: "332", height: "197", rx: "6", fill: pal.paper }));
    svg.appendChild(
      createSvgEl("rect", {
        x: "20",
        y: "20",
        width: "320",
        height: "185",
        rx: "4",
        fill: "none",
        stroke: pal.primary,
        "stroke-width": "1.5"
      })
    );
    svg.appendChild(
      createSvgEl("rect", {
        x: "24",
        y: "24",
        width: "312",
        height: "177",
        rx: "2",
        fill: "none",
        stroke: pal.accent,
        "stroke-width": "1",
        "stroke-dasharray": "4 3"
      })
    );

    svg.appendChild(createSvgEl("rect", { x: "20", y: "20", width: "320", height: "34", rx: "4", fill: pal.primary }));
    svg.appendChild(
      createSvgText(
        {
          x: "34",
          y: "41",
          fill: "#FFFFFF",
          "font-family": "IBM Plex Mono, monospace",
          "font-weight": "700",
          "font-size": "9.5",
          "letter-spacing": "0.08em"
        },
        trimPreviewLabel(cert.badgeText + " / " + cert.orgSub, 34).toUpperCase()
      )
    );

    svg.appendChild(
      createSvgText(
        {
          x: "180",
          y: "74",
          "text-anchor": "middle",
          fill: "#64748B",
          "font-family": "IBM Plex Mono, monospace",
          "font-weight": "600",
          "font-size": "8.2",
          "letter-spacing": "0.14em"
        },
        state.lang === "en" ? "CERTIFICATE OF CREDENTIAL" : "SERTIFIKAT KOMPETENSI & KREDENSIAL"
      )
    );

    svg.appendChild(
      createSvgText(
        {
          x: "180",
          y: "98",
          "text-anchor": "middle",
          fill: pal.primary,
          "font-family": "Plus Jakarta Sans, sans-serif",
          "font-weight": "800",
          "font-size": "13"
        },
        "RAJA HAFIZA RAMANDA PUTRA"
      )
    );

    svg.appendChild(
      createSvgEl("line", {
        x1: "76",
        y1: "107",
        x2: "284",
        y2: "107",
        stroke: pal.accent,
        "stroke-width": "1.6"
      })
    );

    svg.appendChild(
      createSvgText(
        {
          x: "180",
          y: "128",
          "text-anchor": "middle",
          fill: "#0F172A",
          "font-family": "Plus Jakarta Sans, sans-serif",
          "font-weight": "700",
          "font-size": "10.5"
        },
        trimPreviewLabel(pickLang(cert.title, cert.titleEn), 42)
      )
    );

    svg.appendChild(
      createSvgText(
        {
          x: "180",
          y: "145",
          "text-anchor": "middle",
          fill: "#475569",
          "font-family": "Plus Jakarta Sans, sans-serif",
          "font-size": "8.8"
        },
        trimPreviewLabel(cert.issuer, 46)
      )
    );

    svg.appendChild(
      createSvgText(
        {
          x: "36",
          y: "177",
          fill: "#475569",
          "font-family": "IBM Plex Mono, monospace",
          "font-size": "7.5"
        },
        trimPreviewLabel(cert.credentialNo, 32)
      )
    );
    svg.appendChild(
      createSvgText(
        {
          x: "36",
          y: "190",
          fill: pal.primary,
          "font-family": "IBM Plex Mono, monospace",
          "font-weight": "700",
          "font-size": "7.8"
        },
        pickLang(cert.dateLabel, cert.dateLabelEn) + " • " + cert.location
      )
    );

    /* Official Seal Emblem */
    svg.appendChild(createSvgEl("polygon", { points: "294,182 287,204 297,199 303,204", fill: pal.primary }));
    svg.appendChild(createSvgEl("polygon", { points: "308,182 301,204 311,199 317,204", fill: pal.primary }));
    svg.appendChild(createSvgEl("circle", { cx: "301", cy: "173", r: "17", fill: pal.accent, stroke: pal.primary, "stroke-width": "2" }));
    svg.appendChild(createSvgEl("circle", { cx: "301", cy: "173", r: "12.5", fill: "none", stroke: pal.primary, "stroke-width": "1" }));
    svg.appendChild(
      createSvgText(
        {
          x: "301",
          y: "176",
          "text-anchor": "middle",
          fill: pal.sealText,
          "font-family": "IBM Plex Mono, monospace",
          "font-weight": "700",
          "font-size": "7.5"
        },
        String(cert.year)
      )
    );

    return svg;
  }

  function buildCertPreview(cert) {
    var previewBtn = createEl("button", "cert-preview");
    previewBtn.type = "button";
    previewBtn.setAttribute("data-open-cert", cert.id);
    previewBtn.setAttribute(
      "aria-label",
      (state.lang === "en" ? "View certificate " : "Lihat sertifikat ") +
        pickLang(cert.title, cert.titleEn)
    );

    if (cert.thumb) {
      var img = document.createElement("img");
      img.src = cert.thumb;
      img.alt = pickLang(cert.title, cert.titleEn);
      img.className = "card-preview-media";
      img.loading = "lazy";
      img.decoding = "async";
      previewBtn.appendChild(img);
    } else {
      previewBtn.appendChild(buildCertPreviewSvg(cert));
    }

    return previewBtn;
  }

  function renderCertifications() {
    var grid = document.getElementById("certs-grid");
    if (!grid) return;
    grid.textContent = "";

    certs.forEach(function (cert, idx) {
      var card = createEl("article", "cert-card");
      card.setAttribute("data-accent", cert.accent || "navy");
      card.setAttribute("data-reveal", idx % 2 === 0 ? "left" : "right");
      card.style.setProperty("--reveal-delay", (idx % 2) * 90 + "ms");

      card.appendChild(buildCertPreview(cert));

      var body = createEl("div", "cert-body");

      var top = createEl("div", "cert-top");
      top.appendChild(createEl("span", "cert-seal", cert.badgeText));
      top.appendChild(
        createEl(
          "span",
          "year-badge-gold mono",
          pickLang(cert.dateLabel, cert.dateLabelEn)
        )
      );
      body.appendChild(top);

      body.appendChild(
        createEl("h3", "cert-title", pickLang(cert.title, cert.titleEn))
      );
      body.appendChild(
        createEl("p", "cert-issuer", cert.issuer + " / " + cert.orgSub)
      );
      body.appendChild(
        createEl(
          "p",
          "cert-meta mono",
          cert.credentialNo + " (" + cert.location + ")"
        )
      );

      var actions = createEl("div", "card-actions");
      var btn = createEl(
        "button",
        "btn btn-secondary btn-compact",
        t("btnCertDetails")
      );
      btn.type = "button";
      btn.setAttribute("data-open-cert", cert.id);
      actions.appendChild(btn);
      body.appendChild(actions);

      card.appendChild(body);
      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  function getFilteredProjects() {
    var query = state.query.trim().toLowerCase();

    var list = state.projects.filter(function (proj) {
      if (state.year !== "all" && String(proj.year) !== state.year) {
        return false;
      }
      if (state.category !== "all" && proj.category !== state.category) {
        return false;
      }
      if (query) {
        var haystack = [
          proj.title,
          proj.name,
          proj.tagline,
          proj.taglineEn || "",
          proj.subtitle || "",
          proj.role || "",
          proj.category,
          proj.language,
          proj.dateLabel,
          String(proj.year),
          (proj.stack || []).join(" ")
        ]
          .join(" ")
          .toLowerCase();
        if (haystack.indexOf(query) === -1) {
          return false;
        }
      }
      return true;
    });

    list.sort(function (a, b) {
      var ta = new Date(a.pushedAt).getTime();
      var tb = new Date(b.pushedAt).getTime();
      return state.sort === "asc" ? ta - tb : tb - ta;
    });

    return list;
  }

  function syncStatesUI(filteredCount) {
    var loadingEl = document.getElementById("state-loading");
    var errorEl = document.getElementById("state-error");
    var errorMsgEl = document.getElementById("state-error-message");
    var emptyEl = document.getElementById("state-empty");
    var emptyTextEl = document.getElementById("state-empty-text");

    loadingEl.hidden = !state.isLoading;

    if (state.errorMessage) {
      errorEl.hidden = false;
      errorMsgEl.textContent = state.errorMessage;
    } else {
      errorEl.hidden = true;
    }

    if (!state.isLoading && filteredCount === 0) {
      emptyEl.hidden = false;
      emptyTextEl.textContent = state.query
        ? t("emptySearchPrefix") + state.query + '".'
        : t("emptyFilterDefault");
    } else {
      emptyEl.hidden = true;
    }
  }

  function createSvgText(attrs, text) {
    var el = createSvgEl("text", attrs);
    el.textContent = text;
    return el;
  }

  function trimPreviewLabel(str, maxLen) {
    var s = String(str || "").trim();
    return s.length > maxLen ? s.slice(0, maxLen - 1) + "…" : s;
  }

  function buildProjectPreviewSvg(proj) {
    var svg = createSvgEl("svg", {
      viewBox: "0 0 320 180",
      class: "card-preview-media",
      role: "img",
      "aria-label": proj.title
    });

    var motif = proj.motif || "web";
    var shortTitle = trimPreviewLabel(proj.title, 26);
    var primaryTech = trimPreviewLabel(
      (proj.stack && proj.stack[0]) || proj.language || "APP",
      16
    ).toUpperCase();

    if (motif === "enterprise") {
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#07416B" })
      );
      svg.appendChild(
        createSvgEl("path", {
          d: "M0 132 Q 70 108 148 128 T 320 118 L 320 180 L 0 180 Z",
          fill: "#0A558C",
          stroke: "#FFC300",
          "stroke-width": "2"
        })
      );
      svg.appendChild(
        createSvgEl("path", {
          d: "M0 154 Q 90 138 180 152 T 320 144",
          fill: "none",
          stroke: "#FFC300",
          "stroke-width": "1.4",
          opacity: "0.65"
        })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "18", y: "22", width: "86", height: "48", rx: "6", fill: "#FFFFFF" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "26", y: "34", width: "44", height: "6", rx: "3", fill: "#07416B" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "26", y: "48", width: "70", height: "8", rx: "4", fill: "#E2E8F0" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "26", y: "48", width: "52", height: "8", rx: "4", fill: "#FFC300" })
      );

      svg.appendChild(
        createSvgEl("rect", { x: "116", y: "22", width: "86", height: "48", rx: "6", fill: "#FFFFFF" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "124", y: "34", width: "50", height: "6", rx: "3", fill: "#07416B" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "124", y: "48", width: "70", height: "8", rx: "4", fill: "#E2E8F0" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "124", y: "48", width: "60", height: "8", rx: "4", fill: "#2EAE6D" })
      );

      svg.appendChild(
        createSvgEl("rect", { x: "214", y: "22", width: "88", height: "48", rx: "6", fill: "#FFC300" })
      );
      svg.appendChild(
        createSvgText(
          {
            x: "258",
            y: "50",
            "text-anchor": "middle",
            fill: "#07416B",
            "font-family": "IBM Plex Mono, monospace",
            "font-weight": "700",
            "font-size": "9.5"
          },
          primaryTech
        )
      );

      svg.appendChild(
        createSvgEl("rect", { x: "18", y: "84", width: "284", height: "28", rx: "6", fill: "rgba(255,255,255,0.12)", stroke: "rgba(255,255,255,0.28)" })
      );
      svg.appendChild(
        createSvgText(
          {
            x: "28",
            y: "102",
            fill: "#FFFFFF",
            "font-family": "Plus Jakarta Sans, sans-serif",
            "font-weight": "700",
            "font-size": "11"
          },
          shortTitle
        )
      );
      return svg;
    }

    if (motif === "silsilah") {
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#F5F8FB" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "28", fill: "#07416B" })
      );
      svg.appendChild(createSvgEl("circle", { cx: "16", cy: "14", r: "3.5", fill: "#FFC300" }));
      svg.appendChild(createSvgEl("circle", { cx: "28", cy: "14", r: "3.5", fill: "#FF4E17" }));
      svg.appendChild(createSvgEl("circle", { cx: "40", cy: "14", r: "3.5", fill: "#2EAE6D" }));
      svg.appendChild(
        createSvgText(
          {
            x: "54",
            y: "17.5",
            fill: "#FFFFFF",
            "font-family": "IBM Plex Mono, monospace",
            "font-size": "8.5"
          },
          "silsilahraja.my.id"
        )
      );

      svg.appendChild(createSvgEl("line", { x1: "160", y1: "72", x2: "160", y2: "96", stroke: "#07416B", "stroke-width": "2" }));
      svg.appendChild(createSvgEl("line", { x1: "72", y1: "96", x2: "248", y2: "96", stroke: "#07416B", "stroke-width": "2" }));
      svg.appendChild(createSvgEl("line", { x1: "72", y1: "96", x2: "72", y2: "114", stroke: "#07416B", "stroke-width": "2" }));
      svg.appendChild(createSvgEl("line", { x1: "160", y1: "96", x2: "160", y2: "114", stroke: "#07416B", "stroke-width": "2" }));
      svg.appendChild(createSvgEl("line", { x1: "248", y1: "96", x2: "248", y2: "114", stroke: "#07416B", "stroke-width": "2" }));

      svg.appendChild(createSvgEl("rect", { x: "94", y: "44", width: "132", height: "28", rx: "5", fill: "#07416B" }));
      svg.appendChild(
        createSvgText(
          {
            x: "160",
            y: "62",
            "text-anchor": "middle",
            fill: "#FFFFFF",
            "font-family": "Plus Jakarta Sans, sans-serif",
            "font-weight": "700",
            "font-size": "9.5"
          },
          "KESULTANAN RIAU-LINGGA"
        )
      );

      svg.appendChild(createSvgEl("rect", { x: "32", y: "114", width: "80", height: "30", rx: "5", fill: "#FFFFFF", stroke: "#07416B", "stroke-width": "1.6" }));
      svg.appendChild(createSvgEl("rect", { x: "120", y: "114", width: "80", height: "30", rx: "5", fill: "#FFC300", stroke: "#07416B", "stroke-width": "1.6" }));
      svg.appendChild(createSvgEl("rect", { x: "208", y: "114", width: "80", height: "30", rx: "5", fill: "#FFFFFF", stroke: "#07416B", "stroke-width": "1.6" }));
      svg.appendChild(
        createSvgText(
          {
            x: "160",
            y: "132.5",
            "text-anchor": "middle",
            fill: "#07416B",
            "font-family": "Plus Jakarta Sans, sans-serif",
            "font-weight": "800",
            "font-size": "8.5"
          },
          "RAJA HAJI"
        )
      );
      svg.appendChild(
        createSvgText(
          {
            x: "160",
            y: "166",
            "text-anchor": "middle",
            fill: "#475569",
            "font-family": "IBM Plex Mono, monospace",
            "font-size": "8.5"
          },
          "GENEALOGY & KINSHIP / TCPDF"
        )
      );
      return svg;
    }

    if (motif === "stockify") {
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#F5F8FB" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "16", y: "18", width: "130", height: "144", rx: "8", fill: "#FFFFFF", stroke: "#07416B", "stroke-width": "1.5" })
      );
      svg.appendChild(createSvgEl("rect", { x: "26", y: "30", width: "50", height: "38", rx: "5", fill: "#F1F5F9" }));
      svg.appendChild(createSvgEl("rect", { x: "84", y: "30", width: "50", height: "38", rx: "5", fill: "#FEF3C7" }));
      svg.appendChild(createSvgEl("rect", { x: "26", y: "76", width: "50", height: "38", rx: "5", fill: "#E0F2FE" }));
      svg.appendChild(createSvgEl("rect", { x: "84", y: "76", width: "50", height: "38", rx: "5", fill: "#F1F5F9" }));
      svg.appendChild(createSvgEl("rect", { x: "26", y: "126", width: "108", height: "24", rx: "5", fill: "#07416B" }));
      svg.appendChild(
        createSvgText(
          {
            x: "80",
            y: "141.5",
            "text-anchor": "middle",
            fill: "#FFC300",
            "font-family": "Plus Jakarta Sans, sans-serif",
            "font-weight": "700",
            "font-size": "9.5"
          },
          "CHECKOUT POS"
        )
      );

      svg.appendChild(
        createSvgEl("rect", { x: "158", y: "18", width: "146", height: "144", rx: "8", fill: "#07416B" })
      );
      svg.appendChild(
        createSvgText(
          {
            x: "170",
            y: "38",
            fill: "#FFC300",
            "font-family": "IBM Plex Mono, monospace",
            "font-weight": "700",
            "font-size": "9"
          },
          "STOCKIFY ANALYTICS"
        )
      );
      var barHeights = [42, 60, 50, 74, 88];
      var barColors = ["#7C8FA6", "#FFFFFF", "#FFC300", "#FFFFFF", "#2EAE6D"];
      barHeights.forEach(function (h, i) {
        svg.appendChild(
          createSvgEl("rect", {
            x: String(172 + i * 24),
            y: String(146 - h),
            width: "16",
            height: String(h),
            rx: "3",
            fill: barColors[i]
          })
        );
      });
      return svg;
    }

    if (motif === "videoanalyze") {
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#0F172A" })
      );
      svg.appendChild(
        createSvgText(
          {
            x: "18",
            y: "26",
            fill: "#FFC300",
            "font-family": "IBM Plex Mono, monospace",
            "font-weight": "700",
            "font-size": "9"
          },
          "COMPUTER VISION PIPELINE"
        )
      );
      svg.appendChild(
        createSvgEl("rect", { x: "18", y: "38", width: "146", height: "94", rx: "6", fill: "#1E293B", stroke: "#475569" })
      );
      svg.appendChild(
        createSvgEl("circle", { cx: "91", cy: "85", r: "26", fill: "none", stroke: "#FFC300", "stroke-width": "2" })
      );
      svg.appendChild(
        createSvgEl("polygon", { points: "84,74 104,85 84,96", fill: "#FFC300" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "176", y: "38", width: "126", height: "94", rx: "6", fill: "#1E293B", stroke: "#2EAE6D" })
      );
      svg.appendChild(
        createSvgText({ x: "186", y: "60", fill: "#2EAE6D", "font-family": "IBM Plex Mono, monospace", "font-size": "8.5" }, "> extract_frames()")
      );
      svg.appendChild(
        createSvgText({ x: "186", y: "80", fill: "#FFFFFF", "font-family": "IBM Plex Mono, monospace", "font-size": "8.5" }, "> detect_objects()")
      );
      svg.appendChild(
        createSvgText({ x: "186", y: "100", fill: "#FFC300", "font-family": "IBM Plex Mono, monospace", "font-size": "8.5" }, "> export_excel.xlsx")
      );
      svg.appendChild(createSvgEl("rect", { x: "18", y: "148", width: "284", height: "12", rx: "6", fill: "#1E293B" }));
      svg.appendChild(createSvgEl("rect", { x: "18", y: "148", width: "212", height: "12", rx: "6", fill: "#FFC300" }));
      return svg;
    }

    if (motif === "security") {
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#111827" })
      );
      svg.appendChild(
        createSvgText(
          {
            x: "18",
            y: "26",
            fill: "#FFC300",
            "font-family": "IBM Plex Mono, monospace",
            "font-weight": "700",
            "font-size": "8.8"
          },
          "SECURITY / " + primaryTech
        )
      );
      svg.appendChild(
        createSvgEl("line", { x1: "92", y1: "66", x2: "194", y2: "66", stroke: "#FF4E17", "stroke-width": "2.2", "stroke-dasharray": "6 5" })
      );
      svg.appendChild(
        createSvgEl("line", { x1: "92", y1: "126", x2: "242", y2: "126", stroke: "#2EAE6D", "stroke-width": "2.2", "stroke-dasharray": "6 5" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "18", y: "46", width: "86", height: "38", rx: "6", fill: "#1E293B", stroke: "#FF4E17", "stroke-width": "1.6" })
      );
      svg.appendChild(
        createSvgText({ x: "61", y: "68", "text-anchor": "middle", fill: "#FFFFFF", "font-family": "IBM Plex Mono, monospace", "font-size": "8.2" }, "ATTACKER AS")
      );
      svg.appendChild(
        createSvgEl("rect", { x: "184", y: "46", width: "118", height: "38", rx: "6", fill: "#450A0A", stroke: "#FF4E17", "stroke-width": "1.6" })
      );
      svg.appendChild(
        createSvgText({ x: "243", y: "68", "text-anchor": "middle", fill: "#FECACA", "font-family": "IBM Plex Mono, monospace", "font-size": "8.2" }, "RPKI: INVALID")
      );
      svg.appendChild(
        createSvgEl("rect", { x: "18", y: "106", width: "86", height: "38", rx: "6", fill: "#07416B", stroke: "#2EAE6D", "stroke-width": "1.6" })
      );
      svg.appendChild(
        createSvgText({ x: "61", y: "128", "text-anchor": "middle", fill: "#FFFFFF", "font-family": "IBM Plex Mono, monospace", "font-size": "8.2" }, "ORIGIN SITEI")
      );
      svg.appendChild(
        createSvgEl("rect", { x: "184", y: "106", width: "118", height: "38", rx: "6", fill: "#064E3B", stroke: "#2EAE6D", "stroke-width": "1.6" })
      );
      svg.appendChild(
        createSvgText({ x: "243", y: "128", "text-anchor": "middle", fill: "#FFFFFF", "font-family": "IBM Plex Mono, monospace", "font-size": "8.2" }, "ROA VALIDATED")
      );
      return svg;
    }

    if (motif === "batikloka") {
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#FEF3C7" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "42", y: "18", width: "104", height: "144", rx: "14", fill: "#D49B28", stroke: "#07416B", "stroke-width": "3" })
      );
      svg.appendChild(
        createSvgEl("circle", { cx: "94", cy: "78", r: "22", fill: "none", stroke: "#FFFFFF", "stroke-width": "2.4" })
      );
      svg.appendChild(
        createSvgEl("circle", { cx: "94", cy: "78", r: "9", fill: "none", stroke: "#FFFFFF", "stroke-width": "2" })
      );
      svg.appendChild(
        createSvgText({ x: "94", y: "128", "text-anchor": "middle", fill: "#FFFFFF", "font-family": "Plus Jakarta Sans, sans-serif", "font-weight": "800", "font-size": "11" }, "BATIKLOKA")
      );

      svg.appendChild(
        createSvgEl("rect", { x: "174", y: "18", width: "104", height: "144", rx: "14", fill: "#FFFFFF", stroke: "#07416B", "stroke-width": "2.5" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "186", y: "34", width: "80", height: "64", rx: "8", fill: "#07416B" })
      );
      svg.appendChild(
        createSvgEl("circle", { cx: "226", cy: "66", r: "18", fill: "none", stroke: "#FFC300", "stroke-width": "2" })
      );
      svg.appendChild(
        createSvgText({ x: "226", y: "118", "text-anchor": "middle", fill: "#07416B", "font-family": "Plus Jakarta Sans, sans-serif", "font-weight": "700", "font-size": "9.5" }, "Scan Batik ML")
      );
      svg.appendChild(
        createSvgText({ x: "226", y: "136", "text-anchor": "middle", fill: "#475569", "font-family": "IBM Plex Mono, monospace", "font-size": "8" }, "Kotlin MVVM")
      );
      return svg;
    }

    if (motif === "mobile") {
      svg.appendChild(
        createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#07416B" })
      );
      svg.appendChild(
        createSvgEl("circle", { cx: "290", cy: "160", r: "64", fill: "#0A558C" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "42", y: "16", width: "106", height: "148", rx: "16", fill: "#111827" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "48", y: "24", width: "94", height: "132", rx: "11", fill: "#FFFFFF" })
      );
      svg.appendChild(
        createSvgEl("rect", { x: "56", y: "34", width: "78", height: "28", rx: "6", fill: "#07416B" })
      );
      svg.appendChild(
        createSvgText({ x: "95", y: "51", "text-anchor": "middle", fill: "#FFC300", "font-family": "IBM Plex Mono, monospace", "font-weight": "700", "font-size": "8.5" }, primaryTech)
      );
      svg.appendChild(createSvgEl("rect", { x: "56", y: "70", width: "36", height: "34", rx: "5", fill: "#F1F5F9" }));
      svg.appendChild(createSvgEl("rect", { x: "98", y: "70", width: "36", height: "34", rx: "5", fill: "#FEF3C7" }));
      svg.appendChild(createSvgEl("rect", { x: "56", y: "116", width: "78", height: "24", rx: "6", fill: "#FFC300" }));
      svg.appendChild(
        createSvgText({ x: "95", y: "131.5", "text-anchor": "middle", fill: "#07416B", "font-family": "Plus Jakarta Sans, sans-serif", "font-weight": "800", "font-size": "8.5" }, "OPEN APP")
      );

      svg.appendChild(
        createSvgEl("rect", { x: "166", y: "42", width: "134", height: "96", rx: "10", fill: "rgba(255,255,255,0.1)", stroke: "rgba(255,255,255,0.28)" })
      );
      svg.appendChild(
        createSvgText({ x: "178", y: "70", fill: "#FFC300", "font-family": "IBM Plex Mono, monospace", "font-weight": "700", "font-size": "8.5" }, "MOBILE SUITE")
      );
      svg.appendChild(
        createSvgText({ x: "178", y: "94", fill: "#FFFFFF", "font-family": "Plus Jakarta Sans, sans-serif", "font-weight": "700", "font-size": "10.5" }, trimPreviewLabel(proj.title, 18))
      );
      svg.appendChild(
        createSvgEl("rect", { x: "178", y: "110", width: "86", height: "8", rx: "4", fill: "#2EAE6D" })
      );
      return svg;
    }

    /* Default: clean Web / Browser Window Mockup */
    svg.appendChild(
      createSvgEl("rect", { x: "0", y: "0", width: "320", height: "180", fill: "#F5F8FB" })
    );
    svg.appendChild(
      createSvgEl("rect", { x: "18", y: "16", width: "284", height: "148", rx: "8", fill: "#FFFFFF", stroke: "#07416B", "stroke-width": "1.6" })
    );
    svg.appendChild(
      createSvgEl("rect", { x: "18", y: "16", width: "284", height: "24", rx: "8", fill: "#07416B" })
    );
    svg.appendChild(createSvgEl("circle", { cx: "32", cy: "28", r: "3.2", fill: "#FFC300" }));
    svg.appendChild(createSvgEl("circle", { cx: "43", cy: "28", r: "3.2", fill: "#FF4E17" }));
    svg.appendChild(createSvgEl("circle", { cx: "54", cy: "28", r: "3.2", fill: "#2EAE6D" }));
    svg.appendChild(
      createSvgText({ x: "68", y: "31", fill: "#FFFFFF", "font-family": "IBM Plex Mono, monospace", "font-size": "8" }, primaryTech + " / WEB")
    );
    svg.appendChild(
      createSvgEl("rect", { x: "30", y: "52", width: "260", height: "42", rx: "6", fill: "#07416B" })
    );
    svg.appendChild(
      createSvgText(
        {
          x: "42",
          y: "77",
          fill: "#FFC300",
          "font-family": "Plus Jakarta Sans, sans-serif",
          "font-weight": "800",
          "font-size": "11"
        },
        shortTitle
      )
    );
    svg.appendChild(createSvgEl("rect", { x: "30", y: "106", width: "80", height: "44", rx: "5", fill: "#F1F5F9", stroke: "#CBD5E1" }));
    svg.appendChild(createSvgEl("rect", { x: "120", y: "106", width: "80", height: "44", rx: "5", fill: "#FEF3C7", stroke: "#FFC300" }));
    svg.appendChild(createSvgEl("rect", { x: "210", y: "106", width: "80", height: "44", rx: "5", fill: "#E0F2FE", stroke: "#CBD5E1" }));
    return svg;
  }

  function buildCardPreview(proj) {
    var previewBtn = createEl("button", "card-preview");
    previewBtn.type = "button";
    previewBtn.setAttribute("data-open-project", proj.id);
    previewBtn.setAttribute(
      "aria-label",
      (state.lang === "en" ? "View details for " : "Lihat rincian ") + proj.title
    );

    if (proj.thumb) {
      var img = document.createElement("img");
      img.src = proj.thumb;
      img.alt = proj.thumbAlt || proj.title;
      img.className = "card-preview-media";
      img.loading = "lazy";
      img.decoding = "async";
      if (proj.thumbW) img.width = proj.thumbW;
      if (proj.thumbH) img.height = proj.thumbH;
      previewBtn.appendChild(img);
    } else {
      previewBtn.appendChild(buildProjectPreviewSvg(proj));
    }

    var badges = createEl("div", "card-preview-badges");
    if (proj.sourceLabel) {
      badges.appendChild(createEl("span", "card-preview-source mono", proj.sourceLabel));
    }
    badges.appendChild(createEl("span", "year-badge-gold mono", String(proj.year)));
    previewBtn.appendChild(badges);

    return previewBtn;
  }

  function renderArchive() {
    var grid = document.getElementById("archive-grid");
    var statusEl = document.getElementById("archive-status");
    if (!grid || !statusEl) return;

    var filtered = getFilteredProjects();
    syncStatesUI(filtered.length);

    var orderLabel =
      state.sort === "desc" ? t("optSortDesc") : t("optSortAsc");
    statusEl.textContent =
      filtered.length +
      " " +
      t("worksCountSuffix") +
      " / " +
      orderLabel +
      (state.syncNote ? " / " + state.syncNote : "");

    grid.textContent = "";

    filtered.forEach(function (proj, idx) {
      var card = createEl("article", "motion-card");
      card.setAttribute("data-reveal", "");
      card.style.setProperty("--reveal-delay", (idx % 3) * 80 + "ms");
      card.appendChild(buildCardPreview(proj));

      var body = createEl("div", "card-body");

      var headGroup = createEl("div");
      headGroup.appendChild(createEl("h3", "card-title", proj.title));
      headGroup.appendChild(
        createEl(
          "p",
          "card-tagline",
          pickLang(proj.tagline, proj.taglineEn)
        )
      );
      body.appendChild(headGroup);

      var meta = createEl("div", "card-meta-line mono");
      meta.appendChild(
        createEl("span", "", pickLang(proj.dateLabel, proj.dateLabelEn))
      );
      meta.appendChild(
        createEl("span", "", "/ " + translateCategory(proj.category))
      );
      body.appendChild(meta);

      var stackWrap = createEl("div", "stack-pills");
      var stacks = proj.stack || [];
      stacks.slice(0, 3).forEach(function (tech) {
        stackWrap.appendChild(createEl("span", "stack-pill", tech));
      });
      if (stacks.length > 3) {
        stackWrap.appendChild(
          createEl("span", "stack-pill", "+" + (stacks.length - 3))
        );
      }
      body.appendChild(stackWrap);

      var actions = createEl("div", "card-actions");
      var detailBtn = createEl(
        "button",
        "btn btn-primary btn-compact",
        t("btnDetails")
      );
      detailBtn.type = "button";
      detailBtn.setAttribute("data-open-project", proj.id);
      actions.appendChild(detailBtn);

      if (proj.githubUrl) {
        var repoLink = createEl(
          "a",
          "btn btn-secondary btn-compact",
          "GitHub"
        );
        repoLink.href = proj.githubUrl;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        actions.appendChild(repoLink);
      } else if (proj.demoUrl) {
        var demoLink = createEl(
          "a",
          "btn btn-secondary btn-compact",
          t("btnPub")
        );
        demoLink.href = proj.demoUrl;
        demoLink.target = "_blank";
        demoLink.rel = "noopener noreferrer";
        actions.appendChild(demoLink);
      }

      body.appendChild(actions);
      card.appendChild(body);
      grid.appendChild(card);
    });
    observeReveals(grid);
  }

  function populateModalAndOpen(data, triggerEl) {
    var modal = document.getElementById("project-modal");
    var closeBtn = document.getElementById("modal-close-btn");
    if (!modal || !data) return;

    lastTriggerEl = triggerEl || document.activeElement;

    document.getElementById("modal-year-meta").textContent = data.metaPill;
    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-slug").textContent = data.slugLine;
    document.getElementById("modal-summary").textContent = data.summary;
    document.getElementById("modal-category").textContent = data.category;
    document.getElementById("modal-role").textContent = data.role;
    document.getElementById("modal-stack").textContent = data.stackText;
    document.getElementById("modal-pushed").textContent = data.updatedText;

    var highlightsList = document.getElementById("modal-highlights");
    highlightsList.textContent = "";
    (data.highlights || []).forEach(function (item) {
      var li = createEl("li", "", item);
      highlightsList.appendChild(li);
    });

    var actions = document.getElementById("modal-actions");
    actions.textContent = "";
    if (data.githubUrl) {
      var ghBtn = createEl("a", "btn btn-primary", t("modalOpenRepo"));
      ghBtn.href = data.githubUrl;
      ghBtn.target = "_blank";
      ghBtn.rel = "noopener noreferrer";
      actions.appendChild(ghBtn);
    }
    if (data.demoUrl) {
      var demoBtn = createEl("a", "btn btn-secondary", t("modalOpenPub"));
      demoBtn.href = data.demoUrl;
      demoBtn.target = "_blank";
      demoBtn.rel = "noopener noreferrer";
      actions.appendChild(demoBtn);
    }

    if (typeof modal.showModal === "function") {
      modal.showModal();
      closeBtn.focus();
    } else {
      modal.setAttribute("open", "true");
      closeBtn.focus();
    }
  }

  function openProjectModal(projectId, triggerEl) {
    var proj = state.projects.find(function (p) {
      return p.id === projectId;
    });
    if (!proj) return;

    populateModalAndOpen(
      {
        metaPill:
          String(proj.year) +
          " / " +
          pickLang(proj.dateLabel, proj.dateLabelEn),
        title: proj.title,
        slugLine:
          proj.name +
          (proj.subtitle
            ? " / " + pickLang(proj.subtitle, proj.subtitleEn)
            : ""),
        summary: pickLang(proj.summary, proj.summaryEn),
        category: translateCategory(proj.category),
        role: pickLang(proj.role || "Developer", proj.roleEn || proj.role),
        stackText: (proj.stack || []).join(" / ") || proj.language,
        updatedText: formatDateLocale(proj.pushedAt),
        highlights: pickLang(proj.highlights, proj.highlightsEn),
        githubUrl: proj.githubUrl,
        demoUrl: proj.demoUrl
      },
      triggerEl
    );
  }

  function openCertModal(certId, triggerEl) {
    var cert = certs.find(function (c) {
      return c.id === certId;
    });
    if (!cert) return;

    populateModalAndOpen(
      {
        metaPill:
          cert.badgeText + " / " + pickLang(cert.dateLabel, cert.dateLabelEn),
        title: pickLang(cert.title, cert.titleEn),
        slugLine: cert.issuer + " / " + cert.orgSub,
        summary:
          state.lang === "en"
            ? "Official credential in " +
              pickLang(cert.field, cert.fieldEn) +
              " awarded to Raja Hafiza Ramanda Putra."
            : "Kredensial resmi bidang " +
              pickLang(cert.field, cert.fieldEn) +
              " yang diterbitkan untuk Raja Hafiza Ramanda Putra.",
        category:
          state.lang === "en"
            ? "Professional Certification"
            : "Sertifikasi Profesional",
        role:
          state.lang === "en" ? "Credential Holder" : "Pemegang Sertifikat",
        stackText: pickLang(cert.field, cert.fieldEn),
        updatedText:
          pickLang(cert.dateLabel, cert.dateLabelEn) +
          " (" +
          cert.location +
          ")",
        highlights: [
          "No: " + cert.credentialNo,
          "Ref: " + cert.regNo,
          (state.lang === "en" ? "Status: " : "Status: ") +
            pickLang(cert.validity, cert.validityEn)
        ],
        githubUrl: null,
        demoUrl: null
      },
      triggerEl
    );
  }

  function initModal() {
    var modal = document.getElementById("project-modal");
    var closeBtn = document.getElementById("modal-close-btn");
    if (!modal || !closeBtn) return;

    function closeModal() {
      if (typeof modal.close === "function") {
        if (modal.open) modal.close();
      } else {
        modal.removeAttribute("open");
      }
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    }

    document.addEventListener("click", function (event) {
      var projTrigger = event.target.closest("[data-open-project]");
      if (projTrigger) {
        openProjectModal(
          projTrigger.getAttribute("data-open-project"),
          projTrigger
        );
        return;
      }
      var certTrigger = event.target.closest("[data-open-cert]");
      if (certTrigger) {
        openCertModal(certTrigger.getAttribute("data-open-cert"), certTrigger);
      }
    });

    closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    modal.addEventListener("close", function () {
      if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
        lastTriggerEl.focus();
      }
    });

    modal.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key === "Tab") {
        var focusable = modal.querySelectorAll(
          'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusable.length) return;
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  function mapRepoToProject(repo) {
    var langs = repo.language ? [repo.language] : ["Repository"];
    var desc =
      repo.description && repo.description.trim()
        ? repo.description.trim()
        : "Public GitHub Repository (" + langs[0] + ").";
    var dt = new Date(repo.pushed_at);
    return {
      id: repo.name,
      name: repo.name,
      title: repo.name,
      subtitle: "Repositori GitHub",
      subtitleEn: "GitHub Repository",
      role: "Repository Author",
      roleEn: "Repository Author",
      tagline: desc.length > 64 ? desc.slice(0, 61) + "..." : desc,
      taglineEn: desc.length > 64 ? desc.slice(0, 61) + "..." : desc,
      year: dt.getUTCFullYear(),
      pushedAt: repo.pushed_at,
      createdAt: repo.created_at,
      dateLabel: formatDateLocale(repo.pushed_at, "id"),
      dateLabelEn: formatDateLocale(repo.pushed_at, "en"),
      category: "Website & Enterprise",
      motif: "web",
      language: repo.language || "Repository",
      stack: langs,
      summary: desc,
      summaryEn: desc,
      highlights: ["Synced directly from GitHub API."],
      highlightsEn: ["Synced directly from GitHub API."],
      githubUrl: repo.html_url,
      demoUrl: repo.homepage || null,
      featured: false,
      sourceLabel: "Live GitHub"
    };
  }

  async function syncFromGitHub() {
    var syncBtn = document.getElementById("sync-github-btn");
    state.isLoading = true;
    state.errorMessage = "";
    if (syncBtn) syncBtn.disabled = true;
    renderArchive();

    try {
      var res = await fetch(
        "https://api.github.com/users/ramandaputra/repos?per_page=100&sort=pushed",
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!res.ok) {
        throw new Error(
          res.status === 403
            ? state.lang === "en"
              ? "GitHub API rate limit reached (HTTP 403). Verified local archive remains active."
              : "Batas akses GitHub API tercapai sementara (HTTP 403). Arsip terverifikasi tersimpan tetap aktif."
            : "HTTP " + res.status
        );
      }

      var repos = await res.json();
      if (!Array.isArray(repos)) {
        throw new Error("Invalid API format");
      }

      var curatedMap = {};
      baseProjects.forEach(function (p) {
        curatedMap[p.name.toLowerCase()] = p;
      });

      var merged = [];
      var seen = {};

      repos.forEach(function (repo) {
        var key = String(repo.name || "").toLowerCase();
        if (!key || EXCLUDED_SLUGS[key]) return;
        seen[key] = true;

        var existing = curatedMap[key];
        if (existing) {
          var pushed = repo.pushed_at || existing.pushedAt;
          merged.push(
            Object.assign({}, existing, {
              pushedAt: pushed,
              dateLabel: formatDateLocale(pushed, "id"),
              dateLabelEn: formatDateLocale(pushed, "en"),
              year: repo.pushed_at
                ? new Date(repo.pushed_at).getUTCFullYear()
                : existing.year
            })
          );
        } else {
          merged.push(mapRepoToProject(repo));
        }
      });

      baseProjects.forEach(function (p) {
        if (!seen[p.name.toLowerCase()]) {
          merged.push(p);
        }
      });

      state.projects = merged;
      state.syncNote =
        state.lang === "en" ? "Live GitHub Synced" : "Sinkron GitHub Aktif";
    } catch (err) {
      state.errorMessage =
        err && err.message
          ? err.message
          : "GitHub API unavailable. Showing stored archive.";
    } finally {
      state.isLoading = false;
      if (syncBtn) syncBtn.disabled = false;
      renderArchive();
    }
  }

  function resetAllFilters() {
    state.year = "all";
    state.category = "all";
    state.sort = "desc";
    state.query = "";

    document.getElementById("archive-search").value = "";
    document.getElementById("category-filter").value = "all";
    document.getElementById("sort-order").value = "desc";
    document.querySelectorAll("[data-year-filter]").forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        String(btn.getAttribute("data-year-filter") === "all")
      );
    });

    renderArchive();
  }

  function initArchiveControls() {
    var searchEl = document.getElementById("archive-search");
    var categoryEl = document.getElementById("category-filter");
    var sortEl = document.getElementById("sort-order");
    var syncBtn = document.getElementById("sync-github-btn");
    var resetBtn = document.getElementById("reset-filters-btn");
    var retryBtn = document.getElementById("retry-sync-btn");
    var dismissBtn = document.getElementById("dismiss-error-btn");

    searchEl.addEventListener("input", function (event) {
      state.query = event.target.value;
      renderArchive();
    });

    categoryEl.addEventListener("change", function (event) {
      state.category = event.target.value;
      renderArchive();
    });

    sortEl.addEventListener("change", function (event) {
      state.sort = event.target.value;
      renderArchive();
    });

    document.querySelectorAll("[data-year-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.year = btn.getAttribute("data-year-filter");
        document.querySelectorAll("[data-year-filter]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        renderArchive();
      });
    });

    syncBtn.addEventListener("click", syncFromGitHub);
    retryBtn.addEventListener("click", syncFromGitHub);
    resetBtn.addEventListener("click", resetAllFilters);
    dismissBtn.addEventListener("click", function () {
      state.errorMessage = "";
      renderArchive();
    });

    renderArchive();
  }

  function initContactActions() {
    var copyBtn = document.getElementById("copy-email-btn");
    var copyStatus = document.getElementById("copy-email-status");
    var targetEmail = profile.email || "rajahafizputra@gmail.com";

    if (copyBtn && copyStatus) {
      copyBtn.addEventListener("click", async function () {
        function fallbackCopy(text) {
          var tmp = document.createElement("textarea");
          tmp.value = text;
          tmp.setAttribute("readonly", "");
          tmp.style.position = "fixed";
          tmp.style.opacity = "0";
          document.body.appendChild(tmp);
          tmp.select();
          var ok = document.execCommand("copy");
          tmp.remove();
          return ok;
        }
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(targetEmail);
            copyStatus.textContent = t("copiedPrefix") + targetEmail;
            return;
          }
          copyStatus.textContent = fallbackCopy(targetEmail)
            ? t("copiedPrefix") + targetEmail
            : "Email: " + targetEmail;
        } catch (_err) {
          copyStatus.textContent = fallbackCopy(targetEmail)
            ? t("copiedPrefix") + targetEmail
            : "Email: " + targetEmail;
        }
      });
    }

    var form = document.getElementById("contact-form");
    if (!form) return;

    form.addEventListener("submit", async function (event) {
      event.preventDefault();
      var fields = [
        {
          id: "contact-name",
          errId: "contact-name-error",
          label: t("formNameLabel"),
          validate: function (val) {
            return val.trim().length >= 2 ? "" : t("errName");
          }
        },
        {
          id: "contact-email",
          errId: "contact-email-error",
          label: t("formEmailLabel"),
          validate: function (val) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
              ? ""
              : t("errEmail");
          }
        },
        {
          id: "contact-subject",
          errId: "contact-subject-error",
          label: t("formSubjectLabel"),
          validate: function (val) {
            return val.trim().length >= 3 ? "" : t("errSubject");
          }
        },
        {
          id: "contact-message",
          errId: "contact-message-error",
          label: t("formMessageLabel"),
          validate: function (val) {
            return val.trim().length >= 10 ? "" : t("errMessage");
          }
        }
      ];

      var summaryEl = document.getElementById("form-error-summary");
      var successEl = document.getElementById("form-success");
      successEl.hidden = true;
      var errors = [];

      fields.forEach(function (f) {
        var input = document.getElementById(f.id);
        var errBox = document.getElementById(f.errId);
        var msg = f.validate(input.value);

        if (msg) {
          input.setAttribute("aria-invalid", "true");
          errBox.textContent = msg;
          errBox.hidden = false;
          errors.push({ id: f.id, label: f.label, msg: msg });
        } else {
          input.removeAttribute("aria-invalid");
          errBox.textContent = "";
          errBox.hidden = true;
        }
      });

      if (errors.length > 0) {
        summaryEl.textContent = "";
        summaryEl.appendChild(createEl("strong", "", t("errSummaryLead")));
        var list = createEl("ul");
        errors.forEach(function (err) {
          var li = createEl("li");
          var a = createEl("a", "", err.label + ": " + err.msg);
          a.href = "#" + err.id;
          a.addEventListener("click", function (e) {
            e.preventDefault();
            document.getElementById(err.id).focus();
          });
          li.appendChild(a);
          list.appendChild(li);
        });
        summaryEl.appendChild(list);
        summaryEl.hidden = false;
        summaryEl.focus();
        return;
      }

      summaryEl.hidden = true;
      summaryEl.textContent = "";

      var senderName = document.getElementById("contact-name").value.trim();
      var senderEmail = document.getElementById("contact-email").value.trim();
      var subject = document.getElementById("contact-subject").value.trim();
      var message = document.getElementById("contact-message").value.trim();
      var honeyInput = form.querySelector('input[name="_honey"]');
      var submitBtn = document.getElementById("contact-submit-btn") || form.querySelector('button[type="submit"]');

      if (honeyInput && honeyInput.value) {
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = t("formSendingBtn");
      }

      try {
        var res = await fetch(
          "https://formsubmit.co/ajax/" + encodeURIComponent(targetEmail),
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json"
            },
            body: JSON.stringify({
              name: senderName,
              email: senderEmail,
              _subject: "[Portofolio] " + subject,
              message: message,
              _template: "table",
              _captcha: "false"
            })
          }
        );

        var data = await res.json().catch(function () {
          return {};
        });

        if (!res.ok || data.success === "false" || data.success === false) {
          throw new Error(data.message || "HTTP " + res.status);
        }

        successEl.textContent = t("formSuccessMsg");
        successEl.hidden = false;
        form.reset();
      } catch (_err) {
        var mailtoHref =
          "mailto:" +
          encodeURIComponent(targetEmail) +
          "?subject=" +
          encodeURIComponent("[Portofolio] " + subject) +
          "&body=" +
          encodeURIComponent(
            "From: " + senderName + " (" + senderEmail + ")\n\n" + message
          );

        summaryEl.textContent = "";
        summaryEl.appendChild(createEl("strong", "", t("formSendError") + " "));
        var fallbackLink = createEl("a", "", targetEmail);
        fallbackLink.href = mailtoHref;
        summaryEl.appendChild(fallbackLink);
        summaryEl.hidden = false;
        summaryEl.focus();
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = t("formSubmitBtn");
        }
      }
    });
  }

  /* Landscape 16:9 Presentation PDF Generator (Matching Landing Page Fonts & Layout) */
  var pdfFontCache = null;
  var pdfFontPromise = null;
  var pdfImageCache = {};

  var PDF_FONT_FILES = [
    { file: "Anton-Regular.ttf", family: "Anton", style: "normal" },
    { file: "PlusJakartaSans-Medium.ttf", family: "PlusJakartaSans", style: "normal" },
    { file: "PlusJakartaSans-Bold.ttf", family: "PlusJakartaSans", style: "bold" },
    { file: "IBMPlexMono-Regular.ttf", family: "IBMPlexMono", style: "normal" },
    { file: "IBMPlexMono-SemiBold.ttf", family: "IBMPlexMono", style: "bold" }
  ];

  function arrayBufferToBase64(buffer) {
    var bytes = new Uint8Array(buffer);
    var chunkSize = 8192;
    var binary = "";
    for (var i = 0; i < bytes.length; i += chunkSize) {
      var sub = bytes.subarray(i, i + chunkSize);
      binary += String.fromCharCode.apply(null, sub);
    }
    return btoa(binary);
  }

  function ensurePdfFontsLoaded() {
    if (pdfFontCache) return Promise.resolve(pdfFontCache);
    if (pdfFontPromise) return pdfFontPromise;

    pdfFontPromise = Promise.all(
      PDF_FONT_FILES.map(function (entry) {
        return fetch("assets/fonts/" + entry.file)
          .then(function (res) {
            if (!res.ok) throw new Error("Font fetch failed: " + entry.file);
            return res.arrayBuffer();
          })
          .then(function (buf) {
            return {
              file: entry.file,
              family: entry.family,
              style: entry.style,
              base64: arrayBufferToBase64(buf)
            };
          });
      })
    )
      .then(function (loaded) {
        pdfFontCache = loaded;
        return loaded;
      })
      .catch(function () {
        pdfFontPromise = null;
        return null;
      });

    return pdfFontPromise;
  }

  function registerPdfFonts(doc) {
    if (!pdfFontCache || !pdfFontCache.length) {
      return { display: "helvetica", sans: "helvetica", mono: "courier", custom: false };
    }
    try {
      pdfFontCache.forEach(function (f) {
        doc.addFileToVFS(f.file, f.base64);
        doc.addFont(f.file, f.family, f.style);
      });
      return {
        display: "Anton",
        sans: "PlusJakartaSans",
        mono: "IBMPlexMono",
        custom: true
      };
    } catch (_err) {
      return { display: "helvetica", sans: "helvetica", mono: "courier", custom: false };
    }
  }

  function loadImageToJpegDataUrl(src, targetW, targetH) {
    if (!src) return Promise.resolve(null);
    if (pdfImageCache[src]) return Promise.resolve(pdfImageCache[src]);

    return new Promise(function (resolve) {
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () {
        try {
          var w = targetW || 640;
          var h = targetH || 360;
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);

          var srcRatio = img.naturalWidth / (img.naturalHeight || 1);
          var dstRatio = w / h;
          var sx = 0;
          var sy = 0;
          var sw = img.naturalWidth;
          var sh = img.naturalHeight;
          if (srcRatio > dstRatio) {
            sw = img.naturalHeight * dstRatio;
            sx = (img.naturalWidth - sw) / 2;
          } else {
            sh = img.naturalWidth / dstRatio;
            sy = (img.naturalHeight - sh) / 2;
          }
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
          var dataUrl = canvas.toDataURL("image/jpeg", 0.88);
          pdfImageCache[src] = dataUrl;
          resolve(dataUrl);
        } catch (_err) {
          resolve(null);
        }
      };
      img.onerror = function () {
        resolve(null);
      };
      img.src = src;
    });
  }

  function ensurePdfImagesLoaded() {
    var urls = [];
    REEL_IDS.forEach(function (id) {
      var p = state.projects.find(function (item) {
        return item.id === id;
      });
      if (p && p.thumb && urls.indexOf(p.thumb) === -1) {
        urls.push(p.thumb);
      }
    });
    certs.forEach(function (c) {
      if (c && c.thumb && urls.indexOf(c.thumb) === -1) {
        urls.push(c.thumb);
      }
    });
    return Promise.all(
      urls.map(function (u) {
        return loadImageToJpegDataUrl(u, 640, 360);
      })
    );
  }

  function portraitToDataUrl() {
    try {
      var img = document.querySelector(".hero-portrait-img");
      if (!img || !img.complete || img.naturalWidth === 0) return null;
      var targetSize = Math.min(720, img.naturalWidth);
      var canvas = document.createElement("canvas");
      canvas.width = targetSize;
      canvas.height = targetSize;
      var ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, targetSize, targetSize);
      return canvas.toDataURL("image/png");
    } catch (_err) {
      return null;
    }
  }

  function drawPdfGridAndAccents(doc, pageNum, totalPages, isCoverOrEnd, fonts) {
    var f = fonts || { display: "helvetica", sans: "helvetica", mono: "courier" };
    doc.setFillColor(255, 255, 255);
    doc.rect(0, 0, 297, 167, "F");

    doc.setDrawColor(232, 238, 245);
    doc.setLineWidth(0.2);
    for (var x = 12; x < 297; x += 12) {
      doc.line(x, 0, x, 167);
    }
    for (var y = 12; y < 167; y += 12) {
      doc.line(0, y, 297, y);
    }

    if (!isCoverOrEnd) {
      doc.setFillColor(255, 195, 0);
      doc.circle(292, 5, 24, "F");

      doc.setFillColor(7, 65, 107);
      for (var dx = 0; dx < 5; dx++) {
        for (var dy = 0; dy < 4; dy++) {
          doc.circle(244 + dx * 3.5, 8 + dy * 3.5, 0.7, "F");
        }
      }

      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.35);
      doc.line(14, 154, 283, 154);

      doc.setFont(f.sans, "bold");
      doc.setFontSize(8.5);
      doc.setTextColor(7, 65, 107);
      doc.text("Raja Hafiza Ramanda Putra", 14, 160);

      doc.setFont(f.sans, "normal");
      doc.setTextColor(71, 85, 105);
      doc.text(
        pickLang(
          "Staff TI Perumda Tirta Kepri / Sarjana Teknik Informatika",
          "IT Staff at Perumda Tirta Kepri / Bachelor of Informatics Engineering"
        ),
        106,
        160
      );

      var pageWord = state.lang === "en" ? "Page " : "Hal. ";
      doc.setFont(f.mono, "bold");
      doc.setTextColor(7, 65, 107);
      doc.text(pageWord + pageNum + " / " + totalPages, 283, 160, {
        align: "right"
      });
    }
  }

  function drawNavyPill(doc, x, y, w, h, label, fonts) {
    var f = fonts || { sans: "helvetica" };
    doc.setFillColor(7, 65, 107);
    doc.roundedRect(x, y, w, h, 3, 3, "F");
    doc.setFont(f.sans, "bold");
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text(label, x + w / 2, y + h / 2 + 1.5, { align: "center" });
  }

  function drawPdfSocialIconRow(doc, centerX, y, fonts) {
    var f = fonts || { sans: "helvetica", mono: "courier" };
    var items = [
      { kind: "ig", url: profile.instagramUrl || "https://www.instagram.com/ptrarmnd/" },
      { kind: "in", url: profile.linkedinUrl || "https://www.linkedin.com/in/ramanda-putra-7256912b9/" },
      { kind: "yt", url: profile.youtubeUrl || "https://www.youtube.com/@rafdapproduction6647" },
      { kind: "gh", url: profile.githubUrl || "https://github.com/ramandaputra" }
    ];
    var size = 10.5;
    var gap = 4;
    var totalW = items.length * size + (items.length - 1) * gap;
    var startX = centerX - totalW / 2;

    items.forEach(function (item, idx) {
      var bx = startX + idx * (size + gap);
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.45);
      doc.roundedRect(bx, y, size, size, 2, 2, "FD");

      doc.setDrawColor(7, 65, 107);
      doc.setFillColor(7, 65, 107);
      doc.setLineWidth(0.45);
      var cx = bx + size / 2;
      var cy = y + size / 2;

      if (item.kind === "ig") {
        doc.roundedRect(cx - 2.6, cy - 2.6, 5.2, 5.2, 1.3, 1.3, "S");
        doc.circle(cx, cy, 1.3, "S");
        doc.circle(cx + 1.5, cy - 1.5, 0.35, "F");
      } else if (item.kind === "in") {
        doc.setFont(f.sans, "bold");
        doc.setFontSize(8);
        doc.setTextColor(7, 65, 107);
        doc.text("in", cx, cy + 1.4, { align: "center" });
      } else if (item.kind === "yt") {
        doc.roundedRect(cx - 2.9, cy - 2, 5.8, 4, 1, 1, "S");
        doc.triangle(cx - 0.8, cy - 1, cx - 0.8, cy + 1, cx + 1.3, cy, "F");
      } else {
        doc.setFont(f.mono, "bold");
        doc.setFontSize(7.2);
        doc.setTextColor(7, 65, 107);
        doc.text("GH", cx, cy + 1.3, { align: "center" });
      }

      if (typeof doc.link === "function" && item.url) {
        doc.link(bx, y, size, size, { url: item.url });
      }
    });
  }

  function drawPdfProjectMiniPreview(doc, proj, x, y, w, h, fonts) {
    var f = fonts || { mono: "courier" };
    if (proj && proj.thumb && pdfImageCache[proj.thumb]) {
      try {
        doc.addImage(pdfImageCache[proj.thumb], "JPEG", x, y, w, h);
        doc.setDrawColor(7, 65, 107);
        doc.setLineWidth(0.45);
        doc.rect(x, y, w, h, "S");
        return;
      } catch (_err) {}
    }
    var motif = proj.motif || "web";
    if (motif === "enterprise") {
      doc.setFillColor(7, 65, 107);
      doc.roundedRect(x, y, w, h, 2, 2, "F");
      doc.setFillColor(10, 85, 140);
      doc.rect(x, y + h * 0.62, w, h * 0.38, "F");
      doc.setDrawColor(255, 195, 0);
      doc.setLineWidth(0.5);
      doc.line(x + 2, y + h * 0.62, x + w - 2, y + h * 0.62);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(x + 3, y + 4, 15, 11, 1, 1, "F");
      doc.roundedRect(x + 20, y + 4, 15, 11, 1, 1, "F");
      doc.setFillColor(255, 195, 0);
      doc.roundedRect(x + 37, y + 4, 17, 11, 1, 1, "F");
      doc.setFillColor(255, 195, 0);
      doc.rect(x + 5, y + 11, 9, 2, "F");
      doc.setFillColor(46, 174, 109);
      doc.rect(x + 22, y + 11, 11, 2, "F");
      doc.setFont(f.mono, "bold");
      doc.setFontSize(5.8);
      doc.setTextColor(7, 65, 107);
      doc.text("PORTAL", x + 45.5, y + 10.5, { align: "center" });
    } else if (motif === "silsilah") {
      doc.setFillColor(245, 248, 251);
      doc.setDrawColor(7, 65, 107);
      doc.setLineWidth(0.35);
      doc.roundedRect(x, y, w, h, 2, 2, "FD");
      doc.setFillColor(7, 65, 107);
      doc.rect(x, y, w, 6, "F");
      doc.roundedRect(x + 17, y + 9, 24, 6, 1, 1, "F");
      doc.setDrawColor(7, 65, 107);
      doc.line(x + 29, y + 15, x + 29, y + 21);
      doc.line(x + 12, y + 21, x + 46, y + 21);
      doc.line(x + 12, y + 21, x + 12, y + 25);
      doc.line(x + 29, y + 21, x + 29, y + 25);
      doc.line(x + 46, y + 21, x + 46, y + 25);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(x + 5, y + 25, 14, 7, 1, 1, "FD");
      doc.setFillColor(255, 195, 0);
      doc.roundedRect(x + 22, y + 25, 14, 7, 1, 1, "FD");
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(x + 39, y + 25, 14, 7, 1, 1, "FD");
    } else if (motif === "stockify") {
      doc.setFillColor(245, 248, 251);
      doc.setDrawColor(7, 65, 107);
      doc.setLineWidth(0.35);
      doc.roundedRect(x, y, w, h, 2, 2, "FD");
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(x + 3, y + 3, 24, h - 6, 1.5, 1.5, "FD");
      doc.setFillColor(7, 65, 107);
      doc.roundedRect(x + 30, y + 3, 25, h - 6, 1.5, 1.5, "F");
      var hs = [9, 14, 11, 17, 20];
      hs.forEach(function (bh, bi) {
        if (bi === 2) doc.setFillColor(255, 195, 0);
        else if (bi === 4) doc.setFillColor(46, 174, 109);
        else doc.setFillColor(255, 255, 255);
        doc.rect(x + 32.5 + bi * 4.2, y + h - 5 - bh, 2.8, bh, "F");
      });
    } else if (motif === "videoanalyze") {
      doc.setFillColor(15, 23, 42);
      doc.roundedRect(x, y, w, h, 2, 2, "F");
      doc.setFillColor(30, 41, 59);
      doc.roundedRect(x + 3, y + 5, 26, 20, 1.5, 1.5, "F");
      doc.setDrawColor(255, 195, 0);
      doc.setLineWidth(0.5);
      doc.circle(x + 16, y + 15, 5.5, "S");
      doc.setFillColor(255, 195, 0);
      doc.triangle(x + 14.5, y + 12.8, x + 14.5, y + 17.2, x + 18.5, y + 15, "F");
      doc.setFillColor(30, 41, 59);
      doc.roundedRect(x + 32, y + 5, 23, 20, 1.5, 1.5, "F");
      doc.setFillColor(46, 174, 109);
      doc.rect(x + 35, y + 9, 15, 1.8, "F");
      doc.setFillColor(255, 255, 255);
      doc.rect(x + 35, y + 14, 17, 1.8, "F");
      doc.setFillColor(255, 195, 0);
      doc.rect(x + 35, y + 19, 13, 1.8, "F");
      doc.rect(x + 3, y + 29, 39, 2.5, "F");
    } else if (motif === "security") {
      doc.setFillColor(17, 24, 39);
      doc.roundedRect(x, y, w, h, 2, 2, "F");
      doc.setDrawColor(255, 78, 23);
      doc.setLineWidth(0.5);
      doc.line(x + 21, y + 11, x + 36, y + 11);
      doc.setFillColor(30, 41, 59);
      doc.roundedRect(x + 4, y + 6, 17, 10, 1.2, 1.2, "FD");
      doc.setFillColor(69, 10, 10);
      doc.roundedRect(x + 35, y + 6, 19, 10, 1.2, 1.2, "FD");
      doc.setDrawColor(46, 174, 109);
      doc.line(x + 21, y + 25, x + 36, y + 25);
      doc.setFillColor(7, 65, 107);
      doc.roundedRect(x + 4, y + 20, 17, 10, 1.2, 1.2, "FD");
      doc.setFillColor(6, 78, 59);
      doc.roundedRect(x + 35, y + 20, 19, 10, 1.2, 1.2, "FD");
    } else {
      doc.setFillColor(254, 243, 199);
      doc.setDrawColor(7, 65, 107);
      doc.setLineWidth(0.35);
      doc.roundedRect(x, y, w, h, 2, 2, "FD");
      doc.setFillColor(212, 155, 40);
      doc.roundedRect(x + 7, y + 4, 20, h - 8, 2.5, 2.5, "FD");
      doc.setDrawColor(255, 255, 255);
      doc.circle(x + 17, y + 15, 4.5, "S");
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(7, 65, 107);
      doc.roundedRect(x + 31, y + 4, 20, h - 8, 2.5, 2.5, "FD");
      doc.setFillColor(7, 65, 107);
      doc.roundedRect(x + 34, y + 7, 14, 12, 1.2, 1.2, "F");
      doc.setDrawColor(255, 195, 0);
      doc.circle(x + 41, y + 13, 3.2, "S");
    }
  }

  function drawPdfCertMiniPreview(doc, cert, x, y, w, h, fonts) {
    var f = fonts || { sans: "helvetica", mono: "courier" };
    if (cert && cert.thumb && pdfImageCache[cert.thumb]) {
      try {
        doc.addImage(pdfImageCache[cert.thumb], "JPEG", x, y, w, h);
        doc.setDrawColor(7, 65, 107);
        doc.setLineWidth(0.45);
        doc.rect(x, y, w, h, "S");
        return;
      } catch (_err) {}
    }
    var accentColors = {
      navy: [7, 65, 107],
      blue: [11, 83, 148],
      red: [153, 27, 27],
      gold: [7, 65, 107]
    };
    var sealColors = {
      navy: [255, 195, 0],
      blue: [56, 189, 248],
      red: [255, 195, 0],
      gold: [217, 119, 6]
    };
    var pri = accentColors[cert.accent] || accentColors.navy;
    var acc = sealColors[cert.accent] || sealColors.navy;

    doc.setFillColor(pri[0], pri[1], pri[2]);
    doc.roundedRect(x, y, w, h, 2, 2, "F");
    doc.setFillColor(248, 250, 252);
    doc.roundedRect(x + 2, y + 2, w - 4, h - 4, 1.2, 1.2, "F");
    doc.setDrawColor(pri[0], pri[1], pri[2]);
    doc.setLineWidth(0.35);
    doc.rect(x + 3.2, y + 3.2, w - 6.4, h - 6.4, "S");

    doc.setFillColor(pri[0], pri[1], pri[2]);
    doc.rect(x + 3.2, y + 3.2, w - 6.4, 5.5, "F");
    doc.setFont(f.mono, "bold");
    doc.setFontSize(5);
    doc.setTextColor(255, 255, 255);
    doc.text(cert.badgeText, x + w / 2, y + 6.9, { align: "center" });

    doc.setFontSize(4.4);
    doc.setTextColor(100, 116, 139);
    doc.text("CERTIFICATE", x + w / 2, y + 12.5, { align: "center" });

    doc.setFont(f.sans, "bold");
    doc.setFontSize(5.3);
    doc.setTextColor(pri[0], pri[1], pri[2]);
    doc.text("RAJA HAFIZA R. P.", x + w / 2, y + 17, { align: "center" });

    doc.setDrawColor(acc[0], acc[1], acc[2]);
    doc.setLineWidth(0.4);
    doc.line(x + 8, y + 19, x + w - 8, y + 19);

    doc.setFillColor(203, 213, 225);
    doc.rect(x + 6, y + 22, w - 18, 1.5, "F");
    doc.rect(x + 6, y + 25.5, w - 22, 1.5, "F");

    doc.setFillColor(acc[0], acc[1], acc[2]);
    doc.setDrawColor(pri[0], pri[1], pri[2]);
    doc.setLineWidth(0.35);
    doc.circle(x + w - 8.5, y + h - 8.5, 3.6, "FD");
    doc.setFontSize(4.5);
    doc.setTextColor(pri[0], pri[1], pri[2]);
    doc.text(String(cert.year), x + w - 8.5, y + h - 7.3, { align: "center" });
  }

  function buildPdfDocument() {
    var jsPDF = window.jspdf && window.jspdf.jsPDF;
    if (!jsPDF) return null;

    var doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: [297, 167]
    });
    var fonts = registerPdfFonts(doc);
    var displayStyle = fonts.custom ? "normal" : "bold";

    var sortedAll = state.projects.slice().sort(function (a, b) {
      return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
    });

    var featured = REEL_IDS.map(function (id) {
      return sortedAll.find(function (p) {
        return p.id === id;
      });
    }).filter(Boolean);

    var tableChunks = [];
    for (var i = 0; i < sortedAll.length; i += 13) {
      tableChunks.push(sortedAll.slice(i, i + 13));
    }

    var totalPages =
      1 +
      1 +
      1 +
      Math.ceil(featured.length / 2) +
      tableChunks.length +
      1 +
      1;
    var pageNo = 1;
    var portraitUrl = portraitToDataUrl();

    /* SLIDE 1: COVER (Matching Landing Page Hero) */
    drawPdfGridAndAccents(doc, pageNo, totalPages, true, fonts);

    doc.setFont(fonts.display, displayStyle);
    doc.setFontSize(fonts.custom ? 56 : 48);
    doc.setTextColor(7, 65, 107);
    doc.text("MY", 18, 56);
    doc.text("PORTFOLIO", 18, 78);

    drawNavyPill(doc, 18, 88, 118, 13, "RAJA HAFIZA RAMANDA PUTRA", fonts);

    doc.setFont(fonts.sans, "normal");
    doc.setFontSize(10.2);
    doc.setTextColor(71, 85, 105);
    var coverSub = doc.splitTextToSize(t("heroSub"), 132);
    doc.text(coverSub, 18, 113);

    doc.setFillColor(255, 195, 0);
    doc.circle(228, 74, 44, "F");
    doc.rect(184, 74, 88, 60, "F");

    doc.setFillColor(7, 65, 107);
    for (var pdx = 0; pdx < 5; pdx++) {
      for (var pdy = 0; pdy < 4; pdy++) {
        doc.circle(162 + pdx * 3.5, 42 + pdy * 3.5, 0.7, "F");
      }
    }

    if (portraitUrl) {
      doc.addImage(portraitUrl, "PNG", 174, 26, 108, 108);
    }

    for (var pdx2 = 0; pdx2 < 5; pdx2++) {
      for (var pdy2 = 0; pdy2 < 4; pdy2++) {
        doc.circle(254 + pdx2 * 3.5, 118 + pdy2 * 3.5, 0.7, "F");
      }
    }

    drawPdfSocialIconRow(doc, 228, 142, fonts);

    doc.setFillColor(255, 78, 23);
    doc.circle(278, 22, 2.8, "F");
    doc.setFillColor(46, 174, 109);
    doc.circle(152, 146, 2.8, "F");

    /* SLIDE 2: ABOUT ME & EDUCATION */
    pageNo += 1;
    doc.addPage([297, 167], "landscape");
    drawPdfGridAndAccents(doc, pageNo, totalPages, false, fonts);

    doc.setFont(fonts.display, displayStyle);
    doc.setFontSize(fonts.custom ? 26 : 22);
    doc.setTextColor(7, 65, 107);
    doc.text(t("titleAbout") + " & " + t("titleEdu"), 14, 24);
    drawNavyPill(doc, 14, 29, 88, 9.5, "RAJA HAFIZA RAMANDA PUTRA", fonts);

    doc.setFillColor(255, 255, 255);
    doc.setDrawColor(7, 65, 107);
    doc.setLineWidth(0.5);
    doc.roundedRect(14, 43, 134, 105, 3, 3, "FD");

    doc.setFont(fonts.sans, "bold");
    doc.setFontSize(10.4);
    doc.setTextColor(7, 65, 107);
    var aboutHeadLines = doc.splitTextToSize(
      pickLang(aboutData.headlineId, aboutData.headlineEn),
      122
    );
    doc.text(aboutHeadLines, 20, 51.5);

    doc.setFont(fonts.sans, "normal");
    doc.setFontSize(8.4);
    doc.setTextColor(51, 65, 85);
    var aboutBioLines = doc.splitTextToSize(
      pickLang(aboutData.bioId, aboutData.bioEn),
      122
    );
    doc.text(aboutBioLines.slice(0, 4), 20, 63);

    /* Facts row matching Landing Page (Domisili, Usia auto, Fokus) */
    var ageVal = calculateAge(profile.birthDate || "2004-04-01");
    var ageLabel = pickLang(ageVal + " Tahun", ageVal + " Years Old");
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.line(20, 82, 142, 82);

    doc.setFont(fonts.mono, "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(91, 107, 127);
    doc.text(t("factOriginLabel").toUpperCase(), 20, 86.5);
    doc.text(t("factBirthLabel").toUpperCase(), 73, 86.5);
    doc.text(t("factFocusLabel").toUpperCase(), 98, 86.5);

    doc.setFont(fonts.sans, "bold");
    doc.setFontSize(7.4);
    doc.setTextColor(7, 65, 107);
    doc.text("Tanjungpinang & Pekanbaru", 20, 91);
    doc.text(ageLabel, 73, 91);
    doc.text("Mobile, Web, Security", 98, 91);

    var py = 96;
    (aboutData.pillars || []).forEach(function (pil) {
      doc.setFillColor(245, 248, 251);
      doc.roundedRect(20, py, 122, 10.5, 2, 2, "F");
      doc.setFillColor(255, 195, 0);
      doc.rect(20, py, 2.2, 10.5, "F");
      doc.setFont(fonts.sans, "bold");
      doc.setFontSize(8);
      doc.setTextColor(7, 65, 107);
      doc.text(pickLang(pil.titleId, pil.titleEn), 25, py + 4.3);
      doc.setFont(fonts.sans, "normal");
      doc.setFontSize(7.3);
      doc.setTextColor(71, 85, 105);
      doc.text(pickLang(pil.detailId, pil.detailEn), 25, py + 8.5);
      py += 12.2;
    });

    var ey = 43;
    eduData.forEach(function (edu) {
      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(7, 65, 107);
      doc.roundedRect(154, ey, 129, 32, 3, 3, "FD");
      doc.setFillColor(255, 195, 0);
      doc.rect(154, ey, 129, 2.2, "F");
      doc.roundedRect(158, ey + 5, 34, 6.2, 1.5, 1.5, "F");
      doc.setFont(fonts.mono, "bold");
      doc.setFontSize(7.4);
      doc.setTextColor(7, 65, 107);
      doc.text(pickLang(edu.periodId, edu.periodEn), 175, ey + 9.2, {
        align: "center"
      });

      doc.setFont(fonts.sans, "bold");
      doc.setFontSize(9);
      doc.text(doc.splitTextToSize(edu.institution, 84)[0], 196, ey + 9.2);
      doc.setFont(fonts.sans, "bold");
      doc.setFontSize(8.2);
      doc.setTextColor(15, 23, 42);
      doc.text(pickLang(edu.programId, edu.programEn), 158, ey + 16.5);

      doc.setFont(fonts.sans, "normal");
      doc.setFontSize(7.6);
      doc.setTextColor(71, 85, 105);
      var eduNotes = doc.splitTextToSize(
        pickLang(edu.noteId, edu.noteEn),
        120
      );
      doc.text(eduNotes.slice(0, 2), 158, ey + 22);
      ey += 36;
    });

    /* SLIDE 3: EXPERIENCE */
    pageNo += 1;
    doc.addPage([297, 167], "landscape");
    drawPdfGridAndAccents(doc, pageNo, totalPages, false, fonts);

    doc.setFont(fonts.display, displayStyle);
    doc.setFontSize(fonts.custom ? 26 : 22);
    doc.setTextColor(7, 65, 107);
    doc.text(t("titleExp") + " (2026 - 2019)", 14, 24);
    drawNavyPill(doc, 14, 29, 88, 9.5, "RAJA HAFIZA RAMANDA PUTRA", fonts);

    expData.slice(0, 6).forEach(function (exp, idx) {
      var col = idx % 2;
      var row = Math.floor(idx / 2);
      var ex = col === 0 ? 14 : 152;
      var eY = 44 + row * 35;

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(7, 65, 107);
      doc.roundedRect(ex, eY, 131, 31.5, 3, 3, "FD");
      doc.setFillColor(7, 65, 107);
      doc.rect(ex, eY, 2.5, 31.5, "F");

      doc.setFillColor(7, 65, 107);
      doc.roundedRect(ex + 5.5, eY + 3.5, 42, 6, 1.5, 1.5, "F");
      doc.setFont(fonts.mono, "bold");
      doc.setFontSize(7);
      doc.setTextColor(255, 255, 255);
      doc.text(pickLang(exp.typeId, exp.typeEn), ex + 7.5, eY + 7.4);

      doc.setFillColor(255, 195, 0);
      doc.roundedRect(ex + 95, eY + 3.5, 32, 6, 1.5, 1.5, "F");
      doc.setTextColor(7, 65, 107);
      doc.text(pickLang(exp.periodId, exp.periodEn), ex + 111, eY + 7.4, {
        align: "center"
      });

      doc.setFont(fonts.sans, "bold");
      doc.setFontSize(9.2);
      doc.setTextColor(7, 65, 107);
      doc.text(exp.organization, ex + 5.5, eY + 14.5);

      doc.setFontSize(8);
      doc.setTextColor(15, 23, 42);
      doc.text(pickLang(exp.roleId, exp.roleEn), ex + 5.5, eY + 19.5);

      doc.setFont(fonts.sans, "normal");
      doc.setFontSize(7.3);
      doc.setTextColor(71, 85, 105);
      var sumLines = doc.splitTextToSize(
        pickLang(exp.summaryId, exp.summaryEn),
        120
      );
      doc.text(sumLines.slice(0, 2), ex + 5.5, eY + 24.5);
    });

    /* SLIDES 4..6: FEATURED CASE STUDY SPREADS (2 PER SLIDE WITH VISUAL PREVIEW) */
    for (var sIdx = 0; sIdx < featured.length; sIdx += 2) {
      pageNo += 1;
      doc.addPage([297, 167], "landscape");
      drawPdfGridAndAccents(doc, pageNo, totalPages, false, fonts);

      doc.setFont(fonts.display, displayStyle);
      doc.setFontSize(fonts.custom ? 24 : 20);
      doc.setTextColor(7, 65, 107);
      doc.text(t("titleProjects"), 14, 24);
      drawNavyPill(doc, 14, 29, 88, 9.5, "RAJA HAFIZA RAMANDA PUTRA", fonts);

      [featured[sIdx], featured[sIdx + 1]].forEach(function (proj, subIdx) {
        if (!proj) return;
        var cardY = subIdx === 0 ? 44 : 98;
        doc.setFillColor(255, 255, 255);
        doc.setDrawColor(7, 65, 107);
        doc.roundedRect(14, cardY, 269, 49, 3, 3, "FD");

        doc.setFillColor(245, 248, 251);
        doc.rect(14.5, cardY + 0.5, 74, 48, "F");

        doc.setFont(fonts.sans, "bold");
        doc.setFontSize(9.8);
        doc.setTextColor(7, 65, 107);
        var tLines = doc.splitTextToSize(proj.title, 66);
        doc.text(tLines.slice(0, 2), 19, cardY + 9);

        doc.setFillColor(255, 195, 0);
        doc.roundedRect(19, cardY + 20, 20, 6.5, 1.5, 1.5, "F");
        doc.setFont(fonts.mono, "bold");
        doc.setFontSize(8);
        doc.text(String(proj.year), 29, cardY + 24.5, { align: "center" });

        doc.setFont(fonts.sans, "bold");
        doc.setFontSize(7.4);
        doc.setTextColor(71, 85, 105);
        doc.text(
          doc.splitTextToSize(
            pickLang(proj.role || "", proj.roleEn || proj.role || ""),
            66
          ).slice(0, 2),
          19,
          cardY + 32
        );

        doc.setFont(fonts.mono, "normal");
        doc.setFontSize(7);
        doc.setTextColor(7, 65, 107);
        doc.text((proj.stack || []).join(" / "), 19, cardY + 44);

        doc.setFont(fonts.sans, "bold");
        doc.setFontSize(8.3);
        doc.setTextColor(7, 65, 107);
        doc.text(t("railDescLabel"), 94, cardY + 9);

        doc.setFont(fonts.sans, "normal");
        doc.setFontSize(7.9);
        doc.setTextColor(15, 23, 42);
        var descLines = doc.splitTextToSize(
          pickLang(proj.summary, proj.summaryEn),
          122
        );
        doc.text(descLines.slice(0, 3), 94, cardY + 15);

        var bullets = pickLang(proj.highlights, proj.highlightsEn) || [];
        var by = cardY + 31;
        doc.setFontSize(7.1);
        doc.setTextColor(71, 85, 105);
        bullets.slice(0, 2).forEach(function (b) {
          var bLine = doc.splitTextToSize("- " + b, 122)[0];
          doc.text(bLine, 94, by);
          by += 5.5;
        });

        var url = proj.demoUrl || proj.githubUrl;
        if (url) {
          doc.setFont(fonts.mono, "bold");
          doc.setFontSize(7.3);
          doc.setTextColor(7, 65, 107);
          doc.textWithLink(url.replace(/^https?:\/\//, ""), 94, cardY + 45, {
            url: url
          });
        }

        drawPdfProjectMiniPreview(doc, proj, 221, cardY + 6.5, 58, 36, fonts);
      });
    }

    /* SLIDES 7..8: COMPLETE 2026-2023 CHRONOLOGICAL INDEX */
    tableChunks.forEach(function (chunk, cIdx) {
      pageNo += 1;
      doc.addPage([297, 167], "landscape");
      drawPdfGridAndAccents(doc, pageNo, totalPages, false, fonts);

      doc.setFont(fonts.display, displayStyle);
      doc.setFontSize(fonts.custom ? 24 : 20);
      doc.setTextColor(7, 65, 107);
      doc.text(
        t("titleArchive") + " (" + (cIdx + 1) + "/" + tableChunks.length + ")",
        14,
        24
      );
      drawNavyPill(doc, 14, 29, 88, 9.5, "RAJA HAFIZA RAMANDA PUTRA", fonts);

      doc.setFillColor(7, 65, 107);
      doc.rect(14, 43, 269, 8, "F");
      doc.setFont(fonts.mono, "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(255, 255, 255);
      doc.text("#", 17, 48.3);
      doc.text(state.lang === "en" ? "YEAR" : "TAHUN", 25, 48.3);
      doc.text(state.lang === "en" ? "PROJECT" : "PROYEK", 40, 48.3);
      doc.text(state.lang === "en" ? "CATEGORY" : "KATEGORI", 124, 48.3);
      doc.text("STACK", 172, 48.3);
      doc.text("LINK", 222, 48.3);

      var ry = 55;
      chunk.forEach(function (proj, rIdx) {
        if (rIdx % 2 === 0) {
          doc.setFillColor(245, 248, 251);
          doc.rect(14, ry - 4.2, 269, 7.2, "F");
        }
        var globalIdx = cIdx * 13 + rIdx + 1;
        doc.setFont(fonts.mono, "bold");
        doc.setFontSize(7);
        doc.setTextColor(7, 65, 107);
        doc.text(String(globalIdx), 17, ry);
        doc.text(String(proj.year), 25, ry);

        doc.setFont(fonts.sans, "bold");
        doc.setFontSize(7.2);
        var titleText = doc.splitTextToSize(String(proj.title), 80)[0];
        doc.text(titleText, 40, ry);

        doc.setFont(fonts.sans, "normal");
        doc.setTextColor(51, 65, 85);
        doc.text(
          doc.splitTextToSize(translateCategory(proj.category), 44)[0],
          124,
          ry
        );
        doc.setFont(fonts.mono, "normal");
        doc.setFontSize(6.8);
        doc.text(
          doc.splitTextToSize((proj.stack || []).slice(0, 3).join(", "), 46)[0],
          172,
          ry
        );

        var url = proj.demoUrl || proj.githubUrl;
        if (url) {
          doc.setTextColor(7, 65, 107);
          var shortUrl = url
            .replace(/^https?:\/\/(www\.)?/, "")
            .replace(/^github\.com\/ramandaputra\//, "gh/ramandaputra/");
          shortUrl = doc.splitTextToSize(shortUrl, 58)[0];
          doc.textWithLink(shortUrl, 222, ry, { url: url });
        } else {
          doc.text(proj.sourceLabel || "-", 222, ry);
        }
        ry += 7.5;
      });
    });

    /* SLIDE 9: CERTIFICATIONS (With Certificate Preview Visuals) */
    pageNo += 1;
    doc.addPage([297, 167], "landscape");
    drawPdfGridAndAccents(doc, pageNo, totalPages, false, fonts);

    doc.setFont(fonts.display, displayStyle);
    doc.setFontSize(fonts.custom ? 26 : 22);
    doc.setTextColor(7, 65, 107);
    doc.text(t("titleCerts"), 14, 24);
    drawNavyPill(doc, 14, 29, 88, 9.5, "RAJA HAFIZA RAMANDA PUTRA", fonts);

    certs.forEach(function (cert, idx) {
      var col = idx % 2;
      var row = Math.floor(idx / 2);
      var cx = col === 0 ? 14 : 152;
      var cy = 44 + row * 52;

      doc.setFillColor(255, 255, 255);
      doc.setDrawColor(7, 65, 107);
      doc.roundedRect(cx, cy, 131, 46, 3, 3, "FD");

      drawPdfCertMiniPreview(doc, cert, cx + 4, cy + 5, 42, 36, fonts);

      var tx = cx + 50;
      doc.setFillColor(7, 65, 107);
      doc.roundedRect(tx, cy + 5, 30, 6, 1.5, 1.5, "F");
      doc.setFont(fonts.mono, "bold");
      doc.setFontSize(7);
      doc.setTextColor(255, 255, 255);
      doc.text(cert.badgeText, tx + 15, cy + 9, { align: "center" });

      doc.setFillColor(255, 195, 0);
      doc.roundedRect(cx + 98, cy + 5, 29, 6, 1.5, 1.5, "F");
      doc.setTextColor(7, 65, 107);
      doc.text(pickLang(cert.dateLabel, cert.dateLabelEn), cx + 112.5, cy + 9, {
        align: "center"
      });

      doc.setFont(fonts.sans, "bold");
      doc.setFontSize(9);
      doc.setTextColor(7, 65, 107);
      var cTitle = doc.splitTextToSize(
        pickLang(cert.title, cert.titleEn),
        77
      );
      doc.text(cTitle.slice(0, 2), tx, cy + 18);

      doc.setFont(fonts.sans, "bold");
      doc.setFontSize(7.6);
      doc.setTextColor(15, 23, 42);
      doc.text(
        doc.splitTextToSize(cert.issuer + " / " + cert.orgSub, 77)[0],
        tx,
        cy + 30.5
      );

      doc.setFont(fonts.mono, "normal");
      doc.setFontSize(6.9);
      doc.setTextColor(71, 85, 105);
      doc.text(
        doc.splitTextToSize(cert.credentialNo + " (" + cert.location + ")", 77)[0],
        tx,
        cy + 37.5
      );
    });

    /* SLIDE 10: THANK YOU */
    pageNo += 1;
    doc.addPage([297, 167], "landscape");
    drawPdfGridAndAccents(doc, pageNo, totalPages, true, fonts);

    doc.setFillColor(255, 195, 0);
    doc.circle(72, 82, 46, "F");
    doc.rect(26, 82, 92, 66, "F");

    doc.setFillColor(7, 65, 107);
    for (var tdx = 0; tdx < 5; tdx++) {
      for (var tdy = 0; tdy < 4; tdy++) {
        doc.circle(16 + tdx * 3.5, 48 + tdy * 3.5, 0.7, "F");
      }
    }

    if (portraitUrl) {
      doc.addImage(portraitUrl, "PNG", 15, 34, 114, 114);
    }

    for (var tdx2 = 0; tdx2 < 5; tdx2++) {
      for (var tdy2 = 0; tdy2 < 4; tdy2++) {
        doc.circle(98 + tdx2 * 3.5, 128 + tdy2 * 3.5, 0.7, "F");
      }
    }

    drawNavyPill(doc, 138, 30, 118, 12, "RAJA HAFIZA RAMANDA PUTRA", fonts);

    doc.setFont(fonts.display, displayStyle);
    doc.setFontSize(fonts.custom ? 54 : 46);
    doc.setTextColor(7, 65, 107);
    doc.text("THANK", 138, 66);
    doc.text("YOU", 138, 88);

    doc.setFont(fonts.sans, "bold");
    doc.setFontSize(10.2);
    doc.setTextColor(7, 65, 107);
    doc.textWithLink("Email:  rajahafizputra@gmail.com", 138, 106, {
      url: "mailto:rajahafizputra@gmail.com"
    });
    doc.textWithLink("LinkedIn:  Ramanda Putra", 138, 115, {
      url: profile.linkedinUrl || "https://www.linkedin.com/in/ramanda-putra-7256912b9/"
    });
    doc.textWithLink("YouTube:  Ramanda Putra", 138, 124, {
      url: profile.youtubeUrl || "https://www.youtube.com/@rafdapproduction6647"
    });
    doc.textWithLink("Instagram:  @ptrarmnd", 138, 133, {
      url: profile.instagramUrl || "https://www.instagram.com/ptrarmnd/"
    });
    doc.textWithLink("GitHub:  github.com/ramandaputra", 138, 142, {
      url: profile.githubUrl || "https://github.com/ramandaputra"
    });

    return {
      doc: doc,
      filename:
        state.lang === "en"
          ? "Portfolio-Raja-Hafiza-Ramanda-Putra-EN.pdf"
          : "Portfolio-Raja-Hafiza-Ramanda-Putra-ID.pdf",
      pages: totalPages
    };
  }

  function initPdfActions() {
    var statusEl = document.getElementById("pdf-export-status");
    var modal = document.getElementById("pdf-preview-modal");
    var frame = document.getElementById("pdf-preview-frame");
    var closeBtn = document.getElementById("pdf-modal-close-btn");
    var confirmBtn = document.getElementById("pdf-confirm-download-btn");
    var printBtn = document.getElementById("pdf-confirm-print-btn");
    var openTabLink = document.getElementById("pdf-open-tab-link");
    var metaEl = document.getElementById("pdf-modal-meta");
    var filenameEl = document.getElementById("pdf-modal-filename");

    var activeBuilt = null;
    var activeBlobUrl = null;
    var pdfTriggerEl = null;

    function revokeBlob() {
      if (activeBlobUrl) {
        try {
          URL.revokeObjectURL(activeBlobUrl);
        } catch (_err) {}
        activeBlobUrl = null;
      }
      if (frame) frame.src = "about:blank";
    }

    function closePdfModal() {
      if (modal) {
        if (typeof modal.close === "function") {
          if (modal.open) modal.close();
        } else {
          modal.removeAttribute("open");
        }
      }
      revokeBlob();
      if (pdfTriggerEl && typeof pdfTriggerEl.focus === "function") {
        pdfTriggerEl.focus();
      }
    }

    async function openPdfPreview(triggerEl) {
      pdfTriggerEl = triggerEl || document.activeElement;
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.textContent = t("pdfGenerating");
      }

      try {
        await Promise.all([ensurePdfFontsLoaded(), ensurePdfImagesLoaded()]);
        var built = buildPdfDocument();
        if (built && built.doc) {
          revokeBlob();
          activeBuilt = built;
          var blob = built.doc.output("blob");
          activeBlobUrl = URL.createObjectURL(blob);

          if (frame) frame.src = activeBlobUrl + "#view=FitH";
          if (openTabLink) openTabLink.href = activeBlobUrl;
          if (metaEl) {
            metaEl.textContent =
              built.pages +
              " " +
              (state.lang === "en" ? "LANDSCAPE PAGES" : "HALAMAN LANDSCAPE");
          }
          if (filenameEl) filenameEl.textContent = built.filename;
          if (statusEl) statusEl.hidden = true;

          if (modal) {
            if (typeof modal.showModal === "function") {
              modal.showModal();
            } else {
              modal.setAttribute("open", "true");
            }
            if (closeBtn) closeBtn.focus();
            return;
          }
        }
      } catch (_err) {}

      if (statusEl) {
        statusEl.textContent = t("pdfFallbackPrint");
      }
      if (typeof window.print === "function") {
        window.print();
      }
    }

    document.querySelectorAll("[data-preview-pdf]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openPdfPreview(btn);
      });
    });

    if (confirmBtn) {
      confirmBtn.addEventListener("click", function () {
        if (activeBuilt && activeBuilt.doc) {
          activeBuilt.doc.save(activeBuilt.filename);
          if (statusEl) {
            statusEl.hidden = false;
            statusEl.textContent =
              t("pdfDone") +
              activeBuilt.filename +
              " (" +
              activeBuilt.pages +
              " " +
              (state.lang === "en" ? "landscape pages" : "halaman landscape") +
              ")";
          }
        }
      });
    }

    if (printBtn) {
      printBtn.addEventListener("click", function () {
        try {
          if (frame && frame.contentWindow && typeof frame.contentWindow.print === "function") {
            frame.contentWindow.focus();
            frame.contentWindow.print();
            return;
          }
        } catch (_err) {}
        closePdfModal();
        if (typeof window.print === "function") {
          window.print();
        }
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", closePdfModal);
    }

    if (modal) {
      modal.addEventListener("click", function (event) {
        if (event.target === modal) {
          closePdfModal();
        }
      });
      modal.addEventListener("cancel", function () {
        revokeBlob();
      });
      modal.addEventListener("close", function () {
        revokeBlob();
        if (pdfTriggerEl && typeof pdfTriggerEl.focus === "function") {
          pdfTriggerEl.focus();
        }
      });
    }
  }

  window.__PORTFOLIO_DEBUG__ = {
    getState: function () {
      return state;
    },
    buildPdfPreviewMeta: function () {
      var res = buildPdfDocument();
      return res
        ? { filename: res.filename, pages: res.pages }
        : { error: "jspdf unavailable" };
    }
  };

  document.addEventListener("DOMContentLoaded", function () {
    initThemeControl();
    initMotionControl();
    initRevealObserver();
    initLanguageControl();
    initMobileNav();
    initMarquee();
    initShowreel();
    initModal();
    initArchiveControls();
    initContactActions();
    initPdfActions();
    initScrollEffects();
    applyLanguageUI();
  });
})();
