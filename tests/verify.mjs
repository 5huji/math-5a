// 自检脚本：验证 math-5a 全册题库、P0/P1/P2 约束与 SVG 渲染一致性
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { console, Math, Date, Number, String, Array, Object, Set, Map, JSON, BigInt, RegExp, Error, RangeError, TypeError };
ctx.window = ctx;
vm.createContext(ctx);

const files = [
  'js/decimal.js', 'js/helpers.js', 'js/svg.js',
  'js/units/u1_dec_props.js', 'js/units/u2_motion.js', 'js/units/u3_dec_addsub.js',
  'js/units/u4_triangle.js', 'js/units/u5_dec_mul.js', 'js/units/u6_area.js',
  'js/units/u7_letters_sports.js', 'js/sprint.js'
];
for (const f of files) {
  vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
}

const { MATH5A, SVG_BUILDERS, DEC } = ctx;
const UNIT_IDS = ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7'];

// 1. 全册 7 单元标称题数 === generatePaper 实际题数
for (const uid of UNIT_IDS) {
  const u = MATH5A.UNITS[uid];
  assert.ok(u, `缺少单元 ${uid}`);
  for (const tier of ['basic', 'standard', 'hard']) {
    const declared = u.getPaperCount(tier);
    const actual = u.generatePaper(tier).questions.length;
    assert.equal(declared, actual, `${uid} (${tier}) 标称题数 ${declared} !== 实际 ${actual}`);
  }
}

// 2. P0.1: U6-03 斜腰靠墙梯形图/题/式/解一致
const u6 = MATH5A.UNITS.U6;
const u6kp3 = u6.kps.find(k => k.id === 'U6-03');
assert.match(u6kp3.formula, /斜腰靠墙/);
for (let i = 0; i < 20; i++) {
  const q = u6.templates.u6_trap_fence('standard');
  assert.equal(q.svgSpec.kind, 'fence');
  const svg = SVG_BUILDERS.fence(q.svgSpec);
  assert.match(svg, /斜腰靠墙/);
  assert.match(svg, /polyline[^>]*stroke="#DC2626"/);
  assert.match(q.stem, /斜腰靠墙/);
  assert.equal(q.steps[0].expected, q.svgSpec.tot - q.svgSpec.h);
  assert.equal(q.answer, (q.svgSpec.tot - q.svgSpec.h) * q.svgSpec.h / 2);
}

// 3. P0.2: U7-08 环形小路通用公式
const u7 = MATH5A.UNITS.U7;
const u7kp8 = u7.kps.find(k => k.id === 'U7-08');
assert.match(u7kp8.formula, /8×路宽/);
for (let i = 0; i < 30; i++) {
  const q = u7.templates.u7_ring_diff();
  const w = q.svgSpec.pathW;
  assert.equal(q.steps[0].expected, 2 * w);
  assert.equal(q.answer, 8 * w);
}

// 4. P0.3: U4-02 直角三角形求角配图
const u4 = MATH5A.UNITS.U4;
for (let i = 0; i < 20; i++) {
  const q = u4.templates.u4_find_angle('hard');
  assert.equal(q.svgSpec.kind, 'rtTriAngles');
  const svg = SVG_BUILDERS.rtTriAngles(q.svgSpec);
  assert.match(svg, /90°/);
  assert.match(svg, /polyline/);
  assert.equal(q.answer, 90 - q.svgSpec.a1);
}

// 5. P0.4: DEC.powerOfTenRatio 符号与数量级验证
assert.equal(DEC.powerOfTenRatio('12.5', '1.25'), 1);
assert.equal(DEC.powerOfTenRatio('0.125', '1.25'), -1);
assert.equal(DEC.powerOfTenRatio('125', '1.25'), 2);
assert.equal(DEC.powerOfTenRatio('0.0125', '1.25'), -2);

// 6. P0.5: U5-06 & U3-03 各抽样 100 次均满足单向估算可判定性
const u5 = MATH5A.UNITS.U5;
for (let i = 0; i < 100; i++) {
  const q = u5.templates.u5_est_mul();
  const m = q.stem.match(/每本绘本 ([\d.]+) 元，买 (\d+) 本，带 (\d+) 元/);
  assert.ok(m, `无法解析 U5-06 题干: ${q.stem}`);
  const price = Number(m[1]), qty = Number(m[2]), budget = Number(m[3]);
  const ansLabel = q.options.find(o => o.k === q.answer).label;
  const isEnough = ansLabel.includes('够') && !ansLabel.includes('不够');
  if (isEnough) {
    assert.ok(Math.ceil(price) * qty <= budget, `U5-06 往大估不可判定: ${q.stem}`);
    assert.match(q.diag, /^往大估/);
  } else {
    assert.ok(Math.floor(price) * qty > budget, `U5-06 往小估不可判定: ${q.stem}`);
    assert.match(q.diag, /^往小估/);
  }
}
for (let i = 0; i < 100; i++) {
  const q = u5.templates.u5_est_mul_combo();
  const m = q.stem.match(/带 (\d+) 元买 (\d+) 盒单价 ([\d.]+) 元的饼干和 (\d+) 袋单价 ([\d.]+) 元/);
  assert.ok(m, `无法解析 U5-06 combo 题干: ${q.stem}`);
  const budget = Number(m[1]), q1 = Number(m[2]), p1 = Number(m[3]), q2 = Number(m[4]), p2 = Number(m[5]);
  const ansLabel = q.options.find(o => o.k === q.answer).label;
  const isEnough = ansLabel.includes('够') && !ansLabel.includes('不够');
  if (isEnough) {
    assert.ok(Math.ceil(p1) * q1 + Math.ceil(p2) * q2 <= budget, `U5-06 combo 往大估不可判定: ${q.stem}`);
    assert.match(q.diag, /^往大估/);
  } else {
    assert.ok(Math.floor(p1) * q1 + Math.floor(p2) * q2 > budget, `U5-06 combo 往小估不可判定: ${q.stem}`);
    assert.match(q.diag, /^往小估/);
  }
}

const u3 = MATH5A.UNITS.U3;
for (let i = 0; i < 100; i++) {
  const q = u3.templates.u3_estimate_buy();
  const m = q.stem.match(/带 (\d+) 元买三样东西：([\d.]+) 元、([\d.]+) 元、([\d.]+) 元/);
  assert.ok(m, `无法解析 U3-03 题干: ${q.stem}`);
  const budget = Number(m[1]), p1 = Number(m[2]), p2 = Number(m[3]), p3 = Number(m[4]);
  const ansLabel = q.options.find(o => o.k === q.answer).label;
  const isEnough = ansLabel.includes('够') && !ansLabel.includes('不够');
  if (isEnough) {
    assert.ok(Math.ceil(p1) + Math.ceil(p2) + Math.ceil(p3) <= budget, `U3-03 往大估不可判定: ${q.stem}`);
    assert.match(q.diag, /^往大估/);
  } else {
    assert.ok(Math.floor(p1) + Math.floor(p2) + Math.floor(p3) > budget, `U3-03 往小估不可判定: ${q.stem}`);
    assert.match(q.diag, /^往小估/);
  }
}

// 7. P2: 防剧透、非重复与图元启用验证
for (let i = 0; i < 20; i++) {
  const set3 = u7.generatePostSet('U7-02', 3);
  const stems = set3.map(q => q.stem.replace(/^【闯关题 \d+】/, ''));
  assert.equal(new Set(stems).size, 3, `U7-02 闯关 3 题出现重复: ${JSON.stringify(stems)}`);
}

const seenPatterns = new Set();
for (let i = 0; i < 60; i++) {
  const q = u7.templates.u7_pattern_table();
  assert.doesNotMatch(q.stem, /规律 2a\+2|公式 3n\+1/, `U7-05 题干剧透: ${q.stem}`);
  if (q.stem.includes('餐桌')) seenPatterns.add('table');
  if (q.stem.includes('正方形')) seenPatterns.add('square');
  if (q.stem.includes('三角形')) seenPatterns.add('triangle');
}
assert.equal(seenPatterns.size, 3, `U7-05 缺少规律情境，当前仅有: ${[...seenPatterns].join(',')}`);

const u2 = MATH5A.UNITS.U2;
for (let i = 0; i < 20; i++) {
  const q = u2.templates.u2_describe_transform();
  assert.equal(q.svgSpec.kind, 'transformDemo');
  assert.match(SVG_BUILDERS.transformDemo(q.svgSpec), /<svg/);
  for (const op of q.options) {
    assert.doesNotMatch(op.label, /未写旋转中心/, `U2-05 选项剧透: ${op.label}`);
  }
}

for (let i = 0; i < 20; i++) {
  const q = u6.templates.u6_grid_est('hard');
  assert.equal(q.svgSpec.kind, 'gridEst');
  const svg = SVG_BUILDERS.gridEst(q.svgSpec);
  assert.match(svg, /<svg/);
  const full = q.svgSpec.cw * q.svgSpec.rh;
  const half = 2 * (q.svgSpec.cw + q.svgSpec.rh);
  assert.ok(q.stem.includes(`满格 ${full} 格`) && q.stem.includes(`不满一格 ${half} 格`));
}

const u6ComboKinds = new Set(u6.kpTemplates['U6-04'].map(tid => u6.templates[tid]().svgSpec.kind));
assert.deepEqual([...u6ComboKinds].sort(), ['cutRect', 'house', 'lShape']);

for (const uid of ['U5', 'U6', 'U7']) {
  const u = MATH5A.UNITS[uid];
  for (const kp of u.kps.filter(k => k.weight === 'high')) {
    assert.ok(u.kpTemplates[kp.id].length >= 2, `${kp.id} 高频考点模板数不足 2`);
  }
}

// 8. 冲刺阶段 U1-U6 36 个考点抽题、40题拉通 & 30题模考不含U7 检查
const allKps = MATH5A.SPRINT.getAllKps();
assert.equal(allKps.length, 36);
assert.ok(allKps.every(k => k.unitId !== 'U7'), '拉通考点不应包含未学的第七单元');

const checkupPaper = MATH5A.SPRINT.generateCheckupPaper({});
assert.equal(checkupPaper.questions.length, 40, `拉通摸底应保持 40 题，当前 ${checkupPaper.questions.length}`);
assert.ok(checkupPaper.questions.every(q => !String(q.kp || '').startsWith('U7-')), '拉通摸底不应包含 U7 题目');

const mockPaper = MATH5A.SPRINT.generateMockExam({});
assert.equal(mockPaper.questions.length, 30, `模拟考应保持 30 题，当前 ${mockPaper.questions.length}`);
assert.ok(mockPaper.questions.every(q => !String(q.kp || '').startsWith('U7-')), '模拟考不应包含 U7 题目');

for (const kp of allKps) {
  const u = MATH5A.UNITS[kp.unitId];
  for (const tid of u.kpTemplates[kp.id]) {
    for (const tier of ['basic', 'standard', 'hard']) {
      const q = u.generateByTemplate(tid, tier);
      assert.ok(q && q.stem && q.diag && q.answer !== undefined, `题型异常 ${tid}`);
      if (q.svgSpec) {
        const fn = SVG_BUILDERS[q.svgSpec.kind];
        assert.ok(fn, `缺少 SVG_BUILDERS.${q.svgSpec.kind}`);
        assert.match(fn(q.svgSpec), /<svg/);
      }
    }
  }
}

console.log('✅ All P0/P1/P2 unit & generator assertions passed (36 U1-U6 KPs, 40-Q checkup, 30-Q mock, 300 estimation trials, SVG integrity).');
