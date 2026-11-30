/* data/maps-compare —— 三套地图对照：经筋、肌筋膜经线、经络
 *
 * 内容来源：
 *  - 《灵枢》经筋篇（《灵枢三家注》卷第七·经筋第十三）
 *  - Myers《解剖列车》第 3 版中文版；附录 3 的措辞，页码待核对
 *  - 《筋膜学》（原林等，2011）第 6、7 章；表 7-1 到 7-15 的数值一律不引用
 *
 * 本文件只做“哪一套能说到哪一步”的对照，不做逐条对号，也不给个人判断。
 */
(function () {
  const LOCATOR_JINGJIN = "卷第七·经筋第十三";

  const mapModels = [
    {
      id: "jingjin",
      name: "经筋",
      caption: "《灵枢·经筋》",
      summary: "古籍用“起、盛、结、联、上、终”描述筋的结聚。",
    },
    {
      id: "line",
      name: "肌筋膜经线",
      caption: "《解剖列车》第 3 版中文版",
      summary: "作者用“车站与轨道”描述肌肉与筋膜的连续拉力线。",
    },
    {
      id: "meridian",
      name: "经络",
      caption: "古代医籍；含《筋膜学》读法",
      summary: "古代经脉模型；《筋膜学》另提出筋膜支架的解释。",
    },
  ];

  /** 对照表：列是模型，行是“能说到哪一步”。 */
  const mapRows = [
    {
      key: "source",
      label: "出处",
      cells: {
        jingjin: "《灵枢·经筋》",
        line: "Myers，第 3 版中文版",
        meridian: "古代医籍；《筋膜学》原林等 2011",
      },
    },
    {
      key: "object",
      label: "描述的对象",
      cells: {
        jingjin: "筋的结聚",
        line: "肌肉与筋膜的连续拉力线",
        meridian: "古代模型；《筋膜学》读作筋膜支架汇集带",
      },
    },
    {
      key: "route",
      label: "怎样描述路线",
      cells: {
        jingjin: "起、盛、结、联、上、终",
        line: "车站与轨道，12 条线",
        meridian: "经脉循行",
      },
    },
    {
      key: "force",
      label: "是否讲力的传递",
      cells: { jingjin: "不讲", line: "讲", meridian: "不讲" },
    },
    {
      key: "organ",
      label: "是否入脏腑",
      cells: { jingjin: "不入脏腑", line: "不涉及", meridian: "涉及" },
    },
    {
      key: "evidence",
      label: "证据层级",
      cells: {
        jingjin: "古籍文本",
        line: "作者临床假说，自述尚未经科学验证",
        meridian: "形态学观察 + 动物实验 + 作者推测",
      },
    },
    {
      key: "can",
      label: "可以说",
      tone: "ok",
      cells: {
        jingjin: "古人这样描述筋",
        line: "这条线可作观察顺序",
        meridian: "形态上相似，并非已证明相同",
      },
    },
    {
      key: "cannot",
      label: "不能说",
      tone: "no",
      cells: {
        jingjin: "对应某块现代肌肉",
        line: "查出哪里堵住了",
        meridian: "经络已被科学证明",
      },
    },
  ];

  /**
   * 经线与经络的三级对应。
   * 措辞据《解剖列车》第 3 版附录 3；页码未核对前不写页码。
   */
  const mapCorrespondence = [
    {
      id: "high",
      label: "高度重合",
      note: "“重合”指路线走向接近，不等于解剖学上是同一结构；比较方法与容差仍以原书为准。",
      pairs: [
        "前表线 — 胃经",
        "后表线 — 膀胱经",
        "体侧线 — 胆经",
        "四条臂线 — 心包经、肺经、小肠经、三焦经",
      ],
    },
    {
      id: "partial",
      label: "部分重合",
      note: "只覆盖部分行程。没有覆盖的段落同样是信息，不能按“大致一样”处理。",
      pairs: ["前深线 — 肝经"],
    },
    {
      id: "loose",
      label: "有些牵强",
      note: "作者自己标为牵强，读者不宜把它当作对应关系使用。",
      pairs: ["螺旋线 — 胃经与膀胱经的组合"],
    },
  ];

  const correspondenceNote =
    "以上措辞据《解剖列车》第 3 版附录 3；页码待核对，本站不补造页码。";

  /** 《筋膜学》自己写下的限制，按原书措辞转述。 */
  const fasciologyLimits = [
    "重建经线与经典经线只是“形态上相似”，缺少公认的容差标准。",
    "可比对的只有 6 条经线，其余未纳入比较。",
    "任督“几乎完全重合”的结论，来自只取前后正中线的标记点。",
    "经络与靶器官的联系，作者写作“尚需更深入的实验证实”。",
  ];

  const fasciologyNote =
    "第 7 章表 7-1 到 7-15 的数值一律不引用；页面只写章节，不写页码。";

  /** 结构差别：是否跨身体中线。 */
  const mapStructure = {
    body: "经络不跨身体中线；螺旋线与功能线必须跨过中线，连接对侧。",
    note: "示意图只画两条线是否跨过一条竖线，不画人体，也不表示实际走行。",
  };

  /** 可以写 / 不能写。 */
  const mapWording = [
    {
      publishAs: "形态上相似，作者以此提出筋膜解释。",
      forbidAs: "经络就是筋膜。",
    },
    {
      publishAs: "经线是一套观察和训练顺序的假说。",
      forbidAs: "它能证明经络存在。",
    },
    {
      publishAs: "名称相近的“经筋”是另一套古籍模型。",
      forbidAs: "经筋就是肌筋膜经线。",
    },
    {
      publishAs: "古人说“以痛为输”是取处规则。",
      forbidAs: "按压痛点就能治好。",
    },
  ];

  const mapSources = [
    {
      title: "《灵枢》经筋篇",
      locator: LOCATOR_JINGJIN,
      note: "十二经筋的起、结、支与其病；本页只引用其模型边界。",
    },
    {
      title: "《解剖列车》第 3 版中文版",
      locator: "第 3 章、附录 3；印刷页 = PDF 页 − 12，附录 3 页码待核对",
      note: "肌筋膜经线的教学假说；作者自述尚未经科学验证。",
    },
    {
      title: "《筋膜学》（原林等，2011）",
      locator: "第 6 章、第 7 章；印刷页对应关系待核对",
      note: "单一作者的解释框架；数值表格不引用。",
    },
  ];

  __M["data/maps-compare"] = {
    correspondenceNote,
    fasciologyLimits,
    fasciologyNote,
    mapCorrespondence,
    mapModels,
    mapRows,
    mapSources,
    mapStructure,
    mapWording,
  };
})();
