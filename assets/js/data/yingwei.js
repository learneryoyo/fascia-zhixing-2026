/* data/yingwei —— 五十营换算基准（比例结构，不含传抄歧异的绝对值） */
(function () {
  const YINGWEI_BASE = {
    breathCun: 6,
    chiPerBreath: 0.6,
    cycleChi: 162,
    cycleBreaths: 270,
    cycleKe: 2,
    fiftyBreaths: 13500,
    fiftyKe: 100,
    fiftyChi: 8100,
  };

  /**
   * @param {{mode?: "breaths"|"weeks", value: number|string}} input
   * @returns {{ok:boolean,error?:string,breaths?:number,weeks?:number,ke?:number,chi?:number}}
   */
  function fiftyYing({ mode = "breaths", value } = {}) {
    const n = Number(String(value).replace(/,/g, ""));
    if (!Number.isFinite(n) || n <= 0) {
      return { ok: false, error: "请输入大于 0 的数值。" };
    }
    if (n > 1000000) {
      return { ok: false, error: "数值过大，请缩小到 100 万以内。" };
    }
    const breaths = mode === "weeks" ? n * YINGWEI_BASE.cycleBreaths : n;
    const weeks = breaths / YINGWEI_BASE.cycleBreaths;
    const ke = weeks * YINGWEI_BASE.cycleKe;
    const chi = breaths * YINGWEI_BASE.chiPerBreath;
    return { ok: true, breaths, weeks, ke, chi };
  }

  __M["data/yingwei"] = { YINGWEI_BASE, fiftyYing };
})();
