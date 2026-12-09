// 第五单元：小数乘法（西师大版五上 2022课标新版）
(function () {
  const KPS = [
    {
      id: 'U5_KP1', name: '小数乘法算理与小数点定位', formula: '先按整数算出积 → 再数两个乘数一共有几位小数 → 从右向左点点（不够用 0 补足，先点点再去 0）',
      pitfall: '乘积位数不够时必须在前面用 0 补足！如 0.26 × 0.14 = 0.0364，绝不能写成 0.364。',
      video: { title: '小数乘整数与定位（清华附小动画）', duration: '3分53秒', bvid: 'BV1kx4y147Qr', cid: '1600381114' }
    },
    {
      id: 'U5_KP2', name: '积的变化与大小比较', formula: '一个数(0除外) × ＞1 的数 → 积变大；× ＜1 的数 → 积变小；用最小数字摆小数乘法把最小数放首位',
      pitfall: '判断 3.6 × 0.23 有几位小数：23×6=138 末尾不是 0，共 1+2=3 位小数，不是 4 位！',
      video: { title: '积与乘数的大小关系（清华附小动画）', duration: '6分15秒', bvid: 'BV14w4m1e7Ur', cid: '1600381263' }
    },
    {
      id: 'U5_KP3', name: '估算、积的近似数与运算律简算', formula: '0.25×4=1、1.25×8=10；保留两位小数看千分位四舍五入；购物估算够不够同向放大/缩小',
      pitfall: '用乘法分配律 3.2×1.25 = (0.4×8)×1.25，千万别拆成 8 + 0.4 再直接乘！',
      video: { title: '乘法运算律推广到小数（阿力精讲）', duration: '3分52秒', bvid: 'BV1AKkjYAEoX', cid: '27383695353' }
    },
    {
      id: 'U5_KP4', name: '水电气表读数差计费（教材重点）', formula: '实际用量 = 本月读数 − 上月读数 ｜ 应缴费用 = 单价 × 实际用量',
      pitfall: '水/电/天然气表读数是累计值，必须先减出本月实际用量，绝不能直接用本月读数去乘单价！',
      video: { title: '小数乘法解决生活问题（清华附小）', duration: '4分45秒', bvid: 'BV1RT421a7ML', cid: '1600380981' }
    },
    {
      id: 'U5_KP5', name: '分段计费、阶梯电价与优惠对比', formula: '分段/阶梯总费 = 基准段固定费 + 超出部分 × 超出单价（不足 1 km 按 1 km 算要进一取整）',
      pitfall: '从第 1 层楼坐电梯/爬楼到第 30 层，只经过 29 层的层高（不是 30 层）！',
      video: { title: '分段计费的实际问题（阿力精讲）', duration: '4分32秒', bvid: 'BV1AR67YhEYC', cid: '27622441244' }
    }
  ];

  const TEMPLATES = {
    u5_mul_pad: (tier) => {
      const a = tier === 'basic' ? window.r2(window.randInt(12, 65) / 10) : window.r2(window.randInt(11, 49) / 100);
      const b = tier === 'basic' ? window.randInt(2, 9) : window.r2(window.randInt(2, 9) / 10);
      const ans = window.r2(a * b);
      return {
        templateId: 'u5_mul_pad', kp: 'U5_KP1', section: '小数乘法笔算', type: 'number', unit: '', scratch: true,
        stem: `计算：${a} × ${b} = （ ）（注意数清小数位数，不够前面补 0）。`,
        svgSpec: null, answer: ans,
        diag: `先按整数算完，再从右往左数出两个因数共有的小数位数点小数点，得 ${ans}。`
      };
    },
    u5_cmp_mul: () => {
      const base = window.r2(window.randInt(24, 95) / 10);
      const isGt = window.randInt(0, 1) === 1;
      const factor = isGt ? window.r2(1 + window.randInt(2, 15) / 100) : window.r2(1 - window.randInt(2, 18) / 100);
      return {
        templateId: 'u5_cmp_mul', kp: 'U5_KP2', section: '积与乘数比大小', type: 'choice',
        stem: `不计算直接比较：${base} × ${factor} ○ ${base}，○ 里应填（ ）。`,
        svgSpec: null,
        options: [{ k: 'A', label: 'A. ＞（大于）' }, { k: 'B', label: 'B. ＜（小于）' }, { k: 'C', label: 'C. ＝（等于）' }, { k: 'D', label: 'D. 无法比较' }],
        answer: isGt ? 'A' : 'B',
        diag: `${factor} ${isGt ? '大于' : '小于'} 1，所以积比原数 ${base} ${isGt ? '大' : '小'}！`
      };
    },
    u5_law_mul: (tier) => {
      const k = window.r2(window.randInt(15, 85) / 10);
      if (tier === 'basic') {
        const pair = window.pickOne([[0.25, 4, 1], [1.25, 8, 10], [2.5, 0.4, 1]]);
        const ans = window.r2(pair[2] * k);
        return {
          templateId: 'u5_law_mul', kp: 'U5_KP3', section: '凑整简算', type: 'number', unit: '', scratch: true,
          stem: `简便计算：${pair[0]} × ${k} × ${pair[1]} = （ ）。`, svgSpec: null, answer: ans,
          diag: `利用乘法交换律先算 ${pair[0]}×${pair[1]}=${pair[2]}，再乘 ${k} 得 ${ans}。`
        };
      }
      const d1 = window.r2(window.randInt(15, 75) / 10), d2 = window.r2(10 - d1);
      const ans = window.r2(k * 10);
      return {
        templateId: 'u5_law_mul', kp: 'U5_KP3', section: '分配律简算', type: 'number', unit: '', scratch: true,
        stem: `简便计算：${k} × ${d1} + ${k} × ${d2} = （ ）。`, svgSpec: null, answer: ans,
        diag: `提取公因数 ${k}：${k}×(${d1}+${d2}) = ${k}×10 = ${ans}。`
      };
    },
    u5_approx: () => {
      const a = window.r2(window.randInt(12, 45) / 10), b = window.r2(window.randInt(13, 38) / 100);
      const exact = window.r2(a * b);
      const ans = Math.round((exact + 1e-12) * 100) / 100;
      return {
        templateId: 'u5_approx', kp: 'U5_KP3', section: '积的近似数', type: 'number', unit: '', scratch: true,
        stem: `计算 ${a} × ${b}，得数保留两位小数约是（ ）。`, svgSpec: null, answer: ans,
        diag: `精确积是 ${exact}，看千分位四舍五入保留两位小数约是 ${ans}。`
      };
    },
    u5_meter_bill: () => {
      const prev = window.randInt(350, 580);
      const used = window.randInt(18, 45);
      const curr = prev + used;
      const price = window.pickOne([2.04, 3.45, 0.52]);
      const item = price === 2.04 ? '天然气' : price === 3.45 ? '自来水' : '用电';
      const unit = price === 0.52 ? '千瓦时' : 'm³';
      const fee = window.r2(used * price);
      return {
        templateId: 'u5_meter_bill', kp: 'U5_KP4', section: '读数差计费（教材P65例1）', type: 'steps', scratch: true,
        stem: `小华家本月${item}表：上月读数 ${prev} ${unit}，本月读数 ${curr} ${unit}，单价 ${price} 元/${unit}。分步求本月应缴费用：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 本月实际用量 =', unit, expected: used }, { key: 'final', label: '② 本月应缴金额 =', unit: '元', expected: fee }],
        answer: fee, diag: `先算实际用量 ${curr} - ${prev} = ${used} ${unit}，再乘单价 ${price} = ${fee} 元！`
      };
    },
    u5_taxi_ceil: () => {
      const baseKm = 3, baseFee = window.pickOne([9, 10, 12]), rate = window.pickOne([1.8, 2, 2.5]);
      const extraInt = window.randInt(3, 8);
      const realKm = window.r2(baseKm + extraInt - window.pickOne([0.3, 0.5, 0.7]));
      const ceilKm = baseKm + extraInt;
      const tot = window.r2(baseFee + extraInt * rate);
      return {
        templateId: 'u5_taxi_ceil', kp: 'U5_KP5', section: '出租车分段进一计费（教材P66例2）', type: 'steps', scratch: true,
        stem: `出租车 ${baseKm} km 以内起步价 ${baseFee} 元，超过 ${baseKm} km 后每千米 ${rate} 元（不足 1 km 按 1 km 算）。张叔叔坐了 ${realKm} km，分步求车费：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 进一后按几千米计费 =', unit: 'km', expected: ceilKm }, { key: 'final', label: '② 共应付车费 =', unit: '元', expected: tot }],
        answer: tot, diag: `${realKm} km 不足 1 km 按 ${ceilKm} km 算！超出 ${extraInt} km，车费 = ${baseFee} + ${extraInt}×${rate} = ${tot} 元。`
      };
    },
    u5_tiered_elec: () => {
      const limit = 200, p1 = 0.52, p2 = 0.57;
      const ext = window.randInt(20, 90);
      const totUse = limit + ext;
      const fee = window.r2(limit * p1 + ext * p2);
      return {
        templateId: 'u5_tiered_elec', kp: 'U5_KP5', section: '阶梯电价（教材练习十七）', type: 'steps', scratch: true,
        stem: `阶梯电价：月用电 200 千瓦时及以下每千瓦时 ${p1} 元，超过 200 的部分每千瓦时 ${p2} 元。小芳家用电 ${totUse} 千瓦时，分步求电费：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 200千瓦时以内电费 =', unit: '元', expected: 104 }, { key: 'final', label: '② 全月总电费 =', unit: '元', expected: fee }],
        answer: fee, diag: `前 200 千瓦时 = 200×0.52 = 104 元，超出 ${ext} 千瓦时 = ${ext}×0.57 = ${window.r2(ext * p2)} 元，合计 ${fee} 元。`
      };
    }
  };

  const KP_TMPLS = {
    U5_KP1: ['u5_mul_pad'],
    U5_KP2: ['u5_cmp_mul'],
    U5_KP3: ['u5_law_mul', 'u5_approx'],
    U5_KP4: ['u5_meter_bill'],
    U5_KP5: ['u5_taxi_ceil', 'u5_tiered_elec']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第五单元热身：小数乘法＝「按整数乘完，再数清小数位」！</h2>
        <p>西师大版第五单元应用题最常考两类生活账单：「表盘读数差（本月 - 上月）」与「分段/阶梯计费」。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>小数乘整数/小数、积的近似数、乘法凑整简算、水电气读数差与阶梯/打车分段计费。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>核对家里水电气费单、算网约车车费和超市购物估算全都靠它！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① 先点小数点再去末尾 0 → ② 表盘读数先相减再乘单价 → ③ 打车不足 1 km 进一、阶梯分两段算再相加！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① 积不够位前补 0</strong><span class="tag" id="wtag-1">点下面揭晓</span></div>
          <div class="magic-visual">
            <div style="font-size:18px;font-weight:900;color:#1E3A8A;">0.26 × 0.14 = <span id="u5-w1" style="color:#DC2626;">?</span></div>
            <div style="font-size:12.5px;color:#64748B;">26×14=364 只有三位，共有几位小数？</div>
          </div>
          <div class="magic-formula">2 + 2 = 4 位小数 → 前面补 0</div>
          <button class="magic-btn" onclick="u5Warm(1)">✨ 点亮正确答案</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 水电气读数差防坑</strong><span class="tag" id="wtag-2">点下面揭晓</span></div>
          <div class="magic-visual">
            <div style="font-size:14.5px;font-weight:800;">7月读数 478，8月读数 506</div>
            <div style="font-size:15px;font-weight:900;color:#16A34A;">7月实际用了 <span id="u5-w2">? m³</span></div>
          </div>
          <div class="magic-formula">实际用量 = 本月读数 − 上月读数</div>
          <button class="magic-btn" onclick="u5Warm(2)">🔢 先减后乘单价</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 分段计费进一取整</strong><span class="tag" id="wtag-3">点下面揭晓</span></div>
          <div class="magic-visual">
            <div style="font-size:14.5px;font-weight:800;">坐 6.3 km（不足 1 km 按 1 km 算）</div>
            <div style="font-size:15px;font-weight:900;color:#2563EB;">计费里程 = <span id="u5-w3">? km</span></div>
          </div>
          <div class="magic-formula">3 km 起步价 + 超出段 × 单价</div>
          <button class="magic-btn" onclick="u5Warm(3)">🚕 看进一取整里程</button>
        </div>
      </div>
    `;
  }

  window.u5Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面揭晓'; tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) document.getElementById('u5-w1').textContent = on ? '0.0364' : '?';
    if (n === 2) document.getElementById('u5-w2').textContent = on ? '506 - 478 = 28 m³' : '? m³';
    if (n === 3) document.getElementById('u5-w3').textContent = on ? '7 km（不是6 km！）' : '? km';
  };

  function generatePaper(tier = 'standard') {
    const perKp = tier === 'basic' ? 2 : 3; // 5考点 * 2~3 = 10~15题
    const qs = [];
    KPS.forEach(kp => {
      const list = KP_TMPLS[kp.id];
      for (let i = 0; i < perKp; i++) {
        const q = TEMPLATES[list[i % list.length]](tier);
        q.id = 'Q' + (qs.length + 1);
        qs.push(q);
      }
    });
    return { questions: qs };
  }

  function generateByTemplate(tid, tier = 'standard') {
    return (TEMPLATES[tid] || TEMPLATES.u5_mul_pad)(tier);
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u5_mul_pad'];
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
    id: 'U5', num: '第五单元', title: '小数乘法', shortTitle: '5 小数乘法',
    desc: '积的小数点定位、简算、水电气读数差与分段/阶梯计费',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, generatePaper, generateByTemplate, generatePostSet
  });
})();
