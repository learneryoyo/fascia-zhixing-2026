/* pages/onboarding —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, query, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { Badge, DemoNotice, FieldError, ReviewBadge, attr, esc } = __M["ui"];
  const { regions } = __M["data/regions"];
  const { exerciseById, exerciseDuration, exercises } = __M["data/exercises"];
  const { programs } = __M["data/programs"];
  const { matchPrograms } = __M["services/planMatch"];
  const { evaluateSafety, screeningQuestions } = __M["services/safety"];
  const { pendingExerciseService, planService, preferencesService } = __M["services/storage"];

/**
 * Guided setup wizard (5 steps).
 *
 * Two terminal branches:
 *  - halt — a positive safety screen stops plan generation entirely. There is
 *    deliberately no "skip" or "start anyway" button.
 *  - plan — a demo programme is matched from non-sensitive preferences only.
 *
 * The whole component is one `paint()` re-render; step state lives in `state`
 * and only the card body changes between steps.
 */

const STEP_LABELS = ["部位与目标", "困扰情境", "安全筛查", "时间与器材", "确认"];

const GOAL_OPTIONS = [
  { id: "活动度", description: "增加关节与身体区域的日常活动变化。" },
  { id: "放松", description: "减少持续用力后的紧张感，节奏更慢。" },
  { id: "稳定", description: "在可控动作中练习支撑与骨盆稳定。" },
  { id: "动作学习", description: "理解髋铰链、肩胛活动等基础动作。" },
];

const CONTEXT_OPTIONS = ["学习间隙", "久坐之后", "运动前后", "睡前放松"];

const CONTEXT_HELP = {
  学习间隙: "在书桌或教室之间，用几分钟恢复活动。",
  久坐之后: "起身时感到肩颈或髋部僵硬。",
  运动前后: "希望用可控动作准备或收尾。",
  睡前放松: "睡前用低幅度动作放松。",
};

const EQUIPMENT_OPTIONS = ["无器械", "墙面", "门框", "垫子"];
const MINUTE_OPTIONS = [5, 10, 15, 20];

const pendingId = query("exercise") || pendingExerciseService.get();
const pendingExercise = pendingId ? exerciseById(pendingId) : null;

const state = {
  step: 1,
  regionIds: [pendingExercise ? pendingExercise.regionIds[0] : "shoulder-neck"],
  goals: [],
  contexts: [],
  screening: Object.fromEntries(screeningQuestions.map((question) => [question.id, null])),
  minutes: 15,
  equipment: ["无器械"],
  savePreferences: true,
  errors: {},
  result: null, // null | { type:"halt", safety } | { type:"plan", match, preferences }
};

const screeningComplete = () =>
  screeningQuestions.every((question) => state.screening[question.id] !== null);
const positiveFlags = () =>
  screeningQuestions.filter((question) => state.screening[question.id] === true);

const convertScreening = () => ({
  afterTrauma: state.screening.afterTrauma === true,
  newLegWeakness: state.screening.newLegWeakness === true,
  bowelBladder: state.screening.bowelBladder === true,
  chestPainOrBreath: state.screening.chestPainOrBreath === true,
  severeDizziness: state.screening.severeDizziness === true,
});

const buildPreferences = () => ({
  regionIds: [...state.regionIds],
  goals: [...state.goals],
  contexts: [...state.contexts],
  minutes: state.minutes,
  equipment: [...state.equipment],
  programId: "",
  createdAt: new Date().toISOString(),
});

const regionName = (id) => {
  const region = regions.find((item) => item.id === id);
  return region ? region.name : id;
};

const confirmedSummary = () => [
  { label: "部位", value: state.regionIds.map(regionName).join("、") },
  { label: "目标", value: state.goals.join("、") },
  { label: "情境", value: state.contexts.join("、") },
  { label: "可用时间", value: `约 ${state.minutes} 分钟` },
  { label: "器材", value: state.equipment.join("、") },
];

function validateStep(target) {
  const errors = {};
  if (target === 1) {
    if (state.regionIds.length === 0) errors.region = "请选择一个想了解的部位。";
    if (state.goals.length === 0) errors.goals = "至少选择一个活动目标。";
  }
  if (target === 2 && state.contexts.length === 0) {
    errors.contexts = "至少选择一个出现困扰的情境，便于后续匹配。";
  }
  if (target === 3 && !screeningComplete()) {
    errors.screening = "请完成全部筛查问题。原型不会跳过未回答的筛查项。";
  }
  if (target === 4 && state.equipment.length === 0) {
    errors.equipment = "至少选择一种可用器材；没有器材可选择“无器械”。";
  }
  state.errors = errors;
  return Object.keys(errors).length === 0;
}

/* ------------------------------------------------------------------ steps */

function stepOne() {
  return `
    <div class="onboarding__step-head">
      <span class="mono">STEP 01 / 05</span>
      <h2>你想先了解哪个部位？</h2>
      <p>选择最贴近当下困扰的区域。演示版本支持三个部位，之后可以重新调整。</p>
    </div>

    <fieldset class="onboarding-fieldset">
      <legend>身体部位</legend>
      <div class="region-options">
        ${regions
          .map(
            (region) => `
          <button
            type="button"
            class="region-option${state.regionIds.includes(region.id) ? " is-selected" : ""}"
            data-region="${attr(region.id)}"
            aria-pressed="${state.regionIds.includes(region.id)}"
          >
            <span class="region-option__swatch" style="background: ${attr(region.color)}" aria-hidden="true"></span>
            <span class="region-option__title">${esc(region.name)}</span>
            <span class="region-option__summary">${esc(region.summary)}</span>
            <span class="region-option__check" aria-hidden="true">${
              state.regionIds.includes(region.id) ? icon("Check", 13) : ""
            }</span>
          </button>`,
          )
          .join("")}
      </div>
    </fieldset>
    ${FieldError("region-error", state.errors.region)}

    <fieldset class="onboarding-fieldset" aria-describedby="goals-error">
      <legend>活动目标（可多选）</legend>
      <div class="checkbox-list">
        ${GOAL_OPTIONS.map(
          (goal) => `
          <button
            type="button"
            class="option-card option-card--checkbox${state.goals.includes(goal.id) ? " is-selected" : ""}"
            data-goal="${attr(goal.id)}"
            aria-pressed="${state.goals.includes(goal.id)}"
          >
            <span class="option-card__check" aria-hidden="true">${
              state.goals.includes(goal.id) ? icon("Check", 12) : ""
            }</span>
            <span class="option-card__text">
              <strong>${esc(goal.id)}</strong>
              <span>${esc(goal.description)}</span>
            </span>
          </button>`,
        ).join("")}
      </div>
    </fieldset>
    ${FieldError("goals-error", state.errors.goals)}`;
}

function stepTwo() {
  return `
    <div class="onboarding__step-head">
      <span class="mono">STEP 02 / 05</span>
      <h2>困扰通常出现在什么时候？</h2>
      <p>情境不会用于诊断，只用于在匹配说明中解释为什么推荐某个课程。</p>
    </div>
    <fieldset class="onboarding-fieldset" aria-describedby="contexts-error">
      <legend>出现情境（可多选）</legend>
      <div class="checkbox-list">
        ${CONTEXT_OPTIONS.map(
          (context) => `
          <button
            type="button"
            class="option-card option-card--checkbox${state.contexts.includes(context) ? " is-selected" : ""}"
            data-context="${attr(context)}"
            aria-pressed="${state.contexts.includes(context)}"
          >
            <span class="option-card__check" aria-hidden="true">${
              state.contexts.includes(context) ? icon("Check", 12) : ""
            }</span>
            <span class="option-card__text">
              <strong>${esc(context)}</strong>
              <span>${esc(CONTEXT_HELP[context] || "")}</span>
            </span>
          </button>`,
        ).join("")}
      </div>
    </fieldset>
    ${FieldError("contexts-error", state.errors.contexts)}`;
}

function stepThree() {
  const flags = positiveFlags();

  return `
    <div class="onboarding__step-head">
      <span class="mono">STEP 03 / 05</span>
      <h2>开始前的安全筛查</h2>
      <p>
        这些问题用于原型的安全分流，不是完整医学筛查。若有任何一项为“是”，原型不会生成跟练计划。
      </p>
    </div>
    <div class="screening-list">
      ${screeningQuestions
        .map((question) => {
          const value = state.screening[question.id];
          return `
          <div class="screening-item">
            <div class="screening-item__text">
              <h3>${esc(question.label)}</h3>
              <p>${esc(question.help)}</p>
            </div>
            <div class="segmented segmented--light" role="group" aria-label="${attr(question.label)}">
              <button
                type="button"
                data-screen="${attr(question.id)}"
                data-value="no"
                class="${value === false ? "is-active" : ""}"
                aria-pressed="${value === false}"
              >否</button>
              <button
                type="button"
                data-screen="${attr(question.id)}"
                data-value="yes"
                class="${value === true ? "is-active is-warning" : ""}"
                aria-pressed="${value === true}"
              >是</button>
            </div>
          </div>`;
        })
        .join("")}
    </div>
    ${FieldError("screening-error", state.errors.screening)}

    ${
      flags.length > 0
        ? `<div class="screening-warning" role="alert">
             ${icon("ShieldAlert", 18)}
             <div>
               <h3>你报告了需要优先评估的情况</h3>
               <p>
                 继续将结束问卷，不会生成计划，也不会出现自动开始按钮。请先联系当地医疗服务或合格的医疗／康复专业人员。
               </p>
             </div>
           </div>`
        : ""
    }

    <div class="screening-meta">
      ${icon("HeartPulse", 15)}
      <span>筛查答案只保留在当前页面会话中，不写入本地长期存储。</span>
    </div>`;
}

function stepFour() {
  return `
    <div class="onboarding__step-head">
      <span class="mono">STEP 04 / 05</span>
      <h2>你今天有多少时间与器材？</h2>
      <p>时间与器材会影响匹配结果。匹配只选择演示课程，不会根据连续打卡自动加量。</p>
    </div>

    <fieldset class="onboarding-fieldset">
      <legend>可用时间</legend>
      <div class="time-options">
        ${MINUTE_OPTIONS.map(
          (value) => `
          <button
            type="button"
            class="time-option${state.minutes === value ? " is-selected" : ""}"
            data-minutes="${value}"
            aria-pressed="${state.minutes === value}"
          >
            <strong>${value}</strong>
            <span>分钟</span>
          </button>`,
        ).join("")}
      </div>
    </fieldset>

    <fieldset class="onboarding-fieldset" aria-describedby="equipment-error">
      <legend>可用器材（可多选）</legend>
      <div class="equipment-options">
        ${EQUIPMENT_OPTIONS.map(
          (item) => `
          <button
            type="button"
            class="chip${state.equipment.includes(item) ? " chip--active" : ""}"
            data-equipment="${attr(item)}"
            aria-pressed="${state.equipment.includes(item)}"
          >${esc(item)}${state.equipment.includes(item) ? icon("Check", 12) : ""}</button>`,
        ).join("")}
      </div>
    </fieldset>
    ${FieldError("equipment-error", state.errors.equipment)}`;
}

function stepFive() {
  const saveOption = (selected, key, title, body) => `
    <button
      type="button"
      class="option-card${selected ? " is-selected" : ""}"
      data-save="${key}"
      aria-pressed="${selected}"
    >
      <span class="option-card__check" aria-hidden="true">${selected ? icon("Check", 12) : ""}</span>
      <span class="option-card__text">
        <strong>${esc(title)}</strong>
        <span>${esc(body)}</span>
      </span>
    </button>`;

  return `
    <div class="onboarding__step-head">
      <span class="mono">STEP 05 / 05</span>
      <h2>确认信息与数据保存</h2>
      <p>确认后会按这些非敏感偏好生成一份演示计划。你可以在计划页进一步调整。</p>
    </div>

    <div class="confirm-summary">
      ${confirmedSummary()
        .map(
          (item) => `
        <div>
          <span>${esc(item.label)}</span>
          <strong>${esc(item.value || "未填写")}</strong>
        </div>`,
        )
        .join("")}
    </div>

    <fieldset class="onboarding-fieldset">
      <legend>数据保存选择</legend>
      ${saveOption(
        state.savePreferences,
        "yes",
        "保存计划与非敏感偏好（推荐）",
        "仅保存部位、目标、时间与器材，便于下次调整。筛查答案仍不保存。",
      )}
      ${saveOption(
        !state.savePreferences,
        "no",
        "仅保存当前计划",
        "计划仍保存在本设备，但不保留用于重新匹配的偏好。",
      )}
    </fieldset>

    <div class="privacy-note">
      ${icon("ShieldCheck", 17)}
      <p>
        筛查答案只在当前会话内使用，刷新页面即丢失。本站不保存身体照片、详细病史或其他不必要信息。
        当前设备上的计划与记录可在“活动记录”中删除或导出。
      </p>
    </div>
    ${FieldError("plan-error", state.errors.plan)}`;
}

const STEP_RENDERERS = [stepOne, stepTwo, stepThree, stepFour, stepFive];

/* --------------------------------------------------------------- branches */

function haltMarkup(safety) {
  return `
    <div class="container onboarding-result">
      <div class="halt-card">
        <div class="halt-card__icon" aria-hidden="true">${icon("ShieldAlert", 24)}</div>
        <span class="eyebrow">SAFETY / 已停止生成计划</span>
        <h1>${esc(safety.title)}</h1>
        <p>${esc(safety.message)}</p>
        <div class="halt-card__reasons">
          <h2>你报告的情况</h2>
          <ul>${safety.reasons.map((reason) => `<li>${esc(reason)}</li>`).join("")}</ul>
        </div>
        <div class="halt-card__action">
          ${icon("AlertTriangle", 17)}
          <p>${esc(safety.action)}</p>
        </div>
        ${DemoNotice()}
        <p class="halt-card__note">
          风险分支没有“生成跟练计划”或“直接开始”的按钮。若你填错了答案，可以返回修改筛查项后再继续；
          但不应为了获得计划而隐瞒症状。
        </p>
        <div class="halt-card__buttons">
          <button type="button" class="btn btn--secondary" data-back-to-screening>
            ${icon("RotateCcw", 16)}返回修改筛查回答
          </button>
          <a class="btn btn--primary" href="library.html">
            阅读安全相关知识${icon("ArrowRight", 16)}
          </a>
        </div>
      </div>
    </div>`;
}

function planMarkup(match, preferences) {
  const program = match.program;
  const programExercises = program.exerciseIds.map((id) => exerciseById(id)).filter(Boolean);

  return `
    <div class="container onboarding-result">
      <div class="result-head">
        <div class="result-head__icon" aria-hidden="true">${icon("ClipboardCheck", 24)}</div>
        <span class="eyebrow">MATCH / 演示计划</span>
        <h1>根据你的时间、器材和目标，匹配到这份练习</h1>
        <p>
          这是演示计划，不是专业处方。匹配只依据你填写的非敏感偏好，不使用筛查答案进行自动加量。
        </p>
        ${ReviewBadge("演示计划 · 待专业审核")}
      </div>

      ${
        pendingExercise
          ? `<div class="pending-banner">
               ${icon("Check", 16)}
               <p>已保留你从练习详情页选择的「${esc(pendingExercise.title)}」。匹配时优先包含这个练习的课程。</p>
             </div>`
          : ""
      }

      <div class="result-plan">
        <div class="result-plan__main">
          <div class="result-plan__meta">
            ${Badge("演示计划", "green")}
            <span>${esc(program.regionIds.map(regionName).join(" · "))}</span>
            <span>约 ${match.durationMinutes} 分钟</span>
            <span>${esc(program.equipment.join(" / "))}</span>
          </div>
          <h2>${esc(program.title)}</h2>
          <p>${esc(program.summary)}</p>
          <div class="result-plan__reasons">
            <h3>为什么匹配</h3>
            <ul>${match.reasons.map((reason) => `<li>${esc(reason)}</li>`).join("")}</ul>
          </div>
          <div class="result-plan__exercises">
            ${programExercises
              .map(
                (exercise) => `
              <div class="result-plan__exercise">
                <span>${esc(exercise.title)}</span>
                <span>${exerciseDuration(exercise)} 分钟 · ${esc(exercise.goals.join(" / "))}</span>
              </div>`,
              )
              .join("")}
          </div>
          <div class="result-plan__actions">
            <button type="button" class="btn btn--primary btn--lg" data-use-plan>
              使用这个计划${icon("ArrowRight", 17)}
            </button>
            <button type="button" class="btn btn--secondary btn--lg" data-reset-plan>
              ${icon("RotateCcw", 16)}重新调整
            </button>
          </div>
        </div>
        <div class="result-plan__side">
          <h3>匹配条件</h3>
          <dl>
            ${confirmedSummary()
              .map(
                (item) => `
              <div>
                <dt>${esc(item.label)}</dt>
                <dd>${esc(item.value || "未填写")}</dd>
              </div>`,
              )
              .join("")}
          </dl>
          <div class="result-plan__privacy">
            ${icon("ShieldCheck", 15)}
            <p>筛查答案只保留在当前会话，不写入本地长期存储。</p>
          </div>
        </div>
      </div>

      ${DemoNotice()}
      <div class="result-foot">
        <a class="inline-link" href="exercises.html">先看看其他练习${icon("ArrowRight", 14)}</a>
        <a class="inline-link" href="library.html?tab=ask">不确定是否适合？问知识${icon("ArrowRight", 14)}</a>
      </div>
    </div>`;
}

function wizardMarkup() {
  const isHalt = positiveFlags().length > 0;
  const step = state.step;

  return `
    <div class="container onboarding">
      <div class="onboarding__intro">
        <span class="eyebrow">GUIDED SETUP / 约 2 分钟</span>
        <h1>先了解你的目标，再生成演示计划</h1>
        <p>
          问卷只收集匹配练习所需的信息：部位、目标、情境、时间、器材与必要安全筛查。
          不要求上传身体照片，也不要求填写身份信息。
        </p>
        <div class="onboarding__intro-badges">
          ${Badge(`${icon("ShieldCheck", 13)}筛查答案不长期保存`, "green")}
          ${Badge("演示筛查 · 待专业审核", "warm")}
        </div>
        ${
          pendingExercise
            ? `<div class="pending-banner">
                 ${icon("Check", 16)}
                 <p>已保留「${esc(pendingExercise.title)}」的选择。完成问卷后会优先匹配包含这个练习的课程。</p>
               </div>`
            : ""
        }
      </div>

      <div class="onboarding__progress">
        <div class="onboarding__progress-bar" aria-hidden="true">
          <span style="transform: scaleX(${step / 5})"></span>
        </div>
        <ol>
          ${STEP_LABELS.map(
            (label, index) => `
            <li
              class="${index + 1 === step ? "is-current" : index + 1 < step ? "is-done" : ""}"
              ${index + 1 === step ? 'aria-current="step"' : ""}
            >
              <span>${index + 1 < step ? icon("Check", 12) : index + 1}</span>
              ${esc(label)}
            </li>`,
          ).join("")}
        </ol>
      </div>

      <div class="onboarding__card">
        <div class="onboarding__step">${STEP_RENDERERS[step - 1]()}</div>

        <div class="onboarding__nav">
          <button type="button" class="btn btn--secondary" data-prev ${step === 1 ? "disabled" : ""}>
            ${icon("ArrowLeft", 16)}上一步
          </button>
          <div class="onboarding__nav-right">
            <span class="onboarding__nav-hint">
              ${step === 3 && isHalt ? "继续将结束问卷，不生成计划" : `第 ${step} / 5 步`}
            </span>
            ${
              step < 5
                ? `<button type="button" class="btn btn--primary" data-next>
                     ${step === 3 && isHalt ? "结束问卷" : "下一步"}${icon("ArrowRight", 16)}
                   </button>`
                : `<button type="button" class="btn btn--primary btn--lg" data-generate>
                     ${icon("ClipboardCheck", 17)}生成演示计划
                   </button>`
            }
          </div>
        </div>
      </div>

      <div class="onboarding__foot">
        ${DemoNotice({ compact: true })}
        <p>第一次使用？问卷结果只用于演示匹配。没有专业审核前，所有计划都称为“演示计划”。</p>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------ mount */

function mount() {
  startPage("plan");
  setTitle("开始了解");

  const main = document.getElementById("main");

  function render() {
    const result = state.result;
    if (result && result.type === "halt") {
      main.innerHTML = `<div class="page onboarding-page">${haltMarkup(result.safety)}</div>`;
      bind();
      return;
    }
    if (result && result.type === "plan") {
      main.innerHTML = `<div class="page onboarding-page">${planMarkup(result.match, result.preferences)}</div>`;
      bind();
      return;
    }
    main.innerHTML = `<div class="page onboarding-page">${wizardMarkup()}</div>`;
    bind();
  }

  function goNext() {
    if (state.step === 3 && positiveFlags().length > 0) {
      state.result = { type: "halt", safety: evaluateSafety(convertScreening()) };
      render();
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    if (!validateStep(state.step)) {
      render();
      return;
    }
    state.step = Math.min(5, state.step + 1);
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function generatePlan() {
    if (!validateStep(4)) {
      state.step = 4;
      render();
      return;
    }
    const safety = evaluateSafety(convertScreening());
    if (safety.level === "halt") {
      state.result = { type: "halt", safety };
      render();
      return;
    }

    const input = {
      regionIds: state.regionIds,
      goals: state.goals,
      minutes: state.minutes,
      equipment: state.equipment,
    };
    let matches = matchPrograms(programs, input, exercises);

    if (pendingExercise) {
      const preferred = matches.filter((item) => item.program.exerciseIds.includes(pendingExercise.id));
      if (preferred.length > 0) matches = preferred;
    }

    const match = matches[0];
    if (!match) {
      state.errors = { plan: "没有找到匹配的演示计划。请调整时间或器材后重试。" };
      render();
      return;
    }

    const preferences = buildPreferences();
    preferences.programId = match.program.id;
    state.result = { type: "plan", match, preferences };
    state.errors = {};
    render();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function usePlan() {
    const result = state.result;
    if (!result || result.type !== "plan") return;
    planService.save(
      result.match.program.id,
      "onboarding",
      state.savePreferences ? result.preferences : null,
    );
    if (state.savePreferences) preferencesService.save(result.preferences);
    else preferencesService.clear();
    pendingExerciseService.clear();
    window.location.href = "plan.html";
  }

  function bind() {
    const card = main.querySelector(".onboarding__card");
    const result = state.result;

    if (result && result.type === "halt") {
      main.querySelector("[data-back-to-screening]")?.addEventListener("click", () => {
        state.result = null;
        state.step = 3;
        render();
      });
      return;
    }

    if (result && result.type === "plan") {
      main.querySelector("[data-use-plan]")?.addEventListener("click", usePlan);
      main.querySelector("[data-reset-plan]")?.addEventListener("click", () => {
        state.result = null;
        state.step = 1;
        state.errors = {};
        render();
      });
      return;
    }

    if (!card) return;

    card.addEventListener("click", (event) => {
      const target = event.target;

      const region = target.closest("[data-region]");
      if (region) {
        state.regionIds = [region.dataset.region];
        state.errors = {};
        render();
        return;
      }

      const goal = target.closest("[data-goal]");
      if (goal) {
        const id = goal.dataset.goal;
        state.goals = state.goals.includes(id)
          ? state.goals.filter((item) => item !== id)
          : [...state.goals, id];
        state.errors = {};
        render();
        return;
      }

      const context = target.closest("[data-context]");
      if (context) {
        const id = context.dataset.context;
        state.contexts = state.contexts.includes(id)
          ? state.contexts.filter((item) => item !== id)
          : [...state.contexts, id];
        state.errors = {};
        render();
        return;
      }

      const screen = target.closest("[data-screen]");
      if (screen) {
        state.screening[screen.dataset.screen] = screen.dataset.value === "yes";
        state.errors = {};
        render();
        return;
      }

      const minutes = target.closest("[data-minutes]");
      if (minutes) {
        state.minutes = Number(minutes.dataset.minutes);
        render();
        return;
      }

      const equipment = target.closest("[data-equipment]");
      if (equipment) {
        const id = equipment.dataset.equipment;
        state.equipment = state.equipment.includes(id)
          ? state.equipment.filter((item) => item !== id)
          : [...state.equipment, id];
        state.errors = {};
        render();
        return;
      }

      const save = target.closest("[data-save]");
      if (save) {
        state.savePreferences = save.dataset.save === "yes";
        render();
        return;
      }

      if (target.closest("[data-prev]")) {
        state.step = Math.max(1, state.step - 1);
        state.errors = {};
        render();
        window.scrollTo({ top: 0, behavior: "auto" });
        return;
      }

      if (target.closest("[data-next]")) {
        goNext();
        return;
      }

      if (target.closest("[data-generate]")) generatePlan();
    });
  }

  render();
}

// `matchPrograms` takes the full exercise catalogue; import it once here so the
// wizard body stays readable.
mount();

  __M["pages/onboarding"] = {};
})();
