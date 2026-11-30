/* components/classic-quote —— 古籍引文块：层级标签 + 短句 + 卷·篇 + 核验状态 */
(function () {
  const { classicLayerLabel, classicLayers } = __M["data/sources"];
  const { icon } = __M["icons"];
  const { attr, esc } = __M["ui"];

  const layerTone = (key) =>
    classicLayers.find((layer) => layer.key === key)?.tone || "collation";

  /** 层级徽标：颜色只是辅助，文字始终可见。 */
  function classicLayerChip(key) {
    return `<span class="classic-layer classic-layer--${attr(layerTone(key))}">${esc(
      classicLayerLabel(key),
    )}</span>`;
  }

  /**
   * 单条引文。
   * @param {{layer:string,text:string,locator:string,verified?:boolean}} quote
   */
  function classicQuoteMarkup({ quote, compact = false } = {}) {
    if (!quote || !quote.text) {
      return `<p class="classic-quote classic-quote--empty">引文待导入。</p>`;
    }
    const verified = quote.verified === true;
    return `
      <blockquote class="classic-quote${compact ? " classic-quote--compact" : ""}">
        <div class="classic-quote__head">
          ${classicLayerChip(quote.layer)}
          <span class="classic-quote__status${verified ? " is-verified" : ""}">
            <span class="classic-quote__dot" aria-hidden="true"></span>${verified ? "已核验" : "待核验"}
          </span>
        </div>
        <p class="classic-quote__text">${esc(quote.text)}</p>
        <footer class="classic-quote__meta">
          <span>${esc(quote.locator || "卷·篇待补充")}</span>
          <span>《灵枢三家注》</span>
        </footer>
      </blockquote>`;
  }

  /** @param {Array} quotes */
  function classicQuoteListMarkup(quotes = [], { compact = false } = {}) {
    if (!Array.isArray(quotes) || !quotes.length) {
      return `<p class="classic-quote classic-quote--empty">引文待导入。</p>`;
    }
    return `<div class="classic-quote-list">${quotes
      .map((quote) => classicQuoteMarkup({ quote, compact }))
      .join("")}</div>`;
  }

  /** 固定提示：经筋与肌筋膜经线并列时始终显示。 */
  const modelBoundaryMarkup = () =>
    `<p class="model-boundary">${icon("Info", 14)}两者是不同的模型，名称相似不代表同一对象。</p>`;

  __M["components/classic-quote"] = {
    classicLayerChip,
    classicQuoteListMarkup,
    classicQuoteMarkup,
    modelBoundaryMarkup,
  };
})();
