/* data/comic —— 《九格下潜：自习第三小时的皮肤》漫画数据
 *
 * 写法约定：
 * - 每一格的事实陈述都要能对到 sources.js 里的某个 sourceId；对不上的内容不写。
 * - 不写任何数字（层数以外的数字、厚度、面积、周期等），不给“粘连”下定义。
 * - 旁白每句不超过 35 个字；joke: true 表示这一句是漫画夸张，页面会自动打上标签。
 * - quote: true 表示这一句是被引述的误区，不是本站主张。
 * - 插图为 AI 生成的学习示意图，不是解剖图谱；不得用于任何动作示范。
 */
(function () {
  const IMG = "assets/img/comic/skin-dive/";

  /* 总剖面图：各层在图高中所占的百分比（由图像分层颜色实测，裁切后 721×790） */
  const layers = [
    { id: "epidermis", name: "表皮", top: 0, height: 4.5 },
    { id: "dermis", name: "真皮", top: 4.5, height: 22 },
    { id: "subcutis", name: "皮下组织", top: 26.5, height: 30.2 },
    { id: "fibrous", name: "致密纤维片层", top: 56.7, height: 8.9 },
    { id: "muscle", name: "肌束", top: 65.6, height: 34.4 },
  ];

  /* 下潜深度：滚动到某一格时，侧栏的深度指示跟着切换 */
  const depths = [
    { id: "surface", label: "水面之上", band: null },
    { id: "epidermis", label: "表皮", band: { top: 0, height: 4.5 }, marks: [{ at: 2.2, text: "表皮" }] },
    { id: "dermis", label: "真皮", band: { top: 4.5, height: 22 }, marks: [{ at: 15.5, text: "真皮" }] },
    {
      id: "subcutis",
      label: "皮下组织",
      band: { top: 26.5, height: 30.2 },
      marks: [{ at: 41.6, text: "皮下组织 · 浅筋膜（教材口径）" }],
    },
    {
      id: "deep",
      label: "深筋膜与肌外膜",
      band: { top: 56.7, height: 43.3 },
      marks: [
        { at: 61.1, text: "深筋膜（教材口径）" },
        { at: 82, text: "肌外膜包绕肌束（示意）" },
      ],
    },
    { id: "terms", label: "术语对照", band: null },
    { id: "surfacing", label: "上浮", band: null },
  ];

  const tagLabels = {
    scene: "情景",
    fact: "解剖常识 · 来源待核对",
    term: "术语口径",
    weak: "证据不足",
    warn: "明确警告",
    convention: "站内约定",
    author: "作者理论",
    joke: "含漫画夸张句，非解剖实况",
    exaggeration: "画面为漫画夸张，非解剖实况",
  };

  const srcGray = {
    sourceId: "src-gray",
    locator: "仅作解剖名称与结构的背景参考，未导入正文",
    evidence: "morphology",
    verificationStatus: "pending",
  };
  const yuanlinLayers2 = {
    sourceId: "src-yuanlin-fasciology",
    locator: "第 2 章：浅筋膜与深筋膜",
    evidence: "morphology",
    pdfPage: "37–38",
    verificationStatus: "pending",
  };
  const yuanlinLayers6 = {
    sourceId: "src-yuanlin-fasciology",
    locator: "第 6 章：五类筋膜及第三类的命名",
    evidence: "morphology",
    pdfPage: 92,
    verificationStatus: "pending",
  };

  const panels = [
    {
      id: "p01",
      n: 1,
      depth: "surface",
      title: "水面之上",
      tags: ["scene"],
      lines: [
        { text: "坐久了肩颈发紧，你多半先想到肌肉。" },
        { text: "皮肤在旁边举手：我也在这儿。", joke: true },
        { text: "那就从它开始，一层一层往下看。" },
      ],
      citations: [],
    },
    {
      id: "p02",
      n: 2,
      depth: "epidermis",
      title: "表皮",
      tags: ["fact"],
      lines: [
        { text: "最外面是表皮，也是最容易被忽略的一层。" },
        { text: "它每天接触领口、书包带和椅背，从不投诉。", joke: true },
      ],
      citations: [srcGray],
    },
    {
      id: "p03",
      n: 3,
      depth: "dermis",
      title: "真皮",
      tags: ["fact"],
      lines: [
        { text: "表皮下面是真皮。" },
        { text: "刚下来两层，水面上的你还坐在原地。", joke: true },
      ],
      citations: [srcGray],
      extra: {
        tag: "author",
        title: "作者分类里的真皮",
        text: "按《筋膜学》第 6 章的作者分类，真皮乳头层的疏松结缔组织也被算作筋膜的一类。这是作者的分类，不是通行结论。",
        citations: [yuanlinLayers6],
      },
    },
    {
      id: "p04",
      n: 4,
      depth: "subcutis",
      title: "皮下组织",
      tags: ["term"],
      lines: [
        { text: "再往下是皮下组织，教材把浅筋膜放在这一层。" },
        { text: "按教材口径，它含疏松结缔组织与脂肪。" },
        { text: "就连“浅筋膜”，也得先问是谁的口径。" },
      ],
      citations: [yuanlinLayers2],
      articleId: "art-fascia-layers",
    },
    {
      id: "p05",
      n: 5,
      depth: "deep",
      title: "深筋膜与肌外膜",
      tags: ["term"],
      lines: [
        { text: "再往下，深筋膜、肌外膜、肌间隔轮流出场。" },
        { text: "名字里都有个“膜”，但不是同一层。" },
        { text: "同一本书里，两章对“深筋膜”的说法就不一样。" },
      ],
      citations: [yuanlinLayers2, yuanlinLayers6],
      articleId: "art-fascia-layers",
    },
    {
      id: "p06",
      n: 6,
      depth: "terms",
      title: "术语战场",
      tags: ["term"],
      lines: [
        { text: "所以听到有人说“筋膜”，先问他用的是哪一套。" },
        { text: "肌腱算不算筋膜，要看用的是哪一套口径。" },
      ],
      definitions: [
        { name: "教材狭义", text: "皮下的浅筋膜，加上较致密的深筋膜。" },
        { name: "组织学广义", text: "全部结缔组织：疏松、致密、脂肪，以及骨、软骨、血液等。" },
        { name: "原林的理论口径", text: "疏松结缔组织与脂肪组织，称为非特异性结缔组织。" },
      ],
      note: "三套口径出自《筋膜学》第 2 章，是该书的术语划分，不代表所有现代研究都这样用。该书为 2011 年单一来源，不覆盖后续文献。",
      citations: [
        {
          sourceId: "src-yuanlin-fasciology",
          locator: "第 2 章：筋膜的定义与范围",
          evidence: "hypothesis",
          pdfPage: "37–41",
          verificationStatus: "pending",
        },
      ],
      articleId: "art-fascia-three-definitions",
    },
    {
      id: "p07",
      n: 7,
      depth: "surfacing",
      title: "上浮",
      tags: ["weak"],
      lines: [
        { text: "上浮途中，常听到一句台词：“我这儿有个硬块。”" },
        { text: "紧接着的结论往往是：粘连了。", quote: true },
        { text: "可是摸着硬，并不能说明它是什么。" },
      ],
      note: "若硬块持续存在、变大或伴有明显不适，请由医务人员评估；不要反复强压来验证。",
      citations: [
        {
          sourceId: "src-myofascial",
          locator: "第 3 章前的理论边界说明 p81；第 10 章 p226–230",
          evidence: "hypothesis",
        },
        {
          sourceId: "src-yuanlin-fasciology",
          locator: "第 7 章：筋膜学基础研究（证据边界）",
          evidence: "hypothesis",
          pdfPage: "116、169",
          verificationStatus: "pending",
        },
      ],
      mythLink: true,
    },
    {
      id: "p08",
      n: 8,
      depth: "surfacing",
      title: "误区",
      tags: ["warn"],
      lines: [
        { text: "常见的下一步：用力揉开，越痛越好。", quote: true },
        { text: "疼得越有仪式感，越容易被当成有效。", joke: true },
        { text: "疼痛和淤青，都不能证明什么被“松开”了。" },
      ],
      note: "可以换成：在舒适范围内做轻柔的活动，比较前后的转头或抬手感受；出现刺痛、麻木或加重就停止。",
      citations: [
        {
          sourceId: "src-myofascial",
          locator: "第 10 章 p226–230：训练原则",
          evidence: "clinical",
        },
        {
          sourceId: "src-myofascial",
          locator: "第 1 章，印刷页 24；第 7 章，印刷页 172",
          evidence: "clinical",
        },
      ],
      articleId: "art-sore-back-returns",
      mythLink: true,
    },
    {
      id: "p09",
      n: 9,
      depth: "surfacing",
      title: "出水",
      tags: ["convention"],
      lines: [
        { text: "更值得留意的是抬手、转身顺不顺。" },
        { text: "出水之前，先让椅子失业一会儿。", joke: true },
      ],
      takeaways: [
        "皮肤分三层，浅筋膜在皮下。",
        "“筋膜”要先问口径。",
        "“硬”不等于“粘连”。",
      ],
      notice:
        "本站不据此判断个人状况。出现麻木、刺痛或症状加重请停下；持续不适请咨询专业人员。",
      citations: [
        {
          sourceId: "src-myofascial",
          locator: "第 10 章：训练原则，印刷第 226–230 页",
          evidence: "clinical",
          pdfPage: "238–242",
          verificationStatus: "pending",
        },
        { sourceId: null, locator: "三句带走为本站的编辑归纳", evidence: "convention" },
      ],
      articleId: "art-move-over-release",
      ctas: [
        { href: "posture.html", label: "去体态地图点一点自己的部位" },
        { href: "library.html", label: "看更多说法核查" },
      ],
    },
  ];

  const comic = {
    id: "skin-dive",
    title: "九格下潜：自习第三小时的皮肤",
    eyebrow: "漫画入门 · 3 分钟",
    lead: "跟着镜头从表皮一路下潜到肌肉，再上浮，看看“筋膜”和“粘连”这两个词，到底在说什么。",
    aiNotice:
      "侧栏的剖面图由 AI 生成，为学习用示意图，不是解剖图谱；层次与比例仅供概念理解，也不用于任何动作示范。",
    footNote: "漫画夸张的部分已标出；事实部分的来源可逐格展开核对。",
    master: {
      src: IMG + "master-cross-section.webp",
      small: IMG + "master-cross-section-480.webp",
      width: 721,
      height: 790,
      alt: "皮肤与深层组织的示意剖面，由上到下依次是表皮、真皮、皮下组织、致密纤维片层和肌束。AI 生成的示意图，不按比例。",
    },
    layers,
    depths,
    panels,
  };

  __M["data/comic"] = { comic, tagLabels };
})();
