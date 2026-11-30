/* pages/culture-daoyin —— 导引：课间能用的传统动作（第三章） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { Breadcrumbs, ChapterNav, DemoNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { practiceVersions, yinyangPairs } = __M["data/culture"];
  const { exerciseById } = __M["data/exercises"];
  const { articles } = __M["data/articles"];
  const { licenseLabel } = __M["data/sources"];

  const PAGE_TITLE = "导引：课间能用的传统动作";

  /** 站内已有 daoyin 文化标签的三个课间练习。 */
  const BREAK_EXERCISES = [
    { id: "ex-neck-nod", fallback: "坐姿颈部轻点头", hint: "坐着就能做，幅度小" },
    { id: "ex-wall-angel", fallback: "靠墙天使", hint: "找一面空墙，肩胛沿墙滑动" },
    { id: "ex-cat-cow", fallback: "猫牛式", hint: "四足支撑，脊柱逐节移动" },
  ];

  /** 三个读动作的词，取自阴阳页的动作对照；这里只讲动作观察。 */
  const ACTION_WORDS = [
    {
      pairId: "open-close",
      term: "开合",
      explain: "打开时胸廓扩张，收回时回到中立。",
    },
    {
      pairId: "move-still",
      term: "动静",
      explain: "身体在空间里移动，与停在原位让呼吸变慢，是同一个动作的两端。",
    },
    {
      pairId: "tense-release",
      term: "张弛",
      explain: "抬起时肌肉在用力，放下时不完全放松，再一次次重复。",
    },
  ];

  const MAIN_PRACTICES = ["daoyin-baduanjin", "daoyin-wuqinxi"];
  const MORE_PRACTICES = ["daoyin-yijinjing", "daoyin-taiji"];

  const practiceById = (id) => practiceVersions.find((item) => item.id === id);
  const pairById = (id) => yinyangPairs.find((item) => item.id === id);

  /** 阴阳页的 to 仍是路由写法，这里映射到扁平文件。 */
  const exerciseHref = (to) => {
    const match = /^\/exercises\/(.+)$/.exec(to || "");
    return match ? `exercise.html?id=${encodeURIComponent(match[1])}` : "exercises.html";
  };

  function heroMarkup() {
    return `
      <header class="cx-hero cx-hero--sub">
        <div class="container">
          ${Breadcrumbs([
            { label: "东方动养", to: "culture.html" },
            { label: "导引" },
          ])}
          <p class="eyebrow">东方动养 · 课间能用的传统动作 / 第三章</p>
          <h1>${esc(PAGE_TITLE)}</h1>
          <p class="cx-hero__lead">
            课间十分钟真正能用的，是几个不需要器械、不需要换衣服的动作。
            这一页先给三个站内练习，再给三个读动作的词，最后才是八段锦与五禽戏的版本与教学入口。
          </p>
          <div class="cx-hero__meta">
            ${ReviewBadge("功法目录 · 演示")}
            <span>未接入授权教学影像 · 不显示假播放</span>
          </div>
        </div>
      </header>`;
  }

  function breakSection() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "01",
            eyebrow: "课间怎么用",
            title: "先做三个动作，再谈功法",
            description:
              "这三个练习在站内都有完整步骤、常见错误与停止条件，不需要器械。动作形态与传统导引相近，但它们不是某套功法的对应招式。",
          })}
          <div class="cx-break">
            ${BREAK_EXERCISES.map((item) => {
              const exercise = exerciseById(item.id);
              return `
              <a class="cx-break__card" href="exercise.html?id=${attr(item.id)}">
                <span class="mono">${esc(exercise?.estimatedDuration ? `${exercise.estimatedDuration} 分钟` : "课间")}</span>
                <h3>${esc(exercise?.title || item.fallback)}</h3>
                <p>${esc(exercise?.summary || item.hint)}</p>
                <span class="cx-break__note">动作形态相近，不是对应的传统功法。</span>
                <span class="inline-link">看步骤与停止条件${icon("ArrowRight", 14)}</span>
              </a>`;
            }).join("")}
          </div>
        </div>
      </section>`;
  }

  function wordsSection() {
    return `
      <section class="section section--tight section--tint">
        <div class="container">
          ${SectionHeading({
            index: "02",
            eyebrow: "读动作的三个词",
            title: "开合、动静、张弛",
            description:
              "传统语汇里最容易被念成口号的就是这三对词。落到动作上，它们各有一个可以看见的变化，也只用来观察动作本身。",
          })}
          <div class="cx-words">
            ${ACTION_WORDS.map((word) => {
              const pair = pairById(word.pairId);
              if (!pair) return "";
              return `
              <article class="cx-word">
                <h3>${esc(word.term)}</h3>
                <p class="cx-word__explain">${esc(word.explain)}</p>
                <p class="cx-word__pair"><span>打开 / 进入</span>${esc(pair.open)}</p>
                <p class="cx-word__pair"><span>收回 / 退出</span>${esc(pair.close)}</p>
                <p class="cx-word__observe"><strong>可以观察什么：</strong>${esc(pair.observe)}</p>
                <a class="inline-link" href="${attr(exerciseHref(pair.to))}">用这个动作试一次${icon("ArrowRight", 14)}</a>
              </article>`;
            }).join("")}
          </div>
          <p class="culture-fineprint">
            这三个词只讲动作的进入与退出，不把身体结构分成阴阳，也不谈脏腑。
          </p>
        </div>
      </section>`;
  }

  function practiceCard(practice, { compact = false } = {}) {
    if (!practice) return "";
    return `
      <article class="cx-practice${compact ? " cx-practice--compact" : ""}">
        <header class="cx-practice__head">
          <h3>${esc(practice.name)}</h3>
          <span class="cx-practice__badge">${esc(licenseLabel[practice.licenseStatus] || "")}</span>
        </header>

        <dl class="cx-practice__facts">
          <div>
            <dt>版本</dt>
            <dd>${esc(practice.modernVersion)}</dd>
          </div>
          <div>
            <dt>教学对象</dt>
            <dd>${esc(practice.ageScope)}</dd>
          </div>
        </dl>

        <div class="cx-practice__block">
          <h4>${practice.movements.length} 式名称</h4>
          <ul class="cx-practice__moves">
            ${practice.movements.map((movement) => `<li>${esc(movement)}</li>`).join("")}
          </ul>
        </div>

        <div class="cx-practice__block">
          <h4>坐姿 / 简化替代</h4>
          <p>${esc(practice.seatedAlternative)}</p>
        </div>

        ${
          practice.teachingUrl
            ? `<a class="btn btn--secondary btn--sm" href="${attr(practice.teachingUrl)}" target="_blank" rel="noreferrer">
                协会教学栏目${icon("ArrowUpRight", 14)}
              </a>`
            : `<p class="cx-practice__nopage">该功法暂无站外教学入口；页面不嵌入播放器，也不使用占位封面冒充内容。</p>`
        }
      </article>`;
  }

  function mainPracticesSection() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "03",
            eyebrow: "两个主推功法",
            title: "八段锦与五禽戏",
            description:
              "校园里最常接触到的就是这两套。下面只给版本、教学对象、式名与官方入口；具体怎么做，以对应版本的教材和教学资源为准。",
          })}
          <div class="cx-practices">
            ${MAIN_PRACTICES.map((id) => practiceCard(practiceById(id))).join("")}
          </div>
          <p class="cx-practice__limits">
            <strong>本站不做：</strong>
            强制屏息、忍痛拉伸、自行针刺或扳颈、按五行推荐药物与补剂、把竞赛版动作直接套用到所有年龄。
          </p>
        </div>
      </section>`;
  }

  function morePracticesSection() {
    return `
      <section class="section section--tight section--tint">
        <div class="container">
          ${SectionHeading({
            index: "04",
            eyebrow: "其他功法",
            title: "易筋经与太极拳",
            description: "信息与上面相同，默认收起。没有站外教学入口的，就写没有。",
          })}
          <details class="cx-fold">
            <summary>
              <span>
                <strong>展开：易筋经、太极拳</strong>
                <span class="cx-fold__hint">2 个功法 · 默认收起</span>
              </span>
              ${icon("ChevronDown", 16)}
            </summary>
            <div class="cx-fold__body">
              <div class="cx-practices">
                ${MORE_PRACTICES.map((id) => practiceCard(practiceById(id), { compact: true })).join("")}
              </div>
            </div>
          </details>
        </div>
      </section>`;
  }

  function versionsSection() {
    const article = articles.find((item) => item.id === "art-daoyin-versions");
    if (!article) return "";
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "05",
            eyebrow: "版本提示",
            title: "名称相同，不代表版本相同",
            description: article.summary,
          })}
          <ul class="cx-version-notes">
            ${article.keyPoints.map((point) => `<li>${esc(point)}</li>`).join("")}
          </ul>
          <p class="cx-version-notes__more">
            展开读：<a href="article.html?id=${attr(article.id)}">${esc(article.title)}</a>
            <span class="mono">约 ${esc(String(article.readingMinutes))} 分钟</span>
          </p>
          <div class="cx-cta-row">
            <a class="btn btn--primary btn--sm" href="exercises.html?culture=daoyin">${icon("Play", 15)}打开练习中心</a>
            <a class="btn btn--secondary btn--sm" href="culture-maps.html">上一章：三套地图${icon("ArrowRight", 14)}</a>
          </div>
          ${DemoNotice({ compact: true })}
        </div>
      </section>`;
  }

  function mount() {
    startPage("culture");
    setTitle(PAGE_TITLE);

    document.getElementById("main").innerHTML = `
      <div class="page cx-page cx-daoyin">
        ${heroMarkup()}
        <div class="container">
          ${breakSection()}
          ${wordsSection()}
          ${mainPracticesSection()}
          ${morePracticesSection()}
          ${ChapterNav({ current: "daoyin" })}
          ${versionsSection()}
        </div>
      </div>`;
  }

  mount();

  __M["pages/culture-daoyin"] = {};
})();
