// 第三单元：小数除法（人教版五上 2024版）
(function () {
  const KPS = [
    {
      id: 'U3_KP1', name: '除数是整数（不够除商0占位）', formula: '商的小数点要和被除数的小数点对齐；某一位不够除，一定要在商的对应位置写 0 占位',
      pitfall: '例如 12.6 ÷ 12 = 1.05，十位/十分位不够商 1 时最容易漏写中间的 0，错写成 1.5！',
      video: { title: '小数除以整数（清华附小动画）', duration: '3分59秒', bvid: 'BV1Sy411q7No', cid: '1600381905' }
    },
    {
      id: 'U3_KP2', name: '一个数除以小数（商不变向右移点）', formula: '一看除数有几位小数 → 二把除数和被除数的小数点同时向右移相同位数（位数不够末尾补0）',
      pitfall: '只能按「除数」扩大的倍数去移动被除数的小数点，新小数点在哪，商的小数点就对齐哪！',
      video: { title: '小数除以小数（清华附小动画）', duration: '3分58秒', bvid: 'BV1LZ421M7z7', cid: '1600382046' }
    },
    {
      id: 'U3_KP3', name: '商与被除数大小比较 & 商的近似数', formula: '非0数 ÷ 小于1的数 → 商变大；÷ 大于1的数 → 商变小；保留几位要除到下一位再四舍五入',
      pitfall: '「除以 0.5 相当于 ×2，商变大！」千万别和乘法搞反了！',
      video: { title: '商与被除数大小比较（清华附小动画）', duration: '4分07秒', bvid: 'BV14E421A7j1', cid: '1600382248' }
    },
    {
      id: 'U3_KP4', name: '循环小数与规律探索', formula: '一个小数从小数部分某一位起，一个或几个数字依次不断重复出现，叫做循环小数',
      pitfall: '3.1415926… 不是循环小数（不重复），2.3333 是有限小数，只有带省略号或循环节重复的才是循环小数！',
      video: { title: '循环小数（清华附小动画）', duration: '4分52秒', bvid: 'BV191421r7TU', cid: '1600382762' }
    },
    {
      id: 'U3_KP5', name: '进一法与去尾法解决问题', formula: '装油/租车/装瓶有剩余都要加 1 个（进一法）；做衣服/买东西/切绳不够 1 份全舍去（去尾法）',
      pitfall: '不能机械用四舍五入！做衣服剩 0.9 份布也不够一件（去尾）；装油剩 0.1 千克也得再拿一个桶（进一）。',
      video: { title: '进一法与去尾法估算（阿力精讲）', duration: '4分15秒', bvid: 'BV1KD67YPEgf', cid: '27622375664' }
    }
  ];

  const POOLS = {
    divInt: [[12.6, 12, 1.05], [8.16, 8, 1.02], [15.45, 15, 1.03], [6.24, 6, 1.04], [7.2, 12, 0.6], [4.5, 5, 0.9]],
    divDec: [[7.65, 0.85, 9], [12.6, 0.28, 45], [5.4, 0.06, 90], [2.4, 0.08, 30], [10.8, 0.45, 24], [6.4, 0.16, 40]],
    compare: [
      { expr: '8.4 ÷ 0.7 ○ 8.4', ans: '>', msg: '除以 0.7（小于 1），商反而比被除数 8.4 大！' },
      { expr: '5.6 ÷ 1.4 ○ 5.6', ans: '<', msg: '除以 1.4（大于 1），商比被除数 5.6 小！' },
      { expr: '9.2 ÷ 0.98 ○ 9.2', ans: '>', msg: '除以 0.98（小于 1），商比 9.2 大！' },
      { expr: '3.5 ÷ 1.02 ○ 3.5', ans: '<', msg: '除以 1.02（大于 1），商比 3.5 小！' }
    ],
    jinYi: [
      { tot: 25, cap: 4, ans: 7, item: '香油', unit: '个瓶子' },
      { tot: 34, cap: 4.5, ans: 8, item: '花生油', unit: '个油桶' },
      { tot: 46, cap: 15, ans: 4, item: '旅客', unit: '辆面包车' },
      { tot: 19, cap: 2.5, ans: 8, item: '苹果', unit: '个箱子' }
    ],
    quWei: [
      { tot: 25, need: 1.5, ans: 16, item: '礼盒丝带', unit: '个' },
      { tot: 20, need: 2.4, ans: 8, item: '套装布料', unit: '套' },
      { tot: 50, need: 3.2, ans: 15, item: '买书', unit: '本' },
      { tot: 30, need: 2.2, ans: 13, item: '跳绳', unit: '根' }
    ]
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 先花 1 分钟回顾：小数除法就是「把除数变成整数」！</h2>
        <p>除数有几位小数，被除数和除数就同时向右移几位（利用商不变的性质），然后再按整数除法算！</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>小数除以整数(商0占位)、一个数除以小数、循环小数、进一法与去尾法。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>分东西算人均花费、换算单价、租车装瓶算最少/最多数量天天都要用！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 看除数移小数点 → ② 不够除写 0 占位 → ③ 装桶进一、做衣去尾！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 商不变平移魔术</strong><span class="tag" id="wtag-1">点下面演示</span></div>
          <div class="magic-visual">
            <div style="font-size:18px;font-weight:900;color:#1E3A8A;">7.65 ÷ 0.85 = <span id="u3-w1" style="color:#DC2626;">?</span></div>
            <div style="font-size:12.5px;color:#64748B;">除数 0.85 是两位小数 → 同乘 100</div>
          </div>
          <div class="magic-formula">同乘 100 → 变成 765 ÷ 85</div>
          <button class="magic-btn" onclick="u3Warm(1)">🔍 放大变整数</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 商0占位防丢分</strong><span class="tag" id="wtag-2">点下面演示</span></div>
          <div class="magic-visual">
            <div style="font-size:18px;font-weight:900;color:#1E3A8A;">12.6 ÷ 12 = <span id="u3-w2" style="color:#DC2626;">1.( ? )5</span></div>
            <div style="font-size:12.5px;color:#64748B;">十分位 6 不够 12 除怎么办？</div>
          </div>
          <div class="magic-formula">不够商 1 就写 0 占位！</div>
          <button class="magic-btn" onclick="u3Warm(2)">⚠️ 看避坑答案</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 进一法 vs 去尾法</strong><span class="tag" id="wtag-3">点下面演示</span></div>
          <div class="magic-visual">
            <div style="font-size:14.5px;font-weight:800;">25 kg 油，每瓶装 4 kg（剩 1 kg）→ <span id="u3-w3a" style="color:#2563EB;">? 瓶</span></div>
            <div style="font-size:14.5px;font-weight:800;">25 m 丝带，每礼盒 1.5 m（剩 1 m）→ <span id="u3-w3b" style="color:#16A34A;">? 个</span></div>
          </div>
          <div class="magic-formula">装容器进一 · 做成品去尾</div>
          <button class="magic-btn" onclick="u3Warm(3)">⚖️ 对比取整法</button>
        </div>
      </div>
    `;
  }

  window.u3Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面演示';
    tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u3-w1').textContent = on ? '765÷85 = 9' : '?';
    if (n === 2) document.getElementById('u3-w2').textContent = on ? '1.05（不是1.5）' : '1.( ? )5';
    if (n === 3) {
      document.getElementById('u3-w3a').textContent = on ? '7 瓶(进一)' : '? 瓶';
      document.getElementById('u3-w3b').textContent = on ? '16 个(去尾)' : '? 个';
    }
  };

  function generatePaper(tier, seq, lastPicks = {}) {
    const picks = {};
    const qs = [];
    const p1 = window.pickAvoid(POOLS.divInt, lastPicks.u3_1); picks.u3_1 = p1.idx;
    const [a1, b1, ans1] = p1.item;
    qs.push({ id: 'Q1', section: '填空题 · 商0占位', kp: 'U3_KP1', type: 'number', unit: '', scratch: true, stem: `直接计算：${a1} ÷ ${b1} = （ ）（注意对齐小数点与 0 占位）。`, svgSpec: null, answer: ans1, diag: `${a1} ÷ ${b1} = ${ans1}，注意十分位不够除时一定要写 0 占位！` });

    const p2 = window.pickAvoid(POOLS.divDec, lastPicks.u3_2); picks.u3_2 = p2.idx;
    const [a2, b2, ans2] = p2.item;
    qs.push({ id: 'Q2', section: '填空题 · 除数是小数', kp: 'U3_KP2', type: 'number', unit: '', scratch: true, stem: `计算：${a2} ÷ ${b2} = （ ）。`, svgSpec: { kind: 'decShift', a: a2, b: b2, mode: 'div' }, answer: ans2, diag: `先把 ${b2} 扩大成整数，被除数同步移动小数点（不够补 0），得 ${ans2}。` });

    const p3 = window.pickAvoid(POOLS.divDec, lastPicks.u3_3 !== undefined ? lastPicks.u3_3 : p2.idx); picks.u3_3 = p3.idx;
    const [a3, b3] = p3.item;
    const mul3 = String(b3).split('.')[1].length === 2 ? 100 : 10;
    const ans3 = window.r2(a3 * mul3);
    qs.push({ id: 'Q3', section: '填空题 · 商不变转化', kp: 'U3_KP2', type: 'number', unit: '', scratch: true, stem: `计算 ${a3} ÷ ${b3} 时，先把它转化成（ ）÷ ${window.r2(b3 * mul3)} 来算。`, svgSpec: null, answer: ans3, diag: `除数 ${b3} 乘 ${mul3} 变成 ${window.r2(b3 * mul3)}，被除数 ${a3} 也要乘 ${mul3} 变成 ${ans3}！` });

    const p4 = window.pickAvoid(POOLS.compare, lastPicks.u3_4); picks.u3_4 = p4.idx;
    qs.push({ id: 'Q4', section: '选择题 · 商的大小', kp: 'U3_KP3', type: 'choice', stem: `不计算直接比较大小：${p4.item.expr}`, svgSpec: null, options: [{ k: 'A', label: 'A. ＞（大于）' }, { k: 'B', label: 'B. ＜（小于）' }, { k: 'C', label: 'C. ＝（等于）' }, { k: 'D', label: 'D. 无法比较' }], answer: p4.item.ans === '>' ? 'A' : 'B', diag: p4.item.msg });

    qs.push({ id: 'Q5', section: '判断题 · 循环小数', kp: 'U3_KP4', type: 'tf', stem: '小数 0.666666 是循环小数。', svgSpec: null, answer: '错', diag: '0.666666 只有 6 位，后面没有省略号也没有循环点，它是「有限小数」，不是循环小数！' });
    qs.push({ id: 'Q6', section: '判断题 · 商与被除数', kp: 'U3_KP3', type: 'tf', stem: '一个大于 0 的数除以 0.5，得到的商一定比原数大。', svgSpec: null, answer: '对', diag: '除以 0.5 等于乘 2，除以一个小于 1 的正数，商一定比原数大！' });

    const approxPool = [
      { stem: '2 ÷ 3', val: '0.67', wr: ['0.6', '0.66', '0.7'] },
      { stem: '10 ÷ 7', val: '1.43', wr: ['1.42', '1.4', '1.44'] },
      { stem: '5 ÷ 6', val: '0.83', wr: ['0.84', '0.8', '0.82'] }
    ];
    const ap7 = approxPool[seq % approxPool.length];
    const c7 = window.makeTextChoices(ap7.val, ap7.wr);
    qs.push({ id: 'Q7', section: '选择题 · 商的近似数', kp: 'U3_KP3', type: 'choice', scratch: true, stem: `算式 ${ap7.stem} 的商保留两位小数约是（ ）。`, svgSpec: null, options: c7.options, answer: c7.answer, diag: `除到千分位再四舍五入，保留两位小数约等于 ${ap7.val}。` });

    const cycPool = [
      { stem: '3.1415926…', wr: ['2.333…', '0.5151…', '4.12828…'], msg: '3.1415926… 虽无限长但没有数字依次重复出现，是无限不循环小数。' },
      { stem: '0.88888', wr: ['1.777…', '5.0303…', '2.1616…'], msg: '0.88888 位数有限，是有限小数，不是循环小数。' }
    ];
    const cy8 = cycPool[seq % cycPool.length];
    const c8 = window.makeTextChoices(cy8.stem, cy8.wr);
    qs.push({ id: 'Q8', section: '选择题 · 循环小数辨析', kp: 'U3_KP4', type: 'choice', stem: '下面各数中，【不是】循环小数的是（ ）。', svgSpec: null, options: c8.options, answer: c8.answer, diag: cy8.msg });

    const p9 = window.pickAvoid(POOLS.jinYi, lastPicks.u3_9); picks.u3_9 = p9.idx;
    const j9 = p9.item;
    qs.push({ id: 'Q9', section: '解决问题 · 进一法', kp: 'U3_KP5', type: 'number', unit: j9.unit.slice(-1), scratch: true, stem: `有 ${j9.tot} kg ${j9.item}（或人），每个容器最多装/坐 ${j9.cap}，至少需要准备（ ）${j9.unit}。`, svgSpec: null, answer: j9.ans, diag: `${j9.tot} ÷ ${j9.cap} 有余数，装完剩下的必须再用 1 个（进一法），答案是 ${j9.ans}！` });

    const p10 = window.pickAvoid(POOLS.quWei, lastPicks.u3_10); picks.u3_10 = p10.idx;
    const qw = p10.item;
    qs.push({ id: 'Q10', section: '解决问题 · 去尾法', kp: 'U3_KP5', type: 'number', unit: qw.unit, scratch: true, stem: `王阿姨用 ${qw.tot} 米（或元）${qw.item}，每份需要 ${qw.need}，最多能做/买（ ）${qw.unit}。`, svgSpec: null, answer: qw.ans, diag: `${qw.tot} ÷ ${qw.need} 剩下的零头不够做完整 1 份，必须舍去（去尾法），答案是 ${qw.ans}！` });

    return { questions: qs, picks };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const r = round;
    if (kpId === 'U3_KP1') {
      const [a, b, ans] = POOLS.divInt[(r + 1) % POOLS.divInt.length];
      return [
        { id: `U3P1_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】计算：${a} ÷ ${b} = （ ）。`, answer: ans, diag: `${a} ÷ ${b} = ${ans}。` },
        { id: `U3P1_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】10.5 ÷ 10，小数点要对齐，结果是 1.5。', answer: '错', diag: '十分位 5 不够 10 除要写 0 占位，结果是 1.05！' }
      ];
    }
    if (kpId === 'U3_KP2') {
      const [a, b, ans] = POOLS.divDec[(r + 1) % POOLS.divDec.length];
      return [
        { id: `U3P2_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】计算：${a} ÷ ${b} = （ ）。`, answer: ans, diag: `除数和被除数同时移位，得 ${ans}。` },
        { id: `U3P2_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】计算 3.6 ÷ 0.12 时，被除数只需变成 36 就可以了。', answer: '错', diag: '除数 0.12 有两位小数要 ×100，被除数 3.6 也必须 ×100 变成 360！' }
      ];
    }
    if (kpId === 'U3_KP3') {
      const cmp = POOLS.compare[(r + 1) % POOLS.compare.length];
      return [
        { id: `U3P3_1_${r}`, kp: kpId, type: 'choice', stem: `【通关题1】${cmp.expr} 选（ ）。`, options: [{ k: 'A', label: 'A. ＞' }, { k: 'B', label: 'B. ＜' }, { k: 'C', label: 'C. ＝' }, { k: 'D', label: 'D. 不确定' }], answer: cmp.ans === '>' ? 'A' : 'B', diag: cmp.msg },
        { id: `U3P3_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】求商的近似数保留两位小数时，只要除到百分位就行了。', answer: '错', diag: '保留两位小数，必须多除一位除到千分位再四舍五入！' }
      ];
    }
    if (kpId === 'U3_KP4') {
      return [
        { id: `U3P4_1_${r}`, kp: kpId, type: 'tf', stem: '【通关题1】5.434343… 是循环小数。', answer: '对', diag: '从小数部分第一位起“43”依次不断重复出现且有省略号，是循环小数！' },
        { id: `U3P4_2_${r}`, kp: kpId, type: 'choice', stem: '【通关题2】循环小数 4.18585… 保留两位小数约是（ ）。', options: [{ k: 'A', label: 'A. 4.18' }, { k: 'B', label: 'B. 4.19' }, { k: 'C', label: 'C. 4.20' }, { k: 'D', label: 'D. 4.186' }], answer: 'B', diag: '千分位是 5，向前进 1 得 4.19。' }
      ];
    }
    const j = POOLS.jinYi[(r + 1) % POOLS.jinYi.length];
    const q = POOLS.quWei[(r + 1) % POOLS.quWei.length];
    return [
      { id: `U3P5_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】${j.tot} kg ${j.item}，每份装 ${j.cap}，至少需要（ ）个容器。`, answer: j.ans, diag: `有剩余用进一法，共需 ${j.ans} 个。` },
      { id: `U3P5_2_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题2】${q.tot} m ${q.item}，每份用 ${q.need}，最多做（ ）份。`, answer: q.ans, diag: `不够1份舍去（去尾法），最多做 ${q.ans} 份。` }
    ];
  }

  window.registerUnit({
    id: 'U3', num: '第三单元', title: '小数除法', shortTitle: '3 小数除法',
    desc: '商0占位、除数是小数、循环小数与进一/去尾',
    kps: KPS, renderWarmup, generatePaper, generateMicroPostPair
  });
})();
