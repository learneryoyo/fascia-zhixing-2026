/* data/programs —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const programs = [
  {
    id: "prog-desk-reset",
    title: "\u4E45\u5750\u95F4\u9699 \xB7 \u80A9\u9888\u4E0E\u80F8\u80CC",
    summary: "\u5728\u4E0D\u6362\u8863\u670D\u3001\u4E0D\u7528\u5668\u68B0\u7684\u60C5\u51B5\u4E0B\uFF0C\u7528 14 \u5206\u949F\u6253\u65AD\u4E45\u5750\uFF0C\u8BA9\u80A9\u9888\u4E0E\u80F8\u80CC\u91CD\u65B0\u6D3B\u52A8\u3002",
    goal: "\u7F13\u89E3\u4E45\u5750\u540E\u7684\u50F5\u786C\u611F",
    regionIds: ["shoulder-neck", "chest-back"],
    exerciseIds: ["ex-neck-nod", "ex-shoulder-roll", "ex-thoracic-rotation", "ex-doorway-chest"],
    durationMinutes: 14,
    equipment: ["\u65E0\u5668\u68B0", "\u95E8\u6846"],
    reasons: ["\u8986\u76D6\u80A9\u9888\u4E0E\u80F8\u80CC\u4E24\u4E2A\u90E8\u4F4D", "\u5305\u542B\u5750\u59FF\u4E0E\u95E8\u6846\u52A8\u4F5C\uFF0C\u53EF\u5728\u529E\u516C\u5BA4\u5B8C\u6210", "\u52A8\u4F5C\u5E45\u5EA6\u5C0F\uFF0C\u5BB9\u6613\u5728\u65F6\u95F4\u788E\u7247\u4E2D\u575A\u6301"]
  },
  {
    id: "prog-hip-start",
    title: "\u8BA4\u8BC6\u9ACB\u90E8 \xB7 \u57FA\u7840\u6D3B\u52A8",
    summary: "\u4ECE\u9ACB\u94F0\u94FE\u5230\u65CB\u8F6C\u4E0E\u7A33\u5B9A\uFF0C\u7528\u7EA6 17 \u5206\u949F\u5EFA\u7ACB\u5BF9\u9ACB\u90E8\u7684\u52A8\u4F5C\u7406\u89E3\u3002",
    goal: "\u5B66\u4E60\u9ACB\u90E8\u7684\u57FA\u7840\u6D3B\u52A8",
    regionIds: ["hip"],
    exerciseIds: ["ex-hip-hinge", "ex-hip-90-90", "ex-side-lying-leg"],
    durationMinutes: 17,
    equipment: ["\u57AB\u5B50"],
    reasons: ["\u5148\u5B66\u9ACB\u94F0\u94FE\uFF0C\u518D\u8FDB\u5165\u65CB\u8F6C\u4E0E\u4FA7\u5367\u7A33\u5B9A", "\u517C\u987E\u52A8\u4F5C\u5B66\u4E60\u4E0E\u5355\u817F\u7A33\u5B9A", "\u9002\u5408\u4E45\u5750\u540E\u6062\u590D\u9ACB\u90E8\u6D3B\u52A8"]
  },
  {
    id: "prog-shoulder-gentle",
    title: "\u80A9\u9888\u4E13\u6CE8 \xB7 \u6E29\u548C\u6D3B\u52A8",
    summary: "\u7ED9\u80A9\u9888\u4E00\u6BB5\u5B89\u9759\u7684 13 \u5206\u949F\uFF0C\u7528\u5750\u59FF\u4E0E\u9760\u5899\u52A8\u4F5C\u51CF\u5C11\u6301\u7EED\u7528\u529B\u7684\u611F\u89C9\u3002",
    goal: "\u653E\u677E\u80A9\u9888\u5E76\u589E\u52A0\u6D3B\u52A8\u53D8\u5316",
    regionIds: ["shoulder-neck"],
    exerciseIds: ["ex-neck-nod", "ex-shoulder-roll", "ex-wall-angel"],
    durationMinutes: 13,
    equipment: ["\u5899\u9762"],
    reasons: ["\u4EE5\u6E29\u548C\u5E45\u5EA6\u4E3A\u4E3B", "\u5305\u542B\u9760\u5899\u53CD\u9988\uFF0C\u4FBF\u4E8E\u63A7\u5236\u4EE3\u507F", "\u9002\u5408\u5728\u4E0B\u5348\u7D27\u5F20\u611F\u660E\u663E\u65F6\u4F7F\u7528"]
  },
  {
    id: "prog-back-mobility",
    title: "\u80F8\u80CC\u8212\u5C55 \xB7 \u65CB\u8F6C\u4E0E\u547C\u5438",
    summary: "\u7528\u7EA6 12 \u5206\u949F\u5728\u80F8\u80CC\u533A\u57DF\u7EC3\u4E60\u65CB\u8F6C\u3001\u810A\u67F1\u6D3B\u52A8\u4E0E\u80F8\u524D\u4F38\u5C55\u3002",
    goal: "\u589E\u52A0\u80F8\u80CC\u6D3B\u52A8\u53D8\u5316",
    regionIds: ["chest-back"],
    exerciseIds: ["ex-thoracic-rotation", "ex-doorway-chest", "ex-cat-cow"],
    durationMinutes: 12,
    equipment: ["\u95E8\u6846", "\u57AB\u5B50"],
    reasons: ["\u8986\u76D6\u80F8\u690E\u65CB\u8F6C\u3001\u80F8\u524D\u4E0E\u810A\u67F1\u6D3B\u52A8", "\u52A8\u4F5C\u4E4B\u95F4\u53EF\u4EE5\u6682\u505C\uFF0C\u9002\u5408\u5206\u6BB5\u5B8C\u6210", "\u4E0D\u8FFD\u6C42\u5E45\u5EA6\uFF0C\u5173\u6CE8\u547C\u5438\u4E0E\u8212\u9002\u5EA6"]
  }
];
const programById = (id) => programs.find((p) => p.id === id);
const programDuration = (program, exercises) => {
  const totalSeconds = program.exerciseIds.reduce((sum, id) => {
    const exercise = exercises.find((e) => e.id === id);
    return sum + (exercise ? exercise.steps.reduce((s, step) => s + step.seconds, 0) : 0);
  }, 0);
  return Math.max(1, Math.round(totalSeconds / 60));
};

  __M["data/programs"] = { programById, programDuration, programs };
})();
