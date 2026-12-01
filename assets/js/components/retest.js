/* components/retest —— 共用 30 秒自我观察复测
 *
 * 首页与体态页共用同一套标记、计时与事件。
 * 页面只负责提供 subject：{ id, name, regionId, exercise }。
 * 计时使用 services/timer；暂停、跳过与“开始”都不会累计未运行时间。
 */
(function () {
  const { exerciseFigureMarkup } = __M["components/exercise-figure"];
  const { attr, esc } = __M["ui"];
  const { retestAfter, retestBefore, retestForRegion } = __M["data/posture"];
  const {
    createTimer,
    elapsedMs,
    finishTimer,
    formatDuration,
    pauseTimer,
    resumeTimer,
    startTimer,
  } = __M["services/timer"];

  const DURATION = 30;

  const RESULT_COPY = {
    easier:
      "这次动作后感觉更顺畅。单次观察不能判断病因，也不代表组织被永久改变；可以隔一天用同一动作再比较。",
    same: "与开始前差不多。单次观察不能判断病因；可以换个时间，或换一个更小的动作再试。",
    harder:
      "这次更吃力，先停止，不建议加量。若伴麻木、无力、眩晕或症状持续加重，请联系当地医务人员。单次观察不能判断病因。",
  };

  function initialState() {
    return {
      before: "",
      after: "",
      phase: "idle",
      timer: createTimer(),
      tick: null,
      remaining: DURATION,
    };
  }

  function normalizeSubject(subject) {
    const exercise = subject?.exercise || null;
    return {
      id: subject?.id || "",
      name: subject?.name || "",
      regionId: subject?.regionId || "shoulder-neck",
      exercise,
    };
  }

  function choiceButtons(items, group, current) {
    return items
      .map(
        (item) => `
      <button
        type="button"
        class="retest__choice${current === item.id ? " is-active" : ""}"
        data-retest-choice="${attr(group)}"
        data-value="${attr(item.id)}"
        aria-pressed="${current === item.id}"
      >${esc(item.label)}</button>`,
      )
      .join("");
  }

  function resultMarkup(state, subject) {
    if (!state.after) {
      return `<p class="retest__result" data-retest-result aria-live="polite">选一个复测感受。页面只做记录，不判断病因。</p>`;
    }
    const canContinue = state.after === "easier" || state.after === "same";
    return `<div data-retest-result aria-live="polite"><p class="retest__result">${esc(RESULT_COPY[state.after] || RESULT_COPY.same)}</p>
      ${canContinue ? `<a class="btn btn--primary" href="practice.html?quick=1&minutes=3&region=${attr(subject.regionId)}">用这个部位开始课间活动</a><p>进入后显示完整动作实际时长，并逐项筛查。复测结果未保存。</p>` : `<p>出现麻木、无力、眩晕、胸痛或症状持续加重时，请停止并寻求专业建议。</p>`}</div>`;
  }

  function retestMarkup(subject, state) {
    const metric = retestForRegion(subject.regionId);
    const exercise = subject.exercise;
    const figure = exercise
      ? exerciseFigureMarkup({ exercise, className: "retest__image" }).replace(
          'loading="lazy"',
          'loading="eager"',
        )
      : "";
    const isRunning = state.phase === "running";
    const isPaused = state.phase === "paused";

    return `
      <div class="retest__grid" data-retest-body>
        <div class="retest__figure">
          <div class="retest__media">${figure}</div>
          <p class="retest__media-note">AI 姿势参考 · 整体姿势示意，待专业动作审核</p>
          <p class="retest__exercise">${esc(exercise?.title || "待选练习")}</p>
          <p class="retest__exercise-note">${esc(exercise?.summary || "该体态暂未关联练习。")}</p>
        </div>

        <div class="retest__flow">
          <div class="retest__step">
            <span class="retest__step-num">01</span>
            <div>
              <h3>先记下现在的感觉</h3>
              <p class="retest__prompt">${esc(metric.prompt)}</p>
              <div class="retest__choices" role="group" aria-label="开始前的感受">
                ${choiceButtons(retestBefore, "before", state.before)}
              </div>
            </div>
          </div>

          <div class="retest__step">
            <span class="retest__step-num">02</span>
            <div>
              <h3>做 ${DURATION} 秒，再停下比较</h3>
              <div class="retest__timer">
                <output class="retest__clock" data-retest-clock aria-live="off">${formatDuration(
                  state.remaining,
                )}</output>
                <div class="retest__track" aria-hidden="true"><span data-retest-bar style="width:${
                  ((DURATION - state.remaining) / DURATION) * 100
                }%"></span></div>
                <div class="retest__timer-actions">
                  <button type="button" class="btn btn--primary btn--sm" data-retest-toggle>
                    ${isRunning ? "暂停" : isPaused ? "继续" : `开始 ${DURATION} 秒`}
                  </button>
                  <button type="button" class="btn btn--secondary btn--sm" data-retest-skip>跳过</button>
                </div>
              </div>
              <ul class="retest__stop-list">
                ${(exercise?.stopConditions || ["出现麻木、无力、眩晕或症状持续加重时停止"])
                  .map((item) => `<li>${esc(item)}</li>`)
                  .join("")}
              </ul>
            </div>
          </div>

          <div class="retest__step">
            <span class="retest__step-num">03</span>
            <div>
              <h3>再比较一次</h3>
              <div class="retest__choices" role="group" aria-label="复测后的感受">
                ${choiceButtons(retestAfter, "after", state.after)}
              </div>
              ${resultMarkup(state, subject)}
            </div>
          </div>
        </div>
      </div>`;
  }

  function createRetest({ root, subject, onStateChange }) {
    if (!root) return { destroy() {}, setSubject() {}, reset() {} };

    let current = normalizeSubject(subject);
    let state = initialState();
    let destroyed = false;

    const paint = () => {
      if (destroyed) return;
      root.innerHTML = retestMarkup(current, state);
      onStateChange?.(state);
    };

    const stopTicker = () => {
      if (state.tick !== null) {
        window.clearInterval(state.tick);
        state.tick = null;
      }
    };

    const updateTimerDom = () => {
      const clock = root.querySelector("[data-retest-clock]");
      const bar = root.querySelector("[data-retest-bar]");
      const toggle = root.querySelector("[data-retest-toggle]");
      if (clock) clock.textContent = formatDuration(state.remaining);
      if (bar && bar.style) {
        bar.style.width = `${((DURATION - state.remaining) / DURATION) * 100}%`;
      }
      if (toggle) {
        toggle.textContent =
          state.phase === "running" ? "暂停" : state.phase === "paused" ? "继续" : `开始 ${DURATION} 秒`;
      }
    };

    const finishCountdown = () => {
      stopTicker();
      state.phase = "finished";
      state.remaining = 0;
      state.timer = finishTimer(state.timer, Date.now());
      updateTimerDom();
      onStateChange?.(state);
    };

    const startCountdown = () => {
      stopTicker();
      const now = Date.now();
      state.timer =
        state.phase === "paused"
          ? resumeTimer(state.timer, now)
          : startTimer(state.phase === "finished" ? createTimer() : state.timer, now);
      if (state.phase === "finished") state.remaining = DURATION;
      state.phase = "running";
      updateTimerDom();
      state.tick = window.setInterval(() => {
        const elapsed = elapsedMs(state.timer, Date.now());
        state.remaining = Math.max(0, DURATION - elapsed / 1000);
        if (state.remaining <= 0) {
          finishCountdown();
          return;
        }
        updateTimerDom();
      }, 200);
    };

    const pauseCountdown = () => {
      stopTicker();
      state.timer = pauseTimer(state.timer, Date.now());
      state.phase = "paused";
      updateTimerDom();
    };

    const onClick = (event) => {
      const choice = event.target.closest("[data-retest-choice]");
      if (choice) {
        const group = choice.dataset.retestChoice;
        state[group] = choice.dataset.value;
        root.querySelectorAll(`[data-retest-choice="${group}"]`).forEach((button) => {
          const active = button.dataset.value === state[group];
          button.classList.toggle("is-active", active);
          button.setAttribute("aria-pressed", String(active));
        });
        if (group === "after") {
          const result = root.querySelector("[data-retest-result]");
          if (result) result.outerHTML = resultMarkup(state, current);
        }
        onStateChange?.(state);
        return;
      }

      if (event.target.closest("[data-retest-toggle]")) {
        if (state.phase === "running") pauseCountdown();
        else startCountdown();
        return;
      }

      if (event.target.closest("[data-retest-skip]")) finishCountdown();
    };

    root.addEventListener("click", onClick);
    paint();

    return {
      setSubject(next) {
        stopTicker();
        current = normalizeSubject(next);
        state = initialState();
        paint();
      },
      reset() {
        stopTicker();
        state = initialState();
        paint();
      },
      destroy() {
        destroyed = true;
        stopTicker();
        root.removeEventListener("click", onClick);
      },
    };
  }

  __M["components/retest"] = { createRetest, retestMarkup };
})();
