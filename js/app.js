/* ============================================================
 * 科技速递 · 页面逻辑
 * 负责：主题切换、问候与统计、每日一句、分类、搜索、动效
 * ============================================================ */

(function () {
  "use strict";

  // 分类图标
  const CAT_ICONS = {
    "AI 前沿": "🤖",
    "数码硬件": "📱",
    "政策治理": "🏛️",
    "行业观察": "🔭"
  };

  // ---------- 状态 ----------
  let activeCategory = "全部";
  let keyword = "";

  // ---------- DOM ----------
  const $ = (id) => document.getElementById(id);
  const categoryBar = $("categoryBar");
  const newsGrid = $("newsGrid");
  const newsCount = $("newsCount");
  const featuredSection = $("featuredSection");
  const featuredCard = $("featuredCard");
  const emptyState = $("emptyState");
  const searchInput = $("searchInput");
  const todayEl = $("today");
  const backTop = $("backTop");
  const themeToggle = $("themeToggle");
  const greetEl = $("greet");
  const statCount = $("statCount");
  const statCats = $("statCats");
  const statDate = $("statDate");
  const quoteText = $("quoteText");
  const quoteAuthor = $("quoteAuthor");

  // ---------- 工具 ----------
  function esc(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function formatDate(d) {
    const m = String(d).match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return `${Number(m[2])}月${Number(m[3])}日`;
    const m2 = String(d).match(/^(\d{4})-(\d{1,2})$/);
    if (m2) return `${m2[1]}年${Number(m2[2])}月`;
    return String(d);
  }

  function catClass(cat) {
    return "cat-" + String(cat).replace(/\s+/g, "");
  }

  function iconOf(cat) {
    return CAT_ICONS[cat] || "📌";
  }

  // ---------- 深色模式 ----------
  const root = document.documentElement;
  function refreshThemeIcon() {
    themeToggle.textContent =
      root.getAttribute("data-theme") === "dark" ? "☀️" : "🌙";
  }
  if (localStorage.getItem("td-theme") === "dark") {
    root.setAttribute("data-theme", "dark");
  }
  refreshThemeIcon();
  themeToggle.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) root.removeAttribute("data-theme");
    else root.setAttribute("data-theme", "dark");
    localStorage.setItem("td-theme", isDark ? "light" : "dark");
    refreshThemeIcon();
  });

  // ---------- 问候语 / 日期 / 统计 ----------
  function renderToday() {
    const now = new Date();
    const h = now.getHours();
    greetEl.textContent =
      h < 6 ? "夜深了" : h < 12 ? "早上好" : h < 14 ? "中午好" : h < 18 ? "下午好" : "晚上好";

    const week = ["日", "一", "二", "三", "四", "五", "六"][now.getDay()];
    todayEl.textContent =
      `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 星期${week}`;

    statCount.textContent = NEWS_DATA.length;
    statCats.textContent = CATEGORIES.length;
    const sorted = NEWS_DATA.map((n) => String(n.date)).sort();
    if (sorted.length) statDate.textContent = formatDate(sorted[sorted.length - 1]);
  }

  // ---------- 每日一句 ----------
  function renderQuote() {
    if (!QUOTES || !QUOTES.length) return;
    const start = new Date(2026, 0, 1);
    const dayIdx = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
    const q = QUOTES[dayIdx % QUOTES.length];
    quoteText.textContent = q.t;
    quoteAuthor.textContent = "—— " + q.a;
  }

  // ---------- 入场动画 ----------
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.06 }
  );

  function observeReveals(container) {
    container.querySelectorAll(".reveal").forEach((el) => io.observe(el));
  }

  // ---------- 分类按钮 ----------
  function renderCategories() {
    const cats = ["全部", ...CATEGORIES];
    categoryBar.innerHTML = cats
      .map(
        (c) =>
          `<button class="cat-btn${c === activeCategory ? " active" : ""}" data-cat="${esc(c)}">${iconOf(c) === "📌" ? "" : iconOf(c) + " "}${esc(c)}</button>`
      )
      .join("");

    categoryBar.querySelectorAll(".cat-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.cat;
        renderCategories();
        renderNews();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  // ---------- 焦点卡片 ----------
  function renderFeatured(list) {
    const item = list.find((n) => n.featured);
    if (!item || activeCategory !== "全部" || keyword) {
      featuredSection.classList.add("hidden");
      return;
    }
    featuredSection.classList.remove("hidden");

    const inner = `
      <span class="featured-tag">🔥 今日焦点 · ${esc(item.category)}</span>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.summary)}</p>
      <div class="featured-meta">
        <span>📰 ${esc(item.source)}</span>
        <span>🗓 ${esc(formatDate(item.date))}</span>
        ${item.url ? "<span>🔗 阅读原文</span>" : ""}
      </div>`;

    featuredCard.className = "featured-card reveal";
    featuredCard.innerHTML = inner;
    if (item.url) {
      featuredCard.href = item.url;
      featuredCard.target = "_blank";
      featuredCard.rel = "noopener";
    } else {
      featuredCard.removeAttribute("href");
      featuredCard.removeAttribute("target");
    }
    observeReveals(featuredSection);
  }

  // ---------- 资讯网格 ----------
  function renderNews() {
    let list = NEWS_DATA.slice();

    if (activeCategory !== "全部") {
      list = list.filter((n) => n.category === activeCategory);
    }

    if (keyword) {
      const kw = keyword.toLowerCase();
      list = list.filter((n) =>
        [n.title, n.summary, n.source, n.category].join(" ").toLowerCase().includes(kw)
      );
    }

    const featuredItem = list.find((n) => n.featured);
    const showFeatured = featuredItem && activeCategory === "全部" && !keyword;
    if (showFeatured) {
      list = list.filter((n) => n !== featuredItem);
    }

    newsCount.textContent = `共 ${list.length + (showFeatured ? 1 : 0)} 条`;

    if (list.length === 0) {
      newsGrid.innerHTML = "";
      emptyState.classList.remove("hidden");
      return;
    }
    emptyState.classList.add("hidden");

    newsGrid.innerHTML = list
      .map((n, i) => {
        const tag = `
          <div class="card-top">
            <span class="card-cat ${catClass(n.category)}">${iconOf(n.category)} ${esc(n.category)}</span>
            <span class="card-date">${esc(formatDate(n.date))}</span>
          </div>
          <h3>${esc(n.title)}</h3>
          <p class="summary">${esc(n.summary)}</p>
          <div class="card-foot">
            <span>📰 ${esc(n.source)}</span>
            ${n.url ? '<span class="card-link">阅读原文 →</span>' : ""}
          </div>`;
        const style = `style="transition-delay:${Math.min(i * 60, 360)}ms"`;
        if (n.url) {
          return `<a class="news-card reveal" data-cat="${esc(n.category)}" ${style} href="${esc(n.url)}" target="_blank" rel="noopener">${tag}</a>`;
        }
        return `<article class="news-card reveal" data-cat="${esc(n.category)}" ${style}>${tag}</article>`;
      })
      .join("");

    observeReveals(newsGrid);
  }

  // ---------- 事件 ----------
  searchInput.addEventListener("input", (e) => {
    keyword = e.target.value.trim();
    renderFeatured(NEWS_DATA);
    renderNews();
  });

  window.addEventListener("scroll", () => {
    backTop.classList.toggle("hidden", window.scrollY < 400);
  });

  backTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ---------- 初始化 ----------
  renderToday();
  renderQuote();
  renderCategories();
  renderFeatured(NEWS_DATA);
  renderNews();
  observeReveals(document.body);
})();
