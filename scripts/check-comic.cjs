/* 漫画入门页检查：渲染一次、数据规则、图片文件、文字卫生。
 * 运行：node scripts/check-comic.cjs
 * 与 check.cjs 相同的做法：用 vm 加载页面自己的脚本列表，DOM 用最小桩。 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const read = (f) => fs.readFileSync(path.join(root, f), "utf8");

class Host {
  constructor() {
    this.writes = 0;
    this.children = new Map();
    this.dataset = {};
  }
  set innerHTML(v) {
    this.markup = v;
    this.writes++;
  }
  get innerHTML() {
    return this.markup || "";
  }
  querySelector(s) {
    if (!this.children.has(s)) this.children.set(s, new Host());
    return this.children.get(s);
  }
  querySelectorAll() {
    return [];
  }
  addEventListener() {}
  setAttribute() {}
}

const main = new Host();
const ctx = vm.createContext({
  __M: {},
  console,
  URLSearchParams,
  document: { getElementById: () => main },
  window: {},
});
const load = (f) => vm.runInContext(read(f), ctx, { filename: f });

const SKIP = new Set(["assets/js/boot.js", "assets/js/shell.js", "assets/js/page.js", "assets/js/pages/comic.js"]);
const scripts = [...read("comic.html").matchAll(/<script src="([^"]+)"/g)].map((m) => m[1]);
for (const f of scripts) if (!SKIP.has(f)) load(f);
ctx.__M.page = { startPage() {}, setTitle() {} };
load("assets/js/pages/comic.js");

const { comic, tagLabels } = ctx.__M["data/comic"];
const { sources } = ctx.__M["data/sources"];

// 1. 只渲染一次；9 格；第 6 格是纯 HTML 图解；页面里只有侧栏剖面图一张图
assert.equal(main.writes, 1, "漫画只渲染一次");
const html = main.innerHTML;
assert.equal(comic.panels.length, 9);
assert.equal((html.match(/data-panel/g) || []).length, 9);
const panelHtml = html.split("<article").slice(1);
assert.equal(panelHtml.length, 9);
assert.ok(!panelHtml[5].includes("<img"), "第 6 格不含图片");
assert.equal((html.match(/<img/g) || []).length, 1, "只有侧栏剖面图一张图");

// 2. 旁白每句不超过 35 字
for (const p of comic.panels) {
  assert.ok(p.lines && p.lines.length, `${p.id} 有旁白`);
  for (const l of p.lines) {
    assert.ok(l.text.length > 0 && l.text.length <= 35, `${p.id} 旁白长度 ${l.text.length}：${l.text}`);
  }
}

// 3. 每格要有来源，或标为情景
for (const p of comic.panels) {
  assert.ok((p.citations && p.citations.length) || p.tags.includes("scene"), `${p.id} 需要来源或情景标签`);
}

// 4. sourceId 存在；null 只能配站内约定
for (const p of comic.panels) {
  for (const c of [...(p.citations || []), ...((p.extra && p.extra.citations) || [])]) {
    if (c.sourceId === null) assert.equal(c.evidence, "convention", `${p.id} 空来源只能是站内约定`);
    else assert.ok(sources.some((s) => s.id === c.sourceId), `${p.id} 找不到来源 ${c.sourceId}`);
  }
}

// 5. 图片文件存在、不超过 160KB、有替代文字和尺寸
const imgs = [...comic.panels.filter((p) => p.image).map((p) => p.image), comic.master];
for (const im of imgs) {
  for (const f of [im.src, im.small]) {
    const full = path.join(root, f);
    assert.ok(fs.existsSync(full), `缺少 ${f}`);
    assert.ok(fs.statSync(full).size <= 160 * 1024, `${f} 超过 160KB`);
  }
  assert.ok(im.alt && im.alt.length > 10, "图片要有替代文字");
  assert.ok(im.width > 0 && im.height > 0, "图片要有宽高");
}
const used = new Set(imgs.flatMap((im) => [path.basename(im.src), path.basename(im.small)]));
for (const f of fs.readdirSync(path.join(root, "assets/img/comic/skin-dive"))) {
  assert.ok(used.has(f), `未被引用的漫画图片：${f}`);
}

// 6. 高亮带与标注坐标在 0 到 100 之内
for (const d of comic.depths) {
  if (d.band) assert.ok(d.band.top >= 0 && d.band.top + d.band.height <= 100.0001, `${d.id} 高亮带越界`);
  for (const m of d.marks || []) assert.ok(m.at >= 0 && m.at <= 100, `${d.id} 标注越界`);
}
for (const l of comic.layers) assert.ok(l.top >= 0 && l.top + l.height <= 100.0001, `${l.id} 层越界`);

// 7. 文字卫生：无 emoji、无禁用词；“越痛”只出现在引述里
const all = JSON.stringify(comic);
assert.ok(!/\p{Extended_Pictographic}/u.test(all), "不含 emoji");
for (const w of ["治愈", "矫正", "排毒"]) assert.ok(!all.includes(w), `禁用词：${w}`);
for (const p of comic.panels) {
  for (const l of p.lines) if (l.text.includes("越痛")) assert.ok(l.quote, "误区原话只能作为引述出现");
}

// 8. AI 声明在页面里；旁白里没有带单位的数字
assert.ok(html.includes("剖面图由 AI 生成"), "页面要有 AI 声明");
for (const p of comic.panels) {
  for (const l of p.lines) assert.ok(!/\d+\s*(毫米|厘米|mm|cm|%|天|周|次|岁)/.test(l.text), `${p.id} 含数字断言`);
}

// 9. 每格的深度都在深度表里；标签都有名称
const ids = new Set(comic.depths.map((d) => d.id));
for (const p of comic.panels) assert.ok(ids.has(p.depth), `未知深度 ${p.depth}`);
for (const p of comic.panels) {
  for (const t of ctx.__M["components/comic-panel"].tagsOf(p)) assert.ok(tagLabels[t], `未知标签 ${t}`);
}

// 10. 首页入口与署名页
assert.ok(read("assets/js/pages/home.js").includes('href: "comic.html"'), "首页要有漫画入门链接");
assert.ok(read("image-credits.html").includes('id="comic"'), "署名页要有漫画图片说明");

console.log("PASS comic: render, data rules, images, hygiene, entry points");
