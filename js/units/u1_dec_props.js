// 第一单元：小数的意义和性质（西师大版五上 2022课标新版）
(function () {
  const KPS = [
    {
      id: 'U1_KP1', name: '小数的意义、数位与计数单位', formula: '一位小数表示十分之几(0.1)，两位表示百分之几(0.01)，三位表示千分之几(0.001)；相邻进率是 10',
      pitfall: '小数部分最大的计数单位是 0.1（十分之一），没有最小的计数单位；读小数时小数部分依次读出每个数字。',
      video: { title: '小数的意义（阿力精讲）', duration: '5分26秒', bvid: 'BV1YAjPzREJf', cid: '29637739651' }
    },
    {
      id: 'U1_KP2', name: '小数的性质与大小比较', formula: '小数的末尾添上 0 或去掉 0，大小不变；比大小先比整数部分，再从十分位依次往右比',
      pitfall: '只能去掉「小数末尾」的 0，小数点后面中间的 0（如 20.020 中间的 0）绝不能去掉！',
      video: { title: '小数的性质（阿力精讲）', duration: '3分58秒', bvid: 'BV1YAjPzREfB', cid: '29637740288' }
    },
    {
      id: 'U1_KP3', name: '小数点移动与单位换算', formula: '右移1/2/3位 → ×10/100/1000；左移1/2/3位 → 缩小到 1/10, 1/100, 1/1000（大化小×进率，小化大÷进率）',
      pitfall: '位数不够一定要用 0 补足！把 3 m 4 cm 写成 3.4 m 是经典错法（1 m = 100 cm，应是 3.04 m）。',
      video: { title: '小数点移动与单位换算（阿力精讲）', duration: '5分06秒', bvid: 'BV1VwjPzxExr', cid: '29637807818' }
    },
    {
      id: 'U1_KP4', name: '万/亿改写与近似数反推', formula: '改写成万/亿向左移4/8位小数点；求近似数四舍五入；反推范围：最大末尾加 4，最小前一位减 1 末尾补 5',
      pitfall: '求三位小数近似数是 4.30 时，末尾的 0 不能省！最大是 4.304（舍去4），最小是 4.295（五入进位）。',
      video: { title: '小数的近似数（清华附小动画）', duration: '6分00秒', bvid: 'BV1jf421Q7zJ', cid: '1600382326' }
    }
  ];

  const TEMPLATES = {
    // KP1: 意义与组成
    u1_grid_dec: (tier) => {
      const shaded = tier === 'basic' ? window.randInt(12, 89) : window.randInt(3, 97);
      const ans = window.r2(shaded / 100);
      return {
        templateId: 'u1_grid_dec', kp: 'U1_KP1', section: '小数的意义', type: 'number', unit: '', scratch: false,
        stem: `把大正方形平均分成 100 份（如图涂色 ${shaded} 份），用小数表示涂色部分是（ ）。`,
        svgSpec: { kind: 'grid100', shaded }, answer: ans,
        diag: `100 份中占 ${shaded} 份即 ${shaded}/100，写成两位小数是 ${ans}（表示 ${shaded} 个 0.01）。`
      };
    },
    u1_compose: (tier) => {
      const a = window.randInt(1, 9), b = window.randInt(1, 9), c = window.randInt(1, 9);
      const val = tier === 'basic' ? window.r2(a * 0.1 + b * 0.01) : window.r2(a + b * 0.1 + c * 0.001);
      const stem = tier === 'basic'
        ? `由 ${a} 个 0.1 和 ${b} 个 0.01 组成的小数是（ ）。`
        : `由 ${a} 个一、${b} 个 0.1 和 ${c} 个 0.001 组成的小数是（ ）。`;
      return {
        templateId: 'u1_compose', kp: 'U1_KP1', section: '计数单位与组成', type: 'number', unit: '', scratch: false,
        stem, svgSpec: null, answer: val,
        diag: `对应数位填数字，没有的数位写 0 占位，这个小数是 ${val}。`
      };
    },
    u1_numline: (tier) => {
      const base = window.randInt(1, 6) + (tier === 'hard' ? 0.1 : 0);
      const mark = window.randInt(2, 18);
      const step = tier === 'basic' ? 0.1 : 0.01;
      const ans = window.r2(base + mark * (step / 10));
      return {
        templateId: 'u1_numline', kp: 'U1_KP1', section: '数轴找小数', type: 'number', unit: '', scratch: false,
        stem: '看数轴上的红色箭头，它指着的小数是（ ）。',
        svgSpec: { kind: 'numberLine', start: window.r2(base), step, markIndex: mark },
        answer: ans,
        diag: `每大格平均分 10 小格，1 小格代表 ${step / 10}，箭头在第 ${mark} 小格，所以是 ${ans}。`
      };
    },

    // KP2: 性质与比大小
    u1_strip_zero: (tier) => {
      const a = window.randInt(1, 9), b = window.randInt(1, 9);
      const keep = `${a}0.${b}0`;
      const keepAns = `${a}0.${b}`;
      const ch = window.makeTextChoices(keepAns, [`${a}.${b}0`, `${a}.${b}`, `${a}0.0${b}`]);
      return {
        templateId: 'u1_strip_zero', kp: 'U1_KP2', section: '小数的性质', type: 'choice',
        stem: `不改变数的大小，把 ${keep} 化简（去掉可以去掉的 0）后是（ ）。`,
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `只能去掉小数末尾的 0！整数部分和小数点后面的中间 0 不能去，所以是 ${keepAns}。`
      };
    },
    u1_compare: (tier) => {
      const x = window.randInt(1, 9), y = window.randInt(1, 8);
      const a = window.r2(x + y * 0.1 + 0.009);
      const b = window.r2(x + (y + 1) * 0.1);
      const flip = window.randInt(0, 1) === 1;
      const left = flip ? b : a, right = flip ? a : b;
      const ans = left > right ? 'A' : 'B';
      return {
        templateId: 'u1_compare', kp: 'U1_KP2', section: '小数比大小', type: 'choice',
        stem: `比较大小：${left} ○ ${right}，○ 里应该填（ ）。`,
        svgSpec: null,
        options: [{ k: 'A', label: 'A. ＞（大于）' }, { k: 'B', label: 'B. ＜（小于）' }, { k: 'C', label: 'C. ＝（等于）' }, { k: 'D', label: 'D. 无法比较' }],
        answer: ans,
        diag: `比大小从高位往低位看，不看位数长短！十分位决定大小：${left} ${left > right ? '＞' : '＜'} ${right}。`
      };
    },

    // KP3: 小数点移动与单位换算
    u1_shift: (tier) => {
      const base = window.r2(window.randInt(12, 95) / 100);
      const pow = tier === 'basic' ? window.pickOne([10, 100]) : window.pickOne([100, 1000]);
      const isRight = window.randInt(0, 1) === 1;
      const ans = isRight ? window.r2(base * pow) : window.r2(base / pow);
      const stem = isRight
        ? `把 ${base} 扩大到它的 ${pow} 倍（小数点向右移动），结果是（ ）。`
        : `把 ${window.r2(base * 100)} 缩小到它的 1/${pow}（小数点向左移动），结果是（ ）。`;
      const realAns = isRight ? ans : window.r2((base * 100) / pow);
      return {
        templateId: 'u1_shift', kp: 'U1_KP3', section: '小数点位置移动', type: 'number', unit: '', scratch: true,
        stem, svgSpec: null, answer: realAns,
        diag: `${isRight ? `×${pow} 向右移 ${String(pow).length - 1} 位` : `÷${pow} 向左移 ${String(pow).length - 1} 位`}（位数不够用 0 补足），得 ${realAns}。`
      };
    },
    u1_unit_conv: (tier) => {
      const mode = tier === 'basic' ? 0 : window.randInt(0, 2);
      if (mode === 0) {
        const m = window.randInt(1, 8), cm = window.randInt(2, 9) * (tier === 'hard' ? 1 : 10);
        const ans = window.r2(m + cm / 100);
        return {
          templateId: 'u1_unit_conv', kp: 'U1_KP3', section: '名数换算', type: 'number', unit: 'm', scratch: true,
          stem: `单位换算：${m} m ${cm} cm = （ ）m。`, svgSpec: null, answer: ans,
          diag: `1 m = 100 cm，${cm} cm = ${cm / 100} m，合起来是 ${ans} m（注意别把 ${cm}cm 错写成十分位！）。`
        };
      }
      if (mode === 1) {
        const t = window.randInt(2, 9), kg = window.randInt(15, 95);
        const ans = window.r2(t + kg / 1000);
        return {
          templateId: 'u1_unit_conv', kp: 'U1_KP3', section: '名数换算', type: 'number', unit: '吨', scratch: true,
          stem: `单位换算：${t} 吨 ${kg} 千克 = （ ）吨。`, svgSpec: null, answer: ans,
          diag: `1 吨 = 1000 千克，${kg} 千克 = ${kg / 1000} 吨，合起来是 ${ans} 吨！`
        };
      }
      const val = window.r2(window.randInt(12, 85) / 10);
      return {
        templateId: 'u1_unit_conv', kp: 'U1_KP3', section: '面积名数换算', type: 'number', unit: 'dm²', scratch: true,
        stem: `单位换算：${window.r2(val * 100)} cm² = （ ）dm²。`, svgSpec: null, answer: val,
        diag: `1 dm² = 100 cm²，小单位化大单位除以 100，得 ${val} dm²。`
      };
    },

    // KP4: 万/亿改写与近似数反推
    u1_wan_round: (tier) => {
      const wanInt = window.randInt(12, 98);
      const dec1 = window.randInt(1, 9), dec2 = window.randInt(5, 9);
      const raw = wanInt * 10000 + dec1 * 1000 + dec2 * 100 + window.randInt(1, 8) * 10;
      const exactWan = window.r2(raw / 10000);
      const approx = Math.round(exactWan * 10) / 10;
      if (tier === 'basic') {
        return {
          templateId: 'u1_wan_round', kp: 'U1_KP4', section: '改写用万作单位', type: 'number', unit: '万', scratch: false,
          stem: `把 ${raw} 改写成用「万」作单位的数是（ ）万。`, svgSpec: null, answer: exactWan,
          diag: `把小数点向左移动 4 位（万位后面点点），得 ${exactWan} 万。`
        };
      }
      return {
        templateId: 'u1_wan_round', kp: 'U1_KP4', section: '万改写与保留一位小数', type: 'steps', scratch: true,
        stem: `把 ${raw} 先改写成用「万」作单位的数，再保留一位小数：`, svgSpec: null,
        steps: [{ key: 's1', label: '① 改写成万 =', unit: '万', expected: exactWan }, { key: 'final', label: '② 保留一位小数 ≈', unit: '万', expected: approx }],
        answer: approx, diag: `先移 4 位得 ${exactWan} 万，看百分位 ${dec2} 满 5 进一，约等于 ${approx} 万。`
      };
    },
    u1_approx_bounds: (tier) => {
      const a = window.randInt(2, 8), b = window.randInt(1, 8);
      const mid = `${a}.${b}0`;
      const maxAns = window.r2(Number(mid) + 0.004);
      const minAns = window.r2(Number(mid) - 0.005);
      return {
        templateId: 'u1_approx_bounds', kp: 'U1_KP4', section: '近似数反推（教材思考题）', type: 'steps', scratch: true,
        stem: `一个三位小数保留两位小数后的近似数是 ${mid}，这个三位小数最大和最小分别是多少？`, svgSpec: null,
        steps: [{ key: 's1', label: '① 最大是 =', unit: '', expected: maxAns }, { key: 'final', label: '② 最小是 =', unit: '', expected: minAns }],
        answer: minAns, diag: `最大通过「四舍」得来（末尾补4）：${maxAns}；最小通过「五入」得来（前一位退1末尾补5）：${minAns}。`
      };
    }
  };

  const KP_TMPLS = {
    U1_KP1: ['u1_grid_dec', 'u1_compose', 'u1_numline'],
    U1_KP2: ['u1_strip_zero', 'u1_compare'],
    U1_KP3: ['u1_shift', 'u1_unit_conv'],
    U1_KP4: ['u1_wan_round', 'u1_approx_bounds']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第一单元热身：小数就是「十进分数」，所有变化只看“小数点”！</h2>
        <p>西师大版第一单元核心 4 件事：意义与计数单位、末尾去 0 性质、小数点左右移动换算、改写万/亿与四舍五入。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>十分位(0.1)、百分位(0.01)、千分位(0.001)；小数末尾 0 不变大小；单位换算与近似数。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>身高体重、商品标价、万亿级大数读写全靠小数精准表达！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 去 0 只去「末尾 0」 → ② 大化小×进率右移、小化大÷进率左移 → ③ 近似数反推“最大补4、最小减1补5”！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 哪里的 0 能去掉？</strong><span class="tag" id="wtag-1">点下面验证</span></div>
          <div class="magic-visual">
            <div style="font-size:17px;font-weight:900;color:#1E3A8A;">20.020 → <span id="u1-w1" style="color:#DC2626;">?</span></div>
            <div style="font-size:12.5px;color:#64748B;">整数和中间的 0 能去吗？</div>
          </div>
          <div class="magic-formula">只有「小数末尾」的 0 可以去掉</div>
          <button class="magic-btn" onclick="u1Warm(1)">✨ 揭晓化简结果</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 复名数单位防坑</strong><span class="tag" id="wtag-2">点下面验证</span></div>
          <div class="magic-visual">
            <div style="font-size:17px;font-weight:900;color:#1E3A8A;">3 m 4 cm = <span id="u1-w2" style="color:#DC2626;">? m</span></div>
            <div style="font-size:12.5px;color:#64748B;">1 m = 100 cm，小心 3.4 陷阱！</div>
          </div>
          <div class="magic-formula">4 cm = 0.04 m → 3.04 m</div>
          <button class="magic-btn" onclick="u1Warm(2)">📏 看正确换算</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 近似数反推最大最小</strong><span class="tag" id="wtag-3">点下面验证</span></div>
          <div class="magic-visual">
            <div style="font-size:15px;font-weight:800;">三位小数 ≈ 4.30：</div>
            <div style="font-size:14.5px;font-weight:800;color:#16A34A;">最大 <span id="u1-w3a">?</span> ｜ 最小 <span id="u1-w3b">?</span></div>
          </div>
          <div class="magic-formula">四舍得最大 · 五入得最小</div>
          <button class="magic-btn" onclick="u1Warm(3)">🔍 揭晓 4.304 与 4.295</button>
        </div>
      </div>
    `;
  }

  window.u1Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面验证'; tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u1-w1').textContent = on ? '20.02（仅去末尾0）' : '?';
    if (n === 2) document.getElementById('u1-w2').textContent = on ? '3.04 m' : '? m';
    if (n === 3) {
      document.getElementById('u1-w3a').textContent = on ? '4.304' : '?';
      document.getElementById('u1-w3b').textContent = on ? '4.295' : '?';
    }
  };

  function generatePaper(tier = 'standard') {
    const perKp = tier === 'basic' ? 2 : 3; // 4考点 * 2~3题 = 8~12题
    const qs = [];
    KPS.forEach(kp => {
      const list = KP_TMPLS[kp.id];
      for (let i = 0; i < perKp; i++) {
        const tid = list[i % list.length];
        const q = TEMPLATES[tid](tier);
        q.id = 'Q' + (qs.length + 1);
        qs.push(q);
      }
    });
    return { questions: qs };
  }

  function generateByTemplate(tid, tier = 'standard') {
    const fn = TEMPLATES[tid] || TEMPLATES.u1_shift;
    return fn(tier);
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u1_shift'];
    const out = [];
    for (let i = 0; i < count; i++) {
      const q = TEMPLATES[list[i % list.length]]('standard');
      q.id = `${kpId}_P${i + 1}_${Date.now().toString(36).slice(-3)}_${i}`;
      q.stem = `【闯关题 ${i + 1}】${q.stem}`;
      out.push(q);
    }
    return out;
  }

  window.registerUnit({
    id: 'U1', num: '第一单元', title: '小数的意义和性质', shortTitle: '1 小数意义性质',
    desc: '数位顺序、末尾去0性质、小数点移动换算与近似数',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, generatePaper, generateByTemplate, generatePostSet
  });
})();
