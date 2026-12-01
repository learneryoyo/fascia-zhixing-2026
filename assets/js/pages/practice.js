/* pages/practice —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { Badge, EmptyState, ReviewBadge, attr, esc } = __M["ui"];
  const { exerciseFigureMarkup } = __M["components/exercise-figure"];
  const { exerciseById } = __M["data/exercises"];
  const { programById } = __M["data/programs"];
  const { regionName } = __M["data/regions"];
  const { createTimer, elapsedMs, finishTimer, formatDuration, pauseTimer, resumeTimer, startTimer } = __M["services/timer"];
  const { recordService } = __M["services/storage"];
  const { formatClock } = __M["services/date"];

/**
 * Practice timer page.
 *
 * Deliberately outside the site shell (no header/footer) — the session view is
 * its own full-bleed screen, matching the original route structure.
 *
 * Timer model: accumulated milliseconds + `startedAt`. Nothing depends on how
 * often the interval fires, so backgrounding the tab cannot make the clock
 * drift, and a pause simply parks the accumulated value.
 */

const FEELING_OPTIONS = [
  { value: "better", label: "更舒服", description: "活动后感觉更轻松，愿意继续观察。" },
  { value: "same", label: "差不多", description: "没有明显变化，记录当下即可。" },
  { value: "worse", label: "更不舒服", description: "症状加重或出现不适，推荐将暂停。" },
  { value: "unsure", label: "不确定", description: "暂时难以判断，可以稍后再观察。" },
];

const state = {
  timer: createTimer(),
  now: Date.now(),
  currentIndex: 0,
  maxVisited: 0,
  skipped: new Set(),
  completedAll: false,
  phase: "prep", // prep | active | feedback | saved
  feeling: null,
  beforeLevel: null,
  afterLevel: null,
  note: "",
  saveStatus: null,
  error: "",
  startedAt: null,
  finalMs: 0,
  saved: false,
};

let quick = false;
let screening = {};
let screened = false;
let quickSeconds = 0;
let program = null;
let allSteps = [];
let programExercises = [];
let sessionId = "";
let alreadyRecorded = false;
let intervalId = null;

function currentMetric() {
  const data = __M["data/posture"];
  if (!data || !program) return null;
  return data.retestForRegion(program.regionIds[0]);
}

function levelLabel(listName, id) {
  const list = __M["data/posture"]?.[listName] || [];
  return list.find((item) => item.id === id)?.label || "";
}

function retestMarkup(phase) {
  const metric = currentMetric();
  const data = __M["data/posture"];
  if (!metric || !data) return "";
  const options = phase === "before" ? data.retestBefore : data.retestAfter;
  const selected = phase === "before" ? state.beforeLevel : state.afterLevel;
  const attrName = phase === "before" ? "data-retest-before" : "data-retest-after";
  return `
    <div class="retest-card">
      <span class="eyebrow">${phase === "before" ? "练前 5 秒，可选" : "再用同一个动作感觉一次"}</span>
      <strong>${esc(metric.label)}</strong>
      <p>${esc(metric.prompt)}</p>
      <div class="retest-options" role="group" aria-label="${attr(metric.label)}">
        ${options
          .map(
            (option) => `
          <button type="button" class="chip${selected === option.id ? " chip--active" : ""}" ${attrName}="${attr(option.id)}" aria-pressed="${selected === option.id}">
            ${esc(option.label)}
          </button>`,
          )
          .join("")}
      </div>
    </div>`;
}

const timerLabel = () => {
  if (state.timer.status === "idle") return "未开始";
  if (state.timer.status === "paused") return "已暂停";
  if (state.timer.status === "finished") return "已结束";
  return "进行中";
};

const activeSeconds = () => Math.floor(elapsedMs(state.timer, state.now) / 1000);

const statusText = () =>
  !state.completedAll ? "提前结束" : state.skipped.size > 0 ? "跳过部分步骤" : "完成";

/* ------------------------------------------------------------------ views */

function errorMarkup() {
  return `
    <div class="practice-page practice-page--error">
      <div class="practice-error">
        ${EmptyState({
          icon: "AlertCircle",
          title: "无法加载这个跟练会话",
          description: quick ? "没有符合条件的无器械活动，请回首页改选部位。" : "会话参数无效，或课程数据已变化。请回到我的计划重新开始。",
          action: `<a class="btn btn--primary" href="index.html#quick">${icon("ArrowLeft", 16)}返回选择</a>`,
        })}
      </div>
    </div>`;
}

function savedMarkup() {
  const feelingLabel = (() => {
    const option = FEELING_OPTIONS.find((item) => item.value === state.feeling);
    return option ? option.label : "未填写";
  })();

  return `
    <main class="practice-feedback">
      <div class="practice-feedback__card">
        <div class="practice-feedback__icon" aria-hidden="true">
          ${state.feeling === "worse" ? icon("ShieldAlert", 24) : icon("Check", 24)}
        </div>
        <span class="eyebrow">SESSION / 已结束</span>
        <h1>${state.saveStatus === "duplicate" ? "该会话已有记录" : "这次练习已记录"}</h1>
        <p>
          ${
            state.saveStatus === "duplicate"
              ? "同一会话不会重复写入完成记录。你仍然可以查看活动记录。"
              : "记录只保存在本设备浏览器中，不会上传。你可以随时导出或删除。"
          }
        </p>

        <div class="practice-result-summary">
          <div><span>状态</span><strong>${esc(statusText())}</strong></div>
          <div><span>活动时间</span><strong>${formatDuration(Math.floor(state.finalMs / 1000))}</strong></div>
          <div><span>感受</span><strong>${esc(feelingLabel)}</strong></div>
          <div><span>结束时间</span><strong>${esc(formatClock(new Date()))}</strong></div>
        </div>

        ${
          state.feeling === "worse"
            ? `<div class="practice-worse" role="alert">
                 ${icon("ShieldAlert", 18)}
                 <div>
                   <h2>已暂停继续推荐</h2>
                   <p>
                     记录为“更不舒服”后，计划页不会继续推荐或自动加量。先休息，观察症状是否缓解。
                     若持续加重、伴麻木或无力，请联系当地医疗服务。
                   </p>
                   <a class="inline-link" href="article.html?id=art-body-signals">
                     阅读：练习时如何读懂身体信号${icon("ArrowRight", 14)}
                   </a>
                 </div>
               </div>`
            : ""
        }

        ${
          state.beforeLevel && state.afterLevel
            ? `<p class="retest-result">复测 · ${esc(currentMetric()?.label || "")}：${esc(levelLabel("retestBefore", state.beforeLevel))} → ${esc(levelLabel("retestAfter", state.afterLevel))}</p>
               <p class="muted">这只反映这次活动后的感觉，不代表筋膜或骨骼已经改变。</p>`
            : ""
        }

        ${state.note ? `<p class="practice-result-note">你的备注：“${esc(state.note)}”</p>` : ""}

        <div class="practice-feedback__actions">
          <a class="btn btn--primary btn--lg" href="progress.html">查看活动记录${icon("ArrowRight", 17)}</a>
          <a class="btn btn--secondary btn--lg" href="plan.html">回到我的计划</a>
        </div>
        ${ReviewBadge("演示记录 · 可用于回顾，不用于疗效判断")}
      </div>
    </main>`;
}

function feedbackMarkup() {
  return `
    <main class="practice-feedback">
      <div class="practice-feedback__card">
        <span class="eyebrow">FEEDBACK / 只记录一次</span>
        <h1>练习结束，你感觉如何？</h1>
        <p>如实记录即可，不需要判断“有没有效果”。如果选择“更不舒服”，计划页会暂停继续推荐。</p>
        ${retestMarkup("after")}

        <div class="feeling-grid" role="group" aria-label="选择练习后的感受">
          ${FEELING_OPTIONS.map(
            (option) => `
            <button
              type="button"
              class="feeling-option${state.feeling === option.value ? " is-selected" : ""}${
                option.value === "worse" ? " feeling-option--warm" : ""
              }"
              data-feeling="${attr(option.value)}"
              aria-pressed="${state.feeling === option.value}"
            >
              <strong>${esc(option.label)}</strong>
              <span>${esc(option.description)}</span>
            </button>`,
          ).join("")}
        </div>
        ${state.error ? `<p class="field-error" role="alert">${esc(state.error)}</p>` : ""}

        <label class="field practice-note">
          <span class="field__label">备注（可选，最多 400 字）</span>
          <textarea class="textarea" data-note maxlength="400"
            placeholder="例如：做完后肩胛更轻松；某个动作幅度需要减小。">${esc(state.note)}</textarea>
        </label>

        <div class="practice-feedback__actions">
          <button type="button" class="btn btn--primary btn--lg" data-save>
            ${icon("Check", 17)}保存感受与记录
          </button>
        </div>
        <p class="practice-feedback__note">
          计划页当前状态：${esc(statusText())}。只有真实完成或主动结束才会写入记录。
        </p>
      </div>
    </main>`;
}

function stepsListMarkup() {
  return `
    <ol>
      ${allSteps
        .map((item, index) => {
          const isCurrent = index === state.currentIndex;
          const isDone = index < state.maxVisited && !state.skipped.has(index);
          const isSkipped = state.skipped.has(index);
          return `
          <li
            class="${isCurrent ? "is-current" : ""}${isDone ? " is-done" : ""}${isSkipped ? " is-skipped" : ""}"
            ${isCurrent ? 'aria-current="step"' : ""}
          >
            <span class="practice-steps__index">${
              isDone ? icon("Check", 12) : String(index + 1).padStart(2, "0")
            }</span>
            <div>
              <span>${esc(item.exercise.title)}</span>
              <strong>${esc(item.step.title)}</strong>
            </div>
            <span class="practice-steps__time">${isSkipped ? "已跳过" : `${item.step.seconds} 秒`}</span>
          </li>`;
        })
        .join("")}
    </ol>`;
}

function controlsMarkup() {
  const status = state.timer.status;
  const isLast = state.currentIndex >= allSteps.length - 1;

  let primary;
  if (status === "idle") {
    primary = `<button type="button" class="btn btn--primary btn--lg" data-begin>${icon("Play", 17)}开始练习</button>`;
  } else if (status === "running") {
    primary = `<button type="button" class="btn btn--primary btn--lg" data-pause>${icon("Pause", 17)}暂停</button>`;
  } else {
    primary = `<button type="button" class="btn btn--primary btn--lg" data-begin ${
      status === "finished" ? "disabled" : ""
    }>${icon("Play", 17)}继续</button>`;
  }

  const hint =
    status === "idle"
      ? "首次进入不会自动开始"
      : status === "paused"
        ? "已暂停，计时不会继续累计"
        : "计时中";

  return `
    <div class="practice-controls">
      <div class="practice-controls__left">
        ${primary}
        <span class="practice-controls__hint">${esc(hint)}</span>
      </div>
      <div class="practice-controls__right">
        <button type="button" class="btn btn--secondary" data-prev ${
          status === "idle" || state.currentIndex === 0 ? "disabled" : ""
        }>${icon("ChevronLeft", 16)}上一步</button>
        <button type="button" class="btn btn--secondary" data-skip ${
          status === "idle" ? "disabled" : ""
        }>${icon("SkipForward", 16)}跳过</button>
        <button type="button" class="btn btn--secondary" data-next ${
          status === "idle" ? "disabled" : ""
        }>${isLast ? "完成练习" : "下一步"}${icon("ChevronRight", 16)}</button>
        <button type="button" class="btn btn--ghost practice-end" data-end ${
          status === "idle" ? "disabled" : ""
        }>${icon("Square", 14)}结束并记录</button>
      </div>
    </div>`;
}

function mainMarkup() {
  const current = allSteps[state.currentIndex];

  return `
    <main class="practice-main">
      ${
        alreadyRecorded
          ? `<div class="practice-alert practice-alert--info">
               ${icon("Info", 16)}这个会话已有记录。再次保存不会生成重复记录。
             </div>`
          : ""
      }

      <div class="practice-layout">
        <section class="practice-stage" aria-label="当前动作示意">
          <div class="practice-stage__head">
            <div>
              <span class="mono">CURRENT STEP / ${String(state.currentIndex + 1).padStart(2, "0")}</span>
              <span class="practice-stage__exercise">${esc(current.exercise.title)}</span>
            </div>
            <div class="practice-stage__tags">
              ${Badge("步骤示意", "outline")}
              <span>${esc(current.exercise.equipment.join(" / "))}</span>
            </div>
          </div>

          <div class="practice-stage__figure">
            ${exerciseFigureMarkup({ exercise: current.exercise, className: "exercise-figure--practice", preferPhoto: false })}
          </div>

          <div class="practice-stage__note">
            ${icon("Info", 15)}当前为自绘步骤示意，不是视频示范。动作以舒适、可控为准。
          </div>
        </section>

        <aside class="practice-side">
          <div class="practice-step-card">
            <span class="eyebrow">
              ${esc(current.exercise.regionIds.map(regionName).join(" · "))} · 第 ${current.stepIndex + 1} 步
            </span>
            <h1>${esc(current.step.title)}</h1>
            <p class="practice-step-card__detail">${esc(current.step.detail)}</p>
            <div class="practice-step-card__meta">
              <span>${icon("Clock3", 15)}建议 ${current.step.seconds} 秒</span>
              <span>${esc(current.exercise.goals.join(" / "))}</span>
            </div>
            ${
              current.step.alternative
                ? `<div class="practice-step-card__alt">
                     <strong>替代与简化</strong>
                     <p>${esc(current.step.alternative)}</p>
                   </div>`
                : ""
            }
          </div>

          <div class="practice-timer-box">
            <span class="eyebrow">本次活动时间</span>
            <strong class="practice-timer-box__value" data-timer-value>${formatDuration(activeSeconds())}</strong>
            <p>计时基于真实时间差；切到后台后不会依赖回调次数漂移，暂停后不再累计。</p>
          </div>
          ${state.timer.status === "idle" ? retestMarkup("before") : ""}

          <div class="practice-side__safety">
            ${icon("ShieldAlert", 15)}
            <p>出现麻木、无力、眩晕、胸痛或症状持续加重时，请停止并寻求专业建议。</p>
          </div>
        </aside>
      </div>

      <section class="practice-steps" aria-label="步骤列表">
        <div class="practice-steps__head">
          <h2>本次步骤</h2>
          <span class="muted">${programExercises.length} 个动作 · ${allSteps.length} 步</span>
        </div>
        ${stepsListMarkup()}
      </section>

      ${controlsMarkup()}
    </main>`;
}

/* ------------------------------------------------------------------ render */

function mount() {
  const params = new URLSearchParams(window.location.search);
  quick = params.get("quick") === "1";
  sessionId = params.get("id") || "";
  const programId = sessionId.split("__")[0];
  program = programById(programId);
  if (quick) {
    const { buildQuickSession, regions } = __M["services/quickSession"];
    const region = params.get("region") || "shoulder-neck";
    const session = buildQuickSession(params.get("minutes") || 3, region);
    quickSeconds = session.totalSeconds;
    sessionId = `quick__${Date.now()}_${Math.random().toString(36).slice(2)}`;
    program = session.exercises.length ? { id: `quick-${region}`, title: `${regions[region]}课间活动`, regionIds: [region], exerciseIds: session.exercises.map(e => e.id) } : null;
    screening = Object.fromEntries(__M["services/safety"].screeningQuestions.map(q => [q.id, null]));
  }
  alreadyRecorded = sessionId ? recordService.hasSession(sessionId) : false;

  programExercises = program
    ? program.exerciseIds.map((id) => exerciseById(id)).filter(Boolean)
    : [];

  allSteps = programExercises.flatMap((exercise) =>
    exercise.steps.map((step, stepIndex) => ({ exercise, step, stepIndex })),
  );

  const main = document.getElementById("main");
  main.setAttribute("data-practice-root", "");

  document.body.classList.add("is-practice");

  if (!program || allSteps.length === 0) {
    setTitle("跟练");
    main.innerHTML = errorMarkup();
    return;
  }

  setTitle("跟练");

  function tick() {
    state.now = Date.now();
    const value = document.querySelector("[data-timer-value]");
    if (value) value.textContent = formatDuration(activeSeconds());
    const headerTimer = document.querySelector("[data-header-timer]");
    if (headerTimer) headerTimer.textContent = formatDuration(activeSeconds());
  }

  function render() {
    if (quick && !screened) {
      const { screeningQuestions, evaluateSafety } = __M["services/safety"];
      const complete = screeningQuestions.every(q => screening[q.id] !== null);
      const result = evaluateSafety(screening);
      main.innerHTML = `<section class="container page quick-screen"><h1>${esc(program.title)}</h1>
        <p>完整步骤时长：${__M["services/quickSession"].durationLabel(quickSeconds)}。不截断动作；不写入我的计划。</p>
        ${ReviewBadge()}<h2>开始前逐项确认</h2><p>筛查答案仅用于当前会话，不保存。未回答的项目不能跳过。</p>
        ${screeningQuestions.map(q => `<fieldset class="quick-screen__item"><legend>${esc(q.label)}</legend><p>${esc(q.help)}</p>
          ${[true, false].map(value => `<label><input type="radio" name="${q.id}" data-quick-screen="${q.id}" value="${value}" ${screening[q.id] === value ? "checked" : ""}>${value ? "是" : "否"}</label>`).join(" ")}</fieldset>`).join("")}
        <div role="status">${result.level === "halt" ? `<h2>${esc(result.title)}</h2><p>${esc(result.message)}</p><p>${esc(result.action)}</p>` : complete ? `<p>${esc(result.message)}</p>` : "请完成全部筛查。"}</div>
        ${result.level !== "halt" ? `<button class="btn btn--primary" data-quick-begin ${complete ? "" : "disabled"}>开始本次活动</button>` : ""}
        <a class="btn btn--secondary" href="index.html#quick">返回选择</a></section>`;
      main.querySelectorAll("[data-quick-screen]").forEach(input => input.addEventListener("change", () => {
        const key = input.dataset.quickScreen;
        const value = input.value;
        screening[key] = value === "true"; render();
        main.querySelector(`[data-quick-screen="${key}"][value="${value}"]`)?.focus();
      }));
      main.querySelector("[data-quick-begin]")?.addEventListener("click", () => {
        if (!complete || evaluateSafety(screening).level !== "ok") return;
        screened = true; begin();
      });
      return;
    }
    if (state.phase === "saved") {
      main.innerHTML = savedMarkup();
      bindFeedback();
      return;
    }
    if (state.phase === "feedback") {
      main.innerHTML = feedbackMarkup();
      bindFeedback();
      return;
    }

    main.innerHTML = `
      <div class="practice-page">
        <header class="practice-header">
          <div class="practice-header__left">
            <a class="practice-exit" href="plan.html" aria-label="退出跟练，返回我的计划">
              ${icon("ArrowLeft", 17)}退出
            </a>
            <span class="practice-header__title">${esc(program.title)}</span>
          </div>
          <div class="practice-header__progress">
            <span>步骤 ${Math.min(state.currentIndex + 1, allSteps.length)} / ${allSteps.length}</span>
            <div class="practice-header__bar" aria-hidden="true">
              <span style="transform: scaleX(${(state.currentIndex + 1) / allSteps.length})"></span>
            </div>
          </div>
          <div class="practice-header__timer" aria-label="计时 ${esc(timerLabel())}，${formatDuration(activeSeconds())}">
            ${icon("Clock3", 16)}
            <span class="practice-timer" data-header-timer>${formatDuration(activeSeconds())}</span>
            <span class="practice-timer__state">${esc(timerLabel())}</span>
          </div>
        </header>
        ${mainMarkup()}
      </div>`;

    bindMain();
  }

  function startInterval() {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = window.setInterval(tick, 250);
  }

  function stopInterval() {
    if (intervalId) window.clearInterval(intervalId);
    intervalId = null;
  }

  function begin() {
    if (quick && !screened) return;
    const timestamp = Date.now();
    state.now = timestamp;
    if (state.timer.status === "idle") {
      state.startedAt = new Date(timestamp).toISOString();
      state.timer = startTimer(state.timer, timestamp);
      state.phase = "active";
      startInterval();
      render();
    } else if (state.timer.status === "paused") {
      state.timer = resumeTimer(state.timer, timestamp);
      state.phase = "active";
      startInterval();
      render();
    }
  }

  function pause() {
    const timestamp = Date.now();
    state.now = timestamp;
    state.timer = pauseTimer(state.timer, timestamp);
    stopInterval();
    render();
  }

  function openFeedback(completed) {
    const timestamp = Date.now();
    if (!state.startedAt) state.startedAt = new Date(timestamp).toISOString();
    const finished = finishTimer(state.timer, timestamp);
    state.finalMs = finished.accumulatedMs;
    state.timer = finished;
    state.completedAll = completed;
    state.phase = "feedback";
    state.error = "";
    stopInterval();
    render();
  }

  function goNext() {
    if (state.currentIndex >= allSteps.length - 1) {
      openFeedback(true);
      return;
    }
    state.currentIndex += 1;
    state.maxVisited = Math.max(state.maxVisited, state.currentIndex);
    render();
  }

  function goPrev() {
    state.currentIndex = Math.max(0, state.currentIndex - 1);
    render();
  }

  function skip() {
    state.skipped.add(state.currentIndex);
    if (state.currentIndex >= allSteps.length - 1) {
      openFeedback(false);
      return;
    }
    state.currentIndex += 1;
    state.maxVisited = Math.max(state.maxVisited, state.currentIndex);
    render();
  }

  function saveFeedback() {
    if (!state.feeling) {
      state.error = "请选择一种感受后再保存。";
      render();
      return;
    }
    if (state.saved) {
      state.saveStatus = "duplicate";
      state.phase = "saved";
      render();
      return;
    }
    const endedAt = new Date().toISOString();
    const status = !state.completedAll ? "ended_early" : state.skipped.size > 0 ? "skipped" : "completed";
    const metric = currentMetric();
    const record = {
      id: sessionId,
      source: quick ? "quick" : "plan",
      sessionId,
      programId: program.id,
      programTitle: program.title,
      exerciseIds: program.exerciseIds,
      startedAt: state.startedAt || endedAt,
      endedAt,
      status,
      feeling: state.feeling,
      note: state.note.trim().slice(0, 400),
      activeSeconds: Math.round(state.finalMs / 1000),
      completedSteps: state.completedAll ? allSteps.length : Math.max(1, state.maxVisited + 1),
      totalSteps: allSteps.length,
    };
    if (metric && state.beforeLevel && state.afterLevel) {
      record.retest = {
        metricId: metric.id,
        metricLabel: metric.label,
        before: state.beforeLevel,
        after: state.afterLevel,
        beforeLabel: levelLabel("retestBefore", state.beforeLevel),
        afterLabel: levelLabel("retestAfter", state.afterLevel),
      };
    }
    const result = recordService.add(record);
    state.saved = true;
    state.saveStatus = result.added ? "saved" : "duplicate";
    state.phase = "saved";
    render();
  }

  function bindFeedback() {
    main.querySelectorAll("[data-feeling]").forEach((button) => {
      button.addEventListener("click", () => {
        state.feeling = button.dataset.feeling;
        state.error = "";
        render();
      });
    });

    const note = main.querySelector("[data-note]");
    if (note) {
      note.addEventListener("input", () => {
        state.note = note.value;
      });
    }

    main.querySelector("[data-save]")?.addEventListener("click", saveFeedback);
    main.querySelectorAll("[data-retest-after]").forEach((button) => {
      button.addEventListener("click", () => {
        state.afterLevel = state.afterLevel === button.dataset.retestAfter ? null : button.dataset.retestAfter;
        render();
      });
    });
  }

  function bindMain() {
    main.querySelector("[data-begin]")?.addEventListener("click", begin);
    main.querySelector("[data-pause]")?.addEventListener("click", pause);
    main.querySelector("[data-prev]")?.addEventListener("click", goPrev);
    main.querySelector("[data-next]")?.addEventListener("click", goNext);
    main.querySelector("[data-skip]")?.addEventListener("click", skip);
    main.querySelector("[data-end]")?.addEventListener("click", () => openFeedback(false));
    main.querySelectorAll("[data-retest-before]").forEach((button) => {
      button.addEventListener("click", () => {
        state.beforeLevel = state.beforeLevel === button.dataset.retestBefore ? null : button.dataset.retestBefore;
        render();
      });
    });
  }

  render();
}

mount();

  __M["pages/practice"] = {};
})();
