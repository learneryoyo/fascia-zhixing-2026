/* services/bodyvista-loader —— 按需加载 BodyVista 肌肉数据（经典脚本，file:// 可用） */
(function () {
  const SRC = "assets/js/data/bodyvista.js";
  /**
   * 兜底超时只防"永远不回调"，不能当成"网速慢就算失败"。
   * 量化后这个文件 7.3 MB（gzip 约 4.7 MB），1 Mbps 的链路上要下 60 秒以上，
   * 10 秒超时会把正常加载误判成失败，直接跳到"模型未能加载"。
   */
  const TIMEOUT = 120000;
  let pending = null;

  /**
   * 加载真实模型数据。
   * 已存在则立即返回；同一页面重复调用只发一次请求；失败或超时返回 { ok: false }。
   * @returns {Promise<{ ok: boolean, data?: object }>}
   */
  function loadBodyVista() {
    const ready = __M["data/bodyvista"];
    if (ready) return Promise.resolve({ ok: true, data: ready });
    if (pending) return pending;

    pending = new Promise((resolve) => {
      let settled = false;
      const finish = (loaded) => {
        if (settled) return;
        settled = true;
        const data = loaded ? __M["data/bodyvista"] : null;
        resolve(data ? { ok: true, data } : { ok: false });
      };

      try {
        if (typeof document === "undefined" || typeof document.createElement !== "function") {
          finish(false);
          return;
        }
        const parent = document.head || document.body || document.documentElement;
        if (!parent || typeof parent.appendChild !== "function") {
          finish(false);
          return;
        }
        const script = document.createElement("script");
        script.src = SRC;
        script.async = true;
        script.onload = () => finish(true);
        script.onerror = () => finish(false);
        parent.appendChild(script);
        setTimeout(() => finish(false), TIMEOUT);
      } catch (error) {
        finish(false);
      }
    });

    return pending;
  }

  __M["services/bodyvista-loader"] = { loadBodyVista, SRC };
})();
