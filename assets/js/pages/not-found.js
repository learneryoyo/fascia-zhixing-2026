/* pages/not-found —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { EmptyState } = __M["ui"];

/**
 * 404 page.
 *
 * Served for any unknown path. Keeps the shell so the user can navigate out
 * instead of hitting a dead end.
 */

function mount() {
  startPage("home");
  setTitle("页面不存在");

  document.getElementById("main").innerHTML = `
    <div class="page">
      <div class="container">
        <div class="not-found">
          <span class="mono">404 / NOT FOUND</span>
          <h1 class="sr-only">页面不存在</h1>
          ${EmptyState({
            icon: "Compass",
            title: "这个页面不存在",
            description: "链接可能已失效，或这个功能尚未实现。可以回到首页，或从身体探索重新开始。",
            action: `
              <div class="empty-state__actions">
                <a class="btn btn--primary" href="index.html">回到首页</a>
                <a class="btn btn--secondary" href="explore.html">探索身体</a>
              </div>`,
          })}
        </div>
      </div>
    </div>`;
}

mount();

  __M["pages/not-found"] = {};
})();
