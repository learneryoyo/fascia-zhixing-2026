/* pages/plan —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { Badge, DemoNotice, EmptyState, ReviewBadge, attr, esc } = __M["ui"];
  const { openConfirmDialog } = __M["components/dialogs"];
  const { exerciseById, exerciseDuration, exercises } = __M["data/exercises"];
  const { programById, programDuration, programs } = __M["data/programs"];
  const { regionName } = __M["data/regions"];
  const { matchPrograms } = __M["services/planMatch"];
  const { planService, preferencesService, recordService } = __M["services/storage"];
  const { addDays, formatDate, relativeDayLabel, toDateKey, weekdayLabel } = __M["services/date"];
  const { feelingText } = __M["services/export"];

/**
 * My plan page.
 *
 * Three states: no plan, unreadable plan, and a live plan. The live state shows
 * today's programme, an adjustment panel, an alternative-programme panel, a
 * plain-text week list, and a sidebar with reasons + recent feedback.
 *
 * Note on the hold rule: a "worse" feedback within 48 h pauses recommendations.
 * It does not remove the start button, but it re-labels it and adds an explicit
 * warning — the user keeps agency over their own body.
 */

const WEEK_HOLD_MS = 48 * 60 * 60 * 1000;
const MINUTE_OPTIONS = [5, 10, 15, 20];
const EQUIPMENT_OPTIONS = ["无器械", "墙面", "门框", "垫子"];

const state = {
  adjustOpen: false,
  swapOpen: false,
  minutes: 15,
  equipment: ["无器械"],
  message: "",
};

function emptyPlanMarkup() {
  return `
    <div class="page plan-page">
      <div class="container">
        <div class="page-head">
          <div class="page-head__title">
            <span class="eyebrow">MY PLAN / 本地计划</span>
            <h1>我的计划</h1>
            <p>没有计划时，这里不会预装虚构的进度。完成一次引导问卷，或从练习中心手动选择。</p>
          </div>
          ${ReviewBadge()}
        </div>
        ${EmptyState({
          icon: "CalendarDays",
          title: "还没有计划",
          description:
            "用 5 步问卷按部位、时间与器材匹配一份演示计划；也可以先浏览练习，找到合适的动作后再加入。",
          action: `<div class="empty-state__actions">
            <a class="btn btn--primary" href="onboarding.html">开始引导问卷${icon("ArrowRight", 16)}</a>
            <a class="btn btn--secondary" href="exercises.html">浏览练习</a>
          </div>`,
        })}
        <div class="plan-empty-note">
          ${DemoNotice()}
          <p class="muted">计划保存在本设备浏览器中。清除本地数据会同时删除计划、收藏与记录。</p>
        </div>
      </div>
    </div>`;
}

function brokenPlanMarkup() {
  return `
    <div class="page plan-page">
      <div class="container">
        ${EmptyState({
          icon: "AlertCircle",
          title: "计划数据无法读取",
          description:
            "本地计划引用的课程不存在，可能是版本变化或数据损坏。可以移除这个计划后重新生成；记录与收藏不会受影响。",
          action: `<button type="button" class="btn btn--primary" data-remove-broken>移除损坏的计划</button>`,
        })}
      </div>
    </div>`;
}

function holdBannerMarkup() {
  return `
    <div class="hold-banner" role="alert">
      ${icon("ShieldAlert", 18)}
      <div>
        <strong>已暂停继续推荐</strong>
        <p>
          你最近一次反馈“更不舒服”。这里不会自动加量，也不会继续推荐新的课程。先休息，观察症状；
          如持续加重、伴麻木或无力，请咨询专业人员。
        </p>
        <a class="inline-link" href="article.html?id=art-body-signals">
          阅读：练习时如何读懂身体信号${icon("ArrowRight", 14)}
        </a>
      </div>
    </div>`;
}

function todayCardMarkup(program, programExercises, duration, totalSteps, todayRecord) {
  const paused = isPaused();

  return `
    <section class="today-card" aria-label="今日练习">
      <div class="today-card__head">
        <div>
          <span class="eyebrow">${esc(formatDate(new Date()))} · 今日安排</span>
          <h2>${esc(program.title)}</h2>
          <p>${esc(program.summary)}</p>
        </div>
        ${
          todayRecord
            ? Badge(`${icon("CheckCircle2", 13)}今天已记录`, "green")
            : Badge("待开始", "outline")
        }
      </div>

      <div class="today-card__facts">
        <div>${icon("Clock3", 16)}<span>总时长</span><strong>约 ${duration} 分钟</strong></div>
        <div>${icon("Dumbbell", 16)}<span>动作</span><strong>${programExercises.length} 个 / ${totalSteps} 步</strong></div>
        <div>${icon("Wrench", 16)}<span>器材</span><strong>${esc(program.equipment.join(" / "))}</strong></div>
      </div>

      <ol class="today-card__exercises">
        ${programExercises
          .map(
            (exercise, index) => `
          <li>
            <span class="today-card__step">${String(index + 1).padStart(2, "0")}</span>
            <div>
              <a href="exercise.html?id=${attr(exercise.id)}">${esc(exercise.title)}</a>
              <span>${esc(exercise.regionIds.map(regionName).join(" · "))} · 约 ${exerciseDuration(exercise)} 分钟</span>
            </div>
            ${Badge(exercise.goals[0], "outline")}
          </li>`,
          )
          .join("")}
      </ol>

      ${
        paused
          ? `<div class="today-card__hold">
               ${icon("Info", 15)}
               推荐与加量已暂停。如果你仍然决定开始，请在舒适范围内进行，并随时结束。
             </div>`
          : ""
      }

      <div class="today-card__actions">
        <button type="button" class="btn btn--primary btn--lg" data-start>
          ${icon("Play", 17)}${todayRecord ? "再练一次" : paused ? "仍要开始本次练习" : "开始今天的练习"}
        </button>
        ${
          todayRecord
            ? `<a class="btn btn--secondary btn--lg" href="progress.html">查看反馈与记录${icon("ArrowRight", 16)}</a>`
            : ""
        }
      </div>

      ${
        todayRecord
          ? `<div class="today-card__feedback">
               <span>今天的反馈：${esc(feelingText[todayRecord.feeling] || todayRecord.feeling)}</span>
               ${todayRecord.note ? `<span>备注：${esc(todayRecord.note)}</span>` : ""}
             </div>`
          : ""
      }

      <div class="today-card__foot">
        <span>开始后才会计时，首次进入不会自动开始。</span>
        <a class="inline-link" href="exercises.html">单独查看练习${icon("ArrowRight", 14)}</a>
      </div>
    </section>`;
}

function adjustPanelMarkup() {
  if (!state.adjustOpen) return "";

  return `
    <section class="adjust-panel" aria-label="调整安排">
      <div class="adjust-panel__head">
        <div>
          <h2>调整时间与器材</h2>
          <p>只保存非敏感偏好，不会因为连续完成而自动提高难度。</p>
        </div>
        <button type="button" class="text-btn" data-adjust-close>收起</button>
      </div>
      <div class="adjust-panel__grid">
        <fieldset class="onboarding-fieldset">
          <legend>可用时间</legend>
          <div class="time-options">
            ${MINUTE_OPTIONS.map(
              (value) => `
              <button
                type="button"
                class="time-option${state.minutes === value ? " is-selected" : ""}"
                data-adjust-minutes="${value}"
                aria-pressed="${state.minutes === value}"
              ><strong>${value}</strong><span>分钟</span></button>`,
            ).join("")}
          </div>
        </fieldset>
        <fieldset class="onboarding-fieldset">
          <legend>可用器材</legend>
          <div class="equipment-options">
            ${EQUIPMENT_OPTIONS.map(
              (item) => `
              <button
                type="button"
                class="chip${state.equipment.includes(item) ? " chip--active" : ""}"
                data-adjust-equipment="${attr(item)}"
                aria-pressed="${state.equipment.includes(item)}"
              >${esc(item)}</button>`,
            ).join("")}
          </div>
        </fieldset>
      </div>
      <div class="adjust-panel__actions">
        <button type="button" class="btn btn--primary" data-apply-adjust>重新匹配演示计划</button>
        <span class="muted">匹配依据：你的部位、目标、时间与器材。</span>
      </div>
    </section>`;
}

function swapPanelMarkup(alternatives) {
  if (isPaused()) return "";

  return `
    <section class="swap-panel" aria-label="换一个练习">
      <div class="swap-panel__head">
        <div>
          <h2>换一个练习</h2>
          <p>手动更换不会改写你的目标，也不会自动提高难度。</p>
        </div>
        <button type="button" class="btn btn--secondary btn--sm" data-swap-toggle>
          ${icon("Repeat2", 15)}${state.swapOpen ? "收起选项" : "查看备选"}
        </button>
      </div>
      ${
        state.swapOpen
          ? `<div class="swap-list">
               ${
                 alternatives.length === 0
                   ? `<p class="muted">暂时没有其他匹配的演示课程。</p>`
                   : alternatives
                       .map(
                         (item) => `
                   <div class="swap-item">
                     <div>
                       <h3>${esc(item.program.title)}</h3>
                       <p>${esc(item.reasons[0] || "")}</p>
                     </div>
                     <span>约 ${item.durationMinutes} 分钟</span>
                     <button type="button" class="btn btn--secondary btn--sm"
                             data-choose="${attr(item.program.id)}">换成这个</button>
                   </div>`,
                       )
                       .join("")
               }
             </div>`
          : ""
      }
    </section>`;
}

function weekPanelMarkup(program, records, todayKey) {
  const weekDays = Array.from({ length: 7 }, (_, index) => addDays(new Date(), index));

  return `
    <section class="week-panel" aria-label="本周安排">
      <div class="week-panel__head">
        <h2>本周安排</h2>
        <span class="muted">朴素日期列表 · 不显示健康分数</span>
      </div>
      <ol class="week-list">
        ${weekDays
          .map((date) => {
            const key = toDateKey(date);
            const isToday = key === todayKey;
            const count = records.filter((record) => toDateKey(record.endedAt) === key).length;

            let content;
            if (isToday) {
              content = `
                <span>${esc(program.title)}</span>
                <span>${count > 0 ? `已记录 ${count} 次活动` : "待开始或按状态调整"}</span>`;
            } else if (count > 0) {
              content = `<span>已记录 ${count} 次活动</span><span>来自你主动保存的记录</span>`;
            } else {
              content = `<span>留白</span><span>可按当天状态安排，不预装进度</span>`;
            }

            return `
              <li class="${isToday ? "is-today" : ""}">
                <div class="week-list__date">
                  <strong>${esc(relativeDayLabel(date))}</strong>
                  <span>${esc(formatDate(date))} · ${esc(weekdayLabel(date))}</span>
                </div>
                <div class="week-list__content">${content}</div>
                ${isToday ? `<button type="button" class="btn btn--ghost btn--sm" data-start>开始</button>` : ""}
              </li>`;
          })
          .join("")}
      </ol>
    </section>`;
}

function asideMarkup(program, preferences, records) {
  return `
    <aside class="plan-aside" aria-label="计划说明与反馈">
      <section class="plan-aside__block">
        <h2>为什么推荐这个计划</h2>
        <ul class="reason-list">
          ${program.reasons.map((reason) => `<li>${esc(reason)}</li>`).join("")}
        </ul>
        ${
          preferences
            ? `<div class="plan-aside__prefs">
                 <span>你的设置</span>
                 <p>${esc(preferences.regionIds.map(regionName).join(" · "))} · ${preferences.minutes} 分钟 · ${esc(
                   preferences.equipment.join(" / "),
                 )}</p>
               </div>`
            : ""
        }
        <p class="plan-aside__note">匹配规则为演示逻辑，未经专业审核。</p>
      </section>

      <section class="plan-aside__block">
        <div class="plan-aside__block-head">
          <h2>最近反馈</h2>
          <a class="inline-link" href="progress.html">全部记录${icon("ArrowRight", 14)}</a>
        </div>
        ${
          records.length === 0
            ? `<p class="muted">还没有记录。完成或主动结束练习后，会出现你的自评。</p>`
            : `<ul class="recent-list">
                 ${records
                   .slice(0, 2)
                   .map(
                     (record) => `
                   <li>
                     <div>
                       <strong>${esc(feelingText[record.feeling] || record.feeling)}</strong>
                       <span>${esc(formatDate(record.endedAt))}</span>
                     </div>
                     <p>${esc(record.programTitle)}</p>
                     ${record.note ? `<p class="recent-list__note">“${esc(record.note)}”</p>` : ""}
                   </li>`,
                   )
                   .join("")}
               </ul>`
        }
      </section>

      <section class="plan-aside__block plan-aside__block--quiet">
        <h2>计划说明</h2>
        <p>
          连续完成不会自动提高难度。变化只应基于你的目标、反馈和经审核的规则。
          当前版本没有专业审核的进阶规则，因此不提供自动加量。
        </p>
        ${DemoNotice({ compact: true })}
      </section>
    </aside>`;
}

/* ------------------------------------------------------------------ state */

let cachedRecords = [];
let cachedPlan = null;
let cachedPreferences = null;

function isPaused() {
  const latest = cachedRecords[0];
  if (!latest) return false;
  return (
    latest.feeling === "worse" && Date.now() - new Date(latest.endedAt).getTime() < WEEK_HOLD_MS
  );
}

function buildInput(program) {
  return {
    regionIds: (cachedPreferences && cachedPreferences.regionIds) || (program && program.regionIds) || [],
    goals: (cachedPreferences && cachedPreferences.goals) || [],
    minutes: state.minutes,
    equipment: state.equipment,
  };
}

function mount() {
  startPage("plan");
  setTitle("我的计划");
  const reminderHost = document.getElementById("reminder-root");
  document.getElementById("main").insertAdjacentElement("afterend", reminderHost);
  __M["services/reminder"].mountReminder(reminderHost);

  const main = document.getElementById("main");

  let seeded = false;

  function reload() {
    cachedPlan = planService.get();
    cachedPreferences = preferencesService.get();
    cachedRecords = recordService.getAll();
    // Seed the adjustment controls once; re-seeding on every paint would
    // silently discard whatever the user just picked.
    if (!seeded && cachedPreferences) {
      state.minutes = cachedPreferences.minutes;
      state.equipment = [...cachedPreferences.equipment];
      seeded = true;
    }
  }

  function render() {
    reload();

    if (!cachedPlan) {
      main.innerHTML = emptyPlanMarkup();
      bindEmpty();
      return;
    }

    const program = programById(cachedPlan.programId);
    if (!program) {
      main.innerHTML = brokenPlanMarkup();
      bindBroken();
      return;
    }

    const programExercises = program.exerciseIds.map((id) => exerciseById(id)).filter(Boolean);
    const duration = programDuration(program, exercises);
    const totalSteps = programExercises.reduce((sum, exercise) => sum + exercise.steps.length, 0);
    const todayKey = toDateKey(new Date());
    const todayRecord = cachedRecords.find(
      (record) => toDateKey(record.endedAt) === todayKey && record.programId === cachedPlan.programId,
    );
    const input = buildInput(program);
    const alternatives = matchPrograms(
      programs.filter((item) => item.id !== program.id),
      input,
      exercises,
    ).slice(0, 3);

    main.innerHTML = `
      <div class="page plan-page">
        <div class="container">
          <div class="plan-head">
            <div>
              <span class="eyebrow">MY PLAN / ${cachedPlan.source === "onboarding" ? "问卷匹配" : "手动选择"}</span>
              <h1>我的计划</h1>
              <p>当前目标：<strong>${esc(program.goal)}</strong>。计划保存在本设备，不随账号同步。</p>
            </div>
            <div class="plan-head__actions">
              <button type="button" class="btn btn--secondary btn--sm" data-adjust-toggle>
                ${icon("SlidersHorizontal", 15)}调整安排
              </button>
              <button type="button" class="btn btn--ghost btn--sm plan-head__remove" data-remove-plan>
                ${icon("Trash2", 15)}移除计划
              </button>
            </div>
          </div>

          ${isPaused() ? holdBannerMarkup() : ""}

          ${
            state.message
              ? `<div class="plan-message plan-message--ok" role="status">
                   ${icon("Check", 16)}<p>${esc(state.message)}</p>
                 </div>`
              : ""
          }

          <div class="plan-layout">
            <div class="plan-main">
              ${todayCardMarkup(program, programExercises, duration, totalSteps, todayRecord)}
              ${adjustPanelMarkup()}
              ${swapPanelMarkup(alternatives)}
              ${weekPanelMarkup(program, cachedRecords, todayKey)}
            </div>
            ${asideMarkup(program, cachedPreferences, cachedRecords)}
          </div>
        </div>
      </div>`;

    bindLive(program);
  }

  function bindEmpty() {
    /* nothing interactive */
  }

  function bindBroken() {
    main.querySelector("[data-remove-broken]")?.addEventListener("click", () => {
      planService.remove();
      render();
    });
  }

  function bindLive(program) {
    const start = () => {
      window.location.href = `practice.html?id=${encodeURIComponent(program.id)}__${Date.now()}`;
    };

    main.querySelectorAll("[data-start]").forEach((button) => button.addEventListener("click", start));

    main.querySelector("[data-adjust-toggle]")?.addEventListener("click", () => {
      state.adjustOpen = !state.adjustOpen;
      render();
    });

    main.querySelector("[data-adjust-close]")?.addEventListener("click", () => {
      state.adjustOpen = false;
      render();
    });

    main.querySelectorAll("[data-adjust-minutes]").forEach((button) => {
      button.addEventListener("click", () => {
        state.minutes = Number(button.dataset.adjustMinutes);
        render();
      });
    });

    main.querySelectorAll("[data-adjust-equipment]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.adjustEquipment;
        state.equipment = state.equipment.includes(id)
          ? state.equipment.filter((item) => item !== id)
          : [...state.equipment, id];
        render();
      });
    });

    main.querySelector("[data-apply-adjust]")?.addEventListener("click", () => {
      const matches = matchPrograms(programs, buildInput(program), exercises);
      const chosen = (matches[0] && matches[0].program) || program;
      const nextPreferences = cachedPreferences
        ? { ...cachedPreferences, minutes: state.minutes, equipment: [...state.equipment], programId: chosen.id }
        : null;
      planService.save(chosen.id, "manual", nextPreferences);
      if (nextPreferences) preferencesService.save(nextPreferences);
      state.message = `已按 ${state.minutes} 分钟与当前器材重新匹配：「${chosen.title}」。`;
      state.adjustOpen = false;
      render();
    });

    main.querySelector("[data-swap-toggle]")?.addEventListener("click", () => {
      state.swapOpen = !state.swapOpen;
      render();
    });

    main.querySelectorAll("[data-choose]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.dataset.choose;
        planService.updateProgram(id);
        const next = programById(id);
        state.message = `当前计划已切换为「${next ? next.title : id}」。`;
        state.swapOpen = false;
        render();
      });
    });

    main.querySelector("[data-remove-plan]")?.addEventListener("click", () => {
      openConfirmDialog({
        title: "移除当前计划？",
        description: "计划会从本设备删除，收藏与活动记录不会受影响。之后可以重新通过问卷生成计划。",
        confirmLabel: "移除计划",
        danger: true,
        onConfirm: () => {
          planService.remove();
          state.message = "";
          render();
        },
      });
    });
  }

  render();
}

mount();

  __M["pages/plan"] = {};
})();
