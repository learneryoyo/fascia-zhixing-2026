/* data/lines —— 十二条肌筋膜经线教学图谱 */
(function () {
  const lineGroups = [
    { id: "main", name: "四条主线" },
    { id: "arm", name: "臂线" },
    { id: "functional", name: "功能线" },
    { id: "deep", name: "深层" },
  ];

  const dose = "网站约定：每个动作 30–60 秒，每侧 1–2 组，可提前结束；这是网站剂量，不是原书统一处方。动态动作在这段时间内缓慢往返，不必持续用力或拉住不放。";
  const stop = "只在舒适范围活动；刺痛、麻木、头晕或症状加重时停止。近期受伤、术后或已有疾病者先请专业人员评估；未成年人宜由合适的成人或专业人员指导。";
  const practice = (name, how, evidence, exerciseId) => ({
    name,
    how: `${how} ${evidence} ${dose}`,
    ...(exerciseId ? { exerciseId } : {}),
    evidence: evidence.startsWith("书中动作") ? "clinical" : "convention",
  });
  const website = "网站编排：借用相关区域的一般轻柔活动，不是原书给出的本线处方，未验证经线特异疗效。";
  const adapted = (locator) => `书中动作思路的温和改编（中文第 3 版，${locator}）；步骤、幅度与剂量经网站调整。原书属于临床教学资料，不是疗效试验。`;
  const citation = (locator, evidence) => ({
    sourceId: "src-myofascial",
    locator: `本地中文第 3 版，${locator}；印刷页按 PDF 页减 12 换算`,
    evidence: "hypothesis",
    note: evidence,
  });
  const breathe = () => practice("有支撑的安静呼吸", "坐稳或仰卧屈膝，让支撑面承托身体。自然呼吸，让肩和手逐渐放松，不刻意吸满或屏气；这里的放松不表示已松开深层组织。", website);
  const shoulder = () => practice("小幅肩部绕环", "坐稳，双臂自然下垂，肩部缓慢画小圈，再回到舒服的位置；不夹紧肩胛或挺腰。", website, "ex-shoulder-roll");
  const chest = () => practice("低位门框胸前伸展", "前臂轻靠门框，肘低于肩，前后站稳后身体略向前移；胸前有轻微牵拉就停，不向肩前顶压。", website, "ex-doorway-chest");
  const rotation = () => practice("坐姿轻转胸廓", "两脚落地，骨盆朝前，胸口缓慢向一侧转少许再回正，两侧交替；不用手拉椅背加深。", adapted("第 6 章，印刷页 157"), "ex-thoracic-rotation");
  const sideBend = () => practice("扶椅轻侧屈", "站在稳固椅旁，一手扶椅，另一手沿体侧滑动，让胸廓小幅侧移后回正；不后仰或追求触地。", adapted("第 5 章，印刷页 137"));

  // 路线按正文重述；车站列表不沿用 OCR 错行的图表编号。
  const lines = [
    {
      id: "sbl", abbr: "SBL", name: "后表线", nameEn: "Superficial Back Line", group: "main",
      summary: "从足底沿身体后方到颅顶、眉弓的观察路线。膝后连接随屈伸变化，不能当作始终绷紧的一根绳。",
      posture: "在作者模型中，后方组织共同支持直立，并与身体前方的张力相配合。",
      movement: "用于理解踝、膝、髋与脊柱的联动；多段参与伸展，而膝部包含屈膝肌群，不能一概叫作伸肌链。",
      stations: ["足趾跖面与足底腱膜", "跟骨骨膜—跟腱", "腓肠肌—股骨髁（膝伸直时连接更明显）", "腘绳肌—坐骨结节", "骶结节韧带浅层连接—骶骨", "竖脊肌—枕骨", "帽状腱膜—眉弓"],
      compensations: ["观察踝背屈是否受限", "留意站立时是否锁膝", "比较髋前倾与腰背用力的关系", "留意低头后是否习惯抬下巴"],
      studentNote: "读书后先起身走动，再比较轻微髋折叠的感觉；摸不到脚趾不代表后表线有病。",
      postureIds: ["forward-head", "desk-hip"],
      practice: {
        release: [practice("坐姿软球轻滚足底", "坐在稳固椅上，让软球在足弓下小范围滚动，只用轻压，避开伤口与疼痛点；不用硬球寻找痛感。", adapted("第 3 章，印刷页 87、101；原书足底练习另有较长时长，本站未沿用"))],
        stretch: [practice("扶墙小腿轻伸展", "双手扶墙，一脚后撤，脚尖朝前，后跟落地；前膝略弯，到小腿轻微牵拉即可，随后换侧。", adapted("第 3 章，印刷页 102"))],
        activate: [practice("扶椅小幅髋铰链", "膝微弯，手扶稳固椅背，臀部缓慢后移，躯干随髋前倾少许再站直；不弓腰追求深度。", website, "ex-hip-hinge")],
      },
      cautions: ["不要压腘窝或脊柱骨面；不安排肩倒立、犁式等颈部承重动作。"],
      figure: {"note": "背面示意一侧路线；足底以及绕过颅顶到眉弓的末段位于本视图之外。", "panels": [{"view": "back", "path": "M94 333 L94 305 Q86 276 88 245 L87 208 Q91 189 101 171 L101 125 L101 79 L101 50 Q90 29 99 16", "markers": [{"x": 94, "y": 320, "label": "跟腱"}, {"x": 88, "y": 219, "label": "腘绳肌"}, {"x": 101, "y": 167, "label": "骶部连接"}, {"x": 101, "y": 91, "label": "竖脊肌"}, {"x": 99, "y": 16, "label": "颅顶方向"}], "projected": false}]},
      citations: [citation("第 3 章，印刷页 82–106", "路线与功能来自正文整理；膝后、骶结节韧带的连续性有条件。")],
    },
    {
      id: "sfl", abbr: "SFL", name: "前表线", nameEn: "Superficial Front Line", group: "main",
      summary: "沿足背、腿前与躯干前方上行至头侧。髋骨处是机械联系，胸骨附近的筋膜连续性在原书中也有保留。",
      posture: "作者用它解释前后方张力如何共同支持膝、骨盆、胸廓与头的位置。",
      movement: "涉及踝背屈、伸膝和髋及躯干屈曲；颈部动作取决于具体节段与姿势。",
      stations: ["足背伸肌腱—踝前支持带", "小腿前侧—胫骨粗隆", "髌韧带—髌骨—股直肌", "髂前下棘—耻骨（经骨机械联系）", "腹直肌—第 5 肋", "胸骨区筋膜（连续性有限）", "胸锁乳突肌—乳突与星点附近"],
      compensations: ["观察踝跖屈范围", "留意膝过伸习惯", "比较骨盆前倾与胸廓位置", "留意头前移而下巴抬高"],
      studentNote: "久坐后的髋前紧可以先用小步行走探索，不必靠大幅后弯把身体拉直。",
      postureIds: ["forward-head", "desk-hip"],
      practice: {
        release: [breathe()],
        stretch: [practice("扶椅小步髋前伸展", "扶稳椅背，一脚稍向后，骨盆自然朝前；轻移重心，到后腿髋前微有牵拉即回正，腰不后折。", website)],
        activate: [practice("坐姿抬前脚掌", "双脚踩地，脚跟保持接触地面，缓慢抬起前脚掌再放下；不用力蜷脚趾。", website)],
      },
      cautions: ["不自行深压颈前，也不以大幅后弯或甩头追求牵拉。胸骨段不能画成已证实的完整筋膜带。"],
      figure: {"note": "正面示意一侧路线；髋骨处的间断表示经骨机械联系，胸骨段的连续性仍有限。", "panels": [{"view": "front", "path": "M87 335 L88 310 Q86 276 88 246 L86 224 L85 194 L77 161 M99 174 L99 145 L99 115 M102 106 L102 75 Q110 62 114 47", "markers": [{"x": 88, "y": 310, "label": "足背与踝前"}, {"x": 86, "y": 224, "label": "股直肌"}, {"x": 99, "y": 151, "label": "腹直肌"}, {"x": 110, "y": 62, "label": "胸锁乳突肌"}], "projected": false}]},
      citations: [citation("第 4 章，印刷页 108–126", "正文自述胸骨段连接较弱；髂前下棘到耻骨不具肌筋膜连续性。")],
    },
    {
      id: "ll", abbr: "LL", name: "体侧线", nameEn: "Lateral Line", group: "main",
      summary: "从足外侧、小腿外侧到髋与侧胸，再到耳旁。躯干段更像交叉的组织网，不是单一路径。",
      posture: "作者用左右两侧的配合解释侧向支撑，以及胸廓相对骨盆的平衡。",
      movement: "涉及足外翻、髋外展和躯干侧屈，也参与限制过大的侧移。",
      stations: ["第 1 跖骨底经足底至外侧；第 5 跖骨底为另一接点", "外踝后方—腓骨肌群—腓骨头", "胫骨外侧髁—髂胫束", "阔筋膜张肌与臀肌连接—髂嵴", "腹斜肌交叉层—下位肋", "肋间肌—第 1 肋", "胸锁乳突肌与头夹肌—耳旁乳突及枕骨"],
      compensations: ["比较双脚承重", "观察膝是否内外偏移", "留意胸廓向一侧平移", "比较两侧侧屈范围"],
      studentNote: "换掉单肩重包、让双脚落地，再观察侧屈；肩高低本身不能指出哪条线需要拉伸。",
      postureIds: ["uneven-shoulder", "desk-hip"],
      practice: {
        release: [breathe()], stretch: [sideBend()],
        activate: [practice("小幅侧卧髋外展", "侧卧并垫好头，下腿微弯，上腿小幅抬起后慢慢放回；骨盆不向后翻，腰不侧顶。", website, "ex-side-lying-leg")],
      },
      cautions: ["不直接滚压髂胫束、膝外侧骨突或腓骨头；侧屈不追求两边一样深。"],
      figure: {"note": "体侧线沿身体侧方分布，这里把侧方路线投影到正面和背面外缘；两图展示同一侧的观察方向。", "panels": [{"view": "front", "path": "M78 332 Q71 289 77 247 L70 207 L69 164 L71 148 L67 134 L70 117 L72 103 M73 98 Q83 78 87 59 L87 48", "markers": [{"x": 78, "y": 332, "label": "足外侧"}, {"x": 77, "y": 247, "label": "小腿外侧"}, {"x": 69, "y": 164, "label": "髂嵴"}, {"x": 70, "y": 117, "label": "侧胸肋间"}, {"x": 87, "y": 48, "label": "耳旁"}], "projected": true}, {"view": "back", "path": "M118 332 Q128 284 122 245 L132 210 L132 165 L129 143 L134 122 L132 106 M128 91 Q119 67 118 49", "markers": [{"x": 122, "y": 245, "label": "膝外侧"}, {"x": 132, "y": 165, "label": "髋外侧"}, {"x": 134, "y": 122, "label": "侧胸"}, {"x": 118, "y": 49, "label": "乳突方向"}], "projected": true}]},
      citations: [citation("第 5 章，印刷页 128–144", "躯干交叉网络依据正文简化，不能视为唯一传力路径。")],
    },
    {
      id: "sl", abbr: "SPL", name: "螺旋线", nameEn: "Spiral Line", group: "main",
      summary: "跨过背部和腹部中线，再绕过腿与足弓的路线。上、下段会随动作产生不同的协作。",
      posture: "作者以相反方向的螺旋来讨论胸廓、骨盆与足之间的旋转平衡。",
      movement: "参与旋转及抗旋转的观察；上、下两部分在实际动作中不总是一起工作。",
      stations: ["颅骨侧后方—头颈夹肌", "跨上背中线—对侧菱形肌—肩胛骨内缘", "前锯肌—外侧肋—腹外斜肌", "腹白线—对侧腹内斜肌—髂前上棘", "阔筋膜张肌—髂胫束前缘—胫骨前肌", "第 1 跖骨与楔骨—腓骨长肌的足弓悬带", "腓骨头—股二头肌—坐骨结节", "骶结节韧带与骶筋膜跨侧连接—竖脊肌—枕骨"],
      compensations: ["比较胸廓与骨盆朝向", "观察膝在迈步时的方向", "留意一侧肩习惯前移", "比较转头与转胸是否同步"],
      studentNote: "把平板放正，转身拿书时让脚也参与；不要仅凭一张照片认定自己发生了旋转错位。",
      postureIds: ["uneven-shoulder", "rounded-shoulder"],
      practice: {
        release: [shoulder()], stretch: [rotation()],
        activate: [practice("扶桌交替后滑脚", "双手轻扶稳固桌面，两脚踩地，交替把一只脚向后滑少许再收回；躯干自然稳定，不抬腿或扭腰。", website)],
      },
      cautions: ["示意图把前后表面的路线投到同一平面；不是一条全在身体正面的带。转动后更痛或更不稳时停止，不解释为必要的纠正过程。"],
      figure: {"note": "同一螺旋路线拆成前后两面阅读：在上背和腹部跨中线，腿与足部再形成回路；转面处以分段表示。", "panels": [{"view": "front", "path": "M139 112 Q126 115 112 133 Q100 149 75 160 L70 188 L77 241 Q92 280 87 326 M87 326 Q75 316 76 300", "markers": [{"x": 139, "y": 112, "label": "前锯肌方向"}, {"x": 112, "y": 133, "label": "腹外斜肌"}, {"x": 75, "y": 160, "label": "对侧髂前上棘"}, {"x": 77, "y": 241, "label": "胫骨前肌"}, {"x": 87, "y": 326, "label": "足弓悬带"}], "projected": false}, {"view": "back", "path": "M116 50 Q108 75 91 92 L80 107 L71 114 M124 328 Q129 294 124 247 L123 215 L116 190 Q110 175 100 166 L98 111 L98 55", "markers": [{"x": 116, "y": 50, "label": "头颈夹肌"}, {"x": 91, "y": 92, "label": "对侧菱形肌"}, {"x": 123, "y": 215, "label": "股二头肌"}, {"x": 100, "y": 166, "label": "骶部跨侧连接"}, {"x": 98, "y": 111, "label": "竖脊肌"}], "projected": false}]},
      citations: [citation("第 6 章，印刷页 146–165", "上下螺旋及骶部跨侧连接来自正文；图表编号与深度仍需原图确认。")],
    },
    {
      id: "sbal", abbr: "SBAL", name: "臂后表线", nameEn: "Superficial Back Arm Line", group: "arm",
      summary: "由颈胸后方经斜方肌、三角肌到前臂伸肌和手背的浅层路线。",
      posture: "用于观察肩带如何承托手臂；胸廓下沉时，肩周可能需要更多持续用力。",
      movement: "作者将抬臂、外展及部分向后摆臂，与这一线的组织协作联系起来。",
      stations: ["枕骨与颈胸椎棘突—斜方肌", "肩胛冈、肩峰、锁骨外侧—三角肌", "三角肌粗隆—外侧肌间隔", "肱骨外上髁—前臂伸肌群", "背侧伸肌支持带—手背与手指"],
      compensations: ["留意抬手时先耸肩", "观察胸廓下沉时肩部用力", "比较打字时两侧腕背张力"],
      studentNote: "键盘靠近身体、前臂有支撑，可以减少肩部一直悬着的任务；不用刻意把肩压低。",
      postureIds: ["rounded-shoulder", "uneven-shoulder"],
      practice: {
        release: [shoulder()],
        stretch: [practice("轻抱臂伸展", "一臂轻放胸前，另一手托住上臂，肩保持自然；只到肩后轻微牵拉，不拉肘关节。", website)],
        activate: [practice("低幅靠墙滑臂", "背部轻靠墙，手臂从舒服的低位缓慢上滑再放下；手背可离墙，允许肩胛随抬臂转动，不强行下压。", website, "ex-wall-angel")],
      },
      cautions: ["不模仿治疗师握腕后仰的牵拉；肩部卡痛或手麻时停止抬臂。"],
      figure: {"note": "背面显示一侧臂后表线，编号连接肩带、上臂、前臂与手背。", "panels": [{"view": "back", "path": "M102 52 L101 80 Q78 72 68 80 L61 99 L62 114 L58 129 L48 157 L43 181 L40 199 M101 117 L68 80", "markers": [{"x": 101, "y": 80, "label": "斜方肌"}, {"x": 61, "y": 99, "label": "三角肌"}, {"x": 58, "y": 129, "label": "肱骨外上髁方向"}, {"x": 48, "y": 157, "label": "前臂伸肌"}, {"x": 40, "y": 199, "label": "手背"}], "projected": false}]},
      citations: [citation("第 7 章，印刷页 179–181；臂线总述 167–168", "四条臂线的姿势观察为临床模型，不能据此诊断肩肘腕疾病。")],
    },
    {
      id: "sfal", abbr: "SFAL", name: "臂前表线", nameEn: "Superficial Front Arm Line", group: "arm",
      summary: "胸大肌与背阔肌的宽扇形连接汇向上臂，再经前臂屈肌到手掌和指腹。",
      posture: "作者用胸背组织与手臂的关系讨论肩前移；同样外观可以有多种原因。",
      movement: "涉及手臂内收及前侧、侧面的推拉，并与腕指屈曲和抓握相联系。",
      stations: ["胸骨与肋软骨的胸大肌支；胸腰筋膜与髂嵴的背阔肌支", "肱骨前侧的肌腱汇合区", "内侧肌间隔—肱骨内上髁", "前臂屈肌群—屈肌支持带", "掌侧与指腹"],
      compensations: ["留意肩前移习惯", "观察抓握时是否屏气耸肩", "比较腕屈曲与前臂支撑姿势"],
      studentNote: "握笔不必一直用最大力；写一段后松开手指，同时让前臂得到支撑。",
      postureIds: ["rounded-shoulder"],
      practice: {
        release: [shoulder()], stretch: [chest()],
        activate: [practice("轻握与松开手指", "前臂放在桌上，手腕自然，轻轻合拢手指再舒适地张开；不握到发白，也不把手指撑到极限。", website)],
      },
      cautions: ["不以球压胸部、乳房或腋窝来寻找这条线；门框伸展出现肩前夹痛就退出。"],
      figure: {"note": "胸大肌与背阔肌从不同表面汇向上臂；前图呈现胸前至手掌，背图补充背阔肌分支。", "panels": [{"view": "front", "path": "M101 83 Q80 81 63 95 L54 119 L48 141 L37 162 L28 186 L26 204", "markers": [{"x": 87, "y": 83, "label": "胸大肌"}, {"x": 54, "y": 119, "label": "上臂内侧"}, {"x": 37, "y": 162, "label": "前臂屈肌"}, {"x": 26, "y": 204, "label": "手掌与指腹"}], "projected": false}, {"view": "back", "path": "M103 160 Q82 148 74 126 L68 105", "markers": [{"x": 103, "y": 160, "label": "胸腰筋膜"}, {"x": 82, "y": 148, "label": "背阔肌"}, {"x": 68, "y": 105, "label": "向上臂汇合"}], "projected": false}]},
      citations: [citation("第 7 章，印刷页 174–175；臂线总述 167–168", "扇形起点有多种受力方向，单线图只显示学习用的代表路线。")],
    },
    {
      id: "dbal", abbr: "DBAL", name: "臂后深线", nameEn: "Deep Back Arm Line", group: "arm",
      summary: "由肩胛内缘与肩袖附近，经肱三头肌、尺骨一侧到小指；部分连接需要举臂才符合模型的走向。",
      posture: "作者将它用于理解肩胛后方支持与手臂支撑时的稳定。",
      movement: "讨论肩后、肘及小指侧的协作，不能把小指端的不适直接归因于肩部。",
      stations: ["下颈与上胸椎—菱形肌；上颈横突—肩胛提肌支", "肩胛骨内缘—冈下肌、小圆肌及肩胛下肌连接", "肱骨近端—肱三头肌（举臂时的条件性连接）", "尺骨鹰嘴—尺骨骨膜—尺骨茎突", "尺侧腕韧带—小鱼际与小指"],
      compensations: ["观察肩胛是否持续夹紧", "比较支撑时左右肩后用力", "留意抬臂时肘与躯干的协作"],
      studentNote: "久写之后先让手臂落在桌面休息；不需要滚压肩胛骨边缘才算放松。",
      postureIds: ["rounded-shoulder", "uneven-shoulder"],
      practice: {
        release: [shoulder()],
        stretch: [practice("轻抱肩打开上背", "坐稳，双手轻放对侧肩或上臂，让肘向前移动一点，感受上背舒展；不缠绕手臂或低头拉颈。", adapted("第 10 章，印刷页 256 的鹰式手臂思路"))],
        activate: [practice("无负重小幅肩外旋", "肘轻靠体侧并弯曲，前臂缓慢向外打开少许再回正；不夹肘、不转腰，也不加弹力带。", website)],
      },
      cautions: ["不做握腕悬吊牵拉、前滚翻或肩袖区深压；肩关节不稳者先评估。"],
      figure: {"note": "虚线表示深层结构在体表的投影。肩袖与肱三头肌的连接受举臂姿势影响，底图保持自然垂臂。", "panels": [{"view": "back", "path": "M100 61 L85 86 L80 104 L65 111 L60 132 L52 159 L45 181 L40 200", "markers": [{"x": 85, "y": 86, "label": "菱形肌方向"}, {"x": 80, "y": 104, "label": "肩袖方向"}, {"x": 65, "y": 111, "label": "肱三头肌"}, {"x": 52, "y": 159, "label": "尺骨侧"}, {"x": 40, "y": 200, "label": "小指侧"}], "projected": true}]},
      citations: [citation("第 7 章，印刷页 175–178、181；第 10 章，印刷页 256", "肩袖与肱三头肌段具有姿势条件；鹰式仅作为改编的动作思路。")],
    },
    {
      id: "dfal", abbr: "DFAL", name: "臂前深线", nameEn: "Deep Front Arm Line", group: "arm",
      summary: "从肋前、胸小肌和喙突，经肱二头肌与桡骨侧到拇指。这里的深层位置不等于适合自行按压。",
      posture: "作者用胸前到肩胛的关系讨论肩胛前倾和抬臂空间；外观不足以判断胸小肌短缩。",
      movement: "涉及肩肘与前臂转动的协作，以及拇指参与的抓握；上臂抬高会改变近端的连续条件。",
      stations: ["第 3–5 肋—胸小肌与胸锁筋膜", "喙突—肱二头肌短头与喙肱肌（举臂条件）", "桡骨粗隆—桡骨骨膜", "桡骨茎突—桡侧腕韧带", "舟状骨与大多角骨附近—大鱼际与拇指"],
      compensations: ["观察肩胛前倾与胸廓的关系", "比较抬手时胸廓是否先上顶", "留意长时间捏笔或握手机"],
      studentNote: "把手机抬到容易看清的位置，并轮换握持方式；拇指疲劳不证明整条线缩短。",
      postureIds: ["rounded-shoulder", "forward-head"],
      practice: {
        release: [breathe()], stretch: [chest()],
        activate: [practice("有支撑的前臂翻掌", "前臂轻放桌面，肘弯曲，缓慢在掌心朝上与朝内之间转动；手腕自然，拇指不向外硬扳。", website)],
      },
      cautions: ["不要向锁骨下、胸小肌深处或腋窝压球；不安排床沿悬臂和外力扳拇指。"],
      figure: {"note": "虚线表示深层投影：胸小肌等结构位于浅层肌肉下方。此垂臂底图无法呈现举臂时的连续条件。", "panels": [{"view": "front", "path": "M85 108 L70 78 L61 106 L52 127 L40 153 L29 180 L33 190", "markers": [{"x": 85, "y": 108, "label": "胸小肌方向"}, {"x": 70, "y": 78, "label": "喙突方向"}, {"x": 61, "y": 106, "label": "肱二头肌"}, {"x": 40, "y": 153, "label": "桡骨侧"}, {"x": 33, "y": 190, "label": "拇指侧"}], "projected": true}]},
      citations: [citation("第 7 章，印刷页 169–175", "胸小肌至肱二头肌的连接有举臂条件；胸前深层手法不属于自助练习。")],
    },
    {
      id: "ffl", abbr: "FFL", name: "前功能线", nameEn: "Front Functional Line", group: "functional",
      summary: "从一侧上臂经胸腹前方，跨耻骨到对侧内收肌的对角路线。",
      posture: "原书认为功能线与安静站姿的关系较小，更多用来讨论运动时的协作。",
      movement: "用发球、跨栏等例子说明肩与对侧腿如何配合；实际力的方向会随动作改变。",
      stations: ["肱骨胸大肌附着区", "胸大肌下部—第 5、6 肋", "腹部腱膜与腹直肌鞘外缘", "耻骨联合附近跨侧连接", "对侧长收肌—股骨粗线（本线终点）"],
      compensations: ["观察推手时是否只用肩", "比较一侧肩向对侧髋靠近的习惯"],
      studentNote: "课间可以用很轻的交替摆臂体会肩与腿的配合；这条线不用于给圆肩或骨盆前倾下结论。",
      postureIds: [],
      practice: {
        release: [breathe()], stretch: [chest()],
        activate: [practice("坐姿轻模拟划桨", "坐稳、双脚落地，一手稍向前送，另一手轻轻回收，再交换；胸廓可小幅跟随，不加阻力或快速扭腰。", adapted("第 8 章，印刷页 197 的划桨例子；网站将示例整理为练习"))],
      },
      cautions: ["不压腹股沟或内收肌深处；肩与对侧髋的关系只是运动观察，不是症状归因。"],
      figure: {"note": "胸腹前方的路线跨过耻骨附近中线，连向对侧大腿内收肌；终点在股骨。", "panels": [{"view": "front", "path": "M59 101 Q77 110 91 111 L96 143 L102 175 Q114 185 111 212", "markers": [{"x": 59, "y": 101, "label": "肱骨附着方向"}, {"x": 91, "y": 111, "label": "胸大肌下部"}, {"x": 96, "y": 143, "label": "腹部腱膜"}, {"x": 102, "y": 175, "label": "耻骨跨侧连接"}, {"x": 111, "y": 212, "label": "对侧长收肌"}], "projected": false}]},
      citations: [citation("第 8 章，印刷页 191、193、196–197", "路线为作者对动态传力的粗略模型；动作示例不等于经线训练疗效证据。")],
    },
    {
      id: "bfl", abbr: "BFL", name: "后功能线", nameEn: "Back Functional Line", group: "functional",
      summary: "一侧背阔肌经胸腰与骶部筋膜连接对侧臀部，再向大腿及膝前延续。",
      posture: "主要用于讨论运动中的肩带与对侧髋协作，不能由静态站姿判定该线失效。",
      movement: "作者以投掷的拉动和减速阶段说明后方对角连接的可能作用。",
      stations: ["肱骨背阔肌附着区—背阔肌", "胸腰筋膜—骶筋膜跨过中线", "对侧臀大肌下部—股骨后外侧", "股外侧肌—股四头肌腱—髌骨", "髌韧带—胫骨粗隆（本线终点）"],
      compensations: ["观察拉物时躯干是否过度转动", "比较摆臂与对侧迈步的节奏"],
      studentNote: "背书包或拿物时先靠近物品，再用双脚调整方向；不把肩痛简单解释为对侧臀部无力。",
      postureIds: [],
      practice: {
        release: [shoulder()],
        stretch: [practice("扶桌轻向后坐髋", "双手轻扶稳固桌面，膝微弯，臀部缓慢后移，让手臂与背侧舒展；不悬挂身体，也不压低胸口。", website)],
        activate: [practice("扶椅慢速交替迈步", "一手扶稳椅背，交替向前迈很小一步再收回，空着的手自然轻摆；保持呼吸，不刻意制造对角拉力。", website)],
      },
      cautions: ["不安排前滚翻或快速投掷；后视路径末端转向膝前，平面示意不能显示这次转面。"],
      figure: {"note": "后方路线从背阔肌跨向对侧臀部，再沿大腿转向膝前；第二张图补出膝前终段。", "panels": [{"view": "back", "path": "M68 105 Q79 138 101 164 Q117 171 125 183 L131 212 L124 243", "markers": [{"x": 68, "y": 105, "label": "背阔肌上端"}, {"x": 101, "y": 164, "label": "胸腰与骶部筋膜"}, {"x": 125, "y": 183, "label": "对侧臀大肌"}, {"x": 131, "y": 212, "label": "股外侧肌方向"}], "projected": false}, {"view": "front", "path": "M73 209 Q76 231 87 241 L87 254", "markers": [{"x": 73, "y": 209, "label": "股外侧肌"}, {"x": 87, "y": 241, "label": "髌骨"}, {"x": 87, "y": 254, "label": "胫骨粗隆"}], "projected": false}]},
      citations: [citation("第 8 章，印刷页 191–192、196–197", "资源原页码文字有不一致，本条依 PDF 203–204 减 12 记为印刷页 191–192；路线按正文重述。")],
    },
    {
      id: "ifl", abbr: "IFL", name: "同侧功能线", nameEn: "Ipsilateral Functional Line", group: "functional",
      summary: "由背阔肌外缘经侧腹、髂前上棘和缝匠肌走向同侧膝内侧，不跨到另一条腿。",
      posture: "作者在悬吊和游泳等场景中讨论它对躯干的支持，不能据此评判日常站姿。",
      movement: "用于理解同侧手臂动作与腿部支撑之间的配合；与体侧线共享部分侧腹组织。",
      stations: ["肱骨—背阔肌最外侧纤维", "第 10–12 肋外侧", "腹外斜肌后侧纤维—髂前上棘", "缝匠肌—同侧胫骨近端内侧鹅足区"],
      compensations: ["留意单侧提物时躯干侧倒", "比较单臂摆动时左右支撑的变化"],
      studentNote: "尽量轮换拿物的手，让两侧都获得休息；不必通过单杠悬吊来验证路线。",
      postureIds: [],
      practice: {
        release: [breathe()], stretch: [sideBend()],
        activate: [practice("坐姿小幅划水", "坐稳，一臂从胸口以下的舒适高度慢慢划向体侧，再返回；两边轮换，躯干不侧倒，不加负重。", adapted("第 8 章，印刷页 193 的自由泳例子；网站改为低位动作"))],
      },
      cautions: ["不安排单杠悬吊扭转或单手重负荷；不在肋骨下缘、腰侧或腹部压球。"],
      figure: {"note": "同侧路线从背阔肌外缘转向侧腹，再经缝匠肌到同侧膝内侧；前后两面展示同一条腿。侧腹用虚线投影。", "panels": [{"view": "back", "path": "M68 105 L72 129 L79 150", "markers": [{"x": 68, "y": 105, "label": "背阔肌外缘"}, {"x": 79, "y": 150, "label": "下位肋侧方"}], "projected": false}, {"view": "front", "path": "M70 127 L74 155 Q79 179 87 198 L96 237", "markers": [{"x": 70, "y": 127, "label": "腹外斜肌方向"}, {"x": 74, "y": 155, "label": "髂前上棘"}, {"x": 87, "y": 198, "label": "缝匠肌"}, {"x": 96, "y": 237, "label": "膝内侧鹅足区"}], "projected": true}]},
      citations: [citation("第 8 章，印刷页 191、193", "同侧路线来自正文；自由泳是功能例子，坐姿版本为网站改编。")],
    },
    {
      id: "dfl", abbr: "DFL", name: "前深线", nameEn: "Deep Front Line", group: "deep",
      summary: "涵盖足与腿深层、髋内侧、盆底、腰肌和膈肌，并向胸颈分支的三维模型；不能压缩成一根能被摸到的线。",
      posture: "作者将它用于讨论足弓、骨盆、脊柱、呼吸和头颈之间的支持关系。",
      movement: "涉及髋内收、髋屈曲、呼吸与动作中的稳定协作，不表示所有动作都由这条线控制。",
      stations: ["足底深层—内踝后方—小腿深后间隔", "膝后深层与关节囊—大腿内收肌间隔", "前下支：小转子—髂腰肌—腰椎", "后下支：坐骨支—盆底—骶骨前方", "腰肌与膈脚交界—膈肌", "后上支：椎前组织—深颈屈肌—枕骨基底", "中上支：心包与纵隔至咽部（层间关系待原图核对）", "前上支：胸内筋膜—舌骨周围—下颌与颞骨（含机械联系）"],
      compensations: ["观察站立时足部承重", "比较坐起与站起时髋腰协作", "留意是否长期屏气", "观察头颈位置随呼吸的变化"],
      studentNote: "复习间隙先让呼吸自然、双脚着地，再慢慢站起来。不能由呼吸浅推断腰肌、盆底或内脏有问题。",
      postureIds: ["forward-head", "desk-hip"],
      practice: {
        release: [practice("仰卧自然肋侧呼吸", "仰卧屈膝，手轻放下肋两侧，感受自然吸呼时的移动；不按压腹部，不刻意吸得很深，不把感觉解释为腰肌已松开。", adapted("第 9 章，印刷页 214 的呼吸放松思路"))],
        stretch: [practice("扶椅小步髋前舒展", "一手扶稳椅背，一脚稍后撤；骨盆自然朝前，轻移重心，到髋前微有牵拉即退回，不转膝或顶腰。", adapted("第 9 章，印刷页 212 的弓步思路"))],
        activate: [practice("扶椅低幅提膝", "扶稳椅背，交替让一脚离地少许后放回，保持呼吸；不必提到髋高，也不后仰。", website)],
      },
      cautions: ["不进行腹部腰肌深压、盆底内诊、颈前按压或任何体内操作。上段三支是分析性分区，不能由图推断疾病或情绪。"],
      figure: {"note": "虚线是深层路线投影，浅层底图无法展示盆底、膈肌和纵隔的实际深度。这里只标主要方向，完整分支见车站表。", "panels": [{"view": "front", "path": "M96 331 L94 290 L95 248 L96 207 L101 176 L99 144 L101 116 M101 176 L112 159 L108 137 L101 116 M101 116 L96 93 L99 70 L101 53 M101 116 L110 94 L107 71 L110 52", "markers": [{"x": 96, "y": 331, "label": "足与小腿深层"}, {"x": 96, "y": 207, "label": "大腿内侧"}, {"x": 101, "y": 176, "label": "盆底方向"}, {"x": 99, "y": 144, "label": "髂腰肌方向"}, {"x": 101, "y": 116, "label": "膈肌方向"}, {"x": 101, "y": 53, "label": "深颈与舌骨方向"}], "projected": true}]},
      citations: [citation("第 9 章，印刷页 198–224", "上下分支依据正文重述；上段层间关系及图表 OCR 不完整，需核对原图；不把器官或情绪问题列为本线诊断。")],
    },
  ].map((line) => ({
    ...line,
    studentNote: line.studentNote,
    postureIds: ({ sbl: ["forward-head", "desk-hip"], sfl: ["forward-head", "rounded-shoulder", "desk-hip"], ll: ["uneven-shoulder"], sl: ["uneven-shoulder"], sfal: ["rounded-shoulder"], dfal: ["rounded-shoulder"], dfl: ["desk-hip"] })[line.id] || [],
    cautions: [...line.cautions, stop],
    citations: [
      ...line.citations,
      citation("第 10 章，印刷页 227、229", "仅支持慢速、多角度练习的一般教学原则；网站动作选择及 30–60 秒、1–2 组剂量不是本书统一规定，也不是经线特异疗效证据。"),
    ],
    confidence: "需看原图核对",
  }));

  const lineById = (id) => lines.find((line) => line.id === id);
  // 仅作学习入口关联；没有关联的体态返回空数组。
  const linesForPosture = (postureId) => lines.filter((line) => line.postureIds.includes(postureId));

  __M["data/lines"] = { lineGroups, lines, lineById, linesForPosture };
})();
