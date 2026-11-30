/* pages/culture-yingwei —— 营卫三只钟与五十营换算器 */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { ArchiveNotice, DemoNotice, ReviewBadge, SectionHeading, attr, esc } = __M["ui"];
  const { YINGWEI_BASE, fiftyYing } = __M["data/yingwei"];
  const { sourceById } = __M["data/sources"];

  const state = { mode: "breaths", value: 270 };

  const formatNumber = (value) => {
    const rounded = Math.round(value * 100) / 100;
    return Number.isInteger(rounded) ? String(rounded) : String(rounded);
  };

  function heroMarkup() {
    return `
      <header class="yw-hero">
        <div class="container">
          <p class="eyebrow">东方动养 · 传统文献 / YING &amp; WEI</p>
          <h1>营卫三只钟：<br />呼吸、昼夜与四时</h1>
          <p class="yw-hero__lead">
            《灵枢》用呼吸、脉行长度与刻数组织一套时间模型。这一页把三只“钟”分开读，
            并提供一个可以独立复算的五十营换算器；原文日行分数有传抄歧异，页面不给绝对值公式。
          </p>
          <div class="yw-hero__meta">
            ${ReviewBadge()}
            <span>来源：《灵枢三家注》卷第八·五十营第十五、营卫生会第十八</span>
            <span>比例结构 · 可复算</span>
          </div>
        </div>
      </header>`;
  }

  function clocksSection() {
    const clocks = [
      {
        iconName: "Feather",
        index: "01 / 营气钟",
        title: "以呼吸计",
        text: "一息脉行六寸，二百七十息一周，五十周为一昼夜的模型值。这里保留的是息、脉、刻、周的比例关系。",
        facts: [
          ["一息", "六寸"],
          ["一周", "十六丈二尺"],
          ["一周", "二百七十息"],
        ],
      },
      {
        iconName: "Sun",
        index: "02 / 卫气钟",
        title: "以昼夜计",
        text: "平旦卫气出于目，昼行三阳二十五周，夜行阴二十五周。原文用“出于目”“合于阴”描述出入，不提供分钟级时刻。",
        facts: [
          ["平旦", "出于目"],
          ["昼", "阳二十五周"],
          ["夜", "阴二十五周"],
        ],
      },
      {
        iconName: "Mountain",
        index: "03 / 四时",
        title: "以季节计",
        text: "四时气与脏腑、刺法层次相连。本站只把它作为阅读季节变化的粗时间窗，不据此安排个体化训练时间。",
        facts: [
          ["春", "生发"],
          ["夏", "长养"],
          ["秋", "收敛"],
          ["冬", "闭藏"],
        ],
      },
    ];

    return `
      <section class="section">
        <div class="container">
          ${SectionHeading({
            eyebrow: "三只钟 / 01",
            title: "先把三套计时分开",
            description:
              "呼吸、昼夜、四时是三套不同的比例，不应合并成一张“几点练哪条经”的表。",
          })}
          <div class="yw-clocks">
            ${clocks
              .map(
                (clock) => `
              <article class="yw-clock">
                <div class="yw-clock__head">
                  <span class="yw-clock__icon" aria-hidden="true">${icon(clock.iconName, 18)}</span>
                  <span class="mono">${esc(clock.index)}</span>
                </div>
                <h3>${esc(clock.title)}</h3>
                <p>${esc(clock.text)}</p>
                <dl>
                  ${clock.facts
                    .map(
                      ([term, value]) => `
                    <div><dt>${esc(term)}</dt><dd>${esc(value)}</dd></div>`,
                    )
                    .join("")}
                </dl>
              </article>`,
              )
              .join("")}
          </div>
        </div>
      </section>`;
  }

  function resultMarkup(result) {
    if (!result.ok) {
      return `
        <h3>换算结果</h3>
        <p class="yw-result__note">${esc(result.error || "请输入有效数值。")}</p>`;
    }
    return `
      <h3>换算结果</h3>
      <div class="yw-result__grid">
        <div class="yw-result__item">
          <span>周次</span>
          <strong>${formatNumber(result.weeks)}</strong><small>周</small>
        </div>
        <div class="yw-result__item">
          <span>刻数</span>
          <strong>${formatNumber(result.ke)}</strong><small>刻</small>
        </div>
        <div class="yw-result__item">
          <span>脉行</span>
          <strong>${formatNumber(result.chi)}</strong><small>尺</small>
        </div>
      </div>
      <p class="yw-result__note">
        按本书基准：一息六寸、一周十六丈二尺（${YINGWEI_BASE.cycleChi} 尺）、一周对应水下二刻；
        五十周一万三千五百息、水下百刻。换算只复算比例，不把“日行几分”的绝对值当公式。
      </p>`;
  }

  function calculatorSection() {
    return `
      <section class="section section--tight" id="calculator">
        <div class="container">
          ${SectionHeading({
            eyebrow: "五十营换算器 / 02",
            title: "输入息数或周数，自己复算",
            description:
              "基准固定为“一息六寸、一周十六丈二尺、一周二百七十息且水下二刻、五十周一万三千五百息且百刻”。",
          })}
          <div class="yw-calc">
            <form class="yw-form" data-yw-form>
              <h3>换算输入</h3>
              <p>任选一种输入方式。结果保留两位小数，整数不显示小数点。</p>
              <div class="yw-modes" role="group" aria-label="选择输入方式">
                <button type="button" class="yw-mode is-active" data-yw-mode="breaths" aria-pressed="true">按息数</button>
                <button type="button" class="yw-mode" data-yw-mode="weeks" aria-pressed="false">按周数</button>
              </div>
              <div class="yw-field">
                <label for="yw-value" data-yw-label>息数</label>
                <input id="yw-value" name="value" type="number" inputmode="decimal" min="0" step="any" value="270" />
              </div>
              <div class="yw-presets" aria-label="快速输入">
                <button type="button" class="yw-preset" data-yw-preset="270" data-yw-preset-mode="breaths">270 息</button>
                <button type="button" class="yw-preset" data-yw-preset="13500" data-yw-preset-mode="breaths">13,500 息</button>
                <button type="button" class="yw-preset" data-yw-preset="50" data-yw-preset-mode="weeks">50 周</button>
              </div>
              <button type="submit" class="btn btn--primary btn--sm">换算</button>
              <p class="yw-error" data-yw-error role="alert" hidden></p>
            </form>
            <div class="yw-result" data-yw-result aria-live="polite">
              ${resultMarkup(fiftyYing({ mode: "breaths", value: 270 }))}
            </div>
          </div>
          <p class="yw-fineprint">
            换算器只使用页面明示的固定基准。原文日行分数在传本与注家之间有出入；本页不把任何绝对值写成通用公式。
          </p>
        </div>
      </section>`;
  }

  function boundarySection() {
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            eyebrow: "读法与边界 / 03",
            title: "三件不做的事",
            description:
              "时间模型可以帮助读原文，不足以变成个体化时间处方。",
          })}
          <div class="yw-boundary">
            <div class="yw-boundary__card">
              <h3>不把日行分数当公式</h3>
              <p>
                原文“日行几分”在传本与注家之间有出入，张介宾与马莳的校正也只作阅读线索。
                本页只保留息—脉—刻—周的比例，不给绝对值倒推。
              </p>
            </div>
            <div class="yw-boundary__card">
              <h3>不支持十二经配十二时辰</h3>
              <p>
                《灵枢》的营卫时间材料以呼吸、昼夜与四时组织比例，没有“十二经配十二时辰”的对应表。
                把时辰表当成原书结论，属于后加配属。
              </p>
            </div>
            <div class="yw-boundary__card">
              <h3>不给个体化训练时间</h3>
              <p>
                页面只给“上午 / 下午 / 前半夜 / 后半夜”这类粗时间窗，不给分钟级安排，
                也不据时辰判断脏腑强弱或疾病风险。
              </p>
            </div>
            <div class="yw-boundary__card">
              <h3>不替代医疗建议</h3>
              <p>
                睡眠、疼痛或作息问题需要结合个体情况评估。出现持续失眠、胸痛、呼吸困难或意识改变时，
                应及时就医。
              </p>
            </div>
          </div>
        </div>
      </section>`;
  }

  function sourceSection() {
    const source = sourceById("src-lingshu-sanjiazhu");
    return `
      <section class="section section--tight">
        <div class="container">
          ${SectionHeading({
            eyebrow: "来源 / 04",
            title: "书目与定位方式",
            description: "引文与数字据《灵枢三家注》卷第八；定位按“卷·篇”，无印刷页码。",
          })}
          <div class="yw-source">
            <div>
              <h3>${esc(source?.title || "黄帝内经灵枢三家注")}</h3>
              <p>${esc(source?.note || "来源登记待补充。")}</p>
            </div>
            <a class="btn btn--secondary btn--sm" href="about.html#sources">
              资料来源与权限${icon("ArrowRight", 14)}
            </a>
          </div>
          ${DemoNotice({ compact: true })}
        </div>
      </section>`;
  }

  function mount() {
    startPage("culture");
    setTitle("营卫三只钟");

    const main = document.getElementById("main");
    main.innerHTML = `
      <div class="page">
        <div class="container">${ArchiveNotice({ label: "营卫三只钟" })}</div>
        ${heroMarkup()}
        ${clocksSection()}
        ${calculatorSection()}
        ${boundarySection()}
        ${sourceSection()}
      </div>`;

    const form = main.querySelector("[data-yw-form]");
    const input = main.querySelector("#yw-value");
    const label = main.querySelector("[data-yw-label]");
    const result = main.querySelector("[data-yw-result]");
    const error = main.querySelector("[data-yw-error]");

    function setMode(mode, { keepValue = true } = {}) {
      state.mode = mode;
      main.querySelectorAll("[data-yw-mode]").forEach((button) => {
        const active = button.dataset.ywMode === mode;
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      });
      if (label) label.textContent = mode === "weeks" ? "周数" : "息数";
      if (!keepValue && input) input.value = mode === "weeks" ? "50" : "270";
    }

    function paint(value) {
      const next = fiftyYing({ mode: state.mode, value });
      if (result) result.innerHTML = resultMarkup(next);
      if (error) {
        error.hidden = next.ok;
        error.textContent = next.ok ? "" : next.error;
      }
      return next;
    }

    const currentValue = () =>
      input?.value || (state.mode === "weeks" ? "50" : "270");

    main.querySelector(".yw-modes")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-yw-mode]");
      if (!button) return;
      setMode(button.dataset.ywMode, { keepValue: false });
      paint(currentValue());
    });

    main.querySelector(".yw-presets")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-yw-preset]");
      if (!button) return;
      const mode = button.dataset.ywPresetMode || "breaths";
      setMode(mode);
      if (input) input.value = button.dataset.ywPreset;
      paint(currentValue());
    });

    form?.addEventListener("submit", (event) => {
      event.preventDefault();
      paint(currentValue());
    });

    paint(currentValue());
  }

  mount();

  __M["pages/culture-yingwei"] = {};
})();
