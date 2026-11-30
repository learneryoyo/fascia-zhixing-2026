/* data/articles —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {

const articles = [
  {
    id: "art-wuxing-reading",
    title: "读五行：从自然意象到关系框架",
    summary: "从《尚书·洪范》的五行条目出发，分清古籍描述、后世配属与本站的五个浏览主题。",
    regionIds: [], type: "概念", tags: ["五行", "木", "火", "土", "金", "水", "舒展", "传统文化"],
    cultureTags: ["wuxing"], readingMinutes: 3, difficulty: "入门",
    sourceIds: ["src-shangshu-hongfan"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-26",
    keyPoints: ["先看一段话在什么文本里，再看它能够支持什么解释。", "古籍中的五行条目不能包办所有后世配属。", "舒展、动起、稳住、有度、静息是本站的编辑主题。"],
    sections: [
      { id: "original-context", title: "先读自然意象", paragraphs: ["《尚书·洪范》的五行条目使用“润下”“炎上”“曲直”“从革”“稼穑”等语汇描述水、火、木、金、土。读这些词，可以留意其中的方向、形态和活动：水向低处流，火焰向上，木可曲可直，金涉及加工变化，土与种植收获相连。这里是通俗导读，不是古汉语逐字训诂。", "本次检索已定位电子文本条目，但全文访问受限，版本与字句仍待对照。学习时可把原文、注释和现代转述放在不同栏里，避免把转述写成古籍原句。"] },
      { id: "different-layers", title: "把三层内容分开", paragraphs: ["第一层是特定古籍说了什么；第二层是后世不同思想与医学资料怎样组织方位、颜色、时令和脏腑；第三层是今天的设计者怎样借用这些意象。三层之间有关联，但不能拿一个条目替所有配属作证。", "本站的关系图展示相生或相克，方位图展示传统空间配属。切换视图，是为了分别读清两种关系。图上位置和颜色不表示你的身体状态。"] },
      { id: "editorial-themes", title: "今天可以怎样读", paragraphs: ["木的“舒展”、火的“动起”、土的“稳住”、金的“有度”、水的“静息”，是本站为浏览内容起的名字。你可以从感兴趣的主题进入，比较古籍的表达、自然图像和现代动作知识。", "例如看到树枝向外生长，可以把它作为观察方向和空间的提示；这不意味着伸展动作在医学上属于木，也不意味着某处紧张能据此推断脏腑问题。"] },
      { id: "reading-method", title: "留下一个可以核对的问题", paragraphs: ["每次阅读只记一件事：这句话来自哪部书、哪个章节，它是原文、注释还是我的联想？带着这条记录回到来源，比记住一张没有出处的配属表更容易继续学习。"] }
    ],
    misconceptions: ["五行色不是健康检测结果。", "相克关系不是对个人发出的损伤警报。"],
    scope: ["传统文化导读；原文版本仍待校勘。", "不据五行制定个人运动或治疗方案。"]
  },
  {
    id: "art-solar-terms-reading",
    title: "节气看太阳，也看身边的变化",
    summary: "为什么节气不能按固定农历日期填写？从太阳黄经认识二十四节气，再做一份自己的四时观察。",
    regionIds: [], type: "专题", tags: ["节气", "四时", "自然观察", "春", "夏", "秋", "冬"],
    cultureTags: ["seasons"], readingMinutes: 3, difficulty: "入门",
    sourceIds: ["src-hko-24terms"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-26",
    keyPoints: ["二十四节气以太阳黄经为基础，相邻相差 15 度。", "节气名称包含历史生活经验，当地物候仍要实际观察。", "专题浏览与某年某地的具体日期是两件事。"],
    sections: [
      { id: "sun-path", title: "一圈，分成二十四份", paragraphs: ["香港天文台的历法资料介绍：从地球观测，太阳周年视运动的轨道称为黄道。二十四节气对应黄经每隔 15 度的位置；春分为 0 度，清明为 15 度，夏至为 90 度，冬至为 270 度。", "这些位置把一年的变化组织成一套时间参照。它不是把农历每个月平均切成两半，因此不能直接用固定农历日期生成某年的节气日历。"] },
      { id: "local-observation", title: "同一个节气，不同地方的风景", paragraphs: ["天文台资料也指出，一些名称反映了古代中原地区常见的气候和农业活动。今天生活在不同纬度、海拔与城市的人，同一节气看到的植物和天气可以不同。", "选一株你每天能看到的树，记下日期、地点、叶色和天气，连续观察几周。把记录和节气名称并排阅读，看到相似之处，也保留差异。这个小项目是自然观察，不是健康测试。"] },
      { id: "use-on-site", title: "从专题回到日常", paragraphs: ["本站先提供节气主题阅读，不把固定日期表包装成实时历法。展示准确时刻时，需要补上年份、时区和历表来源。季节意象可以启发图像与文字，具体活动仍看当地天气、场地与实际感受。"] }
    ],
    misconceptions: ["同一节气不意味着各地气温与物候一致。", "节气标签不能自动决定每个人的活动量。"],
    scope: ["历法与文化学习，不提供实时节气时刻。", "天文数据与个人健康判断分别处理。"]
  },
  {
    id: "art-daoyin-versions",
    title: "学导引前，先认清功法与版本",
    summary: "八段锦、五禽戏的名称相同，教学对象和版本也可能不同。用官方目录与教学栏目找到对应入口。",
    regionIds: [], type: "操作指南", tags: ["导引", "八段锦", "五禽戏", "版本", "传统文化"],
    cultureTags: ["daoyin"], readingMinutes: 3, difficulty: "入门",
    sourceIds: ["src-sport-catalog-2026", "src-chqa-teaching"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-26",
    keyPoints: ["先核对功法全名、版本和教学对象。", "官方栏目可以作为寻找示范的起点。", "公开可观看和允许复制传播是不同的权限。"],
    sections: [
      { id: "catalog", title: "目录告诉我们什么", paragraphs: ["国家体育总局关于新版目录的报道列出普及与竞赛功法，也列出校园五禽戏的小学、初中和高中版本。同一传统名称下可能有面向不同学习情境的整理版本。", "找到视频后，先看标题是否写出版本与教学对象，再看发布者和动作顺序。不要把多个短视频中相似的招式拼接成一套自称标准的套路。"] },
      { id: "find-demonstration", title: "从能追溯的示范开始", paragraphs: ["中国健身气功协会网站有八段锦、五禽戏、易筋经等教学视频栏目。本站导引页提供外部入口，学习时可以把功法名、发布机构、版本和链接一起保存。", "视频中的节奏、幅度与动作要求需要结合相应教材和指导理解。刚接触的动作宜在有经验的指导下学习；自然呼吸，不把屏息、疼痛或极限幅度当作完成标准。"] },
      { id: "media-choice", title: "为什么教学不用生成视频替代", paragraphs: ["AI 风景短片适合营造四时氛围；动作教学则需要可靠的身体位置、过程与节奏。看起来流畅的生成动作，仍可能有关节、手指或重心错误。本站将教学示范与文化意象分开组织。", "目前提供官方页面链接，不复制视频文件，也不把公开观看视为已获下载、剪辑和站内播放授权。"] }
    ],
    misconceptions: ["普及版、校园版与竞赛版不应随意混用。", "功法的传统名称本身不证明对应疾病疗效。"],
    scope: ["帮助识别资料版本，不替代具体教学与动作审核。", "官方目录核验不等于每段视频已经逐帧审阅。"]
  },
  {
    id: "art-shoulder-afternoon",
    title: "\u80A9\u9888\u4E3A\u4EC0\u4E48\u603B\u5728\u4E0B\u5348\u53D8\u7D27\uFF1F",
    summary: "\u4ECE\u59FF\u52BF\u3001\u8D1F\u8377\u4E0E\u4F11\u606F\u4E09\u4E2A\u89D2\u5EA6\u7406\u89E3\u80A9\u9888\u7684\u65E5\u5E38\u7D27\u5F20\u3002\u5B83\u66F4\u50CF\u7D2F\u79EF\u7684\u7528\u529B\uFF0C\u800C\u4E0D\u662F\u67D0\u4E2A\u77AC\u95F4\u53D1\u751F\u7684\u201C\u7C98\u8FDE\u201D\u3002",
    regionIds: ["shoulder-neck"],
    type: "\u4E13\u9898",
    tags: ["\u80A9\u9888", "\u4E45\u5750", "\u529E\u516C", "\u7D27\u5F20", "\u7B4B\u819C", "\u4E0B\u5348"],
    cultureTags: ["daoyin", "yinyang"],
    readingMinutes: 6,
    difficulty: "\u5165\u95E8",
    sourceIds: ["src-neumann", "src-gray", "src-schleip"],
    exerciseIds: ["ex-neck-nod", "ex-shoulder-roll", "ex-wall-angel"],
    reviewStatus: "demo_pending_review",
    updatedAt: "2026-11-20",
    keyPoints: [
      "\u4E0B\u5348\u7684\u7D27\u5F20\u611F\u5E38\u5E38\u662F\u4F4E\u5F3A\u5EA6\u7528\u529B\u6301\u7EED\u7D2F\u79EF\u7684\u7ED3\u679C\u3002",
      "\u7B4B\u819C\u662F\u8EAB\u4F53\u7684\u4E00\u90E8\u5206\uFF0C\u4F46\u201C\u6478\u5230\u786C\u7ED3\u201D\u4E0D\u8DB3\u4EE5\u81EA\u6211\u8BCA\u65AD\u3002",
      "\u6E29\u548C\u3001\u53EF\u4E2D\u65AD\u7684\u5C0F\u5E45\u6D3B\u52A8\uFF0C\u6BD4\u5F3A\u884C\u62C9\u4F38\u66F4\u9002\u5408\u4F5C\u4E3A\u65E5\u5E38\u8D77\u70B9\u3002"
    ],
    sections: [
      {
        id: "why-afternoon",
        title: "\u7B80\u660E\u89E3\u91CA",
        paragraphs: [
          "\u80A9\u9888\u5305\u542B\u5934\u3001\u9888\u690E\u3001\u80A9\u80DB\u4E0E\u4E0A\u80F8\u3002\u5750\u7740\u5DE5\u4F5C\u65F6\uFF0C\u5934\u90E8\u9700\u8981\u4FDD\u6301\u4F4D\u7F6E\uFF0C\u624B\u81C2\u9700\u8981\u60AC\u7A7A\u64CD\u4F5C\uFF0C\u80A9\u80DB\u53C8\u88AB\u684C\u9762\u548C\u547C\u5438\u65B9\u5F0F\u9650\u5236\u3002\u8FD9\u4E9B\u9700\u6C42\u5355\u770B\u90FD\u4E0D\u5927\uFF0C\u4F46\u6301\u7EED\u6570\u5C0F\u65F6\u540E\uFF0C\u659C\u65B9\u808C\u4E0A\u675F\u3001\u80A9\u80DB\u63D0\u808C\u7B49\u808C\u7FA4\u4F1A\u4E00\u76F4\u5904\u5728\u4F4E\u5F3A\u5EA6\u5DE5\u4F5C\u72B6\u6001\u3002",
          "\u5230\u4E86\u4E0B\u5348\uFF0C\u4F60\u611F\u5230\u7684\u201C\u7D27\u201D\u53EF\u80FD\u662F\u808C\u8089\u75B2\u52B3\u3001\u6CE8\u610F\u529B\u4E0B\u964D\u3001\u547C\u5438\u53D8\u6D45\u548C\u6D3B\u52A8\u51CF\u5C11\u5171\u540C\u4F5C\u7528\u7684\u7ED3\u679C\u3002\u5B83\u4E0D\u4E00\u5B9A\u610F\u5473\u7740\u7EC4\u7EC7\u53D1\u751F\u4E86\u7ED3\u6784\u6027\u7684\u6539\u53D8\u3002"
        ]
      },
      {
        id: "anatomy",
        title: "\u56FE\u793A\uFF1A\u4E09\u4E2A\u5E38\u88AB\u63D0\u5230\u7684\u7ED3\u6784",
        paragraphs: [
          "\u4E0B\u56FE\u4E3A\u4E8C\u7EF4\u90E8\u4F4D\u793A\u610F\uFF0C\u4EC5\u7528\u4E8E\u5B9A\u4F4D\uFF0C\u4E0D\u662F\u533B\u5B66\u7EA7\u89E3\u5256\u56FE\u3002"
        ],
        figure: {
          caption: "\u56FE 1\uFF5C\u80A9\u9888\u533A\u57DF\u793A\u610F\uFF08\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF09",
          labels: ["\u659C\u65B9\u808C\u4E0A\u675F", "\u80A9\u80DB\u63D0\u808C", "\u9888\u90E8\u7B4B\u819C"]
        }
      },
      {
        id: "what-helps",
        title: "\u53EF\u4EE5\u5C1D\u8BD5\u4EC0\u4E48",
        paragraphs: [
          "\u5148\u6539\u53D8\u8D1F\u8377\uFF1A\u6BCF 40\u201360 \u5206\u949F\u7AD9\u8D77\u6765\u8D70\u52A8\u4E00\u5206\u949F\uFF0C\u8BA9\u624B\u81C2\u79BB\u5F00\u684C\u9762\uFF0C\u89C6\u7EBF\u770B\u5411\u8FDC\u5904\u3002\u76F8\u6BD4\u4E00\u6B21\u6027\u62C9\u4F38\u5341\u5206\u949F\uFF0C\u66F4\u9891\u7E41\u7684\u5C0F\u4E2D\u65AD\u901A\u5E38\u66F4\u5BB9\u6613\u575A\u6301\u3002",
          "\u518D\u52A0\u5165\u4F4E\u5E45\u5EA6\u6D3B\u52A8\uFF1A\u70B9\u5934\u3001\u7F13\u6162\u8F6C\u5934\u3001\u80A9\u80DB\u7ED5\u73AF\uFF0C\u5E45\u5EA6\u4EE5\u201C\u6CA1\u6709\u660E\u663E\u4E0D\u9002\u201D\u4E3A\u754C\u3002\u52A8\u4F5C\u4E0D\u9700\u8981\u8FFD\u6C42\u9178\u80C0\uFF0C\u4E5F\u4E0D\u9700\u8981\u548C\u75BC\u75DB\u8F83\u52B2\u3002"
        ]
      },
      {
        id: "uncertainty",
        title: "\u9002\u7528\u8303\u56F4\u4E0E\u4E0D\u786E\u5B9A\u6027",
        paragraphs: [
          "\u4EE5\u4E0A\u5185\u5BB9\u9002\u7528\u4E8E\u4E00\u822C\u6027\u7684\u65E5\u5E38\u50F5\u786C\u4F53\u9A8C\uFF0C\u4E0D\u7528\u4E8E\u8BCA\u65AD\u3002\u82E5\u80A9\u9888\u4E0D\u9002\u4F34\u968F\u624B\u81C2\u9EBB\u6728\u6216\u65E0\u529B\u3001\u8FD1\u671F\u5916\u4F24\u540E\u51FA\u73B0\u75C7\u72B6\u3001\u591C\u95F4\u75DB\u9192\u3001\u53D1\u70ED\u6216\u4E0D\u660E\u539F\u56E0\u4F53\u91CD\u53D8\u5316\uFF0C\u5E94\u4F18\u5148\u8054\u7CFB\u5F53\u5730\u533B\u7597\u670D\u52A1\u3002",
          "\u201C\u7B4B\u819C\u7C98\u8FDE\u201D\u201C\u7B4B\u819C\u7ED3\u8282\u201D\u8FD9\u7C7B\u8BF4\u6CD5\u5728\u79D1\u666E\u4E2D\u5F88\u5E38\u89C1\uFF0C\u4F46\u89E6\u6478\u5230\u7684\u786C\u611F\u5E76\u4E0D\u80FD\u53EF\u9760\u5730\u533A\u5206\u808C\u8089\u3001\u7B4B\u819C\u4E0E\u5176\u4ED6\u7EC4\u7EC7\u3002\u4E0D\u540C\u8D44\u6599\u5BF9\u7B4B\u819C\u7684\u89D2\u8272\u4ECD\u6709\u4E0D\u540C\u89E3\u91CA\uFF0C\u672C\u9875\u4E0D\u628A\u5355\u4E00\u7406\u8BBA\u5F53\u4F5C\u7ED3\u8BBA\u3002"
        ]
      },
      {
        id: "practice",
        title: "\u5173\u8054\u7EC3\u4E60",
        paragraphs: [
          "\u53EF\u4EE5\u4ECE\u201C\u5750\u59FF\u9888\u90E8\u8F7B\u70B9\u5934\u201D\u548C\u201C\u80A9\u90E8\u6EDA\u52A8\u201D\u5F00\u59CB\uFF0C\u5404\u7EA6 3\u20134 \u5206\u949F\u3002\u7EC3\u4E60\u540E\u8BB0\u5F55\u201C\u66F4\u8212\u670D / \u5DEE\u4E0D\u591A / \u66F4\u4E0D\u8212\u670D / \u4E0D\u786E\u5B9A\u201D\uFF0C\u6BD4\u8FFD\u6C42\u52A8\u4F5C\u5E45\u5EA6\u66F4\u6709\u4FE1\u606F\u4EF7\u503C\u3002"
        ]
      },
      {
        id: "sources",
        title: "\u6765\u6E90",
        paragraphs: [
          "\u672C\u7BC7\u4E3A\u6F14\u793A\u5185\u5BB9\uFF0C\u5C1A\u672A\u5B8C\u6210\u4E13\u4E1A\u5BA1\u6838\u3002\u4E66\u76EE\u5143\u6570\u636E\u5F85\u6838\u9A8C\uFF0C\u6682\u4E0D\u63D0\u4F9B\u9875\u7801\u3001\u6458\u5F55\u6216\u539F\u6587\u94FE\u63A5\u3002"
        ]
      }
    ],
    misconceptions: [
      "\u201C\u6478\u5230\u786C\u7ED3\u5C31\u662F\u7B4B\u819C\u7C98\u8FDE\u201D\uFF1A\u89E6\u6478\u611F\u53D7\u4E0D\u80FD\u66FF\u4EE3\u4E13\u4E1A\u8BC4\u4F30\uFF0C\u4E5F\u4E0D\u80FD\u5355\u72EC\u8BC1\u660E\u7EC4\u7EC7\u7C98\u8FDE\u3002",
      "\u201C\u8D8A\u75DB\u8D8A\u6709\u6548\u201D\uFF1A\u75BC\u75DB\u4E0D\u662F\u7EC3\u4E60\u6709\u6548\u7684\u6307\u6807\uFF1B\u660E\u663E\u75BC\u75DB\u6216\u75C7\u72B6\u52A0\u91CD\u65F6\u5E94\u505C\u6B62\u3002",
      "\u201C\u62C9\u4F38\u65F6\u95F4\u8D8A\u957F\u8D8A\u597D\u201D\uFF1A\u5BF9\u65E5\u5E38\u50F5\u786C\u800C\u8A00\uFF0C\u89C4\u5F8B\u7684\u5C0F\u5E45\u6D3B\u52A8\u548C\u8D1F\u8377\u8C03\u6574\u5F80\u5F80\u66F4\u5B9E\u9645\u3002"
    ],
    scope: [
      "\u9002\u7528\u4E8E\u5E0C\u671B\u5728\u5B66\u4E60\u3001\u5DE5\u4F5C\u95F4\u9699\u589E\u52A0\u6D3B\u52A8\u7684\u666E\u901A\u7528\u6237\u3002",
      "\u4E0D\u9002\u7528\u4E8E\u6025\u6027\u5916\u4F24\u3001\u8FDB\u884C\u6027\u65E0\u529B\u3001\u611F\u89C9\u5F02\u5E38\u6216\u5927\u5C0F\u4FBF\u529F\u80FD\u53D8\u5316\u7684\u8BC4\u4F30\u4E0E\u5904\u7406\u3002",
      "\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF1B\u4E0D\u6784\u6210\u533B\u7597\u5EFA\u8BAE\u3002"
    ]
  },
  {
    id: "art-desk-back",
    title: "\u4E45\u5750\u4E4B\u540E\uFF0C\u80F8\u80CC\u53D1\u751F\u4E86\u4EC0\u4E48",
    summary: "\u80F8\u690E\u65CB\u8F6C\u3001\u80A9\u80DB\u4F4D\u7F6E\u4E0E\u547C\u5438\u65B9\u5F0F\u5171\u540C\u5F71\u54CD\u80F8\u80CC\u611F\u53D7\u3002\u53EA\u62C9\u4F38\u80F8\u808C\uFF0C\u5F80\u5F80\u6F0F\u6389\u4E86\u53E6\u5916\u4E24\u4EF6\u4E8B\u3002",
    regionIds: ["chest-back"],
    type: "\u4E13\u9898",
    tags: ["\u80F8\u80CC", "\u4E45\u5750", "\u80F8\u690E", "\u80A9\u80DB", "\u547C\u5438", "\u529E\u516C"],
    cultureTags: ["yinyang"],
    readingMinutes: 7,
    difficulty: "\u5165\u95E8",
    sourceIds: ["src-neumann", "src-schleip", "src-myofascial"],
    exerciseIds: ["ex-thoracic-rotation", "ex-doorway-chest", "ex-cat-cow"],
    reviewStatus: "demo_pending_review",
    updatedAt: "2026-11-22",
    keyPoints: [
      "\u80F8\u80CC\u6D3B\u52A8\u5305\u62EC\u80F8\u690E\u3001\u80A9\u80DB\u3001\u808B\u9AA8\u4E0E\u547C\u5438\u7684\u534F\u540C\u3002",
      "\u542B\u80F8\u59FF\u52BF\u4E0D\u662F\u201C\u9519\u8BEF\u59FF\u52BF\u201D\uFF0C\u4F46\u957F\u65F6\u95F4\u4FDD\u6301\u540C\u4E00\u59FF\u52BF\u4F1A\u51CF\u5C11\u6D3B\u52A8\u53D8\u5316\u3002",
      "\u65CB\u8F6C\u4E0E\u4F38\u5C55\u7EC3\u4E60\u5E94\u4FDD\u6301\u8212\u9002\uFF0C\u4E0D\u9700\u8981\u8FFD\u6C42\u201C\u5494\u54D2\u201D\u58F0\u3002"
    ],
    sections: [
      {
        id: "explain",
        title: "\u7B80\u660E\u89E3\u91CA",
        paragraphs: [
          "\u80F8\u690E\u662F\u80CC\u90E8\u4E2D\u6BB5\u7684\u6D3B\u52A8\u67A2\u7EBD\u3002\u5B83\u5141\u8BB8\u8EAF\u5E72\u65CB\u8F6C\u3001\u4FA7\u5C48\u4E0E\u4F38\u5C55\uFF0C\u4E5F\u4E3A\u80A9\u80DB\u63D0\u4F9B\u53EF\u4EE5\u6ED1\u52A8\u7684\u5E95\u5EA7\u3002\u4E45\u5750\u65F6\uFF0C\u80F8\u690E\u957F\u65F6\u95F4\u4FDD\u6301\u76F8\u8FD1\u89D2\u5EA6\uFF0C\u80A9\u80DB\u4E5F\u8F83\u5C11\u4E0A\u56DE\u65CB\uFF0C\u80F8\u5927\u808C\u4E0E\u80CC\u9614\u808C\u5219\u5904\u5728\u76F8\u5BF9\u56FA\u5B9A\u7684\u957F\u5EA6\u3002",
          "\u56E0\u6B64\uFF0C\u201C\u4E45\u5750\u540E\u80F8\u80CC\u7D27\u201D\u901A\u5E38\u4E0D\u662F\u4E00\u4E2A\u70B9\u7684\u95EE\u9898\u3002\u628A\u80F8\u690E\u65CB\u8F6C\u3001\u80A9\u80DB\u6D3B\u52A8\u548C\u547C\u5438\u653E\u5728\u4E00\u8D77\u770B\uFF0C\u624D\u66F4\u63A5\u8FD1\u65E5\u5E38\u52A8\u4F5C\u7684\u771F\u5B9E\u60C5\u51B5\u3002"
        ]
      },
      {
        id: "figure",
        title: "\u56FE\u793A\uFF1A\u80F8\u80CC\u7684\u53C2\u4E0E\u65B9\u5F0F",
        paragraphs: ["\u4E0B\u56FE\u4E3A\u4E8C\u7EF4\u90E8\u4F4D\u793A\u610F\uFF0C\u4EC5\u7528\u4E8E\u5B9A\u4F4D\uFF0C\u4E0D\u662F\u533B\u5B66\u7EA7\u89E3\u5256\u56FE\u3002"],
        figure: {
          caption: "\u56FE 2\uFF5C\u80F8\u80CC\u533A\u57DF\u793A\u610F\uFF08\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF09",
          labels: ["\u80F8\u5927\u808C", "\u80CC\u9614\u808C", "\u80F8\u8170\u7B4B\u819C"]
        }
      },
      {
        id: "breathing",
        title: "\u547C\u5438\u4E0D\u662F\u9644\u52A0\u9879",
        paragraphs: [
          "\u547C\u5438\u65F6\uFF0C\u808B\u9AA8\u4E0E\u80F8\u5ED3\u4F1A\u6301\u7EED\u505A\u5C0F\u5E45\u8FD0\u52A8\u3002\u5982\u679C\u547C\u5438\u957F\u671F\u505C\u7559\u5728\u6D45\u800C\u5FEB\u7684\u6A21\u5F0F\uFF0C\u80F8\u80CC\u7684\u6D3B\u52A8\u53D8\u5316\u4F1A\u66F4\u5C11\u3002\u7EC3\u4E60\u65F6\u4E0D\u5FC5\u523B\u610F\u6DF1\u547C\u5438\uFF0C\u53EA\u8981\u8BA9\u547C\u6C14\u81EA\u7136\u5EF6\u957F\u4E00\u70B9\uFF0C\u89C2\u5BDF\u808B\u9AA8\u4E0E\u540E\u80CC\u6709\u6CA1\u6709\u8F7B\u5FAE\u79FB\u52A8\u3002"
        ]
      },
      {
        id: "uncertainty",
        title: "\u9002\u7528\u8303\u56F4\u4E0E\u4E0D\u786E\u5B9A\u6027",
        paragraphs: [
          "\u80F8\u80CC\u4E0D\u9002\u53EF\u80FD\u4E0E\u5750\u59FF\u3001\u8D1F\u8377\u3001\u7761\u7720\u548C\u538B\u529B\u5171\u540C\u76F8\u5173\u3002\u5F71\u50CF\u68C0\u67E5\u53D1\u73B0\u7684\u7ED3\u6784\u53D8\u5316\uFF0C\u4E5F\u4E0D\u4E00\u5B9A\u4E0E\u75BC\u75DB\u4F4D\u7F6E\u4E00\u4E00\u5BF9\u5E94\u3002",
          "\u201C\u7B4B\u819C\u94FE\u201D\u793A\u610F\u56FE\u53EF\u4EE5\u5E2E\u52A9\u5EFA\u7ACB\u6574\u4F53\u89C2\uFF0C\u4F46\u5B83\u4E0D\u662F\u4E2A\u4F53\u8BCA\u65AD\u5DE5\u5177\u3002\u4E0D\u540C\u8D44\u6599\u5BF9\u94FE\u6761\u7684\u5177\u4F53\u8FDE\u63A5\u4E0E\u4F5C\u7528\u4ECD\u6709\u4E89\u8BBA\u3002\u82E5\u51FA\u73B0\u80F8\u75DB\u3001\u547C\u5438\u56F0\u96BE\u3001\u660E\u663E\u5FC3\u60B8\u6216\u4E0D\u660E\u539F\u56E0\u7684\u6301\u7EED\u80CC\u75DB\uFF0C\u5E94\u53CA\u65F6\u8054\u7CFB\u5F53\u5730\u533B\u7597\u670D\u52A1\u3002"
        ]
      },
      {
        id: "practice",
        title: "\u5173\u8054\u7EC3\u4E60",
        paragraphs: [
          "\u201C\u5750\u59FF\u80F8\u690E\u65CB\u8F6C\u201D\u201C\u95E8\u6846\u80F8\u808C\u4F38\u5C55\u201D\u548C\u201C\u732B\u725B\u5F0F\u810A\u67F1\u6D3B\u52A8\u201D\u8986\u76D6\u4E86\u65CB\u8F6C\u3001\u80F8\u524D\u4E0E\u810A\u67F1\u7684\u8FDE\u7EED\u6D3B\u52A8\u3002\u5148\u9009\u4E00\u4E2A\uFF0C\u5728\u8212\u9002\u8303\u56F4\u5185\u5B8C\u6210 3\u20135 \u5206\u949F\u5373\u53EF\u3002"
        ]
      },
      {
        id: "sources",
        title: "\u6765\u6E90",
        paragraphs: ["\u672C\u7BC7\u4E3A\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002\u6765\u6E90\u5B57\u6BB5\u5C1A\u672A\u6838\u9A8C\uFF0C\u4E0D\u63D0\u4F9B\u9875\u7801\u4E0E\u6458\u5F55\u3002"]
      }
    ],
    misconceptions: [
      "\u201C\u542B\u80F8\u4E00\u5B9A\u662F\u9519\u8BEF\u59FF\u52BF\u201D\uFF1A\u59FF\u52BF\u662F\u52A8\u6001\u7684\uFF1B\u77ED\u65F6\u95F4\u542B\u80F8\u5E76\u4E0D\u7B49\u4E8E\u635F\u4F24\u3002",
      "\u201C\u62C9\u4F38\u65F6\u542C\u5230\u54CD\u58F0\u5C31\u662F\u677E\u5F00\u4E86\u201D\uFF1A\u5173\u8282\u54CD\u58F0\u4E0E\u201C\u677E\u5F00\u201D\u6CA1\u6709\u53EF\u9760\u7684\u5BF9\u5E94\u5173\u7CFB\u3002",
      "\u201C\u80F8\u80CC\u7D27\u5C31\u8981\u62FC\u547D\u540E\u4EF0\u201D\uFF1A\u8FC7\u5EA6\u540E\u4EF0\u53EF\u80FD\u8BA9\u8170\u690E\u4EE3\u507F\uFF0C\u5E94\u5148\u6062\u590D\u80F8\u690E\u7684\u7CBE\u7EC6\u6D3B\u52A8\u3002"
    ],
    scope: [
      "\u9002\u7528\u4E8E\u4E45\u5750\u540E\u5E0C\u671B\u589E\u52A0\u80F8\u80CC\u6D3B\u52A8\u53D8\u5316\u7684\u666E\u901A\u7528\u6237\u3002",
      "\u4E0D\u9002\u7528\u4E8E\u80F8\u75DB\u3001\u547C\u5438\u56F0\u96BE\u3001\u6025\u6027\u80CC\u75DB\u4F34\u795E\u7ECF\u75C7\u72B6\u7684\u8BC4\u4F30\u3002",
      "\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF1B\u4E0D\u6784\u6210\u533B\u7597\u5EFA\u8BAE\u3002"
    ]
  },
  {
    id: "art-hip-basics",
    title: "\u8BA4\u8BC6\u9ACB\u90E8\uFF1A\u6D3B\u52A8\u4ECE\u54EA\u91CC\u5F00\u59CB",
    summary: "\u9ACB\u90E8\u6D3B\u52A8\u4E0D\u7B49\u4E8E\u201C\u5F00\u9ACB\u201D\u3002\u5C48\u4F38\u3001\u65CB\u8F6C\u4E0E\u5355\u817F\u7A33\u5B9A\uFF0C\u662F\u8D70\u8DEF\u548C\u8D77\u8EAB\u65F6\u66F4\u5E38\u7528\u7684\u80FD\u529B\u3002",
    regionIds: ["hip"],
    type: "\u4E13\u9898",
    tags: ["\u9ACB\u90E8", "\u9ACB\u94F0\u94FE", "\u81C0\u4E2D\u808C", "\u8D70\u8DEF", "\u4E45\u5750", "\u7A33\u5B9A"],
    cultureTags: ["wuxing"],
    readingMinutes: 6,
    difficulty: "\u5165\u95E8",
    sourceIds: ["src-neumann", "src-gray", "src-myofascial"],
    exerciseIds: ["ex-hip-hinge", "ex-hip-90-90", "ex-side-lying-leg"],
    reviewStatus: "demo_pending_review",
    updatedAt: "2026-11-18",
    keyPoints: [
      "\u9ACB\u662F\u7403\u7A9D\u5173\u8282\uFF0C\u4F46\u5B83\u7684\u6D3B\u52A8\u79BB\u4E0D\u5F00\u9AA8\u76C6\u4E0E\u8EAF\u5E72\u3002",
      "\u9ACB\u94F0\u94FE\u662F\u65E5\u5E38\u6700\u5B9E\u7528\u7684\u52A8\u4F5C\u4E4B\u4E00\uFF1A\u5F2F\u8170\u53D6\u7269\u3001\u5750\u4E0B\u4E0E\u8D77\u8EAB\u90FD\u4F1A\u7528\u5230\u3002",
      "\u201C\u5F00\u9ACB\u201D\u5E45\u5EA6\u4E0D\u662F\u76EE\u6807\uFF1B\u80FD\u63A7\u5236\u7684\u6D3B\u52A8\u8303\u56F4\u66F4\u6709\u610F\u4E49\u3002"
    ],
    sections: [
      {
        id: "explain",
        title: "\u7B80\u660E\u89E3\u91CA",
        paragraphs: [
          "\u9ACB\u5173\u8282\u8FDE\u63A5\u9AA8\u76C6\u4E0E\u80A1\u9AA8\u3002\u5B83\u5141\u8BB8\u817F\u5411\u524D\u62AC\u3001\u5411\u540E\u4F38\u3001\u5411\u5916\u5C55\u548C\u65CB\u8F6C\u3002\u8D70\u8DEF\u65F6\uFF0C\u5355\u817F\u652F\u6491\u8FD8\u9700\u8981\u81C0\u4E2D\u808C\u7B49\u808C\u7FA4\u7A33\u5B9A\u9AA8\u76C6\uFF1B\u5750\u4E0B\u4E0E\u8D77\u8EAB\u5219\u4F9D\u8D56\u9ACB\u5C48\u4F38\u4E0E\u8EAF\u5E72\u534F\u540C\u3002",
          "\u4E45\u5750\u4F1A\u8BA9\u9ACB\u957F\u671F\u5904\u5728\u5C48\u66F2\u4F4D\u7F6E\u3002\u4F46\u201C\u5C48\u66F2\u592A\u4E45\u201D\u5E76\u4E0D\u81EA\u52A8\u7B49\u4E8E\u808C\u8089\u7F29\u77ED\u6216\u75BC\u75DB\uFF1B\u66F4\u503C\u5F97\u5173\u6CE8\u7684\u662F\uFF0C\u4F60\u662F\u5426\u8FD8\u6709\u673A\u4F1A\u7EC3\u4E60\u5176\u4ED6\u65B9\u5411\u7684\u6D3B\u52A8\uFF0C\u5E76\u5728\u52A8\u4F5C\u4E2D\u4FDD\u6301\u63A7\u5236\u3002"
        ]
      },
      {
        id: "figure",
        title: "\u56FE\u793A\uFF1A\u9ACB\u90E8\u7684\u4E09\u4E2A\u89C2\u5BDF\u70B9",
        paragraphs: ["\u4E0B\u56FE\u4E3A\u4E8C\u7EF4\u90E8\u4F4D\u793A\u610F\uFF0C\u4EC5\u7528\u4E8E\u5B9A\u4F4D\uFF0C\u4E0D\u662F\u533B\u5B66\u7EA7\u89E3\u5256\u56FE\u3002"],
        figure: {
          caption: "\u56FE 3\uFF5C\u9ACB\u90E8\u533A\u57DF\u793A\u610F\uFF08\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF09",
          labels: ["\u81C0\u4E2D\u808C", "\u9AC2\u8170\u808C", "\u9ACB\u5173\u8282\u4E0E\u5173\u8282\u56CA"]
        }
      },
      {
        id: "hinge",
        title: "\u4E3A\u4EC0\u4E48\u5148\u5B66\u9ACB\u94F0\u94FE",
        paragraphs: [
          "\u9ACB\u94F0\u94FE\u662F\u201C\u81C0\u90E8\u5411\u540E\u3001\u8EAF\u5E72\u524D\u503E\u3001\u810A\u67F1\u4FDD\u6301\u81EA\u7136\u201D\u7684\u52A8\u4F5C\u3002\u5B83\u4E0D\u662F\u6DF1\u8E72\uFF0C\u4E5F\u4E0D\u662F\u5F2F\u8170\u6478\u811A\u3002\u5B66\u4F1A\u7528\u9ACB\u5206\u62C5\u5F2F\u8170\u7684\u8D1F\u8377\uFF0C\u6BD4\u8FFD\u6C42\u66F4\u5927\u7684\u5F00\u9ACB\u5E45\u5EA6\u66F4\u8D34\u8FD1\u65E5\u5E38\u3002",
          "\u7EC3\u4E60\u65F6\u53EF\u4EE5\u5148\u7528\u4E00\u6839\u68CD\u5B50\u8D34\u5728\u80CC\u540E\uFF0C\u5E2E\u52A9\u611F\u53D7\u9AA8\u76C6\u4E0E\u8EAF\u5E72\u7684\u89D2\u5EA6\u53D8\u5316\uFF1B\u82E5\u6CA1\u6709\u68CD\u5B50\uFF0C\u7528\u624B\u6276\u4F4F\u9ACB\u90E8\u5373\u53EF\u3002"
        ]
      },
      {
        id: "uncertainty",
        title: "\u9002\u7528\u8303\u56F4\u4E0E\u4E0D\u786E\u5B9A\u6027",
        paragraphs: [
          "\u9ACB\u90E8\u5F39\u54CD\u3001\u8179\u80A1\u6C9F\u75BC\u75DB\u6216\u6DF1\u90E8\u5361\u987F\u611F\u9700\u8981\u4E13\u4E1A\u8BC4\u4F30\u3002\u5F39\u54CD\u672C\u8EAB\u4E0D\u4E00\u5B9A\u4EE3\u8868\u635F\u4F24\uFF0C\u4E5F\u4E0D\u5E94\u901A\u8FC7\u5F3A\u884C\u52A0\u5927\u5E45\u5EA6\u6765\u5904\u7406\u3002",
          "\u82E5\u8FD1\u671F\u53D1\u751F\u8DCC\u5012\u3001\u5916\u4F24\u540E\u65E0\u6CD5\u8D1F\u91CD\uFF0C\u6216\u4F34\u53D1\u70ED\u3001\u7EA2\u80BF\u70ED\u75DB\uFF0C\u5E94\u53CA\u65F6\u5C31\u533B\u3002\u6F14\u793A\u52A8\u4F5C\u548C\u5242\u91CF\u5747\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002"
        ]
      },
      {
        id: "practice",
        title: "\u5173\u8054\u7EC3\u4E60",
        paragraphs: [
          "\u4ECE\u201C\u9ACB\u94F0\u94FE\u5165\u95E8\u201D\u5F00\u59CB\uFF0C\u518D\u5C1D\u8BD5\u201C90/90 \u9ACB\u90E8\u8F6C\u6362\u201D\u4E0E\u201C\u4FA7\u5367\u9ACB\u5916\u5C55\u201D\u3002\u6BCF\u4E2A\u52A8\u4F5C\u4E4B\u95F4\u53EF\u4EE5\u4F11\u606F\uFF0C\u4E0D\u9700\u8981\u4E00\u6B21\u505A\u5B8C\u3002"
        ]
      },
      {
        id: "sources",
        title: "\u6765\u6E90",
        paragraphs: ["\u672C\u7BC7\u4E3A\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002\u6765\u6E90\u5B57\u6BB5\u5F85\u6838\u9A8C\uFF0C\u4E0D\u63D0\u4F9B\u9875\u7801\u4E0E\u6458\u5F55\u3002"]
      }
    ],
    misconceptions: [
      "\u201C\u5F00\u9ACB\u5E45\u5EA6\u8D8A\u5927\u8D8A\u597D\u201D\uFF1A\u6D3B\u52A8\u8303\u56F4\u9700\u8981\u4E0E\u63A7\u5236\u3001\u8212\u9002\u5EA6\u4E00\u8D77\u8003\u8651\u3002",
      "\u201C\u9ACB\u90E8\u7D27\u5C31\u8981\u538B\u817F\u201D\uFF1A\u5F3A\u884C\u538B\u817F\u53EF\u80FD\u8D85\u8FC7\u5F53\u524D\u53EF\u63A7\u8303\u56F4\uFF0C\u5C24\u5176\u5728\u6709\u75BC\u75DB\u65F6\u3002",
      "\u201C\u5F39\u54CD\u8BF4\u660E\u5173\u8282\u9519\u4F4D\u201D\uFF1A\u5F39\u54CD\u7684\u539F\u56E0\u5F88\u591A\uFF0C\u4E0D\u80FD\u51ED\u58F0\u97F3\u81EA\u6211\u8BCA\u65AD\u3002"
    ],
    scope: [
      "\u9002\u7528\u4E8E\u5E0C\u671B\u6539\u5584\u65E5\u5E38\u6D3B\u52A8\u4F53\u9A8C\u3001\u5B66\u4E60\u9ACB\u94F0\u94FE\u7684\u666E\u901A\u7528\u6237\u3002",
      "\u4E0D\u9002\u7528\u4E8E\u6025\u6027\u9ACB\u90E8\u5916\u4F24\u3001\u65E0\u6CD5\u8D1F\u91CD\u3001\u53D1\u70ED\u6216\u7EA2\u80BF\u70ED\u75DB\u7684\u8BC4\u4F30\u3002",
      "\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF1B\u4E0D\u6784\u6210\u533B\u7597\u5EFA\u8BAE\u3002"
    ]
  },
  {
    id: "art-what-is-fascia",
    title: "\u7B4B\u819C\u662F\u4EC0\u4E48\uFF1A\u4E00\u4E2A\u4ECD\u5728\u53D1\u5C55\u7684\u6982\u5FF5",
    summary: "\u7B4B\u819C\u662F\u7ED3\u7F14\u7EC4\u7EC7\u7684\u4E00\u90E8\u5206\uFF0C\u4F46\u5B83\u4E0D\u662F\u201C\u6392\u6BD2\u901A\u9053\u201D\uFF0C\u4E5F\u4E0D\u80FD\u7528\u4E00\u5F20\u7B4B\u819C\u94FE\u793A\u610F\u56FE\u89E3\u91CA\u6240\u6709\u4E0D\u9002\u3002",
    regionIds: ["shoulder-neck", "chest-back", "hip"],
    type: "\u6982\u5FF5",
    tags: ["\u7B4B\u819C", "\u7ED3\u7F14\u7EC4\u7EC7", "\u6982\u5FF5", "\u7B4B\u819C\u94FE", "\u8BC1\u636E", "\u57FA\u7840"],
    cultureTags: ["yinyang"],
    readingMinutes: 8,
    difficulty: "\u5165\u95E8",
    sourceIds: ["src-schleip", "src-myofascial", "src-research-pending"],
    exerciseIds: ["ex-cat-cow", "ex-shoulder-roll"],
    reviewStatus: "demo_pending_review",
    updatedAt: "2026-11-15",
    keyPoints: [
      "\u7B4B\u819C\u662F\u904D\u5E03\u5168\u8EAB\u7684\u7ED3\u7F14\u7EC4\u7EC7\u7F51\u7EDC\uFF0C\u5305\u88F9\u5E76\u8FDE\u63A5\u808C\u8089\u3001\u5668\u5B98\u4E0E\u5176\u4ED6\u7ED3\u6784\u3002",
      "\u7B4B\u819C\u94FE\u662F\u6709\u7528\u7684\u6559\u5B66\u793A\u610F\uFF0C\u4F46\u4E0D\u662F\u4E2A\u4F53\u8BCA\u65AD\u6216\u201C\u5835\u585E\u201D\u8BC1\u636E\u3002",
      "\u5173\u4E8E\u7B4B\u819C\u7684\u7814\u7A76\u4ECD\u5728\u53D1\u5C55\uFF0C\u79D1\u666E\u8868\u8FBE\u5E94\u533A\u5206\u4E8B\u5B9E\u3001\u7406\u8BBA\u4E0E\u7814\u7A76\u5047\u8BBE\u3002"
    ],
    sections: [
      {
        id: "definition",
        title: "\u7B80\u660E\u89E3\u91CA",
        paragraphs: [
          "\u7B4B\u819C\uFF08fascia\uFF09\u901A\u5E38\u6307\u904D\u5E03\u5168\u8EAB\u7684\u7ED3\u7F14\u7EC4\u7EC7\uFF0C\u5305\u62EC\u5305\u88F9\u808C\u8089\u7684\u7B4B\u819C\u5C42\u3001\u5206\u9694\u7ED3\u6784\u7684\u95F4\u9694\u4EE5\u53CA\u8FDE\u63A5\u7EC4\u7EC7\u7684\u7F51\u7EDC\u3002\u5B83\u542B\u6709\u80F6\u539F\u7EA4\u7EF4\u3001\u5F39\u6027\u7EA4\u7EF4\u4E0E\u591A\u79CD\u7EC6\u80DE\uFF0C\u53C2\u4E0E\u652F\u6301\u3001\u6ED1\u52A8\u4E0E\u611F\u89C9\u53CD\u9988\u3002",
          "\u66F4\u51C6\u786E\u7684\u8BF4\u6CD5\u662F\uFF1A\u7B4B\u819C\u662F\u8EAB\u4F53\u7ED3\u6784\u7684\u4E00\u90E8\u5206\uFF0C\u53C2\u4E0E\u529B\u91CF\u4F20\u9012\u4E0E\u672C\u4F53\u611F\u89C9\uFF1B\u4F46\u5B83\u4E0D\u662F\u4E00\u6761\u53EF\u4EE5\u201C\u758F\u901A\u201D\u7684\u7BA1\u9053\uFF0C\u4E5F\u4E0D\u662F\u72EC\u7ACB\u4E8E\u795E\u7ECF\u7CFB\u7EDF\u548C\u808C\u8089\u7684\u201C\u7B2C\u4E8C\u9AA8\u67B6\u201D\u3002"
        ]
      },
      {
        id: "figure",
        title: "\u56FE\u793A\uFF1A\u793A\u610F\u4E0E\u8BCA\u65AD\u4E4B\u95F4\u7684\u8DDD\u79BB",
        paragraphs: [
          "\u7B4B\u819C\u94FE\u793A\u610F\u56FE\u628A\u8EAB\u4F53\u753B\u6210\u8FDE\u7EED\u7684\u7EBF\u8DEF\uFF0C\u7528\u4E8E\u5E2E\u52A9\u5B66\u4E60\u8005\u7406\u89E3\u6574\u4F53\u8FDE\u63A5\u3002\u4E0B\u56FE\u4E3A\u6559\u5B66\u793A\u610F\uFF0C\u4E0D\u662F\u533B\u5B66\u7EA7\u89E3\u5256\u56FE\uFF0C\u4E5F\u4E0D\u4EE3\u8868\u4E2A\u4EBA\u8EAB\u4E0A\u7684\u771F\u5B9E\u5F20\u529B\u5206\u5E03\u3002"
        ],
        figure: {
          caption: "\u56FE 4\uFF5C\u7B4B\u819C\u8FDE\u63A5\u793A\u610F\uFF08\u6559\u5B66\u793A\u610F\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF09",
          labels: ["\u6D45\u5C42\u7B4B\u819C", "\u808C\u95F4\u9694", "\u80F8\u8170\u7B4B\u819C"]
        }
      },
      {
        id: "theories",
        title: "\u4E0D\u540C\u8D44\u6599\u7684\u89E3\u91CA",
        paragraphs: [
          "\u4E00\u4E9B\u8D44\u6599\u5F3A\u8C03\u7B4B\u819C\u7684\u529B\u5B66\u4F20\u9012\u4E0E\u6ED1\u52A8\uFF0C\u53E6\u4E00\u4E9B\u66F4\u5173\u6CE8\u5B83\u4E0E\u795E\u7ECF\u3001\u514D\u75AB\u548C\u5185\u5206\u6CCC\u7684\u4EA4\u4E92\u3002\u8FD9\u4E9B\u89C6\u89D2\u5E76\u4E0D\u5B8C\u5168\u4E00\u81F4\uFF0C\u7814\u7A76\u4E5F\u4ECD\u5728\u79EF\u7D2F\u3002",
          "\u56E0\u6B64\uFF0C\u672C\u7AD9\u5728\u63D0\u5230\u201C\u7B4B\u819C\u201D\u65F6\uFF0C\u4F1A\u5C3D\u91CF\u533A\u5206\uFF1A\u89E3\u5256\u4E8B\u5B9E\u3001\u4F5C\u8005\u7406\u8BBA\u3001\u7814\u7A76\u53D1\u73B0\u4E0E\u64CD\u4F5C\u5EFA\u8BAE\u3002\u770B\u5230\u201C\u7814\u7A76\u7ED3\u679C\u201D\u4E5F\u4E0D\u7B49\u4E8E\u67D0\u9879\u7EC3\u4E60\u7684\u7597\u6548\u5DF2\u7ECF\u83B7\u5F97\u5F3A\u8BC1\u636E\u652F\u6301\u3002"
        ]
      },
      {
        id: "uncertainty",
        title: "\u9002\u7528\u8303\u56F4\u4E0E\u4E0D\u786E\u5B9A\u6027",
        paragraphs: [
          "\u76EE\u524D\u6CA1\u6709\u53EF\u9760\u65B9\u6CD5\u8BA9\u666E\u901A\u7528\u6237\u5728\u5BB6\u4E2D\u5224\u65AD\u201C\u7B4B\u819C\u662F\u5426\u7C98\u8FDE\u201D\u3002\u89E6\u6478\u3001\u75BC\u75DB\u548C\u6D3B\u52A8\u53D7\u9650\u53EF\u4EE5\u7531\u591A\u79CD\u7EC4\u7EC7\u4E0E\u56E0\u7D20\u5171\u540C\u9020\u6210\u3002",
          "\u4E0D\u63D0\u4F9B\u201C\u7B4B\u819C\u6392\u6BD2\u201D\u201C\u677E\u89E3\u7C98\u8FDE\u201D\u201C\u6C38\u4E45\u77EB\u6B63\u201D\u7B49\u627F\u8BFA\u3002\u82E5\u6709\u4EBA\u7528\u8FD9\u7C7B\u8BF4\u6CD5\u63A8\u9500\u9AD8\u98CE\u9669\u64CD\u4F5C\uFF0C\u5EFA\u8BAE\u4FDD\u6301\u8C28\u614E\u5E76\u54A8\u8BE2\u5408\u683C\u7684\u533B\u7597\u6216\u5EB7\u590D\u4E13\u4E1A\u4EBA\u5458\u3002"
        ]
      },
      {
        id: "practice",
        title: "\u5173\u8054\u7EC3\u4E60",
        paragraphs: [
          "\u7406\u89E3\u6982\u5FF5\u4E4B\u540E\uFF0C\u4ECD\u8981\u56DE\u5230\u5177\u4F53\u52A8\u4F5C\uFF1A\u6E29\u548C\u7684\u810A\u67F1\u6D3B\u52A8\u4E0E\u80A9\u90E8\u6D3B\u52A8\u53EF\u4EE5\u4F5C\u4E3A\u89C2\u5BDF\u8EAB\u4F53\u53CD\u5E94\u7684\u8D77\u70B9\u3002\u7EC3\u4E60\u7684\u76EE\u6807\u662F\u6D3B\u52A8\u4F53\u9A8C\uFF0C\u800C\u4E0D\u662F\u201C\u6E05\u7406\u7B4B\u819C\u201D\u3002"
        ]
      },
      {
        id: "sources",
        title: "\u6765\u6E90",
        paragraphs: ["\u672C\u7BC7\u4E3A\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002\u7814\u7A76\u8D44\u6599\u5C1A\u672A\u5BFC\u5165\uFF0C\u4E0D\u5C55\u793A\u5177\u4F53\u8BBA\u6587\u3001\u9875\u7801\u6216\u7ED3\u8BBA\u3002"]
      }
    ],
    misconceptions: [
      "\u201C\u7B4B\u819C\u53EF\u4EE5\u6392\u6BD2\u201D\uFF1A\u7B4B\u819C\u4E0D\u662F\u6392\u6BD2\u5668\u5B98\uFF0C\u6B64\u7C7B\u8BF4\u6CD5\u7F3A\u4E4F\u53EF\u9760\u4F9D\u636E\u3002",
      "\u201C\u7B4B\u819C\u94FE\u793A\u610F\u56FE\u5C31\u662F\u6211\u7684\u95EE\u9898\u5730\u56FE\u201D\uFF1A\u793A\u610F\u56FE\u662F\u6559\u5B66\u5DE5\u5177\uFF0C\u4E0D\u80FD\u7528\u4E8E\u4E2A\u4EBA\u8BCA\u65AD\u3002",
      "\u201C\u7B4B\u819C\u677E\u89E3\u5FC5\u987B\u5F88\u75DB\u201D\uFF1A\u8212\u9002\u3001\u53EF\u63A7\u7684\u6D3B\u52A8\u66F4\u9002\u5408\u4F5C\u4E3A\u65E5\u5E38\u8D77\u70B9\u3002"
    ],
    scope: [
      "\u9002\u7528\u4E8E\u5E0C\u671B\u5EFA\u7ACB\u57FA\u7840\u6982\u5FF5\u7684\u666E\u901A\u8BFB\u8005\u3002",
      "\u4E0D\u7528\u4E8E\u5224\u65AD\u4E2A\u4EBA\u7B4B\u819C\u72B6\u6001\u3001\u75BC\u75DB\u539F\u56E0\u6216\u6CBB\u7597\u6548\u679C\u3002",
      "\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF1B\u4E0D\u6784\u6210\u533B\u7597\u5EFA\u8BAE\u3002"
    ]
  },
  {
    id: "art-pain-uncertainty",
    title: "\u75BC\u75DB\u3001\u7D27\u5F20\u4E0E\u6D3B\u52A8\uFF1A\u54EA\u4E9B\u662F\u4E8B\u5B9E\uFF0C\u54EA\u4E9B\u8FD8\u4E0D\u786E\u5B9A",
    summary: "\u75BC\u75DB\u5F88\u5C11\u7531\u5355\u4E00\u7EC4\u7EC7\u5355\u72EC\u51B3\u5B9A\u3002\u4E86\u89E3\u4E0D\u786E\u5B9A\u6027\uFF0C\u53CD\u800C\u80FD\u5E2E\u52A9\u4F60\u505A\u51FA\u66F4\u7A33\u59A5\u7684\u65E5\u5E38\u9009\u62E9\u3002",
    regionIds: ["shoulder-neck", "chest-back", "hip"],
    type: "\u7814\u7A76\u89E3\u8BFB",
    tags: ["\u75BC\u75DB", "\u7D27\u5F20", "\u8BC1\u636E", "\u4E0D\u786E\u5B9A\u6027", "\u795E\u7ECF", "\u5B89\u5168"],
    cultureTags: [],
    readingMinutes: 9,
    difficulty: "\u8FDB\u9636",
    sourceIds: ["src-research-pending", "src-schleip", "src-neumann"],
    exerciseIds: ["ex-neck-nod", "ex-cat-cow", "ex-hip-hinge"],
    reviewStatus: "demo_pending_review",
    updatedAt: "2026-11-10",
    keyPoints: [
      "\u75BC\u75DB\u662F\u4E00\u79CD\u4FDD\u62A4\u6027\u4F53\u9A8C\uFF0C\u53D7\u7EC4\u7EC7\u3001\u795E\u7ECF\u3001\u60C5\u7EEA\u4E0E\u73AF\u5883\u5171\u540C\u5F71\u54CD\u3002",
      "\u5F71\u50CF\u53D1\u73B0\u7684\u7ED3\u6784\u53D8\u5316\u4E0D\u603B\u80FD\u89E3\u91CA\u75BC\u75DB\uFF0C\u53CD\u4E4B\u4EA6\u7136\u3002",
      "\u65E5\u5E38\u6D3B\u52A8\u7684\u76EE\u6807\u5E94\u662F\u53EF\u6301\u7EED\u7684\u53C2\u4E0E\uFF0C\u800C\u4E0D\u662F\u8FFD\u6C42\u201C\u96F6\u75BC\u75DB\u201D\u3002"
    ],
    sections: [
      {
        id: "pain",
        title: "\u7B80\u660E\u89E3\u91CA",
        paragraphs: [
          "\u75BC\u75DB\u4E0D\u662F\u8EAB\u4F53\u67D0\u4E2A\u90E8\u4F4D\u76F4\u63A5\u53D1\u51FA\u7684\u201C\u635F\u574F\u8B66\u62A5\u201D\u3002\u5B83\u6D89\u53CA\u795E\u7ECF\u4FE1\u53F7\u3001\u6CE8\u610F\u529B\u3001\u9884\u671F\u3001\u7761\u7720\u548C\u538B\u529B\u7B49\u591A\u79CD\u56E0\u7D20\u3002\u540C\u6837\u7684\u7EC4\u7EC7\u53D8\u5316\uFF0C\u5728\u4E0D\u540C\u4EBA\u8EAB\u4E0A\u53EF\u80FD\u4EA7\u751F\u5B8C\u5168\u4E0D\u540C\u7684\u4F53\u9A8C\u3002",
          "\u8FD9\u5E76\u4E0D\u610F\u5473\u7740\u75BC\u75DB\u201C\u53EA\u662F\u5FC3\u7406\u4F5C\u7528\u201D\uFF0C\u4E5F\u4E0D\u610F\u5473\u7740\u6240\u6709\u75BC\u75DB\u90FD\u65E0\u9700\u68C0\u67E5\u3002\u5B83\u63D0\u9192\u6211\u4EEC\uFF1A\u628A\u75BC\u75DB\u7B80\u5355\u5F52\u56E0\u4E8E\u201C\u7B4B\u819C\u7C98\u8FDE\u201D\u6216\u201C\u59FF\u52BF\u9519\u8BEF\u201D\uFF0C\u5F80\u5F80\u8FC7\u5EA6\u7B80\u5316\u4E86\u95EE\u9898\u3002"
        ]
      },
      {
        id: "evidence",
        title: "\u5982\u4F55\u9605\u8BFB\u8BC1\u636E",
        paragraphs: [
          "\u770B\u5230\u201C\u67D0\u7814\u7A76\u53D1\u73B0\u201D\u65F6\uFF0C\u53EF\u4EE5\u8FFD\u95EE\uFF1A\u7814\u7A76\u5BF9\u8C61\u662F\u8C01\u3001\u6837\u672C\u591A\u5927\u3001\u6BD4\u8F83\u4E86\u4EC0\u4E48\u3001\u7ED3\u679C\u662F\u5426\u5728\u66F4\u591A\u4EBA\u8EAB\u4E0A\u91CD\u590D\u3002\u672C\u539F\u578B\u4E0D\u4F2A\u9020\u8BBA\u6587\u3001\u4F5C\u8005\u6216\u9875\u7801\uFF0C\u4E5F\u4E0D\u4F1A\u628A\u5355\u6B21\u7814\u7A76\u5199\u6210\u786E\u5B9A\u7ED3\u8BBA\u3002",
          "\u5F53\u524D\u7AD9\u5185\u7684\u7814\u7A76\u6765\u6E90\u4ECD\u4E3A\u5F85\u8865\u5145\u72B6\u6001\u3002\u56E0\u6B64\uFF0C\u672C\u7AD9\u66F4\u503E\u5411\u4E8E\u63D0\u4F9B\u4E00\u822C\u6027\u7684\u6D3B\u52A8\u539F\u5219\uFF0C\u800C\u4E0D\u662F\u5177\u4F53\u7597\u6548\u627F\u8BFA\u3002"
        ]
      },
      {
        id: "uncertainty",
        title: "\u9002\u7528\u8303\u56F4\u4E0E\u4E0D\u786E\u5B9A\u6027",
        paragraphs: [
          "\u5982\u679C\u75BC\u75DB\u6301\u7EED\u52A0\u91CD\u3001\u5F71\u54CD\u7761\u7720\u3001\u4F34\u8FDB\u884C\u6027\u65E0\u529B\u6216\u611F\u89C9\u5F02\u5E38\uFF0C\u6216\u51FA\u73B0\u5927\u5C0F\u4FBF\u529F\u80FD\u53D8\u5316\uFF0C\u5E94\u8054\u7CFB\u5F53\u5730\u533B\u7597\u670D\u52A1\u3002\u8FD9\u4E9B\u63D0\u793A\u4E0D\u80FD\u66FF\u4EE3\u4E13\u4E1A\u7B5B\u67E5\u3002",
          "\u5BF9\u4E8E\u4E00\u822C\u6027\u7684\u65E5\u5E38\u50F5\u786C\uFF0C\u6E29\u548C\u6D3B\u52A8\u3001\u89C4\u5F8B\u4F11\u606F\u548C\u9010\u6B65\u6062\u590D\u53C2\u4E0E\u901A\u5E38\u662F\u66F4\u7A33\u59A5\u7684\u8D77\u70B9\u3002\u4F46\u6BCF\u4E2A\u4EBA\u7684\u60C5\u51B5\u4E0D\u540C\uFF0C\u4E0D\u80FD\u4FDD\u8BC1\u67D0\u79CD\u7EC3\u4E60\u5BF9\u6240\u6709\u4EBA\u90FD\u6709\u6548\u3002"
        ]
      },
      {
        id: "practice",
        title: "\u5173\u8054\u7EC3\u4E60",
        paragraphs: [
          "\u9009\u62E9\u7EC3\u4E60\u65F6\uFF0C\u4EE5\u201C\u505A\u5B8C\u4E4B\u540E\u662F\u5426\u66F4\u5BB9\u6613\u56DE\u5230\u65E5\u5E38\u6D3B\u52A8\u201D\u4E3A\u89C2\u5BDF\u70B9\uFF0C\u800C\u4E0D\u662F\u201C\u662F\u5426\u8DB3\u591F\u75DB\u201D\u3002\u82E5\u7EC3\u4E60\u540E\u75C7\u72B6\u660E\u663E\u52A0\u91CD\uFF0C\u5E94\u51CF\u5C11\u6216\u505C\u6B62\uFF0C\u5E76\u8BB0\u5F55\u53D1\u751F\u7684\u60C5\u51B5\u3002"
        ]
      },
      {
        id: "sources",
        title: "\u6765\u6E90",
        paragraphs: ["\u672C\u7BC7\u4E3A\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002\u7814\u7A76\u8D44\u6599\u5C1A\u672A\u5BFC\u5165\uFF0C\u4E0D\u5C55\u793A\u5177\u4F53\u6587\u732E\u4E0E\u9875\u7801\u3002"]
      }
    ],
    misconceptions: [
      "\u201C\u75BC\u75DB\u4E00\u5B9A\u7B49\u4E8E\u7EC4\u7EC7\u635F\u4F24\u201D\uFF1A\u75BC\u75DB\u4E0E\u7EC4\u7EC7\u72B6\u6001\u76F8\u5173\uFF0C\u4F46\u4E0D\u662F\u7B80\u5355\u7684\u4E00\u4E00\u5BF9\u5E94\u3002",
      "\u201C\u5F71\u50CF\u6CA1\u95EE\u9898\u5C31\u8BF4\u660E\u6CA1\u4E8B\u201D\uFF1A\u5F71\u50CF\u4E0D\u80FD\u5B8C\u6574\u89E3\u91CA\u75BC\u75DB\u4F53\u9A8C\uFF0C\u53CD\u4E4B\u4EA6\u7136\u3002",
      "\u201C\u6709\u75BC\u75DB\u5C31\u4E0D\u80FD\u52A8\u201D\uFF1A\u5728\u4E13\u4E1A\u8BC4\u4F30\u548C\u8212\u9002\u8303\u56F4\u5185\uFF0C\u9002\u5F53\u6D3B\u52A8\u901A\u5E38\u662F\u6709\u76CA\u7684\uFF1B\u6025\u6027\u6216\u5F02\u5E38\u75C7\u72B6\u9664\u5916\u3002"
    ],
    scope: [
      "\u9002\u7528\u4E8E\u7406\u89E3\u75BC\u75DB\u4E0E\u6D3B\u52A8\u5173\u7CFB\u7684\u57FA\u7840\u9605\u8BFB\u3002",
      "\u4E0D\u7528\u4E8E\u81EA\u6211\u8BCA\u65AD\u3001\u66FF\u4EE3\u68C0\u67E5\u6216\u6307\u5BFC\u6025\u6027\u635F\u4F24\u5904\u7406\u3002",
      "\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF1B\u4E0D\u6784\u6210\u533B\u7597\u5EFA\u8BAE\u3002"
    ]
  },
  {
    id: "art-body-signals",
    title: "\u7EC3\u4E60\u65F6\u5982\u4F55\u8BFB\u61C2\u8EAB\u4F53\u4FE1\u53F7",
    summary: "\u7528\u8212\u9002\u5EA6\u3001\u547C\u5438\u548C\u52A8\u4F5C\u8D28\u91CF\u505A\u5224\u65AD\uFF0C\u800C\u4E0D\u662F\u628A\u201C\u9178\u80C0\u201D\u5F53\u6210\u552F\u4E00\u6807\u51C6\u3002",
    regionIds: ["shoulder-neck", "chest-back", "hip"],
    type: "\u64CD\u4F5C\u6307\u5357",
    tags: ["\u7EC3\u4E60", "\u53CD\u9988", "\u8212\u9002\u5EA6", "\u547C\u5438", "\u505C\u6B62\u6761\u4EF6", "\u5B89\u5168"],
    cultureTags: ["daoyin"],
    readingMinutes: 5,
    difficulty: "\u5165\u95E8",
    sourceIds: ["src-neumann", "src-research-pending"],
    exerciseIds: ["ex-neck-nod", "ex-thoracic-rotation", "ex-hip-hinge"],
    reviewStatus: "demo_pending_review",
    updatedAt: "2026-11-24",
    keyPoints: [
      "\u7528 0\u201310 \u7684\u8212\u9002\u5EA6\u800C\u4E0D\u662F\u75BC\u75DB\u9608\u503C\u6765\u8C03\u6574\u5E45\u5EA6\u3002",
      "\u547C\u5438\u987A\u7545\u3001\u52A8\u4F5C\u53EF\u63A7\u3001\u7ED3\u675F\u540E\u80FD\u56DE\u5230\u65E5\u5E38\u6D3B\u52A8\uFF0C\u662F\u66F4\u5B9E\u7528\u7684\u4FE1\u53F7\u3002",
      "\u51FA\u73B0\u9EBB\u6728\u3001\u65E0\u529B\u3001\u7729\u6655\u6216\u75C7\u72B6\u6301\u7EED\u52A0\u91CD\u65F6\uFF0C\u505C\u6B62\u5E76\u5BFB\u6C42\u4E13\u4E1A\u5EFA\u8BAE\u3002"
    ],
    sections: [
      {
        id: "comfort",
        title: "\u7528\u8212\u9002\u5EA6\u505A\u523B\u5EA6",
        paragraphs: [
          "\u5F00\u59CB\u524D\u7ED9\u5F53\u4E0B\u7684\u8212\u9002\u5EA6\u6253\u4E00\u4E2A\u5206\uFF080 \u5F88\u4E0D\u8212\u670D\uFF0C10 \u5F88\u8212\u9002\uFF09\u3002\u7EC3\u4E60\u4E2D\u5982\u679C\u5206\u6570\u660E\u663E\u4E0B\u964D\uFF0C\u5148\u51CF\u5C0F\u5E45\u5EA6\u6216\u505C\u4E0B\u6765\u547C\u5438\uFF0C\u800C\u4E0D\u662F\u575A\u6301\u5B8C\u6210\u3002",
          "\u7EC3\u4E60\u540E\u4E0D\u5FC5\u8FFD\u6C42\u201C\u9178\u723D\u201D\u3002\u66F4\u503C\u5F97\u8BB0\u5F55\u7684\u662F\uFF1A\u52A8\u4F5C\u662F\u5426\u987A\u7545\u3001\u547C\u5438\u662F\u5426\u81EA\u7136\u3001\u7ED3\u675F\u540E\u662F\u5426\u66F4\u5BB9\u6613\u5B8C\u6210\u65E5\u5E38\u52A8\u4F5C\u3002"
        ]
      },
      {
        id: "breath",
        title: "\u547C\u5438\u4E0E\u52A8\u4F5C\u8D28\u91CF",
        paragraphs: [
          "\u5982\u679C\u4E3A\u4E86\u5B8C\u6210\u52A8\u4F5C\u800C\u618B\u6C14\uFF0C\u901A\u5E38\u610F\u5473\u7740\u5E45\u5EA6\u8FC7\u5927\u6216\u8282\u594F\u592A\u5FEB\u3002\u628A\u547C\u6C14\u653E\u957F\u4E00\u70B9\uFF0C\u8BA9\u52A8\u4F5C\u5728\u53EF\u63A7\u5236\u7684\u8303\u56F4\u5185\u8FDB\u884C\u3002",
          "\u52A8\u4F5C\u8D28\u91CF\u6BD4\u6B21\u6570\u66F4\u91CD\u8981\u3002\u51FA\u73B0\u8038\u80A9\u3001\u8170\u90E8\u4EE3\u507F\u6216\u8EAB\u4F53\u6643\u52A8\u65F6\uFF0C\u53EF\u4EE5\u51CF\u5C11\u5E45\u5EA6\u6216\u589E\u52A0\u652F\u6491\u3002"
        ]
      },
      {
        id: "stop",
        title: "\u4EC0\u4E48\u65F6\u5019\u505C\u6B62",
        paragraphs: [
          "\u51FA\u73B0\u4EE5\u4E0B\u60C5\u51B5\u65F6\u5E94\u505C\u6B62\u7EC3\u4E60\uFF0C\u5E76\u6839\u636E\u4E25\u91CD\u7A0B\u5EA6\u8054\u7CFB\u5F53\u5730\u533B\u7597\u670D\u52A1\uFF1A\u65B0\u51FA\u73B0\u7684\u9EBB\u6728\u6216\u65E0\u529B\u3001\u80F8\u75DB\u6216\u547C\u5438\u56F0\u96BE\u3001\u660E\u663E\u7729\u6655\u3001\u75C7\u72B6\u6301\u7EED\u52A0\u91CD\u3001\u8FD1\u671F\u5916\u4F24\u540E\u75BC\u75DB\u3002",
          "\u8FD9\u4E9B\u63D0\u793A\u7528\u4E8E\u65E5\u5E38\u5B89\u5168\u5206\u6D41\uFF0C\u4E0D\u6784\u6210\u5B8C\u6574\u7B5B\u67E5\u3002\u539F\u578B\u4E2D\u7684\u95EE\u5377\u7B5B\u67E5\u540C\u6837\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002"
        ]
      },
      {
        id: "record",
        title: "\u8BB0\u5F55\u4EC0\u4E48",
        paragraphs: [
          "\u8BB0\u5F55\u7EC3\u4E60\u540D\u79F0\u3001\u5B8C\u6210\u65F6\u95F4\u3001\u4F60\u7684\u611F\u53D7\uFF08\u66F4\u8212\u670D / \u5DEE\u4E0D\u591A / \u66F4\u4E0D\u8212\u670D / \u4E0D\u786E\u5B9A\uFF09\u548C\u4E00\u53E5\u5907\u6CE8\u5373\u53EF\u3002\u4E0D\u9700\u8981\u4E0A\u4F20\u7167\u7247\uFF0C\u4E5F\u4E0D\u9700\u8981\u586B\u5199\u8BE6\u7EC6\u75C5\u53F2\u3002",
          "\u5C11\u91CF\u8BB0\u5F55\u4E3B\u8981\u7528\u4E8E\u56DE\u987E\uFF0C\u4E0D\u9002\u5408\u63A8\u5BFC\u7EC4\u7EC7\u53D8\u5316\u6216\u6CBB\u7597\u6548\u679C\u3002"
        ]
      },
      {
        id: "sources",
        title: "\u6765\u6E90",
        paragraphs: ["\u672C\u7BC7\u4E3A\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\u3002\u6765\u6E90\u5B57\u6BB5\u5F85\u6838\u9A8C\uFF0C\u4E0D\u63D0\u4F9B\u9875\u7801\u4E0E\u6458\u5F55\u3002"]
      }
    ],
    misconceptions: [
      "\u201C\u6CA1\u6709\u9178\u80C0\u5C31\u767D\u7EC3\u4E86\u201D\uFF1A\u9178\u80C0\u4E0D\u662F\u6709\u6548\u6027\u7684\u5FC5\u8981\u6761\u4EF6\u3002",
      "\u201C\u52A8\u4F5C\u5E45\u5EA6\u8D8A\u5927\u8D8A\u597D\u201D\uFF1A\u63A7\u5236\u5728\u8212\u9002\u8303\u56F4\u5185\u7684\u52A8\u4F5C\u66F4\u5BB9\u6613\u575A\u6301\u3002",
      "\u201C\u8BB0\u5F55\u8D8A\u8BE6\u7EC6\u8D8A\u4E13\u4E1A\u201D\uFF1A\u65E5\u5E38\u8BB0\u5F55\u4EE5\u7B80\u6D01\u3001\u53EF\u6301\u7EED\u4E3A\u4E3B\uFF0C\u907F\u514D\u4FDD\u5B58\u4E0D\u5FC5\u8981\u7684\u654F\u611F\u4FE1\u606F\u3002"
    ],
    scope: [
      "\u9002\u7528\u4E8E\u65E5\u5E38\u81EA\u6211\u89C2\u5BDF\u4E0E\u7EC3\u4E60\u53CD\u9988\u3002",
      "\u4E0D\u7528\u4E8E\u8BC6\u522B\u6240\u6709\u98CE\u9669\u6216\u66FF\u4EE3\u4E13\u4E1A\u7B5B\u67E5\u3002",
      "\u6F14\u793A\u5185\u5BB9\uFF0C\u5F85\u4E13\u4E1A\u5BA1\u6838\uFF1B\u4E0D\u6784\u6210\u533B\u7597\u5EFA\u8BAE\u3002"
    ]
  },
  {
    id: "art-sore-back-returns",
    title: "为什么猛揉酸痛的后背，两小时后又僵了",
    summary: "久坐时酸的一侧，常常是被拉长后还在出力的一侧。只对着痛点用力，容易让它很快回来。",
    regionIds: ["shoulder-neck", "chest-back"],
    type: "专题",
    tags: ["久坐", "上背", "筋膜", "学生", "放松"],
    cultureTags: [],
    readingMinutes: 6,
    difficulty: "入门",
    sourceIds: ["src-schleip", "src-neumann", "src-myofascial"],
    exerciseIds: ["ex-doorway-chest", "ex-neck-nod", "ex-wall-angel"],
    reviewStatus: "demo_pending_review",
    updatedAt: "2026-11-27",
    keyPoints: [
      "酸痛的位置不一定是最值得先用力处理的位置。",
      "低头久坐时，后背常在被拉长的状态下持续工作。",
      "先减少负荷、轻开胸前，再做很小的肩胛活动。"
    ],
    sections: [
      { id: "scene", title: "自习两小时之后", paragraphs: ["很多学生的经验很一致：写到后半段，脖子根和肩胛之间发酸，按一按会松一点，过一会儿又回来。这不像某一次拉伤，更像同一姿势维持得太久。", "头前移之后，后颈和上背要一直把头部拉回来。胸前则较少被打开。酸出现在出力较多的后侧，并不自动说明后侧就是缩短的那一侧。"] },
      { id: "chain", title: "先看两端，再决定揉哪里", paragraphs: ["肌筋膜经线是一种教学用地图：它提醒力量会跨过关节传递，不是一张能查出堵塞点的报告。地图本身仍是假说，不能代替检查。", "对这个日常场景，更有用的顺序是：先让头不要一直冲在前面，再给胸前一点温和的长度，最后让肩胛自己做很小的后收。后背的酸，常常会在负荷下降之后减轻。"] },
      { id: "instead", title: "课间可以做的三分钟", paragraphs: ["把书或屏幕垫高，视线少往下掉。坐着做几次很小的点头，再站到门框里让胸前有轻微拉开，肩膀保持下沉。", "如果按完更麻、更痛，或出现手臂无力，就停止按压，并考虑就医。舒服一点只说明这次负荷变了，不说明组织已经被永久改变。"] },
      { id: "sources", title: "来源", paragraphs: ["本篇为演示内容，待专业审核。书目尚未逐页核对，不提供页码和摘录。"] }
    ],
    misconceptions: ["“酸的地方就是堵住的地方”：酸也可以来自被拉长后的持续用力。", "“按到淤青才有效”：疼痛和淤青不是放松完成的标志。"],
    scope: ["适用于久坐后的一般酸胀，帮助学生理解先看两端。", "不用于诊断颈椎病、脊柱侧弯或神经损伤。", "演示内容，待专业审核；不构成医疗建议。"]
  },
  {
    id: "art-fascia-three-definitions",
    title: "“筋膜”到底指什么：三套说法别混用",
    summary: "教材狭义、组织学广义与原林《筋膜学》的理论口径各指什么？先确定范围，再比较观点。",
    regionIds: [], type: "概念", tags: ["筋膜", "定义", "两系统理论", "证据"], cultureTags: [],
    readingMinutes: 4, difficulty: "入门", sourceIds: ["src-yuanlin-fasciology", "src-myofascial"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: ["同一个词在不同书里可能指不同范围。", "两系统理论是作者框架，不能写成已证实的人体分类。", "肌筋膜经线与经络对应不能互相充当证据。"],
    sections: [
      { id: "three-definitions", title: "三套口径分别包括什么", paragraphs: ["《筋膜学》第 2 章整理的教材狭义口径包括皮下浅筋膜与致密的深筋膜；其组织学广义口径把全部结缔组织纳入，包括疏松、致密、脂肪，以及骨、软骨、血液等。这里是在介绍本书如何划分术语，不代表所有现代研究都采用同一广义定义。", "原林的理论口径进一步限定为疏松结缔组织与脂肪组织，称为非特异性结缔组织。肌腱、韧带、骨等在这套框架中被归入功能系统。因此，问‘肌腱算不算筋膜’之前，需要先说明采用哪套口径。"], citations: [{ sourceId: "src-yuanlin-fasciology", locator: "第 2 章：筋膜的定义与范围", evidence: "hypothesis", pdfPage: "37–41", verificationStatus: "pending" }] },
      { id: "two-systems", title: "两系统理论是一种作者解释", paragraphs: ["作者把疏松与脂肪组织构成的支架称为支持与储备系统，把它支持和包绕的已分化功能细胞归为功能系统。这是组织分类与细胞供给的解释框架，不能直接当作已经验证的生理机制。", "作者用基底膜与‘类基底膜’描述两系统边界，但后者缺少可独立识别的组织学判据。关于干细胞来源、跨胚层分化与修复的推论仍需外部专业审校。"], citations: [{ sourceId: "src-yuanlin-fasciology", locator: "第 2、4 章：两系统与分界", evidence: "hypothesis", pdfPage: "37、54", verificationStatus: "pending" }] },
      { id: "compare-books", title: "与《解剖列车》怎样并读", paragraphs: ["《解剖列车》关注肌筋膜连续性、张力与跨关节传力；《筋膜学》关注作者提出的支持储备、细胞供给及经络解释。两书回答的问题不同，不能把其中的经线、经络和两系统当作同一概念。", "肌筋膜地图可以用来组织观察问题，但作者也说明其理论尚未经过充分的科学评估。地图上的连接不能单独确定疼痛来源。"], citations: [{ sourceId: "src-myofascial", locator: "简介：理论边界，印刷第 1–8 页", evidence: "hypothesis", pdfPage: "13–20", verificationStatus: "pending" }] }
    ],
    misconceptions: ["术语范围相同，不等于机制或疗效已经得到证明。", "‘支持与储备系统’是作者理论名称，不是可用于自我诊断的检查结果。"],
    scope: ["供概念比较与阅读入门。", "演示内容，待专业审核；不构成医疗建议。"]
  },
  {
    id: "art-fascia-layers",
    title: "浅筋膜、深筋膜、肌外膜，分别在哪一层",
    summary: "认识浅筋膜、深筋膜、肌外膜和肌间隔，同时标明《筋膜学》五类分法的术语差异。",
    regionIds: [], type: "概念", tags: ["筋膜", "层次", "浅筋膜", "深筋膜", "肌外膜"], cultureTags: [],
    readingMinutes: 4, difficulty: "入门", sourceIds: ["src-yuanlin-fasciology"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: ["层次名称要与出处一起读。", "肌肉、筋膜与神经血管相邻，按压不能准确分辨受力层。", "五类分法不是全身每处都有的五张独立薄膜。"],
    sections: [
      { id: "basic-layers", title: "先认识常见结构名称", paragraphs: ["按《筋膜学》第 2 章转述的教材口径，浅筋膜位于皮下，含疏松结缔组织与脂肪；深筋膜指较致密的筋膜层。肌外膜包绕整块肌肉，肌间隔分隔相邻肌群，不能仅因都带‘膜’字就当作同一层。", "这些名称描述位置与组织关系。局部紧、硬或压痛并不能告诉你是哪层出了问题，也不足以自行判断粘连。"], citations: [{ sourceId: "src-yuanlin-fasciology", locator: "第 2 章：浅筋膜与深筋膜", evidence: "morphology", pdfPage: "37–38", verificationStatus: "pending" }] },
      { id: "five-groups", title: "按本书第 6 章读五类筋膜", paragraphs: ["作者由浅入深列出五类：真皮乳头层疏松结缔组织；皮下疏松结缔组织；肌肉表面疏松结缔组织；肌间隔与肌间隙结缔组织；内脏器官门、被膜与内部间隔结缔组织。这是一套作者的分类，不是每个部位都能逐层剥出的五张膜。", "第 6 章把第三类肌肉表面疏松层称为‘深筋膜’，与第 2 章深筋膜为致密组织的说法不一致。这里保留层号和出处，不把这两处同名术语合并为确定结论。"], citations: [{ sourceId: "src-yuanlin-fasciology", locator: "第 6 章：五类筋膜及第三类的命名", evidence: "morphology", pdfPage: 92, verificationStatus: "pending" }] },
      { id: "layer-boundary", title: "层次知识能帮助理解什么", paragraphs: ["层次知识帮助读懂结构描述与来源差异。皮下组织、肌肉表面、肌间隙和器官支架的位置不同，但这不意味着按压越深越好，也不能从一个表面痛点推断内部器官状态。", "本站不据此提供针刺定位、深部按压或器官操作教程。身体模型与二维图示只用于概念定位，不能代表个人组织的真实层次与张力。"] }
    ],
    misconceptions: ["深筋膜并非在所有资料里都有同一用法。", "触摸到硬感不等于已找到某一层筋膜的病变。"],
    scope: ["用于学习层次名称与作者分类差异。", "演示内容，待专业审核；不用于诊断或侵入性操作。"]
  },
  {
    id: "art-move-over-release",
    title: "为什么“动起来”比“松开”更值得坚持",
    summary: "把活动目标、负荷、恢复与反馈放在一起看，分清书中训练观点与网站演示安排。",
    regionIds: [], type: "概念", tags: ["筋膜", "活动", "负荷", "剂量", "恢复"], cultureTags: [],
    readingMinutes: 4, difficulty: "入门", sourceIds: ["src-myofascial", "src-yuanlin-fasciology"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: ["短暂放松感不能证明组织已经被重塑。", "训练剂量包括强度、时长、频率与恢复。", "不把储备耗竭理论转成运动抗衰承诺。"],
    sections: [
      { id: "movement-goal", title: "先问希望更容易完成什么活动", paragraphs: ["与其把按得更痛作为目标，可以先观察抬手、转身或步行是否更舒适、可控。短暂的放松感可以记录，但它不能证明粘连被拉开，也不能确认某条经线就是病因。", "《解剖列车》第 10 章提出规律、可承受、多角度的负荷与本体感觉训练思路。这是作者训练框架的导读，具体效果与适用条件仍需专业评估。"], citations: [{ sourceId: "src-myofascial", locator: "第 10 章：训练原则，印刷第 226–230 页", evidence: "clinical", pdfPage: "238–242", verificationStatus: "pending" }] },
      { id: "dose", title: "剂量包含恢复，不只是多做几次", paragraphs: ["轻柔日常活动与同部位大强度训练不能采用同一恢复安排。书中讨论的 48–72 小时恢复窗口针对较大刺激，是作者引用的训练口径，不能作为人人适用的倒计时，也不能解读为到了时间就可以忍痛继续。", "本站演示若给出秒数、组数或次数，这些属于网站约定，须单独接受专业审核；不能说是《筋膜学》给出的处方。可以记录动作舒适度、自然呼吸与次日反应，是否增加负荷应结合实际恢复。"], citations: [{ sourceId: "src-myofascial", locator: "第 10 章：负荷与恢复，印刷第 229–230 页", evidence: "clinical", pdfPage: "241–242", verificationStatus: "pending" }, { sourceId: null, locator: "本站演示安排：秒数、组数与次数均待专业审核", evidence: "convention" }] },
      { id: "no-antiaging", title: "活动体验不能换算为抗衰效果", paragraphs: ["《筋膜学》把衰老与支持储备耗竭联系起来，这是作者理论解释。书中的动物干细胞实验也不能证明日常拉伸、滚压或某种食品能增加人体干细胞储备、延缓衰老。", "本篇不承诺抗衰、逆龄或重建筋膜。出现明显疼痛、麻木、无力或症状持续加重时，应停止活动并寻求专业建议；急性损伤与康复训练需要个体评估。"], citations: [{ sourceId: "src-yuanlin-fasciology", locator: "第 3、8 章：衰老与储备的解释", evidence: "hypothesis", verificationStatus: "pending" }, { sourceId: "src-yuanlin-fasciology", locator: "第 7 章：动物干细胞实验", evidence: "animal", verificationStatus: "pending" }] }
    ],
    misconceptions: ["越痛、越久不等于越有效。", "训练恢复时间不能当作疗效保证。", "活动更舒服不证明干细胞储备增加。"],
    scope: ["用于理解一般负荷与恢复概念，不提供个人训练处方。", "演示内容，待专业审核；不构成医疗建议。"]
  },
  {
    id: "art-check-a-fascia-claim",
    title: "一句筋膜说法能不能信：四个问题",
    summary: "从数据类型、对照、结论措辞与缺失证据入手，用燕窝例子理解理论解释与疗效证明的距离。",
    regionIds: [], type: "概念", tags: ["筋膜", "证据", "核查", "燕窝", "作者推测"], cultureTags: [],
    readingMinutes: 4, difficulty: "入门", sourceIds: ["src-yuanlin-fasciology"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: ["形态学观察、动物实验、作者经验和推测支持不同范围的判断。", "有机制解释，不等于有人体疗效证据。", "单本书的归纳不等于系统综述。"],
    sections: [
      { id: "four-questions", title: "四个问题，把主张拆开看", paragraphs: ["第一，数据是什么类型？来自影像、尸体观察、动物模型、人体研究，还是纯粹推论？例如结构位置相似，只能支持形态比较，不能直接证明功能相同。", "第二，有没有对照？比较对象是否合适，阴性结果是否也被报告？只展示一个人的前后变化，不能排除自然变化与其他因素。", "第三，原文用了什么强度的词？‘可能’‘相似’和‘尚需验证’，不能转述为‘证明’‘相同’或‘有效’。", "第四，还缺什么证据？把人群、干预、比较与结局写清，再看是否缺少人体终点、盲法或独立重复，而不是用另一个机制故事填补空缺。"], citations: [{ sourceId: "src-yuanlin-fasciology", locator: "第 7 章：形态比较与尚待实验证实的解释", evidence: "morphology", pdfPage: "116、169", verificationStatus: "pending" }, { sourceId: null, locator: "本站阅读方法：四问整理", evidence: "convention" }] },
      { id: "birds-nest", title: "燕窝例子：解释得通不等于有效", paragraphs: ["《筋膜学》第 8 章尝试从细胞外基质、纤维、细胞以及结构与器官等层次解释燕窝。作者同时指出，不应过分强调其功效，也不认为它具备特异性生物学功效。这里转述的是作者分析，不是本站完成了食品功效研究。", "这个例子说明：能在一个理论里讲出营养或组织机制，仍不等于已有对照人体研究证明美容、抗衰或疾病疗效。它不能变成购买建议，也不能用来证明‘吃燕窝补筋膜’。"], citations: [{ sourceId: "src-yuanlin-fasciology", locator: "第 8 章：燕窝的理论分析与功效限定", evidence: "hypothesis", pdfPage: 200, verificationStatus: "pending" }] },
      { id: "evidence-boundaries", title: "标签告诉你依据是什么", paragraphs: ["形态学观察描述结构；动物实验只适用于相应模型与指标；作者临床经验反映实践观察，不能替代受控研究；作者推测表示尚待检验的解释；网站约定表示编辑或演示安排，完全不是实验依据。标签是证据类型，不是把所有研究排成高低的一张评分表。", "这篇文章以 2011 年《筋膜学》为单一来源进行阅读练习，未完成后续文献的系统检索。扫描文本中错行的实验表格数值不用于本文；缺少的信息保持待核验。"] }
    ],
    misconceptions: ["书里写了机制，不代表已经证实临床效果。", "动物结果不能直接换成人体获益。", "来源页码核对通过，不等于其主张通过专业审核。"],
    scope: ["用于基础证据阅读，不替代系统综述与医学判断。", "演示内容，待专业审核；不构成医疗或食品功效建议。"]
  },
  {
    id: "art-jingjin-reading",
    title: "经筋是什么：一套与肌筋膜经线不同的模型",
    summary: "从“起、结、支、病”读十二经筋，分清它与《解剖列车》肌筋膜经线各自描述的对象。",
    regionIds: [], type: "概念", tags: ["经筋", "灵枢", "肌筋膜经线", "模型边界"],
    cultureTags: ["jingjin"], readingMinutes: 6, difficulty: "入门",
    sourceIds: ["src-lingshu-sanjiazhu", "src-myofascial"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: [
      "十二经筋以“起、结、支”描述四肢至头面的筋性联系，不入脏腑。",
      "《解剖列车》经线以肌肉、筋膜与骨性附着点组织力传递，是另一套教学地图。",
      "两套模型可以并排读，不能逐条对号，也不能互相充当证据。",
    ],
    sections: [
      {
        id: "template",
        title: "十二经筋怎么组织",
        paragraphs: [
          "《灵枢·经筋》对每条经筋的叙述次序相近：起于四肢指爪，盛于辅骨，结于肘腕、膝关，联于肌肉，上于颈项，终于头面。所谓“结”，是原文用来标记筋汇聚、转折或附着的位置，不等同现代解剖学里的一个具体附着点。",
          "张介宾注说“筋会于节”，并把手足三阳之筋多称刚筋、手足三阴之筋多称柔筋。这些是注家的整理语言，阅读时仍要与经文分开。经筋条目列“其病”，次序基本跟着“结”的次序走；这是原文的组织方式，不是现代症状归类工具。",
        ],
        citations: [
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第七·经筋第十三", evidence: "classic_text", verificationStatus: "pending" },
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第七·经筋第十三（张介宾注）", evidence: "commentary", verificationStatus: "pending" },
        ],
      },
      {
        id: "compare",
        title: "与肌筋膜经线并排看",
        paragraphs: [
          "《解剖列车》的肌筋膜经线，用肌肉、筋膜与骨性附着点组织跨关节的力传递路线，服务动作观察与手法治疗的教学。作者在书中说明，这套理论尚未经过充分的科学验证，经线图不能用来判断个体哪里“堵住”。",
          "《灵枢》经筋则以“结”描述古代身体关系，重点在四肢、关节、颈项与头面之间的联系，不入脏腑，也不讨论现代意义上的张力传递。两者都带“经”字，但描述对象、方法与本来的用途不同。",
          "并排阅读的价值在于提出问题：同一处不适，现代地图会问负荷与动作控制，古籍会问哪一段“结”的次序被打乱。两种问法都只是候选解释，不能互相证明。",
        ],
        citations: [
          { sourceId: "src-myofascial", locator: "第 1 章：理论边界；第 3 章：经线总览", evidence: "hypothesis", verificationStatus: "pending" },
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第七·经筋第十三", evidence: "classic_text", verificationStatus: "pending" },
        ],
      },
      {
        id: "boundary",
        title: "常见误区",
        paragraphs: [
          "第一个误区是把经筋直接叫作“古代筋膜链”。经筋确实描述筋性联系，但原文没有现代筋膜、肌梭或力线的概念；把它翻译成筋膜链，会抹掉两套模型各自的问题。",
          "第二个误区是把“维筋相交”推广到所有对侧症状。原文只对特定的左右交叉条目这样说，不能拿来解释所有左侧痛、右侧紧。",
          "第三个误区是拿经筋条目自我诊断。条目描述的是古代模型中的“其病”，不是现代疾病分类，也不能替代检查。",
        ],
      },
      {
        id: "use",
        title: "在站内怎样继续读",
        paragraphs: [
          "经筋专题页按手足三阳、三阴列出十二条目，每条都带经文、校勘与注家的分层引文。读条目时，先看“结”的次序，再看“其病”如何跟着走，最后看注家在哪里补充或分歧。",
          "如果从体态问题进入，可以先读《解剖列车》的经线说明，再回到经筋专题对照。两页各自保留边界提示，不提供跨模型的诊断换算。",
        ],
      },
      {
        id: "sources",
        title: "来源",
        paragraphs: [
          "本篇为演示内容，待专业审核。古籍引文据《灵枢三家注》卷第七·经筋第十三，定位按“卷·篇”，无印刷页码；《解剖列车》部分仅作模型对照，不引用未核对的页码。",
        ],
      },
    ],
    misconceptions: [
      "“经筋就是筋膜链”：两套模型的描述对象与方法不同。",
      "“左右交叉可以解释所有对侧症状”：原文只对特定条目这样说。",
    ],
    scope: ["用于模型对照与文献入门。", "不用于诊断、归经工具或操作指导；演示内容，待专业审核。"],
  },
  {
    id: "art-yitong-weishu",
    title: "“以痛为输”说的是什么：位置，而不是做法",
    summary: "解释“取痛处而不依穴表”的文献含义，并分清适应证、禁忌与本站不提供的内容。",
    regionIds: [], type: "概念", tags: ["经筋", "以痛为输", "寒急", "热纵"],
    cultureTags: ["jingjin"], readingMinutes: 4, difficulty: "入门",
    sourceIds: ["src-lingshu-sanjiazhu"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: [
      "“以痛为输”回答的是取哪里，不回答用什么工具、做多久。",
      "原文把燔针限定在寒急；热则筋纵不收，明确说无用燔针。",
      "痛处未必是病灶；本站只解释文献，不提供操作步骤。",
    ],
    sections: [
      {
        id: "what",
        title: "先看这句话在回答什么",
        paragraphs: [
          "《灵枢·经筋》在每条经筋的“其病”之后，常写“治在燔针劫刺，以知为数，以痛为腧”。其中“以痛为腧”说的是取痛处作为施治位置，不依固定的穴表；它并没有说明工具、力度、时长或由谁来做。",
          "杨上善注解释这样取的理由与“筋中无空”有关。这是注家的理解，可以帮助读懂原文为什么强调痛处，但不能把它扩展成“按到最痛的点就是病灶”。",
        ],
        citations: [
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第七·经筋第十三", evidence: "classic_text", verificationStatus: "pending" },
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第七·经筋第十三（杨上善注）", evidence: "commentary", verificationStatus: "pending" },
        ],
      },
      {
        id: "cold-hot",
        title: "寒急与热纵：适应证写在原文里",
        paragraphs: [
          "经筋篇末总论说：寒则反折筋急，热则筋弛纵不收。紧接着说“焠刺者，刺寒急也；热则筋纵不收，无用燔针”。也就是说，原文自己给出了限制：燔针针对寒急，热证不用。",
          "这条限制对阅读很重要。它提醒我们，古籍中的治法不是对所有情况通用的“通则”，而是带条件的。站内呈现这些条件，是为了读懂原文，不是给读者一份可执行的方案。",
        ],
      },
      {
        id: "no-operation",
        title: "本站写到哪一步为止",
        paragraphs: [
          "经筋专题只转述原文提到哪些治法、适用于什么条件、在哪些情况下明确不用。页面不写针具选择、操作步骤、力度、时长或自行处理的方法。专业操作，本站不提供步骤。",
          "同样，“以痛为输”不能被改写成“哪里痛就按哪里、越痛越有效”。痛处可能是牵涉痛、代偿性紧张或保护性收缩，单凭位置无法判断组织性质。",
        ],
      },
      {
        id: "retest",
        title: "可以自己做的只有观察",
        paragraphs: [
          "如果想验证一个日常动作是否值得继续，可以用同一个动作前后各做一次比较：动作是否更顺、呼吸是否自然、第二天是否更容易回到日常活动。单次变化不能判断病因，也不代表组织被永久改变。",
          "出现突发剧烈头痛、胸痛、呼吸困难、进行性无力或麻木、意识改变、发热不退、出血不止、少尿或急腹症时，应停止自我观察并及时就医。",
        ],
      },
      {
        id: "sources",
        title: "来源",
        paragraphs: [
          "本篇为演示内容，待专业审核。引文与转述据《灵枢三家注》卷第七·经筋第十三；不提供全文预览、下载或操作指导。",
        ],
      },
    ],
    misconceptions: [
      "“以痛为输”等于“按到最痛的点就是病灶”。",
      "“燔针”可以用于所有筋的问题：原文明确说热则不用。",
    ],
    scope: ["用于解释文献中的位置选择与适应条件。", "不提供针刺、火针、燔针或放血的操作内容；演示内容，待专业审核。"],
  },
  {
    id: "art-three-commentaries",
    title: "三家注怎么读：经文、校勘与注家的分层",
    summary: "用三个实例说明层级标签、分歧类型与“是否影响操作”的判断，避免把注家的话写成经文。",
    regionIds: [], type: "研究解读", tags: ["灵枢", "三家注", "校勘", "马莳", "杨上善", "张介宾"],
    cultureTags: ["jingjin"], readingMinutes: 6, difficulty: "进阶",
    sourceIds: ["src-lingshu-sanjiazhu"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: [
      "先标层级：经文、校勘、马莳注、杨上善注、张介宾注。",
      "再分分歧类型：字词、名物、体系、取象、数值、残缺。",
      "最后判断是否改变操作；改变操作的分歧必须并列呈现。",
    ],
    sections: [
      {
        id: "layers",
        title: "三层，不是一句话",
        paragraphs: [
          "《灵枢三家注》把经文、校勘与三家注并置。经文是底本正文；校勘记录《太素》等传本的异文；马莳、杨上善、张介宾的注则各自解释。三者性质不同，引用时要带层级标签。",
          "最常见的错误，是把注家的发挥写成“《灵枢》曰”。注家可以补充名物、解释句读、提出不同读法，但这些都不是经文原句。站内的引文块因此把层级放在最前，并标出核验状态。",
        ],
      },
      {
        id: "steps",
        title: "对读的三个步骤",
        paragraphs: [
          "第一步，确定这句话属于哪一层。是经文、校勘，还是某一家注？如果同一句有异文，先并列，不急着选一个。",
          "第二步，判断分歧属于哪一类：字词、名物、体系、取象、数值或文本残缺。体系差异常常无法用“谁抄错了”解决；数值差异则要检查传本与计算基准。",
          "第三步，看它是否改变操作。若只是篇名训诂，影响理解；若涉及取穴、刺法或剂量，就必须并列呈现，并明确本站不提供操作。",
        ],
      },
      {
        id: "case",
        title: "三个实例",
        paragraphs: [
          "“卫出于下焦”一条，经文说下焦，杨上善注读作上焦，张介宾从下焦解释。这属于体系差异，不是简单的讹字；它改变“卫气从哪里升”的叙述，但不改变昼行阳、夜行阴各二十五周的运行描述。",
          "《阴阳清浊》中有一句涉及“刺阴 / 刺阳”与深浅久疾的经文，《太素》两字互乙，马莳与杨上善的读法方向相反。这类分歧会改变操作表述，站内只展示读法不同，不给出任何步骤。",
          "“官针”一条，马莳读“官”为“任”，张介宾读为“法、公”。这是名物训诂，影响对篇名的理解，不影响操作。",
        ],
      },
      {
        id: "limits",
        title: "本书的删节与边界",
        paragraphs: [
          "本书三家注经过编者重排与删节，不等于三家原书全貌。引用时只能说明“本书所收注文这样说”，不能扩写成“三家原书都这样说”。",
          "站内只放短句引文，不提供全文预览或下载。来源登记为需授权；若要扩大引用范围，需要另行确认授权。",
        ],
      },
      {
        id: "sources",
        title: "来源",
        paragraphs: [
          "本篇为演示内容，待专业审核。引文与定位据《灵枢三家注》相应卷·篇；三家注对读案例见经筋专题页。",
        ],
      },
    ],
    misconceptions: [
      "“注家的话就是经文”：层级必须分开。",
      "“三家不一致，必有一家错”：体系差异可以先并列。",
    ],
    scope: ["用于古籍阅读方法与层级标注。", "不裁决三家优劣，不提供操作步骤；演示内容，待专业审核。"],
  },
  {
    id: "art-yingwei-clocks",
    title: "营卫三只钟：呼吸、昼夜与四时",
    summary: "把营气、卫气与四时拆成三套计时，理解五十营的比例结构，并看清哪些数字不能当公式。",
    regionIds: [], type: "研究解读", tags: ["营卫", "五十营", "卫气", "时间模型", "灵枢"],
    cultureTags: ["yingwei"], readingMinutes: 5, difficulty: "入门",
    sourceIds: ["src-lingshu-sanjiazhu"], exerciseIds: [],
    reviewStatus: "demo_pending_review", updatedAt: "2026-11-28",
    keyPoints: [
      "营气以呼吸计，卫气以昼夜计，四时以季节计，三套比例不合并。",
      "五十营保留息—脉—刻—周的比例，绝对值受传抄歧异影响。",
      "不支持“十二经配十二时辰”，也不据此安排个体化训练时间。",
    ],
    sections: [
      {
        id: "three-clocks",
        title: "三套计时，三种问题",
        paragraphs: [
          "营气钟回答“一呼一吸之间，脉行多远”。原文以“一息六寸”为基准，二百七十息一周，五十周为一昼夜的模型值。",
          "卫气钟回答“白天与夜里，卫气各走多少周”。原文说平旦卫气出于目，昼行三阳二十五周，夜行阴二十五周；这是运行描述，不是精确到分钟的时刻表。",
          "四时钟回答“季节变化如何组织身体活动”。四时气与脏腑、刺法层次相连，本站只把它作为阅读季节变化的粗时间窗。",
        ],
        citations: [
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第八·五十营第十五", evidence: "classic_text", verificationStatus: "pending" },
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第八·营卫生会第十八", evidence: "classic_text", verificationStatus: "pending" },
        ],
      },
      {
        id: "fifty",
        title: "五十营的比例怎么读",
        paragraphs: [
          "按本书基准：一息六寸，一周十六丈二尺（一百六十二尺），一周约二百七十息，一周对应水下二刻；五十周约一万三千五百息、水下百刻、脉行八百一十丈。",
          "这些数字彼此闭合，所以可以作为比例结构复算。它们描述的是古代模型里的息、脉、刻、周关系，不是现代生理测量值，也不能换算成每个人的训练时长。",
        ],
        citations: [
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第八·五十营第十五", evidence: "classic_text", verificationStatus: "pending" },
        ],
      },
      {
        id: "copies",
        title: "哪些数字不能当公式",
        paragraphs: [
          "原文的“日行几分”在传本与注家之间有出入，三家注对此有校正。本站只保留比例，不把“日行二分”一类绝对值写成通用公式，也不据它倒推某个时刻气血在哪条经。",
          "阅读时可以把原文数字、注家校语与自己的换算分开记。遇到数值冲突，先并列，再判断它是否改变操作；很多冲突只影响叙述，不影响整体结构。",
        ],
        citations: [
          { sourceId: "src-lingshu-sanjiazhu", locator: "卷第八·五十营第十五（张介宾、马莳注）", evidence: "commentary", verificationStatus: "pending" },
        ],
      },
      {
        id: "no-hour-table",
        title: "不支持十二经配十二时辰",
        paragraphs: [
          "把十二经分配给十二时辰，是后世流行的配属表。本页所据的营卫材料以呼吸、昼夜与四时组织比例，没有给出这张对应表。",
          "因此，站内不提供“几点练哪条经最好”的时间处方，也不据时辰判断脏腑强弱。需要安排活动时，仍以作息、负荷、恢复与实际感受为依据。",
        ],
      },
      {
        id: "sources",
        title: "来源",
        paragraphs: [
          "本篇为演示内容，待专业审核。引文与数字据《灵枢三家注》卷第八·五十营第十五、营卫生会第十八；定位按“卷·篇”，无印刷页码。换算器基准在营卫三只钟页面公开，读者可独立复算。",
        ],
      },
    ],
    misconceptions: [
      "“五十营的绝对值可以当公式”：原文日行分数有传抄歧异。",
      "“十二经配十二时辰是《灵枢》原文”：本页所据材料没有这张表。",
    ],
    scope: ["用于理解传统时间模型的比例结构。", "不提供个体化训练时间或治疗时辰建议；演示内容，待专业审核。"],
  }
];
for (const article of articles.filter(item => ["art-fascia-three-definitions", "art-fascia-layers", "art-move-over-release", "art-check-a-fascia-claim", "art-jingjin-reading", "art-yitong-weishu", "art-three-commentaries", "art-yingwei-clocks"].includes(item.id))) {
  article.citations = article.sections.flatMap(section => section.citations || []);
}
const articleById = (id) => articles.find((a) => a.id === id);
const articlesByRegion = (regionId) => articles.filter((a) => a.regionIds.includes(regionId));

  __M["data/articles"] = { articleById, articles, articlesByRegion };
})();
