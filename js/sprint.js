// 阶段二：期末冲刺中心（第1～6单元36考点40题拉通摸底 / 第二轮短板加权与清错题本 / 跨单元综合压轴 / 45分钟限时模拟考）
(function () {
  // 当前尚未学习第七单元，冲刺/拉通暂只覆盖 U1-U6（后续学完可加回 'U7'）
  const UNIT_IDS = ['U1', 'U2', 'U3', 'U4', 'U5', 'U6'];

  function getAllKps() {
    const out = [];
    UNIT_IDS.forEach(uid => {
      const u = window.MATH5A.UNITS[uid];
      if (u && u.kps) u.kps.forEach(k => out.push({ ...k, unitId: uid, unitNum: u.num, unitTitle: u.title }));
    });
    return out;
  }

  // 跨单元综合压轴题（单单元练不到的真综合题，全部参数化随机）
  const CROSS_UNIT_TEMPLATES = [
    () => {
      const a = window.randInt(5, 9), b = a + window.randInt(3, 7), h = window.randInt(2, 5) * 2;
      const maxTri = b * h / 2, maxPara = a * h;
      return {
        templateId: 'cross_trap_max', kp: 'U6-07', section: '跨题型综合 · 梯形拆分（总复习19题）', type: 'steps', scratch: true,
        stem: `村里有一块梯形土地，上底 ${a} m、下底 ${b} m、高 ${h} m。分别求从中划出的最大三角形和最大平行四边形面积：`,
        svgSpec: { kind: 'trap', a, b, h },
        steps: [{ key: 's1', label: '① 最大三角形面积 =', unit: 'm²', expected: maxTri }, { key: 'final', label: '② 最大平行四边形面积 =', unit: 'm²', expected: maxPara }],
        answer: maxPara, diag: `最大三角形以下底作底（${b}×${h}÷2=${maxTri}）；最大平行四边形以上底作底（${a}×${h}=${maxPara}）！`
      };
    },
    () => {
      const base = window.pickOne([200, 250, 300, 400]), h = window.pickOne([100, 120, 150, 200]);
      const m2 = base * h, hm2 = window.DEC.str(window.DEC.shift(m2, -4)), yieldPerHm = window.pickOne([8500, 9000, 9300]);
      const totKg = window.DEC.str(window.DEC.mul(hm2, yieldPerHm));
      return {
        templateId: 'cross_area_hm_mul', kp: 'U6-06', section: '跨单元综合 · 面积+公顷+小数乘', type: 'steps', scratch: true,
        stem: `一块平行四边形荒地底 ${base} m、高 ${h} m，如果每公顷能收 ${yieldPerHm} kg 玉米，这块地一共能收多少千克玉米？`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 荒地面积合多少公顷 =', unit: 'hm²', expected: hm2 }, { key: 'final', label: '② 共收玉米 =', unit: 'kg', expected: totKg }],
        answer: totKg, diag: `先算 ${base}×${h}=${m2} m² = ${hm2} hm²，再算 ${hm2}×${yieldPerHm} = ${totKg} kg！`
      };
    },
    () => {
      const limit = 10, p1 = '3.45', p2 = '4';
      const extTons = window.randInt(2, 9);
      const totTons = limit + extTons;
      const extFee = window.DEC.str(window.DEC.mul(extTons, p2));
      const totFee = window.DEC.str(window.DEC.add(window.DEC.mul(limit, p1), extFee));
      return {
        templateId: 'cross_water_inv', kp: 'U5-09', section: '跨单元综合 · 小数加减+分段反求（总复习8题）', type: 'steps', scratch: true,
        stem: `自来水 10 吨以内每吨 ${p1} 元，超出 10 吨部分每吨 ${p2} 元。小红家 10 月缴水费 ${totFee} 元，她家 10 月共用水多少吨？`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 超出10吨部分缴了 =', unit: '元', expected: extFee }, { key: 'final', label: '② 全月总用水量 =', unit: '吨', expected: totTons }],
        answer: totTons, diag: `前 10 吨固定 34.5 元，超出部分 = ${totFee}-34.5 = ${extFee} 元，超出 ${extTons} 吨，共 ${totTons} 吨！`
      };
    },
    () => {
      const s1 = window.r2(window.randInt(25, 42) / 10), s2 = window.r2(window.randInt(18, 35) / 10), s3 = window.r2(window.randInt(22, 38) / 10);
      const tot = window.DEC.str(window.DEC.add(window.DEC.add(s1, s2), s3));
      const sum12 = window.DEC.str(window.DEC.add(s1, s2));
      const sum23 = window.DEC.str(window.DEC.add(s2, s3));
      return {
        templateId: 'cross_wire_overlap', kp: 'U3-05', section: '跨单元综合 · 线段重叠（总复习12题）', type: 'number', unit: 'm', scratch: true,
        stem: `把一段长 ${tot} m 的电线剪成 3 段，第一、二段长度和是 ${sum12} m，第二、三段长度和是 ${sum23} m。第二段电线长（ ）m。`,
        svgSpec: null, answer: s2,
        diag: `(${sum12} + ${sum23}) - ${tot} = ${s2} m（加起来时第二段被算了两次）！`
      };
    },
    () => {
      const kids = 44;
      const pA = '12.5', pB = '11.8';
      const costA = window.DEC.mul(40, pA), costB = window.DEC.mul(44, pB);
      const minCost = window.DEC.str(window.DEC.cmp(costA, costB) <= 0 ? costA : costB);
      return {
        templateId: 'cross_discount', kp: 'U5-07', section: '跨单元综合 · 买10送1优惠方案（总复习14题）', type: 'steps', scratch: true,
        stem: `五(1)班 ${kids} 名同学买午餐：甲店每份 ${pA} 元【买 10 份送 1 份】，乙店每份直接优惠卖 ${pB} 元。分步比较最省方案：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 甲店最少买几份就够(不含送) =', unit: '份', expected: 40 }, { key: 'final', label: '② 最省钱一共需要 =', unit: '元', expected: minCost }],
        answer: minCost, diag: `甲店买40送4刚好44份，花 40×12.5 = ${window.DEC.str(costA)} 元；乙店花 44×11.8 = ${window.DEC.str(costB)} 元，更省的是 ${minCost} 元！`
      };
    }
  ];

  // 第一轮全册摸底：拉通 U1-U6 全部 36 个考点并按权重/短板补齐至 40 题，限时 45 分钟以内
  function generateCheckupPaper(kpStats) {
    const kps = getAllKps();
    const targetCount = 40;
    const qs = kps.map((k, idx) => {
      const u = window.MATH5A.UNITS[k.unitId];
      const list = u.kpTemplates[k.id];
      const tid = list[idx % list.length];
      const st = kpStats && kpStats[k.id];
      const tier = (st && st.status === 'ok') ? 'hard' : 'standard';
      const q = u.generateByTemplate(tid, tier);
      q.id = 'Q' + (idx + 1);
      q.section = `${u.num} · ${q.section}`;
      return q;
    });

    if (qs.length < targetCount && kps.length > 0) {
      const wScore = { high: 3, mid: 2, low: 1 };
      const ranked = [...kps].sort((a, b) => {
        const sa = kpStats && kpStats[a.id];
        const sb = kpStats && kpStats[b.id];
        const stScore = (st) => (!st || st.status === 'weak' ? 30 : st.status === 'fixing' ? 20 : st.status === 'untested' ? 10 : 0);
        return (stScore(sb) + (wScore[b.weight] || 1)) - (stScore(sa) + (wScore[a.weight] || 1));
      });
      let extraIdx = 0;
      while (qs.length < targetCount) {
        const k = ranked[extraIdx % ranked.length];
        const u = window.MATH5A.UNITS[k.unitId];
        const list = u.kpTemplates[k.id];
        const origIdx = kps.findIndex(x => x.id === k.id);
        const tid = list[(origIdx + 1 + Math.floor(extraIdx / ranked.length)) % list.length];
        const st = kpStats && kpStats[k.id];
        const tier = (st && st.status === 'ok') ? 'hard' : 'standard';
        const q = u.generateByTemplate(tid, tier);
        q.id = 'Q' + (qs.length + 1);
        q.section = `${u.num} · ${q.section}`;
        qs.push(q);
        extraIdx++;
      }
    }

    return { mode: 'checkup', title: `🩺 第1～6单元 ${qs.length} 题拉通摸底（45分钟）`, questions: qs, timedSec: 2700 };
  }

  // 第二轮短板加权聚焦 + 清错题本（自动跳过已转交家长解锁中的考点，上限 24 题 / 35 分钟）
  function generateWrongAndWeakPaper(wrongBook, kpStats) {
    const nowDay = Math.floor(Date.now() / 86400000);
    const qs = [];
    const targetMax = 24;

    // 1. 优先取错题本里所有未移出的题（隔天到期的排最前，跳过 needsParent 暂停项）
    const activeWrongs = [...wrongBook]
      .filter(wb => !(kpStats[wb.kp] && kpStats[wb.kp].needsParent))
      .sort((a, b) => (a.nextDueDay <= nowDay ? -1 : 1));

    for (const wb of activeWrongs) {
      if (qs.length >= targetMax) break;
      const u = window.MATH5A.UNITS[wb.unitId];
      if (!u) continue;
      const q = u.generateByTemplate(wb.templateId, 'standard');
      q.id = 'Q' + (qs.length + 1);
      q.fromWrongId = wb.id;
      q.section = `📕 错题重练 · ${u.num}`;
      qs.push(q);
    }

    // 2. 按权重与状态加权聚焦薄弱/修复中/未测短板
    const allKps = getAllKps().filter(k => !(kpStats[k.id] && kpStats[k.id].needsParent));
    const priorityScore = (k) => {
      const st = kpStats[k.id];
      const statusScore = !st || st.status === 'weak' ? 30 : st.status === 'fixing' ? 20 : st.status === 'untested' ? 10 : 0;
      const weightScore = k.weight === 'high' ? 3 : k.weight === 'mid' ? 2 : 1;
      return statusScore + weightScore;
    };
    const weakList = allKps.filter(k => {
      const st = kpStats[k.id];
      return !st || st.status !== 'ok';
    }).sort((a, b) => priorityScore(b) - priorityScore(a));

    let wi = 0;
    while (qs.length < 20 && weakList.length > 0) {
      const k = weakList[wi % weakList.length];
      const u = window.MATH5A.UNITS[k.unitId];
      const list = u.kpTemplates[k.id];
      const tid = list[wi % list.length];
      const q = u.generateByTemplate(tid, 'standard');
      q.id = 'Q' + (qs.length + 1);
      q.section = `⚠️ 短板加权 · ${u.num}`;
      qs.push(q);
      wi++;
    }

    while (qs.length < 12) {
      const q = CROSS_UNIT_TEMPLATES[qs.length % CROSS_UNIT_TEMPLATES.length]();
      q.id = 'Q' + (qs.length + 1);
      qs.push(q);
    }
    return { mode: 'wrong_drill', title: '📕 第二轮短板加权 + 清错题专练', questions: qs, timedSec: 2100 };
  }

  // 跨单元综合压轴卷（10 题）
  function generateCrossPaper() {
    const qs = [];
    for (let i = 0; i < 10; i++) {
      const q = CROSS_UNIT_TEMPLATES[i % CROSS_UNIT_TEMPLATES.length]();
      q.id = 'Q' + (i + 1);
      qs.push(q);
    }
    return { mode: 'cross', title: '🧩 跨单元综合压轴专练', questions: qs, timedSec: 0 };
  }

  // 45分钟限时期末全真模拟考（30题，覆盖第1～6单元核心+短板加权）
  function generateMockExam(kpStats) {
    const basePlan = [
      { uid: 'U1', kp: 'U1-01' }, { uid: 'U1', kp: 'U1-03' }, { uid: 'U1', kp: 'U1-04' }, { uid: 'U1', kp: 'U1-05' }, { uid: 'U1', kp: 'U1-06' }, { uid: 'U1', kp: 'U1-07' },
      { uid: 'U2', kp: 'U2-01' }, { uid: 'U2', kp: 'U2-02' }, { uid: 'U2', kp: 'U2-03' }, { uid: 'U2', kp: 'U2-04' },
      { uid: 'U3', kp: 'U3-01' }, { uid: 'U3', kp: 'U3-02' }, { uid: 'U3', kp: 'U3-03' }, { uid: 'U3', kp: 'U3-04' }, { uid: 'U3', kp: 'U3-05' },
      { uid: 'U4', kp: 'U4-01' }, { uid: 'U4', kp: 'U4-02' }, { uid: 'U4', kp: 'U4-03' },
      { uid: 'U5', kp: 'U5-02' }, { uid: 'U5', kp: 'U5-03' }, { uid: 'U5', kp: 'U5-04' }, { uid: 'U5', kp: 'U5-05' }, { uid: 'U5', kp: 'U5-07' }, { uid: 'U5', kp: 'U5-08' }, { uid: 'U5', kp: 'U5-09' },
      { uid: 'U6', kp: 'U6-01' }, { uid: 'U6', kp: 'U6-02' }, { uid: 'U6', kp: 'U6-03' }, { uid: 'U6', kp: 'U6-04' }, { uid: 'U6', kp: 'U6-06' }
    ];
    // 若已有薄弱考点，将最后 4 个名额替换为薄弱点抽查
    if (kpStats) {
      const allKps = getAllKps().filter(k => kpStats[k.id] && kpStats[k.id].status === 'weak' && !kpStats[k.id].needsParent);
      for (let w = 0; w < Math.min(4, allKps.length); w++) {
        basePlan[basePlan.length - 1 - w] = { uid: allKps[w].unitId, kp: allKps[w].id };
      }
    }
    const qs = basePlan.map((slot, i) => {
      const u = window.MATH5A.UNITS[slot.uid];
      const list = u.kpTemplates[slot.kp];
      const q = u.generateByTemplate(list[i % list.length], i >= 22 ? 'hard' : 'standard');
      q.id = 'Q' + (i + 1);
      q.section = `${u.num} · ${q.section}`;
      return q;
    });
    return { mode: 'mock', title: '⏱️ 45分钟期末全真模拟考（30题）', questions: qs, timedSec: 2700 };
  }

  // 今日推荐复习任务（降低孩子决策成本：隔天到期错题优先 → 薄弱考点 → 未测单元）
  function buildTodayTasks(wrongBook, kpStats) {
    const nowDay = Math.floor(Date.now() / 86400000);
    const allKps = getAllKps();
    const tasks = [];

    const dueWrongs = (wrongBook || []).filter(wb => nowDay >= wb.nextDueDay && !(kpStats[wb.kp] && kpStats[wb.kp].needsParent));
    if (dueWrongs.length > 0) {
      const mins = Math.max(4, Math.min(18, dueWrongs.length * 2));
      tasks.push({
        kind: 'due_wrong',
        badge: '🔥 最高优先',
        badgeCls: 'err',
        title: `隔天复查消错（${dueWrongs.length} 题已到期）`,
        sub: `约 ${mins} 分钟 · 跨次做对即可毕业并赢 +2⭐/题`,
        btnText: '立刻消错 →',
        action: `startSprintRun('wrong_drill')`
      });
    }

    const escalated = allKps.filter(k => kpStats[k.id] && kpStats[k.id].needsParent);
    if (escalated.length > 0) {
      tasks.push({
        kind: 'parent_unlock',
        badge: '🔒 需家长',
        badgeCls: 'err',
        title: `${escalated.length} 个考点连续同因错 3 次，待家长讲透解锁`,
        sub: `涉及：${escalated.slice(0, 2).map(k => k.name).join('、')}`,
        btnText: '去家长区 →',
        action: 'openParentModal()'
      });
    }

    const weightRank = { high: 3, mid: 2, low: 1 };
    const weakKps = allKps
      .filter(k => {
        const st = kpStats[k.id];
        return st && st.status === 'weak' && !st.needsParent;
      })
      .sort((a, b) => (weightRank[b.weight] || 1) - (weightRank[a.weight] || 1));

    for (const kp of weakKps) {
      if (tasks.length >= 3) break;
      tasks.push({
        kind: 'weak_kp',
        badge: '⚠️ 补短板',
        badgeCls: 'warn',
        title: `攻克薄弱点：${kp.unitNum} · ${kp.name}`,
        sub: '约 5 分钟 · 看精讲 + 连对 3 题巩固过关',
        btnText: '去闯关 →',
        action: `openDirectKpMicro('${kp.id}')`
      });
    }

    if (tasks.length < 3) {
      const fixingKps = allKps
        .filter(k => {
          const st = kpStats[k.id];
          return st && st.status === 'fixing' && !st.needsParent && !(wrongBook || []).some(w => w.kp === k.id && nowDay < w.nextDueDay);
        })
        .sort((a, b) => (weightRank[b.weight] || 1) - (weightRank[a.weight] || 1));
      if (fixingKps.length > 0) {
        const kp = fixingKps[0];
        tasks.push({
          kind: 'fix_kp',
          badge: '🔧 冲绿灯',
          badgeCls: 'blue',
          title: `再巩固一次点亮绿灯：${kp.unitNum} · ${kp.name}`,
          sub: '约 4 分钟 · 连对 3 题即可点亮 ✅ 已掌握（+2⭐）',
          btnText: '去巩固 →',
          action: `openDirectKpMicro('${kp.id}')`
        });
      }
    }

    if (tasks.length < 2) {
      const nextUid = UNIT_IDS.find(uid => {
        const u = window.MATH5A.UNITS[uid];
        return u && u.kps.some(k => !kpStats[k.id] || kpStats[k.id].status !== 'ok');
      }) || 'U1';
      const u = window.MATH5A.UNITS[nextUid];
      if (u) {
        const cnt = u.getPaperCount ? u.getPaperCount('standard') : u.generatePaper('standard').questions.length;
        tasks.push({
          kind: 'unit_diag',
          badge: '🌱 推荐摸底',
          badgeCls: 'ok',
          title: `完成【${u.num} · ${u.title}】校内标准诊断`,
          sub: `约 ${Math.max(6, Math.round(cnt * 0.9))} 分钟 · 共 ${cnt} 题，快速找出本单元薄弱项`,
          btnText: '开始诊断 →',
          action: `startUnitRun('${u.id}','standard')`
        });
      }
    }

    if (tasks.length < 2) {
      tasks.push({
        kind: 'sprint_mock',
        badge: '⏱️ 期末演练',
        badgeCls: 'blue',
        title: '做一套 45 分钟期末全真模拟考',
        sub: '30 题覆盖第 1～6 单元核心考点，检验冲刺成果',
        btnText: '去模考 →',
        action: `startSprintRun('mock')`
      });
    }

    return tasks.slice(0, 3);
  }

  window.MATH5A.SPRINT = {
    UNIT_IDS, getAllKps, buildTodayTasks,
    generateCheckupPaper, generateWrongAndWeakPaper, generateCrossPaper, generateMockExam
  };
})();
