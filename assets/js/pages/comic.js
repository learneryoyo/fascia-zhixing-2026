/* pages/comic —— 《九格下潜：自习第三小时的皮肤》漫画入门 */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { esc, ReviewBadge } = __M["ui"];
  const { icon } = __M["icons"];
  const { comic } = __M["data/comic"];
  const { panelMarkup, depthGaugeMarkup } = __M["components/comic-panel"];

  function heroMarkup() {
    return `
      <header class="comic-hero">
        <span class="eyebrow">${esc(comic.eyebrow)}</span>
        <h1>${esc(comic.title)}</h1>
        <p class="comic-hero__lead">${esc(comic.lead)}</p>
        <div class="comic-hero__meta">
          ${ReviewBadge()}
          <span>共 ${comic.panels.length} 格 · 约 3 分钟</span>
        </div>
        <p class="comic-hero__ai">${icon("Info", 15)}<span>${esc(comic.aiNotice)}</span></p>
      </header>`;
  }

  /**
   * 滚动到哪一格，侧栏就切换到对应的下潜深度：高亮条、标注、图例同步。
   * 没有 IntersectionObserver 的环境里页面照常阅读，只是没有联动。
   */
  function bindDepth(root) {
    const gauge = root.querySelector("[data-depth-gauge]");
    const panels = Array.from(root.querySelectorAll("[data-panel]"));
    if (!gauge || !panels.length || typeof window.IntersectionObserver !== "function") return;

    const order = comic.depths.map((depth) => depth.id);
    const byId = new Map(comic.depths.map((depth) => [depth.id, depth]));
    const band = gauge.querySelector("[data-depth-band]");
    const now = gauge.querySelector("[data-depth-now]");
    const figure = gauge.querySelector("[data-depth-figure]");
    const frame = gauge.querySelector("[data-depth-frame]");
    const legend = Array.from(gauge.querySelectorAll(".comic-depth__legend li"));
    const marks = Array.from(gauge.querySelectorAll(".comic-depth__mark"));
    const narrow = () =>
      typeof window.matchMedia === "function" && window.matchMedia("(max-width: 899px)").matches;
    let current = "";

    function shiftWindow(depth) {
      if (!figure || !frame) return;
      if (!narrow()) {
        figure.style.removeProperty("--ty");
        return;
      }
      const imageHeight = frame.offsetHeight;
      const windowHeight = figure.clientHeight;
      const center = depth.band ? depth.band.top + depth.band.height / 2 : 0;
      const wanted = windowHeight / 2 - (center / 100) * imageHeight;
      const shift = Math.min(0, Math.max(windowHeight - imageHeight, wanted));
      figure.style.setProperty("--ty", `${shift}px`);
    }

    function setState(id) {
      const depth = byId.get(id);
      if (!depth || id === current) return;
      current = id;
      gauge.dataset.state = id;
      if (now) now.textContent = depth.label;
      if (band) {
        if (depth.band) {
          band.style.top = `${depth.band.top}%`;
          band.style.height = `${depth.band.height}%`;
          band.classList.add("is-on");
        } else {
          band.classList.remove("is-on");
        }
      }
      marks.forEach((mark) => mark.classList.toggle("is-on", mark.dataset.depth === id));
      const currentIndex = order.indexOf(id);
      legend.forEach((item) => {
        const index = order.indexOf(item.dataset.depth);
        item.classList.toggle("is-active", index === currentIndex);
        item.classList.toggle("is-past", index < currentIndex);
        if (index === currentIndex) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
      shiftWindow(depth);
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        const hit = entries.filter((entry) => entry.isIntersecting).pop();
        if (hit) setState(hit.target.dataset.depth);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );
    panels.forEach((panel) => observer.observe(panel));
    setState(panels[0].dataset.depth);
  }

  function mount() {
    startPage("library");
    setTitle(comic.title);

    document.getElementById("main").innerHTML = `
      <div class="page comic-page">
        <div class="container">
          ${heroMarkup()}
          <div class="comic-layout">
            <div class="comic-panels">
              ${comic.panels.map((panel, index) => panelMarkup(panel, index)).join("")}
            </div>
            ${depthGaugeMarkup()}
          </div>
          <p class="comic-foot">${esc(comic.footNote)}</p>
        </div>
      </div>`;

    bindDepth(document.getElementById("main"));
  }

  mount();

  __M["pages/comic"] = {};
})();
