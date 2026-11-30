/* data/commentary-cases —— 三家注对读案例
 *
 * 每个案例按“经文 / 校勘 / 马莳 / 杨上善 / 张介宾”分层。
 * 三家分歧并列呈现，不裁决谁对；涉及刺法的案例只展示读法差异，不提供操作步骤。
 */
(function () {
  const SOURCE_ID = "src-lingshu-sanjiazhu";

  const commentaryCases = [
    {
      id: "cc-yingwei-origin",
      title: "卫气从哪里出：下焦，还是上焦",
      locator: "卷第八·营卫生会第十八",
      classic: {
        text: "营出于中焦，卫出于下焦。",
        locator: "卷第八·营卫生会第十八",
        verified: true,
      },
      collations: [],
      mazhi: "",
      yangshangshan: {
        text: "故营出中焦者，出胃中口也；卫出上焦者，出胃上口也。",
        locator: "卷第八·营卫生会第十八",
        verified: true,
      },
      zhangjiebin: {
        text: "其气自膀胱与肾，由下而出，故卫气出于下焦。",
        locator: "卷第八·营卫生会第十八",
        verified: true,
      },
      disagreementType: "体系",
      relation: "同证异说",
      affectsOperation: false,
      publishAs:
        "经文说“卫出于下焦”，杨上善注读作“上焦”，张介宾从下焦解释。这是注家对卫气出发处的体系差异，不改变昼行阳、夜行阴各二十五周的运行描述。",
      forbidAs: "不得写成“《灵枢》说卫气出于上焦”，也不把两家分歧裁决为谁错。",
      verified: true,
      reviewStatus: "demo_pending_review",
      citations: [
        {
          sourceId: SOURCE_ID,
          locator: "卷第八·营卫生会第十八",
          evidence: "commentary",
          verificationStatus: "pending",
        },
      ],
    },
    {
      id: "cc-qingzhuo-depth",
      title: "“刺阴者深而留之”：读法为何相反",
      locator: "卷第十二·阴阳清浊第四十",
      classic: {
        text: "刺阴者，深而留之；刺阳者，浅而疾之。",
        locator: "卷第十二·阴阳清浊第四十",
        verified: true,
      },
      collations: [
        {
          text: "刺阴：《太素》作“刺阳”；刺阳：《太素》作“刺阴”。",
          locator: "卷第十二·阴阳清浊第四十",
          verified: true,
        },
      ],
      mazhi: {
        text: "（读法概述）马莳把“阴”“阳”读作阴经与阳经，据此分出两种相反的深浅安排。",
        locator: "卷第十二·阴阳清浊第四十",
        verified: true,
      },
      yangshangshan: {
        text: "（读法概述）杨上善依《太素》互乙，把“清浊”而不是“阴经 / 阳经”作为浅深的分界。",
        locator: "卷第十二·阴阳清浊第四十",
        verified: true,
      },
      paraphraseLayers: ["mazhi", "yangshangshan", "zhangjiebin"],
      zhangjiebin: {
        text: "（读法概述）张介宾从“阴者在里、阳者在表”解释，读法与马莳同向。",
        locator: "卷第十二·阴阳清浊第四十",
        verified: true,
      },
      disagreementType: "体系、校勘",
      relation: "传抄讹误",
      affectsOperation: true,
      publishAs:
        "经文作“刺阴者深而留之，刺阳者浅而疾之”；《太素》两字互乙；马莳按阴经、阳经分，张介宾与马莳同向，杨上善按清、浊分，两种读法方向相反。页面并列呈现这层文本差异，不转成操作建议。",
      forbidAs: "不得据此给出任何针刺操作建议，也不得把某一家读法当作唯一正确版本。",
      verified: true,
      reviewStatus: "demo_pending_review",
      citations: [
        {
          sourceId: SOURCE_ID,
          locator: "卷第十二·阴阳清浊第四十",
          evidence: "commentary",
          verificationStatus: "pending",
        },
      ],
    },
    {
      id: "cc-guanzhen-name",
      title: "“官针”的“官”是任用，还是法度",
      locator: "卷第三·官针第七",
      classic: {
        text: "凡刺之要，官针最妙。",
        locator: "卷第三·官针第七",
        verified: true,
      },
      collations: [],
      mazhi: {
        text: "官者，任也。官针者，任九针之所宜也，故名篇。",
        locator: "卷第三·官针第七",
        verified: true,
      },
      yangshangshan: "",
      zhangjiebin: {
        text: "官，法也，公也。制有法而公于人，故曰官针。",
        locator: "卷第三·官针第七",
        verified: true,
      },
      disagreementType: "名物",
      relation: "同证异说",
      affectsOperation: false,
      publishAs:
        "马莳把“官”读作“任”，指任用九针之所宜；张介宾读作“法、公”，指制有法而公于人。这是名物训诂差异，影响对篇名的理解，不影响操作。",
      forbidAs: "不得把其中一种训诂写成经文原义。",
      verified: true,
      reviewStatus: "demo_pending_review",
      citations: [
        {
          sourceId: SOURCE_ID,
          locator: "卷第三·官针第七",
          evidence: "commentary",
          verificationStatus: "pending",
        },
      ],
    },
  ];

  const commentaryCaseById = (id) => commentaryCases.find((item) => item.id === id);

  __M["data/commentary-cases"] = { commentaryCaseById, commentaryCases };
})();
