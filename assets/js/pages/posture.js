/* pages/posture —— 久坐体态：现状、筋膜联动、30 秒复测与核查 */
(function () {
  const { setTitle, startPage } = __M["page"];
  const { icon } = __M["icons"];
  const { ReviewBadge, EmptyState, attr, esc } = __M["ui"];
  const { bodyMapMarkup, bindBodyMap, setBodyMapState } = __M["components/body-map"];
  const { createRetest, retestMarkup } = __M["components/retest"];
  const { openSideSheet } = __M["components/dialogs"];
  const { citationListMarkup, sourceListMarkup } = __M["components/sources"];
  const { postureById: legacyPostureById } = __M["data/posture"];
  const { exerciseById } = __M["data/exercises"];
  const { lines } = __M["data/lines"];
  const { sourceById } = __M["data/sources"];
  const {
    patternsByGroup,
    postureById,
    postureEvidenceNotes,
    postureGroupById,
    postureGroups,
    postureGuesses,
    postureMyths,
    posturePatterns,
    posturePrinciples,
    postureProfileMap,
    postureQuickChecks,
    postureRegionMap,
    postureSceneMap,
  } = __M["data/posture-atlas"];

  const RETEST_INITIAL = { before: "", after: "", phase: "idle", remaining: 30 };
  const STAGE_TABS = [
    { id: "current", label: "现状" },
    { id: "link", label: "联动" },
    { id: "do", label: "动手" },
  ];

  const state = {
    scene: "screen",
    selectedId: postureSceneMap.screen || posturePatterns[0].id,
    previewId: "",
    stageTab: "current",
    pattern: "",
    checkId: postureQuickChecks[0]?.id || "",
  };

  let activeSheet = null;
  let retest = null;
  let lastWorkbenchId = "";

  const sourceName = (id) => sourceById(id)?.shortTitle || "来源待登记";

  const selectedPattern = () =>
    postureById(state.selectedId) || postureById(postureSceneMap[state.scene]) || posturePatterns[0];

  const patternByRegion = (regionId) => {
    const direct = postureRegionMap[regionId];
    return postureById(direct) || posturePatterns.find((item) => item.regionId === regionId);
  };

  const legacyFor = (pattern) => {
    const id = postureProfileMap[pattern.id];
    return id ? legacyPostureById(id) : null;
  };

  const lineFor = (id) => lines.find((line) => line.id === id);

  const leadingOf = (pattern) =>
    pattern.prevalence?.[0] || { value: "暂无", label: "暂无人群数据", note: "", sourceId: "" };

  const evidenceClass = (pattern) =>
    pattern.evidence?.tone === "green"
      ? "posture-ev--good"
      : pattern.evidence?.tone === "warm"
        ? "posture-ev--warn"
        : "";

  const citedSourceIds = [
    ...new Set(
      [
        ...posturePatterns.flatMap((item) => item.citations.map((citation) => citation.sourceId)),
        ...postureEvidenceNotes.map((item) => item.sourceId),
        ...postureMyths.map((item) => item.sourceId),
        ...postureGuesses.map((item) => item.sourceId),
      ].filter(Boolean),
    ),
  ];

  const guessSourceIds = new Set(postureGuesses.map((item) => item.sourceId));
  const otherNotes = postureEvidenceNotes;

  // ---------- URL ----------

  function readUrl() {
    const params = new URLSearchParams(window.location?.search || "");
    const pattern = postureById(params.get("pattern"));
    if (pattern) {
      state.pattern = pattern.id;
      state.selectedId = pattern.id;
      state.scene = pattern.group;
      return;
    }
    const scene = params.get("scene");
    state.scene = postureGroups.some((group) => group.id === scene) ? scene : "screen";
    state.selectedId = postureSceneMap[state.scene] || posturePatterns[0].id;
  }

  function writeUrl() {
    const params = new URLSearchParams();
    params.set("scene", state.scene);
    if (state.pattern) params.set("pattern", state.pattern);
    try {
      history.replaceState(null, "", `${window.location.pathname}?${params}${window.location.hash || ""}`);
    } catch {
      /* file:// 下浏览器禁止改写地址，忽略即可 */
    }
  }

  // ---------- shared markup ----------

  function heading(index, eyebrow, title, description) {
    return `
      <div class="posture-heading">
        <span class="posture-heading__index mono">${esc(index)}</span>
        <div>
          <span class="eyebrow">${esc(eyebrow)}</span>
          <h2>${esc(title)}</h2>
          <p>${esc(description)}</p>
        </div>
      </div>`;
  }

  function subhead(eyebrow, title, description) {
    return `
      <div class="posture-subhead">
        <span class="eyebrow">${esc(eyebrow)}</span>
        <h3>${esc(title)}</h3>
        ${description ? `<p>${esc(description)}</p>` : ""}
      </div>`;
  }

  function lineTag(line, withStations = false) {
    if (!line) return "";
    const stations = withStations
      ? `<span class="stage-label">${esc((line.stations || []).slice(0, 3).join(" → "))}</span>`
      : "";
    return `
      <a class="posture-line${withStations ? " posture-line--stack" : ""}" href="lines.html?line=${attr(line.id)}">
        <span class="mono">${esc(line.abbr)}</span>
        <strong>${esc(line.name)}</strong>
        ${stations}
      </a>`;
  }

  function lineTags(pattern, withStations = false) {
    const items = (pattern.lineIds || []).map(lineFor).filter(Boolean);
    if (!items.length) return `<span class="stage-empty">相关经线待补充。</span>`;
    return items.map((line) => lineTag(line, withStations)).join("");
  }

  // ---------- hero + stage ----------

  function chainFor(pattern) {
    const legacy = legacyFor(pattern);
    return legacy
      ? {
          active: true,
          shortRegionId: legacy.shortSide.regionId,
          longRegionId: legacy.longSide.regionId,
        }
      : null;
  }

  function mapMarkup(pattern, slot, scale) {
    return bodyMapMarkup({
      selectedRegionId: pattern.regionId,
      selectedStructureId: pattern.structureId,
      view: pattern.view,
      scale,
      slot,
      tensionChain: chainFor(pattern),
    });
  }

  /**
   * 真实肌肉模型有 460 个表面，重建画布等于重新上传全部顶点。
   * 画布已存在时只改状态属性，让渲染循环自己重画；没有画布才首次渲染并绑定。
   */
  function paintMap(host, pattern, slot, scale) {
    if (!host) return;
    if (host.querySelector(".body-map")) {
      setBodyMapState(host, {
        regionId: pattern.regionId,
        structureId: pattern.structureId,
        view: pattern.view,
        scale,
        tensionChain: chainFor(pattern),
      });
      return;
    }
    host.innerHTML = mapMarkup(pattern, slot, scale);
    bindBodyMap(host, { onSelectRegion: selectRegion });
  }

  function stageLegendMarkup(pattern) {
    const legacy = legacyFor(pattern);
    if (!legacy) {
      return `<span><em>该模式暂无两侧对照；只高亮部位与相关经线。</em></span>`;
    }
    return `
      <span><i class="stage-dot stage-dot--long" aria-hidden="true"></i>常感酸的一侧</span>
      <span><i class="stage-dot stage-dot--short" aria-hidden="true"></i>建议先看的一侧</span>
      <em>颜色是教学分组，不是体检结果</em>`;
  }

  function stageSidesMarkup(pattern) {
    const legacy = legacyFor(pattern);
    if (!legacy) {
      return `<p class="stage-empty">该模式暂无两侧对照。只标出身体部位和相关经线，不补写酸痛侧。</p>`;
    }
    return `
      <div class="stage-sides">
        <div class="stage-side">
          <span class="stage-dot stage-dot--long" aria-hidden="true"></span>
          <div>
            <strong>常感酸：${esc(legacy.longSide.label)}</strong>
            <p>${esc(legacy.longSide.note)}</p>
          </div>
        </div>
        <div class="stage-side">
          <span class="stage-dot stage-dot--short" aria-hidden="true"></span>
          <div>
            <strong>建议先看：${esc(legacy.shortSide.label)}</strong>
            <p>${esc(legacy.shortSide.note)}</p>
          </div>
        </div>
      </div>`;
  }

  function stageContent(pattern) {
    const leading = leadingOf(pattern);

    if (state.stageTab === "link") {
      return `
        <div class="stage-panel__head">
          <span class="stage-kicker">联动 / 筋膜与经线</span>
          <span class="posture-ev">${pattern.lineIds.length} 条经线</span>
        </div>
        <h3>局部与整体，先看一张教学地图</h3>
        <p>筋膜是遍布全身的结缔组织网络，包绕肌肉、器官、神经和血管，把局部受力分散到全身。</p>
        <div class="stage-lines">
          <span class="stage-label">相关经线</span>
          ${lineTags(pattern)}
        </div>
        ${stageSidesMarkup(pattern)}
        <p class="stage-hint">肌筋膜经线是教学地图，不是诊断；作者自述尚未经科学验证。</p>
        <a class="posture-source" href="article.html?id=art-what-is-fascia">读：筋膜是什么${icon("ArrowRight", 13)}</a>`;
    }

    if (state.stageTab === "do") {
      return `
        <div class="stage-panel__head">
          <span class="stage-kicker">动手 / 30 秒复测</span>
          <span class="posture-ev">只比较这次</span>
        </div>
        <h3>用一个动作做前后对照</h3>
        <p>${esc(pattern.check)}</p>
        <button type="button" class="btn btn--primary btn--sm" data-start-retest>
          ${icon("Play", 15)}开始 30 秒复测
        </button>
        <p class="stage-fine">不记录、不打分，只描述这一次的感觉。</p>`;
    }

    return `
      <div class="stage-panel__head">
        <span class="stage-kicker">现状 / 人群数据</span>
        <span class="posture-ev ${evidenceClass(pattern)}">${esc(pattern.evidence.level)}</span>
      </div>
      <h3>${esc(pattern.name)}</h3>
      <p>${esc(pattern.scene)}</p>
      <div class="stage-stat">
        <strong>${esc(leading.value)}</strong>
        <span>${esc(leading.label)}<em>${esc(sourceName(leading.sourceId))}</em></span>
      </div>
      <p class="stage-fine">${esc(leading.note)}</p>
      <p class="stage-hint">常见不等于有病。人群数字不能直接套到你身上。</p>
      <a class="posture-source" href="#atlas-current" data-open-selected>查看完整条目${icon("ArrowUpRight", 13)}</a>`;
  }

  function stageTabsMarkup() {
    return `
      <div class="posture-stage__tabs" role="tablist" aria-label="舞台视图">
        ${STAGE_TABS.map(
          (tab) => `
          <button
            type="button"
            class="posture-tab"
            role="tab"
            data-stage-tab="${tab.id}"
            aria-selected="${state.stageTab === tab.id}"
            tabindex="${state.stageTab === tab.id ? 0 : -1}"
          >${tab.label}</button>`,
        ).join("")}
      </div>`;
  }

  function heroMarkup() {
    return `
      <header class="posture-hero">
        <div class="container posture-hero__grid">
          <div class="posture-hero__copy">
            <span class="eyebrow">久坐体态 · 研究数据 · 筋膜联动</span>
            <h1>久坐之后的体态：<br />现状、机制与可做的调整</h1>
            <p class="posture-hero__lead">
              用研究数据看体态有多常见，用筋膜与肌筋膜经线看局部与整体如何联动，
              再用 30 秒复测检验一个小动作。
            </p>
            <ol class="posture-hero__steps">
              <li><a href="#atlas-current"><span>01</span>现状：这个体态有多常见，研究怎么说</a></li>
              <li><a href="#atlas-link"><span>02</span>联动：筋膜与肌筋膜经线在其中是什么角色</a></li>
              <li><a href="#atlas-do"><span>03</span>动手：用一个动作做前后对照</a></li>
            </ol>
          </div>

          <aside class="posture-stage" aria-label="体态引导舞台">
            <div class="posture-stage__scenes" role="group" aria-label="选择生活场景">
              ${postureGroups
                .map(
                  (group) => `
                <button type="button" class="posture-scene" data-stage-scene="${attr(group.id)}" aria-pressed="${group.id === state.scene}">
                  ${esc(group.label)}
                </button>`,
                )
                .join("")}
            </div>
            ${stageTabsMarkup()}
            <div class="posture-stage__map" data-stage-map></div>
            <div class="posture-stage__legend" data-stage-legend></div>
            <div class="posture-stage__panel" data-stage-panel></div>
            <p class="posture-stage__foot">演示内容，待专业审核；不诊断，不承诺疗效。</p>
          </aside>
        </div>
      </header>`;
  }

  // ---------- pattern rows ----------

  function rowMarkup(pattern, index) {
    const leading = leadingOf(pattern);
    const active = pattern.id === state.selectedId;
    return `
      <div
        class="pattern-row${active ? " is-active" : ""}"
        role="button"
        tabindex="0"
        data-pattern-row="${attr(pattern.id)}"
        aria-pressed="${active}"
      >
        <span class="pattern-row__index">${String(index + 1).padStart(2, "0")}</span>
        <div class="pattern-row__body">
          <div class="pattern-row__head">
            <h3>${esc(pattern.name)}</h3>
            <span class="pattern-row__group">${esc(pattern.groupLabel)}</span>
          </div>
          <p>${esc(pattern.summary)}</p>
          <div class="pattern-row__meta">
            <span><strong>${esc(leading.value)}</strong>${esc(leading.label)}</span>
            <span class="posture-ev ${evidenceClass(pattern)}">${esc(pattern.evidence.level)}</span>
          </div>
        </div>
        <span class="pattern-row__arrow" aria-hidden="true">${icon("ChevronRight", 16)}</span>
      </div>`;
  }

  function rowsMarkup() {
    const group = postureGroupById(state.scene);
    const items = patternsByGroup(state.scene);
    if (!items.length) {
      return EmptyState({
        icon: "Compass",
        title: "这个场景还没有条目",
        description: "换一个生活场景查看。",
      });
    }
    return `
      <div class="atlas-rows">
        ${items.map((pattern, index) => rowMarkup(pattern, index)).join("")}
      </div>`;
  }

  function workbenchMarkup(pattern) {
    return `
      <div class="atlas-workbench">
        <div class="atlas-figure">
          <div class="atlas-figure__stage" data-workbench-map></div>
          <p class="atlas-figure__caption" data-workbench-caption>${esc(pattern.name)}</p>
          <p class="atlas-figure__fine">
            悬停或键盘聚焦右侧条目，模型同步高亮。颜色是教学分组，不是体检结果。
          </p>
        </div>
        <div>
          <div class="atlas-filters" role="group" aria-label="按生活场景筛选">
            ${postureGroups
              .map(
                (group) => `
              <button type="button" class="chip${group.id === state.scene ? " chip--active" : ""}" data-filter-scene="${attr(group.id)}" aria-pressed="${group.id === state.scene}">
                ${esc(group.label)}
              </button>`,
              )
              .join("")}
          </div>
          <div data-pattern-list>${rowsMarkup()}</div>
        </div>
      </div>`;
  }

  // ---------- guess ----------

  function guessDefault(guess) {
    const mid = (guess.min + guess.max) / 2;
    return Math.round(mid / guess.step) * guess.step;
  }

  function guessValueLabel(value, guess) {
    const number = Number(value);
    if (!Number.isFinite(number)) return `0${guess.unit}`;
    return `${guess.step < 1 ? number.toFixed(1) : Math.round(number)}${guess.unit}`;
  }

  function guessBlockMarkup() {
    return `
      <div class="guess-block">
        ${subhead(
          "先猜后看",
          "两个百分比，先估再核对",
          "先凭直觉拖动滑块，再看研究报告。结果只显示这一次，不保存、不打分。",
        )}
        <div class="guess-grid">
          ${postureGuesses
            .map(
              (guess) => `
            <article class="guess">
              <h4>${esc(guess.question)}</h4>
              <p>${esc(guess.prompt)}</p>
              <div class="guess__control">
                <input
                  type="range"
                  min="${guess.min}"
                  max="${guess.max}"
                  step="${guess.step}"
                  value="${guessDefault(guess)}"
                  data-guess-range="${attr(guess.id)}"
                  aria-label="${attr(guess.question)}"
                />
                <output class="guess__value" data-guess-value="${attr(guess.id)}">${guessValueLabel(
                  guessDefault(guess),
                  guess,
                )}</output>
              </div>
              <button type="button" class="btn btn--secondary btn--sm" data-guess-submit="${attr(guess.id)}">
                看研究数字
              </button>
              <div class="guess__feedback" data-guess-feedback="${attr(guess.id)}" aria-live="polite"></div>
            </article>`,
            )
            .join("")}
        </div>
      </div>`;
  }

  function otherNumbersMarkup() {
    return `
      <details class="atlas-more">
        <summary>研究数字与适用范围（${otherNotes.length} 条）</summary>
        <div class="atlas-more__list">
          ${otherNotes
            .map(
              (item) => `
            <div class="atlas-more__row">
              <strong>${esc(item.stat)}</strong>
              <div>
                <span>${esc(item.statNote)}</span>
                <small>${esc(item.title)}：${esc(item.body)}</small>
              </div>
              <span class="posture-source">${esc(sourceName(item.sourceId))}</span>
            </div>`,
            )
            .join("")}
        </div>
      </details>`;
  }

  function readingMarkup() {
    return `
      <details class="atlas-reading">
        <summary>证据怎么读：四个限制</summary>
        <div class="atlas-reading__body">
          <p><strong>横断面调查</strong>只能说明“同时存在”，不能证明谁导致谁。</p>
          <p><strong>系统综述和荟萃分析</strong>会把很多小研究合并；研究之间差异越大，合并结果越要谨慎看。</p>
          <p><strong>患病率取决于定义。</strong>同一个“手机颈”，按症状、按角度、按自报习惯会得到不同数字。</p>
          <p><strong>人群数据不能直接套到个人。</strong>年龄、性别、BMI、职业、运动和病史都会改变结果。</p>
        </div>
      </details>`;
  }

  // ---------- link section ----------

  function linkCardContent(pattern) {
    const legacy = legacyFor(pattern);
    return `
      <span class="mono">02 / 局部与整体</span>
      <h3>${esc(pattern.name)}</h3>
      <p>只列出这个模式在教学框架里相关的经线。它们是观察路线，不是你的“堵点”。</p>
      <div class="stage-lines">
        <span class="stage-label">相关经线</span>
        ${lineTags(pattern, true)}
      </div>
      ${
        legacy
          ? `<div class="mechanism-sides">
               <div>
                 <strong><i class="stage-dot stage-dot--long" aria-hidden="true"></i>常感酸的一侧</strong>
                 <p>${esc(legacy.longSide.label)}：${esc(legacy.longSide.note)}</p>
               </div>
               <div>
                 <strong><i class="stage-dot stage-dot--short" aria-hidden="true"></i>建议先看的一侧</strong>
                 <p>${esc(legacy.shortSide.label)}：${esc(legacy.shortSide.note)}</p>
               </div>
             </div>`
          : `<p class="mechanism-empty">该模式暂无两侧对照。这里只标出部位与相关经线，不补写酸痛侧。</p>`
      }
      <p class="mechanism-fine">经线是教学假设，不是诊断；作者自述尚未经科学验证。</p>`;
  }

  // ---------- action section ----------

  function observationMarkup() {
    return `
      <div class="posture-check-tabs" role="tablist" aria-label="选一个观察">
        ${postureQuickChecks
          .map(
            (check) => `
          <button
            type="button"
            class="posture-check-tab"
            role="tab"
            data-check-tab="${attr(check.id)}"
            aria-selected="${check.id === state.checkId}"
            tabindex="${check.id === state.checkId ? 0 : -1}"
          >${esc(check.title)}</button>`,
          )
          .join("")}
      </div>
      <div class="posture-check-panel" data-check-panel></div>`;
  }

  function principlesMarkup() {
    return `
      <div class="principles-list">
        ${posturePrinciples
          .map(
            (item, index) => `
          <details class="principle"${index === 0 ? " open" : ""}>
            <summary>
              <span class="mono">${esc(item.index)}</span>
              <strong>${esc(item.title)}</strong>
              ${icon("ChevronDown", 15)}
            </summary>
            <p>${esc(item.body)}</p>
          </details>`,
          )
          .join("")}
      </div>`;
  }

  // ---------- verify section ----------

  function mythsMarkup() {
    return postureMyths
      .map(
        (item) => `
      <details class="atlas-myth">
        <summary>
          <span class="myth-verdict">${esc(item.verdict)}</span>
          <strong>${esc(item.claim)}</strong>
          ${icon("ChevronDown", 15)}
        </summary>
        <p>${esc(item.why)}</p>
        <p class="atlas-myth__instead"><strong>可以改成：</strong>${esc(item.instead)}</p>
        ${
          item.crossLink
            ? `<p class="atlas-myth__cross"><a href="${attr(item.crossLink.href)}">${esc(item.crossLink.label)}${icon("ArrowRight", 13)}</a></p>`
            : ""
        }
        <p class="atlas-myth__source">来源：${esc(sourceName(item.sourceId))}</p>
      </details>`,
      )
      .join("");
  }

  function verifyMarkup() {
    return `
      <section class="section posture-section" id="atlas-check">
        <div class="container">
          ${heading(
            "04",
            "核查",
            "哪些说法先别信，来源在哪里",
            "先保留判断，再看来源与适用范围。常见说法按证据边界折叠；来源只登记书目信息，不复制全文。",
          )}
          <div class="verify-grid">
            <div class="verify-myths">
              <h3>常见说法</h3>
              ${mythsMarkup()}
            </div>
            <aside class="verify-side">
              <div class="verify-safety">
                <h3>什么时候该停下来找专业人员</h3>
                <p>麻木、无力、进行性加重、夜间痛、发热、不明原因体重下降、外伤、大小便异常、走路不稳，都需要医生或康复专业人员评估。</p>
                <p>体态练习不能替代影像、诊断和治疗。</p>
                <div class="mechanism-links">
                  <a class="posture-source" href="article.html?id=art-body-signals">练习时如何读懂身体信号${icon("ArrowRight", 13)}</a>
                  <a class="posture-source" href="about.html#method">本站内容方法${icon("ArrowRight", 13)}</a>
                </div>
              </div>
              <details class="atlas-sources">
                <summary>展开 ${citedSourceIds.length} 项来源与限制说明</summary>
                ${sourceListMarkup(citedSourceIds)}
              </details>
            </aside>
          </div>
          <p class="atlas-meta">
            资料说明：${posturePatterns.length} 种体态模式 · ${citedSourceIds.length} 项引用来源 ·
            2026-11-28 通过 Europe PMC / PubMed 核对摘要与书目信息。数字只用于说明人群常见程度，不用于个体诊断。
          </p>
        </div>
      </section>`;
  }

  // ---------- page markup ----------

  function currentSectionMarkup(pattern) {
    return `
      <section class="section posture-section" id="atlas-current">
        <div class="container">
          ${heading(
            "01",
            "现状",
            "这个体态有多常见，研究怎么说",
            "先选一个你每天待得最久的场景。桌面端左侧模型固定，右侧模式行可悬停或键盘聚焦；窄屏时模型在上方。点开一行看完整条目。",
          )}
          ${workbenchMarkup(pattern)}
          ${guessBlockMarkup()}
          ${otherNumbersMarkup()}
          ${readingMarkup()}
        </div>
      </section>`;
  }

  function linkSectionMarkup(pattern) {
    return `
      <section class="section posture-section" id="atlas-link">
        <div class="container">
          ${heading(
            "02",
            "联动",
            "筋膜与肌筋膜经线，在其中是什么角色",
            "先看筋膜是什么，再把所选模式放回经线这张教学地图里；局部与整体一起看，但不把经线当作诊断。",
          )}
          <div class="mechanism-grid">
            <article class="mechanism-card">
              <span class="mono">01 / 筋膜是什么</span>
              <h3>一张遍布全身的张力网络</h3>
              <p>
                筋膜是结缔组织的连续网络，包绕肌肉、器官、神经和血管。
                它把局部受力分散到邻近与远端结构，所以“酸在这里”不一定只在局部找原因。
              </p>
              <div class="mechanism-links">
                <a class="posture-source" href="article.html?id=art-what-is-fascia">读：筋膜是什么${icon("ArrowRight", 13)}</a>
                <a class="posture-source" href="article.html?id=art-fascia-three-definitions">三套说法别混用${icon("ArrowRight", 13)}</a>
              </div>
            </article>

            <article class="mechanism-card" data-link-card></article>

            <article class="mechanism-card">
              <span class="mono">03 / 三条边界</span>
              <h3>经线能做什么，不能做什么</h3>
              <ol class="mechanism-bounds">
                <li>
                  <strong>经线是教学假设，不是诊断</strong>
                  <span>它帮助组织观察，不说明你哪条线“堵了”。</span>
                </li>
                <li>
                  <strong>作者自述尚未经科学验证</strong>
                  <span>《解剖列车》明确保留验证不足的限定，不能当作疗效证据。</span>
                </li>
                <li>
                  <strong>与经筋是两套模型</strong>
                  <span>名称相似不代表同一对象，可以分别阅读、并排对照。</span>
                  <a href="culture-jingjin.html">查看传统经筋${icon("ArrowRight", 12)}</a>
                </li>
              </ol>
            </article>
          </div>
        </div>
      </section>`;
  }

  function actionSectionMarkup(pattern) {
    return `
      <section class="section posture-section" id="atlas-do">
        <div class="container">
          ${heading(
            "03",
            "动手",
            "用一个动作做前后对照",
            "先选一个观察，再做 30 秒复测。三种结果都只描述这一次的感觉，不判断病因。",
          )}
          <div class="action-card">
            <div class="action-card__head">
              <span class="eyebrow">当前条目</span>
              <h3 data-action-title>${esc(pattern.name)}</h3>
              <p class="action-card__subject" data-action-subject>${esc(pattern.check)}</p>
            </div>
            <div class="retest" data-retest-root>${retestMarkup(subjectFor(pattern), RETEST_INITIAL)}</div>
          </div>
          <div class="checks-block">
            ${observationMarkup()}
          </div>
          <div class="principles-block">
            ${subhead("调整原则", "比“纠正姿势”更可持续的六件事", "体态是动态的。目标是能换姿势、能承重、能恢复，而不是固定在某个角度。")}
            ${principlesMarkup()}
          </div>
        </div>
      </section>`;
  }

  function pageMarkup() {
    const pattern = selectedPattern();
    const layer = __M["data/articles"].articles.find(a => a.id === "art-fascia-layers");
    return `<div class="posture-page merged-posture container">
      <header class="merged-head"><p class="eyebrow">看见 · 看懂 · 动手 · 核查 · 随手问</p><h1>体态与筋膜</h1><p>点身体部位，读证据，做一次前后对照。${ReviewBadge()}</p><a href="library.html">打开资料库：文章与来源</a></header>
      <nav class="posture-steps" aria-label="页面步骤"><div class="posture-steps__inner">${[["current","看见"],["link","看懂"],["do","动手"],["check","核查"],["ask","随手问"]].map(([id,label],i) => `<a class="posture-step" data-step="atlas-${id}" href="#atlas-${id}">${i+1}. ${label}</a>`).join("")}</div></nav>
      <div class="merged-layout"><aside class="merged-model"><div data-workbench-map></div><p data-workbench-caption>${esc(pattern.name)}</p><p>BodyVista 肌肉与肌腱；没有筋膜与骨骼层。颜色仅为教学分组，不用于诊断。</p></aside>
      <div class="merged-content">
        <section class="posture-section" id="atlas-current"><h2>01 / 看见</h2>
          <div class="merged-scenes" role="group" aria-label="选择生活场景">${postureGroups.map(group => `<button class="chip" data-stage-scene="${attr(group.id)}" aria-pressed="${group.id === state.scene}">${esc(group.label)}</button>`).join("")}</div>
          <label>选择体态 <select data-pattern-select>${patternsByGroup(state.scene).map(p => `<option value="${attr(p.id)}" ${p.id === pattern.id ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></label>
          <div data-stage-panel>${stageContent(pattern)}</div>
          ${otherNumbersMarkup()}
        </section>
        <section class="posture-section" id="atlas-link"><h2>02 / 看懂</h2><h3>筋膜 60 秒读懂</h3>
          <div class="fascia-brief">
            <article><h4>三套定义</h4><p>教材狭义、组织学广义与原林的理论口径不同；先确定范围，再比较观点。作者框架不等于已证实的分类。</p><a href="article.html?id=art-fascia-three-definitions">读定义与出处</a></article>
            <article><h4>组织层次</h4><p>${esc(layer?.summary || "")}</p><a href="article.html?id=art-fascia-layers">读层次与出处</a></article>
            <article><h4>能做与不能做</h4><p>筋膜链可组织观察，不能用于个体诊断或证明“堵塞”；事实、作者理论与研究假设要分开。</p><a href="article.html?id=art-what-is-fascia">读概念与边界</a></article>
          </div>
          <details><summary>当前体态的联动与经线</summary><div data-link-card></div></details>
        </section>
        <section class="posture-section" id="atlas-do"><h2>03 / 动手</h2><p>30 秒前后对照，再按感受选择是否进入跟练。复测结果本身不保存。</p>
          <details data-retest-details><summary>展开 30 秒复测 · <span data-action-title>${esc(pattern.name)}</span></summary><p data-action-subject>${esc(pattern.check)}</p><div class="retest" data-retest-root>${retestMarkup(subjectFor(pattern), RETEST_INITIAL)}</div></details>
        </section>
        <section class="posture-section" id="atlas-check"><h2>04 / 核查</h2>
          <details><summary>筋膜说法核查：${__M["data/posture"].fasciaMyths.length} 条常见说法，逐条给结论</summary><div data-merged-myths></div></details>
          <details><summary>体态研究来源与原有误区</summary>${mythsMarkup()}${sourceListMarkup(citedSourceIds)}</details>
          <a href="library.html?tab=sources">在资料库核对来源</a>
        </section>
        <section class="posture-section" id="atlas-ask"><h2>05 / 随手问</h2><div data-knowledge-root></div></section>
      </div></div></div>`;
  }

  function bindMergedMyths() {
    const host = document.querySelector("[data-merged-myths]");
    if (!host) return;
    const state = { gunView: "back", gunZone: "neck-back", mythTag: "all", mythOpen: "" };
    const { mythsMarkup, bindMyths } = __M["components/fascia-myths"];
    function paint(focus) {
      const wasOpen = host.querySelector("[data-gun-details]")?.open;
      host.innerHTML = mythsMarkup(state);
      if (wasOpen) host.querySelector("[data-gun-details]").open = true;
      bindMyths(host, {
        onView(view) { state.gunView = view; paint(`[data-gun-view="${view}"]`); },
        onZone(id) { state.gunZone = id; paint(`[data-zone="${id}"]`); },
        onTag(tag) { state.mythTag = tag; paint(`[data-myth-tag="${tag}"]`); },
        onToggle(id) { state.mythOpen = state.mythOpen === id ? "" : id; paint(`[data-myth-open="${id}"]`); }
      });
      if (focus) host.querySelector(focus)?.focus();
    }
    paint();
  }

  // ---------- paint ----------

  function paintStageChips() {
    document.querySelectorAll("[data-stage-scene]").forEach((button) => {
      const active = button.dataset.stageScene === state.scene;
      button.setAttribute("aria-pressed", String(active));
    });
    document.querySelectorAll("[data-filter-scene]").forEach((button) => {
      const active = button.dataset.filterScene === state.scene;
      button.classList.toggle("chip--active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function paintStageTabs() {
    document.querySelectorAll("[data-stage-tab]").forEach((button) => {
      const active = button.dataset.stageTab === state.stageTab;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
  }

  function bindStageContent() {
    const panel = document.querySelector("[data-stage-panel]");
    if (!panel) return;
    panel.querySelector("[data-open-selected]")?.addEventListener("click", (event) => {
      event.preventDefault();
      openPattern(state.selectedId);
    });
    panel.querySelector("[data-start-retest]")?.addEventListener("click", startRetest);
  }

  function paintStage() {
    const pattern = selectedPattern();
    paintMap(document.querySelector("[data-stage-map]"), pattern, "posture-stage", 1.35);
    const legend = document.querySelector("[data-stage-legend]");
    if (legend) legend.innerHTML = stageLegendMarkup(pattern);
    const panel = document.querySelector("[data-stage-panel]");
    if (panel) {
      panel.innerHTML = stageContent(pattern);
      bindStageContent();
    }
    paintStageTabs();
    paintStageChips();
  }

  function paintWorkbenchMap() {
    const id = state.previewId || state.selectedId;
    if (lastWorkbenchId === id) return;
    lastWorkbenchId = id;
    const pattern = postureById(id) || selectedPattern();
    paintMap(document.querySelector("[data-workbench-map]"), pattern, "posture", 1.35);
    const caption = document.querySelector("[data-workbench-caption]");
    if (caption) {
      caption.textContent = state.previewId ? `${pattern.name} · 预览` : pattern.name;
    }
  }

  function paintRowsActive() {
    document.querySelectorAll("[data-pattern-row]").forEach((row) => {
      const active = row.dataset.patternRow === state.selectedId;
      const preview = row.dataset.patternRow === state.previewId;
      row.classList.toggle("is-active", active);
      row.classList.toggle("is-preview", preview);
      row.setAttribute("aria-pressed", String(active));
    });
  }

  function bindRows() {
    document.querySelectorAll("[data-pattern-row]").forEach((row) => {
      const id = row.dataset.patternRow;
      row.addEventListener("mouseenter", () => setPreview(id));
      row.addEventListener("mouseleave", () => setPreview(""));
      row.addEventListener("focus", () => setPreview(id));
      row.addEventListener("blur", () => setPreview(""));
      row.addEventListener("click", () => openPattern(id));
      row.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        openPattern(id);
      });
    });
  }

  function renderRows() {
    const host = document.querySelector("[data-pattern-list]");
    if (host) host.innerHTML = rowsMarkup();
    const select = document.querySelector("[data-pattern-select]");
    if (select) {
      select.innerHTML = patternsByGroup(state.scene).map(p => `<option value="${attr(p.id)}" ${p.id === state.selectedId ? "selected" : ""}>${esc(p.name)}</option>`).join("");
      select.value = state.selectedId;
    }
    bindRows();
    paintRowsActive();
  }

  function paintLink() {
    const host = document.querySelector("[data-link-card]");
    if (host) host.innerHTML = linkCardContent(selectedPattern());
  }

  function paintAction() {
    const pattern = selectedPattern();
    const title = document.querySelector("[data-action-title]");
    const subject = document.querySelector("[data-action-subject]");
    if (title) title.textContent = pattern.name;
    if (subject) subject.textContent = pattern.check;
  }

  function paintCheck() {
    const check = postureQuickChecks.find((item) => item.id === state.checkId) || postureQuickChecks[0];
    const panel = document.querySelector("[data-check-panel]");
    if (panel && check) {
      panel.innerHTML = `
        <h3>${esc(check.title)}</h3>
        <p>${esc(check.prompt)}</p>
        <p class="posture-check__note">${esc(check.note)}</p>`;
    }
    document.querySelectorAll("[data-check-tab]").forEach((button) => {
      const active = button.dataset.checkTab === state.checkId;
      button.setAttribute("aria-selected", String(active));
      button.tabIndex = active ? 0 : -1;
    });
  }

  function setPreview(id) {
    if (state.previewId === id) return;
    state.previewId = id;
    paintWorkbenchMap();
    paintRowsActive();
  }

  function setSelected(id, { write = true } = {}) {
    const pattern = postureById(id);
    if (!pattern) return;
    state.selectedId = pattern.id;
    const select = document.querySelector("[data-pattern-select]");
    if (select) select.value = pattern.id;
    state.previewId = "";
    if (pattern.group !== state.scene) {
      state.scene = pattern.group;
      renderRows();
    }
    paintStage();
    paintWorkbenchMap();
    paintRowsActive();
    paintLink();
    paintAction();
    retest?.setSubject(subjectFor(pattern));
    if (write) writeUrl();
  }

  function selectScene(scene) {
    const pattern = postureById(postureSceneMap[scene]);
    if (!pattern) return;
    state.scene = scene;
    state.selectedId = pattern.id;
    const select = document.querySelector("[data-pattern-select]");
    if (select) select.value = pattern.id;
    state.previewId = "";
    state.stageTab = "current";
    state.pattern = "";
    renderRows();
    paintStage();
    paintWorkbenchMap();
    paintLink();
    paintAction();
    retest?.setSubject(subjectFor(pattern));
    writeUrl();
  }

  function selectRegion(regionId) {
    const pattern = patternByRegion(regionId);
    if (pattern) setSelected(pattern.id);
  }

  function subjectFor(pattern) {
    return {
      id: pattern.id,
      name: pattern.name,
      regionId: pattern.regionId,
      exercise: exerciseById((pattern.exerciseIds || [])[0]),
    };
  }

  function startRetest() {
    const pattern = selectedPattern();
    retest?.setSubject(subjectFor(pattern));
    const details = document.querySelector("[data-retest-details]");
    if (details) details.open = true;
    document.getElementById("atlas-do")?.scrollIntoView({ behavior: "smooth", block: "start" });
    window.setTimeout(() => {
      document.querySelector('.retest [data-retest-choice="before"]')?.focus({ preventScroll: true });
    }, 450);
  }

  // ---------- detail sheet ----------

  function detailMarkup(pattern) {
    const linkedExercises = (pattern.exerciseIds || []).map(exerciseById).filter(Boolean);
    const linkedLines = (pattern.lineIds || []).map(lineFor).filter(Boolean);
    return `
      <div class="atlas-detail">
        <p class="atlas-detail__lead">${esc(pattern.summary)}</p>

        <section class="atlas-detail__block">
          <h3>可以观察到的线索</h3>
          <ul class="atlas-detail__list">${pattern.looks.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
        </section>

        <section class="atlas-detail__block">
          <h3>研究数据</h3>
          <div class="atlas-detail__stats">
            ${pattern.prevalence
              .map(
                (item) => `
              <div class="atlas-detail__stat">
                <strong>${esc(item.value)}</strong>
                <span>${esc(item.label)}</span>
                <small>${esc(item.note)}</small>
                <em>${esc(sourceName(item.sourceId))}</em>
              </div>`,
              )
              .join("")}
          </div>
        </section>

        <section class="atlas-detail__block">
          <h3>研究怎么说</h3>
          <ul class="atlas-detail__list">${pattern.research.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
          <div class="atlas-detail__evidence atlas-detail__evidence--${attr(pattern.evidence.tone)}">
            <strong>${esc(pattern.evidence.level)}</strong>
            <p>${esc(pattern.evidence.note)}</p>
          </div>
        </section>

        <section class="atlas-detail__block">
          <h3>调整顺序</h3>
          <ol class="atlas-detail__steps">
            ${pattern.adjust
              .map(
                (item) => `
              <li>
                <strong>${esc(item.title)}</strong>
                <p>${esc(item.detail)}</p>
              </li>`,
              )
              .join("")}
          </ol>
        </section>

        <section class="atlas-detail__block atlas-detail__check">
          <h3>用一个动作复测</h3>
          <p>${esc(pattern.check)}</p>
        </section>

        <section class="atlas-detail__block">
          <h3>先别做</h3>
          <ul class="atlas-detail__list atlas-detail__list--warn">
            ${pattern.avoid.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </section>

        <section class="atlas-detail__block atlas-detail__redflags">
          <h3>什么时候找专业人员</h3>
          <ul class="atlas-detail__list">
            ${pattern.redFlags.map((item) => `<li>${esc(item)}</li>`).join("")}
          </ul>
        </section>

        ${
          linkedExercises.length
            ? `<section class="atlas-detail__block">
                 <h3>相关练习</h3>
                 <div class="atlas-detail__links">
                   ${linkedExercises
                     .map(
                       (exercise) =>
                         `<a class="chip" href="exercise.html?id=${attr(exercise.id)}">${icon("Dumbbell", 14)}${esc(exercise.title)}</a>`,
                     )
                     .join("")}
                 </div>
               </section>`
            : ""
        }

        ${
          linkedLines.length
            ? `<section class="atlas-detail__block">
                 <h3>相关经线（教学假设）</h3>
                 <div class="atlas-detail__links">
                   ${linkedLines
                     .map(
                       (line) =>
                         `<a class="chip" href="lines.html?line=${attr(line.id)}">${esc(line.name)}</a>`,
                     )
                     .join("")}
                 </div>
               </section>`
            : ""
        }

        <section class="atlas-detail__block">
          <h3>本条的来源</h3>
          ${citationListMarkup(pattern.citations)}
        </section>
      </div>`;
  }

  function openPattern(id, { syncUrl = true } = {}) {
    const pattern = postureById(id);
    if (!pattern) return;

    setSelected(id);
    state.pattern = id;
    if (syncUrl) writeUrl();

    if (activeSheet) {
      activeSheet.close();
      activeSheet = null;
    }

    const firstExercise = (pattern.exerciseIds || []).map(exerciseById).find(Boolean);
    const exploreHref = `explore.html?region=${encodeURIComponent(pattern.regionId)}&structure=${encodeURIComponent(
      pattern.structureId,
    )}&view=${encodeURIComponent(pattern.view)}`;

    activeSheet = openSideSheet({
      title: pattern.name,
      description: `${pattern.groupLabel} · ${pattern.scene}`,
      body: detailMarkup(pattern),
      footer: `<div class="side-sheet__actions">
        <a class="btn btn--secondary" href="${attr(exploreHref)}">${icon("Compass", 16)}在身体地图中看</a>
        ${
          firstExercise
            ? `<a class="btn btn--primary" href="exercise.html?id=${attr(firstExercise.id)}">${icon("Play", 16)}打开相关练习</a>`
            : ""
        }
      </div>`,
      onClose: () => {
        if (state.pattern === id) {
          state.pattern = "";
          writeUrl();
        }
        activeSheet = null;
      },
    });
  }

  // ---------- events ----------

  function bindSceneChips() {
    document.querySelectorAll("[data-stage-scene]").forEach((button) => {
      button.addEventListener("click", () => selectScene(button.dataset.stageScene));
    });
    document.querySelectorAll("[data-filter-scene]").forEach((button) => {
      button.addEventListener("click", () => selectScene(button.dataset.filterScene));
    });
  }

  function bindStageTabs() {
    const tabs = [...document.querySelectorAll("[data-stage-tab]")];
    tabs.forEach((button) => {
      button.addEventListener("click", () => {
        state.stageTab = button.dataset.stageTab;
        paintStageTabs();
        const pattern = selectedPattern();
        const panel = document.querySelector("[data-stage-panel]");
        if (panel) {
          panel.innerHTML = stageContent(pattern);
          bindStageContent();
        }
      });
      button.addEventListener("keydown", (event) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const index = tabs.indexOf(button);
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        tabs[next].focus();
        tabs[next].click();
      });
    });
  }

  function bindGuesses() {
    postureGuesses.forEach((guess) => {
      const input = document.querySelector(`[data-guess-range="${guess.id}"]`);
      const output = document.querySelector(`[data-guess-value="${guess.id}"]`);
      const feedback = document.querySelector(`[data-guess-feedback="${guess.id}"]`);
      if (!input || !output) return;
      const update = () => {
        output.textContent = guessValueLabel(input.value, guess);
        if (feedback?.innerHTML) feedback.innerHTML = "";
      };
      input.addEventListener("input", update);
      document
        .querySelector(`[data-guess-submit="${guess.id}"]`)
        ?.addEventListener("click", () => {
          if (!feedback) return;
          const estimate = guessValueLabel(input.value, guess);
          const answer = `${guess.answer}${guess.unit}`;
          feedback.innerHTML = `
            <p>你的估计是 <strong>${esc(estimate)}</strong>，研究报告是 <strong>${esc(answer)}</strong>。</p>
            <p class="guess__caution">
              注意人群与定义不同：${esc(guess.population)}。${esc(guess.definition)} ${esc(guess.note)}
            </p>
            <p class="guess__source">来源：${esc(sourceName(guess.sourceId))}</p>`;
        });
    });
  }

  function bindCheckTabs() {
    const tabs = [...document.querySelectorAll("[data-check-tab]")];
    tabs.forEach((button) => {
      button.addEventListener("click", () => {
        state.checkId = button.dataset.checkTab;
        paintCheck();
      });
      button.addEventListener("keydown", (event) => {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
        event.preventDefault();
        const index = tabs.indexOf(button);
        let next = index;
        if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
        if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
        if (event.key === "Home") next = 0;
        if (event.key === "End") next = tabs.length - 1;
        tabs[next].focus();
        tabs[next].click();
      });
    });
  }

  function setActiveStep(id) {
    document.querySelectorAll("[data-step]").forEach((link) => {
      const active = link.dataset.step === id;
      if (active) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  }

  function bindSteps() {
    const sections = [...document.querySelectorAll(".posture-section")];
    if (!sections.length) return;
    document.querySelectorAll("[data-step]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        const target = document.getElementById(link.dataset.step);
        if (!target) return;
        setActiveStep(target.id);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    let ticking = false;
    const update = () => {
      ticking = false;
      const header = document.querySelector(".site-header");
      const stepbar = document.querySelector(".posture-steps");
      const offset = (header?.offsetHeight || 0) + (stepbar?.offsetHeight || 0) + 24;
      let current = sections[0].id;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top <= offset) current = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      setActiveStep(current);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  // ---------- mount ----------

  function mount() {
    startPage("posture");
    setTitle("体态与筋膜");
    readUrl();

    const main = document.getElementById("main");
    main.innerHTML = pageMarkup();

    retest = createRetest({
      root: main.querySelector("[data-retest-root]"),
      subject: subjectFor(selectedPattern()),
    });

    main.querySelector("[data-pattern-select]")?.addEventListener("change", event => setSelected(event.target.value));
    bindMergedMyths();
    __M["components/knowledge-cards"].mountKnowledge(main.querySelector("[data-knowledge-root]"));
    bindSceneChips();
    bindStageTabs();
    bindRows();
    bindGuesses();
    bindCheckTabs();
    bindSteps();

    paintStage();
    paintWorkbenchMap();
    paintRowsActive();
    paintLink();
    paintAction();
    paintCheck();

    const hash = window.location?.hash;
    if (["#atlas-current", "#atlas-link", "#atlas-do", "#atlas-check", "#atlas-ask"].includes(hash)) {
      if (hash === "#atlas-check") { const details = main.querySelector("#atlas-check > details"); if (details) details.open = true; }
      document.getElementById(hash.slice(1))?.scrollIntoView?.();
    }
  }

  mount();

  __M["pages/posture"] = {};
})();
