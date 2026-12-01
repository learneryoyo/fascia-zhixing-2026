/* pages/progress —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { Badge, DemoNotice, EmptyState, ReviewBadge, attr, esc } = __M["ui"];
  const { addDays, formatDate, formatDateTime, toDateKey } = __M["services/date"];
  const { downloadText, exportStamp, feelingText, recordsToCsv, recordsToJson, statusText } = __M["services/export"];
  const { clearAllUserData, recordService } = __M["services/storage"];
  const { openConfirmDialog } = __M["components/dialogs"];

/**
 * Activity log.
 *
 * Only real, saved sessions appear here. The page deliberately refuses to draw
 * a trend line until there are enough records — a two-point "progress curve"
 * would be a fabrication, not a summary.
 */

function weekSummary(records, today = new Date()) {
  const start = new Date(today); start.setHours(0,0,0,0);
  start.setDate(start.getDate() - (start.getDay() + 6) % 7);
  const end = addDays(start, 7);
  const items = records.filter(r => { const t = new Date(r.endedAt); return t >= start && t < end; });
  const feelings = { better: 0, same: 0, worse: 0, unsure: 0 };
  const statuses = { completed: 0, ended_early: 0, skipped: 0 };
  let seconds = 0;
  for (const r of items) {
    if (Object.hasOwn(feelings, r.feeling)) feelings[r.feeling]++;
    if (Object.hasOwn(statuses, r.status)) statuses[r.status]++;
    if (Number.isFinite(r.activeSeconds) && r.activeSeconds > 0) seconds += r.activeSeconds;
  }
  return { start, end, count: items.length, seconds, feelings, statuses, quick: items.filter(r => r.source === "quick").length };
}
function weekMarkup(records) {
  const week = weekSummary(records);
  return `<section class="progress-chart" data-week-review><h2>本周回顾</h2>
    <p>${esc(formatDate(week.start))} — ${esc(formatDate(addDays(week.end, -1)))} · 仅反映你自己的本地记录</p>
    ${week.count ? `<p>活动 ${week.count} 次 · 总活动 ${(week.seconds / 60).toFixed(1)} 分钟（${week.seconds} 秒） · 其中课间速动 ${week.quick} 次</p>
      <h3>感受分布</h3><p>${Object.entries(week.feelings).map(([key,n]) => `${feelingText[key]} ${n} 次`).join(" · ")}</p>
      <h3>完成状态</h3><p>${Object.entries(week.statuses).map(([key,n]) => `${statusText[key]} ${n} 次`).join(" · ")}</p>` : `<p>本周还没有保存的活动记录。</p><a href="index.html#quick">查看课间活动</a>`}
    <p>单次前后感受变化不证明疗效；感受分布也不代表疗效。</p></section>`;
}

const RANGE_OPTIONS = [
  { value: "all", label: "全部" },
  { value: "7", label: "近 7 天" },
  { value: "30", label: "近 30 天" },
];

const state = {
  range: "all",
  message: null,
};

const filteredRecords = (records) => {
  if (state.range === "all") return records;
  const days = state.range === "7" ? 7 : 30;
  const cutoff = addDays(new Date(), -days).getTime();
  return records.filter((record) => new Date(record.endedAt).getTime() >= cutoff);
};

function groupByDay(records) {
  const map = new Map();
  records.forEach((record) => {
    const key = toDateKey(record.endedAt);
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(record);
  });
  return Array.from(map.entries());
}

function lastSevenDays(records) {
  return Array.from({ length: 7 }, (_, index) => {
    const date = addDays(new Date(), index - 6);
    const key = toDateKey(date);
    const seconds = records
      .filter((record) => toDateKey(record.endedAt) === key)
      .reduce((sum, record) => sum + record.activeSeconds, 0);
    return { key, date, minutes: Math.round(seconds / 60) };
  });
}

const toneFor = (feeling) =>
  feeling === "worse" ? "warm" : feeling === "better" ? "green" : "neutral";

function messageMarkup() {
  if (!state.message) return "";
  const isOk = state.message.tone === "ok";
  return `
    <div class="plan-message plan-message--${attr(state.message.tone)}" role="status">
      ${icon(isOk ? "CheckCircle2" : "Info", 16)}
      <p>${esc(state.message.text)}</p>
    </div>`;
}

function toolbarMarkup(records) {
  const disabled = records.length === 0 ? " disabled" : "";
  return `
    <div class="progress-toolbar">
      <div class="progress-toolbar__filters" role="group" aria-label="按时间筛选记录">
        ${RANGE_OPTIONS.map(
          (item) => `
          <button type="button" class="chip${state.range === item.value ? " chip--active" : ""}"
                  data-range="${attr(item.value)}" aria-pressed="${state.range === item.value}">
            ${esc(item.label)}
          </button>`,
        ).join("")}
      </div>
      <div class="progress-toolbar__actions">
        <button type="button" class="btn btn--secondary btn--sm" data-export="json"${disabled}>
          ${icon("FileJson", 15)}导出 JSON
        </button>
        <button type="button" class="btn btn--secondary btn--sm" data-export="csv"${disabled}>
          ${icon("FileSpreadsheet", 15)}导出 CSV
        </button>
        <button type="button" class="btn btn--ghost btn--sm" data-clear>
          ${icon("Trash2", 15)}清除本地数据
        </button>
      </div>
    </div>`;
}

function recordCardMarkup(record) {
  return `
    <article class="record-card">
      <div class="record-card__head">
        <div>
          <h3>${esc(record.programTitle)}</h3>
          <span class="record-card__meta">
            ${esc(formatDateTime(record.endedAt))} · ${esc(statusText[record.status] || "")}
          </span>
        </div>
        ${Badge(feelingText[record.feeling] || "", toneFor(record.feeling))}
      </div>
      <div class="record-card__facts">
        <span>${icon("Clock3", 14)}活动 ${Math.round(record.activeSeconds / 60)} 分钟</span>
        <span>步骤 ${record.completedSteps} / ${record.totalSteps}</span>
        <span>${record.exerciseIds.length} 个动作</span>
      </div>
      ${record.note ? `<p class="record-card__note">“${esc(record.note)}”</p>` : ""}
      ${
        record.retest
          ? `<p class="record-card__retest">复测 · ${esc(record.retest.metricLabel)}：${esc(record.retest.beforeLabel)} → ${esc(record.retest.afterLabel)}</p>`
          : ""
      }
      <div class="record-card__actions">
        <button type="button" class="text-btn text-btn--danger" data-delete="${attr(record.id)}">
          ${icon("Trash2", 14)}删除这条记录
        </button>
      </div>
    </article>`;
}

function chartMarkup(records) {
  const days = lastSevenDays(records);
  const maxMinutes = Math.max(1, ...days.map((day) => day.minutes));

  return `
    <section class="progress-chart" aria-label="最近七天保存的记录时长">
      <div class="progress-chart__head">
        <div>
          <h2>最近 7 天保存的记录</h2>
          <p>仅统计你主动保存的活动时间，不推导组织变化或治疗效果。</p>
        </div>
        <span class="mono">MINUTES</span>
      </div>
      <div class="bar-chart" role="img" aria-label="最近七天每天的活动分钟数">
        ${days
          .map(
            (day) => `
          <div class="bar-chart__item">
            <span class="bar-chart__value">${day.minutes}</span>
            <div class="bar-chart__track">
              <span style="height: ${Math.max(2, (day.minutes / maxMinutes) * 100)}%"></span>
            </div>
            <span class="bar-chart__label">${esc(formatDate(day.date).replace(/星期.*$/, ""))}</span>
          </div>`,
          )
          .join("")}
      </div>
    </section>`;
}

function insufficientMarkup(count) {
  return `
    <section class="progress-insufficient">
      ${icon("Info", 16)}
      <p>
        目前只有 ${count} 条记录，暂不绘制趋势。至少积累 6 条真实记录后，才会显示简单的活动时间统计。
      </p>
    </section>`;
}

function asideMarkup() {
  return `
    <aside class="progress-aside" aria-label="数据说明">
      <section class="progress-aside__block">
        <h2>${icon("Database", 16)}保存位置</h2>
        <p>
          计划、收藏与活动记录保存在本设备的浏览器 localStorage 中，不会上传服务器。
          浏览器清理站点数据、使用隐私模式或更换设备后，记录可能丢失。
        </p>
      </section>
      <section class="progress-aside__block">
        <h2>${icon("ShieldAlert", 16)}删除与导出</h2>
        <p>
          导出文件包含你自己填写的感受与备注，可能属于健康相关信息。删除是本地操作，无法撤销。
          详细筛查答案不会写入本地存储。
        </p>
      </section>
      <section class="progress-aside__block">
        <h2>${icon("Download", 16)}用途边界</h2>
        <p>记录用于回顾活动体验，不能用来判断“组织是否改变”“筋膜是否松开”或替代医疗评估。</p>
        ${DemoNotice({ compact: true })}
      </section>
    </aside>`;
}

function bodyMarkup(records) {
  const filtered = filteredRecords(records);

  if (records.length === 0) {
    return EmptyState({
      icon: "CalendarDays",
      title: "还没有活动记录",
      description:
        "完成或主动结束一次跟练后，可以在这里记录感受。没有数据时不会预装进步曲线或虚构的完成进度。",
      action: `<a class="btn btn--primary" href="plan.html">去我的计划看看${icon("ArrowRight", 16)}</a>`,
    });
  }

  if (filtered.length === 0) {
    return EmptyState({
      title: "这个时间段没有记录",
      description: "可以切换到“全部”，查看更早的本地记录。",
      action: `<button type="button" class="btn btn--secondary" data-show-all>显示全部记录</button>`,
    });
  }

  const grouped = groupByDay(filtered);
  const totalMinutes = Math.round(
    records.reduce((sum, record) => sum + record.activeSeconds, 0) / 60,
  );

  return `
    <div class="progress-layout">
      <div class="progress-main">
        <div class="progress-summary">
          <span>共 <strong>${records.length}</strong> 条本地记录</span>
          <span>${icon("Clock3", 14)}${totalMinutes} 分钟活动时间</span>
          <span>筛选结果 ${filtered.length} 条</span>
        </div>

        <div class="record-groups">
          ${grouped
            .map(
              ([key, items]) => `
            <section class="record-group" aria-label="${attr(formatDate(items[0].endedAt))}的记录">
              <h2>${esc(formatDate(items[0].endedAt))}</h2>
              <div class="record-list">${items.map(recordCardMarkup).join("")}</div>
            </section>`,
            )
            .join("")}
        </div>

        ${records.length >= 6 ? chartMarkup(records) : insufficientMarkup(records.length)}
      </div>
      ${asideMarkup()}
    </div>`;
}

function render() {
  const main = document.getElementById("main");
  const records = recordService.getAll();

  main.innerHTML = `
    <div class="page progress-page">
      <div class="container">
        <div class="page-head">
          <div class="page-head__title">
            <span class="eyebrow">PROGRESS / 本地活动记录</span>
            <h1>活动记录</h1>
            <p>
              这里只显示你真实完成或主动结束的练习，以及你自己记录的感受。少量记录用于回顾，不用于推导治疗效果。
            </p>
          </div>
          ${ReviewBadge("自评记录 · 非医疗结论")}
        </div>

        ${messageMarkup()}
        ${weekMarkup(records)}
        ${toolbarMarkup(records)}
        ${bodyMarkup(records)}
      </div>
    </div>`;

  main.querySelectorAll("[data-range]").forEach((button) => {
    button.addEventListener("click", () => {
      state.range = button.dataset.range;
      state.message = null;
      render();
    });
  });

  main.querySelector("[data-show-all]")?.addEventListener("click", () => {
    state.range = "all";
    render();
  });

  main.querySelectorAll("[data-delete]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.delete;
      const record = records.find((item) => item.id === id);
      openConfirmDialog({
        title: "删除这条记录？",
        description: record
          ? `将删除 ${formatDateTime(record.endedAt)} 的「${record.programTitle}」记录。这是本地删除，无法撤销。`
          : "这是本地删除，无法撤销。",
        confirmLabel: "删除记录",
        danger: true,
        onConfirm: () => {
          recordService.remove(id);
          state.message = {
            tone: "ok",
            text: record ? `已删除 ${formatDateTime(record.endedAt)} 的记录。` : "已删除这条记录。",
          };
          render();
        },
      });
    });
  });

  main.querySelectorAll("[data-export]").forEach((button) => {
    button.addEventListener("click", () => {
      const kind = button.dataset.export;
      openConfirmDialog({
        title: kind === "json" ? "导出 JSON？" : "导出 CSV？",
        description:
          kind === "json"
            ? "导出文件包含你自行填写的练习感受与备注，可能属于健康相关信息。文件不会上传，但请妥善保管。"
            : "CSV 便于在表格软件中查看，包含练习名称、时间、感受与备注。请妥善保管这个文件。",
        confirmLabel: kind === "json" ? "下载 JSON" : "下载 CSV",
        onConfirm: () => {
          const result =
            kind === "json"
              ? downloadText(
                  `筋膜知行-活动记录-${exportStamp()}.json`,
                  recordsToJson(records),
                  "application/json",
                )
              : downloadText(
                  `筋膜知行-活动记录-${exportStamp()}.csv`,
                  recordsToCsv(records),
                  "text/csv",
                );
          state.message = result.ok
            ? {
                tone: "ok",
                text: `${kind.toUpperCase()} 已开始下载。文件包含你填写的感受与备注，请妥善保管。`,
              }
            : { tone: "error", text: result.error || "导出失败。" };
          render();
        },
      });
    });
  });

  main.querySelector("[data-clear]")?.addEventListener("click", () => {
    openConfirmDialog({
      title: "清除本设备上的全部数据？",
      description:
        "这会删除计划、收藏、非敏感偏好和所有活动记录。操作无法撤销。请不要在未导出前清除仍需保留的记录。",
      confirmLabel: "清除全部本地数据",
      danger: true,
      onConfirm: () => {
        clearAllUserData();
        state.message = { tone: "ok", text: "已清除本设备上的计划、收藏与活动记录。" };
        render();
      },
    });
  });
}

function mount() {
  startPage("plan");
  setTitle("活动记录");
  render();
}

mount();

  __M["pages/progress"] = { weekSummary };
})();
