/* 预置题卡：保留 qaService 接口，页面不调用自由输入问答。 */
(function () {
  const { qaEntries } = __M["data/qa"];
  const { fasciaMyths } = __M["data/posture"];
  const { articles } = __M["data/articles"];
  const { esc, attr } = __M["ui"];
  const { sourceListMarkup, citationListMarkup } = __M["components/sources"];
  const traditional = entry => entry.sourceIds?.includes("src-lingshu-sanjiazhu");
  const safetyIds = new Set(["qa-desk", "qa-pain", "qa-hip", "qa-time", "qa-safety"]);
  const questions = [
    ...qaEntries.map(entry => ({ ...entry, category: traditional(entry) ? "classic" : safetyIds.has(entry.id) ? "safety" : "fascia" })),
    ...fasciaMyths.map(myth => ({ id: `myth-${myth.id}`, question: `「${myth.claim}」靠谱吗？`,
      answer: myth.why, instead: myth.instead, verdict: myth.verdictLabel, citations: myth.citations,
      flags: ["说法核查派生题", "不用于诊断"], articleIds: myth.articleId ? [myth.articleId] : [],
      sourceIds: [...new Set(myth.citations.map(c => c.sourceId))],
      category: myth.citations.some(c => c.sourceId === "src-lingshu-sanjiazhu") ? "classic" : ["stretch", "gun"].includes(myth.tag) ? "safety" : "fascia" }))
  ];
  const poolFor = category => questions.filter(q => category === "all" ? q.category !== "classic" : q.category === category);
  function createBag(pool, random = Math.random, previousId = null) {
    let bag = [], position = 0, last = previousId;
    function next() {
      if (!pool.length) return null;
      if (position >= bag.length) {
        bag = pool.slice();
        for (let i = bag.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
        if (bag.length > 1 && bag[0].id === last) [bag[0], bag[1]] = [bag[1], bag[0]];
        position = 0;
      }
      const entry = bag[position++]; last = entry.id;
      return { entry, position, total: bag.length };
    }
    return { next };
  }
  function mountKnowledge(host) {
    if (!host) return;
    let category = "all", bag = createBag(poolFor(category)), current = bag.next(), revealed = false;
    function paint(focus) {
      const entry = current?.entry;
      host.innerHTML = `<div class="knowledge-filters" role="group" aria-label="题目分类">${[["all","全部"],["fascia","体态与筋膜"],["safety","练习与安全"],["classic","传统文献"]].map(([id,label]) => `<button class="chip" data-knowledge-filter="${id}" aria-pressed="${id === category}">${label}</button>`).join("")}</div>
        <p class="muted">“全部”不含传统文献；选择传统文献后单独抽题。预置内容，待专业审核。</p>
        ${entry ? `<article class="knowledge-card"><p data-question-count>第 ${current.position} 题 / 共 ${current.total} 题</p><h3>${esc(entry.question)}</h3>
        <div class="knowledge-actions"><button class="btn btn--primary" data-reveal aria-expanded="${revealed}">查看答案</button><button class="btn btn--secondary" data-next-question>换一题</button></div>
        <div data-knowledge-answer aria-live="polite">${revealed ? `<p><span class="badge">演示问答</span> <span class="badge">不用于诊断</span> ${entry.verdict ? esc(entry.verdict) : ""}</p><p>${esc(entry.answer)}</p>
          ${entry.instead ? `<p><strong>更稳妥的做法：</strong>${esc(entry.instead)}</p>` : ""}
          <p>${(entry.flags || []).map(esc).join(" · ")}</p>
          <details><summary>来源与适用边界</summary>${entry.citations ? citationListMarkup(entry.citations) : sourceListMarkup(entry.sourceIds || [])}</details>
          ${entry.articleIds.map(id => articles.find(a => a.id === id)).filter(Boolean).map(a => `<p><a href="article.html?id=${attr(a.id)}">关联文章：${esc(a.title)}</a></p>`).join("")}` : ""}</div></article>` : `<p>这个分类暂时没有题目，请选择其他分类。</p>`}`;
      host.querySelectorAll("[data-knowledge-filter]").forEach(button => button.addEventListener("click", () => {
        if (category === button.dataset.knowledgeFilter) return;
        category = button.dataset.knowledgeFilter; bag = createBag(poolFor(category), Math.random, current?.entry.id); current = bag.next(); revealed = false; paint(`[data-knowledge-filter="${category}"]`);
      }));
      host.querySelector("[data-reveal]")?.addEventListener("click", () => { revealed = true; paint("[data-next-question]"); });
      host.querySelector("[data-next-question]")?.addEventListener("click", () => { current = bag.next(); revealed = false; paint("[data-next-question]"); });
      if (focus) host.querySelector(focus)?.focus();
    }
    paint();
  }
  __M["components/knowledge-cards"] = { questions, poolFor, createBag, mountKnowledge };
})();
