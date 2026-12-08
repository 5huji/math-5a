// 第一单元：小数乘法（人教版五上 2024版）
(function () {
  const KPS = [
    {
      id: 'U1_KP1', name: '小数乘整数与定位', formula: '先按整数算出积 → 再看因数有几位小数，从右向左点上小数点',
      pitfall: '小数末尾有 0 时，先点上小数点，再把小数末尾的 0 去掉！千万不能先去 0 再点小数点。',
      video: { title: '小数乘整数（清华附小动画）', duration: '3分53秒', bvid: 'BV1kx4y147Qr', cid: '1600381114' }
    },
    {
      id: 'U1_KP2', name: '小数乘小数与补0', formula: '两个因数共有几位小数，积就有几位小数；位数不够要在前面用 0 补足',
      pitfall: '例如 0.04 × 0.8：4×8=32 只有两位，但共有 2+1=3 位小数，必须补成 0.032！',
      video: { title: '小数乘小数（清华附小动画）', duration: '4分45秒', bvid: 'BV1RT421a7ML', cid: '1600380981' }
    },
    {
      id: 'U1_KP3', name: '积与因数的大小关系', formula: '一个数(0除外) × 大于1的数 → 积变大；× 小于1的数 → 积变小',
      pitfall: '不要死算！先看乘的数比 1 大还是比 1 小，记得排除「这个数是 0」的特殊情况。',
      video: { title: '积与乘数的大小关系（清华附小动画）', duration: '6分15秒', bvid: 'BV14w4m1e7Ur', cid: '1600381263' }
    },
    {
      id: 'U1_KP4', name: '近似数与乘法运算律', formula: '25×4=100、125×8=1000 → 0.25×4=1、0.125×8=1；保留几位看下一位四舍五入',
      pitfall: '用乘法分配律 a×(b+c)=a×b+a×c 时，别漏乘括号里的第二个数！',
      video: { title: '整数乘法运算律推广到小数（阿力精讲）', duration: '3分52秒', bvid: 'BV1AKkjYAEoX', cid: '27383695353' }
    },
    {
      id: 'U1_KP5', name: '分段计费与估算应用', formula: '分段计费 = 起步价（基准段） + 超出部分 × 超出单价',
      pitfall: '超出部分不足 1 千米/1 分钟按 1 算时要「进一取整」再算钱，不能漏加起步价！',
      video: { title: '分段计费的实际问题（阿力精讲）', duration: '4分32秒', bvid: 'BV1AR67YhEYC', cid: '27622441244' }
    }
  ];

  const POOLS = {
    mulInt: [[3.5, 4], [2.4, 5], [1.25, 8], [4.6, 5], [0.75, 4], [6.5, 6]],
    mulDec: [[1.2, 0.4], [0.25, 0.4], [0.15, 0.6], [2.4, 0.5], [1.5, 0.8], [0.35, 0.2]],
    mulZeroPad: [[0.4, 0.08], [0.3, 0.06], [0.12, 0.4], [0.2, 0.07], [0.15, 0.3], [0.25, 0.3]],
    compare: [
      { expr: '4.8 × 1.05 ○ 4.8', ans: '>', msg: '乘 1.05（大于 1），积比原数 4.8 大。' },
      { expr: '3.6 × 0.92 ○ 3.6', ans: '<', msg: '乘 0.92（小于 1），积比原数 3.6 小。' },
      { expr: '7.5 × 0.99 ○ 7.5', ans: '<', msg: '乘 0.99（小于 1），积比 7.5 小。' },
      { expr: '0.84 × 1.2 ○ 0.84', ans: '>', msg: '乘 1.2（大于 1），积比 0.84 大。' },
      { expr: '5.2 × 1 ○ 5.2', ans: '=', msg: '任何数乘 1 还等于原数。' }
    ],
    approx: [
      { a: 1.4, b: 0.7, keep: '十分位', dec: 1 },
      { a: 2.3, b: 1.2, keep: '十分位', dec: 1 },
      { a: 0.86, b: 1.5, keep: '十分位', dec: 1 },
      { a: 3.14, b: 2, keep: '十分位', dec: 1 },
      { a: 1.25, b: 0.7, keep: '两位小数', dec: 2 }
    ],
    lawBasic: [
      { stem: '0.25 × 4 × 7.3 =', ans: 7.3, hint: '先算 0.25×4=1，再算 1×7.3=7.3。' },
      { stem: '1.25 × 8 × 3.9 =', ans: 39, hint: '先算 1.25×8=10，再算 10×3.9=39。' },
      { stem: '2.5 × 0.4 × 18 =', ans: 18, hint: '先算 2.5×0.4=1，再算 1×18=18。' },
      { stem: '0.125 × 8 × 6.4 =', ans: 6.4, hint: '先算 0.125×8=1，再算 1×6.4=6.4。' }
    ],
    lawDist: [
      { stem: '3.6 × 4.2 + 3.6 × 5.8 =', ans: 36, hint: '提取公因数：3.6×(4.2+5.8)=3.6×10=36。' },
      { stem: '0.78 × 99 + 0.78 =', ans: 78, hint: '看成 0.78×99+0.78×1 = 0.78×(99+1)=78。' },
      { stem: '1.25 × 3.2 =', ans: 4, hint: '把 3.2 拆成 8×0.4，(1.25×8)×0.4 = 10×0.4=4。' },
      { stem: '0.25 × 4.4 =', ans: 1.1, hint: '把 4.4 拆成 4+0.4，0.25×4 + 0.25×0.4 = 1+0.1=1.1。' },
      { stem: '4.5 × 10.2 =', ans: 45.9, hint: '把 10.2 拆成 10+0.2，45 + 0.9 = 45.9。' }
    ],
    taxi: [
      { baseKm: 3, baseFee: 10, extraRate: 2.5, km: 7 },
      { baseKm: 3, baseFee: 12, extraRate: 2, km: 8 },
      { baseKm: 2, baseFee: 8, extraRate: 2.5, km: 6 },
      { baseKm: 3, baseFee: 10, extraRate: 1.8, km: 8 }
    ],
    taxiCeil: [
      { baseKm: 3, baseFee: 10, extraRate: 2, km: 6.4, ceilKm: 7 },
      { baseKm: 3, baseFee: 9, extraRate: 2.5, km: 5.3, ceilKm: 6 },
      { baseKm: 2, baseFee: 8, extraRate: 2, km: 4.8, ceilKm: 5 },
      { baseKm: 3, baseFee: 11, extraRate: 2, km: 7.2, ceilKm: 8 }
    ]
  };

  function roundHalfUp(val, dec) {
    const f = Math.pow(10, dec);
    return Math.round((val + 1e-12) * f) / f;
  }

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 先花 1 分钟回顾：小数乘法核心就是「先变整数，再点小数点」！</h2>
        <p>把小数先放大成整数做乘法，算完数一数两个因数一共有几位小数，从积的右边起数出几位点上小数点。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>小数乘整数、小数乘小数、积的近似数、乘法运算律巧算和分段计费问题。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>买菜算总价、打车计费、网购凑满减都需要把小数算又快又准！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 先算整数积 → ② 数清小数位（先点点再去0） → ③ 能凑整(0.25×4=1)先凑整！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 小数点定位法则</strong><span class="tag" id="wtag-1">点下面演示</span></div>
          <div class="magic-visual">
            <div style="font-size:18px;font-weight:900;color:#1E3A8A;">1.2 × 0.4 = <span id="u1-w1" style="color:#DC2626;">?</span></div>
            <div style="font-size:12.5px;color:#64748B;">共 1+1 = 2 位小数</div>
          </div>
          <div class="magic-formula">先算 12 × 4 = 48 → 向左数 2 位</div>
          <button class="magic-btn" onclick="u1Warm(1)">✨ 点小数点看答案</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 积的大小一眼看穿</strong><span class="tag" id="wtag-2">点下面演示</span></div>
          <div class="magic-visual">
            <div style="font-size:16px;font-weight:800;">5.6 × <span style="color:#16A34A;">1.2</span> <span id="u1-w2a" style="color:#DC2626;">?</span> 5.6</div>
            <div style="font-size:16px;font-weight:800;">5.6 × <span style="color:#2563EB;">0.8</span> <span id="u1-w2b" style="color:#DC2626;">?</span> 5.6</div>
          </div>
          <div class="magic-formula">×大于1变大 · ×小于1变小</div>
          <button class="magic-btn" onclick="u1Warm(2)">⚖️ 对比大小规律</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 黄金搭档凑整简算</strong><span class="tag" id="wtag-3">点下面演示</span></div>
          <div class="magic-visual">
            <div style="font-size:16px;font-weight:900;color:#1E293B;">0.25 × 3.2 = <span id="u1-w3" style="color:#2563EB;">0.25 × ( ? × ? )</span></div>
            <div style="font-size:12.5px;color:#64748B;">1.25×8=10 ｜ 0.25×4=1</div>
          </div>
          <div class="magic-formula">见到 25 找 4，见到 125 找 8</div>
          <button class="magic-btn" onclick="u1Warm(3)">🧩 拆数凑整巧算</button>
        </div>
      </div>
    `;
  }

  window.u1Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面演示';
    tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u1-w1').textContent = on ? '0.48' : '?';
    if (n === 2) {
      document.getElementById('u1-w2a').textContent = on ? '＞' : '?';
      document.getElementById('u1-w2b').textContent = on ? '＜' : '?';
    }
    if (n === 3) document.getElementById('u1-w3').textContent = on ? '(0.25×4)×0.8 = 0.8' : '0.25 × ( ? × ? )';
  };

  function generatePaper(tier, seq, lastPicks = {}) {
    const picks = {};
    const qs = [];
    if (tier === 'basic') {
      const p1 = window.pickAvoid(POOLS.mulInt, lastPicks.u1b1); picks.u1b1 = p1.idx;
      const [a1, b1] = p1.item, ans1 = window.r2(a1 * b1);
      qs.push({ id: 'Q1', section: '填空题 · 基础', kp: 'U1_KP1', type: 'number', unit: '', scratch: true, stem: `直接计算：${a1} × ${b1} = （ ）。`, svgSpec: { kind: 'decShift', a: a1, b: b1, mode: 'mul' }, answer: ans1, diag: `先把 ${a1} 看成整数 ${window.r2(a1 * 10)}×${b1} 再点小数点，结果是 ${ans1}。` });

      const p2 = window.pickAvoid(POOLS.mulDec, lastPicks.u1b2); picks.u1b2 = p2.idx;
      const [a2, b2] = p2.item, ans2 = window.r2(a2 * b2);
      qs.push({ id: 'Q2', section: '填空题 · 基础', kp: 'U1_KP2', type: 'number', unit: '', scratch: true, stem: `计算：${a2} × ${b2} = （ ）。`, svgSpec: null, answer: ans2, diag: `先按整数算完，数出因数共有几位小数再点点（末尾 0 要划掉），结果是 ${ans2}。` });

      const p3 = window.pickAvoid(POOLS.mulInt, lastPicks.u1b3 !== undefined ? lastPicks.u1b3 : p1.idx); picks.u1b3 = p3.idx;
      const [price3, kg3] = p3.item, ans3 = window.r2(price3 * kg3);
      qs.push({ id: 'Q3', section: '填空题 · 基础', kp: 'U1_KP1', type: 'number', unit: '元', scratch: true, stem: `苹果每千克 ${price3} 元，买 ${kg3} 千克一共需要（ ）元。`, svgSpec: null, answer: ans3, diag: `总价 = 单价 × 数量 = ${price3} × ${kg3} = ${ans3} 元。` });

      const p4 = window.pickAvoid(POOLS.compare, lastPicks.u1b4); picks.u1b4 = p4.idx;
      qs.push({ id: 'Q4', section: '选择题 · 比大小', kp: 'U1_KP3', type: 'choice', stem: `不用计算，在 ○ 里填符号：${p4.item.expr}`, svgSpec: null, options: [{ k: 'A', label: 'A. ＞（大于）' }, { k: 'B', label: 'B. ＜（小于）' }, { k: 'C', label: 'C. ＝（等于）' }, { k: 'D', label: 'D. 无法比较' }], answer: p4.item.ans === '>' ? 'A' : p4.item.ans === '<' ? 'B' : 'C', diag: p4.item.msg });

      const p5 = window.pickAvoid(POOLS.lawBasic, lastPicks.u1b5); picks.u1b5 = p5.idx;
      qs.push({ id: 'Q5', section: '填空题 · 凑整', kp: 'U1_KP4', type: 'number', unit: '', scratch: true, stem: `用简便方法计算：${p5.item.stem} （ ）。`, svgSpec: null, answer: p5.item.ans, diag: p5.item.hint });

      qs.push({ id: 'Q6', section: '判断题', kp: 'U1_KP1', type: 'tf', stem: '计算小数乘法时，两个因数的小数点一定要上下对齐。', svgSpec: null, answer: '错', diag: '小数加减法才要求小数点对齐；小数乘法是「末位对齐」，按整数乘完再数小数位数！' });
      qs.push({ id: 'Q7', section: '判断题', kp: 'U1_KP3', type: 'tf', stem: '一个不为 0 的数乘一个小于 1 的小数，积一定比原来的数小。', svgSpec: null, answer: '对', diag: '一个非零数乘小于 1 的数，积比原数小，完全正确！' });

      const p8 = window.pickAvoid(POOLS.approx, lastPicks.u1b8); picks.u1b8 = p8.idx;
      const ans8 = roundHalfUp(p8.item.a * p8.item.b, p8.item.dec);
      const c8 = window.makeShuffledChoices(ans8, [window.r2(p8.item.a * p8.item.b), window.r2(ans8 + 0.1), window.r2(ans8 - 0.1)], '');
      qs.push({ id: 'Q8', section: '选择题 · 近似数', kp: 'U1_KP4', type: 'choice', scratch: true, stem: `${p8.item.a} × ${p8.item.b} 的积保留到${p8.item.keep}约是（ ）。`, svgSpec: null, options: c8.options, answer: c8.answer, diag: `精确积是 ${window.r2(p8.item.a * p8.item.b)}，四舍五入保留${p8.item.keep}得 ${ans8}。` });

      const p9 = window.pickAvoid(POOLS.mulDec, lastPicks.u1b9); picks.u1b9 = p9.idx;
      const [l9, w9] = [p9.item[0] + 1, p9.item[1] + 0.5];
      const ans9 = window.r2(l9 * w9);
      qs.push({ id: 'Q9', section: '解决问题', kp: 'U1_KP2', type: 'number', unit: 'm²', scratch: true, stem: `一块长方形广告牌长 ${window.r2(l9)} m，宽 ${window.r2(w9)} m，它的面积是（ ）m²。`, svgSpec: null, answer: ans9, diag: `面积 = ${window.r2(l9)} × ${window.r2(w9)} = ${ans9} m²。` });

      const p10 = window.pickAvoid(POOLS.taxi, lastPicks.u1b10); picks.u1b10 = p10.idx;
      const t = p10.item, extKm = t.km - t.baseKm, extFee = window.r2(extKm * t.extraRate), tot10 = window.r2(t.baseFee + extFee);
      qs.push({ id: 'Q10', section: '分步解决问题', kp: 'U1_KP5', type: 'steps', scratch: true, stem: `某市出租车 ${t.baseKm} 千米以内（含 ${t.baseKm} km）收费 ${t.baseFee} 元；超出部分每千米 ${t.extraRate} 元。坐了 ${t.km} 千米，分步求车费：`, svgSpec: null, steps: [{ key: 's1', label: '① 超出部分收费 =', unit: '元', expected: extFee }, { key: 'final', label: '② 一共应付车费 =', unit: '元', expected: tot10 }], answer: tot10, diag: `先算超出 ${t.km}-${t.baseKm}=${extKm} 千米，${extKm}×${t.extraRate}=${extFee} 元，再加起步价 ${t.baseFee} 元得 ${tot10} 元。` });
    } else {
      const p1 = window.pickAvoid(POOLS.mulZeroPad, lastPicks.u1s1); picks.u1s1 = p1.idx;
      const [a1, b1] = p1.item, ans1 = window.r2(a1 * b1);
      qs.push({ id: 'Q1', section: '填空题 · 校内标准', kp: 'U1_KP2', type: 'number', unit: '', scratch: true, stem: `计算：${a1} × ${b1} = （ ）（注意数清小数位数哦！）。`, svgSpec: null, answer: ans1, diag: `共有 ${String(a1).split('.')[1].length + String(b1).split('.')[1].length} 位小数，位数不够前面补 0，结果是 ${ans1}。` });

      const k = [12, 14, 16, 18][seq % 4], m = [25, 35, 15][seq % 3];
      const baseProd = k * m;
      const ans2 = window.r2((k / 10) * (m / 100));
      qs.push({ id: 'Q2', section: '填空题 · 积的变化', kp: 'U1_KP1', type: 'number', unit: '', scratch: true, stem: `已知 ${k} × ${m} = ${baseProd}，那么 ${k / 10} × ${m / 100} = （ ）。`, svgSpec: null, answer: ans2, diag: `两个因数一共缩小到原来的 1/1000（共 3 位小数），把 ${baseProd} 的小数点向左移 3 位得 ${ans2}。` });

      const p3 = window.pickAvoid(POOLS.approx, lastPicks.u1s3); picks.u1s3 = p3.idx;
      const ans3 = roundHalfUp(p3.item.a * p3.item.b, p3.item.dec);
      qs.push({ id: 'Q3', section: '填空题 · 近似数', kp: 'U1_KP4', type: 'number', unit: '', scratch: true, stem: `${p3.item.a} × ${p3.item.b} 的积保留${p3.item.keep}约是（ ）。`, svgSpec: null, answer: ans3, diag: `精确结果是 ${window.r2(p3.item.a * p3.item.b)}，四舍五入保留${p3.item.keep}得 ${ans3}。` });

      qs.push({ id: 'Q4', section: '判断题', kp: 'U1_KP3', type: 'tf', stem: '如果 a × 0.85 = b × 1.2（a、b 都不为 0），那么 a ＜ b。', svgSpec: null, answer: '错', diag: '积相等时，乘得越小的那个字母本身越大！因为 0.85 ＜ 1.2，所以 a ＞ b！' });
      qs.push({ id: 'Q5', section: '判断题', kp: 'U1_KP4', type: 'tf', stem: '计算 3.7 × 9.9 时，可以转化成 3.7 × 10 - 3.7 × 0.1。', svgSpec: null, answer: '对', diag: '把 9.9 写成 (10 - 0.1)，再用乘法分配律拆开，完全正确！' });

      const p6 = window.pickAvoid(POOLS.lawDist, lastPicks.u1s6); picks.u1s6 = p6.idx;
      const c6 = window.makeShuffledChoices(p6.item.ans, [window.r2(p6.item.ans * 10), window.r2(p6.item.ans - 1), window.r2(p6.item.ans + 0.8)], '');
      qs.push({ id: 'Q6', section: '选择题 · 简算', kp: 'U1_KP4', type: 'choice', scratch: true, stem: `巧算 ${p6.item.stem}（ ）。`, svgSpec: null, options: c6.options, answer: c6.answer, diag: p6.item.hint });

      const p7 = window.pickAvoid(POOLS.compare, lastPicks.u1s7); picks.u1s7 = p7.idx;
      const ans7 = p7.item.ans === '>' ? '大于号 ＞' : p7.item.ans === '<' ? '小于号 ＜' : '等于号 ＝';
      const c7 = window.makeTextChoices(ans7, ['大于号 ＞', '小于号 ＜', '等于号 ＝', '不确定'].filter(x => x !== ans7));
      qs.push({ id: 'Q7', section: '选择题 · 比大小', kp: 'U1_KP3', type: 'choice', stem: `下面式子 ${p7.item.expr} 的 ○ 里应该填（ ）。`, svgSpec: null, options: c7.options, answer: c7.answer, diag: p7.item.msg });

      const [r8, e8] = [[1.5, 4.2], [2.4, 3.5], [1.8, 2.5]][seq % 3];
      const ans8 = window.r2(r8 * e8);
      const c8 = window.makeShuffledChoices(ans8, [window.r2(ans8 * 10), window.r2(ans8 + 1.2), window.r2(r8 + e8)], '元');
      qs.push({ id: 'Q8', section: '选择题 · 购物', kp: 'U1_KP2', type: 'choice', scratch: true, stem: `1 千克草莓 ${e8} 元，妈妈买了 ${r8} 千克，应付（ ）。`, svgSpec: null, options: c8.options, answer: c8.answer, diag: `${e8} × ${r8} = ${ans8} 元。` });

      const [bagPrice, bagCount, penPrice, penCount, budget] = [[18.8, 2, 4.5, 3, 55], [22.6, 2, 3.8, 2, 60], [16.5, 2, 5.2, 3, 50]][seq % 3];
      const tot9 = window.r2(bagPrice * bagCount + penPrice * penCount), rem9 = window.r2(budget - tot9);
      qs.push({ id: 'Q9', section: '分步解决问题', kp: 'U1_KP5', type: 'steps', scratch: true, stem: `妈妈带了 ${budget} 元去文具店，买 ${bagCount} 个笔记本（每个 ${bagPrice} 元）和 ${penCount} 支钢笔（每支 ${penPrice} 元）。分步计算：`, svgSpec: null, steps: [{ key: 's1', label: '① 一共花了多少钱 =', unit: '元', expected: tot9 }, { key: 'final', label: '② 还剩多少钱 =', unit: '元', expected: rem9 }], answer: rem9, diag: `总花费 = ${bagPrice}×${bagCount} + ${penPrice}×${penCount} = ${tot9} 元，剩余 ${budget}-${tot9}=${rem9} 元。` });

      const p10 = window.pickAvoid(POOLS.taxiCeil, lastPicks.u1s10); picks.u1s10 = p10.idx;
      const tc = p10.item, extFee10 = window.r2((tc.ceilKm - tc.baseKm) * tc.extraRate), tot10 = window.r2(tc.baseFee + extFee10);
      qs.push({ id: 'Q10', section: '分步解决问题 · 进一计费', kp: 'U1_KP5', type: 'steps', scratch: true, stem: `出租车 ${tc.baseKm} km 以内收费 ${tc.baseFee} 元；超过部分每千米 ${tc.extraRate} 元（不足 1 km 按 1 km 计算）。小明坐了 ${tc.km} km，分步求车费：`, svgSpec: null, steps: [{ key: 's1', label: '① 按几千米计费（进一取整）=', unit: 'km', expected: tc.ceilKm }, { key: 'final', label: '② 一共应付车费 =', unit: '元', expected: tot10 }], answer: tot10, diag: `${tc.km} km 不足 1 km 按 ${tc.ceilKm} km 算！超出 ${tc.ceilKm}-${tc.baseKm}=${tc.ceilKm - tc.baseKm} km，总车费 = ${tc.baseFee} + ${extFee10} = ${tot10} 元。` });
    }
    return { questions: qs, picks };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const r = round;
    if (kpId === 'U1_KP1') {
      const [a, b] = POOLS.mulInt[(r + 1) % POOLS.mulInt.length];
      return [
        { id: `U1P1_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】计算：${a} × ${b} = （ ）。`, answer: window.r2(a * b), diag: `${a} × ${b} = ${window.r2(a * b)}。` },
        { id: `U1P1_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】算小数乘整数时，先把乘积小数末尾的 0 划掉，再点小数点。', answer: '错', diag: '必须「先点上小数点」，再把小数末尾的 0 去掉！' }
      ];
    }
    if (kpId === 'U1_KP2') {
      const [a, b] = POOLS.mulZeroPad[(r + 2) % POOLS.mulZeroPad.length];
      const [c, d] = POOLS.mulDec[(r + 1) % POOLS.mulDec.length];
      return [
        { id: `U1P2_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】计算（注意补 0）：${a} × ${b} = （ ）。`, answer: window.r2(a * b), diag: `数出因数总小数位数，不够补 0，得 ${window.r2(a * b)}。` },
        { id: `U1P2_2_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题2】计算：${c} × ${d} = （ ）。`, answer: window.r2(c * d), diag: `${c} × ${d} = ${window.r2(c * d)}。` }
      ];
    }
    if (kpId === 'U1_KP3') {
      const cmp = POOLS.compare[(r + 1) % POOLS.compare.length];
      const ans = cmp.ans === '>' ? 'A' : cmp.ans === '<' ? 'B' : 'C';
      return [
        { id: `U1P3_1_${r}`, kp: kpId, type: 'choice', stem: `【通关题1】${cmp.expr} 应选（ ）。`, options: [{ k: 'A', label: 'A. ＞' }, { k: 'B', label: 'B. ＜' }, { k: 'C', label: 'C. ＝' }, { k: 'D', label: 'D. 无法确定' }], answer: ans, diag: cmp.msg },
        { id: `U1P3_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】如果 0.9 × a ＞ 0.9（a 不为 0），那么 a 一定大于 1。', answer: '对', diag: '积比 0.9 大，说明乘的 a 一定大于 1！' }
      ];
    }
    if (kpId === 'U1_KP4') {
      const ld = POOLS.lawDist[(r + 1) % POOLS.lawDist.length];
      const ap = POOLS.approx[(r + 2) % POOLS.approx.length];
      const apAns = roundHalfUp(ap.a * ap.b, ap.dec);
      return [
        { id: `U1P4_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】巧算：${ld.stem} （ ）。`, answer: ld.ans, diag: ld.hint },
        { id: `U1P4_2_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题2】${ap.a} × ${ap.b} 的积保留${ap.keep}约是（ ）。`, answer: apAns, diag: `精确值 ${window.r2(ap.a * ap.b)} 四舍五入得 ${apAns}。` }
      ];
    }
    const tc = POOLS.taxiCeil[(r + 1) % POOLS.taxiCeil.length];
    const ext = window.r2((tc.ceilKm - tc.baseKm) * tc.extraRate);
    return [
      { id: `U1P5_1_${r}`, kp: kpId, type: 'steps', stem: `【通关题1】打车 ${tc.baseKm} km 内 ${tc.baseFee} 元，超 1 km 加 ${tc.extraRate} 元（不足 1 km 按 1 km 算），坐 ${tc.km} km 需几元？`, steps: [{ key: 's1', label: '① 进一后总路程 =', unit: 'km', expected: tc.ceilKm }, { key: 'final', label: '② 应付车费 =', unit: '元', expected: window.r2(tc.baseFee + ext) }], answer: window.r2(tc.baseFee + ext), diag: `按 ${tc.ceilKm} km 收费，${tc.baseFee} + ${ext} = ${window.r2(tc.baseFee + ext)} 元。` },
      { id: `U1P5_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】出租车计费“不足 1 千米按 1 千米计算”时，7.1 千米要按 7 千米算钱。', answer: '错', diag: '7.1 千米超出 7 千米一点点，也要按 8 千米计算（进一法）！' }
    ];
  }

  window.registerUnit({
    id: 'U1', num: '第一单元', title: '小数乘法', shortTitle: '1 小数乘法',
    desc: '小数点定位、积的大小、简算与分段计费',
    kps: KPS, renderWarmup, generatePaper, generateMicroPostPair
  });
})();
