/* services/planMatch —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { exercises: allExercises } = __M["data/exercises"];

const durationOf = (program, exercises) => {
  const seconds = program.exerciseIds.reduce((sum, id) => {
    const exercise = exercises.find((item) => item.id === id);
    return sum + (exercise ? exercise.steps.reduce((s, step) => s + step.seconds, 0) : 0);
  }, 0);
  return Math.max(1, Math.round(seconds / 60));
};
const matchPrograms = (programs, input, exercises = allExercises) => {
  const normalizedEquipment = input.equipment.length > 0 ? input.equipment : ["\u65E0\u5668\u68B0"];
  return programs.map((program) => {
    const regionHits = program.regionIds.filter((region) => input.regionIds.includes(region));
    const exerciseGoals = new Set(
      program.exerciseIds.flatMap((id) => exercises.find((exercise) => exercise.id === id)?.goals ?? [])
    );
    const goalHits = input.goals.filter((goal) => exerciseGoals.has(goal));
    const durationMinutes = durationOf(program, exercises);
    const equipmentMissing = program.equipment.filter((item) => !normalizedEquipment.includes(item));
    const timeFits = durationMinutes <= input.minutes;
    let score = regionHits.length * 20 + goalHits.length * 6;
    score += timeFits ? 15 : -Math.min(40, (durationMinutes - input.minutes) * 4);
    score += equipmentMissing.length === 0 ? 10 : -equipmentMissing.length * 12;
    if (regionHits.length === 0) score -= 80;
    const reasons = [];
    if (regionHits.length > 0) {
      reasons.push(`\u8986\u76D6\u4F60\u9009\u62E9\u7684\u90E8\u4F4D\uFF1A${regionHits.map((id) => id === "shoulder-neck" ? "\u80A9\u9888" : id === "chest-back" ? "\u80F8\u80CC" : "\u9ACB\u90E8").join("\u3001")}`);
    }
    if (goalHits.length > 0) reasons.push(`\u5305\u542B\u4F60\u5173\u6CE8\u7684\u76EE\u6807\uFF1A${goalHits.join("\u3001")}`);
    reasons.push(
      timeFits ? `\u8BFE\u7A0B\u7EA6 ${durationMinutes} \u5206\u949F\uFF0C\u5728\u4F60\u7684\u53EF\u7528\u65F6\u95F4\u5185` : `\u8BFE\u7A0B\u7EA6 ${durationMinutes} \u5206\u949F\uFF0C\u7565\u957F\u4E8E\u4F60\u586B\u5199\u7684\u65F6\u95F4`
    );
    reasons.push(
      equipmentMissing.length === 0 ? "\u5668\u6750\u8981\u6C42\u4E0E\u4F60\u53EF\u7528\u7684\u6761\u4EF6\u4E00\u81F4" : `\u9700\u8981\u989D\u5916\u5668\u6750\uFF1A${equipmentMissing.join("\u3001")}`
    );
    reasons.push("\u8FD9\u662F\u6F14\u793A\u5339\u914D\u89C4\u5219\uFF0C\u672A\u7ECF\u8FC7\u4E13\u4E1A\u5BA1\u6838");
    return { program, score, reasons, durationMinutes, equipmentMissing };
  }).sort((a, b) => b.score - a.score || a.durationMinutes - b.durationMinutes);
};
const bestProgram = (programs, input, exercises = allExercises) => {
  const matches = matchPrograms(programs, input, exercises);
  return matches[0] ?? null;
};

  __M["services/planMatch"] = { bestProgram, matchPrograms };
})();
