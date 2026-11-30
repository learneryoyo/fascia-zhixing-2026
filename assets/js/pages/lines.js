/* 十二条经线：经典脚本，支持直接打开。 */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { esc, attr, PageHead, DemoNotice, Breadcrumbs, announce } = __M["ui"];
  const { lineGroups, lines, lineById, linesForPosture } = __M["data/lines"];
  const { postureProfiles } = __M["data/posture"];
  const { evidenceLabel } = __M["data/sources"];
  const { citationListMarkup } = __M["components/sources"];
  let selected = lineById(new URLSearchParams(location.search).get("line")) || lines[0];
  let postureId = "";
  let showAnnotations = true;
  startPage("library");
  setTitle("十二条经线");
  const main = document.getElementById("main");
  main.innerHTML = `<div class="container page lines-page">
    ${Breadcrumbs([{ label: "筋膜科普", to: "library.html" }, { label: "十二条经线" }])}
    ${PageHead({ title: "十二条经线", eyebrow: "ANATOMY TRAINS / 经线图谱", description: "经线是《解剖列车》提出的教学假说，作者自述尚未经科学验证。" })}
    ${DemoNotice({ compact: true })}
    <p class="lines-cross-note">肌筋膜经线（《解剖列车》）、古籍里的经筋与经络是三套模型，名称相似不代表同一对象。<a href="culture-maps.html">看三套地图各能说到哪</a> · <a href="culture-jingjin.html">读经筋专题</a></p>
    <section class="lines-postures" aria-label="久坐常看"><h2>久坐常看</h2><div class="lines-posture-buttons">${postureProfiles.map(p => `<button class="btn btn--secondary" type="button" data-posture="${attr(p.id)}" aria-pressed="false">${esc(p.shortName)}</button>`).join("")}</div><p class="muted" data-posture-status aria-live="polite">选择体态，标出相关经线；再次点击可清除。</p></section>
    <div class="lines-layout"><nav class="lines-nav" aria-label="十二条经线列表"></nav><article class="line-detail" aria-label="经线详情"></article></div>
  </div>`;
  const nav = main.querySelector(".lines-nav");
  const detail = main.querySelector(".line-detail");
  function paintNav() {
    const related = new Set(linesForPosture(postureId).map(line => line.id));
    nav.innerHTML = lineGroups.map(group => `<div class="lines-nav-group"><h2>${esc(group.name || group.label)}</h2>${lines.filter(line => line.group === group.id).map(line => `<button type="button" data-line="${attr(line.id)}" class="lines-nav-item${line.id === selected.id ? " is-active" : ""}${related.has(line.id) ? " is-related" : ""}" aria-current="${line.id === selected.id ? "true" : "false"}" tabindex="${line.id === selected.id ? 0 : -1}"><span class="mono">${esc(line.abbr)}</span><span>${esc(line.name)}</span>${related.has(line.id) ? '<small>相关</small>' : ""}</button>`).join("")}</div>`).join("");
  }
  const list = items => `<ul>${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul>`;
  function figureMarkup(line) {
    return `<div class="line-atlas">
      <div class="line-atlas-toolbar"><h3>肌肉图上的经线</h3><button type="button" class="btn btn--secondary" data-annotations aria-pressed="${showAnnotations}">${showAnnotations ? "隐藏经线标注" : "显示经线标注"}</button></div>
      <p class="line-atlas-legend">实线：可见表面的路线方向 · 虚线：侧方或深层投影 · 编号：关键位置</p>
      <div class="line-figures${line.figure.panels.length === 1 ? " line-figures--single" : ""}">${line.figure.panels.map((panel, index) => {
        const view = panel.view === "front" ? "正面" : "背面";
        return `<figure class="line-figure"><svg viewBox="0 0 200 360" role="img" aria-label="${attr(line.name)}${view}肌肉底图与经线关键位置" aria-describedby="line-figure-key-${index}">
          <image href="assets/img/anatomy/muscles-${panel.view}.svg" width="200" height="360"/>
          <g class="line-annotations"${showAnnotations ? "" : " hidden"}>
            <path class="line-route-halo" d="${attr(panel.path)}"/>
            <path class="line-route${panel.projected ? " line-route--projected" : ""}" d="${attr(panel.path)}"/>
            ${panel.markers.map((point, i) => `<g class="line-marker" transform="translate(${point.x} ${point.y})"><circle r="6.5"/><text text-anchor="middle" dy="3.5">${i + 1}</text></g>`).join("")}
          </g>
        </svg><figcaption>${view}${panel.projected ? " · 路线投影" : ""}</figcaption>
        <ol class="line-figure-key" id="line-figure-key-${index}">${panel.markers.map(point => `<li>${esc(point.label)}</li>`).join("")}</ol></figure>`;
      }).join("")}</div>
      <p class="line-atlas-note">${esc(line.figure.note)} 示意，非解剖精确；仅示一侧代表路线。</p>
      <p class="line-atlas-credit">肌肉底图：OpenStax / Tomáš Kebert / umimeto.org · CC BY-SA 4.0。本站裁切并叠加教学标注。<a href="image-credits.html#lines-anatomy">图片来源与许可</a></p>
    </div>`;
  }
  function paintDetail() {
    const line = selected;
    detail.innerHTML = `<header><span class="eyebrow">${esc(line.abbr)} / ${esc(line.nameEn)}</span><h2>${esc(line.name)}</h2></header>
      <p class="line-summary">${esc(line.summary)}</p>${figureMarkup(line)}
      <section><h3>沿途车站</h3><ol class="station-list">${line.stations.map(station => `<li>${typeof station === "string" ? esc(station) : `<strong>${esc(station.from)} → ${esc(station.to)}</strong><p>${esc(Array.isArray(station.structures) ? station.structures.join("、") : station.structures)}</p>`}</li>`).join("")}</ol></section>
      <section><h3>姿势功能</h3><p>${esc(line.posture)}</p><h3>运动功能</h3><p>${esc(line.movement)}</p></section>
      <section><h3>常见代偿</h3>${list(line.compensations)}</section>
      ${line.studentNote ? `<section><h3>久坐时为什么相关</h3><p>${esc(line.studentNote)}</p></section>` : ""}
      <section><h3>从温和动作开始</h3><div class="line-practice">${[["release", "松解"], ["stretch", "拉伸"], ["activate", "激活"]].map(([key, title]) => `<div><h4>${title}</h4>${(line.practice[key] || []).length ? line.practice[key].map(item => `<div class="line-practice-item"><strong>${item.exerciseId ? `<a href="exercise.html?id=${attr(item.exerciseId)}">${esc(item.name)}</a>` : esc(item.name)}</strong><p>${esc(item.how)}</p><span class="evidence-chip evidence-chip--${attr(item.evidence)}">${esc(evidenceLabel[item.evidence])}</span></div>`).join("") : '<p class="muted">本页未收录适合自助的动作。</p>'}</div>`).join("")}</div></section>
      <section><h3>注意事项</h3>${list(line.cautions)}</section>
      <section><h3>出处与可信度</h3><p>${esc(line.confidence)}。内容仍待专业审核。</p>${citationListMarkup(line.citations)}</section>
      <aside class="demo-notice"><p>经线不是诊断，地图不等于因果。这里的联系用于提出观察假设，症状与活动变化仍需单独评估。</p></aside>`;
  }
  function select(id, updateUrl = true) {
    selected = lineById(id) || lines[0];
    if (updateUrl) {
      const url = new URL(location.href);
      url.searchParams.set("line", selected.id);
      try { history.pushState(null, "", url); }
      catch { location.search = url.search; return; }
    }
    paintNav();
    paintDetail();
    announce(`已选择${selected.name}`);
  }
  detail.addEventListener("click", event => {
    const button = event.target.closest("[data-annotations]");
    if (!button) return;
    showAnnotations = !showAnnotations;
    button.setAttribute("aria-pressed", String(showAnnotations));
    button.textContent = showAnnotations ? "隐藏经线标注" : "显示经线标注";
    detail.querySelectorAll(".line-annotations").forEach(group => group.toggleAttribute("hidden", !showAnnotations));
  });
  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-line]");
    if (!button) return;
    select(button.dataset.line);
    nav.querySelector(`[data-line="${selected.id}"]`).focus({ preventScroll: true });
  });
  nav.addEventListener("keydown", event => {
    const button = event.target.closest("[data-line]");
    if (!button || !["ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    const buttons = [...nav.querySelectorAll("[data-line]")];
    const index = buttons.indexOf(button);
    let next = ["ArrowDown", "ArrowRight"].includes(event.key) ? (index + 1) % buttons.length : (index - 1 + buttons.length) % buttons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = buttons.length - 1;
    buttons.forEach((item, i) => { item.tabIndex = i === next ? 0 : -1; });
    buttons[next].focus();
  });
  main.querySelector(".lines-posture-buttons").addEventListener("click", event => {
    const button = event.target.closest("[data-posture]");
    if (!button) return;
    postureId = postureId === button.dataset.posture ? "" : button.dataset.posture;
    main.querySelectorAll("[data-posture]").forEach(item => item.setAttribute("aria-pressed", String(item.dataset.posture === postureId)));
    main.querySelector("[data-posture-status]").textContent = postureId ? `已标出 ${linesForPosture(postureId).length} 条相关经线；可继续选择任意经线。` : "选择体态，标出相关经线；再次点击可清除。";
    paintNav();
  });
  window.addEventListener("popstate", () => select(new URLSearchParams(location.search).get("line"), false));
  paintNav();
  paintDetail();
  __M["pages/lines"] = {};
})();
