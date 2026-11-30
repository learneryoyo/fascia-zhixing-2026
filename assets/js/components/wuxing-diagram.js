/* components/wuxing-diagram —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { wuxingElements } = __M["data/culture"];
  const { attr, esc } = __M["ui"];

/**
 * Five-phase (五行) diagram.
 *
 * Two layouts share one node set:
 *  - "relation": the five phases sit on a ring in 相生 order, with either the
 *    generating pentagon or the restraining pentagram drawn between them.
 *  - "direction": the traditional 方位配属, north up / south down / east right.
 *
 * Accessibility note: the root is `role="group"`, not `role="img"`, so the five
 * nodes stay reachable by keyboard and screen reader. A `<title>`/`<desc>` pair
 * plus the caption text below the figure carry the equivalent description.
 */

const VB_W = 680;
const VB_H = 520;
const NODE_R = 30;

const RING_ORDER = ["mu", "huo", "tu", "jin", "shui"];
const RING_CENTER = { x: 340, y: 295 };
const RING_RADIUS = 145;

const DIRECTION_POSITION = {
  shui: { x: 340, y: 130 },
  huo: { x: 340, y: 380 },
  mu: { x: 490, y: 255 },
  jin: { x: 190, y: 255 },
  tu: { x: 340, y: 255 },
};

const RELATION_LABEL = { generates: "相生", restrains: "相克" };
const RELATION_READING = {
  generates: "木生火、火生土、土生金、金生水、水生木",
  restrains: "木克土、土克水、水克火、火克金、金克木",
};

const GENERATES_EDGES = [
  ["mu", "huo"],
  ["huo", "tu"],
  ["tu", "jin"],
  ["jin", "shui"],
  ["shui", "mu"],
];

const RESTRAINS_EDGES = [
  ["mu", "tu"],
  ["tu", "shui"],
  ["shui", "huo"],
  ["huo", "jin"],
  ["jin", "mu"],
];

const ringPosition = (id) => {
  const index = RING_ORDER.indexOf(id);
  const angle = (-90 + index * 72) * (Math.PI / 180);
  return {
    x: RING_CENTER.x + RING_RADIUS * Math.cos(angle),
    y: RING_CENTER.y + RING_RADIUS * Math.sin(angle),
  };
};

/** Trim a segment so it stops short of both node circles. */
const connect = (from, to) => {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const gap = NODE_R + 8;
  return {
    x1: from.x + (dx / len) * gap,
    y1: from.y + (dy / len) * gap,
    x2: to.x - (dx / len) * gap,
    y2: to.y - (dy / len) * gap,
  };
};

const accentOf = (id) => {
  const element = wuxingElements.find((item) => item.id === id);
  return element ? `var(${element.uiAccent})` : "var(--ink)";
};

/**
 * @param {object} options
 * @param {"relation"|"direction"} [options.mode]
 * @param {"generates"|"restrains"} [options.relation]
 * @param {string} [options.selectedId]
 * @param {string} [options.idSuffix]  unique suffix for internal SVG ids
 */
function wuxingDiagramMarkup({
  mode = "relation",
  relation = "generates",
  selectedId = "mu",
  idSuffix = "main",
} = {}) {
  const edges = relation === "generates" ? GENERATES_EDGES : RESTRAINS_EDGES;
  const positionOf = (id) => (mode === "relation" ? ringPosition(id) : DIRECTION_POSITION[id]);
  const isGenerates = relation === "generates";
  const arrowGenerates = `wx-arrow-generates-${idSuffix}`;
  const arrowRestrains = `wx-arrow-restrains-${idSuffix}`;

  const edgeLayer =
    mode === "relation"
      ? edges
          .map(([from, to]) => {
            const line = connect(positionOf(from), positionOf(to));
            return `<line
              x1="${line.x1.toFixed(2)}" y1="${line.y1.toFixed(2)}"
              x2="${line.x2.toFixed(2)}" y2="${line.y2.toFixed(2)}"
              stroke="${isGenerates ? "var(--wx-mu)" : "var(--wx-tu)"}"
              stroke-width="1.6"
              ${isGenerates ? "" : 'stroke-dasharray="5 4"'}
              stroke-linecap="round"
              marker-end="url(#${isGenerates ? arrowGenerates : arrowRestrains})"
              opacity="0.75"
            ></line>`;
          })
          .join("")
      : "";

  const centerLayer =
    mode === "relation"
      ? `<circle cx="${RING_CENTER.x}" cy="${RING_CENTER.y}" r="52" fill="none"
                 stroke="var(--border)" stroke-width="0.5" stroke-dasharray="2 4"></circle>
         <text x="${RING_CENTER.x}" y="${RING_CENTER.y - 6}" text-anchor="middle"
               class="wuxing-diagram__center-label">五行</text>
         <text x="${RING_CENTER.x}" y="${RING_CENTER.y + 12}" text-anchor="middle"
               class="wuxing-diagram__center-sub">关系视图</text>`
      : `<rect x="150" y="90" width="380" height="330" rx="16" fill="var(--surface-soft)"
               stroke="var(--border)" stroke-width="0.5"></rect>
         <line x1="340" y1="90" x2="340" y2="420" stroke="var(--border)" stroke-width="0.5" stroke-dasharray="3 5"></line>
         <line x1="150" y1="255" x2="530" y2="255" stroke="var(--border)" stroke-width="0.5" stroke-dasharray="3 5"></line>
         <text x="340" y="78" text-anchor="middle" class="wuxing-diagram__axis">北</text>
         <text x="340" y="440" text-anchor="middle" class="wuxing-diagram__axis">南</text>
         <text x="132" y="259" text-anchor="middle" class="wuxing-diagram__axis">西</text>
         <text x="548" y="259" text-anchor="middle" class="wuxing-diagram__axis">东</text>
         <text x="340" y="196" text-anchor="middle" class="wuxing-diagram__axis">中央</text>`;

  const nodes = wuxingElements
    .map((element) => {
      const point = positionOf(element.id);
      const isSelected = element.id === selectedId;
      const accent = accentOf(element.id);
      // 金's traditional colour is white; white-on-white would erase the label,
      // so it stays on a light fill and signals selection with ink + a ring.
      const isLight = element.id === "jin";

      const fill = isSelected ? (isLight ? "var(--wx-jin)" : accent) : `var(--wx-${element.id}-soft)`;
      const stroke = isSelected && isLight
        ? "var(--wx-jin-ink)"
        : isSelected
          ? accent
          : `var(--wx-${element.id}-line)`;
      const textColor = isLight
        ? "var(--wx-jin-ink)"
        : isSelected
          ? "#fffefa"
          : "var(--ink)";

      return `
        <g
          class="wuxing-node${isSelected ? " is-selected" : ""}"
          data-wuxing="${attr(element.id)}"
          role="button"
          tabindex="0"
          aria-pressed="${isSelected}"
          aria-label="${attr(element.name)}，传统色类${attr(element.traditionalColorCategory)}，编辑策划主题「${attr(element.editorialTheme)}」"
        >
          <circle cx="${point.x}" cy="${point.y}" r="${NODE_R + 4}" fill="transparent"></circle>
          ${
            isSelected
              ? `<circle cx="${point.x}" cy="${point.y}" r="${NODE_R + 6}" fill="none"
                         stroke="${isLight ? "var(--wx-jin-ink)" : accent}" stroke-width="1"
                         stroke-dasharray="3 3" opacity="0.55"></circle>`
              : ""
          }
          <circle cx="${point.x}" cy="${point.y}" r="${NODE_R}" fill="${fill}"
                  stroke="${stroke}" stroke-width="${isSelected ? 1.5 : 0.5}"></circle>
          <text x="${point.x}" y="${point.y - 3}" text-anchor="middle"
                class="wuxing-diagram__glyph" fill="${textColor}">${esc(element.name)}</text>
          <text x="${point.x}" y="${point.y + 15}" text-anchor="middle"
                class="wuxing-diagram__glyph-sub" fill="${textColor}">${esc(element.editorialTheme)}</text>
        </g>`;
    })
    .join("");

  const title =
    mode === "relation"
      ? `五行关系图：当前显示${RELATION_LABEL[relation]}`
      : "五行方位配属图";

  const desc =
    mode === "relation"
      ? `五个主题沿圆环按相生顺序排列，当前显示${RELATION_LABEL[relation]}。${RELATION_READING[relation]}。图下方的文字列表提供等效内容。`
      : "按上北下南、左西右东排列：水在北方，火在南方，木在东方，金在西方，土居中央。这是方位配属示意，与圆环关系图的空间含义不同。";

  const caption =
    mode === "relation"
      ? `当前显示：${RELATION_LABEL[relation]}　·　${RELATION_READING[relation]}`
      : "方位配属示意　·　与圆环关系图的空间含义不同";

  return `
    <svg
      class="wuxing-diagram"
      viewBox="0 0 ${VB_W} ${VB_H}"
      role="group"
      aria-labelledby="wuxing-title-${idSuffix}"
      aria-describedby="wuxing-desc-${idSuffix}"
    >
      <title id="wuxing-title-${idSuffix}">${esc(title)}</title>
      <desc id="wuxing-desc-${idSuffix}">${esc(desc)}</desc>

      <defs>
        <marker id="${arrowGenerates}" viewBox="0 0 10 10" refX="8" refY="5"
                markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="var(--wx-mu)" stroke-width="1.6"
                stroke-linecap="round" stroke-linejoin="round"></path>
        </marker>
        <marker id="${arrowRestrains}" viewBox="0 0 10 10" refX="8" refY="5"
                markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M2 1L8 5L2 9" fill="none" stroke="var(--wx-tu)" stroke-width="1.6"
                stroke-linecap="round" stroke-linejoin="round"></path>
        </marker>
      </defs>

      <g class="wuxing-diagram__legend">
        <rect x="40" y="20" width="600" height="34" rx="8" fill="var(--surface-soft)"
              stroke="var(--border)" stroke-width="0.5"></rect>
        <line x1="58" y1="37" x2="92" y2="37" stroke="var(--wx-mu)" stroke-width="1.6"
              marker-end="url(#${arrowGenerates})" opacity="${isGenerates ? 1 : 0.28}"></line>
        <text x="102" y="41" class="wuxing-diagram__legend-text">实线箭头：相生</text>
        <line x1="246" y1="37" x2="280" y2="37" stroke="var(--wx-tu)" stroke-width="1.6"
              stroke-dasharray="4 3" marker-end="url(#${arrowRestrains})"
              opacity="${isGenerates ? 0.28 : 1}"></line>
        <text x="290" y="41" class="wuxing-diagram__legend-text">虚线箭头：相克</text>
        <text x="432" y="41" class="wuxing-diagram__legend-hint">同一时间只显示一组</text>
      </g>

      ${edgeLayer}
      ${centerLayer}
      ${nodes}

      <text x="340" y="492" text-anchor="middle" class="wuxing-diagram__caption">${esc(caption)}</text>
    </svg>`;
}

/**
 * Delegate selection on diagram nodes.
 * @param {HTMLElement} root
 * @param {(id:string)=>void} onSelect
 * @returns {() => void} teardown
 */
function bindWuxingDiagram(root, onSelect) {
  if (!root) return () => {};

  const onClick = (event) => {
    const node = event.target.closest("[data-wuxing]");
    if (!node || !root.contains(node)) return;
    onSelect(node.dataset.wuxing);
  };

  const onKey = (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const node = event.target.closest("[data-wuxing]");
    if (!node) return;
    event.preventDefault();
    const id = node.dataset.wuxing;
    onSelect(id);
    // Selection may replace the SVG; keep keyboard focus on the new node.
    Array.from(root.querySelectorAll("[data-wuxing]")).find((item) => item.dataset.wuxing === id)?.focus();
  };

  root.addEventListener("click", onClick);
  root.addEventListener("keydown", onKey);
  return () => {
    root.removeEventListener("click", onClick);
    root.removeEventListener("keydown", onKey);
  };
}

  __M["components/wuxing-diagram"] = { wuxingDiagramMarkup, bindWuxingDiagram };
})();
