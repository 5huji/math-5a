// 第二单元：图形的位置与运动（一）（西师大版五上 2022课标新版 · 5 细粒度知识点）
(function () {
  const KPS = [
    {
      id: 'U2-01', weight: 'high', name: '用数对确定位置',
      formula: '数对 (列, 行)：第 1 个数是列（竖排从左往右），第 2 个数是行（横排从下往上）',
      pitfall: '千万不要把列和行写反！(3, 5) 和 (5, 3) 是两个完全不同的位置。',
      video: { title: '用数对确定位置（清华附小动画）', duration: '3分16秒', bvid: 'BV1yb421H7VR', cid: '1600381388' }
    },
    {
      id: 'U2-02', weight: 'high', name: '平移',
      formula: '左右平移 → 第 1 个数（列）加减；上下平移 → 第 2 个数（行）加减',
      pitfall: '找图形平移几格时，要盯紧「同一个对应点」数格数，不能数图形中间的空隙！',
      video: { title: '平移与数对变化（清华附小动画）', duration: '4分24秒', bvid: 'BV1xf421Q7ay', cid: '1600381556' }
    },
    {
      id: 'U2-03', weight: 'mid', name: '旋转',
      formula: '绕定点旋转三要素：中心点、方向（顺时针/逆时针）、角度（90°）；钟表 1 大格 = 30°',
      pitfall: '与时钟指针走法相同是顺时针，相反是逆时针！从 12 点走到 3 点是顺时针旋转 90°（3大格×30°）。',
      video: { title: '画旋转90°后的图形（阿力精讲）', duration: '4分25秒', bvid: 'BV1fEdZY3Eor', cid: '29426978798' }
    },
    {
      id: 'U2-04', weight: 'mid', name: '轴对称',
      formula: '对折后两边完全重合的图形叫轴对称图形；对称点到对称轴的距离相等',
      pitfall: '一般的平行四边形【不是】轴对称图形！长方形 2 条、正方形 4 条、等边三角形 3 条、圆无数条对称轴。',
      video: { title: '轴对称图形的性质（阿力精讲）', duration: '4分23秒', bvid: 'BV1DmEjzFErh', cid: '29921119223' }
    },
    {
      id: 'U2-05', weight: 'low', name: '描述图形变换',
      formula: '描述图形变化要说清：先向哪平移几格，再绕哪个点顺/逆时针旋转多少度',
      pitfall: '描述旋转必须包含三要素（中心点、方向、角度），描述平移必须包含方向和格数！',
      video: { title: '图形变换综合描述（阿力精讲）', duration: '4分25秒', bvid: 'BV1fEdZY3Eor', cid: '29426978798' }
    }
  ];

  const TEMPLATES = {
    u2_read_grid: () => {
      const x = window.randInt(1, 6), y = window.randInt(1, 5);
      return {
        templateId: 'u2_read_grid', kp: 'U2-01', section: '方格读数对', type: 'steps', scratch: false,
        stem: '观察方格图，请用数对（先列后行）写出点 A 的位置：',
        svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x, y, label: 'A', color: '#2563EB' }] },
        steps: [{ key: 's1', label: '① 列（横轴）=', unit: '', expected: x }, { key: 'final', label: '② 行（纵轴）=', unit: '', expected: y }],
        answer: y, diag: `竖排第 ${x} 列，横排第 ${y} 行，数对是 (${x}, ${y})。`
      };
    },
    u2_same_col_row: () => {
      const c = window.randInt(1, 5), r = window.randInt(2, 5);
      const isCol = window.randInt(0, 1) === 1;
      const ok = isCol ? `(${c}, ${r === 5 ? 2 : r + 1})` : `(${c + 1}, ${r})`;
      const wr = [
        `(${c + 1}, ${r === 5 ? 3 : r + 1})`,
        `(${c + 2}, ${r === 1 ? 3 : r - 1})`,
        `(${c === 1 ? 4 : 1}, ${r === 2 ? 4 : 2})`,
        `(${c + 3}, ${r === 3 ? 5 : 3})`
      ];
      const ch = window.makeTextChoices(ok, wr);
      return {
        templateId: 'u2_same_col_row', kp: 'U2-01', section: '同行同列判断', type: 'choice',
        stem: `下列哪个数对表示的点，和 (${c}, ${r}) 在同一【${isCol ? '列（竖排）' : '行（横排）'}】？`,
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `同一${isCol ? '列看第 1 个数相同（都要是 ' + c + '）' : '行看第 2 个数相同（都要是 ' + r + '）'}！`
      };
    },
    u2_shift_pt: (tier) => {
      const x = window.randInt(1, 3), y = window.randInt(1, 3);
      const dx = window.randInt(1, 3), dy = tier === 'basic' ? 0 : window.randInt(1, 2);
      const nx = x + dx, ny = y + dy;
      const desc = dy === 0 ? `向右平移 ${dx} 格` : `先向右平移 ${dx} 格，再向上平移 ${dy} 格`;
      return {
        templateId: 'u2_shift_pt', kp: 'U2-02', section: '图形平移坐标', type: 'steps', scratch: false,
        stem: `点 P(${x}, ${y}) ${desc} 后到达 P'，请填出 P' 的列和行：`,
        svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x, y, label: `P(${x},${y})`, color: '#DC2626' }] },
        steps: [{ key: 's1', label: '① 新列 =', unit: '', expected: nx }, { key: 'final', label: '② 新行 =', unit: '', expected: ny }],
        answer: ny, diag: `向右列 +${dx} 得 ${nx}${dy ? `，向上行 +${dy} 得 ${ny}` : '，行不变'}，新数对 (${nx}, ${ny})。`
      };
    },
    u2_shift_count: () => {
      const x1 = window.randInt(1, 2), dx = window.randInt(2, 4), y1 = window.randInt(2, 4);
      const x2 = x1 + dx;
      return {
        templateId: 'u2_shift_count', kp: 'U2-02', section: '方格平移格数', type: 'number', unit: '格', scratch: false,
        stem: `点 A(${x1}, ${y1}) 向右平移到点 B(${x2}, ${y1})，一共向右平移了（ ）格。`,
        svgSpec: { kind: 'coordGrid', cols: 6, rows: 5, points: [{ x: x1, y: y1, label: 'A', color: '#2563EB' }, { x: x2, y: y1, label: 'B', color: '#16A34A' }], arrow: { from: [x1, y1], to: [x2, y1] } },
        answer: dx,
        diag: `对应点列数从 ${x1} 变到 ${x2}，向右平移了 ${x2} - ${x1} = ${dx} 格。`
      };
    },
    u2_clock_rot: () => {
      const fromH = window.pickOne([12, 3, 6]);
      const stepsH = window.pickOne([1, 2, 3, 6]);
      const toH = ((fromH + stepsH - 1) % 12) + 1;
      const deg = stepsH * 30;
      return {
        templateId: 'u2_clock_rot', kp: 'U2-03', section: '旋转角度（教材练习八）', type: 'number', unit: '°', scratch: false,
        stem: `如图，指针从 ${fromH}:00 顺时针走到 ${toH}:00，旋转了（ ）°。`,
        svgSpec: { kind: 'clockAngle', fromH, toH }, answer: deg,
        diag: `钟面一圈 360° 共 12 大格，每大格 30°；走了 ${stepsH} 大格，${stepsH}×30° = ${deg}°。`
      };
    },
    u2_rot_dir: () => {
      const items = [
        { q: '汽车方向盘向左边（逆时针）转 90°，和时钟指针转动方向（ ）。', ok: '相反', wr: ['相同', '无法比较', '垂直'] },
        { q: '图①绕点 O 沿顺时针方向连续旋转 4 次 90° 后，会回到（ ）。', ok: '原来的位置', wr: ['对面位置', '向左90°位置', '向右90°位置'] },
        { q: '台秤上放 1 kg 物品指针顺时针转 90°，拿走这 1 kg 物品指针会（ ）转回原位。', ok: '逆时针旋转 90°', wr: ['顺时针旋转 90°', '顺时针旋转 180°', '向左平移 1 格'] }
      ];
      const it = window.pickOne(items);
      const ch = window.makeTextChoices(it.ok, it.wr);
      return {
        templateId: 'u2_rot_dir', kp: 'U2-03', section: '旋转方向与规律', type: 'choice',
        stem: it.q, svgSpec: null, options: ch.options, answer: ch.answer,
        diag: '旋转要看清方向（顺时针/逆时针）和角度（转一圈是 360°）。'
      };
    },
    u2_sym_axes: () => {
      const shapes = [
        { n: '正方形', ans: 4 }, { n: '长方形（邻边不等）', ans: 2 },
        { n: '等边三角形', ans: 3 }, { n: '五角星', ans: 5 },
        { n: '等腰梯形', ans: 1 }, { n: '一般的平行四边形', ans: 0 }
      ];
      const sh = window.pickOne(shapes);
      return {
        templateId: 'u2_sym_axes', kp: 'U2-04', section: '对称轴条数', type: 'number', unit: '条', scratch: false,
        stem: `【${sh.n}】有（ ）条对称轴（没有对称轴请填 0）。`,
        svgSpec: null, answer: sh.ans,
        diag: `${sh.n}有 ${sh.ans} 条对称轴（记住：一般平行四边形对折不重合，是 0 条！）。`
      };
    },
    u2_sym_point: () => {
      const axisX = window.randInt(4, 6);
      const dist = window.randInt(1, 3);
      const leftX = axisX - dist, rightX = axisX + dist, y = window.randInt(1, 5);
      return {
        templateId: 'u2_sym_point', kp: 'U2-04', section: '方格轴对称找点', type: 'number', unit: '', scratch: false,
        stem: `方格纸上，对称轴是第 ${axisX} 列竖线。点 B(${leftX}, ${y}) 关于这条对称轴的对称点 B' 在第（ ）列。`,
        svgSpec: null, answer: rightX,
        diag: `对称点到对称轴距离相等！点 B 离第 ${axisX} 列差 ${dist} 格，向右对称也是 ${dist} 格 → ${axisX}+${dist} = ${rightX} 列。`
      };
    },
    u2_describe_transform: () => {
      const g = window.randInt(3, 6);
      const shiftDir = window.pickOne(['向右', '向下']);
      const dir = window.pickOne(['顺时针', '逆时针']);
      const oppDir = dir === '顺时针' ? '逆时针' : '顺时针';
      const wrongStep = g > 3 ? g - 1 : g + 1;
      const ok = `先${shiftDir}平移 ${g} 格，再绕点 O ${dir}旋转 90°`;
      const wrongs = [
        `先${shiftDir}平移 ${g} 格，再${dir}旋转 90°`,
        `先${shiftDir}平移 ${g} 格，再绕点 O ${oppDir}旋转 90°`,
        `先${shiftDir}平移 ${g} 格，再绕点 O ${dir}旋转`,
        `先${shiftDir}平移 ${wrongStep} 格，再绕点 O ${dir}旋转 90°`
      ];
      const pickWrongs = wrongs.slice().sort(() => Math.random() - 0.5).slice(0, 3);
      const ch = window.makeTextChoices(ok, pickWrongs);
      return {
        templateId: 'u2_describe_transform', kp: 'U2-05', section: '描述图形变换', type: 'choice',
        stem: `观察示意图，下面哪句话【完整且准确】地描述了图①变到图②的运动过程？（ ）`,
        svgSpec: { kind: 'transformDemo', shiftDir, shiftSteps: g, rotDir: dir, rotDeg: 90 },
        options: ch.options, answer: ch.answer,
        diag: `完整描述平移要说清「方向 + 格数」（${shiftDir}平移 ${g} 格），描述旋转要说清三要素「中心点 O + 方向（${dir}）+ 角度（90°）」！`
      };
    }
  };

  const KP_TMPLS = {
    'U2-01': ['u2_read_grid', 'u2_same_col_row'],
    'U2-02': ['u2_shift_pt', 'u2_shift_count'],
    'U2-03': ['u2_clock_rot', 'u2_rot_dir'],
    'U2-04': ['u2_sym_axes', 'u2_sym_point'],
    'U2-05': ['u2_describe_transform']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第二单元热身：位置看「先列后行」，运动分清「平移·旋转·轴对称」！</h2>
        <p>西师大版第二单元在数对和平移的基础上，重点多了「绕点 O 顺/逆时针旋转 90°」、「轴对称补全另一半」和「完整描述变换」。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>数对 (列,行)、方格平移、图形与钟表旋转、轴对称图形及对称轴条数、描述图形变换。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>剪窗花、设计图案、地图定位和几何变换全都要用到这些空间观念。</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 数对先列后行 → ② 旋转认准点、方向(顺/逆)、90°(钟面1格=30°) → ③ 对称点到对称轴距离相等！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 数对与平移规律</strong><span class="tag" id="wtag-1">点下面演示</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.coordGrid({ cols: 5, rows: 4, points: [{ x: 2, y: 2, label: '(2,2)', color: '#2563EB' }, { x: 4, y: 2, label: '(4,2)', color: '#16A34A' }], arrow: { from: [2, 2], to: [4, 2] } })}</div>
          <div class="magic-formula">右移 2 格 → 列 +2，行不变</div>
          <button class="magic-btn" onclick="u2Warm(1)">📍 记牢左右改前数</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 顺时针旋转角度</strong><span class="tag" id="wtag-2">点下面演示</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.clockAngle({ fromH: 12, toH: 3 })}</div>
          <div class="magic-formula" id="u2-w2">1 大格 = 30°，3 大格 = ?°</div>
          <button class="magic-btn" onclick="u2Warm(2)">⏱️ 揭晓旋转度数</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 易错对称轴盘点</strong><span class="tag" id="wtag-3">点下面揭晓</span></div>
          <div class="magic-visual" style="font-size:14px;font-weight:700;color:#334155;">
            <div>一般平行四边形 → <span id="u2-w3a" style="color:#DC2626;">? 条</span></div>
            <div>长方形 <span id="u2-w3b">?</span> 条 ｜ 正方形 <span id="u2-w3c">?</span> 条</div>
          </div>
          <div class="magic-formula">平行四边形不是轴对称图形！</div>
          <button class="magic-btn" onclick="u2Warm(3)">✂️ 牢记常考条数</button>
        </div>
      </div>
    `;
  }

  window.u2Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面演示'; tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 2) document.getElementById('u2-w2').textContent = on ? '3 × 30° = 90°（直角）' : '1 大格 = 30°，3 大格 = ?°';
    if (n === 3) {
      document.getElementById('u2-w3a').textContent = on ? '0 条（不是！）' : '? 条';
      document.getElementById('u2-w3b').textContent = on ? '2' : '?';
      document.getElementById('u2-w3c').textContent = on ? '4' : '?';
    }
  };

  function perKpCount(kp, tier) {
    return tier === 'basic' ? (kp.weight === 'high' ? 2 : 1) : 2;
  }

  function getPaperCount(tier = 'standard') {
    return KPS.reduce((sum, kp) => sum + perKpCount(kp, tier), 0);
  }

  function generatePaper(tier = 'standard') {
    const qs = [];
    KPS.forEach(kp => {
      const list = KP_TMPLS[kp.id];
      const cnt = perKpCount(kp, tier);
      for (let i = 0; i < cnt; i++) {
        const tid = list[i % list.length];
        const q = window.genNoRepeat(tid, () => TEMPLATES[tid](tier));
        q.id = 'Q' + (qs.length + 1);
        qs.push(q);
      }
    });
    return { questions: qs };
  }

  function generateByTemplate(tid, tier = 'standard') {
    const fn = TEMPLATES[tid] || TEMPLATES.u2_read_grid;
    return window.genNoRepeat(tid, () => fn(tier));
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u2_read_grid'];
    const out = [];
    for (let i = 0; i < count; i++) {
      const tid = list[i % list.length];
      const q = window.genNoRepeat(tid, () => TEMPLATES[tid]('standard'));
      q.id = `${kpId}_P${i + 1}_${Date.now().toString(36).slice(-3)}_${i}`;
      q.stem = `【闯关题 ${i + 1}】${q.stem}`;
      out.push(q);
    }
    return out;
  }

  window.registerUnit({
    id: 'U2', num: '第二单元', title: '图形的位置与运动', shortTitle: '2 位置与运动',
    desc: '数对(列,行)、平移、旋转90°、轴对称与图形变换描述（5考点）',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, getPaperCount, generatePaper, generateByTemplate, generatePostSet
  });
})();
