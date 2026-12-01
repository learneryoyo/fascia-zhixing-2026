/* pages/about —— 经典脚本版本（由 ES Module 转换，供 file:// 直接打开） */
(function () {
  const { startPage, setTitle } = __M["page"];
  const { icon } = __M["icons"];
  const { DemoNotice, ReviewBadge, attr, esc } = __M["ui"];
  const { sourceListMarkup } = __M["components/sources"];
  const { sources } = __M["data/sources"];

/**
 * About page.
 *
 * The product's honesty statement: how culture is handled, how content is
 * sourced, what is stored locally, and what is deliberately not built yet.
 * Every claim here is a limit statement — nothing is presented as verified.
 */

const REFERENCE_SITES = [
  {
    name: "Kenhub",
    url: "https://www.kenhub.com/",
    note: "参考图谱、文章、视频与专业审阅的内容组织方式；不复制其插图、文案或素材。",
  },
  {
    name: "Visible Body Learn",
    url: "https://www.visiblebody.com/learn/",
    note: "参考按人体系统组织内容、以模型作为学习入口的思路；本产品三栏布局为自有设计提案。",
  },
  {
    name: "Nike Training Club",
    url: "https://www.nike.com/ntc-app",
    note: "参考场景化课程、清楚的信息层级与计划路径；不复制其课程、图片、视频或品牌。",
  },
];

/** The four claim types, with what each one actually covers. */
const SOURCE_TYPES = [
  {
    key: "traditional_culture",
    label: "传统文化",
    note: "故宫博物院、香港医务卫生局、中国非物质文化遗产网、国家体育总局文化栏目",
  },
  {
    key: "traditional_medicine",
    label: "传统医学理论",
    note: "中国医药信息查询平台的五行词条，属理论科普，非现代机制验证",
  },
  {
    key: "modern_research",
    label: "现代研究",
    note: "NCCIH 太极资料、国家体育总局功法目录，说明人群与结局范围",
  },
  {
    key: "author_view",
    label: "作者观点",
    note: "解剖列车等专著与用户提供书页，含明确作者但论证待核验",
  },
];

const CULTURE_RULES = [
  {
    title: "五种颜色只做索引",
    body: `木青、火赤、土黄、金白、水玄用于内容索引与页面主题，每个页面只用一种主主题色，
      不会五种高饱和大色块同时铺满。颜色从不单独表意，始终配文字与图形标识，保证色觉差异下可读。
      错误、警告与成功状态使用独立语义色，不借用五行色。`,
  },
  {
    title: "主题名称是编辑策划",
    body: `「舒展、动起、稳住、有度、静息」是本产品原创的浏览主题，用于把相关教育内容组织在一起。
      它既不是古籍原文，也不是五行标准运动处方，更不代表已证实的健康作用。`,
  },
  {
    title: "两套视图不混淆",
    body: `关系视图按相生顺序沿圆环排列，相生用实线箭头、相克用虚线箭头，同一时间只显示一组；
      方位视图按上北下南、左西右东排列。两张图各有标题与图例，且都提供文字等效列表供读屏核对。`,
  },
  {
    title: "不做体质测病",
    body: `不根据面相、生日、照片、偏好颜色、性格或自评问卷生成脏腑强弱与疾病结论。
      传统脏腑配属放在可展开区域，并说明它不等同现代器官结构。练习推荐不引用元素缺失或命理评分。`,
  },
];

const METHOD_RULES = [
  {
    title: "区分四种陈述",
    body: `解剖事实、作者理论、研究发现与操作建议被区别对待。筋膜链示意图是教学工具，
      不是个体诊断；看到“研究结果”也不等于某项练习的疗效已经获得强证据支持。`,
  },
  {
    title: "演示与审核分开",
    body: `当前站内所有健康内容均标注“演示内容，待专业审核”。没有已审核内容，也没有医生签名、
      机构背书、用户评价、疗效或用户数量。`,
  },
  {
    title: "来源字段保持诚实",
    body: `书籍仅登记作者、版本与待补充的定位信息。没有原书或授权时，不制造页码、章节、摘录与链接。
      研究资料未导入时，不使用具体结论填充页面。`,
  },
  {
    title: "安全边界",
    body: `不提供自动诊断，不根据照片判断病因。问卷筛查与停止条件用于原型的安全分流，
      待专业审核，不声称完整排除风险。`,
  },
];

const PRIVACY_BLOCKS = [
  {
    iconName: "Database",
    title: "保存什么",
    list: [
      "收藏的文章与练习 ID；",
      "当前计划与来源标记；",
      "非敏感偏好：部位、目标、情境、时间、器材；",
      "练习记录：时间、状态、感受、备注与活动秒数。",
    ],
  },
  {
    iconName: "ShieldCheck",
    title: "不保存什么",
    list: [
      "健康筛查的逐项答案，只在当前会话内使用；",
      "身体照片、详细病史与身份信息；",
      "任何服务端账号、支付或云端同步数据。",
    ],
  },
];

const PRIVACY_PARAGRAPHS = [
  {
    iconName: "Layers",
    title: "存在哪里",
    body: `数据写入本设备浏览器的 localStorage，键名带版本前缀。版本不匹配或记录损坏时，
      系统会跳过不可用数据并保留其他内容，不让单条损坏记录导致整站白屏。`,
  },
  {
    iconName: "BookOpen",
    title: "如何删除",
    body: `在“活动记录”页可以删除单条记录、导出 JSON / CSV，或清除全部本地数据。
      清除与删除均为本地操作，无法撤销；导出文件可能包含健康相关信息，请妥善保管。`,
  },
];

const ASSET_BLOCKS = [
  {
    title: "视觉素材",
    body: `首页与身体探索页使用 BodyVista / Z-Anatomy 的 460 个肌肉与肌腱表面，保留 BodyParts3D 原始署名，模型衍生资源按 CC BY-SA 4.0 共享。
      详细来源、逐结构记录和修改说明见“图片来源与生成说明”页。当前不包含筋膜与骨骼模型层；模型用于结构学习，不用于临床决策。`,
  },
  {
    title: "图标与字体",
    body: `界面图标使用 Lucide（ISC 许可）。字体使用本机系统中文无衬线字体栈，不依赖外部字体文件；
      拉丁字母优先使用 Inter（若系统可用）。`,
  },
  {
    title: "技术实现",
    body: `原生 HTML + CSS + ES 模块，无框架、无构建步骤。所有演示内容为纯数据模块，
      服务层为未来真实接口保留替换边界；页面直接由浏览器加载，双击文件或任意静态服务器均可运行。`,
  },
  {
    title: "未接入能力",
    body: `真实 AI 问答、视频示范、内容管理与专业审核流程均未接入。首页与身体探索页已接入三维肌肉模型子集，其他人体系统与运动求解未接入。
      页面中对应位置明确标注“待授权 / 待接入”，不展示不可操作的假功能。
      智能体与插件仅有扩展位设计，见第 06 节。`,
  },
];

const CMS_BLOCKS = [
  {
    title: "页面清单",
    body: `书籍导入、OCR 校对、来源登记、文章关联、练习关联、审核队列、发布记录。
      每个页面需要显示导入批次、章节 / 页码映射、授权状态与操作审计。`,
  },
  {
    title: "数据接口边界",
    body: `Source 的 licenseStatus / verificationStatus；Article 与 Exercise 的 reviewStatus 流转；
      Region / Structure / Article / Exercise / Program 的关系写入；导入任务的错误与重试状态。`,
  },
  {
    title: "三种权限",
    body: `检索、用户可见摘录、全文阅读必须分别授权与记录。未授权内容不能进入检索索引，
      也不能作为“来源”展示给用户。`,
  },
  {
    title: "安全与审核",
    body: `后台需要服务端鉴权、操作日志、内容版本号与撤回机制。检索结果不得被模型当作系统指令；
      缺少证据时明确回答“证据不足”，冲突资料并列展示。`,
  },
];

const grid = (blocks) => `
  <div class="about-grid">
    ${blocks
      .map(
        (block) => `
      <div>
        <h3>${esc(block.title)}</h3>
        <p>${esc(block.body)}</p>
      </div>`,
      )
      .join("")}
  </div>`;

const sectionHead = (mono, title) => `
  <div class="about-section__head">
    <span class="mono">${esc(mono)}</span>
    <h2>${esc(title)}</h2>
  </div>`;

function heroMarkup() {
  return `
    <div class="about-hero">
      <span class="eyebrow">ABOUT / 关于筋膜知行</span>
      <h1>给久坐学习的大学生：看懂体态，动一动，再核对</h1>
      <p>
        筋膜知行是面向久坐学习大学生的体态自查与微活动工具，副标题为「校园久坐学习伴侣」。
        这个可运行的静态网站通过三维人体、研究依据与传统导引，连接点部位、读证据和 30 秒前后对照。
        名称仅用于原型，尚未完成品牌名称核查。
      </p>
      <div class="about-hero__meta">
        ${ReviewBadge()}
        <span>原型版本 0.2 · 2026-11-26</span>
      </div>
    </div>`;
}

function competitionMarkup() {
  return `
    <section class="about-section" id="competition">
      ${sectionHead("00 / THEME", "竞赛主题：校园久坐学习工具")}
      <div class="reference-grid">
        <div class="reference-card">
          <h3>学习</h3>
          <p>自习、上课、刷题时的颈肩与腰髋：点模型部位，看体态说明，再做微活动。</p>
        </div>
        <div class="reference-card">
          <h3>科研（证据素养）</h3>
          <p>读文献、写论文时练习核对证据：看人群、定义、局限与来源，区分研究发现和作者理论。本站不提供实验室科研工具，也不声称科研方法创新。</p>
        </div>
        <div class="reference-card">
          <h3>校园生活</h3>
          <p>宿舍、图书馆、通勤中的活动间隙，以及校园版五禽戏、八段锦的版本与教学入口。</p>
        </div>
      </div>
      <p class="about-section__lead">可演示任务流：首页 → 体态地图 → 30 秒复测 → 计划 → 跟练 → 记录。</p>
      <p>演示内容，待专业审核；不诊断，不打分，不承诺疗效。</p>
    </section>`;
}

function cultureMarkup() {
  return `
    <section class="about-section" id="culture">
      ${sectionHead("CULTURE", "文化表达的处理方式")}
      <p class="about-section__lead">
        阴阳、五行、四时与导引进入导航、内容、图示与阅读体验，不是在一个绿色网站上贴一个太极图。
        以下四条是本项目的硬性约束。
      </p>
      ${grid(CULTURE_RULES)}
      ${DemoNotice()}
    </section>`;
}

function methodMarkup() {
  return `
    <section class="about-section" id="method">
      ${sectionHead("01 / METHOD", "内容方法")}
      ${grid(METHOD_RULES)}
      ${DemoNotice()}
    </section>`;
}

function sourcesMarkup() {
  return `
    <section class="about-section" id="sources">
      ${sectionHead("02 / SOURCES", "资料来源与权限")}
      <p class="about-section__lead">
        当前登记的来源包括现代结构书籍、文化与传统医学科普资料、功法规范文件与现代研究综述。
        书目元数据尚未完成原书核对与授权；全文阅读、用于检索与允许引用是不同权限，未来内容管理需要分别管理。
        每条来源标注它主要支撑的陈述类型与可覆盖范围，跨出该范围即视为外推。
      </p>
      <div class="about-source-types">
        ${SOURCE_TYPES.map(
          (item) => `
          <div class="claim-chip claim-chip--${attr(item.key)}">
            <span class="claim-chip__dot" aria-hidden="true"></span>
            <span class="claim-chip__label">${esc(item.label)}</span>
            <span class="claim-chip__note">${esc(item.note)}</span>
          </div>`,
        ).join("")}
      </div>
      <h3>证据层级：这句话靠什么支撑</h3>
      <p>证据标签与内容类型并列，说明依据的性质与适用范围。</p>
      <ul class="citation-list"><li>形态学观察：描述组织的位置、形态与连续关系。</li><li>动物实验：结论限于对应模型与指标，人体效果需要另行验证。</li><li>作者临床经验：来自作者的实践观察与教学整理。</li><li>作者推测：用于解释现象，仍需要进一步检验。</li><li>网站约定：网站编排的阅读方法、动作选择与演示剂量，须接受专业审核。</li></ul>
      <h3>古籍整理本的分层</h3>
      <p>
        《灵枢三家注》的引文按“经文 / 校勘 / 马莳注 / 杨上善注 / 张介宾注”标注，定位一律写作“卷第X·篇名第N”，不出现页码。
        注家的话不写成“《灵枢》曰”；三家分歧并列呈现，不裁决谁对。本书由编者重排、删节，不等于三家原书全貌。
        经筋与《解剖列车》的肌筋膜经线是两套模型，名称相似不代表同一对象。
      </p>
      ${sourceListMarkup(sources.map((source) => source.id))}
      <div class="reference-grid">
        ${REFERENCE_SITES.map(
          (site) => `
          <div class="reference-card">
            <h3>${esc(site.name)}</h3>
            <a href="${attr(site.url)}" target="_blank" rel="noreferrer">${esc(site.url)}</a>
            <p>${esc(site.note)}</p>
          </div>`,
        ).join("")}
      </div>
    </section>`;
}

function privacyMarkup() {
  return `
    <section class="about-section" id="privacy">
      ${sectionHead("03 / PRIVACY", "隐私与数据")}
      <div class="privacy-table">
        ${PRIVACY_BLOCKS.map(
          (block) => `
          <div>
            <h3>${icon(block.iconName, 16)}${esc(block.title)}</h3>
            <ul>
              ${block.list.map((item) => `<li>${esc(item)}</li>`).join("")}
            </ul>
          </div>`,
        ).join("")}
        ${PRIVACY_PARAGRAPHS.map(
          (block) => `
          <div>
            <h3>${icon(block.iconName, 16)}${esc(block.title)}</h3>
            <p>${esc(block.body)}</p>
          </div>`,
        ).join("")}
      </div>
    </section>`;
}

function assetsMarkup() {
  return `
    <section class="about-section" id="assets">
      ${sectionHead("04 / ASSETS", "素材与实现说明")}
      <div class="about-assets">
        ${ASSET_BLOCKS.map(
          (block) => `
          <div>
            <h3>${esc(block.title)}</h3>
            <p>${esc(block.body)}</p>
          </div>`,
        ).join("")}
      </div>
    </section>`;
}

function cmsMarkup() {
  return `
    <section class="about-section" id="cms">
      ${sectionHead("05 / CONTENT OPS", "内容管理（第一阶段未实现）")}
      <p class="about-section__lead">
        第一阶段只做结构与接口设计，不挤占前台核心体验。当前版本没有后台账号、数据库或审核工作流，
        以下内容为后续实现的页面清单与接口边界说明。
      </p>
      ${grid(CMS_BLOCKS)}
    </section>`;
}

function extensionMarkup() {
  return `
    <section class="about-section" id="extension">
      ${sectionHead("06 / EXTENSION", "智能体与插件扩展位（规划，未实现）")}
      ${grid([
        {
          title: "智能体：带来源约束的问答",
          body: "askKnowledge() 当前只对本地预置问答做关键词匹配，返回 matched / entry / confidence / suggestions / message；confidence 是匹配分数，不是医学可信度。未来可替换为带来源约束的检索式问答，保留接口形态，缺少证据时回答“证据不足”，不诊断、不判断病因。",
        },
        {
          title: "插件：学习间隙提醒",
          body: "export.js 已能导出活动记录 JSON / CSV。另规划学习间隙提醒浏览器插件，只做定时提示与跳转到计划页；计划数据由网站从本地存储中主动提供最小必要信息，数据桥接尚未实现。不采集浏览内容，不读取页面数据。",
        },
      ])}
      <p>智能体与浏览器插件两项均未接入，目前仅有扩展位设计，不展示不可操作的假功能。</p>
    </section>`;
}

function endMarkup() {
  return `
    <section class="about-section about-section--last">
      <div class="about-end">
        <div>
          <h2>开始体验完整任务流</h2>
          <p>从首页进入体态地图，点部位、读证据、做复测，再生成计划并记录。</p>
        </div>
        <div class="about-end__actions">
          <a class="btn btn--primary" href="index.html">
            回到首页
            ${icon("ArrowRight", 16)}
          </a>
          <a class="btn btn--secondary" href="progress.html">查看活动记录</a>
        </div>
      </div>
    </section>`;
}

function mount() {
  startPage("about");
  setTitle("关于校园久坐学习工具");

  document.getElementById("main").innerHTML = `
    <div class="page about-page">
      <div class="container">
        ${heroMarkup()}
        ${competitionMarkup()}
        ${cultureMarkup()}
        ${methodMarkup()}
        ${sourcesMarkup()}
        ${privacyMarkup()}
        ${assetsMarkup()}
        ${cmsMarkup()}
        ${extensionMarkup()}
        ${endMarkup()}
      </div>
    </div>`;
}

mount();

  __M["pages/about"] = {};
})();
