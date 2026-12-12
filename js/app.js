(function () {
  "use strict";

  const PROJECTS = window.SOLCAT_PROJECTS || [];
  const SCENARIOS = window.SOLCAT_SCENARIOS || [];
  const MYCIN = window.SOLCAT_MYCIN;

  const EGG_ART = [
    "  ____   ___  _     ____    _  _____ ",
    " / ___| / _ \\| |   / ___|  / \\|_   _|",
    " \\___ \\| | | | |  | |     / _ \\ | |  ",
    "  ___) | |_| | |__| |___ / ___ \\| |  ",
    " |____/ \\___/|_____\\____/_/   \\_\\_|  ",
    "                                     ",
    " SOLCAT // REASONING WORKSHOP v2.6   ",
    " \"推理，是一件很酷的事。\"             "
  ].join("\n");

  console.log("%c" + EGG_ART, "color:#f59e0b;font-family:monospace;");
  console.log("SOLCAT EASTER EGG PROTOCOL: 键入 solcat 或 ↑↑↓↓←→←→BA 开启署名终端卡。");

  // Theme management
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("solcat-theme");
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    localStorage.setItem("solcat-theme", theme);
    const lbl = document.getElementById("theme-label");
    if (lbl) lbl.textContent = theme === "dark" ? "浅色" : "深色";
  }
  setTheme(savedTheme || (prefersDark ? "dark" : "light"));

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
    });
  }

  // Workbench state
  let currentScenario = SCENARIOS[0];
  let activeFacts = new Set();
  let currentStrategy = "priority";

  const scenarioSelect = document.getElementById("wb-scenario");
  const strategySelect = document.getElementById("wb-strategy");
  const factsContainer = document.getElementById("wb-facts");
  const conclContainer = document.getElementById("wb-conclusions");
  const traceContainer = document.getElementById("wb-trace");
  const ruleCountEl = document.getElementById("wb-rule-meta");

  function loadScenario(sc) {
    currentScenario = sc;
    activeFacts = new Set(sc.facts.filter((f) => f.defaultOn).map((f) => f.id));
    renderWorkbench();
  }

  function renderWorkbench() {
    if (!currentScenario || !factsContainer) return;
    factsContainer.innerHTML = "";
    currentScenario.facts.forEach((f) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const on = activeFacts.has(f.id);
      btn.className = "fact-chip" + (on ? " is-active" : "");
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.innerHTML =
        '<span>' + escapeHtml(f.label) + '</span>' +
        '<span class="fact-cf">' + f.cf.toFixed(2) + '</span>';
      btn.addEventListener("click", () => {
        if (activeFacts.has(f.id)) activeFacts.delete(f.id);
        else activeFacts.add(f.id);
        renderWorkbench();
      });
      factsContainer.appendChild(btn);
    });

    const res = MYCIN.runForward(currentScenario, activeFacts, currentStrategy);
    if (ruleCountEl) {
      ruleCountEl.textContent = "知识库 " + currentScenario.rules.length + " 条产生式规则 · 已选事实 " + activeFacts.size + " 项";
    }

    conclContainer.innerHTML = "";
    if (res.conclusions.length === 0) {
      const empty = document.createElement("div");
      empty.className = "wb-empty";
      empty.textContent = "勾选上方两项以上关联事实以触发产生式规则。";
      conclContainer.appendChild(empty);
    } else {
      const list = document.createElement("div");
      list.className = "concl-list";
      res.conclusions.forEach((c) => {
        const pct = Math.round(c.cf * 1000) / 10;
        const row = document.createElement("div");
        row.className = "concl-row";
        row.innerHTML =
          '<div class="concl-top">' +
            '<span class="concl-name">' + escapeHtml(c.name) + '</span>' +
            '<span class="concl-score">CF ' + pct.toFixed(1) + '%</span>' +
          '</div>' +
          '<div class="cf-track"><div class="cf-bar" style="transform:scaleX(' + Math.max(0.04, c.cf) + ')"></div></div>' +
          '<div class="concl-advice">' + escapeHtml(c.advice) + '</div>';
        list.appendChild(row);
      });
      conclContainer.appendChild(list);
    }

    traceContainer.innerHTML = "";
    res.trace.forEach((step) => {
      const li = document.createElement("li");
      li.className = "trace-step";
      li.innerHTML =
        '<span class="trace-kind">' + escapeHtml(step.kind) + '</span>' +
        '<span>' + escapeHtml(step.text) + '</span>';
      traceContainer.appendChild(li);
    });
  }

  if (scenarioSelect && SCENARIOS.length > 0) {
    SCENARIOS.forEach((sc) => {
      const opt = document.createElement("option");
      opt.value = sc.id;
      opt.textContent = sc.name;
      scenarioSelect.appendChild(opt);
    });
    scenarioSelect.addEventListener("change", () => {
      const found = SCENARIOS.find((s) => s.id === scenarioSelect.value);
      if (found) loadScenario(found);
    });
  }
  if (strategySelect) {
    strategySelect.addEventListener("change", () => {
      currentStrategy = strategySelect.value;
      renderWorkbench();
    });
  }
  if (SCENARIOS.length > 0) loadScenario(SCENARIOS[0]);

  // Featured grid & directory explorer
  const featuredGrid = document.getElementById("featured-grid");
  const projectsGrid = document.getElementById("projects-grid");
  const searchInput = document.getElementById("project-search");
  const subfilterBar = document.getElementById("expert-subfilters");

  let activeCategory = "all";
  let activeDomain = "all";
  let queryText = "";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const SVG_EXT = '<svg class="ico" viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>';
  const SVG_PLAY = '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 9l5 3-5 3V9z"/></svg>';

  function createProjectCard(p, allowWide) {
    const article = document.createElement("article");
    article.className = "project-card" + (allowWide && p.wide ? " span-2" : "");
    const ghUrl = "https://github.com/solcat1007/" + p.repo;

    let actionsHtml = "";
    if (p.demo) {
      actionsHtml +=
        '<button type="button" class="link-btn primary-link" data-preview="' + escapeHtml(p.demo) + '" data-title="' + escapeHtml(p.title) + '">' +
          SVG_PLAY + '<span>预览</span>' +
        '</button>';
    }
    actionsHtml +=
      '<a class="link-btn" href="' + escapeHtml(ghUrl) + '" target="_blank" rel="noopener">' +
        '<span>源码</span>' + SVG_EXT +
      '</a>';

    article.innerHTML =
      '<div>' +
        '<div class="card-head">' +
          '<div class="card-title-group">' +
            '<h3 class="card-title">' + escapeHtml(p.title) + '</h3>' +
            '<span class="card-repo">solcat1007/' + escapeHtml(p.repo) + '</span>' +
          '</div>' +
          '<span class="card-meta-tag">' + escapeHtml(p.meta || "") + '</span>' +
        '</div>' +
        '<p class="card-desc">' + escapeHtml(p.desc) + '</p>' +
      '</div>' +
      '<div class="card-foot">' +
        '<span class="card-stack">' + escapeHtml(p.stack) + '</span>' +
        '<div class="card-links">' + actionsHtml + '</div>' +
      '</div>';

    const previewBtn = article.querySelector("[data-preview]");
    if (previewBtn) {
      previewBtn.addEventListener("click", () => {
        openDrawer(p.title, p.demo, ghUrl);
      });
    }
    return article;
  }

  function renderFeatured() {
    if (!featuredGrid) return;
    featuredGrid.innerHTML = "";
    PROJECTS.filter((p) => p.featured).forEach((p) => {
      featuredGrid.appendChild(createProjectCard(p, true));
    });
  }

  function updateCounts() {
    const counts = {
      all: PROJECTS.length,
      flagship: PROJECTS.filter((p) => p.category === "flagship").length,
      expert: PROJECTS.filter((p) => p.category === "expert").length,
      webtools: PROJECTS.filter((p) => p.category === "webtools").length,
      python: PROJECTS.filter((p) => p.category === "python").length
    };
    Object.keys(counts).forEach((k) => {
      const el = document.querySelector('[data-count="' + k + '"]');
      if (el) el.textContent = counts[k];
    });
    const totalMetric = document.getElementById("metric-total-projects");
    if (totalMetric) totalMetric.textContent = String(PROJECTS.length);
  }

  function renderDirectory() {
    if (!projectsGrid) return;
    if (subfilterBar) {
      subfilterBar.hidden = activeCategory !== "expert";
    }
    const q = queryText.trim().toLowerCase();
    const filtered = PROJECTS.filter((p) => {
      if (activeCategory !== "all" && p.category !== activeCategory) return false;
      if (activeCategory === "expert" && activeDomain !== "all" && p.domain !== activeDomain) return false;
      if (!q) return true;
      const hay = (p.repo + " " + p.title + " " + p.desc + " " + p.stack + " " + (p.meta || "")).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    projectsGrid.innerHTML = "";
    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = "未找到匹配“" + queryText + "”的开源仓库，请尝试其他关键词。";
      projectsGrid.appendChild(empty);
      return;
    }
    filtered.forEach((p) => {
      projectsGrid.appendChild(createProjectCard(p, false));
    });
  }

  document.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-filter");
      document.querySelectorAll("[data-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderDirectory();
    });
  });

  document.querySelectorAll("[data-domain]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeDomain = btn.getAttribute("data-domain");
      document.querySelectorAll("[data-domain]").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderDirectory();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      queryText = searchInput.value;
      renderDirectory();
    });
  }

  // Live Preview Drawer
  const drawer = document.getElementById("preview-drawer");
  const drawerFrame = document.getElementById("drawer-frame");
  const drawerTitle = document.getElementById("drawer-title");
  const drawerUrl = document.getElementById("drawer-url");
  const drawerNewTab = document.getElementById("drawer-newtab");
  const drawerRepo = document.getElementById("drawer-repo");
  const drawerClose = document.getElementById("drawer-close");

  function openDrawer(title, url, repoUrl) {
    if (!drawer || !drawerFrame) return;
    drawerTitle.textContent = title;
    drawerUrl.textContent = url;
    drawerNewTab.href = url;
    drawerRepo.href = repoUrl;
    drawerFrame.src = url;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    if (!drawer || !drawerFrame) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    setTimeout(() => {
      if (!drawer.classList.contains("is-open")) drawerFrame.src = "about:blank";
    }, 220);
  }

  if (drawerClose) drawerClose.addEventListener("click", closeDrawer);
  if (drawer) {
    drawer.addEventListener("click", (e) => {
      if (e.target === drawer) closeDrawer();
    });
  }

  // Easter Egg & Keyboard Shortcuts
  const eggModal = document.getElementById("egg-modal");
  const eggPre = document.getElementById("egg-pre");
  const eggClose = document.getElementById("egg-close");
  if (eggPre) eggPre.textContent = EGG_ART;

  function openEgg() {
    if (eggModal) eggModal.hidden = false;
  }
  function closeEgg() {
    if (eggModal) eggModal.hidden = true;
  }
  if (eggClose) eggClose.addEventListener("click", closeEgg);
  if (eggModal) {
    eggModal.addEventListener("click", (e) => {
      if (e.target === eggModal) closeEgg();
    });
  }

  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let konamiIdx = 0;
  let typedBuf = "";

  document.addEventListener("keydown", (e) => {
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    const inField = tag === "input" || tag === "textarea" || tag === "select";

    if (e.key === "Escape") {
      if (eggModal && !eggModal.hidden) {
        closeEgg();
        return;
      }
      if (drawer && drawer.classList.contains("is-open")) {
        closeDrawer();
        return;
      }
      if (inField && e.target.blur) e.target.blur();
      return;
    }

    if (!inField && e.key === "/") {
      e.preventDefault();
      if (searchInput) {
        searchInput.focus();
        searchInput.select();
      }
      return;
    }

    if (!inField && (e.key === "t" || e.key === "T") && !e.ctrlKey && !e.metaKey) {
      // also feed typedBuf before toggling only if not part of "solcat"
      if (typedBuf.endsWith("solca")) {
        typedBuf = "";
        openEgg();
        return;
      }
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
      return;
    }

    // Konami check
    const expected = konami[konamiIdx];
    if (e.key === expected || e.key.toLowerCase() === expected) {
      konamiIdx += 1;
      if (konamiIdx === konami.length) {
        konamiIdx = 0;
        openEgg();
        return;
      }
    } else {
      konamiIdx = 0;
    }

    if (!inField && e.key.length === 1) {
      typedBuf = (typedBuf + e.key.toLowerCase()).slice(-8);
      if (typedBuf.endsWith("solcat")) {
        typedBuf = "";
        openEgg();
      }
    }
  });

  updateCounts();
  renderFeatured();
  renderDirectory();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
})();
