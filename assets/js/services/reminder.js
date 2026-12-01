/* 仅在计划页存活时调度；通知权限只在主动开启时请求。 */
(function () {
  function createReminder({ settings, now = () => Date.now(), schedule = (fn, ms) => setTimeout(fn, ms), cancel = id => clearTimeout(id), notify = () => {}, requestPermission = () => {}, changed = () => {} }) {
    let timer = null;
    let generation = 0;
    const clear = () => { if (timer !== null) cancel(timer); timer = null; };
    function check() {
      clear();
      const value = settings.get();
      if (!value.enabled) return;
      if (now() >= value.nextAt) {
        value.nextAt = now() + value.interval * 60000;
        settings.save(value);
        notify();
      }
      timer = schedule(check, Math.max(1, value.nextAt - now()));
    }
    function enable(interval) {
      if (![30,45,60].includes(interval)) return;
      generation++;
      settings.save({ enabled: true, interval, nextAt: now() + interval * 60000 });
      // Invoked synchronously from the user's click; denial never disables in-page reminders.
      try { Promise.resolve(requestPermission()).catch(() => {}).then(changed); } catch (_) { changed(); }
      check(); changed();
    }
    function disable() {
      generation++;
      clear();
      settings.save({ enabled: false, interval: settings.get().interval, nextAt: null });
      changed();
    }
    return { enable, disable, check, destroy: clear };
  }
  function mountReminder(host) {
    if (!host) return;
    const { reminderSettings: settings, subscribeStorage } = __M["services/storage"];
    let notice = "";
    const api = createReminder({ settings,
      requestPermission: () => typeof Notification !== "undefined" && Notification.permission === "default" ? Notification.requestPermission() : null,
      changed: paint,
      notify: () => {
        notice = "该起身活动一下了";
        if (typeof Notification !== "undefined" && Notification.permission === "granted") {
          try {
            const notification = new Notification(notice);
            notification.onclick = () => { window.location.href = "index.html#quick"; notification.close(); };
          } catch (_) { /* 页面提示始终可用 */ }
        }
        paint();
      }
    });
    function paint() {
      const value = settings.get();
      host.innerHTML = `<section class="container section"><h2>学习间隙提醒</h2>
        <p>提醒仅在本页面保持打开时有效，关闭页面后不会提醒。</p>
        <label>间隔 <select data-reminder-interval ${value.enabled ? "disabled" : ""}>${[30,45,60].map(n => `<option value="${n}" ${n === value.interval ? "selected" : ""}>${n} 分钟</option>`).join("")}</select></label>
        <p>45 分钟为默认值，可自行调整，不代表最佳间隔。</p>
        <button class="btn btn--secondary" data-reminder-toggle>${value.enabled ? "关闭提醒" : "开启提醒"}</button>
        <p role="status">${value.enabled ? "已开启；通知不支持或未授权时使用页内提示。后台延迟会在回到页面时补发一次。" : "提醒已关闭。"}</p>
        ${notice ? `<div role="status"><p>${notice}</p><a class="btn btn--primary" href="index.html#quick">选择课间活动</a></div>` : ""}</section>`;
      host.querySelector("[data-reminder-toggle]")?.addEventListener("click", () => {
        if (settings.get().enabled) { notice = ""; api.disable(); }
        else api.enable(Number(host.querySelector("[data-reminder-interval]").value));
      });
    }
    const onVisible = () => { if (document.visibilityState === "visible") { api.check(); paint(); } };
    const onStorage = () => { api.check(); paint(); };
    const unsubscribe = subscribeStorage(() => { if (!settings.get().enabled) { api.destroy(); notice = ""; paint(); } });
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("storage", onStorage);
    const destroy = () => { api.destroy(); unsubscribe(); document.removeEventListener("visibilitychange", onVisible); window.removeEventListener("storage", onStorage); };
    window.addEventListener("pagehide", destroy, { once: true });
    window.addEventListener("pageshow", event => { if (event.persisted) { destroy(); mountReminder(host); } }, { once: true });
    paint(); api.check();
  }
  __M["services/reminder"] = { createReminder, mountReminder };
})();
