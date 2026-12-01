/* components/fascia-myths —— 筋膜枪分区图与辟谣卡片 */
(function () {
  const { icon } = __M["icons"];
  const { attr, esc } = __M["ui"];
  const { fasciaMyths, gunZones } = __M["data/posture"];
  const { citationListMarkup } = __M["components/sources"];

  const LEVEL = {
    stop: { label: "禁止直接打", className: "gun-zone--stop" },
    caution: { label: "慎用，避开骨头", className: "gun-zone--caution" },
    ok: { label: "可低档短时", className: "gun-zone--ok" },
  };

  const MYTH_TAGS = [
    { id: "all", label: "全部" },
    { id: "gun", label: "筋膜枪" },
    { id: "stretch", label: "按压放松" },
    { id: "posture", label: "体态矫正" },
    { id: "map", label: "筋膜链" },
  ];

  const LAYOUT = {
    "neck-front": [[100, 86, 22, 14]],
    axilla: [[62, 132, 14, 12], [138, 132, 14, 12]],
    pec: [[78, 150, 18, 16], [122, 150, 18, 16]],
    thigh: [[78, 292, 16, 36], [122, 292, 16, 36]],
    "neck-back": [[100, 84, 16, 16]],
    "upper-trap": [[68, 112, 22, 12], [132, 112, 22, 12]],
    "scapula-medial": [[86, 156, 8, 28], [114, 156, 8, 28]],
    "lumbar-side": [[82, 214, 12, 18], [118, 214, 12, 18]],
    glute: [[78, 258, 18, 16], [122, 258, 18, 16]],
    popliteal: [[78, 338, 12, 10], [122, 338, 12, 10]],
  };

  function bodyOutline() {
    return `
      <ellipse class="gun-map__skin" cx="100" cy="48" rx="26" ry="30"></ellipse>
      <path class="gun-map__skin" d="M100 78c-28 8-46 28-46 58v62c0 28 16 48 46 62 30-14 46-34 46-62v-62c0-30-18-50-46-58z"></path>
      <path class="gun-map__skin" d="M58 128c-16 10-24 36-22 70"></path>
      <path class="gun-map__skin" d="M142 128c16 10 24 36 22 70"></path>
      <path class="gun-map__skin" d="M78 286c-6 28-4 70 2 108"></path>
      <path class="gun-map__skin" d="M122 286c6 28 4 70-2 108"></path>`;
  }

  function zoneShapes(zone, selectedId) {
    const spots = LAYOUT[zone.id] || [];
    const level = LEVEL[zone.level];
    const selected = zone.id === selectedId ? " is-selected" : "";
    return spots
      .map(
        ([cx, cy, rx, ry], index) => `
        <ellipse
          class="gun-zone ${level.className}${selected}"
          data-zone="${attr(zone.id)}"
          cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"
          role="button"
          tabindex="${index === 0 ? "0" : "-1"}"
          aria-label="${attr(zone.name)}，${attr(level.label)}"
          aria-pressed="${zone.id === selectedId}"
        ></ellipse>`,
      )
      .join("");
  }

  function gunMapMarkup(view, selectedId) {
    const zones = gunZones.filter((zone) => zone.view === view);
    return `
      <div class="gun-map">
        <div class="gun-map__toolbar" role="group" aria-label="切换人体视图">
          <button type="button" data-gun-view="front" class="${view === "front" ? "is-active" : ""}" aria-pressed="${view === "front"}">正面</button>
          <button type="button" data-gun-view="back" class="${view === "back" ? "is-active" : ""}" aria-pressed="${view === "back"}">背面</button>
        </div>
        <svg class="gun-map__svg" viewBox="0 0 200 420" role="img" aria-label="筋膜枪使用分区，${view === "front" ? "正面" : "背面"}">
          ${bodyOutline()}
          ${zones.map((zone) => zoneShapes(zone, selectedId)).join("")}
        </svg>
        <ul class="gun-legend">
          <li><i class="gun-dot gun-dot--ok"></i>可低档短时</li>
          <li><i class="gun-dot gun-dot--caution"></i>慎用，避开骨头</li>
          <li><i class="gun-dot gun-dot--stop"></i>禁止直接打</li>
        </ul>
      </div>`;
  }

  function zonePanelMarkup(zone) {
    if (!zone) return `<p class="muted">选择图上的一块区域。</p>`;
    const level = LEVEL[zone.level];
    return `
      <article class="gun-panel" aria-live="polite">
        <p class="gun-panel__level gun-panel__level--${attr(zone.level)}">${esc(level.label)}</p>
        <h3>${esc(zone.name)}</h3>
        <h4>为什么是这一档</h4>
        <p>${esc(zone.why)}</p>
        <h4>常见用法</h4>
        <p>${esc(zone.mistake)}</p>
        <h4>更稳妥的做法</h4>
        <p>${esc(zone.instead)}</p>
        ${
          zone.exerciseId
            ? `<a class="inline-link" href="exercise.html?id=${attr(zone.exerciseId)}">看对应的小动作${icon("ArrowRight", 14)}</a>`
            : ""
        }
        <p class="gun-panel__dose">短时、低强度，不追求酸爽；上述秒数是本站保守提示，不是原书统一剂量。48–72 小时仅作为同部位高强度刺激后的恢复参考，不限制舒适的日常轻活动。</p>
      </article>`;
  }

  function mythCardsMarkup(tag, openId) {
    const items = fasciaMyths.filter((item) => tag === "all" || item.tag === tag);
    return `
      <div class="myth-block">
        <div class="myth-block__head">
          <h3>筋膜说法核查：${fasciaMyths.length} 条常见说法，逐条给结论</h3><p>明确警告：提示风险；过度简化：省略条件；证据不足：尚不能支持；科学边界：不能越过适用范围。</p>
          <div class="myth-tags" role="group" aria-label="按主题筛选说法">
            ${MYTH_TAGS.map(
              (item) => `
              <button type="button" class="chip${tag === item.id ? " chip--active" : ""}" data-myth-tag="${attr(item.id)}" aria-pressed="${tag === item.id}">
                ${esc(item.label)}
              </button>`,
            ).join("")}
          </div>
        </div>
        <div class="myth-grid">
          ${items
            .map((item) => {
              const open = item.id === openId;
              return `
              <article class="myth-card myth-card--${attr(item.verdict)}${open ? " is-open" : ""}">
                <button type="button" class="myth-card__toggle" data-myth-open="${attr(item.id)}" aria-expanded="${open}">
                  <span class="myth-card__badge">${esc(item.verdictLabel)}</span>
                  <strong>${esc(item.claim)}</strong>
                  ${icon(open ? "ChevronLeft" : "ChevronRight", 16)}
                </button>
                ${
                  open
                    ? `<div class="myth-card__body">
                        <p>${esc(item.why)}</p>
                        <p><b>更稳妥的做法</b> ${esc(item.instead)}</p>
                        <footer class="myth-card__sources">
                          ${citationListMarkup(item.citations)}
                          <p class="muted">书内观点与证据边界：临床假说、操作经验和机制解释不等于已证实的疗效指南。</p>
                        </footer>
                        ${
                          item.articleId
                            ? `<a class="inline-link" href="article.html?id=${attr(item.articleId)}">读完整说明${icon("ArrowRight", 14)}</a>`
                            : ""
                        }
                      </div>`
                    : ""
                }
              </article>`;
            })
            .join("")}
        </div>
      </div>`;
  }

  function mythsMarkup({ gunView = "back", gunZone = "neck-back", mythTag = "all", mythOpen = "" } = {}) {
    const zone = gunZones.find((item) => item.id === gunZone && item.view === gunView) || gunZones.find((item) => item.view === gunView);
    return `
      <section class="myths-view" data-myths>
        ${mythCardsMarkup(mythTag, mythOpen)}
        <details data-gun-details><summary>筋膜枪分区图与使用边界</summary>
          <p>颜色只表示使用边界，不表示身体好坏。出现麻木、刺痛或症状加重时停下来。</p>
          <div class="gun-layout">${gunMapMarkup(gunView, zone?.id || "")}${zonePanelMarkup(zone)}</div>
        </details>
      </section>`;
  }

  function bindMyths(root, handlers = {}) {
    if (!root) return;
    root.querySelectorAll("[data-gun-view]").forEach((button) => {
      button.addEventListener("click", () => handlers.onView?.(button.dataset.gunView));
    });
    root.querySelectorAll("[data-zone]").forEach((node) => {
      const select = () => handlers.onZone?.(node.dataset.zone);
      node.addEventListener("click", select);
      node.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        select();
      });
    });
    root.querySelectorAll("[data-myth-tag]").forEach((button) => {
      button.addEventListener("click", () => handlers.onTag?.(button.dataset.mythTag));
    });
    root.querySelectorAll("[data-myth-open]").forEach((button) => {
      button.addEventListener("click", () => handlers.onToggle?.(button.dataset.mythOpen));
    });
  }

  __M["components/fascia-myths"] = { bindMyths, mythsMarkup };
})();
