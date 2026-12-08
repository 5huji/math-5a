// 第二单元：位置（人教版五上 2024版）
(function () {
  const KPS = [
    {
      id: 'U2_KP1', name: '用数对表示位置（先列后行）', formula: '数对 (列, 行)：竖排叫列（从左往右数），横排叫行（从前往后/从下往上数）',
      pitfall: '千万不要把行和列写反！(3, 5) 和 (5, 3) 是完全不同的两个位置！',
      video: { title: '用数对确定位置（清华附小动画）', duration: '3分16秒', bvid: 'BV1yb421H7VR', cid: '1600381388' }
    },
    {
      id: 'U2_KP2', name: '平移与数对变化规律', formula: '左右平移 → 第 1 个数（列）加减，行不变；上下平移 → 第 2 个数（行）加减，列不变',
      pitfall: '向左移列减、向右移列加；向上移行加、向下移行减——记住口诀「左减右加改前数，上加下减改后数」！',
      video: { title: '平移与数对变化（清华附小动画）', duration: '4分24秒', bvid: 'BV1xf421Q7ay', cid: '1600381556' }
    },
    {
      id: 'U2_KP3', name: '同列同行与图形顶点', formula: '同一个数列 → 第一个数相同；同一横行 → 第二个数相同',
      pitfall: '求长方形或平行四边形第 4 个顶点时，分别找跟另外两个顶点「同列」和「同行」的数配对！',
      video: { title: '数对与方格图形定位（阿力精讲）', duration: '3分34秒', bvid: 'BV1TokLYuEZf', cid: '27383761759' }
    }
  ];

  const POOLS = {
    pts: [[2, 4], [4, 3], [5, 2], [3, 5], [1, 4], [6, 3]],
    shifts: [
      { x: 2, y: 2, dir: '向右平移 3 格', dx: 3, dy: 0 },
      { x: 5, y: 2, dir: '向左平移 2 格', dx: -2, dy: 0 },
      { x: 3, y: 1, dir: '向上平移 3 格', dx: 0, dy: 3 },
      { x: 4, y: 5, dir: '向下平移 2 格', dx: 0, dy: -2 },
      { x: 1, y: 2, dir: '先向右 3 格再向上 2 格', dx: 3, dy: 2 }
    ],
    rects: [
      { a: [1, 2], b: [5, 2], c: [5, 4], d: [1, 4] },
      { a: [2, 1], b: [6, 1], c: [6, 4], d: [2, 4] },
      { a: [1, 1], b: [4, 1], c: [4, 5], d: [1, 5] }
    ]
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 先花 1 分钟回顾：数对的唯一铁律就是「先列后行」！</h2>
        <p>竖排是列（从左数），横排是行（从下/前数）。小括号里第 1 个数管左右（列），第 2 个数管上下（行）。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>用数对准确报出位置、判断同一列/同一行、以及图形平移后数对怎么变。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>电影院找座位、棋盘报坐标、地图经纬度全靠这套规则！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 先找底下「列」→ ② 再看左边「行」→ ③ 左右动改前数，上下动改后数！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 先列后行别写反</strong><span class="tag" id="wtag-1">点下面演示</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.coordGrid({ cols: 5, rows: 4, points: [{ x: 4, y: 2, label: '小明', color: '#2563EB' }] })}<div id="u2-w1" style="font-weight:800;color:#1E3A8A;">数对：( ? , ? )</div></div>
          <div class="magic-formula">竖排第 4 列，横排第 2 行</div>
          <button class="magic-btn" onclick="u2Warm(1)">📍 显示小明数对</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 左右平移谁会变？</strong><span class="tag" id="wtag-2">点下面演示</span></div>
          <div class="magic-visual" id="u2-w2-svg">${window.SVG_BUILDERS.coordGrid({ cols: 6, rows: 4, points: [{ x: 2, y: 3, label: '(2,3)', color: '#DC2626' }] })}</div>
          <div class="magic-formula" id="u2-w2-txt">向右平移 3 格 → 猜猜变哪个数？</div>
          <button class="magic-btn" onclick="u2Warm(2)">➡️ 向右平移 3 格</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 同列 & 同行密码</strong><span class="tag" id="wtag-3">点下面演示</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.coordGrid({ cols: 5, rows: 4, points: [{ x: 3, y: 2, label: 'A(3,2)', color: '#16A34A' }, { x: 3, y: 4, label: 'B(3,4)', color: '#16A34A' }, { x: 5, y: 2, label: 'C(5,2)', color: '#D97706' }] })}</div>
          <div class="magic-formula" id="u2-w3-txt">A、B 都在第 3 列；A、C 都在第 2 行</div>
          <button class="magic-btn" onclick="u2Warm(3)">🔍 记牢同行同列</button>
        </div>
      </div>
    `;
  }

  window.u2Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面演示';
    tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u2-w1').textContent = on ? '数对：( 4 , 2 ) ← 先4后2！' : '数对：( ? , ? )';
    if (n === 2) {
      document.getElementById('u2-w2-svg').innerHTML = window.SVG_BUILDERS.coordGrid({
        cols: 6, rows: 4,
        points: on ? [{ x: 2, y: 3, label: '原', color: '#94A3B8' }, { x: 5, y: 3, label: '(5,3)', color: '#16A34A' }] : [{ x: 2, y: 3, label: '(2,3)', color: '#DC2626' }],
        arrow: on ? { from: [2, 3], to: [5, 3] } : null
      });
      document.getElementById('u2-w2-txt').textContent = on ? '列 2+3=5，行不变 → (5, 3)' : '向右平移 3 格 → 猜猜变哪个数？';
    }
  };

  function generatePaper(tier, seq, lastPicks = {}) {
    const picks = {};
    const qs = [];
    const p1 = window.pickAvoid(POOLS.pts, lastPicks.u2_1); picks.u2_1 = p1.idx;
    const [x1, y1] = p1.item;
    qs.push({
      id: 'Q1', section: '读图写数对', kp: 'U2_KP1', type: 'steps',
      stem: '观察方格图，请写出点 A 所在的列和行，组成数对（先列后行）：',
      svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x: x1, y: y1, label: 'A', color: '#2563EB' }] },
      steps: [{ key: 's1', label: '第（ ）列 =', unit: '列', expected: x1 }, { key: 'final', label: '第（ ）行 =', unit: '行', expected: y1 }],
      answer: y1, diag: `竖着数在第 ${x1} 列，横着数在第 ${y1} 行，数对是 (${x1}, ${y1})。`
    });

    const p2 = window.pickAvoid(POOLS.pts, lastPicks.u2_2 !== undefined ? lastPicks.u2_2 : p1.idx); picks.u2_2 = p2.idx;
    const [x2, y2] = p2.item;
    qs.push({
      id: 'Q2', section: '生活位置', kp: 'U2_KP1', type: 'steps',
      stem: `教室里小雨坐在第 ${x2} 列、第 ${y2} 行的位置。请用数对（列, 行）表示她的座位：`,
      svgSpec: null,
      steps: [{ key: 's1', label: '数对第 1 个数（列）=', unit: '', expected: x2 }, { key: 'final', label: '数对第 2 个数（行）=', unit: '', expected: y2 }],
      answer: y2, diag: `数对规定先写列再写行，第 ${x2} 列第 ${y2} 行就是 (${x2}, ${y2})。`
    });

    const p3 = window.pickAvoid(POOLS.shifts, lastPicks.u2_3); picks.u2_3 = p3.idx;
    const sh = p3.item, nx3 = sh.x + sh.dx, ny3 = sh.y + sh.dy;
    qs.push({
      id: 'Q3', section: '平移变数对', kp: 'U2_KP2', type: 'steps',
      stem: `如图，点 P(${sh.x}, ${sh.y}) ${sh.dir} 后到达新位置 P'，请填出 P' 的数对：`,
      svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x: sh.x, y: sh.y, label: `P(${sh.x},${sh.y})`, color: '#DC2626' }] },
      steps: [{ key: 's1', label: '新位置 列 =', unit: '', expected: nx3 }, { key: 'final', label: '新位置 行 =', unit: '', expected: ny3 }],
      answer: ny3, diag: `${sh.dir}：列 ${sh.x}${sh.dx >= 0 ? '+' + sh.dx : sh.dx}=${nx3}，行 ${sh.y}${sh.dy >= 0 ? '+' + sh.dy : sh.dy}=${ny3} → (${nx3}, ${ny3})。`
    });

    const a4 = 2 + (seq % 4), b4 = 3 + ((seq + 1) % 3);
    qs.push({ id: 'Q4', section: '判断题', kp: 'U2_KP1', type: 'tf', stem: `数对 (${a4}, ${b4}) 和数对 (${b4}, ${a4}) 表示的是同一个位置。`, svgSpec: null, answer: '错', diag: `(${a4}, ${b4}) 表示第${a4}列第${b4}行，(${b4}, ${a4}) 表示第${b4}列第${a4}行，列行互换位置不同！` });

    const col5 = 3 + (seq % 3);
    qs.push({ id: 'Q5', section: '判断题', kp: 'U2_KP3', type: 'tf', stem: `如果小明的位置是 (${col5}, 2)，小刚在他的正后方相邻座位，那么小刚的位置是 (${col5}, 3)。`, svgSpec: null, answer: '对', diag: '正后方还在同一列（第1个数不变），行数加 1 变成 3，完全正确！' });

    const r6 = 2 + (seq % 4);
    const c6 = window.makeTextChoices(`(${r6 + 2}, ${r6})`, [`(${r6}, ${r6 + 1})`, `(${r6}, ${r6 + 2})`, `(${r6}, ${r6 - 1})`]);
    qs.push({ id: 'Q6', section: '选择题 · 同行判断', kp: 'U2_KP3', type: 'choice', stem: `下列哪个数对表示的同学和 (2, ${r6}) 坐在同一横行？`, svgSpec: null, options: c6.options, answer: c6.answer, diag: `同一横行说明第 2 个数（行）相同，都要是 ${r6}！` });

    const col7 = 2 + (seq % 4), row7 = 3 + (seq % 3);
    const c7 = window.makeTextChoices(`(${col7}, ${row7 + 1})`, [`(${col7 + 1}, ${row7})`, `(${col7 - 1}, ${row7})`, `(${col7}, ${row7 - 1})`]);
    qs.push({ id: 'Q7', section: '选择题 · 相邻座位', kp: 'U2_KP3', type: 'choice', stem: `小华在教室的座位用数对 (${col7}, ${row7}) 表示，坐在他正后面一个同学的数对是（ ）。`, svgSpec: null, options: c7.options, answer: c7.answer, diag: `正后面同列（${col7}不变），行加 1 变成 ${row7 + 1}。` });

    const p8 = window.pickAvoid(POOLS.shifts, lastPicks.u2_8 !== undefined ? lastPicks.u2_8 : p3.idx); picks.u2_8 = p8.idx;
    const sh8 = p8.item, nx8 = sh8.x + sh8.dx, ny8 = sh8.y + sh8.dy;
    const c8 = window.makeTextChoices(`(${nx8}, ${ny8})`, [`(${ny8}, ${nx8})`, `(${nx8 + 1}, ${ny8})`, `(${nx8}, ${ny8 + 1})`, `(${Math.max(1, nx8 - 1)}, ${ny8})`, `(${nx8}, ${Math.max(1, ny8 - 1)})`]);
    qs.push({ id: 'Q8', section: '选择题 · 平移规律', kp: 'U2_KP2', type: 'choice', stem: `三角形顶点 A(${sh8.x}, ${sh8.y}) ${sh8.dir}，平移后 A' 的位置是（ ）。`, svgSpec: null, options: c8.options, answer: c8.answer, diag: `对应数对变成 (${nx8}, ${ny8})。` });

    const rc = POOLS.rects[seq % POOLS.rects.length];
    qs.push({
      id: 'Q9', section: '分步找第4个顶点', kp: 'U2_KP3', type: 'steps',
      stem: `如图，长方形 ABCD 已有三个顶点 A(${rc.a[0]},${rc.a[1]})、B(${rc.b[0]},${rc.b[1]})、C(${rc.c[0]},${rc.c[1]})，请写出第 4 个顶点 D 的数对：`,
      svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x: rc.a[0], y: rc.a[1], label: 'A', color: '#2563EB' }, { x: rc.b[0], y: rc.b[1], label: 'B', color: '#2563EB' }, { x: rc.c[0], y: rc.c[1], label: 'C', color: '#2563EB' }] },
      steps: [{ key: 's1', label: '① D 的列（与 A 同列）=', unit: '', expected: rc.d[0] }, { key: 'final', label: '② D 的行（与 C 同行）=', unit: '', expected: rc.d[1] }],
      answer: rc.d[1], diag: `长方形中 D 与 A(${rc.a[0]},${rc.a[1]}) 同列（列=${rc.d[0]}），与 C(${rc.c[0]},${rc.c[1]}) 同行（行=${rc.d[1]}），所以 D(${rc.d[0]}, ${rc.d[1]})。`
    });

    const sx10 = 1 + (seq % 2), sy10 = 2 + (seq % 2), dx10 = 3, dy10 = 2;
    const totalSteps = (tier === 'standard') ? dx10 + dy10 : dx10;
    const fx10 = sx10 + dx10, fy10 = (tier === 'standard') ? sy10 + dy10 : sy10;
    qs.push({
      id: 'Q10', section: '格子路程与坐标', kp: 'U2_KP2', type: 'steps',
      stem: tier === 'standard'
        ? `方格图每格边长 1 米，机器人从 (${sx10}, ${sy10}) 出发，先向右走 ${dx10} 格，再向上走 ${dy10} 格，到达终点的列、行及一共走几米？`
        : `方格图每格边长 1 米，机器人从 (${sx10}, ${sy10}) 出发向右走 ${dx10} 格，请填出终点列与行：`,
      svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x: sx10, y: sy10, label: '起点', color: '#D97706' }] },
      steps: tier === 'standard'
        ? [{ key: 's1', label: '① 终点 列 =', unit: '', expected: fx10 }, { key: 's2', label: '② 终点 行 =', unit: '', expected: fy10 }, { key: 'final', label: '③ 共走几米 =', unit: 'm', expected: totalSteps }]
        : [{ key: 's1', label: '① 终点 列 =', unit: '', expected: fx10 }, { key: 'final', label: '② 终点 行 =', unit: '', expected: fy10 }],
      answer: tier === 'standard' ? totalSteps : fy10,
      diag: `向右走列+${dx10}得 ${fx10}，${tier === 'standard' ? `再向上走行+${dy10}得 ${fy10}，共走 ${dx10}+${dy10}=${totalSteps} 米。` : `行不变仍为 ${fy10}。`}`
    });
    return { questions: qs, picks };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const r = round;
    if (kpId === 'U2_KP1') {
      const [x, y] = POOLS.pts[(r + 1) % POOLS.pts.length];
      return [
        { id: `U2P1_1_${r}`, kp: kpId, type: 'steps', stem: `【通关题1】看图写出点 M 的数对（先列后行）：`, svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x, y, label: 'M', color: '#DC2626' }] }, steps: [{ key: 's1', label: '列 =', unit: '', expected: x }, { key: 'final', label: '行 =', unit: '', expected: y }], answer: y, diag: `第 ${x} 列第 ${y} 行 → (${x}, ${y})。` },
        { id: `U2P1_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】在教室里，数对 (4, 1) 表示第 4 行第 1 列。', answer: '错', diag: '永远先列后行！(4, 1) 表示第 4 列第 1 行！' }
      ];
    }
    if (kpId === 'U2_KP2') {
      const sh = POOLS.shifts[(r + 1) % POOLS.shifts.length];
      return [
        { id: `U2P2_1_${r}`, kp: kpId, type: 'steps', stem: `【通关题1】点 (${sh.x}, ${sh.y}) ${sh.dir}，新数对是？`, steps: [{ key: 's1', label: '列 =', unit: '', expected: sh.x + sh.dx }, { key: 'final', label: '行 =', unit: '', expected: sh.y + sh.dy }], answer: sh.y + sh.dy, diag: `新数对 (${sh.x + sh.dx}, ${sh.y + sh.dy})。` },
        { id: `U2P2_2_${r}`, kp: kpId, type: 'tf', stem: '【通关题2】把一个图形向上平移 4 格，所有顶点对应的数对第 1 个数不变，第 2 个数加 4。', answer: '对', diag: '上下平移只改行（第2个数），列不变！' }
      ];
    }
    const rc = POOLS.rects[r % POOLS.rects.length];
    return [
      { id: `U2P3_1_${r}`, kp: kpId, type: 'steps', stem: `【通关题1】长方形三个顶点 (${rc.a}), (${rc.b}), (${rc.c})，第 4 个顶点 D 的数对是？`, steps: [{ key: 's1', label: '列 =', unit: '', expected: rc.d[0] }, { key: 'final', label: '行 =', unit: '', expected: rc.d[1] }], answer: rc.d[1], diag: `与 A 同列、与 C 同行，得 (${rc.d[0]}, ${rc.d[1]})。` },
      { id: `U2P3_2_${r}`, kp: kpId, type: 'choice', stem: '【通关题2】下面哪两点在同一列？', options: [{ k: 'A', label: 'A. (3,2) 和 (2,3)' }, { k: 'B', label: 'B. (5,1) 和 (5,6)' }, { k: 'C', label: 'C. (1,4) 和 (3,4)' }, { k: 'D', label: 'D. (2,2) 和 (4,4)' }], answer: 'B', diag: '同一列说明第 1 个数（列）相同，(5,1) 和 (5,6) 都在第 5 列！' }
    ];
  }

  window.registerUnit({
    id: 'U2', num: '第二单元', title: '位置', shortTitle: '2 位置',
    desc: '用数对确定位置、方格平移与图形顶点',
    kps: KPS, renderWarmup, generatePaper, generateMicroPostPair
  });
})();
