/* ============================================================
 * 科技速递 · 页面逻辑
 * 负责：渲染分类按钮、焦点卡片、资讯网格、搜索与筛选
 * ============================================================ */

(function () {
  "use strict";

  // ---------- 状态 ----------
  let activeCategory = "全部";
  let keyword = "";

  // ---------- DOM ----------
  const categoryBar = document.getElementById("categoryBar");
  const newsGrid = document.getElementById("newsGrid");
  const newsCount = document.getElementById("newsCount");
  const featuredSection = document.getElementById("featuredSection");
  const featuredCard = document.getElementById("featuredCard");
  const emptyState = document.getElementById("emptyState");
  const searchInput = document.getElementById("searchInput");
  const todayEl = document.getElementById("today");
  const backTop = document.getElementById("backTop");

  // ---------- 工具函数 ----------
  function esc(str) {
    const div = document.createElement("div");
    div.textContent = str == null ? "" : String(str);
    return div.innerHTML;
  }

  function formatDate(d) {
    // "2026-12-24" -> "12月24日"；"2026-12" -> "2026年12月"
    const m = String(d).match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return `${Number(m[2])}月${Number(m[3])}日`;
    const m2 = String(d).match(/^(\d{4})-(\d{1,2})$/);
    if (m2) return `${m2[1]}年${Number(m2[2])}月`;
    return String(d);
  }

  function catClass(cat) {
    return "cat-" + String(cat).replace(/\s+/g, "");
  }

  // ---------- 顶部日期 ----------
  function renderToday() {
    const now = new Date();
    const week = ["日", "一", "二", "三", "四", "五", "六"][now.getDay()];
    todayEl.textContent =
      `${now.getFullYear()}年${now.getMonth() + 1}月${now.getDate()}日 星期${week}`;
  }

  // ---------- 分类按钮 ----------
  function renderCategories() {
    const cats = ["全部", ...CATEGORIES];
    categoryBar.innerHTML = cats
      .map(
        (c) =>
          `<button class="cat-btn${c === activeCategory ? " active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`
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
      <span class="featured-tag">今日焦点 · ${esc(item.category)}</span>
      <h3>${esc(item.title)}</h3>
      <p>${esc(item.summary)}</p>
      <div class="featured-meta">
        <span>📰 ${esc(item.source)}</span>
        <span>🗓 ${esc(formatDate(item.date))}</span>
        ${item.url ? '<span>🔗 阅读原文</span>' : ""}
      </div>`;

    if (item.url) {
      featuredCard.className = "featured-card";
      featuredCard.href = item.url;
      featuredCard.target = "_blank";
      featuredCard.rel = "noopener";
      featuredCard.innerHTML = inner;
    } else {
      featuredCard.className = "featured-card";
      featuredCard.removeAttribute("href");
      featuredCard.removeAttribute("target");
      featuredCard.innerHTML = inner;
    }
  }

  // ---------- 资讯网格 ----------
  function renderNews() {
    let list = NEWS_DATA.slice();

    // 分类筛选
    if (activeCategory !== "全部") {
      list = list.filter((n) => n.category === activeCategory);
    }

    // 关键词搜索（标题 + 摘要 + 来源）
    if (keyword) {
      const kw = keyword.toLowerCase();
      list = list.filter((n) =>
        [n.title, n.summary, n.source, n.category]
          .join(" ")
          .toLowerCase()
          .includes(kw)
      );
    }

    // 焦点条目在大卡片中展示时，从网格中排除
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
      .map((n) => {
        const tag = `
          <div class="card-top">
            <span class="card-cat ${catClass(n.category)}">${esc(n.category)}</span>
            <span class="card-date">${esc(formatDate(n.date))}</span>
          </div>
          <h3>${esc(n.title)}</h3>
          <p class="summary">${esc(n.summary)}</p>
          <div class="card-foot">
            <span>📰 ${esc(n.source)}</span>
            ${n.url ? '<span class="card-link">阅读原文 →</span>' : ""}
          </div>`;

        if (n.url) {
          return `<a class="news-card" href="${esc(n.url)}" target="_blank" rel="noopener">${tag}</a>`;
        }
        return `<article class="news-card">${tag}</article>`;
      })
      .join("");
  }

  // ---------- 事件绑定 ----------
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
  renderCategories();
  renderFeatured(NEWS_DATA);
  renderNews();
})();
