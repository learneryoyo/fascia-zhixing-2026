/* components/sources —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { evidenceLabel, licenseLabel, sources, verificationLabel } = __M["data/sources"];
  const { icon } = __M["icons"];
  const { attr, esc } = __M["ui"];

/**
 * Source metadata blocks.
 *
 * Every claim on the site can trace back to a registered source. When a source
 * is missing, the UI says so instead of inventing a citation.
 */

const badge = (label, tone) => `<span class="badge badge--${tone}">${esc(label)}</span>`;

/** @param {object} source */
function sourceMetaMarkup(source) {
  const licenseTone = source.licenseStatus === "licensed" ? "green" : "warm";
  const verifyTone = source.verificationStatus === "verified" ? "green" : "neutral";

  return `
    <div class="source-meta">
      <div class="source-meta__head">
        ${icon("FileText", 16)}
        <strong>${esc(source.title)}</strong>
      </div>
      <dl class="source-meta__list">
        <div><dt>作者</dt><dd>${esc(source.author || "待补充")}</dd></div>
        <div><dt>版本</dt><dd>${esc(source.edition || "待补充")}</dd></div>
        <div><dt>定位</dt><dd>${esc(source.locator || "页码 / 章节待补充")}</dd></div>
        <div><dt>授权</dt><dd>${badge(licenseLabel[source.licenseStatus], licenseTone)}</dd></div>
        <div><dt>核验</dt><dd>${badge(verificationLabel[source.verificationStatus], verifyTone)}</dd></div>
      </dl>
      <p class="source-meta__note">${esc(source.note)}</p>
      ${
        source.url
          ? `<a class="source-meta__link" href="${attr(source.url)}" target="_blank" rel="noreferrer">
               ${icon("Link", 14)}查看来源页面
             </a>`
          : ""
      }
    </div>`;
}

/** @param {string[]} ids */
function sourceListMarkup(ids = []) {
  const items = ids
    .map((id) => sources.find((source) => source.id === id))
    .filter(Boolean);

  if (!items.length) {
    return `<div class="source-empty"><p>尚未登记来源。原型不编造书籍、论文或页码。</p></div>`;
  }

  return `<div class="source-list">${items.map(sourceMetaMarkup).join("")}</div>`;
}

/** @param {object[]} citations */
function citationListMarkup(citations = []) {
  if (!Array.isArray(citations) || !citations.length) return "";
  const items = citations.filter((citation) => citation && typeof citation === "object");
  if (!items.length) return "";
  return `<ul class="citation-list">${items.map((citation) => {
    const source = sources.find((item) => item.id === citation.sourceId);
    const evidence = evidenceLabel[citation.evidence] || "证据类型待标注";
    return `<li><strong>${esc(source?.shortTitle || source?.title || (citation.evidence === "convention" ? "网站约定" : "来源待登记"))}</strong>
      <span>${esc(citation.locator || "章节待补充")}</span>
      <span class="evidence-chip evidence-chip--${attr(citation.evidence)}">${esc(evidence)}</span>
      ${citation.verificationStatus ? badge(verificationLabel[citation.verificationStatus] || "待核验", "neutral") : ""}</li>`;
  }).join("")}</ul>`;
}

  __M["components/sources"] = { sourceMetaMarkup, sourceListMarkup, citationListMarkup };
})();
