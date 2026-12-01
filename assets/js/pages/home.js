/* pages/home —— 首页：只做一件事，把人带进久坐体态页 */
(function () {
  const { startPage } = __M["page"];
  const { icon } = __M["icons"];
  const { storyMarkup, bindDepth } = __M["components/comic-story"];
  const { attr, esc } = __M["ui"];

  const DOORS = [
    {
      href: "posture.html?scene=screen",
      title: "学习间隙",
      text: "自习、上课、刷题时的颈肩与腰髋。",
    },
    {
      href: "library.html",
      title: "读懂证据",
      text: "文献与说法核查，每个数字标出人群、定义与来源。",
    },
    {
      href: "culture-daoyin.html",
      title: "校园生活",
      text: "宿舍、图书馆、通勤，以及校园版功法。",
    },
  ];

  const MORE_LINKS = [
    { href: "explore.html", label: "身体探索" },
    { href: "exercises.html", label: "练习中心" },
    { href: "plan.html", label: "我的计划" },
  ];

  function doorsMarkup() {
    return `
      <section class="home-doors" aria-labelledby="home-doors-title">
        <div class="container">
          <h2 class="sr-only" id="home-doors-title">三个入口</h2>
          <ul class="home-doors__grid">
            ${DOORS.map(
              (door) => `
              <li>
                <a class="home-door" href="${attr(door.href)}">
                  <h3>${esc(door.title)}</h3>
                  <p>${esc(door.text)}</p>
                  <span class="home-door__go" aria-hidden="true">${icon("ArrowRight", 16)}</span>
                </a>
              </li>`,
            ).join("")}
          </ul>
        </div>
      </section>`;
  }

  function quickMarkup() {
    const { buildQuickSession, durationLabel, regions } = __M["services/quickSession"];
    return `<section class="container campus-quick" id="quick"><h2>现在就动一下</h2>
      <p>按完整动作的实际时长选择，进入后逐项完成筛查。不需要先建立计划。</p>
      <div class="campus-quick__options">${Object.entries(regions).map(([id, name]) => {
        const session = buildQuickSession(3, id);
        return `<div><h3>${name}</h3><p>${durationLabel(session.totalSeconds)} · 无器械</p>
          <a class="btn btn--secondary" href="practice.html?quick=1&minutes=3&region=${id}">选择${name}活动</a></div>`;
      }).join("")}</div><p class="muted">演示内容，待专业审核；时长不含筛查与填写感受。</p></section>`;
  }

  function moreMarkup() {
    return `
      <nav class="home-more container" aria-label="更多入口">
        ${MORE_LINKS.map(
          (link, index) =>
            `${index ? '<span aria-hidden="true">·</span>' : ""}<a href="${attr(link.href)}">${esc(
              link.label,
            )}</a>`,
        ).join("")}
      </nav>`;
  }

  function mount() {
    startPage("home");

    const main = document.getElementById("main");
    main.innerHTML = storyMarkup() + doorsMarkup() + quickMarkup() + moreMarkup();
    bindDepth(main);
  }

  mount();

  __M["pages/home"] = {};
})();
