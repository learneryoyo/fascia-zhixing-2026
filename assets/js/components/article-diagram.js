/* components/article-diagram —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { attr, esc } = __M["ui"];

/**
 * Article teaching diagrams.
 *
 * Three schematic canvases keyed by article id, drawn on the dark "stage"
 * surface. Labels come from the article's own key points so the diagram never
 * asserts anything the text does not.
 */

const DARK = "var(--ink)";
const LINE = "var(--primary)";
const INK = "var(--primary-line)";
const BRIGHT = "var(--tint)";
const SOFT = "var(--tint-deep)";

const POINT_POSITIONS = [
  { x: 250, y: 122, side: "left" },
  { x: 300, y: 190, side: "right" },
  { x: 230, y: 258, side: "left" },
];

const fasciaDiagram = (labels) => {
  const nodes = [
    [150, 80],
    [120, 190],
    [180, 280],
    [220, 60],
    [500, 280],
    [520, 110],
    [490, 160],
    [560, 200],
    [330, 190],
  ];

  return `
    <svg viewBox="0 0 640 320" role="img" aria-label="筋膜连接教学示意：${attr(
      labels.join("、"),
    )}">
      <rect width="640" height="320" fill="${DARK}"></rect>
      <g stroke="${LINE}" stroke-width="1.2" opacity="0.7" fill="none">
        <path d="M150 80 C230 110 260 170 330 190 C400 210 430 260 500 280"></path>
        <path d="M120 190 C200 180 260 120 330 150 C400 180 430 130 520 110"></path>
        <path d="M180 280 C240 240 280 230 330 190 C380 150 430 190 490 160"></path>
        <path d="M220 60 C280 100 300 140 330 190 C360 240 400 250 450 250"></path>
        <path d="M90 140 C180 160 270 200 330 190 C410 180 470 220 560 200"></path>
      </g>
      ${nodes
        .map(
          ([x, y], index) => `
        <g>
          <circle cx="${x}" cy="${y}" r="${index === 8 ? 6 : 3.5}" fill="${
            index === 8 ? BRIGHT : INK
          }"></circle>
          <circle cx="${x}" cy="${y}" r="12" fill="none" stroke="${LINE}" stroke-width="0.6" opacity="0.55"></circle>
        </g>`,
        )
        .join("")}
      <g fill="${INK}" font-size="12" font-family="system-ui, sans-serif">
        <text x="42" y="70">${esc(labels[0] ?? "浅层筋膜")}</text>
        <text x="470" y="300">${esc(labels[1] ?? "肌间隔")}</text>
        <text x="452" y="80">${esc(labels[2] ?? "胸腰筋膜")}</text>
      </g>
      <text x="330" y="304" text-anchor="middle" fill="${LINE}" font-size="10" letter-spacing="2">NETWORK SCHEMATIC / 教学示意</text>
    </svg>`;
};

const painDiagram = () => {
  const satellites = [
    { x: 140, y: 90, label: "组织负荷" },
    { x: 500, y: 90, label: "睡眠与压力" },
    { x: 140, y: 238, label: "注意力与预期" },
    { x: 500, y: 238, label: "活动与环境" },
  ];

  return `
    <svg viewBox="0 0 640 320" role="img" aria-label="疼痛与活动因素示意，不表示个人诊断">
      <rect width="640" height="320" fill="${DARK}"></rect>
      <circle cx="320" cy="160" r="64" fill="none" stroke="${BRIGHT}" stroke-width="1.2" opacity="0.8"></circle>
      <circle cx="320" cy="160" r="6" fill="${BRIGHT}"></circle>
      <text x="320" y="146" text-anchor="middle" fill="${BRIGHT}" font-size="13" font-family="system-ui, sans-serif">疼痛体验</text>
      <text x="320" y="166" text-anchor="middle" fill="var(--primary-line)" font-size="10" font-family="system-ui, sans-serif">多种因素共同参与</text>
      ${satellites
        .map(
          ({ x, y, label }) => `
        <g>
          <line x1="${x}" y1="${y}" x2="320" y2="160" stroke="${LINE}" stroke-width="1" stroke-dasharray="4 5"></line>
          <circle cx="${x}" cy="${y}" r="30" fill="var(--stage)" stroke="${LINE}" stroke-width="1"></circle>
          <text x="${x}" y="${y + 4}" text-anchor="middle" fill="${SOFT}" font-size="11" font-family="system-ui, sans-serif">${esc(
            label,
          )}</text>
        </g>`,
        )
        .join("")}
      <text x="320" y="300" text-anchor="middle" fill="${LINE}" font-size="10" letter-spacing="2">BIOPSYCHOSOCIAL SCHEMATIC / 概念示意</text>
    </svg>`;
};

const locationDiagram = (labels) => `
  <svg viewBox="0 0 640 320" role="img" aria-label="人体部位示意：${attr(labels.join("、"))}">
    <rect width="640" height="320" fill="${DARK}"></rect>
    <g fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity="0.9">
      <ellipse cx="320" cy="52" rx="23" ry="30"></ellipse>
      <path d="M310 82 L310 100 M330 82 L330 100"></path>
      <path d="M320 100 C280 108 250 110 230 124"></path>
      <path d="M320 100 C360 108 390 110 410 124"></path>
      <path d="M238 128 C226 170 222 215 232 262"></path>
      <path d="M402 128 C414 170 418 215 408 262"></path>
      <path d="M244 262 C270 278 370 278 396 262"></path>
      <path d="M260 272 C250 294 250 310 252 320"></path>
      <path d="M380 272 C390 294 390 310 388 320"></path>
      <path d="M232 190 C200 208 184 236 180 264"></path>
      <path d="M408 190 C440 208 456 236 460 264"></path>
    </g>
    <g fill="none" stroke="${LINE}" stroke-width="1" opacity="0.6">
      <path d="M320 140 C320 190 320 230 320 270" stroke-dasharray="3 6"></path>
      <path d="M268 160 C288 184 300 196 310 210"></path>
      <path d="M372 160 C352 184 340 196 330 210"></path>
    </g>
    ${POINT_POSITIONS.map((point, index) => {
      const label = esc(labels[index] ?? `结构 ${index + 1}`);
      const leader =
        point.side === "left"
          ? `<line x1="${point.x - 14}" y1="${point.y}" x2="96" y2="${point.y}" stroke="${LINE}" stroke-width="0.8"></line>
             <text x="92" y="${point.y + 4}" text-anchor="end" fill="${SOFT}" font-size="11" font-family="system-ui, sans-serif">${label}</text>`
          : `<line x1="${point.x + 14}" y1="${point.y}" x2="544" y2="${point.y}" stroke="${LINE}" stroke-width="0.8"></line>
             <text x="548" y="${point.y + 4}" fill="${SOFT}" font-size="11" font-family="system-ui, sans-serif">${label}</text>`;
      return `
        <g>
          <circle cx="${point.x}" cy="${point.y}" r="5" fill="${BRIGHT}"></circle>
          <circle cx="${point.x}" cy="${point.y}" r="12" fill="none" stroke="var(--warm)" stroke-width="1" opacity="0.8"></circle>
          ${leader}
        </g>`;
    }).join("")}
    <text x="320" y="308" text-anchor="middle" fill="${LINE}" font-size="10" letter-spacing="2">LOCATION SCHEMATIC / 部位示意，非医学级解剖</text>
  </svg>`;

/**
 * @param {{id:string}} article
 * @param {string[]} labels
 */
function articleDiagramMarkup(article, labels = []) {
  const canvas =
    article?.id === "art-what-is-fascia"
      ? fasciaDiagram(labels)
      : article?.id === "art-pain-uncertainty"
        ? painDiagram()
        : locationDiagram(labels);

  return `
    <figure class="article-diagram">
      <div class="article-diagram__canvas">${canvas}</div>
      <figcaption>图示仅用于定位与概念说明，不用于个体判断。</figcaption>
    </figure>`;
}

  __M["components/article-diagram"] = { articleDiagramMarkup };
})();
