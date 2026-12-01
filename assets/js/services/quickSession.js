/* 课间速动：只组装完整的现有无器械动作。 */
(function () {
  const { exercises } = __M["data/exercises"];
  const regions = { "shoulder-neck": "肩颈", "chest-back": "胸背", hip: "髋部" };
  const secondsOf = (exercise) => exercise.steps.reduce((sum, step) => sum + step.seconds, 0);
  const durationLabel = (seconds) => `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;
  function buildQuickSession(minutes, regionId, catalogue = exercises) {
    const budget = Number(minutes) * 60;
    const eligible = catalogue.filter(e => regions[regionId] && e.regionIds.includes(regionId) && e.equipment.length === 1 && e.equipment[0] === "无器械");
    if (!Number.isFinite(budget) || budget <= 0 || !eligible.length) return { exercises: [], totalSeconds: 0, exceedsTarget: false };
    const selected = [];
    let totalSeconds = 0;
    for (const exercise of eligible) {
      if (totalSeconds + secondsOf(exercise) > budget) break;
      selected.push(exercise);
      totalSeconds += secondsOf(exercise);
    }
    if (!selected.length) {
      const shortest = eligible.reduce((a, b) => secondsOf(a) <= secondsOf(b) ? a : b);
      selected.push(shortest);
      totalSeconds = secondsOf(shortest);
    }
    return { exercises: selected, totalSeconds, exceedsTarget: totalSeconds > budget };
  }
  __M["services/quickSession"] = { buildQuickSession, durationLabel, regions };
})();
