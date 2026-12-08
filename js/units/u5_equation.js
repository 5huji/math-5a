// 第五单元：简易方程（人教版五上 2024版）
(function () {
  const KPS = [
    {
      id: 'U5_KP1', name: '用字母表示数与 a² vs 2a', formula: '数字与字母相乘可省略乘号（数字放前面如 4x）；a² = a × a，2a = a + a',
      pitfall: 'x² 和 2x 完全不同！当 x = 3 时，x² = 3×3 = 9，而 2x = 2×3 = 6！',
      video: { title: '用字母表示数（清华附小动画）', duration: '3分28秒', bvid: 'BV1mf421B7Qw', cid: '1600383115' }
    },
    {
      id: 'U5_KP2', name: '方程的意义与等式性质', formula: '含有未知数的等式叫做方程；等式两边同时加/减/乘/除同一个不为0的数，左右依然相等',
      pitfall: '必须同时满足两个条件才是方程：① 是等式（有 = 号） ② 含有未知数！6x + 5 ＞ 10 不是方程。',
      video: { title: '等式的性质（清华附小动画）', duration: '3分43秒', bvid: 'BV1Qy411z7aV', cid: '1600383430' }
    },
    {
      id: 'U5_KP3', name: '解标准方程 ax ± b = c', formula: '先把 ax 看成一个整体，两边同减/加 b，再两边同除以 a 求出 x',
      pitfall: '加变减、减变加！解方程 3x - 6 = 12 时，两边要「+6」变成 3x = 18，不能减成 6！',
      video: { title: '解加减乘除方程（清华附小动画）', duration: '3分51秒', bvid: 'BV1TZ421u7Xz', cid: '1600383584' }
    },
    {
      id: 'U5_KP4', name: '解稍复杂方程 a(x±b)=c / ax±bx=c', formula: '有括号先整体除以 a（或乘法分配律展开）；同字母项先合并，如 3x + 2x = 5x',
      pitfall: '如 a - x = b 型方程（减数是未知数），要先两边同加 x，再算减法，切忌直接做 a + b！',
      video: { title: '解稍复杂方程（阿力精讲）', duration: '4分01秒', bvid: 'BV1VH63YfERu', cid: '27610514253' }
    },
    {
      id: 'U5_KP5', name: '列方程解决实际问题', formula: '找题里关键句子写出等量关系 → 设未知数 x → 列方程并解出检验',
      pitfall: '遇到「比甲的 3 倍还少 5」或「两车相遇/和倍差倍」题，先把文字翻译成「谁 + 谁 = 总数」或「几倍 - 几 = 另一数」再列式！',
      video: { title: '列方程解决问题（清华附小动画）', duration: '4分30秒', bvid: 'BV1MT421Y7Wg', cid: '1600383776' }
    }
  ];

  const POOLS = {
    aSq: [3, 4, 5, 6, 7],
    stdEq: [
      { expr: '2x + 5 = 19', x: 7, a: 2, b: 5, op: '+', c: 19 },
      { expr: '3x - 4 = 17', x: 7, a: 3, b: 4, op: '-', c: 17 },
      { expr: '4x + 6 = 30', x: 6, a: 4, b: 6, op: '+', c: 30 },
      { expr: '5x - 8 = 22', x: 6, a: 5, b: 8, op: '-', c: 22 },
      { expr: '2x - 7 = 11', x: 9, a: 2, b: 7, op: '-', c: 11 }
    ],
    subX: [
      { expr: '18 - x = 7', x: 11, tot: 18, rem: 7 },
      { expr: '24 - x = 9', x: 15, tot: 24, rem: 9 },
      { expr: '30 - x = 14', x: 16, tot: 30, rem: 14 },
      { expr: '15 - x = 6', x: 9, tot: 15, rem: 6 }
    ],
    parenEq: [
      { expr: '2(x + 3) = 18', inner: 9, x: 6, a: 2, b: 3, c: 18 },
      { expr: '3(x - 2) = 15', inner: 5, x: 7, a: 3, b: -2, c: 15 },
      { expr: '4(x + 5) = 36', inner: 9, x: 4, a: 4, b: 5, c: 36 },
      { expr: '5(x - 4) = 25', inner: 5, x: 9, a: 5, b: -4, c: 25 }
    ],
    combineEq: [
      { expr: '3x + 2x = 35', coef: 5, x: 7 },
      { expr: '5x - 2x = 24', coef: 3, x: 8 },
      { expr: 'x + 4x = 45', coef: 5, x: 9 },
      { expr: '6x - x = 30', coef: 5, x: 6 }
    ],
    meetProb: [
      { dist: 360, v1: 50, v2: 40, t: 4 },
      { dist: 420, v1: 65, v2: 55, t: 3.5 },
      { dist: 270, v1: 48, v2: 42, t: 3 },
      { dist: 500, v1: 60, v2: 40, t: 5 }
    ]
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 先花 1 分钟回顾：解方程就是玩「跷跷板平衡游戏」！</h2>
        <p>等号就像天平中间的支点：左边加/减/乘/除什么，右边也必须跟着做一样的动作，最后左边只剩下 x 就赢了！</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>用字母表示数、方程意义、等式性质、解方程，以及列方程解应用题。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>不用再倒推算式烧脑！把未知数直接设成 x 顺着题意列等式，难题秒变简单！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 先分清 a²(a×a) 和 2a(2×a) → ② 两边同步消加减再消乘除 → ③ 算完代回验算！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① a² 和 2a 一眼分清</strong><span class="tag" id="wtag-1">点下面对比</span></div>
          <div class="magic-visual">
            <div style="font-size:15.5px;font-weight:800;">当 a = 5 时：</div>
            <div style="font-size:15px;font-weight:800;color:#DC2626;">a² = 5 × 5 = <span id="u5-w1a">?</span></div>
            <div style="font-size:15px;font-weight:800;color:#2563EB;">2a = 2 × 5 = <span id="u5-w1b">?</span></div>
          </div>
          <div class="magic-formula">a² 是两个 a 相乘，不是乘 2！</div>
          <button class="magic-btn" onclick="u5Warm(1)">🔍 揭晓 5² vs 2×5</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 天平平衡拆盒解方程</strong><span class="tag" id="wtag-2">点下面拆盒</span></div>
          <div class="magic-visual" id="u5-w2-svg">${window.SVG_BUILDERS.eqScale({ leftText: '2x + 3', rightText: '11' })}</div>
          <div class="magic-formula" id="u5-w2-txt">第一步：两边同时减 3 → 2x = ?</div>
          <button class="magic-btn" onclick="u5Warm(2)">⚖️ 天平两边减 3 再 ÷2</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 顺向思维列方程</strong><span class="tag" id="wtag-3">点下面列式</span></div>
          <div class="magic-visual" style="font-size:14px;font-weight:700;color:#334155;">
            <div>“苹果有 28 个，比梨的 3 倍多 4 个”</div>
            <div id="u5-w3" style="color:#16A34A;font-weight:900;">设梨有 x 个 → 方程是 ?</div>
          </div>
          <div class="magic-formula">先写等量关系：梨×3 + 4 = 苹果</div>
          <button class="magic-btn" onclick="u5Warm(3)">✏️ 列出等量方程</button>
        </div>
      </div>
    `;
  }

  window.u5Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面演示';
    tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) {
      document.getElementById('u5-w1a').textContent = on ? '25' : '?';
      document.getElementById('u5-w1b').textContent = on ? '10' : '?';
    }
    if (n === 2) {
      document.getElementById('u5-w2-svg').innerHTML = window.SVG_BUILDERS.eqScale(on ? { leftText: 'x', rightText: '4' } : { leftText: '2x + 3', rightText: '11' });
      document.getElementById('u5-w2-txt').textContent = on ? '2x = 8 → 两边再÷2得 x = 4' : '第一步：两边同时减 3 → 2x = ?';
    }
    if (n === 3) document.getElementById('u5-w3').textContent = on ? '3x + 4 = 28（解得 x = 8）' : '设梨有 x 个 → 方程是 ?';
  };

  function generatePaper(tier, seq, lastPicks = {}) {
    const picks = {};
    const qs = [];
    const a1 = POOLS.aSq[seq % POOLS.aSq.length];
    qs.push({ id: 'Q1', section: '填空题 · 代数式求值', kp: 'U5_KP1', type: 'number', unit: '', scratch: true, stem: `当 x = ${a1} 时，x² + 2x = （ ）。`, svgSpec: null, answer: a1 * a1 + 2 * a1, diag: `x² = ${a1}×${a1} = ${a1 * a1}，2x = 2×${a1} = ${2 * a1}，相加得 ${a1 * a1 + 2 * a1}！` });

    const p2 = window.pickAvoid(POOLS.stdEq, lastPicks.u5_2); picks.u5_2 = p2.idx;
    const eq2 = p2.item;
    qs.push({ id: 'Q2', section: '解方程', kp: 'U5_KP3', type: 'number', unit: '', scratch: true, stem: `如图天平保持平衡，解方程 ${eq2.expr}，x = （ ）。`, svgSpec: { kind: 'eqScale', leftText: eq2.expr.split('=')[0].trim(), rightText: eq2.expr.split('=')[1].trim() }, answer: eq2.x, diag: `先把 ${eq2.a}x 看成整体，${eq2.op === '+' ? `两边同减 ${eq2.b}` : `两边同加 ${eq2.b}`} 得 ${eq2.a}x = ${eq2.a * eq2.x}，所以 x = ${eq2.x}。` });

    const p3 = window.pickAvoid(POOLS.combineEq, lastPicks.u5_3); picks.u5_3 = p3.idx;
    const eq3 = p3.item;
    qs.push({ id: 'Q3', section: '解合并同类项方程', kp: 'U5_KP4', type: 'number', unit: '', scratch: true, stem: `解方程：${eq3.expr}，那么 x = （ ）。`, svgSpec: null, answer: eq3.x, diag: `先合并左边同类项得到 ${eq3.coef}x = ${eq3.coef * eq3.x}，两边同除以 ${eq3.coef} 得 x = ${eq3.x}。` });

    qs.push({ id: 'Q4', section: '判断题 · 方程定义', kp: 'U5_KP2', type: 'tf', stem: '式子 4x + 8 ＞ 20 因为含有未知数 x，所以它是一个方程。', svgSpec: null, answer: '错', diag: '方程必须同时满足「含有未知数」和「是等式（有=号）」，带＞号的叫不等式！' });
    qs.push({ id: 'Q5', section: '判断题 · 平方辨析', kp: 'U5_KP1', type: 'tf', stem: '无论 a 等于多少，a² 都一定等于 2a。', svgSpec: null, answer: '错', diag: 'a² = a×a，2a = 2×a，只有当 a=0 或 a=2 时才相等，其他数全不等！' });

    const c6 = window.makeTextChoices('5x - 3 = 22', ['5x + 3 > 20', '12 + 8 = 20', '7a + 4b']);
    qs.push({ id: 'Q6', section: '选择题 · 找方程', kp: 'U5_KP2', type: 'choice', stem: '下面四个式子中，【是方程】的是（ ）。', svgSpec: null, options: c6.options, answer: c6.answer, diag: '只有 5x - 3 = 22 既含有未知数又是等式！' });

    const p7 = window.pickAvoid(POOLS.subX, lastPicks.u5_7); picks.u5_7 = p7.idx;
    const sx = p7.item;
    const c7 = window.makeShuffledChoices(sx.x, [sx.tot + sx.rem, sx.tot - sx.x, sx.x + 2], '');
    qs.push({ id: 'Q7', section: '选择题 · 减数是未知数', kp: 'U5_KP4', type: 'choice', scratch: true, stem: `方程 ${sx.expr} 的解是 x = （ ）。`, svgSpec: null, options: c7.options, answer: c7.answer, diag: `减数 x = 被减数 ${sx.tot} - 差 ${sx.rem} = ${sx.x}！（最怕算成 ${sx.tot}+${sx.rem}！）` });

    const cost8 = [3, 4, 5][seq % 3], base8 = [12, 15, 18][seq % 3];
    const c8 = window.makeTextChoices(`${base8} + ${cost8}a`, [`${base8} - ${cost8}a`, `${(base8 + cost8)}a`, `${cost8} + ${base8}a`]);
    qs.push({ id: 'Q8', section: '选择题 · 用字母表示数量', kp: 'U5_KP1', type: 'choice', stem: `买一支钢笔 ${base8} 元，每个练习本 ${cost8} 元，买了 1 支钢笔和 a 个练习本一共花了（ ）元。`, svgSpec: null, options: c8.options, answer: c8.answer, diag: `总价 = 钢笔 ${base8} 元 + a 本的 ${cost8}a 元 = ${base8} + ${cost8}a。` });

    const p9 = window.pickAvoid(POOLS.parenEq, lastPicks.u5_9); picks.u5_9 = p9.idx;
    const pe = p9.item;
    qs.push({
      id: 'Q9', section: '分步解带括号方程', kp: 'U5_KP4', type: 'steps', scratch: true,
      stem: `请分步解方程：${pe.expr}`, svgSpec: null,
      steps: [{ key: 's1', label: `① 先求括号里 x ${pe.b > 0 ? '+ ' + pe.b : '- ' + Math.abs(pe.b)} =`, unit: '', expected: pe.inner }, { key: 'final', label: '② 最终解得 x =', unit: '', expected: pe.x }],
      answer: pe.x, diag: `两边同除以 ${pe.a} 得括号部分 = ${pe.c}÷${pe.a}=${pe.inner}，再算出 x = ${pe.x}。`
    });

    if (tier === 'basic') {
      const mul10 = 3, add10 = 4, ans10 = 6 + (seq % 4);
      const tot10 = mul10 * ans10 + add10;
      qs.push({
        id: 'Q10', section: '分步列方程应用题', kp: 'U5_KP5', type: 'steps', scratch: true,
        stem: `校园里有月季花 ${tot10} 盆，比牡丹花的 ${mul10} 倍还多 ${add10} 盆。设牡丹花有 x 盆，请完成下面填空：`,
        svgSpec: null,
        steps: [{ key: 's1', label: `① ${mul10}x =`, unit: '盆', expected: tot10 - add10 }, { key: 'final', label: '② 牡丹花 x =', unit: '盆', expected: ans10 }],
        answer: ans10, diag: `等量关系：${mul10}x + ${add10} = ${tot10} → ${mul10}x = ${tot10 - add10} → x = ${ans10} 盆。`
      });
    } else {
      const mp = POOLS.meetProb[seq % POOLS.meetProb.length];
      qs.push({
        id: 'Q10', section: '列方程解相遇问题', kp: 'U5_KP5', type: 'steps', scratch: true,
        stem: `甲乙两地相距 ${mp.dist} km，两车同时相向出发，甲每小时行 ${mp.v1} km，乙每小时行 ${mp.v2} km。设 x 小时相遇：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 两车速度和 (v甲+v乙) =', unit: 'km/时', expected: mp.v1 + mp.v2 }, { key: 'final', label: '② 相遇时间 x =', unit: '小时', expected: mp.t }],
        answer: mp.t, diag: `方程 (${mp.v1}+${mp.v2})x = ${mp.dist} → ${mp.v1 + mp.v2}x = ${mp.dist} → x = ${mp.t} 小时。`
      });
    }
    return { questions: qs, picks };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const r = round;
    if (kpId === 'U5_KP1') {
      const a = POOLS.aSq[(r + 1) % POOLS.aSq.length];
      return [
        { id: `U5P1_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】当 a = ${a} 时，a² - 2a = （ ）。`, answer: a * a - 2 * a, diag: `${a}²=${a * a}，2a=${2 * a}，差为 ${a * a - 2 * a}。` },
        { id: `U5P1_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】当 x = 2 时，x² 和 2x 正好相等。', answer: '对', diag: '2×2 = 4，2² = 4，只有 0 和 2 时相等！' }
      ];
    }
    if (kpId === 'U5_KP2') {
      return [
        { id: `U5P2_1_${r}`, kp: kpId, type: 'tf', stem: '【通关题1】所有的等式都是方程。', answer: '错', diag: '像 3+5=8 是等式但没有未知数，不是方程！方程一定有未知数。' },
        { id: `U5P2_2_${r}`, kp: kpId, type: 'choice', stem: '【通关题2】如果 x = y，下面式子【不成立】的是（ ）。', options: [{ k: 'A', label: 'A. x+5 = y+5' }, { k: 'B', label: 'B. 3x = 3y' }, { k: 'C', label: 'C. x-2 = y+2' }, { k: 'D', label: 'D. x÷4 = y÷4' }], answer: 'C', diag: '左边减 2、右边加 2，天平立刻倾斜不相等了！' }
      ];
    }
    if (kpId === 'U5_KP3') {
      const eq = POOLS.stdEq[(r + 1) % POOLS.stdEq.length];
      return [
        { id: `U5P3_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】解方程 ${eq.expr}，x = （ ）。`, answer: eq.x, diag: `一步步消掉常数和系数，解得 x = ${eq.x}。` },
        { id: `U5P3_2_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题2】x = 5 是方程 4x + ( ) = 27 的解？`, answer: 7, diag: '把 x=5 代入得 20 + () = 27，所以填 7！' }
      ];
    }
    if (kpId === 'U5_KP4') {
      const pe = POOLS.parenEq[(r + 1) % POOLS.parenEq.length];
      const sx = POOLS.subX[(r + 1) % POOLS.subX.length];
      return [
        { id: `U5P4_1_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题1】解方程：${pe.expr}，x = （ ）。`, answer: pe.x, diag: `先两边除以 ${pe.a} 得 ${pe.inner}，再算出 x = ${pe.x}。` },
        { id: `U5P4_2_${r}`, kp: kpId, type: 'number', unit: '', stem: `【通关题2】解方程：${sx.expr}，x = （ ）。`, answer: sx.x, diag: `x = ${sx.tot} - ${sx.rem} = ${sx.x}。` }
      ];
    }
    const mp = POOLS.meetProb[(r + 1) % POOLS.meetProb.length];
    return [
      { id: `U5P5_1_${r}`, kp: kpId, type: 'number', unit: '小时', stem: `【通关题1】AB 相距 ${mp.dist} km，两车同时相向开出，速度分别是 ${mp.v1} 和 ${mp.v2} km/时，几小时相遇？`, answer: mp.t, diag: `(${mp.v1}+${mp.v2})x=${mp.dist} → x=${mp.t}。` },
      { id: `U5P5_2_${r}`, kp: kpId, type: 'number', unit: '只', stem: '【通关题2】桃树和梨树共 60 棵，桃树是梨树的 3 倍，梨树有（ ）棵。', answer: 15, diag: '设梨树 x 棵，x + 3x = 60 → 4x = 60 → x = 15 棵。' }
    ];
  }

  window.registerUnit({
    id: 'U5', num: '第五单元', title: '简易方程', shortTitle: '5 简易方程',
    desc: '字母表示数、等式性质、解方程与列方程应用',
    kps: KPS, renderWarmup, generatePaper, generateMicroPostPair
  });
})();
