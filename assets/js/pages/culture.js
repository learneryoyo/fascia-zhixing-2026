/* pages/culture —— 东方动养入口：古人怎么说“筋”，又怎么“动” */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { DemoNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { jingjinTemplate = [] } = __M["data/jingjin"] || {};
  const { articles = [] } = __M["data/articles"] || {};
  const { sourceById = () => undefined } = __M["data/sources"] || {};

  /**
   * 入口页只回答三个问题：这一面讲什么、和筋膜有什么关系、从哪里开始读。
   * 五个版块：首屏（含六字横条）、三章、回到体态、怎么读这里的说法、更多文化背景。
   */

  const CHAPTERS = [
    {
      href: "culture-jingjin.html",
      index: "01",
      title: "经筋",
      subtitle: "古籍里的“筋”",
      description:
        "十二经筋的起点、结段与其病。引文分经文、注、站点转述三层，先讲古人怎么说，再讲站里怎么读。",
      action: "读十二经筋",
      iconName: "Layers",
    },
    {
      href: "culture-maps.html",
      index: "02",
      title: "三套地图",
      subtitle: "经筋 · 经线 · 经络",
      description:
        "同一行目，三套答案：对象、方法、证据都不同。还有一条结构差别——经络不跨中线，螺旋线必须跨。",
      action: "看它们各能说到哪",
      iconName: "Compass",
    },
    {
      href: "culture-daoyin.html",
      index: "03",
      title: "导引",
      subtitle: "课间能用的传统动作",
      description:
        "三个课间练习、三个读动作的词（开合、动静、张弛），以及八段锦与五禽戏的版本与教学入口。",
      action: "看八段锦与五禽戏",
      iconName: "Mountain",
    },
  ];

  /** 原文里出现的部位词，与站内四类体态的部位相近；只作对照，不做判断。 */
  const POSTURE_LINKS = [
    {
      id: "forward-head",
      name: "头前伸",
      words: "项、肩",
      note: "“项筋急”“肩不举”",
    },
    {
      id: "rounded-shoulder",
      name: "圆肩",
      words: "肩、缺盆",
      note: "“肩不举”“缺盆中纽痛”",
    },
    {
      id: "desk-hip",
      name: "久坐腰酸",
      words: "脊、腰",
      note: "“脊反折”“腰反折不能俯”",
    },
    {
      id: "uneven-shoulder",
      name: "高低肩",
      words: "肩、髀",
      note: "“肩不举”“前引髀”",
    },
  ];

  const READING_KEYS = [
    {
      term: "经文是什么",
      body: "古籍原文，按“卷第几·篇名第几”定位，不写页码。引文只放短句，不搬长段。",
    },
    {
      term: "注是什么",
      body: "马莳、杨上善、张介宾的读法。注家的话不等于原文，页面上分层标注。",
    },
    {
      term: "站点转述是什么",
      body: "本站把原文改写成学生能读懂的短句，标“站点转述”。它属于网站约定，不是古籍原话。",
    },
  ];

  const ARCHIVE = [
    { href: "culture-wuxing.html", label: "五行专题", note: "色类与方位配属" },
    { href: "culture-yinyang.html", label: "阴阳深读", note: "关系语汇的完整讨论" },
    { href: "culture-seasons.html", label: "四时与节气", note: "24 节气的历法背景" },
    { href: "culture-yingwei.html", label: "营卫三只钟", note: "呼吸、昼夜与五十营换算" },
  ];

  function heroMarkup() {
    return `
      <header class="cx-hero">
        <div class="cx-hero__copy">
          <p class="eyebrow">东方动养 · 古籍与导引</p>
          <h1>古人怎么说“筋”，<br />又怎么“动”</h1>
          <p class="cx-hero__lead">
            《灵枢》用“起、盛、结、联、上、终”描述筋。站里把它和现代筋膜知识并排读，
            不互相证明：一边是古籍模型，一边是可观察的身体。
          </p>
          <div class="cx-hero__meta">
            ${ReviewBadge()}
            <span>不构成诊断或运动处方</span>
          </div>
        </div>
        <figure class="cx-hero__figure">
          <img
            src="assets/img/culture-study.webp"
            width="1440"
            height="810"
            alt="阳光下的线装书、竹叶与青瓷茶杯，AI 生成的文化氛围图。"
            loading="eager"
            decoding="async"
          />
        </figure>
      </header>`;
  }

  function sixMarkup() {
    return `
      <section class="cx-six" aria-label="十二经筋的六个字：起、盛、结、联、上、终">
        <ol>
          ${jingjinTemplate
            .map(
              (item) => `
            <li>
              <strong>${esc(item.step)}</strong>
              <span>${esc(item.text)}</span>
            </li>`,
            )
            .join("")}
        </ol>
        <p class="cx-six__note">
          这六个字是《灵枢》描述一条经筋的次序，不是人体路径图。本站不绘制经筋走行。
        </p>
      </section>`;
  }

  function chaptersMarkup() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "01",
            eyebrow: "三章",
            title: "从哪一章开始读",
            description:
              "三章按“与久坐体态、筋膜科普的关联度”排。读第二章前，建议先看第一章的六个字。",
          })}
          <div class="cx-chapters">
            ${CHAPTERS.map(
              (chapter) => `
              <a class="cx-chapter" href="${attr(chapter.href)}">
                <span class="cx-chapter__no mono">${esc(chapter.index)}</span>
                <h3>${esc(chapter.title)}</h3>
                <p class="cx-chapter__sub">${esc(chapter.subtitle)}</p>
                <p class="cx-chapter__desc">${esc(chapter.description)}</p>
                <span class="cx-chapter__go">${esc(chapter.action)}${icon("ArrowRight", 14)}</span>
              </a>`,
            ).join("")}
          </div>
        </div>
      </section>`;
  }

  function posturesMarkup() {
    return `
      <section class="section section--tight section--tint">
        <div class="container">
          ${SectionHeading({
            index: "02",
            eyebrow: "回到体态",
            title: "读完古人怎么说，回到自己的坐姿",
            description:
              "下面四类体态在站内有对应的观察顺序和练习。括号里是古籍原文中相近的部位词，只表示“说的是差不多的地方”。",
          })}
          <div class="cx-postures">
            ${POSTURE_LINKS.map(
              (item) => `
              <a class="cx-posture" href="posture.html?pattern=${attr(item.id)}">
                <strong>${esc(item.name)}</strong>
                <span class="cx-posture__words">原文相近的部位词：${esc(item.words)}</span>
                <span class="cx-posture__note">${esc(item.note)}</span>
              </a>`,
            ).join("")}
          </div>
          <p class="culture-fineprint">
            这些只是原文出现的部位词与站内体态的相近处：不表示你属于哪条经筋，不用于判断，也不打分。
          </p>
        </div>
      </section>`;
  }

  function keysMarkup() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            index: "03",
            eyebrow: "怎么读这里的说法",
            title: "三行就够：经文、注、站点转述",
            description:
              "同一页上三种文字，来源和可靠程度不同。看到一句话，先分清它属于哪一层。",
          })}
          <div class="cx-keys">
            ${READING_KEYS.map(
              (item, index) => `
              <div class="cx-key">
                <span class="mono">0${index + 1}</span>
                <h3>${esc(item.term)}</h3>
                <p>${esc(item.body)}</p>
              </div>`,
            ).join("")}
          </div>
          <p class="cx-keys__more">
            四种内容标记（传统文化、传统医学理论、作者观点、现代研究）的完整说明见
            <a href="about.html#method">内容方法</a>。
          </p>
        </div>
      </section>`;
  }

  function archiveMarkup() {
    const articleLinks = ["art-wuxing-reading", "art-solar-terms-reading", "art-daoyin-versions"]
      .map((id) => articles.find((item) => item.id === id))
      .filter(Boolean);

    return `
      <section class="section section--tight">
        <div class="container">
          <details class="cx-archive-block" id="more-culture">
            <summary>
              <span>
                <strong>更多文化背景</strong>
                <span class="cx-archive-block__hint">五行、阴阳深读、节气与营卫，共四页</span>
              </span>
              ${icon("ChevronDown", 16)}
            </summary>
            <div class="cx-archive-block__body">
              <p class="cx-archive-block__lead">
                这些与体态主线关系较远，保留作文化背景。页面都还在，只是不再放在主路径上。
              </p>
              <ul class="cx-archive-list">
                ${ARCHIVE.map(
                  (item) => `
                  <li>
                    <a href="${attr(item.href)}">
                      <strong>${esc(item.label)}</strong>
                      <span>${esc(item.note)}</span>
                    </a>
                  </li>`,
                ).join("")}
              </ul>
              <div class="cx-archive-reading">
                <span class="mono">读本 / FIELD NOTES</span>
                <ul>
                  ${articleLinks
                    .map(
                      (article) => `
                    <li>
                      <a href="article.html?id=${attr(article.id)}">${esc(article.title)}</a>
                      <span class="mono">约 ${esc(String(article.readingMinutes))} 分钟</span>
                    </li>`,
                    )
                    .join("")}
                </ul>
              </div>
              <p class="cx-archive-block__foot">
                完整书目、授权与核验状态见<a href="about.html#sources">资料来源</a>；
                经筋专题、三套地图与传统导引三页各自列出本章来源。
              </p>
            </div>
          </details>
        </div>
      </section>`;
  }

  function sourcesMarkup() {
    const lingshu = sourceById("src-lingshu-sanjiazhu");
    const qigong = sourceById("src-sport-qigong");

    return `
      <div class="container">
        <div class="cx-sources-line">
          <p>
            <strong>${esc(lingshu?.title || "黄帝内经灵枢三家注")}</strong>
            <span class="mono">按“卷·篇”定位，无印刷页码</span>
          </p>
          <p>
            <strong>${esc(qigong?.title || "国家体育总局健身气功管理中心：四种健身气功介绍")}</strong>
            <span class="mono">仅书目与官方链接，不复制教学影像</span>
          </p>
          <p class="cx-sources-line__more">
            完整来源见<a href="about.html#sources">资料来源</a>。
          </p>
        </div>
        ${DemoNotice({ compact: true })}
      </div>`;
  }

  function mount() {
    startPage("culture");
    setTitle("东方动养");

    document.getElementById("main").innerHTML = `
      <div class="page cx-page cx-hub">
        <div class="container">
          ${heroMarkup()}
          ${sixMarkup()}
        </div>
        ${chaptersMarkup()}
        ${posturesMarkup()}
        ${keysMarkup()}
        ${archiveMarkup()}
        ${sourcesMarkup()}
      </div>`;

    // 页脚“更多文化背景”直接带 #more-culture 进来时，展开折叠区。
    const archive = document.getElementById("more-culture");
    if (archive && typeof location !== "undefined" && location.hash === "#more-culture") {
      archive.open = true;
    }
  }

  mount();

  __M["pages/culture"] = {};
})();
