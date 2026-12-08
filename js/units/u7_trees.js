// 第七单元：数学广角——植树问题（人教版五上 2024版）
(function () {
  const KPS = [
    {
      id: 'U7_KP1', name: '线段两端都栽（棵数=间隔+1）', formula: '间隔数 = 总长 ÷ 间距 ｜ 两端都栽：棵数 = 间隔数 + 1',
      pitfall: '审清「马路一旁」还是「马路两旁」！两旁都要栽或两旁都要装路灯时，算出单边后一定要 × 2！',
      video: { title: '两端植树问题（清华附小动画）', duration: '3分02秒', bvid: 'BV1Px4y1t7ri', cid: '1600384236' }
    },
    {
      id: 'U7_KP2', name: '线段两端都不栽（棵数=间隔-1）', formula: '间隔数 = 总长 ÷ 间距 ｜ 两端都不栽：棵数 = 间隔数 - 1',
      pitfall: '两个建筑物（如教学楼和图书馆）之间栽树，两头都有房子占着位置，属于「两端都不栽」，记住要 - 1！',
      video: { title: '两端都不栽（阿力精讲）', duration: '4分18秒', bvid: 'BV1cf67YZE9q', cid: '27622182692' }
    },
    {
      id: 'U7_KP3', name: '一端栽与封闭图形（棵数=间隔）', formula: '封闭图形（圆、正方形湖边）或只栽一端：棵数 = 间隔数 = 周长 ÷ 间距',
      pitfall: '正方形池塘或圆形花坛周长植树，首尾相连成一圈，千万不要 + 1 也不要 - 1！',
      video: { title: '封闭曲线上植树（阿力精讲）', duration: '3分45秒', bvid: 'BV1Fc6EY4E9v', cid: '27622181634' }
    },
    {
      id: 'U7_KP4', name: '生活变式与逆推总长（锯木/爬楼/敲钟）', formula: '锯木次数 = 段数 - 1 ｜ 爬楼层数 = 楼层差 ｜ 敲钟间隔 = 响数 - 1 ｜ 逆推总长 = 间距 × (棵数 - 1)',
      pitfall: '「从 1 楼走到 5 楼」只走了 4 层楼梯，不是 5 层！「锯成 4 段」只需要锯 3 刀！',
      video: { title: '植树两端栽与逆向应用（阿力精讲）', duration: '4分28秒', bvid: 'BV1cf67YZE8m', cid: '27622245003' }
    }
  ];

  const POOLS = {
    both: [[100, 5], [120, 6], [80, 4], [150, 10], [90, 5]],
    none: [[60, 4], [80, 5], [100, 10], [45, 5], [72, 6]],
    circle: [[120, 6], [180, 9], [160, 8], [200, 10], [100, 5]],
    inv: [[26, 4], [21, 5], [31, 6], [19, 5]],
    saw: [[4, 3, 9], [5, 4, 16], [6, 3, 15], [5, 5, 20]] // [pieces, minPerCut, totalMin]
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 先花 1 分钟回顾：伸出 5 根手指，有 4 个空隙——植树问题就靠它！</h2>
        <p>所有植树问题都先算「间隔数 = 总长 ÷ 间距」，再看两端要不要种树（加 1、减 1 还是刚好相等）！</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>两端都栽、两端不栽、封闭一圈，以及锯木头/爬楼梯/逆求公路全长。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>装路灯、插彩旗、锯木头、敲钟算时间全都是「点和空隙」的关系！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 先求间隔数 = 总长 ÷ 间距 → ② 判类型：两头都种+1 / 都不种-1 / 转圈相等 → ③ 看清一旁还是两旁！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 两端都栽（手指模型）</strong><span class="tag" id="wtag-1">点下面模拟</span></div>
          <div class="magic-visual" id="u7-w1-svg">${window.SVG_BUILDERS.treeLine({ mode: 'both', totalLen: 20, dist: 5 })}</div>
          <div class="magic-formula">间隔 4 段 → 棵数 = 4 + 1 = 5 棵</div>
          <button class="magic-btn" onclick="u7Warm(1)">✋ 记牢两端+1</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 两端都不栽（两楼之间）</strong><span class="tag" id="wtag-2">点下面模拟</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.treeLine({ mode: 'none', totalLen: 20, dist: 5 })}</div>
          <div class="magic-formula">两头站着房子 → 棵数 = 间隔 - 1</div>
          <button class="magic-btn" onclick="u7Warm(2)">🏫 记牢两头不栽-1</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 绕湖围成封闭一圈</strong><span class="tag" id="wtag-3">点下面模拟</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.treeCircle({ totalLen: 60, dist: 10 })}</div>
          <div class="magic-formula">首尾相连 → 棵数 = 间隔数</div>
          <button class="magic-btn" onclick="u7Warm(3)">⭕ 记牢封闭相等</button>
        </div>
      </div>
    `;
  }

  window.u7Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面模拟';
    tag.className = 'tag ' + (on ? 'ok' : '');
  };

  function generatePaper(tier, seq, lastPicks = {}) {
    const picks = {};
    const qs = [];
    const p1 = window.pickAvoid(POOLS.both, lastPicks.u7_1); picks.u7_1 = p1.idx;
    const [len1, d1] = p1.item, seg1 = len1 / d1;
    qs.push({ id: 'Q1', section: '填空题 · 两端都栽', kp: 'U7_KP1', type: 'number', unit: '棵', scratch: true, stem: `在全长 ${len1} 米的小路【一旁】栽树，每隔 ${d1} 米栽 1 棵（两端都要栽），一共需要栽（ ）棵树。`, svgSpec: { kind: 'treeLine', mode: 'both', totalLen: len1, dist: d1 }, answer: seg1 + 1, diag: `间隔数 = ${len1}÷${d1} = ${seg1} 个；两端都栽要 +1：${seg1} + 1 = ${seg1 + 1} 棵。` });

    const p2 = window.pickAvoid(POOLS.none, lastPicks.u7_2); picks.u7_2 = p2.idx;
    const [len2, d2] = p2.item, seg2 = len2 / d2;
    qs.push({ id: 'Q2', section: '填空题 · 两端都不栽', kp: 'U7_KP2', type: 'number', unit: '棵', scratch: true, stem: `教学楼和食堂之间相距 ${len2} 米，在两楼之间每隔 ${d2} 米栽 1 棵树（两端都不栽），一共栽（ ）棵树。`, svgSpec: { kind: 'treeLine', mode: 'none', totalLen: len2, dist: d2 }, answer: seg2 - 1, diag: `间隔数 = ${len2}÷${d2} = ${seg2}；两楼之间两端都不栽要 -1：${seg2} - 1 = ${seg2 - 1} 棵。` });

    const p3 = window.pickAvoid(POOLS.circle, lastPicks.u7_3); picks.u7_3 = p3.idx;
    const [len3, d3] = p3.item, seg3 = len3 / d3;
    qs.push({ id: 'Q3', section: '填空题 · 封闭圆形', kp: 'U7_KP3', type: 'number', unit: '棵', scratch: true, stem: `一个圆形人工湖周长 ${len3} 米，在湖边每隔 ${d3} 米栽 1 棵垂柳，一共需要（ ）棵垂柳。`, svgSpec: { kind: 'treeCircle', totalLen: len3, dist: d3 }, answer: seg3, diag: `封闭图形植树，棵数 = 间隔数 = ${len3} ÷ ${d3} = ${seg3} 棵（不加1也不减1）。` });

    qs.push({ id: 'Q4', section: '判断题 · 锯木头', kp: 'U7_KP4', type: 'tf', stem: '把一根木头锯成 5 段，一共需要锯 5 刀。', svgSpec: null, answer: '错', diag: '锯成 5 段只需要锯 5 - 1 = 4 刀（锯的次数 = 段数 - 1，相当于两端都不栽）！' });
    qs.push({ id: 'Q5', section: '判断题 · 爬楼梯', kp: 'U7_KP4', type: 'tf', stem: '小明从 1 楼走到 4 楼，一共走了 3 层楼梯。', svgSpec: null, answer: '对', diag: '从 1 楼到 4 楼共跨过 4 - 1 = 3 层间隔，完全正确！' });

    const len6 = [100, 120, 80][seq % 3], d6 = 10, sideOne = len6 / d6 + 1, bothSides = sideOne * 2;
    const c6 = window.makeShuffledChoices(bothSides, [sideOne, (len6 / d6) * 2, bothSides - 2], '盏');
    qs.push({ id: 'Q6', section: '选择题 · 两旁坑', kp: 'U7_KP1', type: 'choice', scratch: true, stem: `一条街道全长 ${len6} 米，在街道【两旁】每隔 ${d6} 米装一盏路灯（两端都装），一共要装（ ）。`, svgSpec: null, options: c6.options, answer: c6.answer, diag: `先算一旁：${len6}÷${d6}+1 = ${sideOne} 盏，注意是【两旁】，还要 ×2 得 ${bothSides} 盏！` });

    const p7 = window.pickAvoid(POOLS.saw, lastPicks.u7_7); picks.u7_7 = p7.idx;
    const [pieces, minPer, totMin] = p7.item;
    const c7 = window.makeShuffledChoices(totMin, [pieces * minPer, (pieces + 1) * minPer, totMin + minPer], '分钟');
    qs.push({ id: 'Q7', section: '选择题 · 锯木头', kp: 'U7_KP4', type: 'choice', scratch: true, stem: `工人师傅把一根木头锯成 ${pieces} 段，每锯一次需要 ${minPer} 分钟，全部锯完一共要（ ）分钟。`, svgSpec: null, options: c7.options, answer: c7.answer, diag: `锯成 ${pieces} 段只需锯 ${pieces - 1} 次，${pieces - 1} × ${minPer} = ${totMin} 分钟！` });

    const clockSec = [8, 10, 12][seq % 3], endChimes = [9, 11][seq % 2];
    const unitSec = clockSec / 4, ans8 = (endChimes - 1) * unitSec;
    const c8 = window.makeShuffledChoices(ans8, [endChimes * unitSec, ans8 + unitSec, clockSec * 2], '秒');
    qs.push({ id: 'Q8', section: '选择题 · 敲钟间隔', kp: 'U7_KP4', type: 'choice', scratch: true, stem: `大钟 5 下敲完用 ${clockSec} 秒，照这样算，敲 ${endChimes} 下需要（ ）秒。`, svgSpec: null, options: c8.options, answer: c8.answer, diag: `敲 5 下有 4 个间隔（每间隔 ${unitSec} 秒），敲 ${endChimes} 下有 ${endChimes - 1} 个间隔，用 ${ans8} 秒！` });

    const p9 = window.pickAvoid(POOLS.inv, lastPicks.u7_9); picks.u7_9 = p9.idx;
    const [trees9, dist9] = p9.item, segs9 = trees9 - 1, fullLen9 = segs9 * dist9;
    qs.push({
      id: 'Q9', section: '分步逆求路长', kp: 'U7_KP4', type: 'steps', scratch: true,
      stem: `园林工人在公路一旁栽树，从头到尾（两端都栽）一共栽了 ${trees9} 棵，相邻两棵树间距 ${dist9} 米。求公路全长：`,
      svgSpec: null,
      steps: [{ key: 's1', label: '① 一共有几个间隔 =', unit: '个', expected: segs9 }, { key: 'final', label: '② 公路全长 =', unit: 'm', expected: fullLen9 }],
      answer: fullLen9, diag: `${trees9} 棵树两端都栽共有 ${trees9}-1=${segs9} 个间隔，全长 = ${segs9}×${dist9} = ${fullLen9} 米！`
    });

    const sideTrees = 6 + (seq % 4), totalRing = (sideTrees - 1) * 4;
    qs.push({
      id: 'Q10', section: '正方形站队/植树', kp: 'U7_KP3', type: 'steps', scratch: true,
      stem: `一个正方形广场四周插彩旗（四个角上都要插 1 面），每条边上都插了 ${sideTrees} 面彩旗。一共要插多少面彩旗？`,
      svgSpec: null,
      steps: [{ key: 's1', label: '① 每条边有几个间隔 =', unit: '个', expected: sideTrees - 1 }, { key: 'final', label: '② 四周彩旗总数 =', unit: '面', expected: totalRing }],
      answer: totalRing, diag: `每边 ${sideTrees} 面就有 ${sideTrees - 1} 个间隔，四条边围成封闭一圈，总数 = (${sideTrees}-1)×4 = ${totalRing} 面（不能直接 ${sideTrees}×4 会把角重复算）！`
    });
    return { questions: qs, picks };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const r = round;
    if (kpId === 'U7_KP1') {
      const [len, d] = POOLS.both[(r + 1) % POOLS.both.length], one = len / d + 1;
      return [
        { id: `U7P1_1_${r}`, kp: kpId, type: 'number', unit: '棵', stem: `【通关题1】在 ${len} m 路一旁每隔 ${d} m 栽一棵（两端都栽），共栽（ ）棵。`, answer: one, diag: `${len}÷${d}+1 = ${one} 棵。` },
        { id: `U7P1_2_${r}`, kp: kpId, type: 'number', unit: '棵', stem: `【通关题2】还是上面那条路，如果公路【两旁】都要栽，一共要（ ）棵。`, answer: one * 2, diag: `两旁要 ×2：${one}×2 = ${one * 2} 棵！` }
      ];
    }
    if (kpId === 'U7_KP2') {
      const [len, d] = POOLS.none[(r + 1) % POOLS.none.length];
      return [
        { id: `U7P2_1_${r}`, kp: kpId, type: 'number', unit: '棵', stem: `【通关题1】两栋楼相距 ${len} m，其间每隔 ${d} m 栽一棵（两端不栽），共栽（ ）棵。`, answer: len / d - 1, diag: `${len}÷${d}-1 = ${len / d - 1} 棵。` },
        { id: `U7P2_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】两端都不栽树时，棵数比间隔数多 1。', answer: '错', diag: '两端都不栽，棵数比间隔数「少 1」（间隔数 - 1）！' }
      ];
    }
    if (kpId === 'U7_KP3') {
      const [len, d] = POOLS.circle[(r + 1) % POOLS.circle.length];
      return [
        { id: `U7P3_1_${r}`, kp: kpId, type: 'number', unit: '棵', stem: `【通关题1】周长 ${len} m 的圆形花坛，每隔 ${d} m 摆一盆花，共摆（ ）盆。`, answer: len / d, diag: `封闭图形棵数等于间隔数 = ${len / d} 盆。` },
        { id: `U7P3_2_${r}`, kp: kpId, type: 'number', unit: '面', stem: '【通关题2】正方形操场每边插 8 面旗（四角都插），四周一共（ ）面。', answer: 28, diag: '(8-1)×4 = 28 面（角上的不要重复数）！' }
      ];
    }
    const [trees, d] = POOLS.inv[(r + 1) % POOLS.inv.length];
    return [
      { id: `U7P4_1_${r}`, kp: kpId, type: 'number', unit: 'm', stem: `【通关题1】一排树两端都栽共 ${trees} 棵，相邻间隔 ${d} m，从第一棵到最后一棵相距（ ）m。`, answer: (trees - 1) * d, diag: `(${trees}-1)×${d} = ${(trees - 1) * d} m。` },
      { id: `U7P4_2_${r}`, kp: kpId, type: 'number', unit: '秒', stem: '【通关题2】王爷爷从 1 楼走到 3 楼用了 16 秒，照这样走到 6 楼要用（ ）秒。', answer: 40, diag: '1到3楼走2层间隔（每层 8 秒），1到6楼走5层，5×8=40 秒！' }
    ];
  }

  window.registerUnit({
    id: 'U7', num: '第七单元', title: '植树问题', shortTitle: '7 植树问题',
    desc: '两端栽/不栽、封闭图形、锯木头与爬楼梯',
    kps: KPS, renderWarmup, generatePaper, generateMicroPostPair
  });
})();
