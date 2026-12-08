// 第六单元：多边形的面积（人教版五上 2024版 · 继承已核验版题目与视频）
(function () {
  const KPS = [
    {
      id: 'U6_KP1', name: '平行四边形面积与高', formula: 'S = 底 × 对应的高（不除以 2）',
      pitfall: '高必须垂直于对应的底（认准直角符号∟），绝不用底 × 斜边；拉动长方形木框：周长不变、面积变小。',
      video: { title: '平行四边形的面积（清华附小动画）', duration: '3分28秒', bvid: 'BV1Fy411B7yE', cid: '1600383870' }
    },
    {
      id: 'U6_KP2', name: '三角形面积与反求高', formula: 'S = 底 × 高 ÷ 2 ｜ 反求高：h = 2S ÷ 底',
      pitfall: '算面积最容易漏掉「÷ 2」；反求高/底时要先让「面积 × 2」，不能直接面积 ÷ 底！',
      video: { title: '三角形的面积（清华附小动画）', duration: '3分40秒', bvid: 'BV1hZ421M7gy', cid: '1600383973' }
    },
    {
      id: 'U6_KP3', name: '梯形面积与靠墙篱笆', formula: 'S = (上底 + 下底) × 高 ÷ 2',
      pitfall: '靠墙围篱笆时，墙的那一边不计入篱笆总长！用「篱笆长 - 高 = 上底 + 下底」直接打包代入公式，别漏 ÷ 2。',
      video: { title: '梯形的面积与篱笆问题（阿力精讲）', duration: '4分27秒', bvid: 'BV1uk67YzELb', cid: '27621920308' }
    },
    {
      id: 'U6_KP4', name: '等底等高与面积关系', formula: '等底等高三角形面积相等；等底等高时平行四边形面积是三角形的 2 倍',
      pitfall: '必须是「等底等高」才有 2 倍关系！光说平行四边形是三角形 2 倍（没说等底等高）是错题！',
      video: { title: '等底等高的面积秘密（袁老师动画）', duration: '2分06秒', bvid: 'BV1KU4y1Q7fg', cid: '757502131' }
    },
    {
      id: 'U6_KP5', name: '组合图形分割与添补', formula: '分割法：拆成基本图形相加 ｜ 添补法：大矩形 − 缺口图形',
      pitfall: '算组合图形先标每条边的实际长度，减去小三角形时别忘三角形面积要「÷ 2」！',
      video: { title: '组合图形割补法（清华附小动画）', duration: '4分13秒', bvid: 'BV1rT421a7ac', cid: '1600384091' }
    },
    {
      id: 'U6_KP6', name: '单位统一与方格估算', formula: '1 m = 10 dm = 100 cm ｜ 估算 = 满格数 + 不满一格数 ÷ 2',
      pitfall: '底是米(m)、高是厘米(cm)必须先统一单位再乘；数方格别把不满一格当整格数！',
      video: { title: '不规则图形估算（阿力精讲）', duration: '4分17秒', bvid: 'BV1wZ67YbEpw', cid: '27622050575' }
    }
  ];

  const POOLS = {
    bPara: [[7, 4], [8, 5], [9, 4], [6, 5], [10, 6], [8, 7]],
    bTri: [[6, 4], [8, 5], [10, 6], [7, 4], [12, 5], [9, 4]],
    bTrap: [[3, 5, 4], [4, 6, 5], [2, 6, 3], [5, 7, 4], [3, 7, 6]],
    bUnit: [[30, 5], [40, 6], [20, 7], [50, 4], [60, 5]],
    bGrid: [[12, 8], [14, 10], [10, 8], [16, 6], [11, 10]],
    bEq: [{ mode: 'p2t', p: 24, t: 12 }, { mode: 'p2t', p: 36, t: 18 }, { mode: 't2p', p: 30, t: 15 }, { mode: 'p2t', p: 20, t: 10 }],
    bRect: [[6, 5], [8, 4], [7, 6], [9, 5]],
    bTriAdd: [[6, 4], [8, 3], [5, 4], [6, 6]],
    bLShape: [[8, 5, 3, 2], [9, 4, 3, 2], [10, 6, 4, 2], [7, 5, 2, 3]],
    sParaSlant: [[8, 6, 5], [10, 8, 6], [12, 9, 7], [9, 7, 5], [11, 8, 6]],
    sTriInv: [[24, 8, 6], [30, 10, 6], [18, 6, 6], [28, 7, 8], [36, 9, 8]],
    sUnit: [[4, 50, 2], [6, 50, 3], [5, 40, 2], [8, 50, 4], [5, 60, 3]],
    sTF1: [
      { stem: '两个面积相等的三角形，一定能拼成一个平行四边形。', ans: '错', msg: '必须是「完全一样」（形状和大小都相同）的两个三角形才能拼成平行四边形！' },
      { stem: '三角形的底扩大到原来的 2 倍，高不变，面积也扩大到原来的 2 倍。', ans: '对', msg: 'S = 底 × 高 ÷ 2，高不变，底×2 则面积×2！' }
    ],
    sTF2: [
      { stem: '把长方形木框拉成平行四边形，周长不变，面积变小了。', ans: '对', msg: '四条边长度没变（周长不变），但高变矮了，所以面积变小！' },
      { stem: '平行四边形的面积一定是三角形面积的 2 倍。', ans: '错', msg: '少了前提「等底等高」！没说等底等高就不能比。' }
    ],
    sPyth: [[6, 8, 10], [3, 4, 5], [9, 12, 15], [5, 12, 13]],
    sTrap: [[4, 8, 5], [6, 10, 4], [5, 9, 6], [3, 7, 6], [4, 10, 5]],
    sParBase: [6, 8, 5, 10],
    sHouse: [[6, 4, 2], [8, 5, 3], [10, 4, 2], [8, 4, 3]],
    sCut: [[10, 6, 4, 3], [12, 8, 4, 3], [10, 8, 6, 4], [12, 6, 4, 4]],
    sFence: [[28, 8], [36, 10], [26, 6], [32, 8], [30, 10]]
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 先花 1 分钟回顾：这一单元其实只有一个“转化魔法”！</h2>
        <p>不用死记硬背！点下面 3 张变形卡看看它们是怎么变成“长方形”的，唤醒记忆后再开始小测。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>通过剪、拼、补，把平行四边形、三角形、梯形和组合图形变成早就学过的长方形。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>算房间地板、菜地面积、包装剪纸都不是规则长方形，学会“把未知变已知”终身受用！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 先看单位统不统一 → ② 认准直角符号 ∟ 找对应高 → ③ 查清楚要不要 ÷2！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 平行四边形</strong><span class="tag" id="wtag-1">点下面变形</span></div>
          <div class="magic-visual">
            <svg viewBox="0 0 260 110" style="max-width:240px;">
              <polygon points="65,20 205,20 165,92 65,92" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
              <g id="w-para-tri" class="anim-piece"><polygon points="65,20 65,92 25,92" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/><line x1="65" y1="20" x2="65" y2="92" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/></g>
            </svg>
          </div>
          <div class="magic-formula">S = 底 × 高（不除以 2）</div>
          <button class="magic-btn" onclick="u6Warm(1)">✂️ 剪移拼成长方形</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 三角形</strong><span class="tag" id="wtag-2">点下面变形</span></div>
          <div class="magic-visual">
            <svg viewBox="0 0 260 110" style="max-width:240px;">
              <polygon points="45,90 175,90 95,22" fill="#FCE7F3" stroke="#DB2777" stroke-width="2"/>
              <g id="w-tri-copy" class="anim-piece" style="transform-origin:135px 56px;opacity:0.2;"><polygon points="45,90 175,90 95,22" fill="#FBCFE8" stroke="#DB2777" stroke-width="2" stroke-dasharray="4,3"/></g>
            </svg>
          </div>
          <div class="magic-formula">S = 底 × 高 ÷ 2</div>
          <button class="magic-btn" onclick="u6Warm(2)">🔄 旋转拼成平行四边形</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 梯形</strong><span class="tag" id="wtag-3">点下面变形</span></div>
          <div class="magic-visual">
            <svg viewBox="0 0 260 110" style="max-width:240px;">
              <polygon points="65,24 140,24 175,90 35,90" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
              <g id="w-trap-copy" class="anim-piece" style="transform-origin:157.5px 57px;opacity:0.2;"><polygon points="65,24 140,24 175,90 35,90" fill="#DDD6FE" stroke="#7C3AED" stroke-width="2" stroke-dasharray="4,3"/></g>
            </svg>
          </div>
          <div class="magic-formula">S = (上底 + 下底) × 高 ÷ 2</div>
          <button class="magic-btn" onclick="u6Warm(3)">🧩 倒扣拼成平行四边形</button>
        </div>
      </div>
    `;
  }

  window.u6Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    if (n === 1) document.getElementById('w-para-tri').style.transform = on ? 'translateX(140px)' : 'translateX(0)';
    if (n === 2) { const e = document.getElementById('w-tri-copy'); e.style.opacity = on ? '0.92' : '0.2'; e.style.transform = on ? 'rotate(180deg)' : 'rotate(0deg)'; }
    if (n === 3) { const e = document.getElementById('w-trap-copy'); e.style.opacity = on ? '0.92' : '0.2'; e.style.transform = on ? 'rotate(180deg)' : 'rotate(0deg)'; }
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面变形';
    tag.className = 'tag ' + (on ? 'ok' : '');
  };

  function generatePaper(tier, seq, lastPicks = {}) {
    const picks = {};
    const qs = [];
    if (tier === 'basic') {
      const p1 = window.pickAvoid(POOLS.bPara, lastPicks.u6b1); picks.u6b1 = p1.idx;
      const [a1, h1] = p1.item;
      qs.push({ id: 'Q1', section: '填空题 · 基础', kp: 'U6_KP1', type: 'number', unit: 'cm²', scratch: true, stem: `一个平行四边形底是 ${a1} cm，对应的高是 ${h1} cm，面积是（ ）cm²。`, svgSpec: null, answer: a1 * h1, diag: `平行四边形面积 = 底×高 = ${a1}×${h1} = ${a1 * h1} cm²（不要除以2）。` });

      const p2 = window.pickAvoid(POOLS.bTri, lastPicks.u6b2); picks.u6b2 = p2.idx;
      const [a2, h2] = p2.item;
      qs.push({ id: 'Q2', section: '填空题 · 基础', kp: 'U6_KP2', type: 'number', unit: 'cm²', scratch: true, stem: `一个三角形底是 ${a2} cm，高是 ${h2} cm，它的面积是（ ）cm²。`, svgSpec: null, answer: a2 * h2 / 2, diag: `三角形面积 = 底×高÷2 = ${a2}×${h2}÷2 = ${a2 * h2 / 2} cm²。` });

      const p3 = window.pickAvoid(POOLS.bTrap, lastPicks.u6b3); picks.u6b3 = p3.idx;
      const [ta3, tb3, th3] = p3.item;
      qs.push({ id: 'Q3', section: '填空题 · 基础', kp: 'U6_KP3', type: 'number', unit: 'cm²', scratch: true, stem: `一个梯形上底 ${ta3} cm，下底 ${tb3} cm，高 ${th3} cm，面积是（ ）cm²。`, svgSpec: { kind: 'trap', a: ta3, b: tb3, h: th3 }, answer: (ta3 + tb3) * th3 / 2, diag: `梯形面积 = (${ta3}+${tb3})×${th3}÷2 = ${(ta3 + tb3) * th3 / 2} cm²。` });

      const p4 = window.pickAvoid(POOLS.bUnit, lastPicks.u6b4); picks.u6b4 = p4.idx;
      const [ucm, dm] = p4.item;
      qs.push({ id: 'Q4', section: '单位换算', kp: 'U6_KP6', type: 'number', unit: 'dm²', scratch: true, stem: `一个平行四边形底 ${ucm} cm（等于 ${ucm / 10} dm），高 ${dm} dm，面积是（ ）dm²。`, svgSpec: null, answer: (ucm / 10) * dm, diag: `先统一单位：${ucm} cm = ${ucm / 10} dm，面积 = ${ucm / 10}×${dm} = ${(ucm / 10) * dm} dm²。` });

      const p5 = window.pickAvoid(POOLS.bGrid, lastPicks.u6b5); picks.u6b5 = p5.idx;
      const [gf, gh] = p5.item;
      qs.push({ id: 'Q5', section: '方格估算', kp: 'U6_KP6', type: 'number', unit: 'cm²', scratch: true, stem: `方格纸（每格 1 cm²）估算树叶面积：满格 ${gf} 格，不满一格有 ${gh} 格（按半格算），叶面积大约（ ）cm²。`, svgSpec: null, answer: gf + gh / 2, diag: `树叶面积 ≈ ${gf} + ${gh}÷2 = ${gf + gh / 2} cm²。` });

      qs.push({ id: 'Q6', section: '判断题', kp: 'U6_KP1', type: 'tf', stem: '平行四边形的面积公式是 S = 底 × 高。', svgSpec: null, answer: '对', diag: '平行四边形剪拼成长方形，面积 = 底×高，不用除以2。' });
      qs.push({ id: 'Q7', section: '判断题', kp: 'U6_KP4', type: 'tf', stem: '两个完全一样的三角形，一定能拼成一个平行四边形。', svgSpec: null, answer: '对', diag: '两个完全一样的三角形倒扣拼接就能拼成平行四边形！' });

      const p8 = window.pickAvoid(POOLS.bEq, lastPicks.u6b8); picks.u6b8 = p8.idx;
      const eq8 = p8.item;
      const stem8 = eq8.mode === 'p2t' ? `三角形与平行四边形等底等高，如果平行四边形面积是 ${eq8.p} cm²，那么三角形面积是（ ）。` : `三角形与平行四边形等底等高，如果三角形面积是 ${eq8.t} cm²，那么平行四边形面积是（ ）。`;
      const ans8 = eq8.mode === 'p2t' ? eq8.t : eq8.p;
      const c8 = window.makeShuffledChoices(ans8, [ans8 === eq8.t ? eq8.p : eq8.t, ans8 * 2, Math.max(2, ans8 - 4)], 'cm²');
      qs.push({ id: 'Q8', section: '选择题', kp: 'U6_KP4', type: 'choice', stem: stem8, svgSpec: null, options: c8.options, answer: c8.answer, diag: `等底等高时，平行四边形面积是三角形的 2 倍！答案 ${ans8} cm²。` });

      const p9 = window.pickAvoid(POOLS.bRect, lastPicks.u6b9); picks.u6b9 = p9.idx;
      const [rl, rw] = p9.item;
      const [ta9, th9] = POOLS.bTriAdd[seq % POOLS.bTriAdd.length];
      qs.push({ id: 'Q9', section: '组合图形 · 加法拼合', kp: 'U6_KP5', type: 'steps', scratch: true, stem: `一个图形由一个长 ${rl} cm、宽 ${rw} cm 的长方形，和一个底 ${ta9} cm、高 ${th9} cm 的三角形拼成，请分步计算总面积：`, svgSpec: null, steps: [{ key: 's1', label: '① 长方形面积 =', unit: 'cm²', expected: rl * rw }, { key: 's2', label: '② 三角形面积 =', unit: 'cm²', expected: ta9 * th9 / 2 }, { key: 'final', label: '③ 总面积 =', unit: 'cm²', expected: rl * rw + ta9 * th9 / 2 }], answer: rl * rw + ta9 * th9 / 2, diag: `长方形=${rl * rw}，三角形=${ta9 * th9 / 2}，相加得 ${rl * rw + ta9 * th9 / 2} cm²。` });

      const p10 = window.pickAvoid(POOLS.bLShape, lastPicks.u6b10); picks.u6b10 = p10.idx;
      const [ll, lw, cl, cw] = p10.item;
      qs.push({ id: 'Q10', section: '组合图形 · 添补法', kp: 'U6_KP5', type: 'steps', scratch: true, stem: `如图，L 形花坛总长 ${ll} m、宽 ${lw} m，右上角缺口长 ${cl} m、宽 ${cw} m。用添补法分步求面积：`, svgSpec: { kind: 'lShape', l: ll, w: lw, cl, cw }, steps: [{ key: 's1', label: '① 补成大长方形 =', unit: 'm²', expected: ll * lw }, { key: 's2', label: '② 缺口小长方形 =', unit: 'm²', expected: cl * cw }, { key: 'final', label: '③ L形面积 =', unit: 'm²', expected: ll * lw - cl * cw }], answer: ll * lw - cl * cw, diag: `大长方形 ${ll * lw} - 缺口 ${cl * cw} = ${ll * lw - cl * cw} m²。` });
    } else {
      const p1 = window.pickAvoid(POOLS.sParaSlant, lastPicks.u6s1); picks.u6s1 = p1.idx;
      const [a1, s1, h1] = p1.item;
      qs.push({ id: 'Q1', section: '填空题 · 校内标准', kp: 'U6_KP1', type: 'number', unit: 'cm²', scratch: true, stem: `如图，这个平行四边形的面积是（ ）cm²。`, svgSpec: { kind: 'paraSlant', a: a1, s: s1, h: h1 }, answer: a1 * h1, diag: `必须用底 × 对应的高：${a1} × ${h1} = ${a1 * h1} cm²，斜边 ${s1} cm 是干扰条件！` });

      const p2 = window.pickAvoid(POOLS.sTriInv, lastPicks.u6s2); picks.u6s2 = p2.idx;
      const [ar2, b2, h2] = p2.item;
      qs.push({ id: 'Q2', section: '填空题 · 反求高', kp: 'U6_KP2', type: 'number', unit: 'cm', scratch: true, stem: `一个三角形面积是 ${ar2} cm²，底是 ${b2} cm，这条底对应的高是（ ）cm。`, svgSpec: { kind: 'triInv', a: b2, area: ar2 }, answer: h2, diag: `反求高要先 ×2：${ar2}×2÷${b2} = ${h2} cm！` });

      const p3 = window.pickAvoid(POOLS.sUnit, lastPicks.u6s3); picks.u6s3 = p3.idx;
      const [a3, hcm3, ans3] = p3.item;
      qs.push({ id: 'Q3', section: '填空题 · 单位坑', kp: 'U6_KP6', type: 'number', unit: 'm²', scratch: true, stem: `一块平行四边形花坛，底是 ${a3} m，高是 ${hcm3} cm，它的面积是（ ）m²。`, svgSpec: null, answer: ans3, diag: `先把 ${hcm3} cm 化成 ${hcm3 / 100} m，再算 ${a3}×${hcm3 / 100} = ${ans3} m²。` });

      const p4 = window.pickAvoid(POOLS.sTF1, lastPicks.u6s4); picks.u6s4 = p4.idx;
      qs.push({ id: 'Q4', section: '判断题', kp: 'U6_KP4', type: 'tf', stem: p4.item.stem, svgSpec: null, answer: p4.item.ans, diag: p4.item.msg });
      const p5 = window.pickAvoid(POOLS.sTF2, lastPicks.u6s5); picks.u6s5 = p5.idx;
      qs.push({ id: 'Q5', section: '判断题', kp: 'U6_KP1', type: 'tf', stem: p5.item.stem, svgSpec: null, answer: p5.item.ans, diag: p5.item.msg });

      const p6 = window.pickAvoid(POOLS.sPyth, lastPicks.u6s6); picks.u6s6 = p6.idx;
      const [pa, pb, pc] = p6.item;
      const c6 = window.makeShuffledChoices(pa * pb / 2, [pa * pb, pa * pc / 2, pb * pc / 2], 'cm²');
      qs.push({ id: 'Q6', section: '选择题 · 直角三角形', kp: 'U6_KP2', type: 'choice', scratch: true, stem: `如图，直角三角形三条边分别是 ${pa} cm、${pb} cm、${pc} cm，面积是（ ）。`, svgSpec: { kind: 'rtTri', a: pa, b: pb, c: pc }, options: c6.options, answer: c6.answer, diag: `认准直角符号，两条直角边互为底和高：${pa}×${pb}÷2 = ${pa * pb / 2} cm²！` });

      const p7 = window.pickAvoid(POOLS.sTrap, lastPicks.u6s7); picks.u6s7 = p7.idx;
      const [ta7, tb7, th7] = p7.item, ans7 = (ta7 + tb7) * th7 / 2;
      const c7 = window.makeShuffledChoices(ans7, [ans7 * 2, ta7 + tb7 * th7, Math.round((ta7 + tb7 * th7) / 2)], 'cm²');
      qs.push({ id: 'Q7', section: '选择题', kp: 'U6_KP3', type: 'choice', scratch: true, stem: `如图梯形上底 ${ta7} cm、下底 ${tb7} cm、高 ${th7} cm，面积是（ ）。`, svgSpec: { kind: 'trap', a: ta7, b: tb7, h: th7 }, options: c7.options, answer: c7.answer, diag: `(${ta7}+${tb7})×${th7}÷2 = ${ans7} cm²。` });

      const p8 = window.pickAvoid(POOLS.sParBase, lastPicks.u6s8); picks.u6s8 = p8.idx;
      qs.push({ id: 'Q8', section: '选择题', kp: 'U6_KP4', type: 'choice', stem: `如图，两条平行线间甲、乙、丙三个三角形底都是 ${p8.item} cm，面积（ ）。`, svgSpec: { kind: 'parallelTris', a: p8.item }, options: [{ k: 'A', label: 'A. 甲最大' }, { k: 'B', label: 'B. 乙最大' }, { k: 'C', label: 'C. 丙最大' }, { k: 'D', label: 'D. 一样大' }], answer: 'D', diag: '平行线间距离处处相等，等底等高面积完全一样大！选 D。' });

      if (seq % 2 === 1) {
        const p9 = window.pickAvoid(POOLS.sHouse, lastPicks.u6s9h); picks.u6s9h = p9.idx;
        const [hl, hw, hth] = p9.item, ra = hl * hw, ta9 = hl * hth / 2;
        qs.push({ id: 'Q9', section: '分步解决问题', kp: 'U6_KP5', type: 'steps', scratch: true, stem: `求房子墙面面积：下长方形长 ${hl} m、宽 ${hw} m，上屋顶三角形高 ${hth} m。分步填写：`, svgSpec: { kind: 'house', l: hl, w: hw, th: hth }, steps: [{ key: 's1', label: '① 下长方形 =', unit: 'm²', expected: ra }, { key: 's2', label: '② 上三角形 =', unit: 'm²', expected: ta9 }, { key: 'final', label: '③ 墙面总面积 =', unit: 'm²', expected: ra + ta9 }], answer: ra + ta9, diag: `长方形 ${ra} + 三角形 ${ta9} = ${ra + ta9} m²。` });
      } else {
        const p9 = window.pickAvoid(POOLS.sCut, lastPicks.u6s9c); picks.u6s9c = p9.idx;
        const [cl, cw, cca, cch] = p9.item, triA = cca * cch / 2, rem = cl * cw - triA;
        qs.push({ id: 'Q9', section: '分步解决问题', kp: 'U6_KP5', type: 'steps', scratch: true, stem: `如图，从长 ${cl} cm、宽 ${cw} cm 的长方形右上角剪去底 ${cca} cm、高 ${cch} cm 的三角形，求剩余蓝色面积：`, svgSpec: { kind: 'cutRect', l: cl, w: cw, ca: cca, ch: cch }, steps: [{ key: 's1', label: '① 剪去三角形 =', unit: 'cm²', expected: triA }, { key: 'final', label: '② 剩余蓝色面积 =', unit: 'cm²', expected: rem }], answer: rem, diag: `长方形 ${cl * cw} - 三角形 ${triA} = ${rem} cm²。` });
      }

      const p10 = window.pickAvoid(POOLS.sFence, lastPicks.u6s10); picks.u6s10 = p10.idx;
      const [ftot, fh] = p10.item, ab = ftot - fh, fans = ab * fh / 2;
      qs.push({ id: 'Q10', section: '分步解决问题 · 篱笆围地', kp: 'U6_KP3', type: 'steps', scratch: true, stem: `王奶奶用 ${ftot} m 长篱笆靠墙围直角梯形菜地，高 ${fh} m。分步填写：`, svgSpec: { kind: 'fence', tot: ftot, h: fh }, steps: [{ key: 's1', label: '① 上底 + 下底 =', unit: 'm', expected: ab }, { key: 'final', label: '② 菜地面积 =', unit: 'm²', expected: fans }], answer: fans, diag: `上底+下底=${ftot}-${fh}=${ab} m，面积=${ab}×${fh}÷2=${fans} m²。` });
    }
    return { questions: qs, picks };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const r = round;
    if (kpId === 'U6_KP1') {
      const [a, s, h] = POOLS.sParaSlant[(r + 1) % POOLS.sParaSlant.length];
      const [ib, ih] = [[9, 5], [8, 6], [12, 4], [7, 6]][r % 4];
      return [
        { id: `U6P1_1_${r}`, kp: kpId, type: 'number', unit: 'cm²', stem: `【通关题1】如图平行四边形底 ${a} cm、斜边 ${s} cm、对应高 ${h} cm，面积是（ ）cm²。`, svgSpec: { kind: 'paraSlant', a, s, h }, answer: a * h, diag: `${a}×${h} = ${a * h} cm²。` },
        { id: `U6P1_2_${r}`, kp: kpId, type: 'number', unit: 'm', stem: `【通关题2】平行四边形面积 ${ib * ih} m²，底 ${ib} m，高是（ ）m。`, answer: ih, diag: `${ib * ih}÷${ib}=${ih} m。` }
      ];
    }
    if (kpId === 'U6_KP2') {
      const [ar, b, h] = POOLS.sTriInv[(r + 1) % POOLS.sTriInv.length];
      const [pa, pb, pc] = POOLS.sPyth[(r + 1) % POOLS.sPyth.length];
      const ch = window.makeShuffledChoices(pa * pb / 2, [pa * pb, pa * pc / 2, pb * pc / 2], 'dm²');
      return [
        { id: `U6P2_1_${r}`, kp: kpId, type: 'number', unit: 'cm', stem: `【通关题1】三角形面积 ${ar} cm²，底 ${b} cm，高是（ ）cm。`, answer: h, diag: `${ar}×2÷${b}=${h} cm。` },
        { id: `U6P2_2_${r}`, kp: kpId, type: 'choice', stem: `【通关题2】直角三角形三边分别是 ${pa} dm、${pb} dm、${pc} dm，面积是（ ）。`, options: ch.options, answer: ch.answer, diag: `两条直角边乘积÷2 = ${pa * pb / 2} dm²。` }
      ];
    }
    if (kpId === 'U6_KP3') {
      const [a, b, h] = POOLS.sTrap[(r + 1) % POOLS.sTrap.length];
      const [tot, fh] = POOLS.sFence[(r + 1) % POOLS.sFence.length];
      return [
        { id: `U6P3_1_${r}`, kp: kpId, type: 'number', unit: 'm²', stem: `【通关题1】梯形上底 ${a} m、下底 ${b} m、高 ${h} m，面积是（ ）m²。`, answer: (a + b) * h / 2, diag: `(${a}+${b})×${h}÷2 = ${(a + b) * h / 2} m²。` },
        { id: `U6P3_2_${r}`, kp: kpId, type: 'steps', stem: `【通关题2】用 ${tot} m 篱笆靠墙围直角梯形花坛，高 ${fh} m，求面积：`, steps: [{ key: 's1', label: '① 上底+下底 =', unit: 'm', expected: tot - fh }, { key: 'final', label: '② 花坛面积 =', unit: 'm²', expected: (tot - fh) * fh / 2 }], answer: (tot - fh) * fh / 2, diag: `(${tot}-${fh})×${fh}÷2 = ${(tot - fh) * fh / 2} m²。` }
      ];
    }
    if (kpId === 'U6_KP4') {
      const pA = [32, 28, 44, 36][r % 4], tf = POOLS.sTF1[(r + 1) % POOLS.sTF1.length];
      return [
        { id: `U6P4_1_${r}`, kp: kpId, type: 'number', unit: 'cm²', stem: `【通关题1】等底等高平行四边形面积 ${pA} cm²，三角形面积是（ ）cm²。`, answer: pA / 2, diag: `${pA}÷2 = ${pA / 2} cm²。` },
        { id: `U6P4_2_${r}`, kp: kpId, type: 'tf', stem: `【通关题2】${tf.stem}`, answer: tf.ans, diag: tf.msg }
      ];
    }
    if (kpId === 'U6_KP5') {
      const [cl, cw, ca, ch] = POOLS.sCut[r % POOLS.sCut.length];
      const [ll, lw, lcl, lcw] = [[9, 4, 3, 2], [10, 5, 4, 2], [8, 5, 3, 2]][r % 3];
      return [
        { id: `U6P5_1_${r}`, kp: kpId, type: 'steps', stem: `【通关题1】如图长 ${cl} cm 宽 ${cw} cm 剪去底 ${ca} cm 高 ${ch} cm 三角形：`, svgSpec: { kind: 'cutRect', l: cl, w: cw, ca, ch }, steps: [{ key: 's1', label: '① 剪去三角形 =', unit: 'cm²', expected: ca * ch / 2 }, { key: 'final', label: '② 剩余面积 =', unit: 'cm²', expected: cl * cw - ca * ch / 2 }], answer: cl * cw - ca * ch / 2, diag: `${cl * cw} - ${ca * ch / 2} = ${cl * cw - ca * ch / 2} cm²。` },
        { id: `U6P5_2_${r}`, kp: kpId, type: 'number', unit: 'm²', stem: `【通关题2】L形总长 ${ll} m 宽 ${lw} m，右上缺口 ${lcl}×${lcw}，绿地面积（ ）m²。`, svgSpec: { kind: 'lShape', l: ll, w: lw, cl: lcl, cw: lcw }, answer: ll * lw - lcl * lcw, diag: `${ll * lw} - ${lcl * lcw} = ${ll * lw - lcl * lcw} m²。` }
      ];
    }
    const [ua, uhcm, uans] = [[3, 40, 0.6], [4, 50, 1], [5, 40, 1], [2, 60, 0.6]][r % 4];
    const [gf, gh] = POOLS.bGrid[(r + 2) % POOLS.bGrid.length];
    return [
      { id: `U6P6_1_${r}`, kp: kpId, type: 'number', unit: 'm²', stem: `【通关题1】三角形底 ${ua} m、高 ${uhcm} cm，面积（ ）m²。`, answer: uans, diag: `${uhcm}cm=${uhcm / 100}m，${ua}×${uhcm / 100}÷2=${uans} m²。` },
      { id: `U6P6_2_${r}`, kp: kpId, type: 'number', unit: 'cm²', stem: `【通关题2】数银杏叶满格 ${gf} 格，半格 ${gh} 格，约（ ）cm²。`, answer: gf + gh / 2, diag: `${gf}+${gh}÷2=${gf + gh / 2} cm²。` }
    ];
  }

  window.registerUnit({
    id: 'U6', num: '第六单元', title: '多边形的面积', shortTitle: '6 多边形面积',
    desc: '平行四边形/三角形/梯形/组合图形与估算',
    kps: KPS, renderWarmup, generatePaper, generateMicroPostPair
  });
})();
