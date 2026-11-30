/* Licensed cultural imagery; no dependency on exercise or anatomy modules. */
(function () {
  const { attr, esc } = __M["ui"];
  const { icon } = __M["icons"];
/** Local, licensed nature photographs used as cultural imagery. */
function wuxingPhotoMarkup(element, { className = "", eager = false, sizes = "(max-width: 760px) 100vw, 50vw" } = {}) {
  const photo = element.photo;
  return `<img class="element-photo ${attr(className)}" src="${attr(photo.src)}"
    srcset="${attr(photo.small)} 600w, ${attr(photo.src)} 1200w" sizes="${attr(sizes)}"
    width="1200" height="${Number(photo.height)}" alt="${attr(photo.alt)}"
    loading="${eager ? "eager" : "lazy"}" decoding="async" ${eager ? 'fetchpriority="high"' : ""}
    data-source="licensed-unsplash" data-subject="${attr(photo.subject)}">`;
}

function wuxingCardsMarkup(elements) {
  return `<div class="element-gallery">${elements.map((element) => `
    <a class="element-card element-card--${attr(element.id)}" href="culture-wuxing.html?element=${attr(element.id)}"
       style="--element-accent: var(${attr(element.uiAccent)}); --element-ink: var(${attr(element.uiInk)}); --element-soft: var(--wx-${attr(element.id)}-soft)">
      <div class="element-card__copy">
        <span class="element-card__name">${esc(element.name)}</span>
        <span class="element-card__theme">${esc(element.editorialTheme)}</span>
        ${icon("ArrowUpRight", 17)}
      </div>
      <div class="element-card__frame">${wuxingPhotoMarkup(element, { sizes: "(max-width: 520px) 66vw, (max-width: 900px) 45vw, 30vw" })}</div>
      <span class="element-card__line" aria-hidden="true"></span>
    </a>`).join("")}</div>`;
}

  __M["components/culture-media"] = { wuxingPhotoMarkup, wuxingCardsMarkup };
})();
