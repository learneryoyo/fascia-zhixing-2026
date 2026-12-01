/* components/comic-panel —— 漫画分格、下潜深度指示与依据展开 */
(function () {
  const { attr, esc } = __M["ui"];
  const { icon } = __M["icons"];
  const { citationListMarkup } = __M["components/sources"];
  const { comic, tagLabels } = __M["data/comic"];

  const pad = (n) => String(n).padStart(2, "0");
  const total = comic.panels.length;

  /** 这一格要显示的标签：显式标签，加上“含漫画夸张句”的自动标签。 */
  function tagsOf(panel) {
    const tags = [...(panel.tags || [])];
    if ((panel.lines || []).some((line) => line.joke) && !tags.includes("joke")) tags.push("joke");
    return tags;
  }

  function tagsMarkup(panel) {
    const tags = tagsOf(panel);
    if (!tags.length) return "";
    return `<ul class="comic-tags" aria-label="这一格的性质">${tags
      .map(
        (tag) =>
          `<li class="comic-tag comic-tag--${attr(tag)}">${esc(tagLabels[tag] || tag)}</li>`,
      )
      .join("")}</ul>`;
  }

  function imageMarkup(panel, index) {
    const image = panel.image;
    if (!image) return "";
    return `
      <figure class="comic-figure">
        <img
          src="${attr(image.src)}"
          srcset="${attr(image.small)} 600w, ${attr(image.src)} ${image.width}w"
          sizes="(max-width: 899px) 100vw, 640px"
          width="${image.width}"
          height="${image.height}"
          alt="${attr(image.alt)}"
          ${index === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}
          decoding="async"
        />
      </figure>`;
  }

  function captionsMarkup(panel) {
    if (!panel.lines || !panel.lines.length) return "";
    return `<div class="comic-captions">${panel.lines
      .map((line) => {
        const cls = ["comic-caption"];
        if (line.joke) cls.push("comic-caption--joke");
        if (line.quote) cls.push("comic-caption--quote");
        return `<p class="${cls.join(" ")}">${esc(line.text)}</p>`;
      })
      .join("")}</div>`;
  }

  function definitionsMarkup(panel) {
    if (!panel.definitions) return "";
    return `
      <ol class="comic-defs" aria-label="筋膜的三套口径">
        ${panel.definitions
          .map(
            (item, i) => `
          <li class="comic-def">
            <span class="comic-def__no" aria-hidden="true">${i + 1}</span>
            <strong>${esc(item.name)}</strong>
            <span>${esc(item.text)}</span>
          </li>`,
          )
          .join("")}
      </ol>`;
  }

  function takeawaysMarkup(panel) {
    if (!panel.takeaways) return "";
    return `
      <div class="comic-takeaways">
        <h3>带走三句</h3>
        <ol>${panel.takeaways.map((text) => `<li>${esc(text)}</li>`).join("")}</ol>
      </div>`;
  }

  function extraMarkup(panel) {
    const extra = panel.extra;
    if (!extra) return "";
    return `
      <details class="comic-extra">
        <summary><span class="comic-tag comic-tag--${attr(extra.tag)}">${esc(tagLabels[extra.tag] || "")}</span>${esc(extra.title)}</summary>
        <p>${esc(extra.text)}</p>
        ${citationListMarkup(extra.citations)}
      </details>`;
  }

  function basisMarkup(panel) {
    const hasCitations = panel.citations && panel.citations.length;
    const links = [];
    if (panel.articleId) {
      links.push(
        `<a class="inline-link" href="article.html?id=${attr(panel.articleId)}">读完整说明${icon("ArrowRight", 14)}</a>`,
      );
    }
    if (panel.mythLink) {
      links.push(
        `<a class="inline-link" href="library.html">看更多说法核查${icon("ArrowRight", 14)}</a>`,
      );
    }
    if (!hasCitations) {
      return `
        <p class="comic-basis comic-basis--none">这一格只交代场景，不含需要来源的事实陈述。</p>`;
    }
    return `
      <details class="comic-basis">
        <summary>这格的依据</summary>
        ${citationListMarkup(panel.citations)}
        <p class="comic-basis__note">来源均为演示内容，待专业审核；核验状态以各来源标注为准。</p>
        ${links.length ? `<p class="comic-basis__links">${links.join("")}</p>` : ""}
      </details>`;
  }

  function ctasMarkup(panel) {
    if (!panel.ctas) return "";
    return `
      <div class="comic-ctas">
        ${panel.ctas
          .map(
            (cta, i) =>
              `<a class="btn ${i === 0 ? "btn--primary" : "btn--secondary"}" href="${attr(cta.href)}">${esc(cta.label)}${icon("ArrowRight", 16)}</a>`,
          )
          .join("")}
      </div>`;
  }

  function panelMarkup(panel, index) {
    const titleId = `panel-${panel.id}-title`;
    return `
      <article
        class="comic-panel"
        id="panel-${attr(panel.id)}"
        data-panel
        data-depth="${attr(panel.depth)}"
        aria-labelledby="${attr(titleId)}"
      >
        <header class="comic-panel__head">
          <span class="comic-panel__no">${pad(panel.n)} / ${pad(total)}</span>
          <h2 id="${attr(titleId)}">${esc(panel.title)}</h2>
        </header>
        ${imageMarkup(panel, index)}
        ${definitionsMarkup(panel)}
        ${captionsMarkup(panel)}
        ${takeawaysMarkup(panel)}
        ${panel.note ? `<p class="comic-note">${esc(panel.note)}</p>` : ""}
        ${panel.notice ? `<p class="comic-notice">${icon("Info", 15)}<span>${esc(panel.notice)}</span></p>` : ""}
        ${tagsMarkup(panel)}
        ${extraMarkup(panel)}
        ${basisMarkup(panel)}
        ${ctasMarkup(panel)}
      </article>`;
  }

  /** 侧栏：总剖面图 + 高亮条 + 深度图例。随滚动由页面脚本切换 data-state。 */
  function depthGaugeMarkup() {
    const master = comic.master;
    const marks = comic.depths.flatMap((depth) =>
      (depth.marks || []).map(
        (mark) =>
          `<li class="comic-depth__mark" data-depth="${attr(depth.id)}" style="top:${mark.at}%">${esc(mark.text)}</li>`,
      ),
    );
    return `
      <aside class="comic-depth" data-depth-gauge data-state="surface" aria-label="剖面示意与下潜深度">
        <div class="comic-depth__figure" data-depth-figure>
          <div class="comic-depth__frame" data-depth-frame>
            <img
              src="${attr(master.src)}"
              srcset="${attr(master.small)} 480w, ${attr(master.src)} ${master.width}w"
              sizes="(max-width: 899px) 100vw, 340px"
              width="${master.width}"
              height="${master.height}"
              alt="${attr(master.alt)}"
              decoding="async"
            />
            <div class="comic-depth__band" data-depth-band aria-hidden="true"></div>
            <ul class="comic-depth__marks" aria-hidden="true">${marks.join("")}</ul>
          </div>
        </div>
        <p class="comic-depth__now"><span class="comic-depth__now-label">当前深度</span><strong data-depth-now>水面之上</strong></p>
        <ol class="comic-depth__legend" aria-label="下潜深度">
          ${comic.depths
            .filter((depth) => depth.id !== "terms")
            .map(
              (depth, i) => `
            <li data-depth="${attr(depth.id)}"${depth.id === "surface" ? ' aria-current="step"' : ""}>
              <span class="comic-depth__dot" aria-hidden="true"></span>${esc(depth.label)}
            </li>`,
            )
            .join("")}
        </ol>
      </aside>`;
  }

  __M["components/comic-panel"] = { panelMarkup, depthGaugeMarkup, tagsOf };
})();
