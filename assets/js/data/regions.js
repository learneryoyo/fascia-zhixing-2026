/* data/regions —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const regions = [
  {
    id: "shoulder-neck",
    name: "\u80A9\u9888",
    shortName: "\u80A9\u9888",
    summary: "\u5934\u3001\u9888\u3001\u80A9\u80DB\u4E0E\u4E0A\u80F8\u5171\u540C\u5B8C\u6210\u7684\u533A\u57DF\u3002\u4E45\u5750\u4E0E\u4F4E\u5934\u65F6\uFF0C\u8FD9\u91CC\u6700\u5BB9\u6613\u6301\u7EED\u7528\u529B\u3002",
    intro: "\u80A9\u9888\u4E0D\u662F\u4E00\u4E2A\u5355\u72EC\u7684\u201C\u96F6\u4EF6\u201D\u3002\u5934\u7684\u4F4D\u7F6E\u3001\u80A9\u80DB\u7684\u6ED1\u52A8\u3001\u4E0A\u80F8\u7684\u6D3B\u52A8\u4F1A\u4E00\u8D77\u5F71\u54CD\u8FD9\u91CC\u7684\u611F\u53D7\u3002\u5148\u4ECE\u7ED3\u6784\u5F00\u59CB\u8BA4\u8BC6\uFF0C\u518D\u9009\u62E9\u6E29\u548C\u7684\u7EC3\u4E60\u3002",
    structureIds: ["st-upper-trap", "st-levator", "st-cervical-fascia"],
    articleIds: ["art-shoulder-afternoon", "art-what-is-fascia", "art-body-signals"],
    exerciseIds: ["ex-neck-nod", "ex-shoulder-roll", "ex-wall-angel"],
    color: "var(--warm)",
    colorSoft: "color-mix(in srgb, var(--warm) 22%, transparent)"
  },
  {
    id: "chest-back",
    name: "\u80F8\u80CC",
    shortName: "\u80F8\u80CC",
    summary: "\u80F8\u690E\u3001\u80F8\u5ED3\u4E0E\u80CC\u90E8\u7684\u6D3B\u52A8\u533A\u57DF\u3002\u547C\u5438\u3001\u5750\u59FF\u548C\u624B\u81C2\u52A8\u4F5C\u90FD\u4F1A\u6539\u53D8\u8FD9\u91CC\u7684\u53C2\u4E0E\u65B9\u5F0F\u3002",
    intro: "\u80F8\u80CC\u8FDE\u63A5\u9888\u80A9\u4E0E\u8170\u9ACB\u3002\u8FD9\u91CC\u7684\u6D3B\u52A8\u5E38\u5E38\u4E0D\u662F\u201C\u62C9\u4E00\u62C9\u80F8\u808C\u201D\u5C31\u80FD\u89E3\u51B3\uFF0C\u9700\u8981\u540C\u65F6\u7406\u89E3\u80F8\u690E\u65CB\u8F6C\u3001\u80A9\u80DB\u4F4D\u7F6E\u4E0E\u547C\u5438\u3002",
    structureIds: ["st-pec-major", "st-latissimus", "st-thoracolumbar-fascia"],
    articleIds: ["art-desk-back", "art-what-is-fascia", "art-pain-uncertainty"],
    exerciseIds: ["ex-thoracic-rotation", "ex-doorway-chest", "ex-cat-cow"],
    color: "var(--wx-tu)",
    colorSoft: "color-mix(in srgb, var(--wx-tu) 22%, transparent)"
  },
  {
    id: "hip",
    name: "\u9ACB\u90E8",
    shortName: "\u9ACB\u90E8",
    summary: "\u8FDE\u63A5\u8EAF\u5E72\u4E0E\u4E0B\u80A2\u7684\u533A\u57DF\u3002\u8D70\u8DEF\u3001\u5750\u4E0B\u3001\u8D77\u8EAB\u90FD\u4F9D\u8D56\u9ACB\u4E0E\u9AA8\u76C6\u7684\u534F\u540C\u3002",
    intro: "\u9ACB\u90E8\u6D3B\u52A8\u4E0D\u7B49\u4E8E\u628A\u817F\u63B0\u5F97\u5F88\u5F00\u3002\u66F4\u591A\u65F6\u5019\uFF0C\u5B83\u5173\u4E4E\u80FD\u5426\u5728\u9AA8\u76C6\u7A33\u5B9A\u7684\u524D\u63D0\u4E0B\u5B8C\u6210\u5C48\u66F2\u3001\u4F38\u5C55\u4E0E\u65CB\u8F6C\u3002",
    structureIds: ["st-glute-medius", "st-iliopsoas", "st-hip-joint"],
    articleIds: ["art-hip-basics", "art-what-is-fascia", "art-body-signals"],
    exerciseIds: ["ex-hip-hinge", "ex-hip-90-90", "ex-side-lying-leg"],
    color: "var(--primary)",
    colorSoft: "color-mix(in srgb, var(--primary) 24%, transparent)"
  }
];
const regionById = (id) => regions.find((region) => region.id === id);
const regionName = (id) => regionById(id)?.name ?? id;

  __M["data/regions"] = { regionById, regionName, regions };
})();
