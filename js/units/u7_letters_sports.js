// 第七单元：字母表达 + 体育中的数学（西师大版五上 2022课标新版 · 9 细粒度知识点）
(function () {
  const KPS = [
    {
      id: 'U7-01', weight: 'high', name: '用字母表示数和数量关系',
      formula: '看清谁比谁多/少、几倍关系（如坐 n 次车付 2n 元；比 a 大 2 是 a + 2）',
      pitfall: '别把“多 2”写成减 2，也别把“剩下的”关系方向写反！',
      video: { title: '用字母表示数（清华附小动画）', duration: '3分28秒', bvid: 'BV1mf421B7Qw', cid: '1600383115' }
    },
    {
      id: 'U7-02', weight: 'high', name: '含字母式子的写法',
      formula: '数字写在字母前（4×a = 4a，1×a = a）；a×a 写作 a²；2×a 写作 2a',
      pitfall: '只有当 a = 0 或 a = 2 时，a² 才等于 2a！其他数全不相等（如 a=6 时 a²=36 而 2a=12）。',
      video: { title: '用字母表示数（清华附小动画）', duration: '3分28秒', bvid: 'BV1mf421B7Qw', cid: '1600383115' }
    },
    {
      id: 'U7-03', weight: 'mid', name: '求含字母式子的值',
      formula: '先把已知数字代入字母的位置，再严格按四则混合运算顺序（先括号、先乘除后加减）计算',
      pitfall: '代入后别把运算顺序搞反！如 12(a − b) 要先算括号里的 a − b 再乘 12。',
      video: { title: '用字母表示数与求值（清华附小动画）', duration: '3分28秒', bvid: 'BV1mf421B7Qw', cid: '1600383115' }
    },
    {
      id: 'U7-04', weight: 'mid', name: '用字母表示公式和运算律',
      formula: '长方形 S = ab、C = 2(a+b)；正方形 S = a²、C = 4a；乘法分配律 a×c + b×c = (a+b)×c',
      pitfall: '用字母填运算律时别漏项，正方形周长 4a 和面积 a² 千万别混！',
      video: { title: '用字母表示计算公式与规律（清华附小）', duration: '3分32秒', bvid: 'BV1XT421a7Qe', cid: '1600383147' }
    },
    {
      id: 'U7-05', weight: 'high', name: '用字母表示规律',
      formula: '拼餐桌 1 张坐 4 人、每多 1 张多 2 人 → 2a+2；正方形小棒 4 + 3(n-1) = 3n+1',
      pitfall: '找规律至少看前三项再总结，不要直接拿第 1 个乘以 n！',
      video: { title: '用字母表示计算公式与规律（清华附小）', duration: '3分32秒', bvid: 'BV1XT421a7Qe', cid: '1600383147' }
    },
    {
      id: 'U7-06', weight: 'high', name: '已知结果求字母',
      formula: '根据四则运算各部分关系反推：一个加数 = 和 − 另一个加数；一个因数 = 积 ÷ 另一个因数',
      pitfall: '如已知 2a + 2 = 20，要先算出 2a = 20 − 2 = 18，再算 a = 18 ÷ 2 = 9，别把逆运算顺序搞反！',
      video: { title: '等量关系反推（清华附小动画）', duration: '3分10秒', bvid: 'BV1Qw4m1e7qV', cid: '1600383172' }
    },
    {
      id: 'U7-07', weight: 'mid', name: '用字母表示性质',
      formula: '等式两边同时加减同一个数，或同乘/除以同一个不为 0 的数，两边依然相等',
      pitfall: 'a + 32.6 = b + 1.72 时，加上的数越大，原来的字母反而越小（a ＜ b）；除以一个数时除数不能为 0！',
      video: { title: '等式的性质（清华附小动画）', duration: '3分43秒', bvid: 'BV1Qy411z7aV', cid: '1600383430' }
    },
    {
      id: 'U7-08', weight: 'mid', name: '用字母解决问题',
      formula: '环形小路周长差 = 4(x + 2×路宽) − 4x = 8×路宽（如路宽 1 m 时为 8 m）；两位数十位 b 个位 a 写作 10b + a',
      pitfall: '两位数不能直接写成 ba！环形小路外圈每条边左右两侧都多出了路宽，共多 2×路宽！',
      video: { title: '等式的性质与字母应用（清华附小）', duration: '3分43秒', bvid: 'BV1Qy411z7aV', cid: '1600383430' }
    },
    {
      id: 'U7-09', weight: 'low', name: '比赛场数',
      formula: '淘汰赛（每场淘汰 1 队）场数 = n − 1 ｜ 单循环赛（每两队赛 1 场）场数 = n(n − 1) ÷ 2',
      pitfall: '单循环赛制容易算成 n×(n-1) 忘记 ÷2（A对B 和 B对A 重复算了一次）！',
      video: { title: '等量关系与赛制规律（清华附小动画）', duration: '3分10秒', bvid: 'BV1Qw4m1e7qV', cid: '1600383172' }
    }
  ];

  const TEMPLATES = {
    u7_expr_rel: () => {
      const k = window.randInt(2, 5), b = window.randInt(3, 12);
      const ch = window.makeTextChoices(`${k}x + ${b}`, [`${k + b}x`, `${k}x - ${b}`, `x + ${k + b}`]);
      return {
        templateId: 'u7_expr_rel', kp: 'U7-01', section: '用字母表示数量关系', type: 'choice',
        stem: `比 x 的 ${k} 倍还多 ${b} 的数，用含有字母的式子表示是（ ）。`,
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `x 的 ${k} 倍是 ${k}x，再多 ${b} 就是 ${k}x + ${b}！`
      };
    },
    u7_expr_rem: () => {
      const m = window.pickOne([50, 80, 100]), k = window.randInt(3, 8);
      const ch = window.makeTextChoices(`${m} - ${k}a`, [`${m} + ${k}a`, `${k}a - ${m}`, `(${m} - ${k})a`]);
      return {
        templateId: 'u7_expr_rem', kp: 'U7-01', section: '用字母表示剩余量', type: 'choice',
        stem: `带 ${m} 元钱买了 ${k} 本单价为 a 元的笔记本，还剩下（ ）元。`,
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `买 ${k} 本花去 ${k}a 元，剩下的钱 = 总钱数 − 花去的钱 = ${m} - ${k}a 元！`
      };
    },
    u7_write_rule: () => {
      const pool = [
        { q: 'a × a 可以简写成（ ）。', ok: 'a²', wr: ['2a', 'a + 2', '2 + a'], diag: 'a × a 表示两个 a 相乘，简写成 a²；2a 表示 2 × a（两个 a 相加）。' },
        { q: '1 × a 可以简写成（ ）。', ok: 'a', wr: ['1a', 'a + 1', 'a²'], diag: '1 与任何字母相乘，1 和乘号可以一起省略，1 × a = a。' },
        { q: 'a × 4 规范的简写形式是（ ）。', ok: '4a', wr: ['a4', '4 + a', 'a⁴'], diag: '数与字母相乘，数字必须写在字母前面，a × 4 写作 4a。' },
        { q: 'a + a 可以简写成（ ）。', ok: '2a', wr: ['a²', 'a + 2', '2 + a'], diag: '两个相同的数相加：a + a = 2 × a = 2a，注意不要写成 a²！' },
        { q: 'a × b × 1 可以简写成（ ）。', ok: 'ab', wr: ['1ab', 'a + b', 'ab1'], diag: '字母之间乘号可省略，乘 1 也可省略，所以 a × b × 1 = ab。' }
      ];
      const it = window.pickOne(pool);
      const ch = window.makeTextChoices(it.ok, it.wr);
      return {
        templateId: 'u7_write_rule', kp: 'U7-02', section: '含字母式子简写', type: 'choice',
        stem: it.q, svgSpec: null, options: ch.options, answer: ch.answer, diag: it.diag
      };
    },
    u7_write_confuse: () => {
      const pool = [
        {
          q: '下面哪一组两个式子【一定相等】？（ ）',
          ok: 'm + m 和 2m',
          wr: ['m² 和 2m', 'a × 1 和 a + 1', '4 × x 和 x + 4'],
          diag: 'm + m 永远等于 2m；而 m² = m×m，只有 m=0 或 2 时才等于 2m。'
        },
        {
          q: '下面哪个含字母式子的写法【不规范】？（ ）',
          ok: 'x × 5 写成 x5',
          wr: ['b × b 写成 b²', '1 × y 写成 y', '3 × a × b 写成 3ab'],
          diag: '数字与字母相乘时，数字必须写在字母前面，应写作 5x 而不是 x5！'
        },
        {
          q: '当 a = 5 时，关于 a² 和 2a 的说法正确的是（ ）。',
          ok: 'a² = 25，2a = 10，两者不相等',
          wr: ['a² = 10，2a = 10，两者相等', 'a² = 25，2a = 25，两者相等', 'a² = 7，2a = 10，两者不相等'],
          diag: 'a² = 5×5 = 25，2a = 2×5 = 10，所以不相等！'
        }
      ];
      const it = window.pickOne(pool);
      const ch = window.makeTextChoices(it.ok, it.wr);
      return {
        templateId: 'u7_write_confuse', kp: 'U7-02', section: '字母写法易混辨析', type: 'choice',
        stem: it.q, svgSpec: null, options: ch.options, answer: ch.answer, diag: it.diag
      };
    },
    u7_eval_sq: () => {
      const a = window.randInt(3, 9);
      const isAdd = window.randInt(0, 1) === 1;
      const ans = isAdd ? a * a + 2 * a : a * a - 2 * a;
      return {
        templateId: 'u7_eval_sq', kp: 'U7-03', section: 'a² 与 2a 求值', type: 'number', unit: '', scratch: true,
        stem: `当 a = ${a} 时，a² ${isAdd ? '+' : '-'} 2a = （ ）。`, svgSpec: null, answer: ans,
        diag: `a² = ${a}×${a} = ${a * a}，2a = 2×${a} = ${2 * a}，结果 = ${ans}。`
      };
    },
    u7_eval_paren: () => {
      const a = window.randInt(15, 30), b = window.randInt(3, 9), k = window.randInt(4, 9);
      const ans = k * (a - b);
      return {
        templateId: 'u7_eval_paren', kp: 'U7-03', section: '代入式子求值', type: 'number', unit: '', scratch: true,
        stem: `当 a = ${a}、b = ${b} 时，${k}(a - b) 的值是（ ）。`, svgSpec: null, answer: ans,
        diag: `先算括号内 a - b = ${a} - ${b} = ${a - b}，再乘 ${k} 得 ${ans}。`
      };
    },
    u7_formula_law: () => {
      const s = window.randInt(4, 12);
      return {
        templateId: 'u7_formula_law', kp: 'U7-04', section: '用字母公式求面积/周长', type: 'steps', scratch: false,
        stem: `正方形边长 a = ${s} cm，用字母公式 S = a² 和 C = 4a 分别求它的面积与周长：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 面积 S = a² =', unit: 'cm²', expected: s * s }, { key: 'final', label: '② 周长 C = 4a =', unit: 'cm', expected: 4 * s }],
        answer: 4 * s, diag: `S = ${s}×${s} = ${s * s} cm²，C = 4×${s} = ${4 * s} cm。`
      };
    },
    u7_rect_formula: () => {
      const a = window.randInt(6, 15), b = window.randInt(3, 8);
      return {
        templateId: 'u7_rect_formula', kp: 'U7-04', section: '长方形字母公式求值', type: 'steps', scratch: false,
        stem: `长方形长 a = ${a} cm、宽 b = ${b} cm，用字母公式 S = ab 和 C = 2(a + b) 分别求面积与周长：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 面积 S = ab =', unit: 'cm²', expected: a * b }, { key: 'final', label: '② 周长 C = 2(a+b) =', unit: 'cm', expected: 2 * (a + b) }],
        answer: 2 * (a + b), diag: `S = ${a}×${b} = ${a * b} cm²，C = 2×(${a}+${b}) = ${2 * (a + b)} cm。`
      };
    },
    u7_pattern_table: () => {
      const n = window.randInt(5, 12);
      const mode = window.randInt(0, 2);
      if (mode === 0) {
        return {
          templateId: 'u7_pattern_table', kp: 'U7-05', section: '拼餐桌规律（教材P97例2）', type: 'number', unit: '人', scratch: true,
          stem: `按规律拼餐桌：1 张餐桌可坐 4 人，2 张拼一起坐 6 人，3 张拼一起坐 8 人……照这样拼下去，${n} 张餐桌一共可坐（ ）人。`,
          svgSpec: null, answer: 2 * n + 2,
          diag: `观察前三项：4、6、8，第 1 张 4 人，每增加 1 张多 2 人，规律是 2n + 2；代入 n = ${n} 得 2×${n} + 2 = ${2 * n + 2} 人！`
        };
      }
      if (mode === 1) {
        return {
          templateId: 'u7_pattern_table', kp: 'U7-05', section: '摆正方形小棒规律（教材P119）', type: 'number', unit: '根', scratch: true,
          stem: `用小棒连着摆正方形：摆 1 个用 4 根，摆 2 个用 7 根，摆 3 个用 10 根……照这样摆下去，摆 ${n} 个正方形一共要用（ ）根小棒。`,
          svgSpec: null, answer: 3 * n + 1,
          diag: `观察前三项：4、7、10，每多摆 1 个正方形多 3 根，规律是 3n + 1；代入 n = ${n} 得 3×${n} + 1 = ${3 * n + 1} 根！`
        };
      }
      return {
        templateId: 'u7_pattern_table', kp: 'U7-05', section: '摆三角形小棒规律', type: 'number', unit: '根', scratch: true,
        stem: `用小棒连着摆三角形：摆 1 个用 3 根，摆 2 个用 5 根，摆 3 个用 7 根……照这样摆下去，摆 ${n} 个三角形一共要用（ ）根小棒。`,
        svgSpec: null, answer: 2 * n + 1,
        diag: `观察前三项：3、5、7，第 1 个 3 根，每多摆 1 个多 2 根，规律是 2n + 1；代入 n = ${n} 得 2×${n} + 1 = ${2 * n + 1} 根！`
      };
    },
    u7_pattern_expr: () => {
      const cases = [
        { stem: '拼餐桌：1 张坐 4 人，2 张坐 6 人，3 张坐 8 人……拼 n 张餐桌一共可坐（ ）人。', ok: '2n + 2', wr: ['4n', '2n + 4', '3n + 1'], diag: '每多 1 张多坐 2 人：4 + 2(n - 1) = 2n + 2。' },
        { stem: '连着摆正方形：1 个用 4 根小棒，2 个用 7 根，3 个用 10 根……摆 n 个需要（ ）根小棒。', ok: '3n + 1', wr: ['4n', '3n + 4', '2n + 2'], diag: '每多摆 1 个多 3 根：4 + 3(n - 1) = 3n + 1。' },
        { stem: '连着摆三角形：1 个用 3 根小棒，2 个用 5 根，3 个用 7 根……摆 n 个需要（ ）根小棒。', ok: '2n + 1', wr: ['3n', '2n + 3', '3n - 1'], diag: '每多摆 1 个多 2 根：3 + 2(n - 1) = 2n + 1。' }
      ];
      const it = window.pickOne(cases);
      const ch = window.makeTextChoices(it.ok, it.wr);
      return {
        templateId: 'u7_pattern_expr', kp: 'U7-05', section: '用字母总结规律', type: 'choice',
        stem: it.stem, svgSpec: null, options: ch.options, answer: ch.answer, diag: it.diag
      };
    },
    u7_inv_val: () => {
      const a = window.randInt(5, 14);
      const tot = 2 * a + 2;
      return {
        templateId: 'u7_inv_val', kp: 'U7-06', section: '已知结果反求字母', type: 'steps', scratch: true,
        stem: `拼餐桌坐人规律是 2a + 2。如果一共坐了 ${tot} 人（即 2a + 2 = ${tot}），分步求需要多少张餐桌：`,
        svgSpec: null,
        steps: [{ key: 's1', label: '① 先求 2a =', unit: '', expected: 2 * a }, { key: 'final', label: '② 餐桌数 a =', unit: '张', expected: a }],
        answer: a, diag: `先求 2a = ${tot} - 2 = ${2 * a}，再求 a = ${2 * a} ÷ 2 = ${a} 张！`
      };
    },
    u7_inv_buy: () => {
      const x = window.randInt(4, 15), k = window.randInt(3, 6), b = window.randInt(5, 18);
      const tot = k * x + b;
      return {
        templateId: 'u7_inv_buy', kp: 'U7-06', section: '购物等量关系反求', type: 'steps', scratch: true,
        stem: `买 ${k} 支单价为 x 元的彩笔和 1 本 ${b} 元的画册，一共花了 ${tot} 元（即 ${k}x + ${b} = ${tot}），分步求彩笔单价 x：`,
        svgSpec: null,
        steps: [{ key: 's1', label: `① 先求 ${k}x =`, unit: '元', expected: k * x }, { key: 'final', label: '② 每支彩笔 x =', unit: '元', expected: x }],
        answer: x, diag: `先减去画册钱：${k}x = ${tot} - ${b} = ${k * x}，再除以 ${k} 得 x = ${x} 元！`
      };
    },
    u7_eq_prop: () => {
      const n1 = window.randInt(10, 35), n2 = window.randInt(2, 9);
      const ans = window.randInt(0, 1) === 0 ? 'a ＜ b' : 'a ＞ b';
      const stem = ans === 'a ＜ b'
        ? `如果 a + ${n1} = b + ${n2}，那么 a 和 b 的大小关系是（ ）。`
        : `如果 a - ${n1} = b - ${n2}，那么 a 和 b 的大小关系是（ ）。`;
      const ch = window.makeTextChoices(ans, [ans === 'a ＜ b' ? 'a ＞ b' : 'a ＜ b', 'a = b', '无法比较']);
      return {
        templateId: 'u7_eq_prop', kp: 'U7-07', section: '等式大小判断（练习二十七）', type: 'choice',
        stem, svgSpec: null, options: ch.options, answer: ch.answer,
        diag: `设两边都等于一个具体数字（比如 50）代进去算一算，立刻就能看出 ${ans}！`
      };
    },
    u7_eq_balance: () => {
      const c = window.randInt(4, 18);
      const mode = window.randInt(0, 1);
      if (mode === 0) {
        return {
          templateId: 'u7_eq_balance', kp: 'U7-07', section: '等式性质填空', type: 'number', unit: '', scratch: false,
          stem: `已知 m = n，根据等式的性质，如果 m + ${c} = n + （ ），括号里应填（ ）。`,
          svgSpec: null, answer: c,
          diag: `等式两边同时加上同一个数 ${c}，等式依然成立，所以填 ${c}。`
        };
      }
      return {
        templateId: 'u7_eq_balance', kp: 'U7-07', section: '等式性质填空', type: 'number', unit: '', scratch: false,
        stem: `已知 2a = b，根据等式的性质，如果等式两边同时乘 ${c}，那么 ${2 * c}a = （ ）b，括号里应填（ ）。`,
        svgSpec: null, answer: c,
        diag: `左边 2a 乘 ${c} 变成 ${2 * c}a，右边 b 也要同时乘 ${c} 变成 ${c}b，所以填 ${c}。`
      };
    },
    u7_ring_diff: () => {
      const w = window.randInt(1, 4);
      const diffPerSide = 2 * w;
      const ans = 4 * diffPerSide;
      return {
        templateId: 'u7_ring_diff', kp: 'U7-08', section: '环形小路周长差（教材P103例1）', type: 'steps', scratch: true,
        stem: `如图，正方形水池边长为 x 米，四周修一条宽 ${w} m 的环形小路。求外圈周长比内圈长多少米：`,
        svgSpec: { kind: 'ringPath', xLabel: 'x', pathW: w },
        steps: [{ key: 's1', label: '① 外圈每条边比内圈多 =', unit: 'm', expected: diffPerSide }, { key: 'final', label: '② 外圈比内圈周长共长 =', unit: 'm', expected: ans }],
        answer: ans, diag: `外圈每边左右各多 ${w} m 共多 ${diffPerSide} m，周长差 = 4(x + 2×${w}) - 4x = 8×${w} = ${ans} m（与 x 大小无关）！`
      };
    },
    u7_two_digit: () => {
      const ch = window.makeTextChoices('10b + a', ['10a + b', 'ba', 'a + b']);
      return {
        templateId: 'u7_two_digit', kp: 'U7-08', section: '两位数表示（总复习第9题）', type: 'choice',
        stem: '一个两位数，十位上是 b，个位上是 a，这个两位数用含字母的式子表示是（ ）。',
        svgSpec: null, options: ch.options, answer: ch.answer,
        diag: '十位上的 b 表示 b 个十即 10b，加上个位 a 就是 10b + a（不能写成 ba）！'
      };
    },
    u7_sports_games: (tier) => {
      const n = window.randInt(5, 12);
      const isElim = tier === 'basic' ? true : window.randInt(0, 1) === 1;
      if (isElim) {
        return {
          templateId: 'u7_sports_games', kp: 'U7-09', section: '体育淘汰赛（教材P111）', type: 'number', unit: '场', scratch: false,
          stem: `学校举办五年级篮球赛，共有 ${n} 支球队采用【淘汰赛制】（每场淘汰 1 支队），决出冠军一共要赛（ ）场。`,
          svgSpec: null, answer: n - 1,
          diag: `淘汰赛决出 1 个冠军就要淘汰掉 ${n}-1 = ${n - 1} 支队，所以共赛 ${n - 1} 场！`
        };
      }
      const games = n * (n - 1) / 2;
      return {
        templateId: 'u7_sports_games', kp: 'U7-09', section: '体育单循环赛（教材P111）', type: 'number', unit: '场', scratch: true,
        stem: `如果 ${n} 支球队采用【单循环赛制】（每两队之间都要赛一场），一共要举行（ ）场比赛。`,
        svgSpec: null, answer: games,
        diag: `单循环赛场数 = n(n-1)÷2 = ${n}×${n - 1}÷2 = ${games} 场（记得 ÷2 去重）！`
      };
    }
  };

  const KP_TMPLS = {
    'U7-01': ['u7_expr_rel', 'u7_expr_rem'],
    'U7-02': ['u7_write_rule', 'u7_write_confuse'],
    'U7-03': ['u7_eval_sq', 'u7_eval_paren'],
    'U7-04': ['u7_formula_law', 'u7_rect_formula'],
    'U7-05': ['u7_pattern_table', 'u7_pattern_expr'],
    'U7-06': ['u7_inv_val', 'u7_inv_buy'],
    'U7-07': ['u7_eq_prop', 'u7_eq_balance'],
    'U7-08': ['u7_ring_diff', 'u7_two_digit'],
    'U7-09': ['u7_sports_games']
  };

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🧭 第七单元热身：用字母把「规律」装进公式里！</h2>
        <p>西师大版五上第七单元聚焦「字母表达、公式、等式性质、反推求值」+ 综合实践「体育中的数学」，还没学解复杂方程哦。</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>📚 学的什么？</h4><p>用字母表示数与关系、a²与2a、代入求值、等式性质、拼图规律以及淘汰/单循环赛场次。</p></div>
          <div class="tip-mini"><h4>🌍 为什么学？</h4><p>从算具体数字升级成写通用公式，安排运动会赛程表直接派上用场！</p></div>
          <div class="tip-mini"><h4>🔑 做题 3 步口诀</h4><p>① a²=a×a 别写成 2a → ② 两位数十位要×10 → ③ 淘汰赛 n-1、单循环 n(n-1)÷2！</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card" id="wcard-1">
          <div class="magic-card-head"><strong>① a² 和 2a 一眼分清</strong><span class="tag" id="wtag-1">点下面揭晓</span></div>
          <div class="magic-visual">
            <div style="font-size:15px;font-weight:800;">当 a = 6 时：</div>
            <div style="font-size:15px;font-weight:800;color:#DC2626;">a² = <span id="u7-w1a">?</span> ｜ 2a = <span id="u7-w1b" style="color:#2563EB;">?</span></div>
          </div>
          <div class="magic-formula">只有 a=0 或 2 时它们才相等！</div>
          <button class="magic-btn" onclick="u7Warm(1)">🔍 揭晓 6² vs 2×6</button>
        </div>
        <div class="magic-card" id="wcard-2">
          <div class="magic-card-head"><strong>② 环形小路外圈长多少？</strong><span class="tag" id="wtag-2">点下面揭晓</span></div>
          <div class="magic-visual">${window.SVG_BUILDERS.ringPath({ xLabel: 'x', pathW: 1 })}</div>
          <div class="magic-formula" id="u7-w2">4(x+2) - 4x = ? m</div>
          <button class="magic-btn" onclick="u7Warm(2)">📏 算算相差几米</button>
        </div>
        <div class="magic-card" id="wcard-3">
          <div class="magic-card-head"><strong>③ 6 支球队怎么赛？</strong><span class="tag" id="wtag-3">点下面揭晓</span></div>
          <div class="magic-visual" style="font-size:14.5px;font-weight:800;color:#334155;">
            <div>淘汰赛：<span id="u7-w3a" style="color:#2563EB;">?</span> 场</div>
            <div>单循环赛：<span id="u7-w3b" style="color:#16A34A;">?</span> 场</div>
          </div>
          <div class="magic-formula">淘汰 n-1 ｜ 单循环 n(n-1)÷2</div>
          <button class="magic-btn" onclick="u7Warm(3)">🏀 对比两种赛制</button>
        </div>
      </div>
    `;
  }

  window.u7Warm = function (n) {
    const card = document.getElementById('wcard-' + n);
    const on = !card.classList.contains('awakened');
    card.classList.toggle('awakened', on);
    const tag = document.getElementById('wtag-' + n);
    tag.textContent = on ? '✓ 已唤醒' : '点下面揭晓'; tag.className = 'tag ' + (on ? 'ok' : '');
    if (n === 1) {
      document.getElementById('u7-w1a').textContent = on ? '36' : '?';
      document.getElementById('u7-w1b').textContent = on ? '12' : '?';
    }
    if (n === 2) document.getElementById('u7-w2').textContent = on ? '每边多2m × 4边 = 8 m！' : '4(x+2) - 4x = ? m';
    if (n === 3) {
      document.getElementById('u7-w3a').textContent = on ? '6-1 = 5' : '?';
      document.getElementById('u7-w3b').textContent = on ? '6×5÷2 = 15' : '?';
    }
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
    const fn = TEMPLATES[tid] || TEMPLATES.u7_eval_sq;
    return window.genNoRepeat(tid, () => fn(tier));
  }

  function generatePostSet(kpId, count = 3) {
    const list = KP_TMPLS[kpId] || ['u7_eval_sq'];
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
    id: 'U7', num: '第七单元', title: '字母表达与体育数学', shortTitle: '7 字母与赛制',
    desc: '字母表示数/写法/求值/公式/规律/反推/性质/应用与赛制（9考点）',
    kps: KPS, templates: TEMPLATES, kpTemplates: KP_TMPLS,
    renderWarmup, getPaperCount, generatePaper, generateByTemplate, generatePostSet
  });
})();
