/* pages/culture-maps —— 三套地图：经筋、肌筋膜经线、经络能说到哪一步 */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { Breadcrumbs, ChapterNav, DemoNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const {
    correspondenceNote,
    fasciologyLimits,
    fasciologyNote,
    mapCorrespondence,
    mapModels,
    mapRows,
    mapSources,
    mapStructure,
    mapWording,
  } = __M["data/maps-compare"];

  const PAGE_TITLE = "三套地图：经筋、经线、经络";

  function heroMarkup() {
    return `
      <header class="cx-hero cx-hero--sub">
        <div class="container">
          ${Breadcrumbs([
            { label: "东方动养", to: "culture.html" },
            { label: "三套地图" },
          ])}
          <p class="eyebrow">东方动养 · 模型对照 / THREE MAPS</p>
          <h1>${esc(PAGE_TITLE)}</h1>
          <p class="cx-hero__lead">
            三套图都在描述“身体里有条路”，但对象、方法、证据都不同，不能互相翻译。
            这一页只回答一个问题：每一套能说到哪一步，从哪里开始不能说。
          </p>
          <div class="cx-hero__meta">
            ${ReviewBadge()}
            <span>不做逐条对号 · 不把相似名称当作同一对象</span>
          </div>
        </div>
      </header>`;
  }

  // ---------- 01 对照表 ----------

  function tableMarkup() {
    return `
      <table class="cx-compare__table">
        <caption class="sr-only">经筋、肌筋膜经线、经络三套模型的对照</caption>
        <thead>
          <tr>
            <th scope="col"><span class="mono">行目</span></th>
            ${mapModels
              .map(
                (model) => `
              <th scope="col">
                <strong>${esc(model.name)}</strong>
                <span>${esc(model.caption)}</span>
              </th>`,
              )
              .join("")}
          </tr>
        </thead>
        <tbody>
          ${mapRows
            .map(
              (row) => `
            <tr class="${row.tone ? `is-${attr(row.tone)}` : ""}">
              <th scope="row">${esc(row.label)}</th>
              ${mapModels
                .map((model) => `<td>${esc(row.cells[model.id] || "")}</td>`)
                .join("")}
            </tr>`,
            )
            .join("")}
        </tbody>
      </table>`;
  }

  function cardsMarkup() {
    return `
      <div class="cx-compare__cards">
        ${mapModels
          .map(
            (model) => `
          <article class="cx-model-card">
            <header>
              <h3>${esc(model.name)}</h3>
              <span>${esc(model.caption)}</span>
            </header>
            <p class="cx-model-card__summary">${esc(model.summary)}</p>
            <dl>
              ${mapRows
                .map(
                  (row) => `
                <div class="${row.tone ? `is-${attr(row.tone)}` : ""}">
                  <dt>${esc(row.label)}</dt>
                  <dd>${esc(row.cells[model.id] || "")}</dd>
                </div>`,
                )
                .join("")}
            </dl>
          </article>`,
          )
          .join("")}
      </div>`;
  }

  function compareSection() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "01",
            eyebrow: "对照表",
            title: "同样的行目，三套答案不一样",
            description:
              "先看“描述的对象”“是否讲力的传递”“是否入脏腑”三行：它们决定了三套材料能不能放在一起比较。手机上是三张纵向卡片。",
          })}
          <div class="cx-compare">
            ${tableMarkup()}
            ${cardsMarkup()}
          </div>
          <p class="culture-fineprint">
            “证据层级”一栏只标这一套材料本身的性质，不评价它的价值。古籍文本不因年代久远而更权威，作者推测也不因是新说法而更可靠。
          </p>
        </div>
      </section>`;
  }

  // ---------- 02 三级对应 ----------

  function correspondenceSection() {
    return `
      <section class="section section--tight section--tint">
        <div class="container">
          ${SectionHeading({
            index: "02",
            eyebrow: "经线与经络",
            title: "三级对应：高度重合、部分重合、有些牵强",
            description:
              "《解剖列车》附录 3 自己把经线与经脉的相似程度分成三档。这里照抄措辞分栏，不改写成“一致”。",
          })}
          <div class="cx-tiers">
            ${mapCorrespondence
              .map(
                (tier) => `
              <div class="cx-tier cx-tier--${attr(tier.id)}">
                <h3>${esc(tier.label)}</h3>
                <ul>
                  ${tier.pairs.map((pair) => `<li>${esc(pair)}</li>`).join("")}
                </ul>
                <p>${esc(tier.note)}</p>
              </div>`,
              )
              .join("")}
          </div>
          <p class="culture-fineprint">${esc(correspondenceNote)}</p>
        </div>
      </section>`;
  }

  // ---------- 03 结构差别示意 ----------

  function structureDiagram() {
    return `
      <figure class="cx-structure">
        <svg viewBox="0 0 520 260" role="img" aria-label="示意图：左侧一条线只在同侧走行，不跨过中间的竖线；右侧一条线跨过竖线连到对侧。只表示走向关系，不表示人体路径。">
          <line class="cx-structure__axis" x1="260" y1="18" x2="260" y2="242" />
          <text class="cx-structure__axis-label" x="260" y="14" text-anchor="middle">身体中线</text>

          <g class="cx-structure__same">
            <path d="M110 40 C 150 90, 150 170, 110 220" />
            <circle cx="110" cy="40" r="4" />
            <circle cx="110" cy="220" r="4" />
          </g>
          <text class="cx-structure__label" x="130" y="252" text-anchor="middle">同侧走行 · 不跨中线</text>

          <g class="cx-structure__cross">
            <path d="M410 40 C 150 90, 150 170, 410 220" />
            <circle cx="410" cy="40" r="4" />
            <circle cx="410" cy="220" r="4" />
          </g>
          <text class="cx-structure__label" x="392" y="252" text-anchor="middle">跨过中线 · 连到对侧</text>

          <text class="cx-structure__tag" x="36" y="30">经络</text>
          <text class="cx-structure__tag" x="500" y="30" text-anchor="end">螺旋线 / 功能线</text>
        </svg>
        <figcaption>
          <strong>示意</strong>　${esc(mapStructure.note)}
        </figcaption>
      </figure>`;
  }

  function structureSection() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "03",
            eyebrow: "结构差别",
            title: "最重要的差别：跨不跨中线",
            description: mapStructure.body,
          })}
          ${structureDiagram()}
          <p class="culture-fineprint">
            这一条差别足以说明两套图不是同一张图：一条只在同侧，一条必须到对侧。任何“逐条对号”的说法都要先回答这一点。
          </p>
        </div>
      </section>`;
  }

  // ---------- 04 《筋膜学》的限制 ----------

  function limitsSection() {
    return `
      <section class="section section--tight section--tint">
        <div class="container">
          ${SectionHeading({
            index: "04",
            eyebrow: "作者自己写的限制",
            title: "《筋膜学》把边界写在正文里",
            description:
              "把经络读作筋膜支架是一种解释框架。原书在提出解释的同时写下了这些限制，本站照录，不省略。",
          })}
          <ul class="cx-limits">
            ${fasciologyLimits.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
          <p class="culture-fineprint">${esc(fasciologyNote)}</p>
        </div>
      </section>`;
  }

  // ---------- 05 可以写 / 不能写 ----------

  function wordingSection() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "05",
            eyebrow: "措辞",
            title: "可以写 / 不能写",
            description:
              "同一件事，换一种写法就从“解释框架”变成“结论”。下面四对是这一页最容易被写错的地方。",
          })}
          <div class="cx-wording">
            ${mapWording
              .map(
                (item, index) => `
              <div class="cx-wording__pair">
                <span class="mono">0${index + 1}</span>
                <div class="cx-wording__ok">
                  <strong>${icon("Check", 14)}可以写</strong>
                  <p>${esc(item.publishAs)}</p>
                </div>
                <div class="cx-wording__no">
                  <strong>${icon("X", 14)}不能写</strong>
                  <p>${esc(item.forbidAs)}</p>
                </div>
              </div>`,
              )
              .join("")}
          </div>
        </div>
      </section>`;
  }

  // ---------- 06 回到站内 ----------

  function backSection() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "06",
            eyebrow: "回到站内",
            title: "读完这一页，可以往哪走",
          })}
          <div class="cx-back">
            <a class="cx-back__card" href="lines.html">
              <span class="mono">01 / 经线</span>
              <h3>十二条经线图谱</h3>
              <p>《解剖列车》的 12 条线、车站与轨道，以及按体态筛选的观察顺序。</p>
              <span class="inline-link">打开经线图谱${icon("ArrowRight", 14)}</span>
            </a>
            <a class="cx-back__card" href="culture-jingjin.html">
              <span class="mono">02 / 经筋</span>
              <h3>经筋专题</h3>
              <p>十二经筋的起点、结段与其病，引文按经文、校勘、三家注分层。</p>
              <span class="inline-link">读十二经筋${icon("ArrowRight", 14)}</span>
            </a>
          </div>
          <div class="cx-sources-line">
            ${mapSources
              .map(
                (source) => `
              <p>
                <strong>${esc(source.title)}</strong>
                <span class="mono">${esc(source.locator)}</span>
                ${esc(source.note)}
              </p>`,
              )
              .join("")}
            <p class="cx-sources-line__more">
              完整书目、授权与核验状态见<a href="about.html#sources">资料来源</a>。
            </p>
          </div>
          ${DemoNotice({ compact: true })}
        </div>
      </section>`;
  }

  function mount() {
    startPage("culture");
    setTitle(PAGE_TITLE);

    document.getElementById("main").innerHTML = `
      <div class="page cx-page cx-maps">
        ${heroMarkup()}
        <div class="container">
          ${compareSection()}
          ${correspondenceSection()}
          ${structureSection()}
          ${limitsSection()}
          ${wordingSection()}
          ${ChapterNav({ current: "maps" })}
          ${backSection()}
        </div>
      </div>`;
  }

  mount();

  __M["pages/culture-maps"] = {};
})();
