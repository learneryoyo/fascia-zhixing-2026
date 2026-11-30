/* components/cards —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { regionName } = __M["data/regions"];
  const { highlightParts } = __M["services/search"];
  const { exerciseFigureMarkup } = __M["components/exercise-figure"];
  const { icon } = __M["icons"];
  const { attr, esc } = __M["ui"];

/**
 * Article and exercise list items.
 *
 * These are the two repeating cards used across the library, explore, home and
 * exercise pages. Both highlight the active search query.
 */

/** Render text with <mark> around query matches. */
function highlight(text, query = "") {
  if (!query) return esc(text);
  return highlightParts(String(text), query)
    .map((part) => (part.match ? `<mark>${esc(part.text)}</mark>` : esc(part.text)))
    .join("");
}

/**
 * @param {object} article
 * @param {string} [query] active search term
 * @param {string} [href] override detail link
 */
function articleRowMarkup(article, query = "", href) {
  const to = href ?? `article.html?id=${encodeURIComponent(article.id)}`;
  const sourcePagesChecked = article.sourceIds.length > 0 && article.sourceIds.every(
    (id) => __M["data/sources"]?.sourceById(id)?.verificationStatus === "verified",
  );
  return `
    <article class="article-row">
      <div class="article-row__meta">
        <span class="badge badge--outline">${esc(article.type)}</span>
        <span>${esc(article.regionIds.map(regionName).join(" · "))}</span>
        <span class="article-row__dot" aria-hidden="true"></span>
        <span class="article-row__time">
          ${icon("Clock3", 13)}约 ${Number(article.readingMinutes)} 分钟
        </span>
        <span class="source-status${sourcePagesChecked ? " is-verified" : ""}">
          <span class="source-status__dot" aria-hidden="true"></span>${sourcePagesChecked ? "来源页已核对" : "来源待核验"}
        </span>
      </div>
      <a href="${attr(to)}" class="article-row__title">
        <h3>${highlight(article.title, query)}</h3>
        ${icon("ArrowUpRight", 18)}
      </a>
      <p>${highlight(article.summary, query)}</p>
      <div class="article-row__tags">
        ${article.tags
          .slice(0, 4)
          .map((tag) => `<span class="tag">${esc(tag)}</span>`)
          .join("")}
      </div>
    </article>`;
}

/**
 * @param {object} exercise
 * @param {boolean} bookmarked
 * @param {string} [href] override detail link
 */
function exerciseCardMarkup(exercise, bookmarked = false, href) {
  const to = href ?? `exercise.html?id=${encodeURIComponent(exercise.id)}`;
  return `
    <article class="exercise-card">
      <div class="exercise-card__media">
        <a href="${attr(to)}" tabindex="-1" aria-hidden="true">
          ${exerciseFigureMarkup({ exercise })}
        </a>
        <span class="exercise-card__media-label">${exercise.referenceImage ? "AI 姿势参考" : "步骤示意"}</span>
        <button
          type="button"
          class="bookmark-btn${bookmarked ? " is-active" : ""}"
          data-bookmark="${attr(exercise.id)}"
          aria-label="${bookmarked ? "取消收藏" : "收藏"}${attr(exercise.title)}"
          aria-pressed="${bookmarked}"
        >${icon("Bookmark", 17)}</button>
      </div>
      <div class="exercise-card__body">
        <div class="exercise-card__meta">
          <span>${esc(exercise.regionIds.map(regionName).join(" · "))}</span>
          <span aria-hidden="true">·</span>
          <span>${esc(exercise.goals.join(" / "))}</span>
        </div>
        <h3><a href="${attr(to)}">${esc(exercise.title)}</a></h3>
        <p class="exercise-card__summary">${esc(exercise.summary)}</p>
        <div class="exercise-card__facts">
          <span>${icon("Clock3", 14)}约 ${Number(exercise.estimatedDuration)} 分钟</span>
          <span>${icon("Dumbbell", 14)}${exercise.steps.length} 个步骤</span>
          <span>${icon("Wrench", 14)}${esc(exercise.equipment.join(" / "))}</span>
        </div>
      </div>
    </article>`;
}

  __M["components/cards"] = { highlight, articleRowMarkup, exerciseCardMarkup };
})();
