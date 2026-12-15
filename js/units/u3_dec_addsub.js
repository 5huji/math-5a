// 第三单元：小数加减法（西师大版五上 2022课标新版 · 5 细粒度知识点）
(function () {
  const KPS = [
    {
      id: 'U3-01', weight: 'high', name: '小数加减竖式',
      formula: '小数加减法必须「小数点对齐」（相同数位对齐）；被减数小数位数不够要在末尾添 0 再减',
      pitfall: '整数减两位小数（如 31 - 4.72）最容易直接把 .72 抄下来错成 27.72！必须把 31 看成 31.00 借位退 1！',
      video: { title: '位数不同的小数加减法（阿力精讲）', duration: '4分27秒', bvid: 'BV1G6VmzBEE2', cid: '29820716266' }
    },
    {
      id: 'U3-02', weight: 'high', name: '运算律与减法的性质',
      formula: '能凑成整数的小数先加；连减两个数等于减去它们的和：a - b - c = a - (b + c)',
      pitfall: '凑整时别看错符号！13.25 - (6.25 + 3.5) 去括号后变成 13.25 - 6.25 - 3.5（加号变减号）！',
      video: { title: '小数的简便运算（阿力精讲）', duration: '5分08秒', bvid: 'BV1GzVmzuETj', cid: '29820781148' }
    },
    {
      id: 'U3-03', weight: 'mid', name: '估算钱够不够',
      formula: '判断钱够不够：把花费往大估都够就一定够；把花费往小估都不够就一定不够',
      pitfall: '证明“够不够”时别把方向估反了！想要确认钱【够】，必须把每样商品价格【往大估】！',
      video: { title: '小数的加减混合运算（阿力精讲）', duration: '4分48秒', bvid: 'BV1SCVmzvEqN', cid: '29820781913' }
    },
    {
      id: 'U3-04', weight: 'mid', name: '看错数位',
      formula: '看清是“被减数”还是“减数”看错：被减数少几差就少几；减数多几差反而少几',
      pitfall: '十分位上的 1 代表 0.1，百分位上的 1 代表 0.01，千万别把数位和差值弄混！',
      video: { title: '小数的加减混合运算（阿力精讲）', duration: '4分48秒', bvid: 'BV1SCVmzvEqN', cid: '29820781913' }
    },
    {
      id: 'U3-05', weight: 'high', name: '多步加减应用题',
      formula: '三段电线重叠：中间段 = (第一二段和 + 第二三段和) − 总长；总高度差注意累加基座高度',
      pitfall: '往返取东西（如走了 0.3 km 回家取本子再走）多走了 2 个 0.3 km，不是 1 个！',
      video: { title: '小数的加减混合运算（阿力精讲）', duration: '4分48秒', bvid: 'BV1SCVmzvEqN', cid: '29820781913' }
    }
  ];

  const TEMPLATES = {
    u3_add_diff: (tier) => {
      const a = tier === 'basic'
        ? window.r2(window.randInt(12, 68) + window.randInt(1, 9) * 0.1)
        : String(window.randInt(12, 55));
      const b = window.r2(window.randInt(11, 39) + window.randInt(11, 89) * 0.01);
      const ans = window.DEC.str(window.DEC.add(a, b));
      return {
        templateId: 'u3_add_diff', kp: 'U3-01', section: '小数加法（对齐数位）', type: 'number', unit: '', scratch: true,
        stem: `列竖式计算：${a} + ${b} = （ ）。`, svgSpec: null, answer: ans,
        diag: `小数点对齐（整数把小数点看在个位右下角），结果是 ${ans}。`
      };
    },
    u3_sub_borrow: (tier) => {
      const big = tier === 'basic'
        ? window.r2(window.randInt(25, 65) + window.randInt(1, 8) * 0.1)
        : String(window.randInt(20, 60));
      const sub = window.r2(window.randInt(3, 18) + window.randInt(12, 88) * 0.01);
      const ans = window.DEC.str(window.DEC.sub(big, sub));
      return {
        templateId: 'u3_sub_borrow', kp: 'U3-01', section: '小数减法（末尾补0借位）', type: 'number', unit: '', scratch: true,
        stem: `列竖式计算：${big} - ${sub} = （ ）（注意末尾补 0 再借位！）。`, svgSpec: null, answer: ans,
        diag: `把 ${big} 末尾补成两位小数再对齐相减，结果是 ${ans}。`
      };
    },
    u3_law_add: () => {
      const a = window.randInt(2, 18);
      const d1 = window.randInt(12, 88), d2 = 100 - d1;
      const n1 = window.r2(a + d1 / 100), n2 = window.r2(window.randInt(3, 15) + window.randInt(11, 89) * 0.01), n3 = window.r2(window.randInt(2, 9) + d2 / 100);
      const ans = window.DEC.str(window.DEC.add(window.DEC.add(n1, n2), n3));
      return {
        templateId: 'u3_law_add', kp: 'U3-02', section: '加法凑整简算', type: 'number', unit: '', scratch: true,
        stem: `用简便方法计算：${n1} + ${n2} + ${n3} = （ ）。`, svgSpec: null, answer: ans,
        diag: `先让 ${n1} + ${n3} 凑成整数 ${window.DEC.str(window.DEC.add(n1, n3))}，再加上 ${n2} = ${ans}。`
      };
    },
    u3_law_sub: () => {
      const tot = window.r2(window.randInt(18, 45) + window.randInt(11, 89) * 0.01);
      const d = window.randInt(15, 85);
      const b1 = window.r2(window.randInt(2, 6) + d / 100), b2 = window.r2(window.randInt(1, 5) + (100 - d) / 100);
      const ans = window.DEC.str(window.DEC.sub(window.DEC.sub(tot, b1), b2));
      return {
        templateId: 'u3_law_sub', kp: 'U3-02', section: '连减性质简算', type: 'number', unit: '', scratch: true,
        stem: `用简便方法计算：${tot} - ${b1} - ${b2} = （ ）。`, svgSpec: null, answer: ans,
        diag: `利用连减性质：${tot} - (${b1} + ${b2}) = ${tot} - ${window.DEC.str(window.DEC.add(b1, b2))} = ${ans}。`
      };
    },
    u3_law_bracket: () => {
      const n1 = window.DEC.fixed(window.randInt(12, 25) + window.randInt(15, 85) / 100, 2);
      const tail = n1.split('.')[1];
      const n2 = `${window.randInt(3, 8)}.${tail}`;
      const n3 = window.r2(window.randInt(1, 4) + window.randInt(12, 75) / 100);
      const ans = window.DEC.str(window.DEC.sub(window.DEC.sub(n1, n2), n3));
      return {
        templateId: 'u3_law_bracket', kp: 'U3-02', section: '去括号变号简算', type: 'number', unit: '', scratch: true,
        stem: `计算：${n1} - (${n2} + ${n3}) = （ ）。`, svgSpec: null, answer: ans,
        mistakes: [{ value: window.DEC.str(window.DEC.add(window.DEC.sub(n1, n2), n3)), reason: '去括号时 + 没有变成 -' }],
        diag: `去括号要变号：${n1} - ${n2} - ${n3} = ${window.DEC.str(window.DEC.sub(n1, n2))} - ${n3} = ${ans}！`
      };
    },
    u3_estimate_buy: () => {
      const budget = window.pickOne([50, 60, 80]);
      const wantEnough = window.randInt(0, 1) === 1;
      let p1, p2, p3, estSum, estDesc;
      if (wantEnough) {
        // 往大估总和 <= budget，确保单向估算必能判定「够」
        const target = budget - window.randInt(0, 3);
        const u1 = window.randInt(Math.floor(target * 0.28), Math.floor(target * 0.38));
        const u2 = window.randInt(Math.floor(target * 0.28), Math.floor(target * 0.38));
        const u3 = target - u1 - u2;
        p1 = window.r2((u1 - 1) + window.randInt(5, 9) / 10);
        p2 = window.r2((u2 - 1) + window.randInt(5, 9) / 10);
        p3 = window.r2((u3 - 1) + window.randInt(5, 9) / 10);
        estSum = u1 + u2 + u3;
        estDesc = `往大估：${u1} + ${u2} + ${u3} = ${estSum} 元 ≤ ${budget} 元，往大估都够，所以一定够！`;
      } else {
        // 往小估总和 > budget，确保单向估算必能判定「不够」
        const target = budget + window.randInt(1, 5);
        const d1 = window.randInt(Math.floor(target * 0.28), Math.floor(target * 0.38));
        const d2 = window.randInt(Math.floor(target * 0.28), Math.floor(target * 0.38));
        const d3 = target - d1 - d2;
        p1 = window.r2(d1 + window.randInt(1, 5) / 10);
        p2 = window.r2(d2 + window.randInt(1, 5) / 10);
        p3 = window.r2(d3 + window.randInt(1, 5) / 10);
        estSum = d1 + d2 + d3;
        estDesc = `往小估：${d1} + ${d2} + ${d3} = ${estSum} 元 ＞ ${budget} 元，往小估都不够，所以一定不够！`;
      }
      const sum = window.DEC.add(window.DEC.add(p1, p2), p3);
      const enough = window.DEC.cmp(sum, budget) <= 0;
      const ch = window.makeTextChoices(enough ? '够' : '不够', [enough ? '不够' : '够', '刚好花完', '无法判断']);
      return {
        templateId: 'u3_estimate_buy', kp: 'U3-03', section: '估算钱够不够', type: 'choice',
        stem: `妈妈带 ${budget} 元买三样东西：${p1} 元、${p2} 元、${p3} 元，带的钱（ ）。`,
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `${estDesc}（精确核对：${p1} + ${p2} + ${p3} = ${window.DEC.str(sum)} 元）`
      };
    },
    u3_mistake_diff: () => {
      const p1 = window.randInt(6, 9), p2 = window.randInt(1, 4);
      const t1 = window.randInt(1, 4), t2 = window.randInt(6, 9);
      const deltaMin = window.DEC.mul(p1 - p2, '0.01');
      const deltaSub = window.DEC.mul(t2 - t1, '0.1');
      const ans = window.DEC.str(window.DEC.add(deltaMin, deltaSub));
      return {
        templateId: 'u3_mistake_diff', kp: 'U3-04', section: '错算反推（教材思考题）', type: 'number', unit: '', scratch: true,
        stem: `计算小数减法时，粗心把被减数百分位上的 ${p1} 看作了 ${p2}，把减数十分位上的 ${t1} 看作了 ${t2}。这样算出的差比正确答案少（ ）？`,
        svgSpec: null, answer: ans,
        diag: `被减数少了 ${window.DEC.str(deltaMin)}（差少 ${window.DEC.str(deltaMin)}），减数多了 ${window.DEC.str(deltaSub)}（多减了，差又少 ${window.DEC.str(deltaSub)}），共少了 ${ans}！`
      };
    },
    u3_tower_diff: () => {
      const hill = window.r2(window.randInt(12, 28) + 0.5);
      const t1 = window.r2(window.randInt(22, 35) + 0.5);
      const t2 = window.r2(window.randInt(18, 30) + window.randInt(15, 75) * 0.01);
      const top = window.DEC.str(window.DEC.add(hill, t1));
      const ans = window.DEC.str(window.DEC.sub(top, t2));
      return {
        templateId: 'u3_tower_diff', kp: 'U3-05', section: '问题提出（教材两塔高度差）', type: 'steps', scratch: true,
        stem: `电信塔建在 ${hill} m 高的小山上，电信塔本身高 ${t1} m；旁边平地上的电力塔高 ${t2} m。分步求两塔顶端相差多少米：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 电信塔顶端总高 =', unit: 'm', expected: top }, { key: 'final', label: '② 两塔顶端相差 =', unit: 'm', expected: ans }],
        answer: ans, diag: `电信塔总高 = ${hill}+${t1} = ${top} m，减去电力塔 ${t2} m = ${ans} m。`
      };
    },
    u3_wire_3seg: () => {
      const s1 = window.r2(window.randInt(25, 42) / 10), s2 = window.r2(window.randInt(18, 35) / 10), s3 = window.r2(window.randInt(22, 38) / 10);
      const tot = window.DEC.str(window.DEC.add(window.DEC.add(s1, s2), s3));
      const sum12 = window.DEC.str(window.DEC.add(s1, s2));
      const sum23 = window.DEC.str(window.DEC.add(s2, s3));
      return {
        templateId: 'u3_wire_3seg', kp: 'U3-05', section: '三段电线重叠问题', type: 'number', unit: 'm', scratch: true,
        stem: `把长 ${tot} m 的电线剪成 3 段，第 1、2 段共长 ${sum12} m，第 2、3 段共长 ${sum23} m，第 2 段长（ ）m。`,
        svgSpec: null, answer: s2,
        diag: `(${sum12} + ${sum23}) - ${tot} = ${s2} m（第 2 段被算了两次）！`
      };
    }
  };

  const KP_TMPLS = {
    'U3-01': ['u3_add_diff', 'u3_sub_borrow'],
    'U3-02': ['u3_law_add', 'u3_law_sub', 'u3_law_bracket'],
    'U3-03': ['u3_estimate_buy'],
    'U3-04': ['u3_mistake_diff'],
    'U3-05': ['u3_tower_diff', 'u3_wire_3seg']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第三单元热身：小数加减法只有一条铁律——「小数点对齐」！</h2>
        <p>西师大版第三单元重点抓两坑：整数减小数末尾补 0 再借位、去括号变号简算、往大估/往小估、看错数位与重叠多步应用题。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>位数相同/不同的小数加减法、加减简算、往大/往小估算、看错数位以及重叠多步应用。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>算零花钱余额、身高体重差、生活账单对账全靠小数加减法！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 小数点对齐再算 → ② 整数末尾点点补 0 再借位 → ③ 简算搬家或去括号要看清符号！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 整数减小数补 0 坑</strong><span class="tag" id="wtag-1">点下面揭晓</span></div>
          <div class="magic-visual">
            <div style="font-size:18px;font-weight:900;color:#1E3A8A;">31 - 4.72 = <span id="u3-w1" style="color:#DC2626;">?</span></div>
            <div style="font-size:12.5px;color:#64748B;">别直接抄 .72，把 31 写成 31.00！</div>
          </div>
          <div class="magic-formula">末尾补 0 借位：31.00 - 4.72</div>
          <button class="magic-btn" onclick="u3Warm(1)">🔍 看正确竖式结果</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 连减添括号凑整</strong><span class="tag" id="wtag-2">点下面揭晓</span></div>
          <div class="magic-visual">
            <div style="font-size:16px;font-weight:900;color:#1E3A8A;">18.75 - 0.43 - 4.57 = <span id="u3-w2" style="color:#16A34A;">?</span></div>
            <div style="font-size:12.5px;color:#64748B;">0.43 + 4.57 正好等于 5！</div>
          </div>
          <div class="magic-formula">a - b - c = a - (b + c)</div>
          <button class="magic-btn" onclick="u3Warm(2)">🧩 凑整秒算答案</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 估算：估大还是估小？</strong><span class="tag" id="wtag-3">点下面揭晓</span></div>
          <div class="magic-visual" style="font-size:14px;font-weight:700;color:#334155;">
            <div>带 100 元买东西怕【不够】，要把价钱往<span id="u3-w3a" style="color:#DC2626;">?</span>估</div>
            <div>想证明一定【够买】，要把价钱往<span id="u3-w3b" style="color:#16A34A;">?</span>估</div>
          </div>
          <div class="magic-formula">估大都够 → 一定够；估小都不够 → 一定不够</div>
          <button class="magic-btn" onclick="u3Warm(3)">🛒 理清估算方向</button>
        </div>
      </div>
    `;
  }

  window.u3Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面揭晓'; tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u3-w1').textContent = on ? '26.28（不是 27.72）' : '?';
    if (n === 2) document.getElementById('u3-w2').textContent = on ? '18.75 - 5 = 13.75' : '?';
    if (n === 3) {
      document.getElementById('u3-w3a').textContent = on ? '【小】' : '?';
      document.getElementById('u3-w3b').textContent = on ? '【大】' : '?';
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
    const fn = TEMPLATES[tid] || TEMPLATES.u3_sub_borrow;
    return window.genNoRepeat(tid, () => fn(tier));
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u3_sub_borrow'];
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
    id: 'U3', num: '第三单元', title: '小数加减法', shortTitle: '3 小数加减',
    desc: '小数加减竖式、运算律、估算、看错数位与多步应用题（5考点）',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, getPaperCount, generatePaper, generateByTemplate, generatePostSet
  });
})();
