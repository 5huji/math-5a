// 第六单元：多边形面积的计算（西师大版五上 2022课标新版 · 7 细粒度知识点）
(function () {
  const KPS = [
    {
      id: 'U6-01', weight: 'high', name: '平行四边形面积',
      formula: 'S = 底 × 对应的高（不除以 2）；长方形木框拉成平行四边形周长不变、面积变小',
      pitfall: '必须用「底 × 垂直于这条底的高」，绝不能乘斜边！',
      video: { title: '平行四边形的面积（清华附小动画）', duration: '3分28秒', bvid: 'BV1Fy411B7yE', cid: '1600383870' }
    },
    {
      id: 'U6-02', weight: 'high', name: '三角形面积',
      formula: 'S = 底 × 高 ÷ 2 ｜ 反求高：h = 2S ÷ 底 ｜ 等底等高平行四边形是三角形 2 倍',
      pitfall: '算面积别忘 ÷2；已知面积反求高或底，要先让「面积 × 2」再除以底/高！',
      video: { title: '三角形的面积（清华附小动画）', duration: '3分40秒', bvid: 'BV1hZ421M7gy', cid: '1600383973' }
    },
    {
      id: 'U6-03', weight: 'high', name: '梯形面积',
      formula: 'S = (上底 + 下底) × 高 ÷ 2 ｜ 斜腰靠墙梯形（高为垂直篱笆）：上底+下底 = 篱笆总长 − 高 ｜ 原木堆 = (顶层+底层)×层数÷2',
      pitfall: '算梯形面积别忘 ÷2；靠墙梯形先看清哪条边靠墙不围；已知面积反求下底，先「面积 × 2 ÷ 高」再减上底！',
      video: { title: '梯形的面积（阿力精讲）', duration: '4分27秒', bvid: 'BV1uk67YzELb', cid: '27621920308' }
    },
    {
      id: 'U6-04', weight: 'mid', name: '组合图形',
      formula: '分割法（分成几个基本图形相加）或添补法（大图形减去挖空的小图形）',
      pitfall: '添补或分割时看清各边长度，别重复计算也别漏算其中一块！',
      video: { title: '梯形与组合图形面积（阿力精讲）', duration: '4分27秒', bvid: 'BV1uk67YzELb', cid: '27621920308' }
    },
    {
      id: 'U6-05', weight: 'low', name: '估算不规则图形面积',
      formula: '估算面积 = 满格数 + 不满一格数 ÷ 2（实际面积介于「满格数」与「全算整格数」之间）',
      pitfall: '注意看清题中「每个小方格代表多少」——算出格数后要乘每格面积！',
      video: { title: '不规则图形面积估算（阿力精讲）', duration: '4分17秒', bvid: 'BV1wZ67YbEpw', cid: '27622050575' }
    },
    {
      id: 'U6-06', weight: 'high', name: '公顷、平方千米',
      formula: '1 hm² = 10000 m² ｜ 1 km² = 100 hm² = 1000000 m²',
      pitfall: '平方米变公顷去掉 4 个 0（÷10000），公顷变平方千米去掉 2 个 0（÷100），别用成 1000！',
      video: { title: '公顷和平方千米（阿力精讲）', duration: '3分03秒', bvid: 'BV1VnKKeLEku', cid: '26330502579' }
    },
    {
      id: 'U6-07', weight: 'low', name: '梯形里最大的三角形或平行四边形',
      formula: '梯形里画最大三角形：以下底为底、梯形高为高（S = 下底×高÷2）；最大平行四边形：以上底为底（S = 上底×高）',
      pitfall: '分清要画“最大三角形”选下底，“最大平行四边形”选上底，别选错底边！',
      video: { title: '梯形的面积与拆分（阿力精讲）', duration: '4分27秒', bvid: 'BV1uk67YzELb', cid: '27621920308' }
    }
  ];

  const TEMPLATES = {
    u6_para: (tier) => {
      const a = window.randInt(6, 15), h = window.randInt(4, 10), s = h + window.randInt(1, 3);
      return {
        templateId: 'u6_para', kp: 'U6-01', section: '平行四边形面积', type: 'number', unit: 'cm²', scratch: true,
        stem: tier === 'basic'
          ? `一个平行四边形底是 ${a} cm，对应高是 ${h} cm，面积是（ ）cm²。`
          : `如图，平行四边形底 ${a} cm，斜边 ${s} cm，高 ${h} cm，面积是（ ）cm²。`,
        svgSpec: tier === 'basic' ? null : { kind: 'paraSlant', a, s, h }, answer: a * h,
        mistakes: tier === 'basic' ? [] : [{ value: String(a * s), reason: '误用底 × 斜边，斜边不是高' }],
        diag: `平行四边形面积 = 底×对应高 = ${a}×${h} = ${a * h} cm²${tier === 'basic' ? '' : `（斜边 ${s} 是干扰项）`}。`
      };
    },
    u6_para_inv: () => {
      const a = window.randInt(6, 15), h = window.randInt(4, 11), area = a * h;
      const askBase = window.randInt(0, 1) === 1;
      if (askBase) {
        return {
          templateId: 'u6_para_inv', kp: 'U6-01', section: '平行四边形反求底', type: 'number', unit: 'cm', scratch: true,
          stem: `一个平行四边形的面积是 ${area} cm²，对应的高是 ${h} cm，这条高对应的底是（ ）cm。`,
          svgSpec: null, answer: a,
          diag: `平行四边形反求底 = 面积 ÷ 高 = ${area} ÷ ${h} = ${a} cm（不用乘 2）。`
        };
      }
      return {
        templateId: 'u6_para_inv', kp: 'U6-01', section: '平行四边形反求高', type: 'number', unit: 'cm', scratch: true,
        stem: `一个平行四边形的面积是 ${area} cm²，底是 ${a} cm，这条底对应的高是（ ）cm。`,
        svgSpec: null, answer: h,
        diag: `平行四边形反求高 = 面积 ÷ 底 = ${area} ÷ ${a} = ${h} cm（不用乘 2）。`
      };
    },
    u6_tri: (tier) => {
      if (tier === 'basic') {
        const a = window.randInt(3, 9) * 2, h = window.randInt(4, 11);
        return {
          templateId: 'u6_tri', kp: 'U6-02', section: '三角形面积', type: 'number', unit: 'cm²', scratch: true,
          stem: `一个三角形底是 ${a} cm，高是 ${h} cm，面积是（ ）cm²。`, svgSpec: null, answer: a * h / 2,
          mistakes: [{ value: String(a * h), reason: '计算三角形面积忘了 ÷ 2' }],
          diag: `底×高÷2 = ${a}×${h}÷2 = ${a * h / 2} cm²。`
        };
      }
      const b = window.randInt(5, 12), h = window.randInt(2, 6) * 2, area = b * h / 2;
      return {
        templateId: 'u6_tri', kp: 'U6-02', section: '三角形反求高', type: 'number', unit: 'cm', scratch: true,
        stem: `如图，三角形面积是 ${area} cm²，底是 ${b} cm，高是（ ）cm。`,
        svgSpec: { kind: 'triInv', a: b, area }, answer: h,
        diag: `反求高必须先×2：${area}×2÷${b} = ${h} cm！`
      };
    },
    u6_tri_rt: () => {
      const triples = [[6, 8, 10], [3, 4, 5], [9, 12, 15], [5, 12, 13], [8, 15, 17]];
      const [a, b, c] = window.pickOne(triples);
      const ans = a * b / 2;
      return {
        templateId: 'u6_tri_rt', kp: 'U6-02', section: '直角三角形面积', type: 'number', unit: 'cm²', scratch: true,
        stem: `如图，直角三角形三条边分别是 ${a} cm、${b} cm、${c} cm，它的面积是（ ）cm²。`,
        svgSpec: { kind: 'rtTri', a, b, c }, answer: ans,
        mistakes: [
          { value: String(a * b), reason: '计算三角形面积忘了 ÷ 2' },
          { value: String(b * c / 2), reason: '误用斜边当高，直角三角形应找两条直角边相乘 ÷ 2' }
        ],
        diag: `直角三角形两条直角边互为底和高（斜边 ${c} cm 最长不能当底或高）：${a}×${b}÷2 = ${ans} cm²！`
      };
    },
    u6_trap_fence: (tier) => {
      if (tier === 'basic') {
        const a = window.randInt(3, 8), b = a + window.randInt(2, 6), h = window.randInt(2, 5) * 2;
        return {
          templateId: 'u6_trap_fence', kp: 'U6-03', section: '梯形面积', type: 'number', unit: 'cm²', scratch: true,
          stem: `如图，梯形上底 ${a} cm、下底 ${b} cm、高 ${h} cm，面积是（ ）cm²。`,
          svgSpec: { kind: 'trap', a, b, h }, answer: (a + b) * h / 2,
          mistakes: [{ value: String((a + b) * h), reason: '计算梯形面积忘了 ÷ 2' }],
          diag: `(${a}+${b})×${h}÷2 = ${(a + b) * h / 2} cm²。`
        };
      }
      const h = window.randInt(3, 6) * 2, ab = window.randInt(14, 30), tot = ab + h;
      const ans = ab * h / 2;
      return {
        templateId: 'u6_trap_fence', kp: 'U6-03', section: '斜腰靠墙篱笆梯形', type: 'steps', scratch: true,
        stem: `如图，用 ${tot} m 长的篱笆围成直角梯形菜地，斜腰靠墙不围，垂直于上下底的一条篱笆长 ${h} m（即梯形的高），分步求菜地面积：`,
        svgSpec: { kind: 'fence', tot, h },
        steps: [{ key: 's1', label: '① 上底 + 下底 =', unit: 'm', expected: ab }, { key: 'final', label: '② 菜地面积 =', unit: 'm²', expected: ans }],
        answer: ans, diag: `斜腰靠墙不围，三面篱笆 = 上底 + 下底 + 高，所以上底+下底 = ${tot} - ${h} = ${ab} m，面积 = ${ab}×${h}÷2 = ${ans} m²。`
      };
    },
    u6_trap_inv: () => {
      const isLogs = window.randInt(0, 1) === 1;
      if (isLogs) {
        const top = window.randInt(3, 6), layers = window.randInt(4, 7), bot = top + layers - 1;
        const ans = (top + bot) * layers / 2;
        return {
          templateId: 'u6_trap_inv', kp: 'U6-03', section: '梯形原木堆模型', type: 'number', unit: '根', scratch: true,
          stem: `工地堆放了一批圆木，最顶层有 ${top} 根，最底层有 ${bot} 根，每相邻两层相差 1 根（共 ${layers} 层），这堆圆木一共有（ ）根。`,
          svgSpec: null, answer: ans,
          mistakes: [{ value: String((top + bot) * layers), reason: '梯形公式忘了 ÷ 2' }],
          diag: `圆木总根数 = (顶层 + 底层) × 层数 ÷ 2 = (${top} + ${bot}) × ${layers} ÷ 2 = ${ans} 根！`
        };
      }
      const a = window.randInt(4, 9), b = a + window.randInt(3, 8), h = window.randInt(2, 5) * 2;
      const area = (a + b) * h / 2;
      return {
        templateId: 'u6_trap_inv', kp: 'U6-03', section: '梯形面积反求下底', type: 'steps', scratch: true,
        stem: `一个梯形的面积是 ${area} cm²，高是 ${h} cm，上底是 ${a} cm，分步求下底长：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 上底 + 下底 =', unit: 'cm', expected: a + b }, { key: 'final', label: '② 下底长 =', unit: 'cm', expected: b }],
        answer: b, diag: `先算上下底之和 = 面积×2÷高 = ${area}×2÷${h} = ${a + b} cm，再减上底得下底 = ${a + b} - ${a} = ${b} cm！`
      };
    },
    u6_combo_shape: () => {
      const l = window.randInt(8, 14), w = window.randInt(5, 8), ca = window.randInt(2, 4) * 2, ch = window.randInt(2, 4);
      const triA = ca * ch / 2, rem = l * w - triA;
      return {
        templateId: 'u6_combo_shape', kp: 'U6-04', section: '组合图形添补（剪角）', type: 'steps', scratch: true,
        stem: `如图，从长 ${l} cm、宽 ${w} cm 的长方形右上角剪去底 ${ca} cm、高 ${ch} cm 的三角形，求剩余面积：`,
        svgSpec: { kind: 'cutRect', l, w, ca, ch },
        steps: [{ key: 's1', label: '① 剪去三角形 =', unit: 'cm²', expected: triA }, { key: 'final', label: '② 剩余蓝色面积 =', unit: 'cm²', expected: rem }],
        answer: rem, diag: `大长方形 ${l * w} - 三角形 ${triA} = ${rem} cm²。`
      };
    },
    u6_combo_house: () => {
      const l = window.randInt(3, 7) * 2, w = window.randInt(4, 8), th = window.randInt(2, 5);
      const rectA = l * w, triA = l * th / 2, tot = rectA + triA;
      return {
        templateId: 'u6_combo_house', kp: 'U6-04', section: '组合图形分割（房屋山墙）', type: 'steps', scratch: true,
        stem: `如图，一面房子侧面墙由下方长 ${l} m、宽 ${w} m 的长方形和上方高 ${th} m 的三角形屋顶组成，分步求墙面总面积：`,
        svgSpec: { kind: 'house', l, w, th },
        steps: [{ key: 's1', label: '① 屋顶三角形面积 =', unit: 'm²', expected: triA }, { key: 'final', label: '② 墙面总面积 =', unit: 'm²', expected: tot }],
        answer: tot, diag: `分割法相加：三角形 ${l}×${th}÷2 = ${triA} m²，长方形 ${l}×${w} = ${rectA} m²，合计 ${tot} m²。`
      };
    },
    u6_combo_lshape: () => {
      const l = window.randInt(10, 16), w = window.randInt(7, 11);
      const cl = window.randInt(3, 6), cw = window.randInt(2, 4);
      const cutA = cl * cw, rem = l * w - cutA;
      return {
        templateId: 'u6_combo_lshape', kp: 'U6-04', section: '组合图形添补（L形菜地）', type: 'steps', scratch: true,
        stem: `如图，一块 L 形菜地原本长 ${l} m、宽 ${w} m，右上角缺口长 ${cl} m、宽 ${cw} m，分步求菜地实际面积：`,
        svgSpec: { kind: 'lShape', l, w, cl, cw },
        steps: [{ key: 's1', label: '① 右上角缺口面积 =', unit: 'm²', expected: cutA }, { key: 'final', label: '② L形菜地实际面积 =', unit: 'm²', expected: rem }],
        answer: rem, diag: `添补法：大长方形 ${l}×${w} = ${l * w} m²，减去缺口 ${cl}×${cw} = ${cutA} m²，得 ${rem} m²。`
      };
    },
    u6_grid_est: (tier) => {
      const cw = window.randInt(3, 6), rh = window.randInt(2, 4);
      const full = cw * rh, half = 2 * (cw + rh);
      const cellArea = tier === 'hard' ? window.pickOne([2, 4, 16]) : 1;
      const unit = cellArea === 1 ? 'cm²' : 'm²';
      const totCells = full + half / 2;
      const ans = window.DEC.str(window.DEC.mul(totCells, cellArea));
      return {
        templateId: 'u6_grid_est', kp: 'U6-05', section: '方格估算（教材P86）', type: 'number', unit, scratch: true,
        stem: `如图，在方格纸（每小格表示 ${cellArea} ${unit}）上估算绿色不规则图形的面积：满格 ${full} 格，不满一格 ${half} 格（不满一格按半格算），总面积约（ ）${unit}。`,
        svgSpec: { kind: 'gridEst', cw, rh, cellArea, unit }, answer: ans,
        diag: `共有 ${full} + ${half}÷2 = ${totCells} 格，再乘每格 ${cellArea} ${unit} = ${ans} ${unit}。`
      };
    },
    u6_hm_km: (tier) => {
      if (tier === 'basic') {
        const hm = window.randInt(2, 25);
        return {
          templateId: 'u6_hm_km', kp: 'U6-06', section: '公顷换算', type: 'number', unit: 'm²', scratch: false,
          stem: `单位换算：${hm} hm²（公顷） = （ ）m²。`, svgSpec: null, answer: hm * 10000,
          diag: `1 公顷 = 10000 m²，${hm} hm² = ${hm * 10000} m²。`
        };
      }
      const isKm = window.randInt(0, 1) === 1;
      if (isKm) {
        const km = window.r2(window.randInt(12, 85) / 10);
        const ans = window.DEC.str(window.DEC.mul(km, 100));
        return {
          templateId: 'u6_hm_km', kp: 'U6-06', section: '平方千米与公顷', type: 'number', unit: 'hm²', scratch: false,
          stem: `单位换算：${km} km² = （ ）hm²（公顷）。`, svgSpec: null, answer: ans,
          diag: `1 km² = 100 hm²，×100 小数点右移两位得 ${ans} hm²。`
        };
      }
      const m2 = window.randInt(15, 95) * 1000;
      const ans = window.DEC.str(window.DEC.shift(m2, -4));
      return {
        templateId: 'u6_hm_km', kp: 'U6-06', section: '平方米化公顷', type: 'number', unit: 'hm²', scratch: true,
        stem: `单位换算：${m2} m² = （ ）hm²（公顷）。`, svgSpec: null, answer: ans,
        diag: `1 hm² = 10000 m²，小化大除以 10000（左移4位），得 ${ans} hm²。`
      };
    },
    u6_hm_field: () => {
      const len = window.pickOne([200, 250, 300, 400, 500]);
      const wid = window.pickOne([100, 120, 150, 200]);
      const m2 = len * wid;
      const hm2 = window.DEC.str(window.DEC.shift(m2, -4));
      return {
        templateId: 'u6_hm_field', kp: 'U6-06', section: '农田面积与公顷换算', type: 'steps', scratch: true,
        stem: `一块长方形试验田长 ${len} m、宽 ${wid} m，分步求它的面积合多少公顷：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 试验田面积 =', unit: 'm²', expected: m2 }, { key: 'final', label: '② 合多少公顷 =', unit: 'hm²', expected: hm2 }],
        answer: hm2, diag: `先算 ${len}×${wid} = ${m2} m²，再除以 10000 化公顷得 ${hm2} hm²！`
      };
    },
    u6_trap_max_shape: () => {
      const a = window.randInt(5, 9), b = a + window.randInt(3, 7), h = window.randInt(2, 5) * 2;
      const maxTri = b * h / 2, maxPara = a * h;
      return {
        templateId: 'u6_trap_max_shape', kp: 'U6-07', section: '梯形内最大图形（总复习19题）', type: 'steps', scratch: true,
        stem: `如图，梯形上底 ${a} cm、下底 ${b} cm、高 ${h} cm。分别求从中剪出的最大三角形和最大平行四边形面积：`,
        svgSpec: { kind: 'trap', a, b, h },
        steps: [{ key: 's1', label: '① 最大三角形面积 =', unit: 'cm²', expected: maxTri }, { key: 'final', label: '② 最大平行四边形面积 =', unit: 'cm²', expected: maxPara }],
        answer: maxPara, diag: `最大三角形以下底作底：${b}×${h}÷2=${maxTri} cm²；最大平行四边形以上底作底：${a}×${h}=${maxPara} cm²！`
      };
    }
  };

  const KP_TMPLS = {
    'U6-01': ['u6_para', 'u6_para_inv'],
    'U6-02': ['u6_tri', 'u6_tri_rt'],
    'U6-03': ['u6_trap_fence', 'u6_trap_inv'],
    'U6-04': ['u6_combo_shape', 'u6_combo_house', 'u6_combo_lshape'],
    'U6-05': ['u6_grid_est'],
    'U6-06': ['u6_hm_km', 'u6_hm_field'],
    'U6-07': ['u6_trap_max_shape']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第六单元热身：所有多边形都靠「剪·拼·补」变成已知图形 + 记住「公顷/平方千米」！</h2>
        <p>西师大版第六单元覆盖平行四边形/三角形/梯形/组合图形/不规则估算/梯形内最大图形，以及公顷 hm² 和平方千米 km²！</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>平行四边形、三角形、梯形、组合图形割补、方格估算，以及公顷(10000 m²)和平方千米(100 hm²)。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>算农田产量、校园面积、水池与墙面粉刷全用这套公式。</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 认准直角符号找高 → ② 三角形/梯形千万别忘 ÷2 → ③ 1 hm² = 10000 m²、1 km² = 100 hm²！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 平行四边形剪拼</strong><span class="tag" id="wtag-1">点下面变形</span></div>
          <div class="magic-visual">
            <svg viewBox="0 0 260 100" style="max-width:230px;"><polygon points="65,18 205,18 165,86 65,86" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><g id="u6-w1" class="anim-piece"><polygon points="65,18 65,86 25,86" fill="#FDE047" stroke="#CA8A04" stroke-width="2"/></g></svg>
          </div>
          <div class="magic-formula">S = 底 × 高（不除以 2）</div>
          <button class="magic-btn" onclick="u6Warm(1)">✂️ 剪移拼成长方形</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 三角形 & 梯形双拼</strong><span class="tag" id="wtag-2">点下面揭晓</span></div>
          <div class="magic-visual" style="font-size:14.5px;font-weight:800;color:#334155;">
            <div>三角形面积 = <span id="u6-w2a" style="color:#DB2777;">?</span></div>
            <div>梯形面积 = <span id="u6-w2b" style="color:#7C3AED;">?</span></div>
          </div>
          <div class="magic-formula">两个完全一样拼成平行四边形 → 必须 ÷2</div>
          <button class="magic-btn" onclick="u6Warm(2)">🔄 唤醒 ÷2 公式</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 大面积单位进率</strong><span class="tag" id="wtag-3">点下面揭晓</span></div>
          <div class="magic-visual" style="font-size:14.5px;font-weight:800;color:#334155;">
            <div>1 hm²（公顷）= <span id="u6-w3a" style="color:#2563EB;">? m²</span></div>
            <div>1 km² = <span id="u6-w3b" style="color:#16A34A;">? hm²</span></div>
          </div>
          <div class="magic-formula">边长 100m 是 1公顷；边长 1km 是 1平方千米</div>
          <button class="magic-btn" onclick="u6Warm(3)">🌍 牢记 10000 与 100</button>
        </div>
      </div>
    `;
  }

  window.u6Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面变形'; tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u6-w1').style.transform = on ? 'translateX(140px)' : 'translateX(0)';
    if (n === 2) {
      document.getElementById('u6-w2a').textContent = on ? '底 × 高 ÷ 2' : '?';
      document.getElementById('u6-w2b').textContent = on ? '(上底 + 下底) × 高 ÷ 2' : '?';
    }
    if (n === 3) {
      document.getElementById('u6-w3a').textContent = on ? '10000 m²' : '? m²';
      document.getElementById('u6-w3b').textContent = on ? '100 hm²' : '? hm²';
    }
  };

  function perKpCount(kp) {
    return kp.weight === 'high' ? 2 : 1;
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
    const fn = TEMPLATES[tid] || TEMPLATES.u6_para;
    return window.genNoRepeat(tid, () => fn(tier));
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u6_para'];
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
    id: 'U6', num: '第六单元', title: '多边形面积的计算', shortTitle: '6 多边形面积',
    desc: '平行四边形/三角形/梯形/组合/估算、梯形拆分与公顷/平方千米（7考点）',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, getPaperCount, generatePaper, generateByTemplate, generatePostSet
  });
})();
