// Dependency-free regression checks; the DOM stub checks logic, not layout.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const files = (dir) => fs.readdirSync(path.join(root, dir), { withFileTypes: true })
  .flatMap((entry) => entry.isDirectory() ? files(`${dir}/${entry.name}`) : [`${dir}/${entry.name}`]);
for (const file of files('assets/js')) new vm.Script(read(file), { filename: file });

class Host {
  constructor() { this.events = {}; this.children = new Map(); this.writes = 0; this.dataset = {}; this.classList = { toggle() {} }; }
  set innerHTML(value) { this.markup = value; this.writes++; }
  get innerHTML() { return this.markup || ''; }
  querySelector(selector) {
    if (!this.children.has(selector)) this.children.set(selector, new Host());
    return this.children.get(selector);
  }
  querySelectorAll() { return []; }
  closest(selector) { return this.querySelector(selector); }
  addEventListener(type, handler) { (this.events[type] ||= new Set()).add(handler); }
  removeEventListener(type, handler) { this.events[type]?.delete(handler); }
  setAttribute() {}
  contains(node) { return node?.owner === this; }
  dispatch(type, target, key) {
    for (const handler of [...(this.events[type] || [])]) {
      handler({ target, key, preventDefault() {}, stopPropagation() {} });
    }
  }
}
const main = new Host();
const context = vm.createContext({
  __M: {}, console, URLSearchParams,
  document: { getElementById: () => main },
  window: {},
});
const load = (file) => vm.runInContext(read(file), context, { filename: file });
// 首页现在只加载自己真正用到的模块，整套内容库不再跟着首屏一起下载。
// 下面的断言要校验全部内容数据，所以在这里显式列出，不再依赖 index.html 的脚本清单——
// 否则精简首页会把测试一起拆掉。
const CONTENT = [
  "assets/js/data/regions.js",
  "assets/js/data/structures.js",
  "assets/js/data/posture-atlas.js",
  'assets/js/components/culture-media.js',
  'assets/js/components/exercise-figure.js',
  'assets/js/services/search.js',
  'assets/js/components/cards.js',
  'assets/js/data/culture.js',
  'assets/js/components/wuxing-diagram.js',
  'assets/js/data/articles.js',
  'assets/js/data/exercises.js',
  'assets/js/data/programs.js',
  'assets/js/data/qa.js',
  'assets/js/data/sources.js',
  'assets/js/components/sources.js',
  'assets/js/data/lines.js',
  'assets/js/data/jingjin.js',
  'assets/js/data/commentary-cases.js',
  'assets/js/data/posture.js',
  'assets/js/components/classic-quote.js',
  'assets/js/data/index.js',
  'assets/js/services/storage.js',
  'assets/js/services/timer.js',
  'assets/js/components/retest.js',
];
const scripts = [...read('index.html').matchAll(/<script src="([^"]+)"/g)].map((match) => match[1]);
for (const file of [...new Set([...scripts, ...CONTENT])]) {
  if (['assets/js/boot.js', 'assets/js/shell.js', 'assets/js/page.js', 'assets/js/pages/home.js'].includes(file)) continue;
  load(file);
}
context.__M.page = { startPage() {}, setTitle() {} };
load('assets/js/data/yingwei.js');
load('assets/js/pages/home.js');

// 首页现在是“一个模型宿主 + 三个入口”：整页只写一次，画布不随交互重建
// （重建会销毁 WebGL 会话）。重复重绘的检查改由体态页的右栏承担。
function nodeFor(owner, dataset) {
  return { owner, dataset, closest(selector) {
    return (selector.includes('data-wuxing') && dataset.wuxing) ||
      (selector.includes('data-region') && dataset.region) ? this : null;
  } };
}
assert.equal(main.writes, 1, 'home paints the page once');
const homeMarkup = main.innerHTML;
// 面板组件输出的是无值的 data-panel（<article data-panel data-depth=...>），
// 所以按属性名边界计数，别再要求等号。
assert.equal((homeMarkup.match(/data-panel(?=[\s>=])/g) || []).length, 9, 'homepage shows nine comic panels');
assert.ok(homeMarkup.includes('master-cross-section.webp'), 'homepage shows skin structure');
assert.ok(homeMarkup.includes('data-depth-gauge'), 'homepage has linked depth gauge');
assert.ok(!homeMarkup.includes('data-body-slot'), 'homepage uses comic rather than muscle model');
assert.ok(!homeMarkup.includes('data-retest-root'), 'retest remains on posture page');
assert.equal((homeMarkup.match(/class="home-door"/g) || []).length, 3);
assert.ok(homeMarkup.includes('id="quick"'), 'reminder quick link remains reachable');

// The SVG can be replaced during activation; focus follows the replacement.
const focusHost = new Host();
let focused = false;
let selected = '';
focusHost.querySelectorAll = () => [{ dataset: { wuxing: 'mu' }, focus() { focused = true; } }];
const teardown = context.__M['components/wuxing-diagram'].bindWuxingDiagram(focusHost, (id) => { selected = id; });
focusHost.dispatch('keydown', nodeFor(focusHost, { wuxing: 'mu' }), 'Enter');
assert.equal(selected, 'mu');
assert.equal(focused, true);
teardown();
assert.equal(focusHost.events.click.size, 0);

const { articles, sources, practiceVersions } = context.__M['data/index'];
const sampleExercise = context.__M['data/exercises'].exerciseById('ex-neck-nod');
const figures = context.__M['components/exercise-figure'];
assert.ok(figures.exerciseFigureMarkup({ exercise: sampleExercise }).includes('data-source="ai-generated"'));
assert.ok(figures.exerciseFigureMarkup({ exercise: sampleExercise, preferPhoto: false }).includes('<svg'));
assert.ok(context.__M['components/cards'].exerciseCardMarkup(sampleExercise).includes('AI 姿势参考'));
for (const id of ['ex-neck-nod', 'ex-doorway-chest', 'ex-hip-hinge', 'ex-shoulder-roll', 'ex-thoracic-rotation', 'ex-cat-cow', 'ex-wall-angel', 'ex-hip-90-90', 'ex-side-lying-leg']) {
  const exercise = context.__M['data/exercises'].exerciseById(id);
  assert.ok(exercise.referenceImage, `${id} has a pose reference`);
  for (const file of [exercise.referenceImage.src, exercise.referenceImage.small]) assert.ok(fs.existsSync(path.join(root, file)), file);
}
assert.equal(new Set(articles.map((item) => item.id)).size, articles.length);
assert.equal(new Set(sources.map((item) => item.id)).size, sources.length);
for (const article of articles) {
  assert.ok(article.sections.length);
  for (const id of article.sourceIds) assert.ok(sources.some((source) => source.id === id), `missing ${id}`);
}
for (const id of ['art-wuxing-reading', 'art-solar-terms-reading', 'art-daoyin-versions', 'art-jingjin-reading', 'art-yitong-weishu', 'art-three-commentaries']) {
  assert.ok(articles.some((item) => item.id === id));
}
for (const item of practiceVersions.slice(0, 3)) assert.ok(item.teachingUrl.startsWith('https://www.chqa.org.cn/'));
const result = context.__M['services/search'].searchArticles(articles, '节气', { cultureTag: 'seasons' });
assert.equal(result.hasFilters, true);
assert.ok(result.items.some((item) => item.id === 'art-solar-terms-reading'));
const cards = context.__M['components/cards'];
assert.ok(cards.articleRowMarkup(articles.find((item) => item.id === 'art-solar-terms-reading')).includes('来源页已核对'));
assert.ok(cards.articleRowMarkup(articles.find((item) => item.id === 'art-wuxing-reading')).includes('来源待核验'));

// ---------- 古籍数据完整性 ----------
const { jingjinLines, commentaryCases } = context.__M['data/index'];
const { classicLayers } = context.__M['data/sources'];
const layerKeys = new Set(classicLayers.map((layer) => layer.key));
const locatorPattern = /^卷第[一二三四五六七八九十]+·[^页]+第[一二三四五六七八九十]+/;
assert.ok(sources.some((source) => source.id === 'src-lingshu-sanjiazhu'), 'Lingshu source registered');
assert.equal(jingjinLines.length, 12, 'twelve sinew meridians');
assert.equal(new Set(jingjinLines.map((line) => line.id)).size, jingjinLines.length);
for (const line of jingjinLines) {
  assert.ok(line.knots.length && line.symptoms && line.name);
  assert.ok(Array.isArray(line.postureIds));
  assert.ok(line.lineRelation.includes('不同的模型'));
  for (const citation of line.citations) {
    assert.ok(sources.some((source) => source.id === citation.sourceId), `missing citation source ${citation.sourceId}`);
  }
  for (const quote of line.quotes) {
    assert.ok(layerKeys.has(quote.layer), `${line.id} quote layer ${quote.layer}`);
    assert.match(quote.locator, locatorPattern, `${line.id} locator`);
    assert.ok(!quote.locator.includes('页'), `${line.id} locator must not use pages`);
    assert.ok(quote.text.length > 0);
  }
}
for (const item of commentaryCases) {
  assert.ok(item.publishAs && item.forbidAs);
  assert.ok(['同证异说', '异证异说', '传抄讹误', '文本阙失'].includes(item.relation));
  const fields = [item.classic, ...(item.collations || []), item.mazhi, item.yangshangshan, item.zhangjiebin].filter(Boolean);
  assert.ok(fields.length >= 2, `${item.id} has at least two layers`);
  for (const field of fields) {
    assert.match(field.locator, locatorPattern, `${item.id} layer locator`);
    assert.ok(!field.locator.includes('页'));
  }
}
for (const id of ['art-jingjin-reading', 'art-yitong-weishu', 'art-three-commentaries']) {
  const article = articles.find((item) => item.id === id);
  assert.ok(article.sourceIds.includes('src-lingshu-sanjiazhu'));
  assert.equal(article.reviewStatus, 'demo_pending_review');
  assert.ok(article.cultureTags.includes('jingjin'));
}

// 禁用词：经筋、三家注、新增文章与问答里不得出现操作性表述。
const newText = JSON.stringify([
  jingjinLines,
  commentaryCases,
  articles.filter((item) => ['art-jingjin-reading', 'art-yitong-weishu', 'art-three-commentaries'].includes(item.id)),
  context.__M['data/qa'].qaEntries.filter((item) => item.id.startsWith('qa-jingjin') || item.id.startsWith('qa-yitong') || item.id.startsWith('qa-shidong') || item.id.startsWith('qa-three') || item.id.startsWith('qa-yingwei')),
]);
const bannedPatterns = [/进针/, /留针/, /扎入/, /刺入/, /烧针/, /放血操作/, /深度\s*\d/, /角度\s*\d/, /次数\s*\d/];
for (const pattern of bannedPatterns) assert.ok(!pattern.test(newText), `banned operation wording ${pattern}`);

// 说法核查：id 唯一、结论标签在既有集合内。
const postureData = context.__M['data/posture'];
assert.equal(new Set(postureData.fasciaMyths.map((item) => item.id)).size, postureData.fasciaMyths.length);
const verdictLabels = new Set(['明确警告', '过度简化', '证据不足', '科学边界']);
for (const item of postureData.fasciaMyths) assert.ok(verdictLabels.has(item.verdictLabel), item.id);

// ---------- 存储 ----------
const storage = context.__M['services/storage'];
const { viewedService } = storage;
const beforeCount = viewedService.count();
assert.equal(viewedService.mark('check-unique'), true);
assert.equal(viewedService.mark('check-unique'), false);
assert.equal(viewedService.count(), beforeCount + 1);
storage.clearAllUserData();
storage.__testing.memoryStorage.setItem(storage.KEYS.viewedPostures, JSON.stringify({ version: 1, data: 42 }));
assert.equal(viewedService.get().length, 0, 'corrupted viewed list falls back to empty');

// 受限存储：localStorage 读取抛错时仍能工作。
Object.defineProperty(context.window, 'localStorage', { get() { throw new Error('blocked'); } });
assert.equal(storage.getStorage(), storage.__testing.memoryStorage);
assert.equal(viewedService.mark('restricted-ok'), true);
assert.equal(viewedService.has('restricted-ok'), true);

// 倒计时：暂停后不累计，结束后不再增长。
const timer = context.__M['services/timer'];
let state = timer.startTimer(timer.createTimer(), 1000);
state = timer.pauseTimer(state, 4000);
assert.equal(state.accumulatedMs, 3000);
state = timer.resumeTimer(state, 10000);
assert.equal(timer.elapsedMs(state, 12000), 5000);
state = timer.finishTimer(state, 12000);
assert.equal(state.accumulatedMs, 5000);
assert.equal(timer.elapsedMs(state, 99999), 5000);
assert.equal(timer.formatDuration(30), '0:30');

// 五十营换算：基准数字必须能被读者独立复算。
const yingwei = context.__M['data/yingwei'];
let calc = yingwei.fiftyYing({ mode: 'breaths', value: 270 });
assert.equal(calc.weeks, 1);
assert.equal(calc.ke, 2);
assert.equal(calc.chi, 162);
calc = yingwei.fiftyYing({ mode: 'breaths', value: 13500 });
assert.equal(calc.weeks, 50);
assert.equal(calc.ke, 100);
assert.equal(calc.chi, 8100);
calc = yingwei.fiftyYing({ mode: 'weeks', value: 50 });
assert.equal(calc.breaths, 13500);
assert.equal(calc.ke, 100);
assert.equal(yingwei.fiftyYing({ mode: 'breaths', value: 0 }).ok, false);

load('assets/js/pages/culture.js');
assert.ok(main.innerHTML.includes('art-wuxing-reading'));
assert.ok(main.innerHTML.includes('art-solar-terms-reading'));
assert.ok(main.innerHTML.includes('经筋专题'));

// Bootstrap each changed page from its own script list, with no leaked modules.
for (const html of ['index.html', 'posture.html', 'culture.html', 'culture-wuxing.html', 'culture-jingjin.html', 'culture-yingwei.html', 'culture-maps.html']) {
  const pageMain = new Host();
  const fresh = vm.createContext({ __M: {}, console, URLSearchParams, window: {}, document: {
    getElementById: () => pageMain,
    querySelector: (selector) => pageMain.querySelector(selector),
    querySelectorAll: () => [], activeElement: null,
  } });
  fresh.__M.page = { startPage() {}, setTitle() {}, query() { return null; } };
  for (const match of read(html).matchAll(/<script src="([^"]+)"/g)) {
    const file = match[1];
    if (['assets/js/boot.js', 'assets/js/shell.js', 'assets/js/page.js'].includes(file)) continue;
    vm.runInContext(read(file), fresh, { filename: file });
  }
  if (!['culture-jingjin.html', 'culture-yingwei.html', 'posture.html', 'culture-maps.html'].includes(html)) {
    const pageImages = html === 'culture-wuxing.html' ? pageMain.querySelector('[data-stage-photo]').innerHTML : pageMain.innerHTML;
    assert.ok(pageImages.includes('<img'), `${html} renders local photographs`);
  }
  if (html === 'posture.html') {
    assert.equal((pageMain.innerHTML.match(/data-workbench-map/g) || []).length, 1);
    assert.ok(!pageMain.innerHTML.includes('data-stage-map'), 'merged page has no second model host');
    assert.equal((pageMain.innerHTML.match(/data-step="/g) || []).length, 5);
    assert.ok(pageMain.innerHTML.includes('data-knowledge-root'));
    assert.ok(pageMain.innerHTML.includes('library.html'));
  }
  if (html === 'culture-wuxing.html') {
    const host = pageMain.querySelector('[data-diagram]');
    host.dispatch('click', nodeFor(host, { wuxing: 'shui' }));
    const panel = pageMain.querySelector('[data-panel]');
    assert.equal(panel.dataset.element, 'shui');
    assert.ok(pageMain.querySelector('[data-stage-photo]').innerHTML.includes('wuxing-shui.webp'));
  }
  if (html === 'culture-jingjin.html') {
    const markup = pageMain.querySelector('[data-jj-detail]').innerHTML;
    assert.ok(markup.includes('足太阳之筋') || markup.includes('经筋'), 'jingjin detail renders');
    assert.ok(pageMain.innerHTML.includes('两者是不同的模型，名称相似不代表同一对象'));
    assert.ok(pageMain.innerHTML.includes('已核验'));
    assert.ok(!/第\s*\d+\s*页/.test(pageMain.innerHTML), 'no page-number locators');
    for (const pattern of bannedPatterns) {
      assert.ok(!pattern.test(pageMain.innerHTML), `rendered jingjin page has banned wording ${pattern}`);
    }
  }
  if (html === 'culture-yingwei.html') {
    assert.ok(pageMain.innerHTML.includes('五十营换算器'));
    assert.ok(pageMain.innerHTML.includes('一周十六丈二尺'));
    assert.ok(pageMain.innerHTML.includes('不支持十二经配十二时辰'));
  }
  if (html === 'culture-maps.html') {
    const maps = pageMain.innerHTML;
    assert.ok(maps.includes('经筋') && maps.includes('肌筋膜经线') && maps.includes('经络'), 'maps page renders three models');
    assert.ok(maps.includes('高度重合') && maps.includes('部分重合') && maps.includes('有些牵强'), 'three correspondence tiers');
    assert.ok(maps.includes('页码待核对'), 'appendix page numbers stay unverified');
    assert.ok(maps.includes('形态上相似，作者以此提出筋膜解释。'), 'publishable wording present');
    assert.ok(!/第\s*\d+\s*页/.test(maps), 'maps page has no page-number locators');
  }
}
console.log('PASS: JS syntax, single-paint comic home page, depth gauge, keyboard focus, data references, culture search, restricted storage, culture hub rendering.');
console.log('PASS: five independent HTML bootstraps and selected-element photograph updates.');
console.log('PASS: jingjin data integrity, classic locator format, banned operation wording, viewed-posture storage and timer.');
console.log('DOM stub only: browser layout, touch and animation feel still require visual verification.');

const quick = context.__M['services/quickSession'];
assert.equal(quick.buildQuickSession(1, 'shoulder-neck').totalSeconds, 195);
assert.equal(quick.buildQuickSession(5, 'hip').totalSeconds, 450);
assert.equal(quick.buildQuickSession(3, 'missing').exercises.length, 0);
const mock = [60, 90, 20].map((n,i)=>({id:String(i),regionIds:['hip'],equipment:['无器械'],steps:[{seconds:n}]}));
const packed = quick.buildQuickSession(2, 'hip', mock);
assert.equal(packed.totalSeconds, 60, 'stop instead of truncating or skipping an oversized action');
assert.equal(packed.exercises.length, 1);
assert.equal(quick.buildQuickSession(1, 'hip', mock.slice(1,2)).exceedsTarget, true);
console.log('PASS: quick session duration, whole actions and empty state.');

for (const after of ['easier', 'same', 'harder']) {
  const result = context.__M['components/retest'].retestMarkup({regionId:'hip'}, {after,remaining:0,phase:'finished'});
  assert.equal(result.includes('practice.html?quick=1'), after !== 'harder');
  if(after !== 'harder') assert.ok(result.includes('region=hip'));
}
console.log('PASS: retest continuation and stop branches.');

load('assets/js/services/reminder.js');
let clock = 1000, fired = 0, permissionCalls = 0, callback = null;
const reminder = context.__M['services/reminder'].createReminder({settings:storage.reminderSettings,now:()=>clock,schedule:fn=>{callback=fn;return 1;},cancel:()=>{callback=null;},notify:()=>fired++,requestPermission:()=>permissionCalls++});
reminder.check(); assert.equal(permissionCalls,0);
reminder.enable(30); assert.equal(permissionCalls,1);
clock += 4*60*60000; reminder.check(); assert.equal(fired,1);
reminder.check(); assert.equal(fired,1,'no backlog burst');
reminder.disable(); assert.equal(storage.reminderSettings.get().nextAt,null);
clock += 99999999; reminder.check(); assert.equal(fired,1); assert.equal(callback,null);
console.log('PASS: reminder permission, catch-up once and disable.');

load('assets/js/services/date.js'); load('assets/js/services/export.js'); load('assets/js/components/dialogs.js');
load('assets/js/pages/progress.js');
const summarize = context.__M['pages/progress'].weekSummary;
const sample = (endedAt,activeSeconds=30) => ({endedAt,activeSeconds,feeling:'same',status:'ended_early',source:'quick'});
const sunday = new Date(2026,10,29,23,59,59), monday = new Date(2026,10,30,0,0,0);
const rows = [sample(sunday.toISOString()),sample(monday.toISOString(),90),sample('invalid')];
assert.equal(summarize(rows,sunday).count,1);
const week = summarize(rows,monday);
assert.equal(week.count,1); assert.equal(week.seconds,90); assert.equal(week.quick,1);
assert.equal(week.feelings.same,1); assert.equal(week.statuses.ended_early,1);
assert.equal(summarize([],monday).count,0);
console.log('PASS: local Monday/Sunday boundaries and weekly counts.');

// Random cards: a full bag before repeats, including the round boundary.
load('assets/js/components/knowledge-cards.js');
const knowledge = context.__M['components/knowledge-cards'];
assert.equal(knowledge.questions.filter(q=>q.id.startsWith('myth-')).length, postureData.fasciaMyths.length);
assert.ok(knowledge.poolFor('all').every(q=>q.category!=='classic'));
assert.ok(knowledge.poolFor('classic').length>0);
for (const category of ['all','fascia','safety','classic']) {
 const pool=knowledge.poolFor(category), bag=knowledge.createBag(pool,()=>0.4);
 const first=Array.from({length:pool.length},()=>bag.next());
 assert.equal(new Set(first.map(x=>x.entry.id)).size,pool.length);
 assert.equal(first[0].position,1);assert.equal(first.at(-1).position,pool.length);
 const second=bag.next();assert.notEqual(second.entry.id,first.at(-1).entry.id);
 assert.equal(second.position,1);
}
assert.equal(knowledge.createBag([]).next(),null);
assert.equal(knowledge.createBag([{id:'only'}]).next().entry.id,'only');
console.log('PASS: question categories, derived myths, shuffle bag and round boundary.');
