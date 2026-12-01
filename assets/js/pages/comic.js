/* 漫画独立地址与首页共享同一套渲染。 */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { comic } = __M["data/comic"];
  const { storyMarkup, bindDepth } = __M["components/comic-story"];
  startPage("home");
  setTitle(comic.title);
  const main = document.getElementById("main");
  main.innerHTML = storyMarkup();
  bindDepth(main);
  __M["pages/comic"] = {};
})();
