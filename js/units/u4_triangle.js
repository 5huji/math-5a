// 第四单元：三角形的边与角（西师大版五上 2022课标新版 · 3 细粒度知识点）
(function () {
  const KPS = [
    {
      id: 'U4-01', weight: 'high', name: '三边关系',
      formula: '三角形任意两边之和大于第三边；快速检验：最短两条边的和 ＞ 最长边',
      pitfall: '两条短边之和【等于】最长边（如 4 cm、6 cm、10 cm）也围不成三角形！必须严格「大于」！',
      video: { title: '认识三角形与三边关系（阿力精讲）', duration: '5分15秒', bvid: 'BV1mUVmzwEhE', cid: '29820586856' }
    },
    {
      id: 'U4-02', weight: 'high', name: '用内角和求未知角',
      formula: '三角形三个内角和 = 180°；直角三角形两锐角之和 = 90°；等腰三角形两底角相等',
      pitfall: '直角三角形求另一个锐角时别漏掉直角是 90°；等腰三角形要看清给的是「顶角」还是「底角」！',
      video: { title: '三角形的内角和（阿力精讲）', duration: '4分58秒', bvid: 'BV1Q6VmzqEAQ', cid: '29820651153' }
    },
    {
      id: 'U4-03', weight: 'mid', name: '内角和的判断与拓展',
      formula: '判断 3 个角能否组成三角形看之和是否等于 180°；n 边形可分成 (n - 2) 个三角形，内角和 = 180° × (n - 2)',
      pitfall: '四边形 360°、五边形 540°、六边形 720°，每多一条边就多出 1 个三角形（多 180°）！',
      video: { title: '三角形内角和与多边形拓展（阿力精讲）', duration: '4分58秒', bvid: 'BV1Q6VmzqEAQ', cid: '29820651153' }
    }
  ];

  const TEMPLATES = {
    u4_can_form: () => {
      const a = window.randInt(3, 7), b = window.randInt(4, 8);
      const validC = a + b - window.randInt(1, 3);
      const badEq = a + b;
      const badGt = a + b + window.randInt(1, 4);
      const ch = window.makeTextChoices(`${a} cm、${b} cm、${validC} cm`, [
        `${a} cm、${b} cm、${badEq} cm`,
        `${a} cm、${b} cm、${badGt} cm`,
        `${a} cm、${b + 10} cm、${b} cm`
      ]);
      return {
        templateId: 'u4_can_form', kp: 'U4-01', section: '三边关系选择', type: 'choice',
        stem: '下面哪一组三条线段能围成一个三角形？（ ）',
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `检验「最短两边之和 ＞ 最长边」：${a} + ${b} = ${a + b} ＞ ${validC}，只有这组满足！`
      };
    },
    u4_third_edge_range: () => {
      const a = window.randInt(4, 12), b = a + window.randInt(2, 6);
      const maxInt = a + b - 1, minInt = b - a + 1;
      return {
        templateId: 'u4_third_edge_range', kp: 'U4-01', section: '第三边范围', type: 'steps', scratch: true,
        stem: `一个三角形的两条边长分别是 ${a} cm 和 ${b} cm，第三条边（取整厘米数）最长和最短分别是多少？`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 最短是 =', unit: 'cm', expected: minInt }, { key: 'final', label: '② 最长是 =', unit: 'cm', expected: maxInt }],
        answer: maxInt, diag: `第三边必须大于两边差(${b}-${a}=${b - a})且小于两边和(${a}+${b}=${a + b})，整数范围是 ${minInt}～${maxInt} cm。`
      };
    },
    u4_find_angle: (tier) => {
      const a1 = window.randInt(28, 75), a2 = window.randInt(30, 80);
      const ans = 180 - a1 - a2;
      if (tier === 'hard') {
        const r1 = window.randInt(22, 68);
        return {
          templateId: 'u4_find_angle', kp: 'U4-02', section: '直角三角形求角', type: 'number', unit: '°', scratch: false,
          stem: `如图，在一个直角三角形中，一个锐角是 ${r1}°，另一个锐角是（ ）°。`,
          svgSpec: { kind: 'rtTriAngles', a1: r1, ask: '?' }, answer: 90 - r1,
          diag: `直角三角形含有一个 90° 直角，两个锐角之和是 90°，所以另一个锐角 = 90° - ${r1}° = ${90 - r1}°。`
        };
      }
      return {
        templateId: 'u4_find_angle', kp: 'U4-02', section: '内角和求角', type: 'number', unit: '°', scratch: true,
        stem: `如图，三角形两个内角分别是 ${a1}° 和 ${a2}°，第三个角是（ ）°。`,
        svgSpec: { kind: 'triAngles', a1, a2, ask: '?' }, answer: ans,
        diag: `三角形内角和 180°，第三个角 = 180° - ${a1}° - ${a2}° = ${ans}°。`
      };
    },
    u4_isosceles: () => {
      const askTop = window.randInt(0, 1) === 1;
      if (askTop) {
        const base = window.randInt(35, 78);
        const top = 180 - base * 2;
        return {
          templateId: 'u4_isosceles', kp: 'U4-02', section: '等腰三角形求角', type: 'number', unit: '°', scratch: true,
          stem: `一个等腰三角形的底角是 ${base}°，它的顶角是（ ）°。`,
          svgSpec: null, answer: top,
          diag: `等腰三角形两个底角相等都是 ${base}°，顶角 = 180° - ${base}°×2 = ${top}°。`
        };
      }
      const top = window.randInt(20, 70) * 2;
      const base = (180 - top) / 2;
      return {
        templateId: 'u4_isosceles', kp: 'U4-02', section: '等腰三角形求角', type: 'number', unit: '°', scratch: true,
        stem: `一个等腰三角形的顶角是 ${top}°，它的一个底角是（ ）°。`,
        svgSpec: null, answer: base,
        diag: `两个底角相等，一个底角 = (180° - ${top}°) ÷ 2 = ${base}°。`
      };
    },
    u4_angle_valid: () => {
      const a = window.randInt(35, 65), b = window.randInt(40, 75), c = 180 - a - b;
      const ch = window.makeTextChoices(`${a}°、${b}°、${c}°`, [
        `${a}°、${b}°、${c + 10}°`,
        `${a}°、${b}°、${c - 10}°`,
        `90°、95°、15°`
      ]);
      return {
        templateId: 'u4_angle_valid', kp: 'U4-03', section: '内角和判断', type: 'choice',
        stem: '下面哪一组度数是一个三角形的 3 个内角？（ ）',
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `只有三个角相加刚好等于 180° 的才是三角形：${a}+${b}+${c}=180°！`
      };
    },
    u4_polygon_sum: () => {
      const n = window.pickOne([4, 5, 6, 7]);
      const names = { 4: '四边形', 5: '五边形', 6: '六边形', 7: '七边形' };
      const tris = n - 2, sum = tris * 180;
      return {
        templateId: 'u4_polygon_sum', kp: 'U4-03', section: '多边形内角和（教材思考题）', type: 'steps', scratch: true,
        stem: `把一个【${names[n]}】从一个顶点出发连对角线分成若干个三角形，分步求它的内角和：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 分成的三角形个数 =', unit: '个', expected: tris }, { key: 'final', label: `② ${names[n]}内角和 =`, unit: '°', expected: sum }],
        answer: sum, diag: `${n} 边形可分成 ${n}-2=${tris} 个三角形，内角和 = 180°×${tris} = ${sum}°。`
      };
    }
  };

  const KP_TMPLS = {
    'U4-01': ['u4_can_form', 'u4_third_edge_range'],
    'U4-02': ['u4_find_angle', 'u4_isosceles'],
    'U4-03': ['u4_polygon_sum', 'u4_angle_valid']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第四单元热身：三角形的两大秘密——「两边和＞第三边」与「内角和 180°」！</h2>
        <p>西师大版第四单元专注三角形的边和角：判能不能围成三角形、求未知角（含直角/等腰）以及内角和判断与多边形拓展。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>三边关系（短两边之和 ＞ 最长边）、内角和 180°、等腰/直角三角形求角与多边形内角和。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>做稳固支架（三角形稳定性）、算屋顶坡角与多边形内角全都要用到！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 找最长边，看另外两条加起来有没有「严格大于」它 → ② 三角之和 180° → ③ 等腰先分清顶角底角！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 4, 6, 10 能围成吗？</strong><span class="tag" id="wtag-1">点下面验证</span></div>
          <div class="magic-visual">
            <div style="font-size:17px;font-weight:900;color:#1E3A8A;">4 + 6 = 10 → <span id="u4-w1" style="color:#DC2626;">能还是不能？</span></div>
            <div style="font-size:12.5px;color:#64748B;">两根短棒正好和长棒一样长……</div>
          </div>
          <div class="magic-formula">等于也不行，必须严格大于！</div>
          <button class="magic-btn" onclick="u4Warm(1)">📐 揭晓三边铁律</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 撕拼三角形内角和</strong><span class="tag" id="wtag-2">点下面验证</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.triAngles({ a1: 60, a2: 50, ask: '∠3=?' })}</div>
          <div class="magic-formula" id="u4-w2">180° - 60° - 50° = ?°</div>
          <button class="magic-btn" onclick="u4Warm(2)">🔺 算出第三个角</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 切三角形算多边形</strong><span class="tag" id="wtag-3">点下面验证</span></div>
          <div class="magic-visual" style="font-size:14.5px;font-weight:800;color:#334155;">
            <div>五边形分成 <span id="u4-w3a" style="color:#2563EB;">?</span> 个三角形</div>
            <div>内角和 = 180° × <span id="u4-w3b" style="color:#16A34A;">?</span> = <span id="u4-w3c">?°</span></div>
          </div>
          <div class="magic-formula">n 边形分成 (n - 2) 个三角形</div>
          <button class="magic-btn" onclick="u4Warm(3)">✂️ 揭晓五边形内角和</button>
        </div>
      </div>
    `;
  }

  window.u4Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面验证'; tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u4-w1').textContent = on ? '不能！会压成一条直线' : '能还是不能？';
    if (n === 2) document.getElementById('u4-w2').textContent = on ? '180° - 110° = 70°' : '180° - 60° - 50° = ?°';
    if (n === 3) {
      document.getElementById('u4-w3a').textContent = on ? '3' : '?';
      document.getElementById('u4-w3b').textContent = on ? '3' : '?';
      document.getElementById('u4-w3c').textContent = on ? '540°' : '?°';
    }
  };

  function perKpCount() { return 3; }

  function getPaperCount(tier = 'standard') {
    return KPS.reduce((sum, kp) => sum + perKpCount(kp, tier), 0);
  }

  function generatePaper(tier = 'standard') {
    const qs = [];
    KPS.forEach(kp => {
      const list = KP_TMPLS[kp.id];
      const perKp = perKpCount(kp, tier);
      for (let i = 0; i < perKp; i++) {
        const tid = list[i % list.length];
        const q = window.genNoRepeat(tid, () => TEMPLATES[tid](tier));
        q.id = 'Q' + (qs.length + 1);
        qs.push(q);
      }
    });
    return { questions: qs };
  }

  function generateByTemplate(tid, tier = 'standard') {
    const fn = TEMPLATES[tid] || TEMPLATES.u4_find_angle;
    return window.genNoRepeat(tid, () => fn(tier));
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u4_find_angle'];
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
    id: 'U4', num: '第四单元', title: '三角形的边与角', shortTitle: '4 三角形边角',
    desc: '三边关系、内角和180°、等腰/直角求角与多边形内角和（3考点）',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, getPaperCount, generatePaper, generateByTemplate, generatePostSet
  });
})();
