// 第八单元：总复习（全册 U1～U7 综合模拟卷，零重复直接抽自各单元真题并靶向回溯原单元视频）
(function () {
  function getAllKps() {
    const out = [];
    ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7'].forEach(uid => {
      const u = window.MATH5A.UNITS[uid];
      if (u && u.kps) {
        u.kps.forEach(k => out.push({ ...k, unitNum: u.num, unitTitle: u.title, displayName: `${u.num.replace('第', '').replace('单元', '')}·${k.name}` }));
      }
    });
    return out;
  }

  function renderWarmup() {
    return `
      <div class="warmup-hero">
        <h2>🏆 第八单元 · 全册总复习（期末冲刺综合闭环）</h2>
        <p>把全册 7 个核心单元串成一张知识网！下面抽 10 题覆盖全书，错哪道就会自动定位到那一单元的专属动画微课进行修补！</p>
        <div class="tips-3col">
          <div class="tip-mini"><h4>🔢 计算两兄弟（U1 & U3）</h4><p>小数乘除先变整数算；乘法数清总小数位，除法移动除数带动被除数；应用题辨清进一/去尾。</p></div>
          <div class="tip-mini"><h4>⚖️ 位置·概率·方程（U2/U4/U5）</h4><p>数对先列后行；数量多可能性大；解方程天平两边同步变，注意 x² ≠ 2x。</p></div>
          <div class="tip-mini"><h4>📐 图形与植树（U6 & U7）</h4><p>三角梯形别忘 ÷2，平行线等底等高，植树两头种+1 / 不种-1 / 封闭相等。</p></div>
        </div>
      </div>
      <div class="magic-cards">
        <div class="magic-card awakened">
          <div class="magic-card-head"><strong>🎯 1～7 单元精华速览</strong><span class="tag ok">已就绪</span></div>
          <div class="magic-visual" style="font-size:13.5px;text-align:left;align-items:flex-start;line-height:1.7;">
            <div>1️⃣ <b>小数乘法</b>：0.25×4=1，分段计费加起步价</div>
            <div>2️⃣ <b>位置</b>：(列, 行) 左右改前、上下改后</div>
            <div>3️⃣ <b>小数除法</b>：商0占位，装瓶进一、裁衣去尾</div>
            <div>4️⃣ <b>可能性</b>：公平看个数是否完全相等</div>
          </div>
          <div class="magic-formula">点击下方试卷即可抽取全真模拟卷</div>
        </div>
        <div class="magic-card awakened">
          <div class="magic-card-head"><strong>🚀 高频压轴专练</strong><span class="tag ok">已就绪</span></div>
          <div class="magic-visual" style="font-size:13.5px;text-align:left;align-items:flex-start;line-height:1.7;">
            <div>5️⃣ <b>简易方程</b>：减数是 x 要用 被减数 - 差</div>
            <div>6️⃣ <b>多边形面积</b>：底×对应高（直角处），反求高先×2</div>
            <div>7️⃣ <b>植树问题</b>：看清两旁、锯木/爬楼减1</div>
            <div>⭐ <b>全卷计分</b>：80+分同样赢星星！</div>
          </div>
          <div class="magic-formula">错哪一题 → 精准跳回对应单元 3 分钟动画</div>
        </div>
      </div>
    `;
  }

  function generatePaper(tier, seq, lastPicks = {}) {
    // 均衡抽取 U1(2), U2(1), U3(2), U4(1), U5(2), U6(1), U7(1) = 10题全覆盖
    const plan = [
      { uid: 'U1', idx: 1 }, // 小数乘小数/积变换
      { uid: 'U2', idx: 2 }, // 平移数对
      { uid: 'U3', idx: 0 }, // 商0占位
      { uid: 'U4', idx: 1 }, // 摸球可能性
      { uid: 'U5', idx: 1 }, // 解方程天平
      { uid: 'U6', idx: 0 }, // 平行四边形高斜边/基础
      { uid: 'U7', idx: 5 }, // 植树两旁/间隔选择
      { uid: 'U3', idx: 8 }, // 进一法
      { uid: 'U5', idx: 9 }, // 列方程应用题
      { uid: 'U1', idx: 9 }  // 分段计费 / U6 压轴交替
    ];
    if (seq % 2 === 0) plan[9] = { uid: 'U6', idx: 9 }; // 单数卷U1分段计费压轴，双数卷U6篱笆/L形压轴

    const cache = {};
    const qs = plan.map((slot, i) => {
      if (!cache[slot.uid]) cache[slot.uid] = window.MATH5A.UNITS[slot.uid].generatePaper(tier, seq + i, lastPicks);
      const q = { ...cache[slot.uid].questions[slot.idx] };
      q.id = 'Q' + (i + 1);
      const u = window.MATH5A.UNITS[slot.uid];
      q.section = `${u.num} · ${q.section}`;
      return q;
    });
    return { questions: qs, picks: {} };
  }

  function generateMicroPostPair(kpId, round = 0) {
    const uid = kpId.split('_')[0];
    const u = window.MATH5A.UNITS[uid];
    if (u) return u.generateMicroPostPair(kpId, round);
    return [];
  }

  window.registerUnit({
    id: 'U8', num: '第八单元', title: '全册总复习', shortTitle: '8 总复习',
    desc: '覆盖 1~7 单元全书考点，期末综合模拟通关',
    get kps() { return getAllKps(); },
    renderWarmup, generatePaper, generateMicroPostPair
  });
})();
