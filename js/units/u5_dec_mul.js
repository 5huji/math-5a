// 第五单元：小数乘法（西师大版五上 2022课标新版 · 9 细粒度知识点）
(function () {
  const KPS = [
    {
      id: 'U5-01', weight: 'mid', name: '口算与计数单位相乘',
      formula: '先按整数算出积，再数清两个乘数一共有几位小数，点上小数点；记住 8×1.25=10、4×0.25=1',
      pitfall: '口算 0.1 × 0.1 时容易写成 0.1！两个一位小数相乘积有两位小数，应是 0.01。',
      video: { title: '小数乘整数与定位（清华附小动画）', duration: '3分53秒', bvid: 'BV1kx4y147Qr', cid: '1600381114' }
    },
    {
      id: 'U5-02', weight: 'mid', name: '小数乘整数',
      formula: '先按整数乘法算出积，再看小数因数有几位小数，就从积的右边起数出几位点上小数点',
      pitfall: '末尾有 0 时要先点小数点，再把小数部分末尾的 0 去掉！',
      video: { title: '小数乘整数与定位（清华附小动画）', duration: '3分53秒', bvid: 'BV1kx4y147Qr', cid: '1600381114' }
    },
    {
      id: 'U5-03', weight: 'high', name: '小数乘小数',
      formula: '按整数算出积 → 数出两个因数共有几位小数 → 从右向左点点（积的位数不够用 0 补足）',
      pitfall: '乘积位数不够时必须在前面用 0 补足！如 0.26 × 0.14 = 0.0364，绝不能写成 0.364。',
      video: { title: '小数乘小数计算方法（清华附小动画）', duration: '3分53秒', bvid: 'BV1kx4y147Qr', cid: '1600381114' }
    },
    {
      id: 'U5-04', weight: 'high', name: '积的近似数',
      formula: '先算出准确的积，再看保留位数的下一位进行四舍五入；要求保留几位小数时，末尾的 0 不能去掉',
      pitfall: '保留两位小数得出 8.00 时千万不能写成 8（8.00 表示精确到百分位）！且不能先取近似数再相乘。',
      video: { title: '乘法运算律与积的近似数（阿力精讲）', duration: '3分52秒', bvid: 'BV1AKkjYAEoX', cid: '27383695353' }
    },
    {
      id: 'U5-05', weight: 'mid', name: '积与乘数比大小',
      formula: '一个数(0除外) × ＞1 的数 → 积比原数大；× ＜1 的数 → 积比原数小',
      pitfall: '比较 3.6 × 0.9 ○ 3.6 时不用硬算，看另一个乘数 0.9 ＜ 1，所以积一定小于 3.6！',
      video: { title: '积与乘数的大小关系（清华附小动画）', duration: '6分15秒', bvid: 'BV14w4m1e7Ur', cid: '1600381263' }
    },
    {
      id: 'U5-06', weight: 'mid', name: '乘法估算',
      formula: '判断钱够不够时，把单价或数量同时往大估还够 → 一定够；同时往小估还不够 → 一定不够',
      pitfall: '切忌该往大估时往小估，导致误判为“钱够”！',
      video: { title: '小数乘法解决生活问题（清华附小）', duration: '4分45秒', bvid: 'BV1RT421a7ML', cid: '1600380981' }
    },
    {
      id: 'U5-07', weight: 'high', name: '连乘与运算律简便计算',
      formula: '0.25×4=1、1.25×8=10；乘法分配律 a×c + b×c = (a + b)×c',
      pitfall: '用分配律展开 a×(b + c) 时两项都要乘 a，千万别只乘了第一项！',
      video: { title: '乘法运算律推广到小数（阿力精讲）', duration: '3分52秒', bvid: 'BV1AKkjYAEoX', cid: '27383695353' }
    },
    {
      id: 'U5-08', weight: 'mid', name: '生活缴费',
      formula: '实际用量 = 本月读数 − 上月读数 ｜ 应缴费用 = 单价 × 实际用量',
      pitfall: '水/电/天然气表读数是累计值，必须先减出本月实际用量，绝不能直接拿本月读数去乘单价！',
      video: { title: '小数乘法解决生活问题（清华附小）', duration: '4分45秒', bvid: 'BV1RT421a7ML', cid: '1600380981' }
    },
    {
      id: 'U5-09', weight: 'high', name: '分段计费',
      formula: '分段/阶梯总费 = 基准段固定费 + 超出部分 × 超出单价（不足 1 km 按 1 km 算要进一取整）',
      pitfall: '别漏算起步价那一段，也别把超出部分当成全部里程去乘！不足 1 km 要进一成整千米。',
      video: { title: '分段计费的实际问题（阿力精讲）', duration: '4分32秒', bvid: 'BV1AR67YhEYC', cid: '27622441244' }
    }
  ];

  const TEMPLATES = {
    u5_mental_mul: () => {
      const pairs = [
        ['0.1', '0.1'], ['0.2', '0.4'], ['0.3', '0.3'], ['0.5', '0.6'],
        ['3.3', '0.2'], ['1.2', '0.5'], ['0.25', '4'], ['1.25', '0.8']
      ];
      const [a, b] = window.pickOne(pairs);
      const ans = window.DEC.str(window.DEC.mul(a, b));
      return {
        templateId: 'u5_mental_mul', kp: 'U5-01', section: '口算小数乘法', type: 'number', unit: '', scratch: false,
        stem: `直接写出得数：${a} × ${b} = （ ）。`, svgSpec: null, answer: ans,
        diag: `先按整数相乘，再数清共有几位小数点上小数点，得 ${ans}。`
      };
    },
    u5_mental_scale: () => {
      const pairs = [
        [24, 15, '2.4', '0.15'], [32, 25, '0.32', '2.5'],
        [18, 12, '1.8', '0.12'], [45, 16, '0.45', '1.6'], [26, 14, '0.26', '0.14']
      ];
      const [i1, i2, d1, d2] = window.pickOne(pairs);
      const intProd = i1 * i2;
      const ans = window.DEC.str(window.DEC.mul(d1, d2));
      return {
        templateId: 'u5_mental_scale', kp: 'U5-01', section: '积的小数点定位', type: 'number', unit: '', scratch: false,
        stem: `已知 ${i1} × ${i2} = ${intProd}，直接写出：${d1} × ${d2} = （ ）。`, svgSpec: null, answer: ans,
        diag: `先照抄整数积 ${intProd}，再数清两个因数的小数位数之和，从右向左点小数点（末尾 0 化简）得 ${ans}。`
      };
    },
    u5_mul_int: () => {
      const a = window.r2(window.randInt(13, 68) / 10);
      const b = window.randInt(3, 9);
      const ans = window.DEC.str(window.DEC.mul(a, b));
      return {
        templateId: 'u5_mul_int', kp: 'U5-02', section: '小数乘整数', type: 'number', unit: '', scratch: true,
        stem: `列竖式计算：${a} × ${b} = （ ）。`, svgSpec: null, answer: ans,
        diag: `按整数算出 ${window.DEC.str(window.DEC.mul(a, 10))} × ${b}，再从右往左数出 1 位小数点点，得 ${ans}。`
      };
    },
    u5_mul_int_app: () => {
      const unitP = window.r2(window.randInt(25, 85) / 10);
      const cnt = window.randInt(4, 12);
      const ans = window.DEC.str(window.DEC.mul(unitP, cnt));
      return {
        templateId: 'u5_mul_int_app', kp: 'U5-02', section: '小数乘整数应用', type: 'number', unit: '元', scratch: true,
        stem: `每支钢笔 ${unitP} 元，买 ${cnt} 支一共需要（ ）元。`, svgSpec: null, answer: ans,
        diag: `总价 = 单价 × 数量 = ${unitP} × ${cnt} = ${ans} 元。`
      };
    },
    u5_mul_pad: (tier) => {
      const a = tier === 'basic' ? window.r2(window.randInt(12, 48) / 10) : window.r2(window.randInt(11, 39) / 100);
      const b = window.r2(window.randInt(12, 45) / 100);
      const ans = window.DEC.str(window.DEC.mul(a, b));
      return {
        templateId: 'u5_mul_pad', kp: 'U5-03', section: '小数乘小数（前补0）', type: 'number', unit: '', scratch: true,
        stem: `计算：${a} × ${b} = （ ）（注意数清小数位数，不够前面补 0）。`,
        svgSpec: null, answer: ans,
        diag: `先按整数算完，再从右往左数出两个因数共有的小数位数点小数点，得 ${ans}。`
      };
    },
    u5_mul_dec_area: () => {
      const len = window.r2(window.randInt(14, 48) / 10);
      const wid = window.r2(window.randInt(6, 25) / 10);
      const ans = window.DEC.str(window.DEC.mul(len, wid));
      return {
        templateId: 'u5_mul_dec_area', kp: 'U5-03', section: '小数乘小数应用', type: 'number', unit: 'm²', scratch: true,
        stem: `一块长方形宣传栏长 ${len} m、宽 ${wid} m，它的面积是（ ）m²。`, svgSpec: null, answer: ans,
        diag: `长方形面积 = 长 × 宽 = ${len} × ${wid} = ${ans} m²（两位小数注意对齐小数点位置）。`
      };
    },
    u5_approx: () => {
      const a = window.r2(window.randInt(12, 45) / 10), b = window.r2(window.randInt(13, 38) / 100);
      const exact = window.DEC.mul(a, b);
      const ans = window.DEC.fixed(window.DEC.roundTo(exact, 2), 2);
      return {
        templateId: 'u5_approx', kp: 'U5-04', section: '积的近似数', type: 'number', unit: '', scratch: true,
        places: 2,
        stem: `计算 ${a} × ${b}，得数保留两位小数约是（ ）。`, svgSpec: null, answer: ans,
        diag: `精确积是 ${window.DEC.str(exact)}，看千分位四舍五入保留两位小数约是 ${ans}（末尾有 0 也要保留）。`
      };
    },
    u5_approx_money: () => {
      const kg = window.r2(window.randInt(13, 38) / 10);
      const price = window.r2(window.randInt(45, 95) / 10);
      const exact = window.DEC.mul(kg, price);
      const ans = window.DEC.fixed(window.DEC.roundTo(exact, 1), 1);
      return {
        templateId: 'u5_approx_money', kp: 'U5-04', section: '购物金额近似数', type: 'number', unit: '元', scratch: true,
        places: 1,
        stem: `妈妈买了 ${kg} kg 苹果，每千克 ${price} 元，应付约（ ）元（结果保留一位小数）。`, svgSpec: null, answer: ans,
        diag: `先算精确金额 ${kg} × ${price} = ${window.DEC.str(exact)} 元，再看百分位四舍五入保留一位小数约 ${ans} 元。`
      };
    },
    u5_cmp_mul: () => {
      const base = window.r2(window.randInt(24, 95) / 10);
      const isGt = window.randInt(0, 1) === 1;
      const factor = isGt ? window.r2(1 + window.randInt(2, 15) / 100) : window.r2(1 - window.randInt(2, 18) / 100);
      return {
        templateId: 'u5_cmp_mul', kp: 'U5-05', section: '积与乘数比大小', type: 'choice',
        stem: `不计算直接比较：${base} × ${factor} ○ ${base}，○ 里应填（ ）。`,
        svgSpec: null,
        options: [{ k: 'A', label: 'A. ＞（大于）' }, { k: 'B', label: 'B. ＜（小于）' }, { k: 'C', label: 'C. ＝（等于）' }, { k: 'D', label: 'D. 无法比较' }],
        answer: isGt ? 'A' : 'B',
        diag: `${factor} ${isGt ? '大于' : '小于'} 1，所以积比原数 ${base} ${isGt ? '大' : '小'}！`
      };
    },
    u5_est_mul: () => {
      const budget = window.pickOne([50, 60, 80, 100]);
      const qty = window.randInt(4, 7);
      const wantEnough = window.randInt(0, 1) === 1;
      let price, estDesc;
      if (wantEnough) {
        // 往大估：priceUp * qty <= budget，确保往大估也能判定「够」
        const maxUp = Math.floor(budget / qty);
        const priceUp = window.randInt(Math.max(3, maxUp - 2), maxUp);
        price = window.r2((priceUp - 1) + window.randInt(5, 9) / 10);
        estDesc = `往大估：把 ${price} 元看成 ${priceUp} 元，${qty} × ${priceUp} = ${qty * priceUp} 元 ≤ ${budget} 元，往大估都够，所以一定够！`;
      } else {
        // 往小估：priceDown * qty > budget，确保往小估也能判定「不够」
        const minDown = Math.floor(budget / qty) + 1;
        const priceDown = window.randInt(minDown, minDown + 2);
        price = window.r2(priceDown + window.randInt(1, 5) / 10);
        estDesc = `往小估：把 ${price} 元看成 ${priceDown} 元，${qty} × ${priceDown} = ${qty * priceDown} 元 ＞ ${budget} 元，往小估都不够，所以一定不够！`;
      }
      const total = window.DEC.mul(qty, price);
      const enough = window.DEC.cmp(total, budget) <= 0;
      const ch = window.makeTextChoices(enough ? '够' : '不够', [enough ? '不够' : '够', '刚好花完', '无法确定']);
      return {
        templateId: 'u5_est_mul', kp: 'U5-06', section: '乘法估算购物', type: 'choice',
        stem: `每本绘本 ${price} 元，买 ${qty} 本，带 ${budget} 元钱（ ）。`,
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `${estDesc}（精确核对：${qty} × ${price} = ${window.DEC.str(total)} 元）`
      };
    },
    u5_est_mul_combo: () => {
      const budget = 100;
      const q1 = window.randInt(2, 4), q2 = window.randInt(2, 4);
      const wantEnough = window.randInt(0, 1) === 1;
      let p1, p2, estDesc;
      if (wantEnough) {
        const u1 = window.randInt(12, 16);
        const maxU2 = Math.floor((budget - q1 * u1) / q2);
        const u2 = Math.max(4, maxU2 - window.randInt(0, 1));
        p1 = window.r2((u1 - 1) + window.randInt(5, 9) / 10);
        p2 = window.r2((u2 - 1) + window.randInt(5, 9) / 10);
        const estSum = q1 * u1 + q2 * u2;
        estDesc = `往大估：${q1}×${u1} + ${q2}×${u2} = ${estSum} 元 ≤ ${budget} 元，往大估都够，所以一定够！`;
      } else {
        const d1 = window.randInt(14, 18);
        const minD2 = Math.floor((budget - q1 * d1) / q2) + 1;
        const d2 = minD2 + window.randInt(0, 2);
        p1 = window.r2(d1 + window.randInt(1, 5) / 10);
        p2 = window.r2(d2 + window.randInt(1, 5) / 10);
        const estSum = q1 * d1 + q2 * d2;
        estDesc = `往小估：${q1}×${d1} + ${q2}×${d2} = ${estSum} 元 ＞ ${budget} 元，往小估都不够，所以一定不够！`;
      }
      const total = window.DEC.add(window.DEC.mul(q1, p1), window.DEC.mul(q2, p2));
      const enough = window.DEC.cmp(total, budget) <= 0;
      const ch = window.makeTextChoices(enough ? '够' : '不够', [enough ? '不够' : '够', '刚好花完', '无法确定']);
      return {
        templateId: 'u5_est_mul_combo', kp: 'U5-06', section: '乘法组合估算', type: 'choice',
        stem: `带 ${budget} 元买 ${q1} 盒单价 ${p1} 元的饼干和 ${q2} 袋单价 ${p2} 元的坚果，带的钱（ ）。`,
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `${estDesc}（精确核对：${q1}×${p1} + ${q2}×${p2} = ${window.DEC.str(total)} 元）`
      };
    },
    u5_law_mul: (tier) => {
      const k = window.r2(window.randInt(15, 85) / 10);
      if (tier === 'basic') {
        const pair = window.pickOne([['0.25', '4', '1'], ['1.25', '8', '10'], ['2.5', '0.4', '1']]);
        const ans = window.DEC.str(window.DEC.mul(pair[2], k));
        return {
          templateId: 'u5_law_mul', kp: 'U5-07', section: '凑整简算', type: 'number', unit: '', scratch: true,
          stem: `简便计算：${pair[0]} × ${k} × ${pair[1]} = （ ）。`, svgSpec: null, answer: ans,
          diag: `利用乘法交换律先算 ${pair[0]}×${pair[1]}=${pair[2]}，再乘 ${k} 得 ${ans}。`
        };
      }
      const d1 = window.r2(window.randInt(15, 75) / 10), d2 = window.DEC.str(window.DEC.sub(10, d1));
      const ans = window.DEC.str(window.DEC.mul(k, 10));
      return {
        templateId: 'u5_law_mul', kp: 'U5-07', section: '分配律简算', type: 'number', unit: '', scratch: true,
        stem: `简便计算：${k} × ${d1} + ${k} × ${d2} = （ ）。`, svgSpec: null, answer: ans,
        diag: `提取公因数 ${k}：${k}×(${d1}+${d2}) = ${k}×10 = ${ans}。`
      };
    },
    u5_law_split: () => {
      const k = window.r2(window.randInt(12, 68) / 10);
      const isSub = window.randInt(0, 1) === 1;
      const ans = window.DEC.str(window.DEC.mul(k, 100));
      const stem = isSub
        ? `简便计算：${k} × 101 - ${k} = （ ）。`
        : `简便计算：${k} × 99 + ${k} = （ ）。`;
      return {
        templateId: 'u5_law_split', kp: 'U5-07', section: '添1分配律简算', type: 'number', unit: '', scratch: true,
        stem, svgSpec: null, answer: ans,
        diag: `把单独的 ${k} 看成 ${k}×1，利用分配律得 ${k}×(${isSub ? '101 - 1' : '99 + 1'}) = ${k}×100 = ${ans}！`
      };
    },
    u5_meter_bill: () => {
      const prev = window.randInt(350, 580);
      const used = window.randInt(18, 45);
      const curr = prev + used;
      const price = window.pickOne(['2.04', '3.45', '0.52']);
      const item = price === '2.04' ? '天然气' : price === '3.45' ? '自来水' : '用电';
      const unit = price === '0.52' ? '千瓦时' : 'm³';
      const fee = window.DEC.str(window.DEC.mul(used, price));
      return {
        templateId: 'u5_meter_bill', kp: 'U5-08', section: '读数差计费（教材P65例1）', type: 'steps', scratch: true,
        stem: `小华家本月${item}表：上月读数 ${prev} ${unit}，本月读数 ${curr} ${unit}，单价 ${price} 元/${unit}。分步求本月应缴费用：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 本月实际用量 =', unit, expected: used }, { key: 'final', label: '② 本月应缴金额 =', unit: '元', expected: fee }],
        answer: fee, diag: `先算实际用量 ${curr} - ${prev} = ${used} ${unit}，再乘单价 ${price} = ${fee} 元！`
      };
    },
    u5_meter_inv: () => {
      const prev = window.randInt(210, 460);
      const used = window.randInt(15, 40);
      const curr = prev + used;
      const price = window.pickOne(['2.5', '3.5', '0.5']);
      const fee = window.DEC.str(window.DEC.mul(used, price));
      return {
        templateId: 'u5_meter_inv', kp: 'U5-08', section: '读数表反推本月读数', type: 'steps', scratch: true,
        stem: `小明家上月水表读数是 ${prev} m³，水价每立方米 ${price} 元，本月共缴水费 ${fee} 元。分步求本月水表读数：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 本月实际用水 =', unit: 'm³', expected: used }, { key: 'final', label: '② 本月水表读数 =', unit: 'm³', expected: curr }],
        answer: curr, diag: `先算用水量 ${fee} ÷ ${price} = ${used} m³，再加上上月读数 ${prev} + ${used} = ${curr} m³！`
      };
    },
    u5_taxi_ceil: () => {
      const baseKm = 3, baseFee = window.pickOne([9, 10, 12]), rate = window.pickOne(['1.8', '2', '2.5']);
      const extraInt = window.randInt(3, 8);
      const realKm = window.DEC.str(window.DEC.sub(baseKm + extraInt, window.pickOne(['0.3', '0.5', '0.7'])));
      const ceilKm = baseKm + extraInt;
      const tot = window.DEC.str(window.DEC.add(baseFee, window.DEC.mul(extraInt, rate)));
      return {
        templateId: 'u5_taxi_ceil', kp: 'U5-09', section: '出租车分段进一计费（教材P66例2）', type: 'steps', scratch: true,
        stem: `出租车 ${baseKm} km 以内起步价 ${baseFee} 元，超过 ${baseKm} km 后每千米 ${rate} 元（不足 1 km 按 1 km 算）。张叔叔坐了 ${realKm} km，分步求车费：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 进一后按几千米计费 =', unit: 'km', expected: ceilKm }, { key: 'final', label: '② 共应付车费 =', unit: '元', expected: tot }],
        answer: tot, diag: `${realKm} km 不足 1 km 按 ${ceilKm} km 算！超出 ${extraInt} km，车费 = ${baseFee} + ${extraInt}×${rate} = ${tot} 元。`
      };
    },
    u5_tiered_elec: () => {
      const limit = 200, p1 = '0.52', p2 = '0.57';
      const ext = window.randInt(20, 90);
      const totUse = limit + ext;
      const fee = window.DEC.str(window.DEC.add(window.DEC.mul(limit, p1), window.DEC.mul(ext, p2)));
      return {
        templateId: 'u5_tiered_elec', kp: 'U5-09', section: '阶梯电价（教材练习十七）', type: 'steps', scratch: true,
        stem: `阶梯电价：月用电 200 千瓦时及以下每千瓦时 ${p1} 元，超过 200 的部分每千瓦时 ${p2} 元。小芳家用电 ${totUse} 千瓦时，分步求电费：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 200千瓦时以内电费 =', unit: '元', expected: 104 }, { key: 'final', label: '② 全月总电费 =', unit: '元', expected: fee }],
        answer: fee, diag: `前 200 千瓦时 = 200×0.52 = 104 元，超出 ${ext} 千瓦时 = ${ext}×0.57 = ${window.DEC.str(window.DEC.mul(ext, p2))} 元，合计 ${fee} 元。`
      };
    }
  };

  const KP_TMPLS = {
    'U5-01': ['u5_mental_mul', 'u5_mental_scale'],
    'U5-02': ['u5_mul_int', 'u5_mul_int_app'],
    'U5-03': ['u5_mul_pad', 'u5_mul_dec_area'],
    'U5-04': ['u5_approx', 'u5_approx_money'],
    'U5-05': ['u5_cmp_mul'],
    'U5-06': ['u5_est_mul', 'u5_est_mul_combo'],
    'U5-07': ['u5_law_mul', 'u5_law_split'],
    'U5-08': ['u5_meter_bill', 'u5_meter_inv'],
    'U5-09': ['u5_taxi_ceil', 'u5_tiered_elec']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第五单元热身：小数乘法＝「按整数乘完，再数清小数位」！</h2>
        <p>西师大版第五单元细分为 9 个核心考点：口算、乘整数、乘小数、积的近似数、积比大小、估算、简算、表盘读数差与分段/阶梯计费。</p>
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

  function perKpCount(kp, tier) {
    return tier === 'basic' ? 1 : (kp.weight === 'high' ? 2 : 1);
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
    const fn = TEMPLATES[tid] || TEMPLATES.u5_mul_pad;
    return window.genNoRepeat(tid, () => fn(tier));
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u5_mul_pad'];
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
    id: 'U5', num: '第五单元', title: '小数乘法', shortTitle: '5 小数乘法',
    desc: '口算、小数乘整数/小数、积的近似数、简算、缴费与分段计费（9考点）',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, getPaperCount, generatePaper, generateByTemplate, generatePostSet
  });
})();
