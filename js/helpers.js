// 公共工具函数与单元注册表（西师大版五上 2022课标新版）
window.MATH5A = window.MATH5A || { UNITS: {} };

window.r2 = function r2(n) {
  if (window.DEC) {
    try { return Number(window.DEC.str(n)); } catch (_) {}
  }
  return Math.round((Number(n) + 1e-12) * 100000) / 100000;
};

// 同模板相邻两次参数不重复（迁移自 math-5a-review 约束）
window._lastTemplateSig = {};
window.genNoRepeat = function genNoRepeat(tid, builder) {
  const prev = window._lastTemplateSig[tid];
  const makeSig = (q) => q.type === 'choice' ? q.stem : `${q.stem}|${q.answer}`;
  let res = builder();
  for (let i = 0; i < 12; i++) {
    const sig = makeSig(res);
    if (sig !== prev) { window._lastTemplateSig[tid] = sig; return res; }
    res = builder();
  }
  window._lastTemplateSig[tid] = makeSig(res);
  return res;
};

window.fmtNum = function fmtNum(n) {
  return String(window.r2(n));
};

window.randInt = function randInt(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
};

window.pickOne = function pickOne(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
};

window.pickAvoid = function pickAvoid(arr, prevIdx) {
  if (arr.length <= 1) return { idx: 0, item: arr[0] };
  let idx = Math.floor(Math.random() * arr.length);
  if (idx === prevIdx) idx = (idx + 1 + Math.floor(Math.random() * (arr.length - 1))) % arr.length;
  return { idx, item: arr[idx] };
};

window.makeShuffledChoices = function makeShuffledChoices(correctVal, wrongVals, unit = '') {
  const seen = new Set([String(correctVal)]);
  const pool = [{ val: String(correctVal), ok: true }];
  for (const w of wrongVals) {
    const s = String(w);
    if (!seen.has(s) && pool.length < 4) {
      seen.add(s);
      pool.push({ val: s, ok: false });
    }
  }
  let bump = 1;
  while (pool.length < 4) {
    const cand = String(window.r2(Number(correctVal) + bump));
    if (!seen.has(cand)) {
      seen.add(cand);
      pool.push({ val: cand, ok: false });
    }
    bump++;
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const letters = ['A', 'B', 'C', 'D'];
  let ansLetter = 'A';
  const options = pool.map((p, idx) => {
    const k = letters[idx];
    if (p.ok) ansLetter = k;
    return { k, label: `${k}. ${p.val}${unit ? ' ' + unit : ''}` };
  });
  return { options, answer: ansLetter };
};

window.makeTextChoices = function makeTextChoices(correctText, wrongTexts) {
  const seen = new Set([String(correctText)]);
  const pool = [{ t: String(correctText), ok: true }];
  for (const w of wrongTexts) {
    const s = String(w);
    if (!seen.has(s) && pool.length < 4) {
      seen.add(s);
      pool.push({ t: s, ok: false });
    }
  }
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  const letters = ['A', 'B', 'C', 'D'];
  let ansLetter = 'A';
  const options = pool.map((p, idx) => {
    const k = letters[idx];
    if (p.ok) ansLetter = k;
    return { k, label: `${k}. ${p.t}` };
  });
  return { options, answer: ansLetter };
};

window.registerUnit = function registerUnit(unitDef) {
  window.MATH5A.UNITS[unitDef.id] = unitDef;
};
