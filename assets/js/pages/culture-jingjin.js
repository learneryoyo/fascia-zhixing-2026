/* pages/culture-jingjin —— 经筋：先记住三句话，再按组读十二经筋 */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const {
    Breadcrumbs,
    ChapterNav,
    DemoNotice,
    ReviewBadge,
    SectionHeading,
    announce,
    attr,
    esc,
  } = __M["ui"];
  const { classicQuoteListMarkup, classicQuoteMarkup } = __M["components/classic-quote"];
  const { jingjinById, jingjinGroups, jingjinLines, jingjinNote } = __M["data/jingjin"];
  const { commentaryCases } = __M["data/commentary-cases"];
  const { sourceById } = __M["data/sources"];

  const SOURCE_ID = "src-lingshu-sanjiazhu";
  const LOCATOR = "卷第七·经筋第十三";
  const FIXED_BOUNDARY = "两者是不同的模型，名称相似不代表同一对象。";

  /** postureIds 只做“原文部位词与站内体态相近”的入口，不做归经判断。 */
  const POSTURE_NAMES = {
    "forward-head": "头前伸",
    "rounded-shoulder": "圆肩",
    "desk-hip": "久坐腰酸",
    "uneven-shoulder": "高低肩",
  };

  if (!jingjinLines.length) {
    document.getElementById("main").innerHTML = `
      <div class="container page">
        <div class="empty-state">
          <h3>经筋数据待导入</h3>
          <p>页面骨架已就绪；条目尚未从核验材料导入。</p>
        </div>
      </div>`;
    return;
  }

  /**
   * 三句先记住的话：上半是古籍说法（带卷·篇定位），下半是站点读法。
   * 每张卡只讲一件事，不引申到体质或诊断。
   */
  const SAYINGS = [
    {
      id: "jie",
      term: "筋会于节",
      classic: {
        layer: "zhangjiebin",
        text: "筋会于节也。筋属木，其华在爪，故十二经筋皆起于四肢指爪之间，而后盛于辅骨，结于肘腕，系于膝关，联于肌肉，上于颈项，终于头面。",
        locator: LOCATOR,
        verified: true,
      },
      read: "筋聚结在关节附近。久坐时酸的位置常在颈肩、腰、髋这些“节”的附近，和站内三个学习区能对上。",
    },
    {
      id: "shu",
      term: "以痛为输",
      classic: {
        layer: "classic",
        text: "以痛为输。",
        locator: LOCATOR,
        verified: true,
      },
      read: "古籍里筋病取处在痛处，而不是按穴位表。这是古人的取处规则，不是自助按压的建议；痛点只是线索，要用一个小动作复测。",
    },
    {
      id: "hanre",
      term: "寒急与热纵",
      classic: {
        layer: "classic",
        text: "经筋之病，寒则反折筋急，热则筋弛纵不收。",
        locator: LOCATOR,
        verified: true,
      },
      read: "筋拘急与筋弛缓是两种状态。不是每一种“紧”都靠拉伸解决。",
    },
  ];

  const initialLine =
    typeof location !== "undefined"
      ? new URLSearchParams(location.search).get("line")
      : null;
  const firstLine = jingjinById(initialLine) || jingjinLines[0];

  const state = {
    group: firstLine.group,
    selected: firstLine.id,
  };

  const currentLine = () => jingjinById(state.selected) || jingjinLines[0];
  const groupLines = (group) => jingjinLines.filter((line) => line.group === group);

  // ---------- sections ----------

  function heroMarkup() {
    return `
      <header class="jj-hero">
        <div class="container">
          ${Breadcrumbs([
            { label: "东方动养", to: "culture.html" },
            { label: "经筋" },
          ])}
          <p class="eyebrow">东方动养 · 古籍里的“筋” / 第一章</p>
          <h1>经筋：古籍里的“筋”</h1>
          <p class="jj-hero__lead">
            《灵枢》用“起、盛、结、联、上、终”描述十二经筋，重点是四肢指爪、关节与头面之间的筋性联系。
            先读三句话，再按组看每一条的起点、结段与其病。
          </p>
          <div class="jj-hero__meta">
            ${ReviewBadge()}
            <span>来源：《灵枢三家注》${esc(LOCATOR)}</span>
            <span>定位按“卷·篇”，无印刷页码</span>
          </div>
          <div class="jj-boundary">
            ${icon("Info", 15)}
            <p>${esc(FIXED_BOUNDARY)}经筋不入脏腑，也不叙述现代意义上的力学传递。</p>
          </div>
        </div>
      </header>`;
  }

  function sayingsSection() {
    return `
      <section class="jj-section" id="jj-sayings" aria-label="先记住三句话">
        <div class="container">
          ${SectionHeading({
            index: "01",
            eyebrow: "先记住三句话",
            title: "三句话，三个不同的动作",
            description:
              "每张卡上半是古籍说法，下半是站点读法。读完这三句，再看目录里的十二个条目会容易很多。",
          })}
          <div class="cx-sayings">
            ${SAYINGS.map(
              (item) => `
              <article class="cx-saying">
                <h3>${esc(item.term)}</h3>
                <div class="cx-saying__classic">
                  <span class="mono">古籍说法</span>
                  ${classicQuoteMarkup({ quote: item.classic, compact: true })}
                </div>
                <div class="cx-saying__read">
                  <span class="cx-saying__tag">站点转述</span>
                  <p>${esc(item.read)}</p>
                </div>
              </article>`,
            ).join("")}
          </div>
          <p class="culture-fineprint">
            “站点转述”是本站把原文改写成学生能读懂的短句，属于网站约定，不是古籍原话，也不是操作建议。
          </p>
        </div>
      </section>`;
  }

  function directorySection() {
    return `
      <section class="jj-section jj-section--tint" id="jj-directory">
        <div class="container">
          ${SectionHeading({
            index: "02",
            eyebrow: "十二经筋目录",
            title: "按手足三阳、三阴分四组",
            description:
              "每组三条。左边每条只列起点、结段数与“其病”一句；点开右边看支筋、寒急与热纵、原文与注。默认展开足太阳之筋。",
          })}
          <div class="cx-tabs" role="tablist" aria-label="按组查看十二经筋">
            ${jingjinGroups
              .map(
                (group) => `
              <button
                type="button"
                role="tab"
                data-jj-group="${attr(group.id)}"
                aria-selected="${group.id === state.group}"
                tabindex="${group.id === state.group ? 0 : -1}"
                class="cx-tabs__tab${group.id === state.group ? " is-active" : ""}"
              >${esc(group.label)}</button>`,
              )
              .join("")}
          </div>
          <div class="jj-layout">
            <div class="cx-jj-list">
              <p class="cx-jj-list__note" data-jj-group-note></p>
              <div data-jj-nav role="tablist" aria-label="本组经筋"></div>
            </div>
            <div data-jj-detail></div>
          </div>
        </div>
      </section>`;
  }

  function detailMarkup(line) {
    const group = jingjinGroups.find((item) => item.id === line.group);
    const postureIds = (line.postureIds || []).filter((id) => POSTURE_NAMES[id]);
    const postureNote = postureIds.length
      ? `<p class="cx-jj-posture">${icon("Info", 14)}原文描述的部位与这个体态相近：
          ${postureIds
            .map(
              (id) =>
                `<a href="posture.html?pattern=${attr(id)}">${esc(POSTURE_NAMES[id])}</a>`,
            )
            .join("、")}。只是并排看，不表示你属于这条经筋。</p>`
      : "";

    return `
      <article class="jj-detail" aria-live="polite">
        <header class="jj-detail__head">
          <span class="mono">${esc(line.group)} / ${String(line.order).padStart(2, "0")}</span>
          <h2>${esc(line.name)}</h2>
          <p>${esc(group?.note || "")}</p>
        </header>

        <div class="jj-facts">
          <div class="jj-fact"><span>起点</span><strong>${esc(line.origin)}</strong></div>
          <div class="jj-fact"><span>痹名</span><strong>${esc(line.monthlyBi || "原文未列")}</strong></div>
          <div class="jj-fact"><span>结段</span><strong>${line.knots.length} 处</strong></div>
        </div>

        <div class="jj-block">
          <h3>结段（按原文次序）</h3>
          <ol class="jj-chips">
            ${line.knots.map((knot) => `<li>${esc(knot)}</li>`).join("")}
          </ol>
        </div>

        <div class="jj-block">
          <h3>其病（站点转述）</h3>
          <p>${esc(line.symptoms)}</p>
          ${postureNote}
        </div>

        <div class="jj-block">
          <h3>支筋</h3>
          <ul class="jj-list">
            ${line.branches.map((branch) => `<li>${esc(branch)}</li>`).join("")}
          </ul>
        </div>

        <div class="jj-block">
          <h3>寒急与热纵</h3>
          <p>${esc(line.coldHot)}</p>
        </div>

        <div class="jj-block">
          <h3>原文与注</h3>
          ${classicQuoteListMarkup(line.quotes)}
        </div>

        <p class="jj-model-note">${esc(line.lineRelation || jingjinNote || FIXED_BOUNDARY)}</p>
      </article>`;
  }

  function rowMarkup(line) {
    const active = line.id === state.selected;
    return `
      <button
        type="button"
        role="tab"
        class="cx-jj-row${active ? " is-active" : ""}"
        data-jj="${attr(line.id)}"
        aria-selected="${active}"
        tabindex="${active ? 0 : -1}"
      >
        <span class="cx-jj-row__head">
          <span class="mono">${String(line.order).padStart(2, "0")}</span>
          <strong>${esc(line.name)}</strong>
          <span class="cx-jj-row__knots">结段 ${line.knots.length} 处</span>
        </span>
        <span class="cx-jj-row__origin">起点：${esc(line.origin)}</span>
        <span class="cx-jj-row__symptoms">${esc(line.symptoms)}</span>
      </button>`;
  }

  function caseField(label, quote, layer) {
    if (!quote || !quote.text) return "";
    return `
      <tr>
        <th scope="row">${esc(label)}</th>
        <td>${classicQuoteMarkup({ quote: { ...quote, layer }, compact: true })}</td>
      </tr>`;
  }

  function caseMarkup(item) {
    const paraphrase = new Set(item.paraphraseLayers || []);
    const layerRows = [
      caseField("经文", item.classic, "classic"),
      ...(item.collations || []).map((quote) => caseField("校勘", quote, "collation")),
      caseField(paraphrase.has("mazhi") ? "马莳读法（概述）" : "马莳注", item.mazhi, "mazhi"),
      caseField(
        paraphrase.has("yangshangshan") ? "杨上善读法（概述）" : "杨上善注",
        item.yangshangshan,
        "yangshangshan",
      ),
      caseField(
        paraphrase.has("zhangjiebin") ? "张介宾读法（概述）" : "张介宾注",
        item.zhangjiebin,
        "zhangjiebin",
      ),
    ].join("");

    return `
      <article class="jj-case">
        <header class="jj-case__head">
          <div>
            <h3>${esc(item.title)}</h3>
            <span class="mono">${esc(item.locator)}</span>
          </div>
          <div class="jj-case__tags">
            <span class="jj-tag">${esc(item.disagreementType)}</span>
            <span class="jj-tag">${esc(item.relation)}</span>
            <span class="jj-tag${item.affectsOperation ? " jj-tag--warn" : ""}">${
              item.affectsOperation ? "影响操作表述" : "不影响操作"
            }</span>
            <span class="jj-tag">${item.verified ? "已核验" : "待核验"}</span>
          </div>
        </header>
        <div class="jj-case__body">
          ${
            item.affectsOperation
              ? `<p class="jj-case__alert">${icon("ShieldAlert", 14)} 该案例涉及刺法表述。本站只展示三家读法不同，不提供任何操作步骤。专业操作，本站不提供步骤。</p>`
              : ""
          }
          <table class="jj-layer-table">
            <caption class="sr-only">${esc(item.title)}的经文、校勘与三家注分层</caption>
            <tbody>${layerRows}</tbody>
          </table>
          <div class="jj-case__wording">
            <div class="jj-wording jj-wording--ok">
              <strong>可以这样写</strong>
              ${esc(item.publishAs)}
            </div>
            <div class="jj-wording jj-wording--no">
              <strong>不要这样写</strong>
              ${esc(item.forbidAs)}
            </div>
          </div>
        </div>
      </article>`;
  }

  function readingSection() {
    return `
      <section class="jj-section" aria-label="读原文的人">
        <div class="container">
          <details class="cx-fold">
            <summary>
              <span>
                <strong>读原文的人：校勘、三家注对读、读法示例</strong>
                <span class="cx-fold__hint">${commentaryCases.length} 个案例 · 默认收起</span>
              </span>
              ${icon("ChevronDown", 16)}
            </summary>
            <div class="cx-fold__body">
              <p class="cx-fold__lead">
                同一个字句，三种读法。先标层级，再看分歧类型，最后判断是否改变操作。
                注家的话不写成“《灵枢》曰”。
              </p>
              <div class="jj-cases">
                ${commentaryCases.map(caseMarkup).join("")}
              </div>
              <p class="jj-fineprint">
                本书三家注为编者重排、删节后的文本，不等于三家原书全貌。页面只放短句引文，不提供全文预览或下载。
              </p>
            </div>
          </details>
        </div>
      </section>`;
  }

  function guardrailsSection() {
    const source = sourceById(SOURCE_ID);
    return `
      <section class="jj-section jj-section--tint">
        <div class="container">
          <div class="jj-guardrails">
            <div class="jj-guardrail">
              <h3>${icon("ShieldAlert", 16)}不提供操作</h3>
              <p>
                原文提到治法时，本站只转述其存在与适应条件，不写针具、深度、角度、时长或步骤。
                专业操作，本站不提供步骤。
              </p>
            </div>
            <div class="jj-guardrail">
              <h3>${icon("HeartPulse", 16)}红旗症状</h3>
              <ul>
                <li>突发剧烈头痛、胸痛或呼吸困难</li>
                <li>进行性无力或麻木、意识改变</li>
                <li>发热不退、出血不止、少尿或急腹症</li>
              </ul>
            </div>
            <div class="jj-guardrail">
              <h3>${icon("ShieldCheck", 16)}审核状态</h3>
              <p>
                条目与引文已回原书文本核对层级和卷·篇定位，仍为演示内容，待专业审核。
                页面不提供体质测试或症状归经工具。
              </p>
            </div>
          </div>
          <div class="cx-sources-line">
            <p>
              <strong>${esc(source?.title || "黄帝内经灵枢三家注")}</strong>
              <span class="mono">${esc(source?.locator || "按“卷第X·篇名第N”定位")}</span>
              ${esc(source?.note || "只放短句引文。")}
            </p>
            <p class="cx-sources-line__more">
              完整书目与授权状态见<a href="about.html#sources">资料来源</a>；下一章看<a href="culture-maps.html">三套地图</a>。
            </p>
          </div>
          ${DemoNotice({ compact: true })}
        </div>
      </section>`;
  }

  // ---------- mount ----------

  function mount() {
    startPage("culture");
    setTitle("经筋：古籍里的“筋”");

    const main = document.getElementById("main");
    main.innerHTML = `
      <div class="page jj-page">
        ${heroMarkup()}
        ${sayingsSection()}
        ${directorySection()}
        ${readingSection()}
        <div class="container">${ChapterNav({ current: "jingjin" })}</div>
        ${guardrailsSection()}
      </div>`;

    const tabs = main.querySelector(".cx-tabs");
    const nav = main.querySelector("[data-jj-nav]");
    const detail = main.querySelector("[data-jj-detail]");
    const groupNote = main.querySelector("[data-jj-group-note]");

    function paintTabs() {
      tabs.querySelectorAll("[data-jj-group]").forEach((button) => {
        const active = button.dataset.jjGroup === state.group;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-selected", String(active));
        button.tabIndex = active ? 0 : -1;
      });
    }

    function paintNav() {
      const group = jingjinGroups.find((item) => item.id === state.group);
      if (groupNote) groupNote.textContent = group?.note || "";
      nav.innerHTML = groupLines(state.group).map(rowMarkup).join("");
    }

    function paintDetail() {
      detail.innerHTML = detailMarkup(currentLine());
    }

    function selectGroup(groupId) {
      const lines = groupLines(groupId);
      if (!lines.length) return;
      state.group = groupId;
      if (!lines.some((line) => line.id === state.selected)) state.selected = lines[0].id;
      paintTabs();
      paintNav();
      paintDetail();
      announce(`已切换到${groupId}`);
    }

    function select(id, updateUrl = true) {
      const line = jingjinById(id);
      if (!line) return;
      state.selected = line.id;
      state.group = line.group;
      if (updateUrl && typeof location !== "undefined") {
        const url = new URL(location.href);
        url.searchParams.set("line", line.id);
        try {
          history.pushState(null, "", url);
        } catch {
          location.search = url.search;
          return;
        }
      }
      paintTabs();
      paintNav();
      paintDetail();
      announce(`已选择${line.name}`);
    }

    tabs.addEventListener("click", (event) => {
      const button = event.target.closest("[data-jj-group]");
      if (!button) return;
      selectGroup(button.dataset.jjGroup);
    });

    tabs.addEventListener("keydown", (event) => {
      const button = event.target.closest("[data-jj-group]");
      if (!button) return;
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const buttons = [...tabs.querySelectorAll("[data-jj-group]")];
      const index = buttons.indexOf(button);
      let next = index;
      if (event.key === "ArrowRight") next = (index + 1) % buttons.length;
      if (event.key === "ArrowLeft") next = (index - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      selectGroup(buttons[next].dataset.jjGroup);
      buttons[next].focus();
    });

    nav.addEventListener("click", (event) => {
      const button = event.target.closest("[data-jj]");
      if (!button) return;
      select(button.dataset.jj);
      nav.querySelector(`[data-jj="${state.selected}"]`)?.focus({ preventScroll: true });
    });

    nav.addEventListener("keydown", (event) => {
      const button = event.target.closest("[data-jj]");
      if (!button) return;
      if (!["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) {
        return;
      }
      event.preventDefault();
      const buttons = [...nav.querySelectorAll("[data-jj]")];
      const index = buttons.indexOf(button);
      let next = index;
      if (["ArrowDown", "ArrowRight"].includes(event.key)) next = (index + 1) % buttons.length;
      if (["ArrowUp", "ArrowLeft"].includes(event.key)) next = (index - 1 + buttons.length) % buttons.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = buttons.length - 1;
      select(buttons[next].dataset.jj);
      nav.querySelector(`[data-jj="${buttons[next].dataset.jj}"]`)?.focus();
    });

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("popstate", () => {
        const id = new URLSearchParams(location.search).get("line");
        if (jingjinById(id)) select(id, false);
      });
    }

    paintTabs();
    paintNav();
    paintDetail();
  }

  mount();

  __M["pages/culture-jingjin"] = {};
})();
