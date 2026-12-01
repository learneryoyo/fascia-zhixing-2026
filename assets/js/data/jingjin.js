/* data/jingjin —— 十二经筋：路线、结段、其病与经注分层引文
 *
 * 内容取自《灵枢三家注》卷第七·经筋第十三（EPUB 文本）。
 * 路线与“其病”为站点转述；引文为短句摘录，带层级与卷·篇定位，不含页码。
 * postureIds 默认留空：体态与经筋的对应属于编辑性关联，须经审核者确认后再填。
 * 目前只填两条——原文“其病”里确有项、肩、脊、腰等部位词，且与站内体态的部位吻合：
 *   足太阳（项筋急、肩不举）→ forward-head；足少阴（腰反折不能俯）→ desk-hip。
 * 其余条目留空，页面不据此判断个人属于哪条经筋。
 */
(function () {
  const LOCATOR = "卷第七·经筋第十三";
  const SOURCE_ID = "src-lingshu-sanjiazhu";
  const NOTE = "两者是不同的模型，名称相似不代表同一对象。";

  const citation = (note) => ({
    sourceId: SOURCE_ID,
    locator: LOCATOR,
    evidence: "classic_text",
    verificationStatus: "pending",
    note: note || "转述与短句摘录据《灵枢三家注》经筋篇；上站前仍待专业审核。",
  });

  const jingjinLines = [
    {
      id: "jj-foot-taiyang",
      name: "足太阳之筋",
      group: "足三阳",
      order: 1,
      origin: "足小指",
      knots: ["外踝", "踵", "跟", "腘", "臀", "挟脊", "项", "枕骨", "鼻"],
      branches: ["结于舌本", "目上网", "腋后外廉→肩髃", "腋下→缺盆→完骨", "出缺盆→邪上（原文此处字残）"],
      symptoms:
        "小指与跟部肿痛，腘部拘挛，脊背反折，项筋拘急，肩不能举，缺盆中纽痛，身体不能左右摇动。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条“脊反折”“项筋急”属寒急的描述。",
      monthlyBi: "仲春痹",
      quotes: [
        {
          layer: "classic",
          text: "足太阳之筋，起于足小指，上结于踝，邪上结于膝。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "其病小指支跟肿痛，腘挛，脊反折，项筋急，肩不举。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "zhangjiebin",
          text: "筋会于节也。筋属木，其华在爪，故十二经筋皆起于四肢指爪之间，而后盛于辅骨，结于肘腕，系于膝关，联于肌肉，上于颈项，终于头面。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: ["forward-head"],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-foot-shaoyang",
      name: "足少阳之筋",
      group: "足三阳",
      order: 2,
      origin: "足小指次指（第四趾）",
      knots: ["外踝", "膝外廉", "外辅骨", "髀", "伏兔", "尻", "季胁", "腋前廉", "膺乳", "缺盆", "耳后", "额角", "巅", "颔"],
      branches: ["目眦为外维"],
      symptoms:
        "第四趾牵扯转筋，膝外侧拘急、屈伸不利，腘筋急，前引髀、后引尻，季胁与缺盆、膺乳、颈部牵掣；原文另记“维筋相交”，左额角受伤可致右足不用。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条以转筋、拘急为主。",
      monthlyBi: "孟春痹",
      quotes: [
        {
          layer: "classic",
          text: "足少阳之筋，起于小指次指，上结外踝，上循胫外廉，结于膝外廉。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "故伤左角，右足不用，命曰维筋相交。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "zhangjiebin",
          text: "维者，牵系之谓。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation("“维筋相交”只适用于原文所述左右交叉的这条经筋，不用于解释所有对侧症状。")],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-foot-yangming",
      name: "足阳明之筋",
      group: "足三阳",
      order: 3,
      origin: "足中三指",
      knots: ["跗上", "辅骨", "膝外廉", "髀枢", "胁", "脊", "骭", "膝", "伏兔", "髀", "阴器", "腹", "缺盆", "颈", "口", "鼻", "耳前"],
      branches: ["结于外辅骨，合少阳", "从颊结于耳前", "上颊结于（原文此处字残）", "太阳为目上网，阳明为目下网"],
      symptoms:
        "足中指与胫部转筋，脚跳而坚，伏兔转筋，髀前肿，腹筋急，上引缺盆与颊；突发口僻，寒则目不合，热则目不开。",
      coldHot: "原文明确分寒热：颊筋有寒则急引颊移口，有热则筋弛纵缓不胜收，故僻。",
      monthlyBi: "季春痹",
      quotes: [
        {
          layer: "classic",
          text: "足阳明之筋，起于中三指，结于跗上，邪外上加于辅骨，上结于膝外廉。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "颊筋有寒，则急引颊移口；有热则筋弛纵缓不胜收，故僻。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-foot-taiyin",
      name: "足太阴之筋",
      group: "足三阴",
      order: 4,
      origin: "足大指之端内侧",
      knots: ["内踝", "膝内辅骨", "阴股", "髀", "阴器", "脐", "肋", "胸中", "脊"],
      branches: ["其内者着于脊"],
      symptoms:
        "足大指与内踝痛、转筋，膝内辅骨痛，阴股引髀而痛，阴器纽痛，下引脐与两胁，膺中与脊内痛。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条未单列寒热。",
      monthlyBi: "孟秋痹",
      quotes: [
        {
          layer: "classic",
          text: "足太阴之筋，起于大指之端内侧，上结于内踝。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "collation",
          text: "孟秋痹：《太素》作“仲秋痹”。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "zhangjiebin",
          text: "“孟秋”当作“仲秋”，此与下文足少阴条谬误，当迭更之。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation("痹名在传本与《太素》之间不一致，页面并列显示，不取单一绝对值。")],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-foot-shaoyin",
      name: "足少阴之筋",
      group: "足三阴",
      order: 5,
      origin: "足小指之下",
      knots: ["内踝之下", "踵", "内辅之下", "阴股", "阴器", "脊内", "项", "枕骨"],
      branches: ["并足太阴之筋", "与足太阳之筋合"],
      symptoms:
        "足下转筋，所过结处皆痛及转筋；原文并记痫瘛及痉。病在外不能俯，在内不能仰；阳病腰反折不能俯，阴病不能仰。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条以“腰反折”“不能俯仰”描述筋急。",
      monthlyBi: "仲秋痹",
      quotes: [
        {
          layer: "classic",
          text: "足少阴之筋，起于小指之下，并足太阴之筋，邪走内踝之下，结于踵。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "故阳病者腰反折，不能俯；阴病者不能仰。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "collation",
          text: "仲秋痹：《太素》作“孟秋痹”。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: ["desk-hip"],
      lineRelation: NOTE,
      citations: [citation("痹名在传本与《太素》之间不一致；页面并列显示。")],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-foot-jueyin",
      name: "足厥阴之筋",
      group: "足三阴",
      order: 6,
      origin: "足大指之上",
      knots: ["内踝之前", "胫", "内辅之下", "阴股", "阴器"],
      branches: ["络诸筋"],
      symptoms:
        "足大指与内踝之前痛，内辅痛，阴股痛、转筋，阴器不用；伤于内则不起，伤于寒则阴缩入，伤于热则纵挺不收。",
      coldHot: "原文单列寒热：伤于寒则阴缩入，伤于热则纵挺不收。",
      monthlyBi: "季秋痹",
      quotes: [
        {
          layer: "classic",
          text: "足厥阴之筋，起于大指之上，上结于内踝之前。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "伤于寒则阴缩入，伤于热则纵挺不收。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "zhangjiebin",
          text: "足厥阴者，阴尽之经也，故应九月之气。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-hand-taiyang",
      name: "手太阳之筋",
      group: "手三阳",
      order: 7,
      origin: "手小指之上",
      knots: ["腕", "肘内锐骨之后", "腋下", "腋后廉", "肩胛", "颈", "耳后完骨", "耳中", "耳上", "颔", "目外眦", "曲牙", "耳前", "颌", "角"],
      branches: ["入耳中", "上曲牙，循耳前，属目外眦，上颌，结于角"],
      symptoms:
        "小指与肘内锐骨后廉痛，循臂阴入腋下，腋下与腋后廉痛，绕肩胛引颈而痛，耳中鸣痛，引颔目瞑，良久乃得视；颈筋急则为筋瘘颈肿。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条另记“寒热在颈者”。",
      monthlyBi: "仲夏痹",
      quotes: [
        {
          layer: "classic",
          text: "手太阳之筋，起于小指之上，结于腕，上循臂内廉，结于肘内锐骨之后。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "其病小指支肘内锐骨后廉痛，循臂阴入腋下，腋下痛。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-hand-shaoyang",
      name: "手少阳之筋",
      group: "手三阳",
      order: 8,
      origin: "手小指次指之端",
      knots: ["腕", "肘", "臑外廉", "肩", "颈", "曲颊", "舌本", "曲牙", "耳前", "目外眦", "颔", "角"],
      branches: ["当曲颊入系舌本", "上曲牙，循耳前，属目外眦，上乘颔，结于角"],
      symptoms: "所过之处支转筋，舌卷。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条未单列寒热。",
      monthlyBi: "季夏痹",
      quotes: [
        {
          layer: "classic",
          text: "手少阳之筋，起于小指次指之端，结于腕，上循臂，结于肘。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "其病当所过者即支转筋，舌卷。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-hand-yangming",
      name: "手阳明之筋",
      group: "手三阳",
      order: 9,
      origin: "手大指次指之端",
      knots: ["腕", "臂", "肘外", "臑", "髃", "肩胛", "脊", "颈", "颊", "左角", "头", "右颔"],
      branches: ["绕肩胛，挟脊", "上颊结于（原文此处字残）", "上出手太阳之前，上左角，络头，下右颔"],
      symptoms: "所过之处支痛及转筋，肩不举，颈不可左右视。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条未单列寒热。",
      monthlyBi: "孟夏痹",
      quotes: [
        {
          layer: "classic",
          text: "手阳明之筋，起于大指次指之端，结于腕，上循臂，上结于肘外。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "其病当所过者支痛及转筋，肩不举，颈不可左右视。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-hand-taiyin",
      name: "手太阴之筋",
      group: "手三阴",
      order: 10,
      origin: "手大指之上",
      knots: ["鱼后", "寸口外侧", "肘中", "臑内廉", "腋下", "缺盆", "肩前髃", "胸里", "贲", "季胁"],
      branches: ["散贯贲，合贲下，抵季胁"],
      symptoms: "所过之处支转筋痛，甚则成息贲，胁急，吐血。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条未单列寒热。",
      monthlyBi: "仲冬痹",
      quotes: [
        {
          layer: "classic",
          text: "手太阴之筋，起于大指之上，循指上行，结于鱼后。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "其病当所过者支转筋痛，甚成息贲，胁急，吐血。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-hand-jueyin",
      name: "手心主之筋",
      group: "手三阴",
      order: 11,
      origin: "手中指",
      knots: ["肘内廉", "臂阴", "腋下", "胁", "胸中"],
      branches: ["入腋散胸中，结于臂（《太素》作“贲”）"],
      symptoms: "所过之处支转筋，前及胸痛、息贲。",
      coldHot: "原文总论寒则筋急、热则筋纵；本条未单列寒热。",
      monthlyBi: "孟冬痹",
      quotes: [
        {
          layer: "classic",
          text: "手心主之筋，起于中指，与太阴之筋并行，结于肘内廉。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "collation",
          text: "臂：《太素》作“贲”。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation()],
      reviewStatus: "demo_pending_review",
    },
    {
      id: "jj-hand-shaoyin",
      name: "手少阴之筋",
      group: "手三阴",
      order: 12,
      origin: "手小指之内侧",
      knots: ["锐骨", "肘内廉", "腋", "乳里", "胸中", "脐"],
      branches: ["交太阴", "循臂下系于脐"],
      symptoms:
        "内急，心承伏梁，下为肘网；所过之处支转筋、筋痛。原文另记“其成伏梁唾血脓者，死不治”。",
      coldHot:
        "本篇总论出于本条之后：寒则反折筋急，热则筋弛纵不收，阴痿不用；并明言“热则筋纵不收，无用燔针”。",
      monthlyBi: "季冬痹",
      quotes: [
        {
          layer: "classic",
          text: "手少阴之筋，起于小指之内侧，结于锐骨，上结肘内廉，上入腋，交太阴。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "经筋之病，寒则反折筋急，热则筋弛纵不收，阴痿不用。",
          locator: LOCATOR,
          verified: true,
        },
        {
          layer: "classic",
          text: "焠刺者，刺寒急也。热则筋纵不收，无用燔针。",
          locator: LOCATOR,
          verified: true,
        },
      ],
      postureIds: [],
      lineRelation: NOTE,
      citations: [citation("本条之后为十二经筋寒热与治则的总论；本站只转述其存在与适应条件，不转述操作。")],
      reviewStatus: "demo_pending_review",
    },
  ];

  const jingjinGroups = [
    { id: "足三阳", label: "足三阳", note: "起于足趾，多行于下肢外侧与躯干背面、侧面。" },
    { id: "足三阴", label: "足三阴", note: "起于足趾内侧，多行于下肢内侧，聚于阴器。" },
    { id: "手三阳", label: "手三阳", note: "起于手指，行于上肢外侧，上颈项、头面。" },
    { id: "手三阴", label: "手三阴", note: "起于手指内侧，行于上肢内侧，入腋、胸。" },
  ];

  // 这六个字是同一句话被拆开的次序，每一项都是半句，不加句号。
  const jingjinTemplate = [
    { step: "起", text: "起于四肢指爪之间" },
    { step: "盛", text: "盛于辅骨" },
    { step: "结", text: "结于肘腕，系于膝关" },
    { step: "联", text: "联于肌肉" },
    { step: "上", text: "上于颈项" },
    { step: "终", text: "终于头面" },
  ];

  const jingjinById = (id) => jingjinLines.find((line) => line.id === id);

  __M["data/jingjin"] = {
    jingjinById,
    jingjinGroups,
    jingjinLines,
    jingjinTemplate,
    jingjinNote: NOTE,
  };
})();
