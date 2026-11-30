/* data/posture-atlas —— 现代人常见体态模式与可核查研究数据
 *
 * 写法约定：
 * - 每个模式只描述“可观察线索”，不做体态评分或诊断。
 * - 患病率数字必须带人群、样本量与来源；不同定义之间不合并。
 * - “研究怎么说”与“可以怎么调整”分开写，避免把相关性说成因果。
 */
(function () {
  const postureGroups = [
    { id: "screen", label: "屏幕颈肩", note: "电脑、手机、平板连续使用" },
    { id: "desk", label: "久坐腰髋", note: "椅子、沙发、站姿与通勤" },
    { id: "student", label: "学生与成长", note: "书包、课桌、青春期不对称" },
    { id: "aging", label: "年长与骨骼", note: "肌力、平衡与骨质疏松风险" },
  ];

  const posturePatterns = [
    {
      id: "forward-head",
      name: "头前伸 / 探颈",
      shortName: "头前伸",
      group: "screen",
      groupLabel: "屏幕颈肩",
      scene: "笔记本偏低、手机贴近、连续低头刷题",
      summary:
        "侧面看耳垂常落在肩峰前方。它很常见，和颈痛可能同时出现，但一张侧面照不能说明疼痛的原因。",
      looks: [
        "侧面看，耳垂的位置常落在肩峰前方。",
        "上背和颈后容易先累，左右转头时一侧先停住。",
        "双臂上抬时先耸肩，肋骨容易向前顶。",
      ],
      prevalence: [
        {
          value: "66%",
          label: "健康成年人（20–50 岁，n=88）",
          note: "1992 年铅垂线评估；样本小、方法较早。",
          sourceId: "src-griegel-1992",
        },
        {
          value: "85.5%",
          label: "牙科人员（n=96）",
          note: "特定职业人群，不能代表所有人。",
          sourceId: "src-vakili-2016",
        },
        {
          value: "28.7%",
          label: "初中生（n=174，CVA<48°）",
          note: "2026 年泰国样本；体重和身高与角度相关。",
          sourceId: "src-sengsoon-2026",
        },
      ],
      research: [
        "15 项横断面研究的荟萃分析发现：成人颈痛者的头前伸平均比无症状者多 4.84°（95% CI 0.14–9.54）；青少年人群中未发现一致差异。",
        "2026 年一项 92 人研究没有发现头前伸与慢性颈痛之间的差异；性别和 BMI 会影响测量角度。",
        "2026 年另一项 75 人影像研究把颈椎对齐分成两组，两组的疼痛和功能评分没有差异。",
      ],
      evidence: {
        level: "观察性证据较多",
        tone: "neutral",
        note: "常见程度有数据；它是不是你疼痛的原因，需要结合负荷、睡眠、活动量和病史判断。",
      },
      adjust: [
        {
          title: "先改屏幕，不改脖子",
          detail: "屏幕上沿接近平视；笔记本垫高并外接键盘，让前臂有支撑。手机尽量抬到视线附近。",
        },
        {
          title: "小幅点头，不压痛点",
          detail: "坐稳后下巴向喉咙方向轻收，像点头的起始动作，10 次；幅度小、呼吸自然，不追求“咔哒”。",
        },
        {
          title: "补胸椎和肩胛控制",
          detail: "靠墙天使或坐姿胸椎伸展，配合肩胛轻后收，每周 2–3 次；每个动作 1–2 组即可。",
        },
      ],
      check: "做完后轻轻左右转头，再双臂前抬到舒服的高度，比较前后是否更顺。",
      avoid: [
        "用力压后颈或追求关节响声。",
        "长时间戴矫姿带代替主动控制。",
        "只拉伸胸前，不练颈深屈肌和肩胛稳定。",
      ],
      redFlags: [
        "手臂麻木、无力或精细动作变差。",
        "走路不稳、眩晕、恶心或视物异常。",
        "外伤后出现的颈痛或头痛。",
      ],
      exerciseIds: ["ex-neck-nod", "ex-wall-angel"],
      lineIds: ["sfl", "sbl"],
      regionId: "shoulder-neck",
      structureId: "st-levator",
      view: "back",
      citations: [
        { sourceId: "src-griegel-1992", locator: "样本与患病率结果", evidence: "cross_sectional" },
        { sourceId: "src-mahmoud-2019", locator: "成人/青少年分层结果", evidence: "systematic_review" },
        { sourceId: "src-tunas-2026", locator: "CVA 与慢性颈痛比较", evidence: "cross_sectional" },
        { sourceId: "src-shabana-2026", locator: "影像聚类与疼痛/功能", evidence: "cross_sectional" },
      ],
    },
    {
      id: "rounded-shoulder",
      name: "圆肩 / 前肩",
      shortName: "圆肩",
      group: "screen",
      groupLabel: "屏幕颈肩",
      scene: "键盘太远、椅子太深、久坐打字",
      summary:
        "肩峰相对胸廓前移，常和头前伸一起出现。胸前紧、上背酸是常见感受，但外观不能判断哪块肌肉“短”。",
      looks: [
        "自然站立时，肩峰相对胸廓向前，手背更容易朝前。",
        "胸前有牵拉感，肩胛之间容易酸。",
        "抬手时先耸肩，肩胛上回旋不足。",
      ],
      prevalence: [
        {
          value: "73% / 66%",
          label: "健康成年人右肩 / 左肩（n=88）",
          note: "1992 年铅垂线评估；右肩更常见。",
          sourceId: "src-griegel-1992",
        },
        {
          value: "68.8%",
          label: "牙科人员（n=96）",
          note: "职业相关，久坐低头操作。",
          sourceId: "src-vakili-2016",
        },
        {
          value: "80%",
          label: "西班牙中学生前肩（n=45）",
          note: "样本很小，只说明该组常见。",
          sourceId: "src-delaisglesia-2023",
        },
      ],
      research: [
        "圆肩与肩胛动力障碍、肩部不适常同时出现，但横断面研究无法证明圆肩导致了疼痛。",
        "上交叉模式的 28 项 RCT 荟萃分析显示：矫正运动能明显改善前肩角度（SMD −1.53），疼痛和功能改善却不一致。",
        "胸小肌、胸大肌的“短缩”常被用来解释圆肩；实际长度受姿势、测量方法和个体差异影响，不能只靠外观判断。",
      ],
      evidence: {
        level: "观察性证据有限",
        tone: "neutral",
        note: "常见程度有数据，但“圆肩一定导致肩痛”缺乏因果证据。先看负荷和活动方式。",
      },
      adjust: [
        {
          title: "让前臂有地方放",
          detail: "键盘靠近身体，肘部约 90°，前臂有支撑；屏幕上沿接近平视，减少肩胛持续前移。",
        },
        {
          title: "门框轻拉伸",
          detail: "前臂贴门框，肘略低于肩，身体轻前移，20–30 秒 × 2；不耸肩、不塌腰、不追求强烈牵拉。",
        },
        {
          title: "肩胛后收 + 下压",
          detail: "肩胛轻轻向后靠拢再下沉，10 次 × 2；随后做弹力带划船或俯卧 Y-T，每周 2–3 次。",
        },
      ],
      check: "双臂向前再向上抬到舒服的高度，看肩是否还先耸；比较两侧胸前牵拉感。",
      avoid: [
        "用矫姿带长时间把肩硬拉向后。",
        "让别人用力按压胸小肌或锁骨下方。",
        "为了“打开肩”而过度挺腰、肋骨前顶。",
      ],
      redFlags: [
        "夜间肩痛或抬手无力。",
        "手臂麻木、刺痛或握力下降。",
        "近期肩部外伤或手术后疼痛加重。",
      ],
      exerciseIds: ["ex-doorway-chest", "ex-wall-angel"],
      lineIds: ["sfal", "dfal", "sfl"],
      regionId: "chest-back",
      structureId: "st-pec-major",
      view: "front",
      citations: [
        { sourceId: "src-griegel-1992", locator: "圆肩患病率", evidence: "cross_sectional" },
        { sourceId: "src-delaisglesia-2023", locator: "前肩患病率", evidence: "cross_sectional" },
        { sourceId: "src-khorramroo-2026", locator: "前肩角度合并效应", evidence: "meta_analysis" },
      ],
    },
    {
      id: "upper-crossed",
      name: "上交叉模式",
      shortName: "上交叉",
      group: "screen",
      groupLabel: "屏幕颈肩",
      scene: "电脑加手机连续用、压力大时习惯耸肩",
      summary:
        "头前伸、圆肩、胸椎后凸常一起出现。Janda 用“上交叉”描述这种组合，它是观察框架，不是疾病诊断。",
      looks: [
        "头前伸、圆肩、胸椎弧度增大同时存在。",
        "上斜方肌和肩胛提肌容易紧，颈深屈肌和中下斜方容易“使不上力”。",
        "抬臂时肩胛上回旋不够，肩膀先抬起来。",
      ],
      prevalence: [
        {
          value: "37.8%",
          label: "西班牙中学生符合上交叉模式（n=45）",
          note: "2023 年摄影测量；样本小。",
          sourceId: "src-delaisglesia-2023",
        },
        {
          value: "28%",
          label: "洗衣工出现上交叉症状（14/50）",
          note: "职业人群，方便抽样。",
          sourceId: "src-mujawar-2019",
        },
        {
          value: "55–69% / 15–52%",
          label: "办公人群颈痛 / 肩痛范围",
          note: "2026 年叙述性综述引用的范围，不是原始患病率。",
          sourceId: "src-russin-2026",
        },
      ],
      research: [
        "28 项 RCT（n=901）的荟萃分析：矫正运动让头前伸、前肩和胸椎后凸角度大幅改善，但疼痛、功能、平衡和肌肉激活的改善不一致。",
        "15 项学生研究的荟萃分析：姿势角度可能改善，但证据把握度很低，预测区间跨过零。",
        "颈深屈肌训练的 25 项 RCT 荟萃分析：对慢性颈痛有中等至较大改善，但研究间异质性高，方案差异大。",
      ],
      evidence: {
        level: "干预证据低–极低",
        tone: "warm",
        note: "“练了角度会变”比“练了疼痛一定好”更有证据。把训练当作负荷管理的一部分，不当作包治。",
      },
      adjust: [
        {
          title: "工效学先行",
          detail: "屏幕上沿平视、前臂支撑、椅子让髋膝约 90°；每小时起身 1–2 分钟。",
        },
        {
          title: "颈 + 胸 + 肩胛组合",
          detail: "颈深屈肌点头、胸椎伸展、肩胛后收/下压，每周 3 次；至少坚持 8 周再复测。",
        },
        {
          title: "把睡眠和活动量一起看",
          detail: "连续屏幕时间、睡眠不足和低活动量常一起出现；先减少总负荷，再谈“纠正”。",
        },
      ],
      check: "靠墙站，后脑、上背和骨盆轻贴墙，双臂沿墙上滑；看肩是否先耸、腰是否代偿。",
      avoid: [
        "把“上交叉”当成疾病名称或诊断。",
        "只做拉伸，不练力量与耐力。",
        "每天长时间戴矫姿带或贴胶布代替训练。",
      ],
      redFlags: [
        "进行性手臂麻木或无力。",
        "夜间痛醒、发热或不明原因体重下降。",
        "胸痛、呼吸困难或吞咽困难。",
      ],
      exerciseIds: ["ex-neck-nod", "ex-wall-angel", "ex-thoracic-rotation"],
      lineIds: ["sfl", "sfal", "dfal"],
      regionId: "shoulder-neck",
      structureId: "st-upper-trap",
      view: "back",
      citations: [
        { sourceId: "src-delaisglesia-2023", locator: "上交叉患病率", evidence: "cross_sectional" },
        { sourceId: "src-khorramroo-2026", locator: "姿势与临床结局", evidence: "meta_analysis" },
        { sourceId: "src-gu-2026", locator: "学生人群合并效应与证据等级", evidence: "meta_analysis" },
        { sourceId: "src-javdaneh-2026", locator: "颈深屈肌训练结局", evidence: "meta_analysis" },
      ],
    },
    {
      id: "thoracic-hyperkyphosis",
      name: "胸椎过度后凸 / 驼背",
      shortName: "胸椎后凸",
      group: "aging",
      groupLabel: "年长与骨骼",
      scene: "长期伏案、身高变矮、骨质疏松或骨折后",
      summary:
        "胸椎弧度明显增大，常伴头前伸。儿童、青少年和老年人的常见原因不同；老年人要先排除骨质疏松和骨折。",
      looks: [
        "侧面胸椎弧度明显增大，头部相对前移。",
        "靠墙站时后脑离墙距离增加；这只是观察线索，不是诊断标准。",
        "老年人可能出现身高变矮、步速变慢、跌倒风险增加。",
      ],
      prevalence: [
        {
          value: "25%",
          label: "日本小学生（TK>40°，n=403）",
          note: "2025 年 SpinalMouse 测量；儿童定义与成人不同。",
          sourceId: "src-koyama-2025",
        },
        {
          value: "75.2%",
          label: "中国武汉社区老年人（>40°，n=395）",
          note: "2021 年横断面；该样本患病率较高。",
          sourceId: "src-li-2021",
        },
        {
          value: "62.5%",
          label: "尼泊尔社区老年人（n=144）",
          note: "2022 年方便抽样。",
          sourceId: "src-bimali-2022",
        },
      ],
      research: [
        "中国社区老年人的横断面研究：胸椎过度后凸与平衡、步速、6 分钟步行和心肺功能测试表现较差相关。",
        "青少年系统综述显示，运动干预可降低胸椎和腰椎后凸角度、增加躯干活动度；但长期能否减少疼痛仍不确定。",
        "在衰弱老年门诊人群中，胸椎后凸的患病率会随测量方法变化（43%–84%），不能用一个数字概括所有老人。",
      ],
      evidence: {
        level: "老年观察性证据较多",
        tone: "neutral",
        note: "与功能下降的关联较一致；运动能改善角度，但需要结合骨密度、跌倒风险和合并症。",
      },
      adjust: [
        {
          title: "先评估骨骼风险",
          detail: "绝经后女性、长期使用激素、身高明显变矮或轻微外力骨折者，先做骨密度和骨折风险评估。",
        },
        {
          title: "胸椎伸展 + 背伸肌力量",
          detail: "靠墙天使、俯卧伸展、弹力带划船，每周 2–3 次；从 1 组开始，避免憋气和暴力后仰。",
        },
        {
          title: "平衡与步行",
          detail: "单腿站、脚跟脚尖走、慢速坐站，每周 2–3 次；有跌倒史者需有人陪同或专业指导。",
        },
      ],
      check: "靠墙站，看后脑与墙的距离；再做 5 次坐站，比较速度和用力感。不追求“完全贴墙”。",
      avoid: [
        "让别人踩背、压背或暴力后仰。",
        "只靠“挺胸”站姿，忽略背伸肌力量和骨密度。",
        "把儿童驼背都归因于“姿势不好”，忽略生长和结构问题。",
      ],
      redFlags: [
        "背痛夜间加重或休息不缓解。",
        "身高快速下降、轻微外力即骨折。",
        "出现下肢麻木、无力或行走困难。",
      ],
      exerciseIds: ["ex-wall-angel", "ex-cat-cow", "ex-thoracic-rotation"],
      lineIds: ["sbl", "sfl"],
      regionId: "chest-back",
      structureId: "st-thoracolumbar-fascia",
      view: "back",
      citations: [
        { sourceId: "src-li-2021", locator: "患病率与体能关联", evidence: "cross_sectional" },
        { sourceId: "src-koyama-2025", locator: "儿童患病率", evidence: "cross_sectional" },
        { sourceId: "src-bimali-2022", locator: "社区老年人患病率", evidence: "cross_sectional" },
        { sourceId: "src-koele-2026", locator: "测量方法与患病率范围", evidence: "cross_sectional" },
        { sourceId: "src-gu-2026", locator: "运动对胸椎角度的影响", evidence: "meta_analysis" },
      ],
    },
    {
      id: "anterior-pelvic-tilt",
      name: "骨盆前倾感 / 下交叉",
      shortName: "骨盆前倾",
      group: "desk",
      groupLabel: "久坐腰髋",
      scene: "久坐、穿高跟鞋、站姿习惯撅臀挺腰",
      summary:
        "侧面腰部弧度大、臀部向后翘，常被称为“骨盆前倾”。骨盆倾斜有正常范围，缺乏统一的“异常”标准。",
      looks: [
        "侧面腰部弧度较大，肋骨容易向前顶，臀部向后翘。",
        "站久腰酸，臀肌发力感弱，髋前侧紧。",
        "仰卧时腰下空隙较大；这只是观察线索，不是诊断。",
      ],
      prevalence: [
        {
          value: "11.0° ± 6.2°",
          label: "健康土耳其成人骨盆倾斜（n=400）",
          note: "2026 年影像参考值；不是异常判定值。",
          sourceId: "src-aktan-2026",
        },
        {
          value: "12.9° ± 7.0°",
          label: "健康埃塞俄比亚成人骨盆倾斜（n=117）",
          note: "人群和测量方法不同，数值不能直接套用。",
          sourceId: "src-seyoum-2026",
        },
      ],
      research: [
        "骨盆倾斜受年龄、性别、体位、拍摄方法和个体结构影响；普通人群“前倾患病率”缺乏高质量数据。",
        "前倾与腰痛的关系并不一致。2026 年沙发坐研究提示：长时间固定在后倾终点与腰痛相关，说明“姿势变化”可能比“前倾/后倾标签”更重要。",
        "把骨盆“收正”到僵硬，可能减少髋和脊柱的自然活动；目标是可控、可变换，不是固定在一个角度。",
      ],
      evidence: {
        level: "证据有限",
        tone: "warm",
        note: "没有可靠的普通人群患病率；不建议仅凭侧面照给自己贴“骨盆前倾”标签。",
      },
      adjust: [
        {
          title: "站姿：肋骨叠在骨盆上",
          detail: "脚掌三点着地，膝盖微屈，肋骨轻放在骨盆上方；不强行夹臀，也不顶髋。",
        },
        {
          title: "髋前侧活动 + 臀肌训练",
          detail: "半跪髋屈肌拉伸 20–30 秒 × 2；臀桥、死虫、侧桥简化版，每周 2–3 次。",
        },
        {
          title: "打断久坐",
          detail: "每 30–45 分钟起身 1–2 分钟；走几步、做 3 次深呼吸，比一次长时间拉伸更容易坚持。",
        },
      ],
      check: "靠墙站，腰后空隙是否能放进一只手；起身走 10 步，看腰和髋是否更顺。",
      avoid: [
        "长期用力“收骨盆”或过度夹臀。",
        "只练腹肌，不练臀肌和髋伸肌。",
        "用“骨盆前倾”解释所有腰痛。",
      ],
      redFlags: [
        "腰痛伴腿麻、无力或走路困难。",
        "发热、夜间痛、不明原因体重下降。",
        "外伤后出现的腰痛或骨盆疼痛。",
      ],
      exerciseIds: ["ex-hip-hinge", "ex-side-lying-leg", "ex-hip-90-90"],
      lineIds: ["dfl", "sfl", "sbl"],
      regionId: "hip",
      structureId: "st-iliopsoas",
      view: "front",
      citations: [
        { sourceId: "src-aktan-2026", locator: "健康成人骨盆倾斜参考值", evidence: "cross_sectional" },
        { sourceId: "src-nakata-2026", locator: "坐姿骨盆后倾与腰痛", evidence: "cross_sectional" },
        { sourceId: "src-gbd-lbp-2023", locator: "腰痛全球负担背景", evidence: "modeling" },
      ],
    },
    {
      id: "slumped-sitting",
      name: "塌坐 / 骨盆后倾",
      shortName: "塌坐",
      group: "desk",
      groupLabel: "久坐腰髋",
      scene: "沙发、床、椅子太深、瘫坐刷手机",
      summary:
        "骨盆向后卷、腰变平、胸廓后倒，头再向前补偿。坐姿本身不是罪魁，长时间固定在一个终点才值得改。",
      looks: [
        "坐骨没有坐实，骨盆向后卷，腰部变平。",
        "胸廓后倒、头前伸，肩胛前移。",
        "坐久后腰酸，起身要用手撑。",
      ],
      prevalence: [
        {
          value: "50%",
          label: "养老院老人有慢性腰痛（n=68）",
          note: "2026 年横断面；后倾程度与腰痛相关。",
          sourceId: "src-chan-2026",
        },
        {
          value: "−1.64° / +1.62",
          label: "30 分钟沙发坐后的骨盆后倾 / 疼痛变化",
          note: "n=37；疼痛评分 0–10，平均增加 1.62。",
          sourceId: "src-nakata-2026",
        },
        {
          value: "aOR 2.13",
          label: "后倾程度与慢性腰痛关联",
          note: "养老院老人；横断面，不能证明因果。",
          sourceId: "src-chan-2026",
        },
      ],
      research: [
        "30 分钟沙发坐研究：所有参与者都出现骨盆后倾和躯干后伸，疼痛随时间增加；腰痛者的后倾程度与疼痛加重相关（r=−0.694）。",
        "养老院老人研究：后倾越明显，慢性腰痛的可能性越高（校正后 OR 2.13）；但这是横断面关联。",
        "坐站交替的随机试验：30 分钟坐 + 15 分钟站的固定比例，在 56 名腰痛办公族中 3 个月改善最痛评分 −1.33/10；样本小，效果温和。",
      ],
      evidence: {
        level: "观察性证据有限",
        tone: "neutral",
        note: "“塌坐”与腰痛常同时出现；座椅、时长和个体差异影响很大，不能把坐姿当成唯一原因。",
      },
      adjust: [
        {
          title: "坐骨坐实，椅背帮忙",
          detail: "臀部坐到椅面深处，椅背支撑腰曲，脚下垫高让膝盖略低于髋；不要只靠腰枕顶。",
        },
        {
          title: "每小时 1–2 分钟",
          detail: "站起、走几步、做 3 次深呼吸和 1 次胸椎伸展；比追求“完美坐姿”更可持续。",
        },
        {
          title: "坐站交替",
          detail: "能站就站一会，30:15 的比例可作参考；不能站的人做坐姿重心转移和伸展。",
        },
      ],
      check: "坐 10 分钟后起身，比较腰和髋的感觉；再坐下，确认坐骨是否压实在椅面上。",
      avoid: [
        "长时间“葛优躺”或瘫坐到底。",
        "用腰枕把腰顶到不舒服。",
        "认为“坐直”就一定不腰痛；僵硬地挺直也会累。",
      ],
      redFlags: [
        "腰痛伴大小便异常或鞍区麻木，需立即就医。",
        "发热、夜间痛、不明原因体重下降。",
        "下肢进行性麻木或无力。",
      ],
      exerciseIds: ["ex-cat-cow", "ex-hip-hinge", "ex-thoracic-rotation"],
      lineIds: ["sbl", "dfl"],
      regionId: "chest-back",
      structureId: "st-thoracolumbar-fascia",
      view: "back",
      citations: [
        { sourceId: "src-nakata-2026", locator: "沙发坐姿与疼痛", evidence: "cross_sectional" },
        { sourceId: "src-chan-2026", locator: "后倾与慢性腰痛", evidence: "cross_sectional" },
        { sourceId: "src-brakenridge-2026", locator: "坐站比例与腰痛", evidence: "rct" },
      ],
    },
    {
      id: "swayback",
      name: "腰椎过前凸 / 骨盆前移",
      shortName: "骨盆前移",
      group: "desk",
      groupLabel: "久坐腰髋",
      scene: "站姿锁膝、肚子前顶、抱娃或背包站久",
      summary:
        "骨盆向前推、胸廓向后、膝盖容易锁死。它和“骨盆前倾”不是同一个标签；更多是一种站立策略。",
      looks: [
        "骨盆向前推，胸廓相对向后，膝盖容易过伸。",
        "站久腰酸，臀肌“夹不住”，小腿后侧紧。",
        "侧面看耳、肩、髋不在一条垂直线上；只作观察线索。",
      ],
      prevalence: [
        {
          value: "17.3%",
          label: "牙科人员腰椎过度前凸（n=96）",
          note: "2016 年特定职业样本。",
          sourceId: "src-vakili-2016",
        },
        {
          value: "ICC 0.98",
          label: "照片测量膝过伸 / swayback 的可靠性",
          note: "2025 年 30 名大学生；可靠性高，不代表患病率。",
          sourceId: "src-mylonas-2025",
        },
      ],
      research: [
        "普通人群的 swayback（骨盆前移）或腰椎过度前凸缺乏统一标准和高质量患病率；现有数据多来自特定职业或小样本。",
        "2024 年生物力学研究比较 swayback、过度前凸和直立三种站姿，发现对扰动的反应不同，说明站姿是动态策略。",
        "体态分类与疼痛的关系较弱；负荷、肌力、活动量和心理因素常更能解释症状。",
      ],
      evidence: {
        level: "证据很少",
        tone: "warm",
        note: "定义和测量不统一；不建议仅凭“肚子前顶”给自己下结论。",
      },
      adjust: [
        {
          title: "膝盖微屈，重心回脚掌",
          detail: "站姿膝盖保持 5–10° 微屈，脚掌三点着地，骨盆回到脚上方；不顶髋、不锁膝。",
        },
        {
          title: "臀肌 + 躯干耐力",
          detail: "臀桥、死虫、侧桥简化版，每周 2–3 次；从 1–2 组开始，动作慢。",
        },
        {
          title: "别站死一个姿势",
          detail: "单腿站、重心左右移动、每 20–30 分钟换脚；久站时可踩矮凳。",
        },
      ],
      check: "靠墙站，后脑、上背、骶骨轻贴墙；看膝盖是否过伸、腰是否过度前凸。",
      avoid: [
        "长期“挺肚子”或锁膝站立。",
        "只练腹肌，不练臀肌和髋伸肌。",
        "为了“纠正”而强行收骨盆到僵硬。",
      ],
      redFlags: [
        "腰痛伴下肢麻木或无力。",
        "髋、膝疼痛逐渐加重。",
        "外伤后出现的腰髋疼痛。",
      ],
      exerciseIds: ["ex-hip-hinge", "ex-side-lying-leg", "ex-cat-cow"],
      lineIds: ["dfl", "sbl", "sfl"],
      regionId: "hip",
      structureId: "st-hip-joint",
      view: "front",
      citations: [
        { sourceId: "src-vakili-2016", locator: "过度前凸患病率", evidence: "cross_sectional" },
        { sourceId: "src-mylonas-2025", locator: "swayback 照片测量可靠性", evidence: "cross_sectional" },
        { sourceId: "src-gbd-lbp-2023", locator: "腰痛负担背景", evidence: "modeling" },
      ],
    },
    {
      id: "asymmetry",
      name: "高低肩 / 躯干不对称",
      shortName: "高低肩",
      group: "student",
      groupLabel: "学生与成长",
      scene: "单肩背包、跷二郎腿、单侧趴桌写字",
      summary:
        "两侧肩峰或肩胛高度不同、胸廓相对骨盆旋转。多数不对称不是侧弯；青春期进展性不对称需要筛查。",
      looks: [
        "两侧肩峰高度不同，肩胛一高一低。",
        "胸廓相对骨盆旋转，一侧腰线看起来更短。",
        "弯腰时一侧背部明显隆起，这是侧弯筛查信号。",
      ],
      prevalence: [
        {
          value: "1.26% / 0.28%",
          label: "全球青少年侧弯（Cobb≥10° / ≥20°）",
          note: "104 项研究、540 万青少年、33 个国家；2026 年荟萃分析。",
          sourceId: "src-po-2026",
        },
        {
          value: "2.37%",
          label: "中国甘南 51,025 名学生疑似侧弯",
          note: "ATR≥5° 筛查阳性；不是确诊。",
          sourceId: "src-hou-2026",
        },
        {
          value: "1.08%",
          label: "中山 5 年筛查估计 AIS 患病率",
          note: "筛查阳性后 51.6% 进一步评估，85.5% 确诊。",
          sourceId: "src-huang-2026",
        },
      ],
      research: [
        "全球荟萃分析：青少年特发性侧弯（Cobb≥10°）约 1.26%，临床显著的 Cobb≥20° 约 0.28%。",
        "中国学校筛查：甘南 51,025 名学生中 2.37% 疑似侧弯；中山 5 年筛查估计确诊患病率 1.08%。",
        "外观不对称很常见，筛查阳性也不等于确诊；侧弯需要 X 光和专科评估，不能靠体态课自行“掰直”。",
      ],
      evidence: {
        level: "筛查证据较多",
        tone: "green",
        note: "患病率数据较可靠；但“高低肩”本身不能诊断侧弯，进展风险需要专科随访。",
      },
      adjust: [
        {
          title: "减少单侧负荷",
          detail: "书包改双肩、重量靠近身体；左右手交替拿手机；坐着时双脚都着地。",
        },
        {
          title: "胸椎旋转 + 侧屈",
          detail: "坐姿胸椎旋转、侧屈，幅度小，不追求“掰直”；每周 2–3 次。",
        },
        {
          title: "单侧力量与平衡",
          detail: "单侧划船、侧桥、单腿站，每周 2–3 次；让两侧都有工作，不追求完全对称。",
        },
      ],
      check: "自然站立，观察两侧肩峰和肩胛下角高度；弯腰让家人从后方看背部是否一侧隆起。",
      avoid: [
        "自己用力掰脖子或让非专业人员“正骨”。",
        "用矫姿带代替侧弯筛查。",
        "把轻微不对称当成疾病，过度焦虑。",
      ],
      redFlags: [
        "青春期快速长高时不对称明显加重。",
        "弯腰时一侧背部明显隆起。",
        "背痛夜间加重、发热或神经症状。",
      ],
      exerciseIds: ["ex-thoracic-rotation", "ex-side-lying-leg"],
      lineIds: ["ll", "sl"],
      regionId: "shoulder-neck",
      structureId: "st-upper-trap",
      view: "back",
      citations: [
        { sourceId: "src-po-2026", locator: "全球患病率", evidence: "meta_analysis" },
        { sourceId: "src-hou-2026", locator: "学校筛查阳性率", evidence: "cross_sectional" },
        { sourceId: "src-huang-2026", locator: "筛查确诊率", evidence: "cross_sectional" },
      ],
    },
    {
      id: "text-neck",
      name: "手机颈 / 单侧低头",
      shortName: "手机颈",
      group: "screen",
      groupLabel: "屏幕颈肩",
      scene: "手机放腿上、单手持机、躺床上刷",
      summary:
        "长时间低头看手机，颈椎前屈角度增大，常伴单侧肩抬高。它更像一种使用习惯，不是独立疾病。",
      looks: [
        "下巴靠近胸口，颈椎前屈角度大。",
        "单侧肩膀抬高，头向一侧偏。",
        "拇指和手腕容易疲劳，眼睛干涩。",
      ],
      prevalence: [
        {
          value: ">25%",
          label: "医学生符合症状型“手机颈”定义",
          note: "2024 年；定义基于症状 + 每天 >4 小时手机使用。",
          sourceId: "src-salameh-2024",
        },
        {
          value: "46%",
          label: "沙特大学生 12 个月颈部不适",
          note: "2022 年自报；与自报手机姿势和过度使用相关。定义与上一项不同。",
          sourceId: "src-sirajudeen-2022",
        },
      ],
      research: [
        "12 个月纵向研究（n=457，396 人完成随访）：手机使用时的颈椎屈曲角度没有增加颈痛风险（OR 约 1.0）；睡眠质量差（OR 1.76）和活动不足（OR 2.41）才是风险因素。",
        "17 项研究的叙述性综述：长时间手机使用与头前伸、颈椎活动度下降相关；但横断面设计、自报暴露和混杂因素限制因果推断。",
        "2026 年调查：73% 的物理治疗师仍在急性颈痛中使用“手机颈”推理，学历越高越少采用；专业界本身也在反思。",
      ],
      evidence: {
        level: "因果证据低",
        tone: "warm",
        note: "“低头角度”不是唯一元凶；睡眠、活动量和总屏幕时间更值得先改。",
      },
      adjust: [
        {
          title: "把手机抬起来",
          detail: "手机接近视线，双手交替持机；不要把手机放在腿上或胸口下方。",
        },
        {
          title: "20-20-20 + 起身",
          detail: "每 20 分钟看 6 米外 20 秒；每小时起身 1–2 分钟，活动肩颈和胸椎。",
        },
        {
          title: "先保睡眠和活动量",
          detail: "固定入睡时间、每天走 6000–8000 步或做 20 分钟中等强度活动；这两件事比“纠角度”更有证据。",
        },
      ],
      check: "放下手机，轻轻左右转头，再抬臂；比较颈肩是否更松。",
      avoid: [
        "把“手机颈”当成疾病诊断。",
        "购买各种“矫正器”代替改变使用习惯。",
        "用力按颈前或颈侧。",
      ],
      redFlags: [
        "手臂麻木、无力或握力下降。",
        "眩晕、吞咽困难或视物异常。",
        "外伤后颈痛或头痛加重。",
      ],
      exerciseIds: ["ex-neck-nod", "ex-shoulder-roll", "ex-thoracic-rotation"],
      lineIds: ["sfl", "sfal"],
      regionId: "shoulder-neck",
      structureId: "st-cervical-fascia",
      view: "back",
      citations: [
        { sourceId: "src-correia-2025", locator: "12 个月纵向结果", evidence: "longitudinal" },
        { sourceId: "src-sirajudeen-2022", locator: "自报患病率", evidence: "cross_sectional" },
        { sourceId: "src-salameh-2024", locator: "症状型定义与患病率", evidence: "cross_sectional" },
        { sourceId: "src-arrigoni-2026", locator: "专业人员的 text neck 信念", evidence: "cross_sectional" },
      ],
    },
    {
      id: "knee-hyperextension",
      name: "膝过伸 / 锁膝站",
      shortName: "膝过伸",
      group: "desk",
      groupLabel: "久坐腰髋",
      scene: "排队、抱娃、站立办公、穿平底鞋站久",
      summary:
        "膝盖向后顶、腿“反弓”，常和骨盆前移一起出现。它增加膝后侧负荷，但是否疼痛取决于负荷和肌力。",
      looks: [
        "侧面看膝关节向后顶，腿呈轻微反弓。",
        "骨盆前移，重心压在脚跟附近。",
        "站久膝后侧或小腿紧，腰也容易酸。",
      ],
      prevalence: [
        {
          value: "ICC 0.98",
          label: "照片测量膝过伸的可靠性（n=30）",
          note: "2025 年大学生样本；可靠性高，但没有患病率。",
          sourceId: "src-mylonas-2025",
        },
        {
          value: "缺乏普通人群数据",
          label: "现有研究多为小样本或特定人群",
          note: "不同定义（角度、站立策略）使患病率难以比较。",
          sourceId: "src-mylonas-2025",
        },
      ],
      research: [
        "膝过伸会增加膝后侧关节囊、腘绳肌和小腿的负荷；但“膝过伸一定导致疼痛”证据不足。",
        "它常与 swayback 站姿、骨盆前移同时出现；处理站姿策略比单独盯膝盖更有效。",
        "照片测量膝过伸的可靠性较高（ICC 0.98），适合做前后对比，不适合自我诊断。",
      ],
      evidence: {
        level: "证据很少",
        tone: "warm",
        note: "缺乏患病率数据；先看站姿、负荷和膝周肌力，不因“腿不直”过度焦虑。",
      },
      adjust: [
        {
          title: "膝盖微屈 5–10°",
          detail: "站姿保持轻微弹性，脚掌三点着地，重心在脚中部；不向后顶膝。",
        },
        {
          title: "小腿 + 臀肌 + 股四头肌",
          detail: "靠墙静蹲（小角度）、臀桥、提踵，每周 2–3 次；从 1–2 组开始。",
        },
        {
          title: "久站换脚",
          detail: "每 20–30 分钟换支撑脚，可踩矮凳；穿有轻微后跟的鞋，减少锁膝。",
        },
      ],
      check: "侧面看膝盖是否向后锁死；微屈后站 1 分钟，比较腰膝感觉。",
      avoid: [
        "用力向后顶膝“站直”。",
        "长时间穿完全平底鞋久站（可加一点跟）。",
        "只练股四头肌，忽略臀肌和小腿。",
      ],
      redFlags: [
        "膝痛、肿胀或打软腿。",
        "关节交锁、卡住或外伤后无法承重。",
        "小腿麻木、发凉或颜色改变。",
      ],
      exerciseIds: ["ex-hip-hinge", "ex-side-lying-leg"],
      lineIds: ["dfl", "sfl", "sbl"],
      regionId: "hip",
      structureId: "st-hip-joint",
      view: "front",
      citations: [
        { sourceId: "src-mylonas-2025", locator: "膝过伸照片测量可靠性", evidence: "cross_sectional" },
      ],
    },
  ];

  const postureEvidenceNotes = [
    {
      id: "common",
      eyebrow: "01 / 常见程度",
      title: "体态偏差很常见",
      stat: "66%",
      statNote: "健康成年人有头前伸（1992，n=88）",
      body:
        "圆肩在同一个样本中为 73%（右）/ 66%（左）。常见不等于“正常”，也不等于“有病”；它说明体态差异是人群常态。",
      sourceId: "src-griegel-1992",
    },
    {
      id: "pain",
      eyebrow: "02 / 疼痛关系",
      title: "体态与疼痛不能画等号",
      stat: "4.84°",
      statNote: "成人颈痛者头前伸平均多出的角度（95% CI 0.14–9.54）",
      body:
        "这是横断面关联，不能证明因果；青少年人群中未发现一致差异。2026 年 92 人研究也没有发现头前伸与慢性颈痛的差异。",
      sourceId: "src-mahmoud-2019",
    },
    {
      id: "phone",
      eyebrow: "03 / 手机使用",
      title: "低头角度不是唯一元凶",
      stat: "OR 1.0",
      statNote: "手机使用时的颈椎屈曲角度与颈痛风险",
      body:
        "457 人 12 个月纵向研究中，睡眠质量差（OR 1.76）和活动不足（OR 2.41）才增加颈痛风险。先改睡眠和活动量，再谈角度。",
      sourceId: "src-correia-2025",
    },
    {
      id: "exercise",
      eyebrow: "04 / 运动效果",
      title: "角度会变，症状不一定",
      stat: "SMD −1.5",
      statNote: "上交叉模式矫正运动对姿势角度的合并效应",
      body:
        "28 项 RCT 显示姿势改善很大，但疼痛、功能和肌肉激活的改善不一致；颈深屈肌训练对疼痛有帮助，但研究异质性高。",
      sourceId: "src-khorramroo-2026",
    },
    {
      id: "workplace",
      eyebrow: "05 / 工作场景",
      title: "环境 + 短时活动更划算",
      stat: "10% vs 20%",
      statNote: "12 个月颈痛比例：工效学 + 运动 vs 工效学 + 教育",
      body:
        "484 名无颈痛办公族的整群随机试验：两组都调整工效学，运动组另做 12 周、每周 3 次、每次 20 分钟的颈肩练习；12 个月颈痛比例 10% vs 20%。差异温和，需谨慎解读。",
      sourceId: "src-johnston-2022",
    },
    {
      id: "screening",
      eyebrow: "06 / 青少年筛查",
      title: "侧弯靠筛查，不靠体态课",
      stat: "1.26%",
      statNote: "全球青少年 Cobb≥10° 的合并患病率",
      body:
        "临床显著的 Cobb≥20° 约 0.28%。中国甘南筛查阳性率 2.37%，中山 5 年筛查估计确诊患病率 1.08%。筛查阳性不等于确诊，需 X 光和专科评估。",
      sourceId: "src-po-2026",
    },
  ];

  const postureQuickChecks = [
    {
      id: "side-photo",
      title: "侧面照一张",
      prompt: "让家人从侧面拍自然站立，看看耳垂、肩峰、大转子的大致相对位置。只记录，不打分。",
      note: "照片受站姿、服装和拍摄角度影响，不能当诊断。",
    },
    {
      id: "wall-stand",
      title: "靠墙站 10 秒",
      prompt: "后脑、上背、骶骨轻贴墙，双臂沿墙上滑。看肩是否先耸、腰是否代偿。",
      note: "不追求完全贴墙；贴不上不代表“坏了”。",
    },
    {
      id: "reach",
      title: "双臂前抬",
      prompt: "双臂向前再向上抬到舒服的高度，观察肩胛是否上回旋、是否先耸肩。",
      note: "疼痛或卡住就停在舒适范围。",
    },
    {
      id: "sit-stand",
      title: "坐 10 分钟再起身",
      prompt: "从椅子上站起再坐下，留意髋前、腰背和膝盖是否别扭。",
      note: "比较的是当下体感，不是“体态分数”。",
    },
    {
      id: "forward-bend",
      title: "弯腰看背",
      prompt: "双脚并拢、膝盖微屈、手向下够；让家人从后方看背部是否一侧明显隆起。",
      note: "一侧隆起是侧弯筛查信号，需要专业评估。",
    },
    {
      id: "single-leg",
      title: "单腿站 10 秒",
      prompt: "扶着墙单腿站，观察骨盆是否明显掉下去、身体是否大幅侧倒。",
      note: "平衡受年龄、疲劳和鞋影响；反复明显不稳值得评估。",
    },
  ];

  const posturePrinciples = [
    {
      index: "01",
      title: "先改场景，再改动作",
      body: "屏幕高度、前臂支撑、椅子深度、手机位置，往往比“每天拉伸 10 分钟”更能减少持续负荷。",
    },
    {
      index: "02",
      title: "少量多次",
      body: "每小时 1–2 分钟的微活动，比周末一次猛练更容易坚持，也更符合久坐的负荷节奏。",
    },
    {
      index: "03",
      title: "力量与耐力是底盘",
      body: "颈深屈肌、肩胛稳定、躯干伸肌、臀肌和小腿，每周 2–3 次；从 1–2 组开始，先求动作稳定。",
    },
    {
      index: "04",
      title: "用复测代替照镜子",
      body: "转头、抬臂、坐站、走 10 步，比“看起来直不直”更能反映当下活动是否更顺。",
    },
    {
      index: "05",
      title: "允许姿势变化",
      body: "没有唯一正确姿势。目标是能换姿势、能承重、能恢复，而不是把自己固定在某个角度。",
    },
    {
      index: "06",
      title: "知道边界",
      body: "麻木、无力、进行性加重、夜间痛、外伤、大小便异常，都需要专业评估；体态练习不能替代。",
    },
  ];

  const postureMyths = [
    {
      id: "dowager-hump",
      claim: "富贵包是筋膜堵住了，揉开就好。",
      verdict: "过度简化",
      why:
        "颈胸交界处的隆起常与 C7 棘突、局部脂肪垫和姿势共同有关；“筋膜堵塞”不是可验证的诊断。快速增大、疼痛、发热或质地改变需要就医。",
      instead: "先改屏幕高度和持续低头，做小幅颈胸活动；不要反复强力按压。",
      sourceId: "src-griegel-1992",
      crossLink: {
        href: "culture-jingjin.html#jj-sayings",
        label: "古人说“以痛为输”，是另一个问题",
      },
    },
    {
      id: "wall-30min",
      claim: "每天靠墙站 30 分钟，就能治好圆肩。",
      verdict: "证据不足",
      why:
        "靠墙站可以提供短暂反馈，但没有高质量证据支持固定 30 分钟能“治好”圆肩。长期改变更依赖力量、工效学和活动习惯。",
      instead: "每天 2–3 次、每次 1–2 分钟靠墙天使，配合前臂支撑和划船训练。",
      sourceId: "src-khorramroo-2026",
    },
    {
      id: "brace",
      claim: "矫姿带穿久了，体态就固定了。",
      verdict: "过度简化",
      why:
        "矫姿带可以临时提醒，但长期依赖可能减少主动控制；现有研究没有证明它能替代力量训练和环境调整。",
      instead: "把矫姿带当作短时提醒，重点练颈深屈肌、肩胛稳定和躯干耐力。",
      sourceId: "src-gu-2026",
    },
    {
      id: "gun-neck",
      claim: "筋膜枪打颈前和脊柱，能把“筋结”打开。",
      verdict: "明确警告",
      why:
        "颈前有气道、血管和神经，脊柱棘突骨面浅，都不适合快速冲击。强压可能引起保护性收紧或损伤。",
      instead: "改用小幅点头、肩部绕环和胸椎伸展；枪头避开颈前、脊柱正中、腋窝和腘窝。",
      sourceId: "src-griegel-1992",
    },
    {
      id: "scoliosis-grow",
      claim: "孩子侧弯长大就好了，不用管。",
      verdict: "明确警告",
      why:
        "青春期是侧弯进展的关键窗口；是否需要支具或手术应由骨科评估。体态课和“正骨”不能替代影像和随访。",
      instead: "按学校筛查建议复查；出现弯腰一侧隆起或快速加重，尽快到骨科/康复科评估。",
      sourceId: "src-po-2026",
    },
    {
      id: "sitting-disc",
      claim: "坐着比站着更伤腰，坐久了椎间盘一定坏。",
      verdict: "过度简化",
      why:
        "较早研究显示正常椎间盘坐姿压力高于站姿，但较新研究和退变椎间盘未显示差异；压力不是唯一因素，时长和活动模式更重要。",
      instead: "减少连续久坐，坐站交替，每小时起身；不必因为“坐姿压力”而焦虑。",
      sourceId: "src-li-jq-2022",
    },
  ];

  // 引导舞台：每个生活场景以一个代表模式开场（仅引用 id）。
  const postureSceneMap = {
    screen: "forward-head",
    desk: "anterior-pelvic-tilt",
    student: "asymmetry",
    aging: "thoracic-hyperkyphosis",
  };

  // 身体图点击区域时，用该区域的第一个代表模式切换内容。
  const postureRegionMap = {
    "shoulder-neck": "forward-head",
    "chest-back": "rounded-shoulder",
    hip: "anterior-pelvic-tilt",
  };

  // 只有这 4 个模式在 data/posture.js 里有“常感酸 / 建议先看”两侧对照。
  const postureProfileMap = {
    "forward-head": "forward-head",
    "rounded-shoulder": "rounded-shoulder",
    "anterior-pelvic-tilt": "desk-hip",
    asymmetry: "uneven-shoulder",
  };

  // 先猜后看：只取已经带 sourceId 的两个百分比数字。
  const postureGuesses = [
    {
      id: "forward-head",
      question: "健康成年人里，头前伸大概有多常见？",
      prompt: "先凭直觉给一个比例，再看研究报告。",
      min: 0,
      max: 100,
      step: 1,
      unit: "%",
      answer: 66,
      sourceId: "src-griegel-1992",
      population: "健康成年人，20–50 岁，n=88",
      definition: "铅垂线评估：耳垂明显落在肩峰前方",
      note: "样本不大、年代较早；换成“颈部前倾角度”定义，数字会变。",
    },
    {
      id: "adolescent-scoliosis",
      question: "全球青少年里，Cobb 角 ≥10° 的侧弯大概占多少？",
      prompt: "先估一个百分比，再看合并患病率。",
      min: 0,
      max: 10,
      step: 0.1,
      unit: "%",
      answer: 1.26,
      sourceId: "src-po-2026",
      population: "全球青少年合并患病率",
      definition: "Cobb 角 ≥10°，影像学定义",
      note: "不同地区、筛查阈值与年龄范围会改变数字；它不等于“需要治疗的比例”。",
    },
  ];

  const postureById = (id) => posturePatterns.find((item) => item.id === id);
  const postureGroupById = (id) => postureGroups.find((item) => item.id === id);
  const patternsByGroup = (groupId) =>
    groupId ? posturePatterns.filter((item) => item.group === groupId) : posturePatterns;

  __M["data/posture-atlas"] = {
    patternsByGroup,
    postureById,
    postureEvidenceNotes,
    postureGroupById,
    postureGroups,
    postureGuesses,
    postureMyths,
    posturePatterns,
    posturePrinciples,
    postureProfileMap,
    postureQuickChecks,
    postureRegionMap,
    postureSceneMap,
  };
})();
