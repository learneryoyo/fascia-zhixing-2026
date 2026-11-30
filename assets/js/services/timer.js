/* services/timer —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const createTimer = () => ({
  status: "idle",
  startedAt: null,
  accumulatedMs: 0
});
const startTimer = (state, now) => {
  if (state.status === "running") return state;
  if (state.status === "finished") return createTimer();
  return { ...state, status: "running", startedAt: now };
};
const pauseTimer = (state, now) => {
  if (state.status !== "running" || state.startedAt === null) return state;
  return {
    status: "paused",
    startedAt: null,
    accumulatedMs: state.accumulatedMs + Math.max(0, now - state.startedAt)
  };
};
const resumeTimer = (state, now) => state.status === "paused" ? startTimer(state, now) : state;
const finishTimer = (state, now) => {
  const accumulated = state.status === "running" && state.startedAt !== null ? state.accumulatedMs + Math.max(0, now - state.startedAt) : state.accumulatedMs;
  return { status: "finished", startedAt: null, accumulatedMs: accumulated };
};
const elapsedMs = (state, now) => {
  if (state.status === "running" && state.startedAt !== null) {
    return state.accumulatedMs + Math.max(0, now - state.startedAt);
  }
  return state.accumulatedMs;
};
const formatDuration = (totalSeconds) => {
  const seconds = Math.max(0, Math.floor(totalSeconds));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
};
const recoverTimer = (raw) => {
  if (!raw || typeof raw !== "object") return createTimer();
  const value = raw;
  const status = ["idle", "running", "paused", "finished"].includes(value.status) ? value.status : "idle";
  const accumulatedMs = typeof value.accumulatedMs === "number" && Number.isFinite(value.accumulatedMs) ? Math.max(0, value.accumulatedMs) : 0;
  const startedAt = typeof value.startedAt === "number" && Number.isFinite(value.startedAt) ? value.startedAt : null;
  return { status, startedAt: status === "running" ? startedAt : null, accumulatedMs };
};

  __M["services/timer"] = { createTimer, elapsedMs, finishTimer, formatDuration, pauseTimer, recoverTimer, resumeTimer, startTimer };
})();
