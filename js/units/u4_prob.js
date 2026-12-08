// 第四单元：可能性（人教版五上 2024版）
(function () {
  const KPS = [
    {
      id: 'U4_KP1', name: '确定事件与不确定性', formula: '必然发生用「一定」，绝对不会发生用「不可能」，可能发生也可能不发生用「可能」',
      pitfall: '写「明天一定下雨」是错的（天气是不确定的“可能”）；「太阳一定从东方升起」才是客观规律！',
      video: { title: '不确定性（清华附小动画）', duration: '3分36秒', bvid: 'BV1z6421Z7Ss', cid: '1600382847' }
    },
    {
      id: 'U4_KP2', name: '摸球可能性大小比较', formula: '总数一定时，哪种颜色的球数量越多，摸到的可能性就越大；数量越少，可能性越小',
      pitfall: '「可能性大」不等于「每次一定能摸到」！即使袋里有 99 个红球、1 个蓝球，也有可能摸出蓝球！',
      video: { title: '摸球游戏（清华附小动画）', duration: '4分30秒', bvid: 'BV17i421e79P', cid: '1600383003' }
    },
    {
      id: 'U4_KP3', name: '可能性反推与游戏公平性', formula: '游戏公平 ⇔ 双方获胜的可能性完全相等（如掷骰子单双数各 3 个面）',
      pitfall: '判断游戏公不公平，要数清楚「满足甲方条件的有几个数，满足乙方条件的有几个数」，数量相等才公平！',
      video: { title: '可能性的大小与公平性（阿力精讲）', duration: '3分44秒', bvid: 'BV1sZkFYpEWC', cid: '27399226896' }
    }
  ];

  const POOLS = {
    jars: [
      { red: 7, blue: 2, yellow: 1 },
      { red: 2, blue: 6, yellow: 3 },
      { red: 5, blue: 5, yellow: 0 },
      { red: 1, blue: 4, yellow: 6 }
    ],
    certain: [
      { stem: '盒子里全是 8 个白球，任意摸出 1 个，（）是红球。', ans: '不可能', wr: ['一定', '可能', '大概率'], msg: '盒子里一个红球都没有，所以「不可能」摸出红球。' },
      { stem: '盒子里全是 6 个红球，任意摸出 1 个，（）是红球。', ans: '一定', wr: ['可能', '不可能', '不一定'], msg: '盒子里只有红球，摸出来「一定」是红球。' },
      { stem: '太阳（）从西边升起。', ans: '不可能', wr: ['一定', '可能', '偶尔'], msg: '客观规律太阳从东边升起，从西边升起「不可能」。' },
      { stem: '明天中午（）会下雨。', ans: '可能', wr: ['一定', '不可能', '必然'], msg: '天气变化是不确定事件，用「可能」。' }
    ]
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 先花 1 分钟回顾：谁数量多，谁被摸到的可能性就大！</h2>
        <p>把不可能发生、一定会发生、可能发生分清楚；数量一样多，游戏才公平！</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>判断一定/可能/不可能、比较摸球/抽签可能性大小、判断游戏规则公不公平。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>猜拳、抛硬币决定先手、商场抽奖概率判断全靠可能性思维！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 看清盒子有没有这个颜色 → ② 数谁的个数最多 → ③ 个数相等才算公平！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 透明摸球盒实验</strong><span class="tag" id="wtag-1">点下面摸球</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.ballJar({ red: 7, blue: 2, yellow: 0 })}<div id="u4-w1" style="font-weight:800;color:#1E3A8A;">7红 2蓝：哪种球可能性大？</div></div>
          <div class="magic-formula">数量越多，摸到可能性越大</div>
          <button class="magic-btn" onclick="u4WarmDraw()">🎲 模拟摇晃摸 10 次</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 确定 vs 不确定</strong><span class="tag" id="wtag-2">点下面展开</span></div>
          <div class="magic-visual" style="font-size:14.5px;font-weight:700;color:#334155;">
            <div>全是红球 → <span id="u4-w2a" style="color:#DC2626;">?</span></div>
            <div>红黄都有 → <span id="u4-w2b" style="color:#2563EB;">?</span></div>
            <div>没有绿球 → <span id="u4-w2c" style="color:#64748B;">?</span></div>
          </div>
          <div class="magic-formula">一定 / 可能 / 不可能</div>
          <button class="magic-btn" onclick="u4Warm(2)">💡 揭晓三大判断词</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 骰子公平性检验</strong><span class="tag" id="wtag-3">点下面检验</span></div>
          <div class="magic-visual" style="font-size:14px;font-weight:700;color:#334155;">
            <div>规则A：单数(1,3,5)胜 vs 双数(2,4,6)胜 → <span id="u4-w3a">?</span></div>
            <div>规则B：大于3(4,5,6)胜 vs 小于3(1,2)胜 → <span id="u4-w3b">?</span></div>
          </div>
          <div class="magic-formula">双方机会完全相等才公平！</div>
          <button class="magic-btn" onclick="u4Warm(3)">⚖️ 检验公平性</button>
        </div>
      </div>
    `;
  }

  window.u4WarmDraw = function () {
    let r = 0, b = 0;
    for (let i = 0; i < 10; i++) (Math.random() < 7 / 9 ? r++ : b++);
    document.getElementById('u4-w1').textContent = `刚刚摸了10次：红 ${r} 次，蓝 ${b} 次！（红球多）`;
    document.getElementById('wcard-1').classList.add('awakened');
    const tag = document.getElementById('wtag-1');
    tag.textContent = '✓ 已体验'; tag.className = 'tag ok';
  };

  window.u4Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面展开';
    tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 2) {
      document.getElementById('u4-w2a').textContent = on ? '一定摸出红球' : '?';
      document.getElementById('u4-w2b').textContent = on ? '可能摸出红球' : '?';
      document.getElementById('u4-w2c').textContent = on ? '不可能摸出绿球' : '?';
    }
    if (n === 3) {
      document.getElementById('u4-w3a').textContent = on ? '公平（各3个）' : '?';
      document.getElementById('u4-w3b').textContent = on ? '不公平（3对2）' : '?';
    }
  };

  function generatePaper(tier, seq, lastPicks = {}) {
    const picks = {};
    const qs = [];
    const p1 = window.pickAvoid(POOLS.certain, lastPicks.u4_1); picks.u4_1 = p1.idx;
    const c1 = window.makeTextChoices(p1.item.ans, p1.item.wr);
    qs.push({ id: 'Q1', section: '选择题 · 事件确定性', kp: 'U4_KP1', type: 'choice', stem: p1.item.stem, svgSpec: null, options: c1.options, answer: c1.answer, diag: p1.item.msg });

    const j2 = POOLS.jars[seq % POOLS.jars.length];
    const maxCol = j2.red > j2.blue && j2.red > j2.yellow ? '红球' : (j2.blue > j2.red && j2.blue > j2.yellow ? '蓝球' : (j2.yellow > j2.red && j2.yellow > j2.blue ? '黄球' : '一样大'));
    const opts2 = maxCol === '一样大' ? ['红球大', '蓝球大', '无法确定'] : ['红球', '蓝球', '黄球'].filter(x => x !== maxCol).concat(['完全一样']);
    const c2 = window.makeTextChoices(maxCol, opts2);
    qs.push({ id: 'Q2', section: '看图选可能性', kp: 'U4_KP2', type: 'choice', stem: '如图盒子里装了不同颜色的球，任意摸 1 个，摸到哪种颜色可能性最大？', svgSpec: { kind: 'ballJar', red: j2.red, blue: j2.blue, yellow: j2.yellow }, options: c2.options, answer: c2.answer, diag: `数量最多的颜色可能性最大（红${j2.red}、蓝${j2.blue}、黄${j2.yellow}），选「${maxCol}」。` });

    const r3 = 5 + (seq % 4), b3 = 2 + (seq % 2);
    qs.push({ id: 'Q3', section: '填空题 · 最少添加', kp: 'U4_KP2', type: 'number', unit: '个', scratch: true, stem: `袋里有 ${r3} 个红球和 ${b3} 个蓝球，至少再往袋里放（ ）个蓝球，才能使摸到蓝球的可能性比红球大？`, svgSpec: { kind: 'ballJar', red: r3, blue: b3, yellow: 0 }, answer: (r3 + 1) - b3, diag: `要超过 ${r3} 个至少需要 ${r3 + 1} 个蓝球，已有 ${b3} 个，所以至少再放 ${r3 + 1}-${b3}=${r3 + 1 - b3} 个。` });

    qs.push({ id: 'Q4', section: '判断题', kp: 'U4_KP2', type: 'tf', stem: '口袋里有 99 个白球和 1 个黑球，任意摸出 1 个球，一定是白球。', svgSpec: null, answer: '错', diag: '白球可能性非常大，但黑球也有 1 个，所以只是「可能」是白球，不是「一定」！' });
    qs.push({ id: 'Q5', section: '判断题 · 独立事件', kp: 'U4_KP2', type: 'tf', stem: '一枚硬币连续抛了 4 次都是正面朝上，第 5 次抛一定是反面朝上。', svgSpec: null, answer: '错', diag: '每一次抛硬币都是独立的！第 5 次正反面朝上的可能性依然一样大（各占一半）。' });
    qs.push({ id: 'Q6', section: '判断题 · 骰子公平', kp: 'U4_KP3', type: 'tf', stem: '抛正方体骰子（1~6），掷出大于 3 的小明赢，掷出小于 4 的小红赢，这个规则是公平的。', svgSpec: null, answer: '对', diag: '大于 3 有 {4, 5, 6} 共 3 个，小于 4 有 {1, 2, 3} 共 3 个，可能性一样大，公平！' });

    const drawN = 16 + (seq % 3) * 2;
    const c7 = window.makeTextChoices('黑棋子多', ['白棋子多', '两种一样多', '无法猜测']);
    qs.push({ id: 'Q7', section: '选择题 · 实验反推', kp: 'U4_KP3', type: 'choice', stem: `盒子里有黑白两种棋子，小敏摸一次记下颜色再放回，连摸 20 次：摸到黑棋 ${drawN} 次、白棋 ${20 - drawN} 次。盒子里大概率（ ）。`, svgSpec: null, options: c7.options, answer: c7.answer, diag: `黑棋摸出的次数（${drawN} 次）远多于白棋（${20 - drawN} 次），说明盒子里黑棋子多！` });

    const fairCards = [
      { stem: '用数字卡片 1, 2, 3, 4 抽一张，抽到（ ）游戏才公平？', ok: '单数甲赢，双数乙赢', wr: ['大于 1 甲赢，等于 1 乙赢', '2 的倍数甲赢，3 的倍数乙赢', '小于 4 甲赢，等于 4 乙赢'], msg: '1~4 中单数(1,3)有2个，双数(2,4)也有2个，机会相等才公平！' },
      { stem: '从 1~6 六张牌中任抽一张，下面哪条规则【不公平】？', ok: '抽到大于 4 甲赢，小于 4 乙赢', wr: ['抽到单数甲赢，双数乙赢', '抽到 1~3 甲赢，4~6 乙赢', '抽到质数(2,3,5)甲赢，其余(1,4,6)乙赢'], msg: '大于 4 只有 {5,6} 2 张，小于 4 有 {1,2,3} 3 张，双方不相等，不公平！' }
    ];
    const fc = fairCards[seq % fairCards.length];
    const c8 = window.makeTextChoices(fc.ok, fc.wr);
    qs.push({ id: 'Q8', section: '选择题 · 游戏公平性', kp: 'U4_KP3', type: 'choice', stem: fc.stem, svgSpec: null, options: c8.options, answer: c8.answer, diag: fc.msg });

    const tot9 = 10 + (seq % 3) * 2, r9 = 3 + (seq % 2);
    qs.push({
      id: 'Q9', section: '分步设计公平袋', kp: 'U4_KP3', type: 'steps', scratch: true,
      stem: `箱子里一共放 ${tot9} 个球（只有红球和蓝球），目前放入了 ${r9} 个红球。要使摸到红球和蓝球的可能性相等（先再补红球或直接放蓝球达到公平）：`,
      svgSpec: null,
      steps: [{ key: 's1', label: '① 公平时红球应有 =', unit: '个', expected: tot9 / 2 }, { key: 'final', label: '② 还要再放几个红球 =', unit: '个', expected: tot9 / 2 - r9 }],
      answer: tot9 / 2 - r9, diag: `总共 ${tot9} 个球，公平就要各占一半即 ${tot9 / 2} 个！已有 ${r9} 个红球，还差 ${tot9 / 2 - r9} 个。`
    });

    const p10 = window.pickAvoid(POOLS.certain, lastPicks.u4_10 !== undefined ? lastPicks.u4_10 : p1.idx); picks.u4_10 = p10.idx;
    const c10 = window.makeTextChoices(p10.item.ans, p10.item.wr);
    qs.push({ id: 'Q10', section: '选择题 · 生活可能性', kp: 'U4_KP1', type: 'choice', stem: p10.item.stem, svgSpec: null, options: c10.options, answer: c10.answer, diag: p10.item.msg });
    return { questions: qs, picks };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const r = round;
    if (kpId === 'U4_KP1') {
      const ce = POOLS.certain[(r + 1) % POOLS.certain.length];
      const ch = window.makeTextChoices(ce.ans, ce.wr);
      return [
        { id: `U4P1_1_${r}`, kp: kpId, type: 'choice', stem: `【通关题1】${ce.stem}`, options: ch.options, answer: ch.answer, diag: ce.msg },
        { id: `U4P1_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】在装满黄球的盒子里任意摸一个，摸出黄球是「必然事件（一定）」。', answer: '对', diag: '盒子里全是黄球，一定摸出黄球！' }
      ];
    }
    if (kpId === 'U4_KP2') {
      const rNum = 4 + (r % 3), bNum = 2;
      return [
        { id: `U4P2_1_${r}`, kp: kpId, type: 'number', unit: '个', stem: `【通关题1】袋里有 ${rNum} 个红球、${bNum} 个黄球，再加（ ）个黄球就让黄球可能性反超红球？`, answer: (rNum + 1) - bNum, diag: `超过 ${rNum} 至少要 ${rNum + 1} 个，所以再放 ${rNum + 1 - bNum} 个。` },
        { id: `U4P2_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】有 8 个红球和 1 个白球，摸一次可能摸到白球。', answer: '对', diag: '数量少只是可能性小，不是“不可能”！' }
      ];
    }
    return [
      { id: `U4P3_1_${r}`, kp: kpId, type: 'tf', stem: '【通关题1】掷骰子（1~6），小于 3 算甲赢，大于 4 算乙赢，游戏规则公平。', answer: '对', diag: '小于3有{1,2}两个，大于4有{5,6}两个，个数相等，公平！' },
      { id: `U4P3_2_${r}`, kp: kpId, type: 'number', unit: '个', stem: '【通关题2】袋里放 10 个球（红蓝两种），想让摸红蓝一样公平，应该放（ ）个红球。', answer: 5, diag: '各放 10÷2 = 5 个才完全公平！' }
    ];
  }

  window.registerUnit({
    id: 'U4', num: '第四单元', title: '可能性', shortTitle: '4 可能性',
    desc: '确定/不确定事件、可能性大小与游戏公平',
    kps: KPS, renderWarmup, generatePaper, generateMicroPostPair
  });
})();
