/* pages/exercise —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, query } = __M["page"];
  const { icon } = __M["icons"];
  const { exerciseFigureMarkup } = __M["components/exercise-figure"];
  const { sourceListMarkup } = __M["components/sources"];
  const { attr, esc } = __M["ui"];
  const { articles, regionName } = __M["data/index"];
  const { exerciseById, exerciseDuration } = __M["data/exercises"];
  const { programs } = __M["data/programs"];
  const { matchPrograms } = __M["services/planMatch"];
  const { bookmarkService, pendingExerciseService, planService } = __M["services/storage"];

/**
 * Exercise detail page.
 *
 * Full step-by-step breakdown with safety limits, plus "add to plan" which
 * routes through onboarding when no preferences exist yet.
 */

function notFoundMarkup() {
  return `
    <div class="page">
      <div class="container">
        <div class="empty-state">
          <div class="empty-state__icon" aria-hidden="true">${icon("AlertCircle", 22)}</div>
          <h3>没有找到这个练习</h3>
          <p>链接可能已失效，或练习尚未导入。可以回到练习中心继续浏览。</p>
          <div class="empty-state__action">
            <a class="btn btn--primary" href="exercises.html">${icon("ArrowLeft", 16)}返回练习中心</a>
          </div>
        </div>
      </div>
    </div>`;
}

function mount() {
  startPage("exercises");

  const exerciseId = query("id");
  const exercise = exerciseId ? exerciseById(exerciseId) : null;
  const main = document.getElementById("main");

  if (!exercise) {
    main.innerHTML = notFoundMarkup();
    return;
  }

  document.title = `${exercise.title} · 筋膜知行`;

  const duration = exerciseDuration(exercise);
  const relatedArticles = articles
    .filter((article) => article.exerciseIds.includes(exercise.id))
    .slice(0, 2);
  const regionNames = exercise.regionIds.map(regionName).join(" · ");
  const bookmarked = bookmarkService.hasExercise(exercise.id);

  main.innerHTML = `
    <div class="page exercise-detail-page">
      <div class="container">
        <nav class="breadcrumbs" aria-label="面包屑">
          <span><a href="exercises.html">练习中心</a></span>
          <span>
            <span class="breadcrumbs__sep">/</span>
            <a href="exercises.html?region=${attr(exercise.regionIds[0])}">${esc(regionNames)}</a>
          </span>
          <span>
            <span class="breadcrumbs__sep">/</span>
            <span aria-current="page">${esc(exercise.title)}</span>
          </span>
        </nav>

        <div class="exercise-detail">
          <div class="exercise-detail__media">
            <div class="exercise-detail__media-top">
              <span class="mono">${exercise.referenceImage ? "AI 整体姿势参考" : "STEP DEMO / 步骤示意"}</span>
              <span class="badge badge--outline">无视频素材</span>
            </div>
            <div class="exercise-detail__figure">
              ${exerciseFigureMarkup({ exercise, className: "exercise-figure--large" })}
            </div>
            <div class="exercise-detail__media-foot">
              ${icon("Info", 14)}
              <p>
                ${exercise.referenceImage
                  ? "图片由 AI 生成，用于观察整体姿势，尚未经过专业动作审核。它不是逐步教学或真人实拍；具体动作请配合下方文字步骤理解。"
                  : "当前使用自绘步骤示意与文字说明，尚未接入授权教学视频。"}
              </p>
            </div>
            <div class="exercise-detail__steps-preview">
              <span>${exercise.steps.length} 个步骤</span>
              <span>约 ${duration} 分钟</span>
              <span>${esc(exercise.equipment.join(" / "))}</span>
            </div>
          </div>

          <div class="exercise-detail__summary">
            <div class="exercise-detail__meta">
              <span>${esc(regionNames)}</span>
              <span aria-hidden="true">·</span>
              <span>${esc(exercise.goals.join(" / "))}</span>
            </div>
            <h1>${esc(exercise.title)}</h1>
            <p class="exercise-detail__lead">${esc(exercise.summary)}</p>
            <span class="review-badge">${icon("ShieldCheck", 13)}演示内容 · 动作与剂量待专业审核</span>

            <dl class="exercise-facts">
              <div><dt>${icon("Clock3", 15)} 时长</dt><dd>约 ${duration} 分钟</dd></div>
              <div><dt>${icon("Dumbbell", 15)} 步骤</dt><dd>${exercise.steps.length} 个</dd></div>
              <div><dt>${icon("Wrench", 15)} 器材</dt><dd>${esc(exercise.equipment.join(" / "))}</dd></div>
              <div><dt>${icon("MapPin", 15)} 部位</dt><dd>${esc(regionNames)}</dd></div>
            </dl>

            <div class="exercise-detail__actions">
              <button type="button" class="btn btn--primary btn--lg" data-add-plan>
                ${icon("Play", 17)}加入我的计划
              </button>
              <a href="#steps" class="btn btn--secondary btn--lg">查看练习步骤</a>
              <button type="button" data-bookmark-exercise
                      class="btn btn--ghost btn--lg${bookmarked ? " is-active" : ""}"
                      aria-pressed="${bookmarked}">
                ${icon("Bookmark", 17)}<span data-bookmark-label>${bookmarked ? "已收藏" : "收藏"}</span>
              </button>
            </div>

            <div data-plan-message></div>

            <div data-screening-hint></div>

            <div class="exercise-detail__reason">
              <span class="eyebrow">推荐原因</span>
              <p>${esc(exercise.recommendedReason)}</p>
            </div>
          </div>
        </div>

        <div class="exercise-detail__body">
          <section id="steps" class="exercise-section">
            <div class="exercise-section__head">
              <h2>动作步骤</h2>
              <span class="muted">建议时长合计约 ${duration} 分钟</span>
            </div>
            <ol class="step-list">
              ${exercise.steps
                .map(
                  (step, index) => `
                <li class="step-item">
                  <span class="step-item__index">${String(index + 1).padStart(2, "0")}</span>
                  <div class="step-item__content">
                    <div class="step-item__head">
                      <h3>${esc(step.title)}</h3>
                      <span class="step-item__time">${step.seconds} 秒</span>
                    </div>
                    <p>${esc(step.detail)}</p>
                    ${
                      step.alternative
                        ? `<p class="step-item__alt"><span>简化选项</span>${esc(step.alternative)}</p>`
                        : ""
                    }
                  </div>
                </li>`,
                )
                .join("")}
            </ol>
          </section>

          <div class="exercise-two-col">
            <section class="exercise-section">
              <h2>常见错误</h2>
              <ul class="bullet-list">
                ${exercise.commonMistakes.map((item) => `<li>${esc(item)}</li>`).join("")}
              </ul>
            </section>
            <section class="exercise-section">
              <h2>简化选项</h2>
              <ul class="bullet-list">
                ${exercise.simplifications.map((item) => `<li>${esc(item)}</li>`).join("")}
              </ul>
            </section>
          </div>

          <section class="exercise-section exercise-section--safety">
            <div class="safety-grid">
              <div class="safety-card">
                <div class="safety-card__head">${icon("AlertTriangle", 17)}<h2>适用限制</h2></div>
                <ul>${exercise.limitations.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
              </div>
              <div class="safety-card safety-card--stop">
                <div class="safety-card__head">${icon("ShieldAlert", 17)}<h2>停止条件</h2></div>
                <ul>${exercise.stopConditions.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
                <p>如出现以上情况，请停止练习并根据严重程度联系当地医疗服务。</p>
              </div>
            </div>
          </section>

          <section class="exercise-section">
            <h2>来源</h2>
            <p class="muted">
              练习动作与剂量为演示内容，待专业审核。以下书目尚未核验页码，不提供摘录或全文。
            </p>
            ${sourceListMarkup(exercise.sourceIds)}
          </section>

          ${
            relatedArticles.length
              ? `<section class="exercise-section">
                  <h2>关联知识</h2>
                  <div class="related-practice__list">
                    ${relatedArticles
                      .map(
                        (article) => `
                      <a class="related-practice__item" href="article.html?id=${attr(article.id)}">
                        <div>
                          <span class="mono">${esc(article.type)} · 约 ${article.readingMinutes} 分钟</span>
                          <h3>${esc(article.title)}</h3>
                          <p>${esc(article.summary)}</p>
                        </div>
                        ${icon("ArrowRight", 16)}
                      </a>`,
                      )
                      .join("")}
                  </div>
                </section>`
              : ""
          }

          <div class="exercise-detail__end">
            <div class="demo-notice">
              ${icon("Info", 16)}
              <p>原型中的知识与练习均为<strong>演示内容，待专业审核</strong>。不用于诊断，也不承诺疗效。</p>
            </div>
            <a class="btn btn--secondary btn--sm" href="exercises.html">${icon("ArrowLeft", 15)}返回练习中心</a>
          </div>
        </div>
      </div>
    </div>`;

  // ---- screening hint ----
  const paintScreening = () => {
    const plan = planService.get();
    const preferences = plan?.preferences ?? null;
    const host = main.querySelector("[data-screening-hint]");
    host.innerHTML =
      !preferences && !plan
        ? `<div class="exercise-detail__screening">
            ${icon("ShieldAlert", 16)}
            <p>
              你还没有完成引导问卷。点击“加入我的计划”会先进入问卷，并保留这个练习的选择；
              问卷包含必要安全筛查，详细筛查答案不会长期保存。
            </p>
          </div>`
        : "";
  };
  paintScreening();

  // ---- add to plan ----
  main.querySelector("[data-add-plan]")?.addEventListener("click", () => {
    const plan = planService.get();
    const preferences = plan?.preferences ?? null;
    const messageHost = main.querySelector("[data-plan-message]");

    if (!preferences && !plan) {
      pendingExerciseService.set(exercise.id);
      window.location.href = `onboarding.html?exercise=${encodeURIComponent(exercise.id)}`;
      return;
    }

    const currentProgram = plan ? programs.find((program) => program.id === plan.programId) : null;
    if (currentProgram?.exerciseIds.includes(exercise.id)) {
      messageHost.innerHTML = `
        <div class="plan-message plan-message--info" role="status">
          ${icon("Info", 16)}
          <div>
            <p>这个练习已包含在当前计划「${esc(currentProgram.title)}」中。</p>
            <a class="inline-link" href="plan.html">打开我的计划${icon("ArrowRight", 14)}</a>
          </div>
        </div>`;
      return;
    }

    const candidates = programs.filter((program) => program.exerciseIds.includes(exercise.id));
    if (!candidates.length) {
      messageHost.innerHTML = `
        <div class="plan-message plan-message--info" role="status">
          ${icon("Info", 16)}
          <div><p>当前演示计划中没有包含这个练习的课程，暂时无法加入。</p></div>
        </div>`;
      return;
    }

    const matchInput = preferences
      ? {
          regionIds: preferences.regionIds,
          goals: preferences.goals,
          minutes: preferences.minutes,
          equipment: preferences.equipment,
        }
      : {
          regionIds: exercise.regionIds,
          goals: exercise.goals,
          minutes: 20,
          equipment: exercise.equipment,
        };

    const matches = matchPrograms(candidates, matchInput);
    const chosen = matches[0]?.program ?? candidates[0];
    planService.save(chosen.id, "manual", preferences);

    messageHost.innerHTML = `
      <div class="plan-message plan-message--ok" role="status">
        ${icon("Check", 16)}
        <div>
          <p>已加入计划「${esc(chosen.title)}」。当前计划已切换到这个课程，可在“我的计划”中查看。</p>
          <a class="inline-link" href="plan.html">打开我的计划${icon("ArrowRight", 14)}</a>
        </div>
      </div>`;
    paintScreening();
  });

  // ---- bookmark ----
  main.querySelector("[data-bookmark-exercise]")?.addEventListener("click", (event) => {
    const button = event.currentTarget;
    const active = bookmarkService.toggleExercise(exercise.id);
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
    button.querySelector("[data-bookmark-label]").textContent = active ? "已收藏" : "收藏";
  });
}

mount();

  __M["pages/exercise"] = {};
})();
