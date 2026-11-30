/* pages/culture-yinyang —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { ArchiveNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { yinyangConcepts, yinyangPairs } = __M["data/culture"];
  const { claimScopeLabel, claimTypeLabel, sourceById } = __M["data/sources"];

/**
 * Yin-yang topic page.
 *
 * Three movements: what the traditional vocabulary says, an observable
 * action contrast (open / close), and a literature discussion that is
 * explicitly flagged as unverified.
 */

const state = { activePair: yinyangPairs[0].id, side: "open" };

const currentPair = () => yinyangPairs.find((item) => item.id === state.activePair) || yinyangPairs[0];

/** Map the React-router `to` values back onto flat files. */
const EXERCISE_HREF = (to) => {
  const match = /^\/exercises\/(.+)$/.exec(to || "");
  return match ? `exercise.html?id=${encodeURIComponent(match[1])}` : "exercises.html";
};

function heroMarkup() {
  return `
    <header class="yinyang-hero">
      <p class="eyebrow">阴阳 / YIN &amp; YANG</p>
      <h1>阴阳之间</h1>
      <p class="yinyang-hero__lead">
        阴阳常被当作两句口号使用，但它首先是一组描述关系与变化的语汇。
        这一页按三段推进：传统观念在讲什么、日常动作怎么观察、以及一份关于筋膜与阴阳的文献讨论目前能说到哪一步。
      </p>
      <div class="yinyang-hero__meta">
        ${ReviewBadge("文化导读 · 演示")}
        <span>阴阳与五行分别介绍 · 不合并成同一张配对表</span>
      </div>
    </header>`;
}

function conceptsMarkup() {
  return `
    <section class="yinyang-part">
      ${SectionHeading({
        index: "01",
        eyebrow: "传统观念",
        title: "阴阳描述关系，不描述两样东西",
        description:
          "以转述为主，配可核验来源。这里不引用未经核对的原典原文，也不给古籍加引号。",
      })}
      <div class="yinyang-concept">
        ${yinyangConcepts
          .slice(0, 2)
          .map(
            (concept) => `
          <article class="yinyang-card" id="${attr(concept.id)}">
            <div class="yinyang-card__head">
              <h3>${esc(concept.name)}</h3>
              <span class="claim-chip claim-chip--${attr(concept.claimType)}">
                <span class="claim-chip__dot" aria-hidden="true"></span>
                ${esc(claimTypeLabel[concept.claimType])}
              </span>
            </div>
            <p class="yinyang-card__summary">${esc(concept.summary)}</p>
            ${concept.paragraphs
              .map((paragraph) => `<p class="yinyang-card__paragraph">${esc(paragraph)}</p>`)
              .join("")}
            <div class="yinyang-card__foot">
              <span>适用范围：${esc(claimScopeLabel[concept.claimScope])}</span>
              <span class="mono">${concept.sourceIds.length} 个来源</span>
            </div>
          </article>`,
          )
          .join("")}
      </div>
      <p class="culture-fineprint">
        阴阳与五行是两组不同的描述框架。本站分别介绍，不把二者当成同一张配对表，也不做“五行 + 阴阳”合成评分。
      </p>
    </section>`;
}

function compareMarkup() {
  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "02",
        eyebrow: "可观察的对照",
        title: "同一个动作，两种状态",
        description:
          "下面三组对照是编辑示例，用来观察“进入”与“退出”的差别。它们不是阴阳的判定标准，也不对应任何器官的强弱。",
      })}
      <div class="yinyang-compare">
        <div class="yinyang-compare__tabs" role="tablist" aria-label="动作对照">
          ${yinyangPairs
            .map(
              (item) => `
            <button
              type="button"
              role="tab"
              data-pair="${attr(item.id)}"
              aria-selected="false"
              tabindex="-1"
            >${esc(item.label)}</button>`,
            )
            .join("")}
        </div>

        <div class="yinyang-compare__body">
          <div class="yinyang-compare__toggle" role="group" aria-label="切换状态">
            <button type="button" data-side="open">进入</button>
            <button type="button" data-side="close">退出</button>
          </div>

          <div class="yinyang-compare__stage" aria-live="polite">
            <div class="yinyang-compare__figure" data-figure aria-hidden="true">
              <span class="yinyang-compare__bar"></span>
              <span class="yinyang-compare__bar"></span>
              <span class="yinyang-compare__bar"></span>
            </div>
            <div class="yinyang-compare__text">
              <p class="mono" data-side-label></p>
              <p data-side-text></p>
              <p class="yinyang-compare__observe" data-observe></p>
            </div>
          </div>

          <div class="yinyang-compare__foot">
            <span>步骤示意，非专业示范影像。没有真实动作素材时不冒充视频。</span>
            <a class="inline-link" data-pair-link href="exercises.html">
              查看对应练习${icon("ArrowRight", 14)}
            </a>
          </div>
        </div>
      </div>
    </section>`;
}

function literatureMarkup() {
  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "03",
        eyebrow: "文献讨论",
        title: "筋膜与阴阳：一份待核验的讨论",
        description:
          "用三个栏目处理：原作者提出了什么、依据是什么、哪些仍需验证。不代填未知书目，也不补写下一页内容。",
      })}
      <div class="yinyang-literature">
        <div class="yinyang-literature__source">
          <div class="yinyang-literature__source-head">
            ${icon("BookMarked", 18)}
            <div>
              <h3>《书名待补》</h3>
              <p class="mono">第五节 筋膜学与阴阳理论</p>
            </div>
          </div>
          <dl class="yinyang-literature__meta">
            <div><dt>作者</dt><dd>待补充</dd></div>
            <div><dt>版次 / 页码</dt><dd>待补充</dd></div>
            <div><dt>来源类型</dt><dd>用户提供书页照片</dd></div>
            <div>
              <dt>验证状态</dt>
              <dd>
                <span class="claim-chip claim-chip--author_view">
                  <span class="claim-chip__dot" aria-hidden="true"></span>
                  待核验
                </span>
              </dd>
            </div>
          </dl>
          <p class="yinyang-literature__note">
            本次附件不足以确认书名、作者、版次与页码，也没有展示完整论证或五行章节。
            登记为“用户提供书页；书目信息待补充；该页提出的联系待结合上下文审阅”。
          </p>
        </div>

        <div class="yinyang-literature__columns">
          <div>
            <span class="mono">A</span>
            <h3>原作者提出了什么</h3>
            <p>
              在该页可见内容中，作者从筋膜学的人体结构双系统出发，讨论其与传统阴阳概念的关联。
              这是一种概念层面的对照，属于作者观点。
            </p>
          </div>
          <div>
            <span class="mono">B</span>
            <h3>依据是什么</h3>
            <p>
              该页可见的论证以概念类比为主。类比可以帮助理解，但类比本身不构成解剖学或生理学上的等价证明，
              也不说明经络与筋膜已经确立一一对应。
            </p>
          </div>
          <div>
            <span class="mono">C</span>
            <h3>哪些仍需验证</h3>
            <p>
              该书是否给出可检验的推论、是否有独立研究支持、支持与储备系统能否直接固定为阴或阳，
              均需结合原文与后续研究审阅。在此之前，本站不宣布已建立科学等价关系。
            </p>
          </div>
        </div>
      </div>

      <div class="yinyang-caution">
        ${icon("Scale", 16)}
        <p>
          同屏出现不代表已经证明对应。身体探索页中，现代解剖示意与传统经络示意使用不同图层与不同图例；
          把筋膜线与经络线重合后写成已验证的因果机制，是本站在此明确避免的做法。
        </p>
      </div>
    </section>`;
}

function nextMarkup() {
  const cards = [
    {
      href: "explore.html",
      title: "身体探索",
      body: "默认展示现代解剖或明确标注的定位示意，保留部位知识与练习关联。",
      cta: "进入探索",
      iconName: "ArrowRight",
    },
    {
      href: "culture-wuxing.html",
      title: "五行专题",
      body: "关系视图与方位配属图，配合文字等效列表与来源说明。",
      cta: "打开专题",
      iconName: "ArrowRight",
    },
    {
      href: "culture-daoyin.html",
      title: "传统导引",
      body: "八段锦、五禽戏、易筋经、太极拳的版本、教学来源与研究范围。",
      cta: "查看功法",
      iconName: "ArrowUpRight",
    },
  ];

  return `
    <section class="section section--tight">
      ${SectionHeading({
        index: "04",
        eyebrow: "继续阅读",
        title: "从文化回到结构",
        description: "文化导读与结构知识是两条并列的入口，可以都不选，也可以从任一条进入。",
      })}
      <div class="yinyang-next">
        ${cards
          .map(
            (card) => `
          <a class="yinyang-next__card" href="${attr(card.href)}">
            <h3>${esc(card.title)}</h3>
            <p>${esc(card.body)}</p>
            <span class="inline-link">${esc(card.cta)}${icon(card.iconName, 14)}</span>
          </a>`,
          )
          .join("")}
      </div>
      ${
        yinyangConcepts[2]
          ? `<p class="culture-fineprint">
               文献讨论来源：${esc(
                 yinyangConcepts[2].sourceIds
                   .map((id) => (sourceById(id) ? sourceById(id).title : ""))
                   .filter(Boolean)
                   .join("、"),
               )}。书目信息待补充，不代填未知项。
             </p>`
          : ""
      }
    </section>`;
}

function mount() {
  startPage("culture");
  setTitle("阴阳之间");

  document.getElementById("main").innerHTML = `
    <div class="page yinyang-page">
      <div class="container">
        ${ArchiveNotice({ label: "阴阳深读" })}
        ${heroMarkup()}
        ${conceptsMarkup()}
        ${compareMarkup()}
        ${literatureMarkup()}
        ${nextMarkup()}
      </div>
    </div>`;

  const tabsHost = document.querySelector(".yinyang-compare__tabs");
  const figure = document.querySelector("[data-figure]");
  const sideLabel = document.querySelector("[data-side-label]");
  const sideText = document.querySelector("[data-side-text]");
  const observe = document.querySelector("[data-observe]");
  const pairLink = document.querySelector("[data-pair-link]");

  function paintTabs() {
    tabsHost.querySelectorAll("[data-pair]").forEach((button) => {
      const isActive = button.dataset.pair === state.activePair;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-selected", String(isActive));
      button.tabIndex = isActive ? 0 : -1;
    });
  }

  function paintSide(animate = false) {
    const pair = currentPair();
    document.querySelectorAll("[data-side]").forEach((button) => {
      const isActive = button.dataset.side === state.side;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
    figure.className = `yinyang-compare__figure is-${state.side}`;
    figure.toggleAttribute("data-instant", !animate);
    sideLabel.textContent = state.side === "open" ? "进入 / OPEN" : "退出 / CLOSE";
    sideText.textContent = state.side === "open" ? pair.open : pair.close;
    observe.innerHTML = `${icon("CircleDot", 14)}${esc(pair.observe)}`;
    pairLink.href = EXERCISE_HREF(pair.to);
  }

  tabsHost.addEventListener("click", (event) => {
    const button = event.target.closest("[data-pair]");
    if (!button) return;
    state.activePair = button.dataset.pair;
    state.side = "open";
    paintTabs();
    paintSide();
  });

  tabsHost.addEventListener("keydown", (event) => {
    const button = event.target.closest("[data-pair]");
    if (!button) return;
    const list = Array.from(tabsHost.querySelectorAll("[data-pair]"));
    const index = list.indexOf(button);
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % list.length;
    if (event.key === "ArrowLeft") next = (index - 1 + list.length) % list.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = list.length - 1;
    state.activePair = list[next].dataset.pair;
    state.side = "open";
    paintTabs();
    paintSide();
    list[next].focus();
  });

  document.querySelectorAll("[data-side]").forEach((button) => {
    button.addEventListener("click", (event) => {
      state.side = button.dataset.side;
      paintSide(event.detail > 0);
    });
  });

  paintTabs();
  paintSide();
}

mount();

  __M["pages/culture-yinyang"] = {};
})();
