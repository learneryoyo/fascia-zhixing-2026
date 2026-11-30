/* pages/article —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, query } = __M["page"];
  const { icon } = __M["icons"];
  const { articleDiagramMarkup } = __M["components/article-diagram"];
  const { sourceListMarkup, citationListMarkup } = __M["components/sources"];
  const { attr, esc, announce } = __M["ui"];
  const { articleById, articles, regionName, sourceById } = __M["data/index"];
  const { exerciseById, exerciseDuration } = __M["data/exercises"];
  const { bookmarkService } = __M["services/storage"];

/**
 * Single article page.
 *
 * Renders one knowledge entry with a sticky table of contents driven by
 * IntersectionObserver, plus bookmark, copy-link, and related content blocks.
 */

async function copyToClipboard(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through */
  }
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    textarea.remove();
    return ok;
  } catch {
    return false;
  }
}

function notFoundMarkup() {
  return `
    <div class="page">
      <div class="container">
        <div class="empty-state">
          <div class="empty-state__icon" aria-hidden="true">${icon("AlertCircle", 22)}</div>
          <h3>没有找到这篇文章</h3>
          <p>链接可能已失效，或文章尚未导入。可以回到知识库继续浏览。</p>
          <div class="empty-state__action">
            <a class="btn btn--primary" href="library.html">${icon("ArrowLeft", 16)}返回知识库</a>
          </div>
        </div>
      </div>
    </div>`;
}

function mount() {
  startPage("library");

  const articleId = query("id");
  const article = articleId ? articleById(articleId) : null;
  const main = document.getElementById("main");

  if (!article) {
    main.innerHTML = notFoundMarkup();
    return;
  }

  document.title = `${article.title} · 筋膜知行`;
  const sourcePagesChecked = article.sourceIds.length > 0 && article.sourceIds.every(
    (id) => sourceById(id)?.verificationStatus === "verified",
  );

  const relatedExercises = article.exerciseIds
    .map(exerciseById)
    .filter(Boolean)
    .slice(0, 3);

  const relatedReading = articles
    .filter(
      (item) =>
        item.id !== article.id && (item.regionIds.some((regionId) => article.regionIds.includes(regionId)) ||
          item.cultureTags?.some((tag) => article.cultureTags?.includes(tag))),
    )
    .slice(0, 3);

  const sectionsWithoutSources = article.sections.filter((section) => section.id !== "sources");
  const sourcesSection = article.sections.find((section) => section.id === "sources");
  const bookmarked = bookmarkService.hasArticle(article.id);

  main.innerHTML = `
    <div class="article-page">
      <div class="container">
        <div class="article-top">
          <nav class="breadcrumbs" aria-label="面包屑">
            <span><a href="library.html">知识库</a></span>
            <span>
              <span class="breadcrumbs__sep">/</span>
              <a href="library.html?tab=articles&type=${attr(article.type)}">${esc(article.type)}</a>
            </span>
            <span>
              <span class="breadcrumbs__sep">/</span>
              <span aria-current="page">${esc(article.title)}</span>
            </span>
          </nav>

          <div class="article-head">
            <div class="article-head__main">
              <div class="article-head__meta">
                <span class="badge badge--outline">${esc(article.type)}</span>
                <span class="review-badge">${icon("ShieldCheck", 13)}演示内容 · 待专业审核</span>
                <span>${esc(article.regionIds.map(regionName).join(" · "))}</span>
                <span class="article-head__dot" aria-hidden="true"></span>
                <span>${icon("Clock3", 13)}约 ${article.readingMinutes} 分钟</span>
                <span class="source-status${sourcePagesChecked ? " is-verified" : ""}">
                  <span class="source-status__dot" aria-hidden="true"></span>${sourcePagesChecked ? "来源页已核对" : "来源待核验"}
                </span>
              </div>
              <h1>${esc(article.title)}</h1>
              <p class="article-head__summary">${esc(article.summary)}</p>
              <div class="article-head__actions">
                <button type="button" data-bookmark-article
                        class="btn btn--secondary btn--sm${bookmarked ? " is-active" : ""}"
                        aria-pressed="${bookmarked}">
                  ${icon("Bookmark", 15)}
                  <span data-bookmark-label>${bookmarked ? "已收藏" : "收藏文章"}</span>
                </button>
                <button type="button" class="btn btn--secondary btn--sm" data-copy-link>
                  ${icon("Copy", 15)}<span data-copy-label>复制当前链接</span>
                </button>
                <span class="article-head__updated">最后更新：${esc(article.updatedAt)}</span>
              </div>
              <p class="sr-only" aria-live="polite" data-copy-live></p>
            </div>
          </div>
        </div>

        <div class="article-layout">
          <aside class="article-toc" aria-label="文章目录">
            <div class="article-toc__head">${icon("List", 14)}本文目录</div>
            <nav data-toc></nav>
            <div class="article-toc__note">${icon("ShieldAlert", 14)}演示内容，待专业审核</div>
          </aside>

          <article class="article-body">
            <details class="article-toc-mobile">
              <summary>本文目录</summary>
              <nav data-toc-mobile></nav>
            </details>

            <div class="key-points">
              <span class="eyebrow">阅读要点</span>
              <ul>${article.keyPoints.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>
            </div>

            ${sectionsWithoutSources
              .map(
                (section) => `
              <section id="${attr(section.id)}" class="article-section">
                <h2>${esc(section.title)}</h2>
                ${section.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
                ${section.figure ? articleDiagramMarkup(article, section.figure.labels) : ""}
                ${section.figure ? `<p class="figure-caption">${esc(section.figure.caption)}</p>` : ""}
              </section>`,
              )
              .join("")}

            <section id="misconceptions" class="article-section">
              <h2>常见理解误区</h2>
              <ul class="misconception-list">
                ${article.misconceptions.map((item) => `<li>${esc(item)}</li>`).join("")}
              </ul>
            </section>

            <section id="scope" class="article-section">
              <h2>适用范围与限制</h2>
              <div class="scope-box">
                ${icon("ShieldAlert", 18)}
                <ul>${article.scope.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
              </div>
            </section>

            <section id="sources" class="article-section">
              <h2>来源</h2>
              ${(sourcesSection?.paragraphs ?? []).map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
              ${sourceListMarkup(article.sourceIds)}
              ${citationListMarkup(article.citations || [])}
              <div class="source-permission">
                <p>来源字段未知时保持空白，不自动编造。当前页面展示的是书目元数据，尚不提供未授权全文。</p>
              </div>
            </section>

            <section class="article-section related-practice">
              <h2>关联练习</h2>
              <div class="related-practice__list">
                ${relatedExercises
                  .map(
                    (exercise) => `
                  <a class="related-practice__item" href="exercise.html?id=${attr(exercise.id)}">
                    <div>
                      <span class="mono">${esc(exercise.regionIds.map(regionName).join(" · "))}</span>
                      <h3>${esc(exercise.title)}</h3>
                      <p>${esc(exercise.summary)}</p>
                    </div>
                    <span class="related-practice__meta">约 ${exerciseDuration(exercise)} 分钟${icon(
                      "ArrowRight",
                      15,
                    )}</span>
                  </a>`,
                  )
                  .join("")}
              </div>
            </section>

            <div class="article-end">
              <p>本文为演示内容，待专业审核；不构成医疗建议。</p>
              <div>
                <a class="btn btn--secondary btn--sm" href="library.html">${icon("ArrowLeft", 15)}返回知识库</a>
                <a class="btn btn--primary btn--sm" href="exercises.html">浏览相关练习${icon("ArrowRight", 15)}</a>
              </div>
            </div>
          </article>

          <aside class="article-aside" aria-label="关联内容">
            <div class="article-aside__block">
              <h2>关联练习</h2>
              ${relatedExercises
                .slice(0, 2)
                .map(
                  (exercise) => `
                <a class="aside-item" href="exercise.html?id=${attr(exercise.id)}">
                  <span class="aside-item__meta">约 ${exerciseDuration(exercise)} 分钟</span>
                  <span class="aside-item__title">${esc(exercise.title)}</span>
                </a>`,
                )
                .join("")}
              <a class="inline-link" href="exercises.html">全部练习${icon("ArrowRight", 14)}</a>
            </div>
            <div class="article-aside__block">
              <h2>相关阅读</h2>
              ${relatedReading
                .map(
                  (item) => `
                <a class="aside-item" href="article.html?id=${attr(item.id)}">
                  <span class="aside-item__meta">${esc(item.type)} · 约 ${item.readingMinutes} 分钟</span>
                  <span class="aside-item__title">${esc(item.title)}</span>
                </a>`,
                )
                .join("")}
            </div>
            <div class="article-aside__block">
              <h2>内容状态</h2>
              <p class="muted">
                类型：${esc(article.type)}<br />难度：${esc(article.difficulty)}<br />审核：待专业审核
              </p>
              <div class="article-aside__tags">
                ${article.tags.map((tag) => `<span class="tag">${esc(tag)}</span>`).join("")}
              </div>
            </div>
            <div class="article-aside__block article-aside__notice">
              <p>二维图示仅用于定位与概念说明。若症状持续加重或出现麻木、无力，请停止练习并寻求专业建议。</p>
            </div>
          </aside>
        </div>
      </div>
    </div>`;

  // ---- table of contents ----
  const tocItems = [
    ...article.sections
      .filter((section) => section.id !== "sources")
      .map((section) => ({ id: section.id, title: section.title })),
    { id: "misconceptions", title: "常见理解误区" },
    { id: "scope", title: "适用范围与限制" },
    { id: "sources", title: "来源" },
  ];

  const tocMarkup = tocItems
    .map(
      (item) =>
        `<a href="#${attr(item.id)}" data-toc-link="${attr(item.id)}">${esc(item.title)}</a>`,
    )
    .join("");

  main.querySelector("[data-toc]").innerHTML = tocMarkup;
  main.querySelector("[data-toc-mobile]").innerHTML = tocMarkup;

  const links = [...main.querySelectorAll("[data-toc-link]")];
  const setActive = (id) => {
    links.forEach((link) => {
      const active = link.dataset.tocLink === id;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  };

  const nodes = tocItems
    .map((item) => document.getElementById(item.id))
    .filter(Boolean);

  if (nodes.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-96px 0px -62% 0px", threshold: [0, 1] },
    );
    nodes.forEach((node) => observer.observe(node));
    setActive(tocItems[0]?.id ?? "");
  }

  // ---- bookmark ----
  main.querySelector("[data-bookmark-article]")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    const active = bookmarkService.toggleArticle(article.id);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.querySelector("[data-bookmark-label]").textContent = active ? "已收藏" : "收藏文章";
    announce(active ? "已收藏这篇文章" : "已取消收藏");
  });

  // ---- copy link ----
  main.querySelector("[data-copy-link]")?.addEventListener("click", async (event) => {
    const button = event.currentTarget;
    const ok = await copyToClipboard(window.location.href);
    const label = button.querySelector("[data-copy-label]");
    label.textContent = ok ? "链接已复制" : "复制失败";
    main.querySelector("[data-copy-live]").textContent = ok
      ? "链接已复制到剪贴板"
      : "复制失败，请从浏览器地址栏复制";
    window.setTimeout(() => {
      label.textContent = "复制当前链接";
    }, 2400);
  });
}

mount();

  __M["pages/article"] = {};
})();
