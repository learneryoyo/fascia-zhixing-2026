/* data/qa —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const qaEntries = [
  {
    id: "qa-fascia",
    question: "\u7B4B\u819C\u5230\u5E95\u662F\u4EC0\u4E48\uFF1F",
    aliases: ["\u7B4B\u819C\u662F\u4EC0\u4E48", "\u7B4B\u819C", "\u4EC0\u4E48\u662F\u7B4B\u819C", "\u7ED3\u7F14\u7EC4\u7EC7"],
    answer: "\u7B4B\u819C\u662F\u904D\u5E03\u5168\u8EAB\u7684\u7ED3\u7F14\u7EC4\u7EC7\u7F51\u7EDC\uFF0C\u5305\u88F9\u808C\u8089\u3001\u5668\u5B98\u4E0E\u5176\u4ED6\u7ED3\u6784\uFF0C\u53C2\u4E0E\u652F\u6301\u3001\u6ED1\u52A8\u548C\u611F\u89C9\u53CD\u9988\u3002\u5B83\u5E38\u88AB\u63CF\u8FF0\u4E3A\u8FDE\u7EED\u7684\u7F51\u7EDC\uFF0C\u4F46\u8FD9\u4E0D\u7B49\u4E8E\u5B83\u53EF\u4EE5\u88AB\u201C\u6392\u6BD2\u201D\u6216\u9760\u4E00\u6B21\u624B\u6CD5\u201C\u677E\u5F00\u201D\u3002\u5173\u4E8E\u7B4B\u819C\u7684\u4F5C\u7528\uFF0C\u7814\u7A76\u4ECD\u5728\u53D1\u5C55\uFF0C\u672C\u7AD9\u628A\u5B83\u533A\u5206\u4E3A\u89E3\u5256\u4E8B\u5B9E\u3001\u4F5C\u8005\u7406\u8BBA\u4E0E\u7814\u7A76\u5047\u8BBE\u3002",
    articleIds: ["art-what-is-fascia"],
    sourceIds: ["src-schleip", "src-myofascial"]
  },
  {
    id: "qa-tightness",
    question: "\u80A9\u9888\u7D27\u662F\u4E0D\u662F\u7B4B\u819C\u7C98\u8FDE\uFF1F",
    aliases: ["\u7C98\u8FDE", "\u80A9\u9888\u7D27", "\u80A9\u8180\u786C", "\u7B4B\u819C\u7ED3\u8282", "\u786C\u7ED3"],
    answer: "\u4EC5\u51ED\u89E6\u6478\u5230\u7684\u201C\u786C\u7ED3\u201D\u6216\u7D27\u7EF7\u611F\uFF0C\u65E0\u6CD5\u5224\u65AD\u662F\u5426\u5B58\u5728\u7B4B\u819C\u7C98\u8FDE\u3002\u80A9\u9888\u7D27\u5F20\u5E38\u4E0E\u6301\u7EED\u4F4E\u5F3A\u5EA6\u7528\u529B\u3001\u4F11\u606F\u4E0D\u8DB3\u3001\u547C\u5438\u53D8\u6D45\u548C\u6D3B\u52A8\u51CF\u5C11\u6709\u5173\u3002\u66F4\u7A33\u59A5\u7684\u505A\u6CD5\u662F\u8C03\u6574\u8D1F\u8377\u3001\u89C4\u5F8B\u4E2D\u65AD\u4E45\u5750\uFF0C\u5E76\u505A\u6E29\u548C\u7684\u5C0F\u5E45\u6D3B\u52A8\uFF1B\u82E5\u4F34\u624B\u81C2\u9EBB\u6728\u3001\u65E0\u529B\u6216\u5916\u4F24\u540E\u75C7\u72B6\uFF0C\u5E94\u8054\u7CFB\u5F53\u5730\u533B\u7597\u670D\u52A1\u3002",
    articleIds: ["art-shoulder-afternoon", "art-what-is-fascia"],
    sourceIds: ["src-schleip", "src-neumann"],
    flags: ["\u4E0D\u7528\u4E8E\u81EA\u6211\u8BCA\u65AD"]
  },
  {
    id: "qa-desk",
    question: "\u4E45\u5750\u4E4B\u540E\u5E94\u8BE5\u7EC3\u4EC0\u4E48\uFF1F",
    aliases: ["\u4E45\u5750", "\u529E\u516C\u5BA4", "\u4E0B\u73ED", "\u5750\u592A\u4E45", "\u6D3B\u52A8\u63A8\u8350"],
    answer: "\u53EF\u4EE5\u4ECE\u4F4E\u95E8\u69DB\u3001\u65E0\u9700\u5668\u68B0\u7684\u52A8\u4F5C\u5F00\u59CB\uFF1A\u5750\u59FF\u9888\u90E8\u8F7B\u70B9\u5934\u3001\u80A9\u90E8\u6EDA\u52A8\u3001\u5750\u59FF\u80F8\u690E\u65CB\u8F6C\u3002\u6BCF\u4E2A\u52A8\u4F5C 3\u20135 \u5206\u949F\uFF0C\u5E45\u5EA6\u4EE5\u8212\u9002\u4E3A\u9650\u3002\u76F8\u6BD4\u4E00\u6B21\u505A\u5F88\u4E45\uFF0C\u66F4\u5EFA\u8BAE\u6BCF 40\u201360 \u5206\u949F\u8D77\u8EAB\u8D70\u52A8\uFF0C\u5E76\u5728\u4E00\u5929\u4E2D\u5206\u51E0\u6B21\u5B8C\u6210\u3002",
    articleIds: ["art-shoulder-afternoon", "art-desk-back"],
    sourceIds: ["src-neumann"]
  },
  {
    id: "qa-pain",
    question: "\u7EC3\u4E60\u8D8A\u75DB\u8D8A\u6709\u6548\u5417\uFF1F",
    aliases: ["\u8D8A\u75DB\u8D8A\u6709\u6548", "\u75BC\u75DB", "\u9178\u80C0", "\u75DB\u624D\u6709\u6548", "\u6CA1\u6709\u611F\u89C9"],
    answer: "\u4E0D\u662F\u3002\u75BC\u75DB\u4E0D\u662F\u7EC3\u4E60\u6709\u6548\u7684\u6307\u6807\u3002\u66F4\u5B9E\u7528\u7684\u5224\u65AD\u662F\uFF1A\u52A8\u4F5C\u662F\u5426\u53EF\u63A7\u3001\u547C\u5438\u662F\u5426\u987A\u7545\u3001\u7ED3\u675F\u540E\u662F\u5426\u66F4\u5BB9\u6613\u56DE\u5230\u65E5\u5E38\u6D3B\u52A8\u3002\u82E5\u7EC3\u4E60\u540E\u75C7\u72B6\u660E\u663E\u52A0\u91CD\uFF0C\u6216\u51FA\u73B0\u9EBB\u6728\u3001\u65E0\u529B\u3001\u7729\u6655\uFF0C\u5E94\u505C\u6B62\u5E76\u8003\u8651\u5BFB\u6C42\u4E13\u4E1A\u5EFA\u8BAE\u3002",
    articleIds: ["art-body-signals", "art-pain-uncertainty"],
    sourceIds: ["src-research-pending"],
    flags: ["\u4E0D\u6784\u6210\u533B\u7597\u5EFA\u8BAE"]
  },
  {
    id: "qa-hip",
    question: "\u9ACB\u90E8\u6D3B\u52A8\u8981\u6CE8\u610F\u4EC0\u4E48\uFF1F",
    aliases: ["\u9ACB\u90E8", "\u5F00\u9ACB", "\u9ACB\u5173\u8282", "\u5F39\u54CD", "\u9ACB\u90E8\u7EC3\u4E60"],
    answer: "\u5148\u533A\u5206\u201C\u6D3B\u52A8\u5E45\u5EA6\u201D\u548C\u201C\u52A8\u4F5C\u63A7\u5236\u201D\u3002\u53EF\u4EE5\u4ECE\u9ACB\u94F0\u94FE\u5F00\u59CB\uFF0C\u518D\u7EC3\u4E60\u5750\u59FF\u65CB\u8F6C\u4E0E\u4FA7\u5367\u5916\u5C55\u3002\u4E0D\u8981\u7528\u624B\u5F3A\u538B\u819D\u76D6\u8FFD\u6C42\u5F00\u9ACB\u5E45\u5EA6\uFF1B\u9ACB\u90E8\u5F39\u54CD\u4E0D\u4E00\u5B9A\u4EE3\u8868\u635F\u4F24\uFF0C\u4F46\u82E5\u4F34\u9510\u75DB\u3001\u65E0\u6CD5\u8D1F\u91CD\u6216\u5916\u4F24\u540E\u51FA\u73B0\u75C7\u72B6\uFF0C\u5E94\u5BFB\u6C42\u4E13\u4E1A\u8BC4\u4F30\u3002",
    articleIds: ["art-hip-basics"],
    sourceIds: ["src-neumann", "src-gray"]
  },
  {
    id: "qa-time",
    question: "\u6BCF\u5929\u53EA\u6709\u51E0\u5206\u949F\uFF0C\u80FD\u7EC3\u5417\uFF1F",
    aliases: ["\u6CA1\u65F6\u95F4", "\u51E0\u5206\u949F", "\u65F6\u95F4\u77ED", "\u788E\u7247\u65F6\u95F4", "\u5FD9"],
    answer: "\u53EF\u4EE5\u3002\u628A\u76EE\u6807\u5B9A\u5728 3\u20135 \u5206\u949F\u7684\u53EF\u6301\u7EED\u6D3B\u52A8\uFF0C\u6BD4\u5076\u5C14\u4E00\u6B21\u957F\u65F6\u95F4\u7EC3\u4E60\u66F4\u5BB9\u6613\u5F62\u6210\u4E60\u60EF\u3002\u9009\u62E9\u65E0\u9700\u5668\u68B0\u7684\u52A8\u4F5C\uFF0C\u5728\u5B66\u4E60\u7684\u95F4\u9699\u6216\u4E45\u5750\u540E\u5B8C\u6210\u4E00\u5230\u4E24\u4E2A\u52A8\u4F5C\u5373\u53EF\u3002\u8BA1\u5212\u9875\u4E5F\u53EF\u4EE5\u6309\u53EF\u7528\u65F6\u95F4\u8C03\u6574\u5B89\u6392\u3002",
    articleIds: ["art-body-signals"],
    sourceIds: ["src-neumann"]
  },
  {
    id: "qa-safety",
    question: "\u54EA\u4E9B\u60C5\u51B5\u5E94\u8BE5\u5148\u505C\u6B62\u7EC3\u4E60\uFF1F",
    aliases: ["\u505C\u6B62", "\u5371\u9669", "\u9EBB\u6728", "\u65E0\u529B", "\u5927\u5C0F\u4FBF", "\u7729\u6655", "\u80F8\u75DB"],
    answer: "\u51FA\u73B0\u65B0\u53D1\u7684\u9EBB\u6728\u6216\u8FDB\u884C\u6027\u65E0\u529B\u3001\u80F8\u75DB\u6216\u547C\u5438\u56F0\u96BE\u3001\u660E\u663E\u7729\u6655\u3001\u8FD1\u671F\u5916\u4F24\u540E\u75BC\u75DB\u52A0\u91CD\uFF0C\u6216\u80CC\u75DB\u4F34\u968F\u5927\u5C0F\u4FBF\u529F\u80FD\u53D8\u5316\u65F6\uFF0C\u5E94\u505C\u6B62\u7EC3\u4E60\u5E76\u8054\u7CFB\u5F53\u5730\u533B\u7597\u670D\u52A1\u3002\u8FD9\u4E9B\u63D0\u793A\u7528\u4E8E\u65E5\u5E38\u5B89\u5168\u5206\u6D41\uFF0C\u4E0D\u80FD\u66FF\u4EE3\u5B8C\u6574\u7B5B\u67E5\u3002",
    articleIds: ["art-body-signals", "art-pain-uncertainty"],
    sourceIds: ["src-research-pending"],
    flags: ["\u9700\u8981\u4E13\u4E1A\u8BC4\u4F30"]
  },
  {
    id: "qa-jingjin-vs-meridian",
    question: "经筋和经脉有什么区别？",
    aliases: ["经筋", "经脉", "经筋和经脉", "十二经筋"],
    answer: "经脉与经筋是《灵枢》中两套并列的描述。经脉以营卫气血的循行与脏腑联系为主，条目有“是动”“所生”等病候；经筋以“起、结、支”描述四肢指爪至颈项、头面的筋性联系，不入脏腑，其病按结段次序排列。两套名称都带“经”，但描述对象不同，不能把经筋当作经脉的别名。",
    articleIds: ["art-jingjin-reading"],
    sourceIds: ["src-lingshu-sanjiazhu"],
    flags: ["演示问答", "不用于诊断"]
  },
  {
    id: "qa-yitong-weishu",
    question: "“以痛为输”是什么意思？",
    aliases: ["以痛为输", "以痛为腧", "取痛处", "痛点"],
    answer: "“以痛为输”出自《灵枢·经筋》，说的是取痛处作为施治位置，不依固定穴表。它回答“取哪里”，不回答工具、力度、时长或由谁来做。原文还把燔针限定在寒急，并明确说热则筋纵不收、无用燔针。本站只解释这层含义，不提供操作步骤。",
    articleIds: ["art-yitong-weishu"],
    sourceIds: ["src-lingshu-sanjiazhu"],
    flags: ["演示问答", "不提供操作"]
  },
  {
    id: "qa-jingjin-vs-fascia-line",
    question: "经筋和肌筋膜经线有什么不同？",
    aliases: ["经筋和筋膜链", "经筋是筋膜链吗", "肌筋膜经线", "筋膜链"],
    answer: "《灵枢》经筋以“结”描述古代身体关系，不入脏腑，也不叙述现代意义上的力学传递；《解剖列车》肌筋膜经线以肌肉、筋膜与骨性附着点组织跨关节的力传递，是另一套教学地图。两者可以并排读，但不能逐条对号，也不能互相充当证据。",
    articleIds: ["art-jingjin-reading"],
    sourceIds: ["src-lingshu-sanjiazhu", "src-myofascial"],
    flags: ["演示问答", "模型边界"]
  },
  {
    id: "qa-shidong-suosheng",
    question: "“是动”和“所生”有什么区别？",
    aliases: ["是动", "所生", "是动所生", "经脉病候"],
    answer: "“是动”和“所生”是《灵枢·经脉》列病候的两个层次。传统读法常把“是动”理解为经脉气机异常所出现的表现，把“所生”理解为由该经所主范围进一步产生的病证；三家注对二者的界限有不同解释。本站只做概念说明，不提供症状归经工具，也不据此判断个人病情。",
    articleIds: ["art-three-commentaries"],
    sourceIds: ["src-lingshu-sanjiazhu"],
    flags: ["演示问答", "不做归经工具"]
  },
  {
    id: "qa-three-commentaries",
    question: "三家注怎么读？",
    aliases: ["三家注", "马莳", "杨上善", "张介宾", "灵枢三家注"],
    answer: "先标层级：经文、校勘、马莳注、杨上善注、张介宾注。再分分歧类型：字词、名物、体系、取象、数值或文本残缺。最后判断是否改变操作；会改变操作的分歧必须并列呈现。注家的话不能写成“《灵枢》曰”，本书的删节与重排也不等于三家原书全貌。",
    articleIds: ["art-three-commentaries"],
    sourceIds: ["src-lingshu-sanjiazhu"],
    flags: ["演示问答", "只作阅读方法"]
  },
  {
    id: "qa-yingwei-fifty",
    question: "营卫五十营是什么？",
    aliases: ["五十营", "营卫", "营气", "卫气", "一息六寸"],
    answer: "《灵枢》用呼吸、脉行长度与刻数组织一套时间模型：一息脉行六寸，一周十六丈二尺，约二百七十息；五十周约一万三千五百息、水下百刻。原文的“日行几分”在不同传本与注家之间有出入，本站只保留比例结构，不把绝对值当公式，也不支持“十二经配十二时辰”。",
    articleIds: ["art-three-commentaries"],
    sourceIds: ["src-lingshu-sanjiazhu"],
    flags: ["演示问答", "数值待核验"]
  }
];
const qaById = (id) => qaEntries.find((entry) => entry.id === id);

  __M["data/qa"] = { qaById, qaEntries };
})();
