/* components/exercise-figure —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { attr } = __M["ui"];

/**
 * Exercise step illustrations.
 *
 * Nine hand-drawn line-art poses. Each entry is a list of primitives so the
 * renderer stays a single map instead of nine near-identical JSX blocks:
 *   ["path",  d, { strokeWidth, strokeDasharray, opacity }]
 *   ["circle", { cx, cy, r }, { strokeWidth, strokeDasharray, opacity }]
 */

const P = (d, o = {}) => ["path", d, o];
const C = (cx, cy, r, o = {}) => ["circle", { cx, cy, r }, o];

const FIGURES = {
  neck: [
    C(160, 48, 11, { w: 2.4 }),
    P("M160 59 L160 112"),
    P("M160 112 L150 150"),
    P("M160 112 L170 150"),
    P("M150 150 L120 178"),
    P("M170 150 L200 178"),
    P("M132 196 C146 188 174 188 188 196"),
    P("M146 196 L138 228"),
    P("M174 196 L182 228"),
    P("M128 32 C136 42 144 46 160 46 C176 46 184 42 192 32", { w: 1.6, dash: "4 5", opacity: 0.55 }),
    P("M160 62 C160 78 160 92 160 104", { w: 1.4, opacity: 0.4 }),
  ],
  shoulder: [
    C(160, 44, 11, { w: 2.4 }),
    P("M160 55 L160 104"),
    P("M160 104 L119 80"),
    P("M160 104 L201 80"),
    P("M160 104 L132 156"),
    P("M160 104 L188 156"),
    P("M160 104 L160 214"),
    P("M132 156 L108 210"),
    P("M188 156 L212 210"),
    P("M136 232 C150 224 170 224 184 232"),
    C(119, 80, 16, { w: 1.3, dash: "4 4", opacity: 0.5 }),
    C(201, 80, 16, { w: 1.3, dash: "4 4", opacity: 0.5 }),
    P("M150 92 C160 84 172 84 180 92", { w: 1.3, opacity: 0.45 }),
  ],
  wall: [
    P("M52 26 L52 194", { w: 2.4, opacity: 0.55 }),
    C(98, 50, 11, { w: 2.4 }),
    P("M98 61 L102 120"),
    P("M102 120 L78 168"),
    P("M102 120 L128 166"),
    P("M102 86 L56 62"),
    P("M56 62 L52 34"),
    P("M108 88 L132 62"),
    P("M132 62 L142 34"),
    P("M84 178 L80 216"),
    P("M126 178 L132 216"),
    P("M64 46 C76 38 90 34 102 34", { w: 1.2, dash: "3 5", opacity: 0.5 }),
  ],
  rotation: [
    C(150, 48, 11, { w: 2.4 }),
    P("M150 59 L154 112"),
    P("M154 112 L180 158"),
    P("M154 112 L128 150"),
    P("M154 90 L124 68"),
    P("M154 90 L192 72"),
    P("M156 140 L196 186"),
    P("M130 154 L112 196"),
    P("M196 186 L204 226"),
    P("M112 196 L104 232"),
    P("M122 62 C138 54 160 54 178 62", { w: 1.4, dash: "4 4", opacity: 0.55 }),
    P("M172 74 L196 96", { w: 1.6, opacity: 0.6 }),
    P("M188 88 L202 102 M194 84 L208 98", { w: 1.2, opacity: 0.45 }),
  ],
  chest: [
    P("M88 24 L88 194", { w: 2.4, opacity: 0.55 }),
    P("M232 24 L232 194", { w: 2.4, opacity: 0.55 }),
    C(154, 46, 11, { w: 2.4 }),
    P("M154 57 L158 106"),
    P("M158 106 L126 172"),
    P("M158 106 L188 168"),
    P("M158 84 L94 74"),
    P("M94 74 L88 58"),
    P("M160 86 L216 76"),
    P("M216 76 L224 60"),
    P("M126 172 L114 218"),
    P("M188 168 L204 214"),
    P("M140 94 C150 88 166 88 176 94", { w: 1.3, opacity: 0.45 }),
    P("M92 66 C110 58 132 54 152 54", { w: 1.1, dash: "3 4", opacity: 0.45 }),
  ],
  catcow: [
    P("M56 202 L264 202", { w: 1.5, opacity: 0.3 }),
    C(98, 128, 11, { w: 2.4 }),
    P("M108 136 C128 128 150 134 160 148"),
    P("M160 148 C186 138 210 152 224 172"),
    P("M224 172 L244 188"),
    P("M160 148 L148 198"),
    P("M186 154 L178 198"),
    P("M108 140 L86 196"),
    P("M124 138 L112 194"),
    P("M72 198 L68 210 M276 198 L280 210", { w: 1.2, opacity: 0.35 }),
    P("M162 130 C178 118 196 126 208 148", { w: 1.4, dash: "4 5", opacity: 0.5 }),
  ],
  hinge: [
    C(196, 66, 11, { w: 2.4 }),
    P("M190 75 C176 92 166 106 160 116"),
    P("M160 116 C150 134 148 154 152 176"),
    P("M160 116 L186 120"),
    P("M160 116 L134 126"),
    P("M154 176 L142 228"),
    P("M154 176 L176 224"),
    P("M186 120 L198 156"),
    P("M186 120 L212 146"),
    P("M160 116 L206 104", { w: 1.5, opacity: 0.5 }),
    P("M144 150 L178 136", { w: 1.2, dash: "4 4", opacity: 0.45 }),
    P("M104 230 L110 202 L214 194", { w: 1.6, opacity: 0.4 }),
  ],
  hip: [
    P("M48 206 L272 206", { w: 1.5, opacity: 0.3 }),
    C(160, 48, 11, { w: 2.4 }),
    P("M160 59 L160 106"),
    P("M160 106 L124 160"),
    P("M160 106 L196 160"),
    P("M124 160 L154 206"),
    P("M196 160 L166 206"),
    P("M154 206 L204 200"),
    P("M124 170 L92 204"),
    P("M196 170 L228 204"),
    P("M154 206 L232 206"),
    P("M232 206 L248 164"),
    C(160, 160, 30, { w: 1.2, dash: "4 5", opacity: 0.4 }),
  ],
  side: [
    P("M40 208 L280 208", { w: 1.5, opacity: 0.3 }),
    C(84, 112, 11, { w: 2.4 }),
    P("M92 120 C118 110 146 112 164 122"),
    P("M164 122 C188 130 204 148 212 170"),
    P("M164 122 L168 168"),
    P("M168 168 L210 178"),
    P("M168 168 L160 198"),
    P("M210 178 L246 184"),
    P("M160 198 L198 206"),
    P("M212 170 L248 148", { w: 1.4, opacity: 0.5 }),
    P("M222 158 L246 148", { w: 1.2, dash: "4 4", opacity: 0.45 }),
  ],
};

const renderPrimitive = ([tag, geom, style = {}]) => {
  const { w = 2.6, dash, opacity } = style;
  const extra = [
    dash ? `stroke-dasharray="${attr(dash)}"` : "",
    opacity !== undefined ? `opacity="${opacity}"` : "",
    tag === "path" ? 'stroke-linejoin="round"' : "",
  ]
    .filter(Boolean)
    .join(" ");
  const d =
    tag === "path"
      ? `d="${attr(geom)}"`
      : `cx="${geom.cx}" cy="${geom.cy}" r="${geom.r}"`;
  return `<${tag} ${d} fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" ${extra}></${tag}>`;
};

/**
 * @param {object} options
 * @param {{illustration:string,title:string}} options.exercise
 * @param {string} [options.className]
 */
function exerciseFigureMarkup({ exercise, className = "", preferPhoto = true } = {}) {
  if (preferPhoto && exercise?.referenceImage) {
    return `<img class="exercise-figure exercise-figure--photo ${attr(className)}"
      src="${attr(exercise.referenceImage.src)}"
      srcset="${attr(exercise.referenceImage.small)} 600w, ${attr(exercise.referenceImage.src)} 1200w"
      sizes="(max-width: 760px) 100vw, 50vw" width="${attr(exercise.referenceImage.width || 1200)}" height="${attr(exercise.referenceImage.height || 800)}"
      alt="${attr(exercise.referenceImage.alt)}" loading="lazy" decoding="async"
      data-source="ai-generated" data-review="pending">`;
  }
  const primitives = FIGURES[exercise?.illustration] ?? FIGURES.neck;
  return `
    <svg
      viewBox="0 0 320 240"
      class="exercise-figure ${attr(className)}"
      role="img"
      aria-label="${attr(exercise?.title ?? "")}的步骤示意，非专业示范视频。"
      preserveAspectRatio="xMidYMid meet"
    >
      <rect x="0" y="0" width="320" height="240" fill="none"></rect>
      <g opacity="0.9">${primitives.map(renderPrimitive).join("")}</g>
    </svg>`;
}

const FIGURE_KEYS = Object.keys(FIGURES);

  __M["components/exercise-figure"] = { exerciseFigureMarkup, FIGURE_KEYS };
})();
