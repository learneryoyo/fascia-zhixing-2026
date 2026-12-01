/* pages/home —— 首页：只做一件事，把人带进久坐体态页 */
(function () {
  const { startPage } = __M["page"];
  const { icon } = __M["icons"];
  const { bodyMapMarkup, bindBodyMap } = __M["components/body-map"];
  const { attr, esc } = __M["ui"];
  const { postureRegionMap } = __M["data/posture-atlas"];

  /**
   * 首页结构只有三块：英雄区（真实模型 + 一个主按钮）、三个入口、一行小链接。
   * 体态细节、复测、误区、学习路径都在各自的页面里，首页不复制。
   */

  const HERO_SCALE = 1.38;

  const POSTER = {
    src: "assets/img/home-bodyvista-poster.webp",
    width: 800,
    height: 1000,
    alt: "BodyVista 三维肌肉模型背面观：颈肩、躯干与下肢的肌肉与肌腱。",
    priority: true,
  };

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
    { href: "comic.html", label: "漫画入门" },
    { href: "explore.html", label: "身体探索" },
    { href: "exercises.html", label: "练习中心" },
    { href: "plan.html", label: "我的计划" },
  ];

  function heroMarkup() {
    return `
      <section class="home-hero">
        <div class="container home-hero__grid">
          <div class="home-hero__copy">
            <p class="eyebrow">校园久坐学习伴侣</p>
            <h1 class="home-hero__title">每天坐几小时学习，你的肩颈和腰髋在承受什么？</h1>
            <p class="home-hero__lead">
              为久坐学习的大学生做的体态自查工具。点三维人体上的部位，看研究怎么说、筋膜怎么联动，再做一次 30 秒前后对照。
            </p>
            <div class="home-hero__actions">
              <a class="btn btn--primary btn--lg" href="posture.html">
                打开久坐体态地图${icon("ArrowRight", 17)}
              </a>
            </div>
            <p class="home-hero__note">演示内容，待专业审核；不诊断，不打分，不承诺疗效。</p>
          </div>

          <div class="home-hero__stage">
            <div class="home-hero__stage-head">
              <span class="mono">三维人体模型</span>
              <span class="home-hero__live">
                <span class="home-hero__dot" aria-hidden="true"></span>可拖动
              </span>
            </div>
            <div class="home-hero__map" data-home-map>
              ${bodyMapMarkup({
                slot: "home",
                view: "back",
                scale: HERO_SCALE,
                poster: POSTER,
                hint: "拖动旋转 · 滚轮或双指缩放",
              })}
            </div>
            <p class="home-hero__stage-foot">点身体上的部位，进入该部位的体态说明。</p>
          </div>
        </div>
      </section>`;
  }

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
    main.innerHTML = heroMarkup() + doorsMarkup() + quickMarkup() + moreMarkup();

    const host = main.querySelector("[data-home-map]");

    // 点身体部位 → 进入体态页对应的体态，首页不再复制一套体态内容。
    const openPattern = (regionId) => {
      const patternId = postureRegionMap?.[regionId];
      if (!patternId) return;
      const target = `posture.html?pattern=${encodeURIComponent(patternId)}`;
      try {
        window.location.href = target;
      } catch (error) {
        /* 没有 location 的环境（例如测试桩）直接忽略 */
      }
    };

    // 文字与海报先出，模型等首屏空闲后再加载，避免 7 MB 数据阻塞首帧。
    const schedule =
      typeof window.requestIdleCallback === "function"
        ? (fn) => window.requestIdleCallback(fn, { timeout: 1500 })
        : typeof setTimeout === "function"
          ? (fn) => setTimeout(fn, 200)
          : (fn) => fn();

    schedule(() => {
      if (!host) return;
      bindBodyMap(host, { onSelectRegion: openPattern });
    });
  }

  mount();

  __M["pages/home"] = {};
})();
