// 西师大版五年级数学上册（2022课标新版）· 全量闭环与期末冲刺引擎
(function () {
  const UNIT_ORDER = ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7'];
  const STORE_KEY = 'math_5a_xishi_v2';
  const DS_CFG_KEY = 'math_u6_deepseek_cfg_v1';

  let state = {
    updatedAt: 0,
    phase: 'p1',          // 'p1' 逐单元摸底 | 'p2' 期末冲刺中心
    unitId: 'U1',
    tier: 'standard',     // 'basic' | 'standard' | 'hard'
    examDate: '2027-01-15',
    stars: 0,
    repeatUnitStars: {},  // { U1: 1 } 已掌握单元重复刷分封顶1星
    awardedPapers: [],
    kpStats: {},          // { kpId: { attempts, correct, status:'untested'|'weak'|'fixing'|'ok', lastSeenDay } }
    wrongBook: [],        // [{ id, unitId, kp, templateId, stem, userAns, correctAns, diag, scratchImg, createdDay, lastReviewDay, nextDueDay, reasonTag }]
    history: [],          // [{ time, label, score, stars }]
    activeRun: null,      // { runId, mode:'unit'|'checkup'|'wrong_drill'|'cross'|'mock', unitId, tier, title, questions, qIdx, answers, uncertain, scratches, aiReviews, submitted, score, earnedStars, weakKps, wrongDetails, activeKp, postBank, postAnswers, kpChecked, timedSec, remainingSec }
    lastSubmittedRun: null,
    pendingAi: null       // { qid, work, finalNumber, reason } 等待孩子确认后再填入
  };

  let cloudSyncEnabled = false;
  let cloudPushTimer = null;

  function todayDay() { return Math.floor(Date.now() / 86400000); }

  function normalizeState(raw) {
    const merged = { ...state, ...(raw || {}) };
    if (!UNIT_ORDER.includes(merged.unitId)) merged.unitId = 'U1';
    if (!merged.kpStats) merged.kpStats = {};
    if (!merged.wrongBook) merged.wrongBook = [];
    if (!merged.history) merged.history = [];
    if (!merged.awardedPapers) merged.awardedPapers = [];
    if (!merged.repeatUnitStars) merged.repeatUnitStars = {};
    if (!merged.updatedAt) merged.updatedAt = 0;
    return merged;
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    state = normalizeState(saved);
  } catch (_) {}

  function pushCloudStateSoon() {
    if (!cloudSyncEnabled) return;
    clearTimeout(cloudPushTimer);
    cloudPushTimer = setTimeout(() => {
      fetch('/api/state', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ state })
      }).catch(() => {});
    }, 350);
  }

  function saveState(skipCloud = false) {
    if (!skipCloud) state.updatedAt = Date.now();
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {}
    if (!skipCloud) pushCloudStateSoon();
  }

  function hasMeaningfulProgress(s) {
    return Boolean(
      (s.stars || 0) > 0 ||
      (s.wrongBook && s.wrongBook.length > 0) ||
      (s.history && s.history.length > 0) ||
      (s.kpStats && Object.keys(s.kpStats).length > 0)
    );
  }

  async function pullCloudState(isInit = false) {
    if (!location.protocol.startsWith('http')) return;
    try {
      const res = await fetch('/api/state', { cache: 'no-store' });
      if (!res.ok) return;
      const data = await res.json();
      if (!data || !data.ok) return;
      cloudSyncEnabled = true;

      const cloudState = data.state;
      if (cloudState && (cloudState.updatedAt || 0) > (state.updatedAt || 0)) {
        // 如果孩子正在答题中，不在后台轮询时打断，等首次进入或提交后同步
        if (!isInit && state.activeRun && !state.activeRun.submitted) return;
        state = normalizeState(cloudState);
        saveState(true);
        updateTopBarPills();
        renderPhaseView();
        if (isInit) showToast('☁️ 已从云端同步最新错题与进度');
      } else if (isInit && !cloudState && hasMeaningfulProgress(state)) {
        state.updatedAt = state.updatedAt || Date.now();
        saveState(true);
        await fetch('/api/state', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ state })
        });
      }
    } catch (_) {}
  }

  window.__getAppState = () => ({ state });

  // ==================== HELPERS ====================
  function curUnit() { return window.MATH5A.UNITS[state.unitId]; }
  function findKpMeta(kpId) {
    for (const uid of UNIT_ORDER) {
      const u = window.MATH5A.UNITS[uid];
      const f = u && u.kps.find(k => k.id === kpId);
      if (f) return { ...f, unitId: uid, unitNum: u.num, unitTitle: u.title };
    }
    return { id: kpId, name: kpId, unitId: 'U1', unitNum: '第一单元', formula: '', pitfall: '', video: null };
  }
  function getDaysLeft() {
    const t = Date.parse(state.examDate + 'T00:00:00');
    if (Number.isNaN(t)) return 35;
    return Math.max(0, Math.ceil((t - Date.now()) / 86400000));
  }
  function getRankInfo(stars) {
    if (stars >= 60) return { title: '👑 五上数学王者', next: null, base: 60 };
    if (stars >= 35) return { title: '🏆 冲刺先锋', next: 60, base: 35 };
    if (stars >= 15) return { title: '🧮 消错魔法师', next: 35, base: 15 };
    if (stars >= 5) return { title: '📐 解题小能手', next: 15, base: 5 };
    return { title: '🌱 数学萌新', next: 5, base: 0 };
  }
  window.showToast = function (msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2800);
  };
  function formatNow() {
    const d = new Date(), p = n => String(n).padStart(2, '0');
    return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  function updateTopBarPills() {
    const r = getRankInfo(state.stars);
    document.getElementById('star-pill-btn').textContent = `⭐ ${state.stars} 颗星 · ${r.title.replace(/^[^\s]+\s/, '')}`;
    document.getElementById('wb-pill-btn').textContent = `📕 错题本 (${state.wrongBook.length})`;
    const pBtn = document.getElementById('phase-toggle-btn');
    pBtn.textContent = state.phase === 'p1' ? `🚀 阶段二：期末冲刺 (剩${getDaysLeft()}天)` : '📘 返回阶段一：逐单元摸底';
    pBtn.classList.toggle('active', state.phase === 'p2');
    const cfg = getDsCfg();
    const parBtn = document.getElementById('parent-cfg-btn');
    parBtn.classList.toggle('cfg-on', Boolean(cfg.key));
    parBtn.textContent = cfg.key ? '📊 家长学情(AI就绪)' : '📊 家长学情';
  }

  // ==================== DEEPSEEK CONFIG & CONFIRM-FIRST VISION ====================
  const DEFAULT_DS_CFG = { key: '', model: 'deepseek-flash', endpoint: 'https://api.deepseek.com/chat/completions' };
  function getDsCfg() {
    try { return { ...DEFAULT_DS_CFG, ...JSON.parse(localStorage.getItem(DS_CFG_KEY) || '{}') }; }
    catch (_) { return { ...DEFAULT_DS_CFG }; }
  }
  window.saveParentConfig = function () {
    const cfg = {
      key: document.getElementById('ds-key-input').value.trim(),
      model: document.getElementById('ds-model-input').value.trim() || 'deepseek-flash',
      endpoint: document.getElementById('ds-endpoint-input').value.trim() || DEFAULT_DS_CFG.endpoint
    };
    const ed = document.getElementById('exam-date-input').value.trim();
    if (ed) state.examDate = ed;
    localStorage.setItem(DS_CFG_KEY, JSON.stringify(cfg));
    saveState();
    updateTopBarPills();
    const m = document.getElementById('parent-test-msg');
    m.className = 'test-msg show ok'; m.textContent = '✅ 设置已保存到本机浏览器！';
  };
  window.testParentConfig = async function () {
    const key = document.getElementById('ds-key-input').value.trim();
    const model = document.getElementById('ds-model-input').value.trim() || 'deepseek-flash';
    const endpoint = document.getElementById('ds-endpoint-input').value.trim() || DEFAULT_DS_CFG.endpoint;
    const m = document.getElementById('parent-test-msg');
    if (!key) { m.className = 'test-msg show err'; m.textContent = '请先粘贴 DeepSeek API Key'; return; }
    m.className = 'test-msg show'; m.style.background = '#EFF6FF'; m.style.color = '#1E40AF'; m.textContent = '正在测试连通性...';
    try {
      const resp = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
        body: JSON.stringify({ model, messages: [{ role: 'user', content: '回复OK' }], max_tokens: 16 })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      m.className = 'test-msg show ok'; m.textContent = `✅ 连接成功！模型 ${model} 可正常调用。`;
    } catch (e) { m.className = 'test-msg show err'; m.textContent = '❌ 连接失败：' + e.message; }
  };

  // ==================== PARENT 1-PAGE DASHBOARD + BACKUP ====================
  window.openParentModal = function () {
    closeNumpad();
    const allKps = window.MATH5A.SPRINT.getAllKps();
    const okCnt = allKps.filter(k => state.kpStats[k.id] && state.kpStats[k.id].status === 'ok').length;
    const weakCnt = allKps.filter(k => state.kpStats[k.id] && state.kpStats[k.id].status === 'weak').length;
    const escalatedKps = allKps.filter(k => state.kpStats[k.id] && state.kpStats[k.id].needsParent);
    const escalatedHtml = escalatedKps.length === 0 ? '' : `
      <div style="background:#FEF2F2;border:1.5px solid #FCA5A5;border-radius:14px;padding:12px;margin-bottom:12px;">
        <strong style="font-size:13.5px;color:#B91C1C;">🚨 连续同因做错 3 次，已暂停自动出题（需家长讲透后解锁）</strong>
        <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
          ${escalatedKps.map(k => {
            const st = state.kpStats[k.id] || {};
            const cause = (st.streak && st.streak.cause) || '反复出错';
            return `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;background:#fff;padding:8px 10px;border-radius:10px;border:1px solid #FECACA;">
              <div style="font-size:12.5px;"><b>${k.id} ${k.name}</b><div style="color:#B91C1C;">卡点：${cause}</div></div>
              <button class="primary-btn" style="padding:6px 10px;font-size:12px;white-space:nowrap;" onclick="unlockParentKp('${k.id}')">🔓 已讲透解锁</button>
            </div>`;
          }).join('')}
        </div>
      </div>`;
    const hmHtml = allKps.map(k => {
      const st = state.kpStats[k.id];
      const vMeta = getKpVisualMeta(k.id);
      const status = st ? st.status : 'untested';
      const cls = status === 'ok' ? 'ok' : status === 'weak' ? 'weak' : status === 'fixing' ? 'fixing' : '';
      const rate = st && st.attempts > 0 ? `${st.correct}/${st.attempts}对` : '';
      return `<div class="hm-cell ${cls}"><div>${k.unitNum.replace('第', '').replace('单元', '')}·${k.name}</div><div style="font-size:11px;margin-top:2px;opacity:0.85;">${vMeta.tabLabel} ${rate}</div></div>`;
    }).join('');

    const recentWrongsHtml = state.wrongBook.length === 0
      ? '<div style="font-size:13px;color:var(--muted);padding:10px;">目前活错题本已清空！</div>'
      : state.wrongBook.slice(0, 6).map(w => `
        <div class="wrong-card">
          <div style="font-weight:800;font-size:13px;">[${w.reasonTag}] ${w.stem}</div>
          <div style="font-size:12px;margin-top:3px;">填答：<span style="color:#DC2626;">${w.userAns}</span> ｜ 正确：<span style="color:#16A34A;">${w.correctAns}</span></div>
          ${w.scratchImg ? `<img class="ink-thumb" src="${w.scratchImg}" alt="草稿笔迹">` : ''}
        </div>
      `).join('');

    const cfg = getDsCfg();
    document.getElementById('parent-modal-body').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
        <h3 style="margin:0;">📊 家长学情一页看板 & 档案备份</h3>
        <button class="secondary-btn" style="padding:7px 12px;" onclick="closeParentModal()">关闭</button>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
        <span class="tag ok">✅ 已掌握 ${okCnt} / ${allKps.length} 考点</span>
        <span class="tag err">⚠️ 薄弱 ${weakCnt} 考点</span>
        <span class="tag warn">📕 活错题本待消 ${state.wrongBook.length} 题</span>
        <span class="tag blue">📅 距期末剩 ${getDaysLeft()} 天</span>
      </div>
      ${escalatedHtml}
      <strong style="font-size:14px;">🗺️ 全册 ${allKps.length} 考点掌握热力图</strong>
      <div class="heatmap-grid">${hmHtml}</div>

      <strong style="font-size:14px;">📕 近期错题与手写草稿回看（最新 6 题）</strong>
      <div style="margin-bottom:14px;">${recentWrongsHtml}</div>

      <div style="background:#F8FAFC;border:1.5px solid #CBD5E1;border-radius:14px;padding:12px;margin-bottom:14px;">
        <strong style="font-size:13.5px;">💾 学情数据防丢失备份（周末练完建议导出留存）</strong>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
          <button class="primary-btn" style="padding:8px 14px;font-size:13px;" onclick="exportBackupJson()">⬇️ 导出学情档案 (.json)</button>
          <label class="secondary-btn" style="padding:8px 14px;font-size:13px;cursor:pointer;">
            ⬆️ 导入恢复档案
            <input type="file" accept=".json" style="display:none;" onchange="importBackupJson(event)">
          </label>
        </div>
      </div>

      <details>
        <summary style="cursor:pointer;font-weight:800;font-size:13.5px;color:#334155;">⚙️ 期末日期、DeepSeek Key 与试玩控制</summary>
        <div style="margin-top:10px;">
          <div class="field-group"><label>期末考试日期</label><input type="date" id="exam-date-input" value="${state.examDate}"></div>
          <div class="field-group"><label>DeepSeek API Key（仅存本机）</label><input type="password" id="ds-key-input" value="${cfg.key || ''}" placeholder="sk-xxxxxxxxxxxxxxxx"></div>
          <div class="field-group"><label>视觉模型名</label><input type="text" id="ds-model-input" value="${cfg.model || 'deepseek-flash'}"></div>
          <div class="field-group"><label>API 地址</label><input type="text" id="ds-endpoint-input" value="${cfg.endpoint || DEFAULT_DS_CFG.endpoint}"></div>
          <div class="test-msg" id="parent-test-msg"></div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <button class="primary-btn" style="padding:8px 14px;font-size:13px;" onclick="saveParentConfig()">💾 保存配置</button>
            <button class="secondary-btn" style="padding:8px 12px;font-size:13px;" onclick="testParentConfig()">🔌 测试连通</button>
            <button class="secondary-btn" style="padding:8px 12px;font-size:13px;background:#FEF3C7;color:#92400E;" onclick="closeParentModal();fillDemoErrors()">⚡ 模拟80分进错题本</button>
            <button class="secondary-btn" style="padding:8px 12px;font-size:13px;color:var(--err);" onclick="resetAllData()">🗑️ 清空重来</button>
          </div>
        </div>
      </details>
    `;
    document.getElementById('parent-modal').classList.add('open');
  };
  window.closeParentModal = function () { document.getElementById('parent-modal').classList.remove('open'); };
  window.unlockParentKp = function (kpId) {
    const st = state.kpStats[kpId];
    if (st) {
      st.needsParent = false;
      st.streak = { cause: null, count: 0 };
      st.status = 'fixing';
      saveState();
    }
    window.openParentModal();
    if (state.phase === 'p2') renderSprintCenter();
    window.showToast(`🔓 已解锁 ${kpId}，恢复自动出题巩固！`);
  };

  window.exportBackupJson = function () {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `math5a_backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    window.showToast('✅ 学情档案已导出下载！');
  };
  window.importBackupJson = function (ev) {
    const f = ev.target.files && ev.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !parsed.kpStats) throw new Error('文件格式不对');
        state = { ...state, ...parsed };
        saveState();
        updateTopBarPills();
        renderPhaseView();
        closeParentModal();
        window.showToast('✅ 已成功恢复全部学情与错题本！');
      } catch (e) { window.showToast('❌ 导入失败：' + e.message); }
    };
    reader.readAsText(f);
  };
  window.resetAllData = function () {
    if (!confirm('确定清空全部学习档案、活错题本和星星吗？')) return;
    state = { phase: 'p1', unitId: 'U1', tier: 'standard', examDate: state.examDate, stars: 0, repeatUnitStars: {}, awardedPapers: [], kpStats: {}, wrongBook: [], history: [], activeRun: null, lastSubmittedRun: null, pendingAi: null };
    saveState();
    updateTopBarPills();
    closeParentModal();
    renderPhaseView();
    window.showToast('已全部重置');
  };

  // ==================== WRONG BOOK MODAL & HONOR MODAL ====================
  window.toggleWrongCard = function (idx) {
    const card = document.getElementById('wb-card-' + idx);
    const hint = document.getElementById('wb-hint-' + idx);
    if (!card) return;
    const isOpen = card.classList.toggle('open');
    if (hint) hint.textContent = isOpen ? '收起分析 ▴' : '点击看错因与怎么改 ▾';
  };

  window.practiceSingleWrong = function (wrongId) {
    const wb = state.wrongBook.find(w => w.id === wrongId);
    if (!wb) return;
    const u = window.MATH5A.UNITS[wb.unitId] || window.MATH5A.UNITS[findKpMeta(wb.kp).unitId];
    if (!u) return;
    const qs = [];
    const q1 = u.generateByTemplate(wb.templateId, 'standard');
    q1.id = 'Q1';
    q1.fromWrongId = wb.id;
    q1.section = `📕 错题专项 · ${u.num}`;
    qs.push(q1);
    const kpList = (u.kpTemplates && u.kpTemplates[wb.kp]) || [wb.templateId];
    for (let i = 0; i < 2; i++) {
      const tid = kpList[(i + 1) % kpList.length] || wb.templateId;
      const q = u.generateByTemplate(tid, 'standard');
      q.id = 'Q' + (qs.length + 1);
      q.section = `🔄 同考点变式 · ${u.num}`;
      qs.push(q);
    }
    closeWrongBookModal();
    state.phase = 'p2';
    updateTopBarPills();
    initRun('wrong_drill', 'SPRINT', 'standard', `📕 单题错因专项重练 · ${findKpMeta(wb.kp).name}（3题）`, qs, 0);
    window.showToast('🔄 已为你生成 3 道换数变式题，立刻练透它！');
  };

  window.openWrongBookModal = function () {
    closeNumpad();
    const nowDay = todayDay();
    const listHtml = state.wrongBook.length === 0
      ? '<div style="text-align:center;padding:24px;color:var(--muted);">🎉 活错题本空空如也！保持好状态去冲刺模拟考吧！</div>'
      : state.wrongBook.map((w, idx) => {
        const meta = findKpMeta(w.kp);
        const due = nowDay >= w.nextDueDay;
        const passes = w.passes || 0;
        const badge = (passes >= 1 && !due)
          ? `<span class="tag warn">🔧 已巩固 ${passes}/${PASSES_TO_GRADUATE} · 待隔天复查</span>`
          : (due ? '<span class="tag err">🔥 已到期可复练消错 (+2⭐)</span>' : '<span class="tag blue">⏳ 待隔天复查</span>');
        const reasonText = w.reasonTag === '不确定(防假会)'
          ? '虽然结果做对了，但当时标记了「不确定」，说明思路还不够稳。'
          : (w.reasonTag || '做错');
        const microBtn = `<button class="mini-btn" style="padding:7px 12px;" onclick="closeWrongBookModal();openDirectKpMicro('${w.kp}')">🎬 看考点精讲 + 3题巩固</button>`;
        const videoBtn = meta.video
          ? `<a class="video-ext-link" href="https://www.bilibili.com/video/${meta.video.bvid}" target="_blank" rel="noopener">原页参考 ↗</a>`
          : '';
        return `<div class="wb-card" id="wb-card-${idx}">
          <button type="button" class="wb-card-head" onclick="toggleWrongCard(${idx})">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
              <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
                <span class="tag err">第 ${idx + 1} 题</span>
                <span class="tag">${meta.unitNum} · ${meta.name}</span>
              </div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                ${badge}
                <span class="wb-toggle-hint" id="wb-hint-${idx}">点击看错因与怎么改 ▾</span>
              </div>
            </div>
            <div style="font-weight:800;font-size:13.5px;margin-top:7px;color:var(--ink);">${w.stem}</div>
            <div style="font-size:12.5px;margin-top:5px;color:#334155;">之前填答：<b style="color:#DC2626;">${w.userAns}</b> ｜ 正确：<b style="color:#16A34A;">${w.correctAns}</b>（${w.reasonTag}）</div>
          </button>
          <div class="wb-card-detail">
            <div class="review-analysis-box">
              <div>🔍 <strong>错在哪了：</strong>${reasonText}</div>
              <div>💡 <strong>怎么改 / 解析：</strong>${w.diag || '请对照下方核心公式重新核对计算步骤。'}</div>
              ${meta.formula ? `<div>📌 <strong>核心公式：</strong>${meta.formula}</div>` : ''}
              ${meta.pitfall ? `<div>🚨 <strong>易错提醒：</strong>${meta.pitfall}</div>` : ''}
            </div>
            ${w.scratchImg ? `<div style="margin-top:10px;"><div style="font-size:12px;font-weight:800;color:#475569;">✏️ 当时的手写演草纸：</div><img class="ink-thumb" src="${w.scratchImg}" alt="手写草稿"></div>` : ''}
            <div class="wb-actions">
              <button class="mini-btn primary" style="padding:7px 13px;" onclick="practiceSingleWrong('${w.id}')">🔄 换数重练这道题（3题专项）</button>
              ${microBtn}
              ${videoBtn}
            </div>
          </div>
        </div>`;
      }).join('');

    document.getElementById('wb-modal-body').innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
        <h3 style="margin:0;">📕 活错题本（共 ${state.wrongBook.length} 题）</h3>
        <button class="secondary-btn" style="padding:7px 12px;" onclick="closeWrongBookModal()">关闭</button>
      </div>
      <p style="margin:0 0 12px;font-size:13px;color:var(--muted);">
        点击任意一道错题，即可查看<b>错在哪了、怎么改、核心公式与手写草稿</b>；重练时自动换新数字，跨次做对 2 次正式移出并奖 <b>+2⭐</b>！
      </p>
      ${state.wrongBook.length > 0 ? `<button class="green-btn" style="width:100%;margin-bottom:12px;" onclick="closeWrongBookModal();startSprintRun('wrong_drill')">🔥 立刻换数重练错题本（最多12题）</button>` : ''}
      <div>${listHtml}</div>
    `;
    document.getElementById('wb-modal').classList.add('open');
  };
  window.closeWrongBookModal = function () { document.getElementById('wb-modal').classList.remove('open'); };

  window.openHonorModal = function () {
    closeNumpad();
    const r = getRankInfo(state.stars);
    const pct = r.next ? Math.min(100, Math.round(((state.stars - r.base) / (r.next - r.base)) * 100)) : 100;
    const histHtml = state.history.length === 0
      ? '<div style="text-align:center;color:var(--muted);padding:12px;font-size:13px;">还没有交卷记录，快去做一套诊断赢第一颗星吧！</div>'
      : state.history.slice(0, 12).map(h => `
        <div class="hist-row">
          <div><strong>${h.label}</strong> <span style="color:var(--muted);font-size:12px;">${h.time}</span></div>
          <div><b>${h.score}分</b> &nbsp; <span class="tag gold">${h.stars > 0 ? `+${h.stars}⭐` : '继续加油'}</span></div>
        </div>
      `).join('');
    document.getElementById('honor-modal-body').innerHTML = `
      <h3 style="margin:0 0 10px;">🏆 星星荣誉本（倾斜奖励“补短板”）</h3>
      <div class="honor-hero">
        <div style="font-size:32px;font-weight:900;color:#B45309;">⭐ ${state.stars} 颗星</div>
        <div style="font-size:16px;font-weight:800;color:#78350F;margin-top:2px;">当前称号：${r.title}</div>
        <div class="honor-bar-bg"><div class="honor-bar-fill" style="width:${pct}%"></div></div>
        <div style="font-size:12.5px;font-weight:700;color:#92400E;">${r.next ? `再攒 ${r.next - state.stars} 颗星升级！` : '🎉 已解锁全册最高称号！'}</div>
      </div>
      <table class="rule-table">
        <tr><th>行为</th><th>星星奖励（越补短板越划算）</th></tr>
        <tr><td>📕 隔天复查消灭 1 道错题本旧题</td><td><b>+2 ⭐</b> / 题（不设上限）</td></tr>
        <tr><td>🎬 微闭环攻克短板点亮 ✅ 已掌握</td><td><b>+2 🌟</b> 攻克短板星</td></tr>
        <tr><td>🩺 期末冲刺卷 / 模拟考 80 分以上</td><td><b>+2 ～ +4 ⭐</b></td></tr>
        <tr><td>🔁 已全绿单元重复刷卷</td><td>每单元封顶仅 <b>+1 ⭐</b>（鼓励去啃薄弱点）</td></tr>
      </table>
      <strong style="font-size:14px;">📜 最近记录</strong>
      <div style="margin-top:8px;">${histHtml}</div>
      <div style="text-align:right;margin-top:12px;"><button class="primary-btn" style="padding:10px 22px;" onclick="closeHonorModal()">继续冲刺！</button></div>
    `;
    document.getElementById('honor-modal').classList.add('open');
  };
  window.closeHonorModal = function () { document.getElementById('honor-modal').classList.remove('open'); };

  // ==================== PHASE 1 & PHASE 2 VIEWS ====================
  window.togglePhase = function () {
    closeNumpad();
    clearTimer();
    state.phase = state.phase === 'p1' ? 'p2' : 'p1';
    state.activeRun = null;
    saveState();
    updateTopBarPills();
    renderPhaseView();
  };

  window.backToHub = function () {
    clearTimer();
    renderPhaseView();
  };

  function renderPhaseView() {
    const isP1 = state.phase === 'p1';
    document.getElementById('phase-1-wrap').style.display = isP1 ? 'block' : 'none';
    document.getElementById('phase-2-wrap').style.display = isP1 ? 'none' : 'block';
    document.getElementById('stage-2').classList.remove('active');
    document.getElementById('stage-3').classList.remove('active');
    if (isP1) {
      renderUnitStrip();
      renderStage1();
      jumpStage(1);
    } else {
      renderSprintCenter();
    }
  }

  function renderUnitStrip() {
    document.getElementById('unit-strip').innerHTML = UNIT_ORDER.map(uid => {
      const u = window.MATH5A.UNITS[uid];
      const okCnt = u.kps.filter(k => state.kpStats[k.id] && state.kpStats[k.id].status === 'ok').length;
      const isMastered = okCnt >= u.kps.length;
      return `<button class="unit-chip ${uid === state.unitId ? 'active' : ''} ${isMastered ? 'mastered' : ''}" onclick="switchUnit('${uid}')">
        <span>${u.shortTitle}</span>
        <span class="u-prog">${isMastered ? '✅通关' : `${okCnt}/${u.kps.length}`}</span>
      </button>`;
    }).join('');
  }

  window.switchUnit = function (uid) {
    closeNumpad();
    clearTimer();
    state.phase = 'p1';
    state.unitId = uid;
    state.activeRun = null;
    saveState();
    updateTopBarPills();
    renderPhaseView();
    window.showToast(`📘 已切换：${curUnit().num}《${curUnit().title}》`);
  };

  function renderTodayTasksHTML() {
    if (!window.MATH5A.SPRINT || !window.MATH5A.SPRINT.buildTodayTasks) return '';
    const tasks = window.MATH5A.SPRINT.buildTodayTasks(state.wrongBook, state.kpStats);
    if (!tasks.length) return '';
    const rows = tasks.map(t => `
      <div class="today-task-item">
        <div class="today-task-item-left">
          <div class="today-task-title"><span class="tag ${t.badgeCls}">${t.badge}</span><span>${t.title}</span></div>
          <div class="today-task-sub">${t.sub}</div>
        </div>
        <button class="primary-btn" style="padding:8px 14px;font-size:13px;white-space:nowrap;" onclick="${t.action}">${t.btnText}</button>
      </div>
    `).join('');
    return `
      <section class="today-task-card" id="today-task-card">
        <div class="today-task-head">
          <strong style="font-size:15.5px;color:#0369A1;">🗓️ 今日推荐复习任务（不用纠结，按顺序点就行）</strong>
          <span class="tag blue">共 ${tasks.length} 项建议 · 也可自由选下方单元</span>
        </div>
        <div class="today-task-list">${rows}</div>
      </section>
    `;
  }

  window.openDirectKpMicro = function (kpId) {
    closeNumpad();
    clearTimer();
    const meta = findKpMeta(kpId);
    state.unitId = meta.unitId;
    state.activeRun = {
      runId: `micro_${Date.now().toString(36)}`,
      mode: 'direct_micro',
      unitId: meta.unitId,
      tier: 'standard',
      title: `🎯 考点微课专项巩固 · ${meta.unitNum} ${meta.name}`,
      questions: [],
      qIdx: 0, answers: {}, uncertain: {}, scratches: {}, aiReviews: {},
      submitted: true, score: 0, earnedStars: 0, weakKps: [kpId], wrongDetails: [],
      questionResults: [], reviewIdx: 0, reviewFilter: 'all',
      activeKp: kpId,
      postBank: {}, postAnswers: {}, kpChecked: {}, kpPassed: {}, kpPassOutcome: {}, microScratches: {},
      timedSec: 0, remainingSec: 0
    };
    saveState();
    document.getElementById('phase-1-wrap').style.display = state.phase === 'p1' ? 'block' : 'none';
    document.getElementById('phase-2-wrap').style.display = 'none';
    document.getElementById('stage-1').classList.remove('active');
    document.getElementById('stage-2').classList.remove('active');
    document.getElementById('stage-3').classList.add('active');
    if (state.phase === 'p1') {
      renderUnitStrip();
      [1, 2, 3].forEach(i => document.getElementById('tab-' + i).classList.toggle('active', i === 3));
    }
    renderStage3();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function renderStage1() {
    const u = curUnit();
    const qCntBasic = u.getPaperCount ? u.getPaperCount('basic') : u.generatePaper('basic').questions.length;
    const qCntStd = u.getPaperCount ? u.getPaperCount('standard') : u.generatePaper('standard').questions.length;
    const qCntHard = u.getPaperCount ? u.getPaperCount('hard') : u.generatePaper('hard').questions.length;
    document.getElementById('stage-1').innerHTML = `
      ${renderTodayTasksHTML()}
      ${u.renderWarmup()}
      <div class="start-tier-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong style="font-size:16px;">🚀 开始【${u.num} · ${u.title}】单元诊断（按 ${u.kps.length} 个考点数动态出题）：</strong>
          <span class="tag gold">按考点权重动态抽题 · 每次重抽数字</span>
        </div>
        <div class="tier-grid-3">
          <button class="tier-launch basic" onclick="startUnitRun('${u.id}','basic')">
            <strong style="font-size:15.5px;color:#166534;">🌱 基础诊断（${qCntBasic}题）</strong>
            <span style="font-size:12.5px;color:#475569;">概念过关 + 基础计算，先稳住手感 →</span>
          </button>
          <button class="tier-launch standard" onclick="startUnitRun('${u.id}','standard')">
            <strong style="font-size:15.5px;color:#1E40AF;">🎯 校内标准（${qCntStd}题）</strong>
            <span style="font-size:12.5px;color:#475569;">全考点典型陷阱+应用题，约12分钟 →</span>
          </button>
          <button class="tier-launch hard" onclick="startUnitRun('${u.id}','hard')">
            <strong style="font-size:15.5px;color:#5B21B6;">🚀 拔高拓展（${qCntHard}题）</strong>
            <span style="font-size:12.5px;color:#475569;">含思考题反推、复杂单位与变式 →</span>
          </button>
        </div>
      </div>
    `;
  }

  function getLastSubmittedRun() {
    if (state.activeRun && state.activeRun.submitted) return state.activeRun;
    if (state.lastSubmittedRun && state.lastSubmittedRun.submitted) return state.lastSubmittedRun;
    return null;
  }

  window.openLastReport = function () {
    const last = getLastSubmittedRun();
    if (!last) {
      window.showToast('当前没有可复盘的交卷记录，先做一套卷子吧！');
      return;
    }
    closeNumpad();
    clearTimer();
    state.activeRun = last;
    saveState();
    document.getElementById('phase-1-wrap').style.display = state.phase === 'p1' ? 'block' : 'none';
    document.getElementById('phase-2-wrap').style.display = 'none';
    document.getElementById('stage-1').classList.remove('active');
    document.getElementById('stage-2').classList.remove('active');
    document.getElementById('stage-3').classList.add('active');
    if (state.phase === 'p1') {
      [1, 2, 3].forEach(i => document.getElementById('tab-' + i).classList.toggle('active', i === 3));
    }
    renderStage3();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  function renderSprintCenter() {
    const allKps = window.MATH5A.SPRINT.getAllKps();
    const okCnt = allKps.filter(k => state.kpStats[k.id] && state.kpStats[k.id].status === 'ok').length;
    const weakCnt = allKps.filter(k => state.kpStats[k.id] && state.kpStats[k.id].status === 'weak').length;
    const days = getDaysLeft();
    const lastRun = getLastSubmittedRun();
    const lastResults = lastRun ? getRunQuestionResults(lastRun) : [];
    const lastWrongCnt = lastResults.filter(x => !x.ok).length;
    const lastBannerHtml = lastRun ? `
      <div class="review-shell" style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;border-color:#93C5FD;background:linear-gradient(135deg,#EFF6FF 0%,#F8FAFC 100%);">
        <div>
          <div style="font-size:12.5px;font-weight:800;color:#1D4ED8;">📋 最近一次交卷记录（可随时回看整卷逐题复盘）</div>
          <div style="font-size:15.5px;font-weight:800;margin-top:3px;">${lastRun.title} · <span style="color:#2563EB;">${lastRun.score} 分</span>（共 ${lastResults.length} 题，做错/未填 ${lastWrongCnt} 题）</div>
        </div>
        <button class="primary-btn" style="padding:10px 16px;font-size:14px;" onclick="openLastReport()">🔍 查看上次交卷复盘</button>
      </div>
    ` : '';

    document.getElementById('phase-2-wrap').innerHTML = `
      <div class="sprint-hero">
        <div>
          <div style="font-size:13px;color:#94A3B8;">🎯 阶段二 · 西师大版五上期末冲刺中心（目标：1月中旬期末考）</div>
          <h2 style="margin:4px 0;font-size:24px;">距离期末考还有 <span style="color:#FACC15;">${days}</span> 天 ｜ 已掌握 ${okCnt} / ${allKps.length} 个考点</h2>
          <div style="font-size:13.5px;color:#CBD5E1;">活错题本待消灭：<b>${state.wrongBook.length}</b> 题 ｜ 薄弱红灯考点：<b>${weakCnt}</b> 个</div>
        </div>
        <button class="secondary-btn" style="background:#334155;color:#fff;" onclick="openParentModal()">📊 查看${allKps.length}考点热力图</button>
      </div>
      ${renderTodayTasksHTML()}
      ${lastBannerHtml}

      <div class="sprint-grid">
        <button class="sprint-card" onclick="startSprintRun('checkup')">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="tag blue">第 1 轮摸底</span><span class="tag">${allKps.length}题 · 45分内</span></div>
          <h3>🩺 全册 ${allKps.length} 考点拉通摸底</h3>
          <p>一次拉通第1～7单元全部 ${allKps.length} 个细粒度考点，45分钟内摸清全册短板热力图。</p>
        </button>

        <button class="sprint-card" onclick="startSprintRun('wrong_drill')">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="tag err">第 2 轮短板加权</span><span class="tag gold">+2⭐/两次毕业</span></div>
          <h3>📕 短板加权 + 活错题本</h3>
          <p>自动聚焦薄弱与未掌握考点加权出题，活错题本（${state.wrongBook.length}题）跨次做对2次才毕业。</p>
        </button>

        <button class="sprint-card" onclick="startSprintRun('cross')">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="tag ok">第 3 步</span><span class="tag">10 题</span></div>
          <h3>🧩 跨单元综合压轴</h3>
          <p>专练单单元练不到的综合题：梯形割补、公顷×乘法、阶梯水费反求、重叠问题。</p>
        </button>

        <button class="sprint-card" onclick="startSprintRun('mock')">
          <div style="display:flex;justify-content:space-between;align-items:center;"><span class="tag warn">第 4 步</span><span class="tag">30题 · 45分</span></div>
          <h3>⏱️ 45分钟期末全真模拟考</h3>
          <p>覆盖 7 单元核心并自动代入当前短板，含交卷前「检查一遍」提醒，错题回流错题本。</p>
        </button>
      </div>
    `;
  }

  // ==================== START RUNS ====================
  let timerHandle = null;
  function clearTimer() { if (timerHandle) { clearInterval(timerHandle); timerHandle = null; } }

  function initRun(mode, unitId, tier, title, questions, timedSec = 0) {
    clearTimer();
    state.pendingAi = null;
    state.activeRun = {
      runId: `${mode}_${Date.now().toString(36)}`,
      mode, unitId, tier, title, questions,
      qIdx: 0, answers: {}, uncertain: {}, scratches: {}, aiReviews: {},
      submitted: false, score: 0, earnedStars: 0, weakKps: [], wrongDetails: [],
      questionResults: [], reviewIdx: 0, reviewFilter: 'all',
      activeKp: questions[0] ? questions[0].kp : 'U1-01',
      postBank: {}, postAnswers: {}, kpChecked: {}, kpPassed: {}, kpPassOutcome: {}, microScratches: {},
      timedSec, remainingSec: timedSec
    };
    saveState();
    enterExamWorkspace();
  }

  window.startUnitRun = function (uid, tier) {
    state.phase = 'p1';
    state.unitId = uid;
    state.tier = tier;
    renderUnitStrip();
    const u = window.MATH5A.UNITS[uid];
    const p = u.generatePaper(tier);
    const tierTxt = tier === 'basic' ? '🌱 基础' : tier === 'hard' ? '🚀 拔高' : '🎯 标准';
    initRun('unit', uid, tier, `${u.num}《${u.title}》· ${tierTxt}诊断（${p.questions.length}题）`, p.questions, 0);
  };

  window.startSprintRun = function (mode) {
    state.phase = 'p2';
    const S = window.MATH5A.SPRINT;
    let pack;
    if (mode === 'checkup') pack = S.generateCheckupPaper(state.kpStats);
    else if (mode === 'wrong_drill') pack = S.generateWrongAndWeakPaper(state.wrongBook, state.kpStats);
    else if (mode === 'cross') pack = S.generateCrossPaper();
    else pack = S.generateMockExam(state.kpStats);
    initRun(mode, 'SPRINT', 'standard', pack.title, pack.questions, pack.timedSec || 0);
  };

  window.refreshCurrentPractice = function () {
    const r = state.activeRun;
    if (!r) return;
    if (r.mode === 'unit') startUnitRun(r.unitId, r.tier);
    else startSprintRun(r.mode);
    window.showToast('🔄 已换出一组全新数字的新题！');
  };

  window.toggleTierSwitch = function () {
    const r = state.activeRun;
    if (!r || r.mode !== 'unit') return;
    const next = r.tier === 'basic' ? 'standard' : r.tier === 'standard' ? 'hard' : 'basic';
    startUnitRun(r.unitId, next);
  };

  function enterExamWorkspace() {
    document.getElementById('phase-1-wrap').style.display = state.phase === 'p1' ? 'block' : 'none';
    document.getElementById('phase-2-wrap').style.display = 'none';
    document.getElementById('stage-1').classList.remove('active');
    document.getElementById('stage-3').classList.remove('active');
    document.getElementById('stage-2').classList.add('active');
    if (state.phase === 'p1') {
      [1, 2, 3].forEach(i => document.getElementById('tab-' + i).classList.toggle('active', i === 2));
    }
    const r = state.activeRun;
    const tEl = document.getElementById('exam-timer-tag');
    if (r && r.timedSec > 0) {
      tEl.style.display = 'inline-flex';
      updateTimerUi();
      timerHandle = setInterval(() => {
        if (!state.activeRun || state.activeRun.submitted) { clearTimer(); return; }
        state.activeRun.remainingSec = Math.max(0, state.activeRun.remainingSec - 1);
        updateTimerUi();
        if (state.activeRun.remainingSec === 0) {
          clearTimer();
          window.showToast('⏱️ 模拟考时间到，正在交卷！');
          window.submitCurrentRun(true);
        }
      }, 1000);
    } else {
      tEl.style.display = 'none';
    }
    renderExamQuestion();
    requestAnimationFrame(resizeAndLoadActivePad);
  }
  function updateTimerUi() {
    const s = state.activeRun ? state.activeRun.remainingSec : 0;
    const mm = String(Math.floor(s / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0');
    document.getElementById('exam-timer-tag').textContent = `⏱️ ${mm}:${ss}`;
  }

  window.jumpStage = function (n) {
    closeNumpad();
    if (n === 1) {
      clearTimer();
      document.getElementById('stage-2').classList.remove('active');
      document.getElementById('stage-3').classList.remove('active');
      document.getElementById('stage-1').classList.add('active');
      [1, 2, 3].forEach(i => document.getElementById('tab-' + i).classList.toggle('active', i === 1));
      renderStage1();
    } else if (n === 2) {
      if (!state.activeRun || state.activeRun.mode !== 'unit' || state.activeRun.unitId !== state.unitId) {
        startUnitRun(state.unitId, state.tier);
      } else {
        enterExamWorkspace();
      }
    } else if (n === 3) {
      if (!state.activeRun || !state.activeRun.submitted) {
        window.showToast('请先完成第 ② 步的诊断并交卷！');
        return;
      }
      document.getElementById('stage-1').classList.remove('active');
      document.getElementById('stage-2').classList.remove('active');
      document.getElementById('stage-3').classList.add('active');
      [1, 2, 3].forEach(i => document.getElementById('tab-' + i).classList.toggle('active', i === 3));
      renderStage3();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== NUMPAD & SCRATCHPAD ====================
  let padTarget = null;
  window.openNumpad = function (targetObj, labelText) {
    padTarget = targetObj;
    document.getElementById('numpad-target-label').textContent = labelText;
    document.getElementById('numpad-preview').textContent = getPadVal() || '_';
    document.getElementById('numpad-dock').classList.add('open');
    document.querySelectorAll('.num-slot').forEach(el => el.classList.remove('active'));
    const activeEl = document.getElementById(targetObj.elId);
    if (activeEl) activeEl.classList.add('active');
  };
  window.closeNumpad = function () {
    document.getElementById('numpad-dock').classList.remove('open');
    document.querySelectorAll('.num-slot').forEach(el => el.classList.remove('active'));
    padTarget = null;
  };
  function getPadVal() {
    if (!padTarget || !state.activeRun) return '';
    const store = padTarget.scope === 'pre' ? state.activeRun.answers : state.activeRun.postAnswers;
    if (padTarget.stepKey) return (store[padTarget.qid] && store[padTarget.qid][padTarget.stepKey]) || '';
    return store[padTarget.qid] || '';
  }
  function setPadVal(v) {
    if (!padTarget || !state.activeRun) return;
    const store = padTarget.scope === 'pre' ? state.activeRun.answers : state.activeRun.postAnswers;
    if (padTarget.stepKey) {
      if (!store[padTarget.qid]) store[padTarget.qid] = {};
      store[padTarget.qid][padTarget.stepKey] = v;
    } else store[padTarget.qid] = v;
    saveState();
    const el = document.getElementById(padTarget.elId);
    if (el) { el.textContent = v || '点此填数字'; el.classList.toggle('empty', !v); }
    document.getElementById('numpad-preview').textContent = v || '_';
    if (padTarget.scope === 'pre') renderExamMeta();
  }
  window.pressKey = function (k) {
    if (!padTarget) return;
    let cur = String(getPadVal());
    if (k === 'clear') cur = '';
    else if (k === 'back') cur = cur.slice(0, -1);
    else if (k === '.') { if (!cur.includes('.')) cur = cur ? cur + '.' : '0.'; }
    else if (cur.length < 10) cur += k;
    setPadVal(cur);
  };

  const padCanvas = document.getElementById('active-pad');
  const padWrap = padCanvas.parentElement;
  const padPane = padCanvas.closest('.pad-pane');
  const padCtx = padCanvas.getContext('2d');
  let padState = { drawing: false, pen: 'black', undoStack: [], lastX: 0, lastY: 0 };
  function resizeAndLoadActivePad() {
    const r = state.activeRun; if (!r) return;
    const q = r.questions[r.qIdx];
    const rect = padWrap.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width)), h = Math.max(220, Math.floor(rect.height));
    if (padCanvas.width !== w || padCanvas.height !== h) { padCanvas.width = w; padCanvas.height = h; }
    padCtx.clearRect(0, 0, w, h); padState.undoStack = [];
    const saved = r.scratches[q.id];
    if (saved) { const img = new Image(); img.onload = () => padCtx.drawImage(img, 0, 0, w, h); img.src = saved; }
  }
  function saveActivePadSnapshot() {
    const r = state.activeRun; if (!r) return;
    const q = r.questions[r.qIdx];
    const tmp = document.createElement('canvas'); tmp.width = padCanvas.width; tmp.height = padCanvas.height;
    const tctx = tmp.getContext('2d'); tctx.fillStyle = '#FFFFFF'; tctx.fillRect(0, 0, tmp.width, tmp.height); tctx.drawImage(padCanvas, 0, 0);
    r.scratches[q.id] = tmp.toDataURL('image/png');
    saveState();
    document.getElementById('pad-hint-txt').textContent = '已自动留存本题手写稿 ✓';
  }
  window.setPen = function (type) {
    padState.pen = type;
    ['black', 'red', 'eraser'].forEach(t => {
      const btn = document.getElementById('tool-' + t);
      btn.className = 'tool-pill ' + (t === 'red' ? 'red ' : t === 'eraser' ? 'eraser ' : '') + (type === t ? 'active' : '');
    });
  };
  window.undoActivePad = function () {
    const r = state.activeRun; if (!r) return;
    const q = r.questions[r.qIdx];
    if (!padState.undoStack.length) { clearActivePad(); return; }
    padCtx.putImageData(padState.undoStack.pop(), 0, 0);
    saveActivePadSnapshot();
    if (!padState.undoStack.length) delete r.scratches[q.id];
    saveState();
  };
  window.clearActivePad = function () {
    const r = state.activeRun; if (!r) return;
    const q = r.questions[r.qIdx];
    padCtx.clearRect(0, 0, padCanvas.width, padCanvas.height);
    padState.undoStack = []; delete r.scratches[q.id]; saveState();
    document.getElementById('pad-hint-txt').textContent = '笔迹自动留存，错题时可回看';
  };
  function padPos(e) {
    const rect = padCanvas.getBoundingClientRect();
    return { x: (e.clientX - rect.left) * (padCanvas.width / rect.width), y: (e.clientY - rect.top) * (padCanvas.height / rect.height) };
  }
  // 禁止在草稿区域长按/落笔触发系统复制粘贴菜单、文本选择与右键菜单
  ['contextmenu', 'selectstart', 'dragstart'].forEach(ev => {
    padCanvas.addEventListener(ev, (e) => e.preventDefault());
    if (padWrap) padWrap.addEventListener(ev, (e) => e.preventDefault());
    if (padPane) padPane.addEventListener(ev, (e) => e.preventDefault());
  });
  ['touchstart', 'touchmove'].forEach(ev => {
    padCanvas.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
    if (padWrap) padWrap.addEventListener(ev, (e) => e.preventDefault(), { passive: false });
  });

  padCanvas.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.preventDefault(); closeNumpad();
    if (window.getSelection) { try { window.getSelection().removeAllRanges(); } catch (_) {} }
    padCanvas.setPointerCapture(e.pointerId);
    padState.undoStack.push(padCtx.getImageData(0, 0, padCanvas.width, padCanvas.height));
    if (padState.undoStack.length > 20) padState.undoStack.shift();
    padState.drawing = true;
    const p = padPos(e); padState.lastX = p.x; padState.lastY = p.y;
    padCtx.beginPath(); padCtx.arc(p.x, p.y, padState.pen === 'eraser' ? 9 : 1.5, 0, Math.PI * 2);
    if (padState.pen === 'eraser') { padCtx.save(); padCtx.globalCompositeOperation = 'destination-out'; padCtx.fill(); padCtx.restore(); }
    else { padCtx.fillStyle = padState.pen === 'red' ? '#DC2626' : '#0F172A'; padCtx.fill(); }
  });
  padCanvas.addEventListener('pointermove', (e) => {
    if (!padState.drawing) return;
    e.preventDefault();
    const p = padPos(e);
    padCtx.save(); padCtx.lineCap = 'round'; padCtx.lineJoin = 'round';
    if (padState.pen === 'eraser') { padCtx.globalCompositeOperation = 'destination-out'; padCtx.lineWidth = 22; }
    else { padCtx.strokeStyle = padState.pen === 'red' ? '#DC2626' : '#0F172A'; padCtx.lineWidth = padState.pen === 'red' ? 3 : 2.8; }
    padCtx.beginPath(); padCtx.moveTo(padState.lastX, padState.lastY); padCtx.lineTo(p.x, p.y); padCtx.stroke();
    padCtx.restore();
    padState.lastX = p.x; padState.lastY = p.y;
  });
  ['pointerup', 'pointercancel'].forEach(ev => padCanvas.addEventListener(ev, () => {
    if (padState.drawing) { padState.drawing = false; saveActivePadSnapshot(); }
  }));

  // ==================== AI CONFIRM-FIRST VISION ====================
  function isCanvasBlank(canvas) {
    const px = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    for (let i = 3; i < px.length; i += 4) if (px[i] > 20) return false;
    return true;
  }
  function exportActivePadWhite() {
    const tmp = document.createElement('canvas'); tmp.width = padCanvas.width; tmp.height = padCanvas.height;
    const ctx = tmp.getContext('2d'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, tmp.width, tmp.height); ctx.drawImage(padCanvas, 0, 0);
    return tmp.toDataURL('image/jpeg', 0.88);
  }
  function parseVisionJson(rawText) {
    const cleaned = String(rawText || '').replace(/```json\s*/gi, '').replace(/```/g, '').trim();
    const m = cleaned.match(/\{[\s\S]*\}/);
    if (m) { try { return JSON.parse(m[0]); } catch (_) {} }
    const nums = cleaned.match(/-?\d+(?:\.\d+)?/g);
    if (nums && nums.length > 0) return { recognized_work: cleaned.slice(0, 120), final_number: Number(nums[nums.length - 1]), reason: '' };
    return null;
  }
  window.recognizeActivePad = async function () {
    const cfg = getDsCfg();
    const box = document.getElementById('ai-status-box');
    const r = state.activeRun; if (!r) return;
    const q = r.questions[r.qIdx];
    if (!cfg.key) { box.className = 'ai-status show err'; box.textContent = '尚未填入 DeepSeek Key，请点右上角「📊 家长学情」配置（离线可用数字键盘）。'; return; }
    if (isCanvasBlank(padCanvas)) { box.className = 'ai-status show err'; box.textContent = '演草纸还是空的，先写算式再识图！'; return; }
    const btn = document.getElementById('ai-solve-btn'); btn.disabled = true;
    box.className = 'ai-status show wait'; box.textContent = `🤖 正在调用 ${cfg.model} 识别手写算式...`;
    try {
      const prompt = `你是小学五年级数学阅卷助手。题目：「${q.stem}」（标准答案：${q.answer}）。请识别图片中孩子手写的算式和最终结果，只输出JSON：{"recognized_work":"算式文本","final_number":数字或null,"reason":"若过程或结果有错用1句温柔的话指出错在哪步"}`;
      const callApi = async (useJsonFormat) => {
        const body = { model: cfg.model, messages: [{ role: 'user', content: [{ type: 'text', text: prompt }, { type: 'image_url', image_url: { url: exportActivePadWhite() } }] }], max_tokens: 1200, temperature: 0.1 };
        if (useJsonFormat) body.response_format = { type: 'json_object' };
        return fetch(cfg.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + cfg.key }, body: JSON.stringify(body) });
      };
      let resp = await callApi(true);
      if (resp.status === 400) resp = await callApi(false);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      const msg = (data.choices && data.choices[0] && data.choices[0].message) || {};
      const parsed = parseVisionJson((msg.content || '').trim() || (msg.reasoning_content || '').trim());
      if (!parsed) throw new Error('未识别出有效算式');
      r.aiReviews[q.id] = parsed;
      state.pendingAi = { qid: q.id, val: parsed.final_number, work: parsed.recognized_work || '算式', reason: parsed.reason || '' };
      saveState();
      renderAiStatusBox(q);
    } catch (err) {
      box.className = 'ai-status show err';
      box.textContent = '❌ 识别失败：' + err.message;
    } finally { btn.disabled = false; }
  };

  function renderAiStatusBox(q) {
    const box = document.getElementById('ai-status-box');
    const p = state.pendingAi;
    if (p && p.qid === q.id && p.val !== null && p.val !== undefined && !Number.isNaN(Number(p.val))) {
      box.className = 'ai-status show ok';
      box.innerHTML = `
        <div>🤖 识别算式：<code>${p.work}</code> → 结果：<b style="font-size:16px;color:#2563EB;">${p.val}</b>，对吗？</div>
        <div class="ai-confirm-bar">
          <button class="green-btn" style="padding:6px 12px;font-size:12.5px;" onclick="confirmAiFill('${q.id}')">✓ 确认填入答案</button>
          <button class="secondary-btn" style="padding:6px 12px;font-size:12.5px;" onclick="dismissAiFill()">✏️ 我自己改</button>
        </div>
      `;
      return;
    }
    const rev = state.activeRun && state.activeRun.aiReviews[q.id];
    if (rev) {
      box.className = 'ai-status show ok';
      box.innerHTML = `✨ 已留存识别：<code>${rev.recognized_work || ''}</code>`;
    } else { box.className = 'ai-status'; box.textContent = ''; }
  }
  window.confirmAiFill = function (qid) {
    const r = state.activeRun, p = state.pendingAi;
    if (!r || !p || p.qid !== qid) return;
    const q = r.questions.find(x => x.id === qid);
    if (!q) return;
    const val = String(p.val);
    if (q.type === 'number') r.answers[qid] = val;
    else if (q.type === 'steps') { if (!r.answers[qid]) r.answers[qid] = {}; r.answers[qid].final = val; }
    state.pendingAi = null;
    saveState();
    renderExamQuestion();
    window.showToast(`已确认填入 ${val} ✓`);
  };
  window.dismissAiFill = function () {
    state.pendingAi = null;
    const r = state.activeRun;
    if (r) renderAiStatusBox(r.questions[r.qIdx]);
  };

  // ==================== EXAM WORKSPACE RENDERING ====================
  function isQAnswered(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === 'steps') return q.steps.every(st => ans[st.key] !== undefined && String(ans[st.key]).trim() !== '');
    return String(ans).trim() !== '';
  }

  function renderExamMeta() {
    const r = state.activeRun; if (!r) return;
    const qs = r.questions, tot = qs.length;
    const ansCnt = qs.filter(q => isQAnswered(q, r.answers[q.id])).length;
    document.getElementById('exam-tier-tag').textContent = r.title;
    document.getElementById('exam-progress-tag').textContent = `已答 ${ansCnt} / ${tot}`;
    document.getElementById('switch-diff-btn').style.display = r.mode === 'unit' ? 'inline-block' : 'none';
    document.getElementById('q-dots').innerHTML = qs.map((q, idx) => {
      const cls = ['q-dot', idx === r.qIdx ? 'current' : '', r.uncertain[q.id] ? 'uncertain' : isQAnswered(q, r.answers[q.id]) ? 'answered' : ''].filter(Boolean).join(' ');
      return `<button class="${cls}" onclick="jumpQ(${idx})">${idx + 1}</button>`;
    }).join('');
    document.getElementById('exam-center-stat').textContent = `第 ${r.qIdx + 1} / ${tot} 题`;
    document.getElementById('prev-q-btn').disabled = (r.qIdx === 0);
    document.getElementById('next-or-submit-wrap').innerHTML = r.qIdx === tot - 1
      ? `<button class="green-btn" onclick="submitCurrentRun(false)">✅ 交卷生成诊断报告</button>`
      : `<button class="primary-btn" onclick="moveQ(1)">下一题 ➡</button>`;
  }

  function renderExamQuestion() {
    const r = state.activeRun; if (!r) return;
    const q = r.questions[r.qIdx];
    const ans = r.answers[q.id];
    const pane = document.getElementById('q-pane');
    let inputHtml = '';
    if (q.type === 'number') {
      const val = ans || '';
      inputHtml = `<div class="ans-box"><span style="font-weight:800;margin-right:10px;">填写答案：</span>
        <button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}" onclick="openNumpad({scope:'pre',qid:'${q.id}',elId:'slot-${q.id}'}, '第 ${r.qIdx + 1} 题答案')">${val || '点此填数字'}</button>
        <span style="font-weight:800;margin-left:8px;">${q.unit || ''}</span></div>`;
    } else if (q.type === 'steps') {
      const obj = ans || {};
      inputHtml = `<div class="ans-box">${q.steps.map(st => {
        const val = obj[st.key] || '';
        return `<div class="step-row"><span>${st.label}</span>
          <button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}-${st.key}" onclick="openNumpad({scope:'pre',qid:'${q.id}',stepKey:'${st.key}',elId:'slot-${q.id}-${st.key}'}, '${st.label}')">${val || '点此填数字'}</button>
          <span>${st.unit || ''}</span></div>`;
      }).join('')}</div>`;
    } else if (q.type === 'choice') {
      inputHtml = `<div class="ans-box"><div class="choice-grid">${q.options.map(op => `
        <button class="choice-pill ${ans === op.k ? 'selected' : ''}" onclick="pickChoice('${q.id}','${op.k}')">${op.label}</button>`).join('')}</div></div>`;
    }

    const svgHtml = q.svgSpec && window.SVG_BUILDERS[q.svgSpec.kind] ? window.SVG_BUILDERS[q.svgSpec.kind](q.svgSpec) : '';
    const isUnc = Boolean(r.uncertain[q.id]);
    pane.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="tag blue">第 ${r.qIdx + 1} 题 · ${q.section}</span>
        <span class="tag">${findKpMeta(q.kp).name}</span>
      </div>
      <div class="q-stem">${q.stem}</div>
      ${svgHtml ? `<div class="q-svg-box">${svgHtml}</div>` : ''}
      ${inputHtml}
      <div class="uncertain-row">
        <button class="uncertain-btn ${isUnc ? 'on' : ''}" onclick="toggleUncertain('${q.id}')">
          ${isUnc ? '🤔 已标记不确定（交卷进错题本防假会）' : '🤔 我不确定（蒙的也进错题本）'}
        </button>
      </div>
    `;
    renderAiStatusBox(q);
    renderExamMeta();
  }

  window.toggleUncertain = function (qid) {
    const r = state.activeRun; if (!r) return;
    r.uncertain[qid] = !r.uncertain[qid];
    saveState();
    renderExamQuestion();
  };
  window.pickChoice = function (qid, val) {
    closeNumpad();
    state.activeRun.answers[qid] = val;
    saveState();
    renderExamQuestion();
  };
  window.jumpQ = function (idx) {
    closeNumpad();
    const r = state.activeRun; if (!r) return;
    r.qIdx = Math.max(0, Math.min(r.questions.length - 1, idx));
    saveState();
    renderExamQuestion();
    resizeAndLoadActivePad();
  };
  window.moveQ = function (delta) { window.jumpQ(state.activeRun.qIdx + delta); };

  // ==================== GRADING & LIVING WRONG BOOK ====================
  const PASSES_TO_GRADUATE = 2;
  const PARENT_STREAK = 3;
  const MASTERY_WINDOW = 3;

  function diagnoseNumericWrong(q, userRaw, expectedVal) {
    const norm = window.DEC.normalizeInput(userRaw);
    if (Array.isArray(q.mistakes)) {
      const hit = q.mistakes.find(m => {
        const eqDec = window.DEC.checkDecimal(norm, m.value).status === 'correct';
        return eqDec || String(norm) === String(m.value);
      });
      if (hit) return hit.reason;
    }
    const ratio = window.DEC.powerOfTenRatio(norm, expectedVal);
    if (ratio) {
      const absK = Math.abs(ratio);
      const factor = Math.pow(10, absK);
      return ratio > 0
        ? `小数点位置错（比正确答案扩大了 ${factor} 倍，小数点向右多移了 ${absK} 位）`
        : `小数点位置错（比正确答案缩小到 1/${factor}，小数点向左多移了 ${absK} 位）`;
    }
    return '做错';
  }

  function gradeDetail(q, ans) {
    if (!isQAnswered(q, ans)) return { status: 'unanswered', reason: '未作答' };
    if (q.type === 'steps') {
      let hasFormat = false;
      for (const st of q.steps) {
        const res = window.DEC.checkDecimal(ans[st.key], st.expected, st.places !== undefined ? { places: st.places } : {}).status;
        if (res === 'invalid') return { status: 'invalid', reason: `「${st.label}」请输入有效数字` };
        if (res === 'wrong') return { status: 'wrong', reason: diagnoseNumericWrong(q, ans[st.key], st.expected) };
        if (res === 'format') hasFormat = true;
      }
      if (hasFormat) return { status: 'format', reason: '数值对，但保留小数位数不对（注意末尾的 0）' };
      return { status: 'correct' };
    }
    if (q.type === 'number') {
      const res = window.DEC.checkDecimal(ans, q.answer, q.places !== undefined ? { places: q.places } : {}).status;
      if (res === 'invalid') return { status: 'invalid', reason: '请输入有效数字（如 12.5）' };
      if (res === 'format') return { status: 'format', reason: `数值对，但保留小数位数不对（应保留 ${q.places} 位小数）` };
      if (res === 'wrong') return { status: 'wrong', reason: diagnoseNumericWrong(q, ans, q.answer) };
      return { status: 'correct' };
    }
    return String(ans).trim() === String(q.answer).trim()
      ? { status: 'correct' }
      : { status: 'wrong', reason: '选错' };
  }
  window.gradeDetail = gradeDetail;

  function gradeQuestion(q, ans) {
    return gradeDetail(q, ans).status === 'correct';
  }

  const _kpNonChoiceCache = {};
  function kpHasNonChoiceTemplate(kpId) {
    if (_kpNonChoiceCache[kpId] !== undefined) return _kpNonChoiceCache[kpId];
    const meta = findKpMeta(kpId);
    const u = window.MATH5A.UNITS[meta.unitId];
    if (!u || !u.kpTemplates || !u.kpTemplates[kpId]) return false;
    const has = u.kpTemplates[kpId].some(tid => {
      const fn = u.templates && u.templates[tid];
      if (!fn) return false;
      try { return fn('standard').type !== 'choice'; } catch (_) { return false; }
    });
    _kpNonChoiceCache[kpId] = has;
    return has;
  }

  function computeKpStatus(kpId, st) {
    if (st.needsParent) return 'weak';
    const openWrongs = state.wrongBook.filter(w => w.kp === kpId);
    const hist = st.history || [];
    if (openWrongs.length === 0 && hist.length >= MASTERY_WINDOW) {
      const recent = hist.slice(-MASTERY_WINDOW);
      if (recent.every(h => h.ok && !h.unsure)) return 'ok';
    }
    if (openWrongs.length > 0) {
      const allConsolidated = openWrongs.every(w => (w.passes || 0) >= 1);
      return allConsolidated ? 'fixing' : 'weak';
    }
    if (!hist.length) return 'untested';
    const last = hist[hist.length - 1];
    return (last.ok && !last.unsure) ? 'fixing' : 'weak';
  }

  function getKpVisualMeta(kpId) {
    const st = state.kpStats[kpId];
    const openWrongs = state.wrongBook.filter(w => w.kp === kpId);
    const status = st ? st.status : 'untested';
    if (st && st.needsParent) {
      return { tabCls: 'weak', tagCls: 'err', tabLabel: '🔒 待家长', headLabel: '🔒 待家长讲透解锁', pendingReview: false };
    }
    if (status === 'ok') {
      return { tabCls: 'fixed', tagCls: 'ok', tabLabel: '✅ 已掌握', headLabel: '✅ 已掌握', pendingReview: false };
    }
    if (openWrongs.length > 0) {
      const allConsolidated = openWrongs.every(w => (w.passes || 0) >= 1);
      if (allConsolidated) {
        return { tabCls: 'fixing', tagCls: 'warn', tabLabel: '🔧 待隔天复查', headLabel: '🔧 待隔天复查', pendingReview: true };
      }
      return { tabCls: 'weak', tagCls: 'err', tabLabel: '⚠️ 薄弱缺口', headLabel: '⚠️ 薄弱缺口', pendingReview: false };
    }
    if (status === 'weak') {
      return { tabCls: 'weak', tagCls: 'err', tabLabel: '⚠️ 薄弱缺口', headLabel: '⚠️ 薄弱缺口', pendingReview: false };
    }
    if (status === 'fixing') {
      return { tabCls: 'fixing', tagCls: 'blue', tabLabel: '🔧 巩固中', headLabel: '🔧 巩固中', pendingReview: false };
    }
    return { tabCls: '', tagCls: '', tabLabel: '○ 未测', headLabel: '○ 未测', pendingReview: false };
  }

  function formatUserAns(q, ans) {
    if (!isQAnswered(q, ans)) return '未作答';
    if (q.type === 'steps') return q.steps.map(st => `${st.label.split('=')[0].trim()}: ${ans[st.key] || '?'}`).join('，');
    return String(ans);
  }
  function formatCorrectAns(q) {
    if (q.type === 'steps') return q.steps.map(st => `${st.expected}${st.unit || ''}`).join('，');
    return `${q.answer}${q.unit ? ' ' + q.unit : ''}`;
  }

  function addOrUpdateWrongBook(q, userStr, correctStr, scratchImg, reasonTag) {
    const nowDay = todayDay();
    const uid = findKpMeta(q.kp).unitId;
    const exist = state.wrongBook.find(w => w.kp === q.kp && w.templateId === q.templateId);
    if (exist) {
      exist.stem = q.stem; exist.userAns = userStr; exist.correctAns = correctStr;
      exist.diag = q.diag; exist.scratchImg = scratchImg || exist.scratchImg;
      exist.createdDay = nowDay; exist.lastReviewDay = null; exist.nextDueDay = nowDay + 1;
      exist.passes = 0; exist.nonChoicePasses = 0; exist.lastPassRunId = null;
      exist.reasonTag = reasonTag;
      return;
    }
    state.wrongBook.unshift({
      id: `WB_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`,
      unitId: uid, kp: q.kp, templateId: q.templateId,
      stem: q.stem, userAns: userStr, correctAns: correctStr, diag: q.diag,
      scratchImg: scratchImg || null,
      passes: 0, nonChoicePasses: 0, lastPassRunId: null,
      createdDay: nowDay, lastReviewDay: null, nextDueDay: nowDay + 1, reasonTag
    });
  }

  window.submitCurrentRun = function (forceAuto) {
    closeNumpad();
    const r = state.activeRun; if (!r) return;
    const qs = r.questions, tot = qs.length;
    if (!forceAuto) {
      const invalidIdx = qs.findIndex(q => gradeDetail(q, r.answers[q.id]).status === 'invalid');
      if (invalidIdx >= 0) {
        const badQ = qs[invalidIdx];
        const info = gradeDetail(badQ, r.answers[badQ.id]);
        window.jumpQ(invalidIdx);
        window.showToast(`⚠️ 第 ${invalidIdx + 1} 题输入无效：${info.reason}，请修改后再交卷（不扣分）`);
        return;
      }
    }
    const unansCnt = qs.filter(q => !isQAnswered(q, r.answers[q.id])).length;
    if (!forceAuto) {
      if (r.mode === 'mock' && !confirm(`考场检查提醒：还有 ${unansCnt} 题未填写。请确认是否已检查一遍并正式交卷？`)) return;
      if (r.mode !== 'mock' && unansCnt > 0 && !confirm(`还有 ${unansCnt} 题未填（未填会进入错题本），确定交卷吗？`)) return;
    }
    clearTimer();

    const nowDay = todayDay();
    let okCnt = 0, clearedWrongStars = 0, escalatedCount = 0;
    const weakSet = new Set();
    const wrongs = [];
    const questionResults = [];

    qs.forEach((q, idx) => {
      const detail = gradeDetail(q, r.answers[q.id]);
      const ok = detail.status === 'correct';
      const isUnc = Boolean(r.uncertain[q.id]);
      const uStr = formatUserAns(q, r.answers[q.id]);
      const cStr = formatCorrectAns(q);
      const reasonTag = ok ? (isUnc ? '不确定(防假会)' : '答对') : (detail.reason || '做错');
      questionResults.push({
        idx: idx + 1, qid: q.id, kp: q.kp, section: q.section || '', type: q.type,
        stem: q.stem, svgSpec: q.svgSpec || null, options: q.options || null, steps: q.steps || null,
        status: detail.status, ok, uncertain: isUnc,
        userAnsRaw: r.answers[q.id], userStr: uStr, correctStr: cStr,
        reasonTag, diag: q.diag || '',
        scratchImg: r.scratches[q.id] || null,
        aiReview: r.aiReviews[q.id] || null
      });
      const st = state.kpStats[q.kp] || { attempts: 0, correct: 0, status: 'untested', lastSeenDay: nowDay, history: [], streak: { cause: null, count: 0 }, needsParent: false };
      if (!st.history) st.history = [];
      if (!st.streak) st.streak = { cause: null, count: 0 };
      st.attempts += 1;
      st.lastSeenDay = nowDay;
      st.history.push({ ok, unsure: isUnc, type: q.type });
      if (st.history.length > 10) st.history = st.history.slice(-10);

      if (ok && !isUnc) {
        okCnt++;
        st.correct += 1;
        st.streak = { cause: null, count: 0 };
        if (q.fromWrongId) {
          const wIdx = state.wrongBook.findIndex(w => w.id === q.fromWrongId);
          if (wIdx >= 0) {
            const wb = state.wrongBook[wIdx];
            if (wb.lastPassRunId !== r.runId) {
              wb.passes = (wb.passes || 0) + 1;
              if (q.type !== 'choice') wb.nonChoicePasses = (wb.nonChoicePasses || 0) + 1;
              wb.lastPassRunId = r.runId;
              wb.lastReviewDay = nowDay;
              wb.nextDueDay = nowDay + 1;
            }
            const needNonChoice = !kpHasNonChoiceTemplate(q.kp) || q.type !== 'choice' || wb.nonChoicePasses >= 1;
            if (wb.passes >= PASSES_TO_GRADUATE && needNonChoice) {
              state.wrongBook.splice(wIdx, 1);
              clearedWrongStars += 2;
            }
          }
        }
      } else {
        if (ok && isUnc) okCnt++;
        weakSet.add(q.kp);
        if (!ok && detail.status !== 'unanswered' && detail.status !== 'invalid') {
          if (st.streak.cause === reasonTag) st.streak.count += 1;
          else st.streak = { cause: reasonTag, count: 1 };
          if (st.streak.count >= PARENT_STREAK && !st.needsParent) {
            st.needsParent = true;
            escalatedCount++;
          }
        }
        addOrUpdateWrongBook(q, uStr, cStr, r.scratches[q.id] || null, reasonTag);
        wrongs.push({
          idx: idx + 1, qid: q.id, kp: q.kp, stem: q.stem,
          userStr: uStr, correctStr: cStr, diag: q.diag,
          scratchImg: r.scratches[q.id] || null, reasonTag
        });
      }
      st.status = computeKpStatus(q.kp, st);
      state.kpStats[q.kp] = st;
    });

    const finalScore = Math.round((okCnt / tot) * 100);
    r.score = finalScore;
    r.weakKps = [...weakSet];
    r.wrongDetails = wrongs;
    r.questionResults = questionResults;
    r.reviewFilter = 'all';
    const firstWrongIdx = questionResults.findIndex(item => !item.ok);
    const firstUncIdx = questionResults.findIndex(item => item.ok && item.uncertain);
    r.reviewIdx = firstWrongIdx >= 0 ? firstWrongIdx : (firstUncIdx >= 0 ? firstUncIdx : 0);
    r.submitted = true;
    r.activeKp = r.weakKps[0] || (qs[0] && qs[0].kp);
    state.lastSubmittedRun = r;

    // Tilted star award
    let earnedNow = clearedWrongStars;
    if (!state.awardedPapers.includes(r.runId) && finalScore >= 80) {
      state.awardedPapers.push(r.runId);
      if (r.mode === 'unit') {
        const u = window.MATH5A.UNITS[r.unitId];
        const allOk = u.kps.every(k => state.kpStats[k.id] && state.kpStats[k.id].status === 'ok');
        if (allOk) {
          const prevRep = state.repeatUnitStars[r.unitId] || 0;
          if (prevRep < 1) { earnedNow += 1; state.repeatUnitStars[r.unitId] = prevRep + 1; }
        } else {
          earnedNow += (finalScore === 100 ? 3 : finalScore >= 90 ? 2 : 1);
        }
      } else {
        earnedNow += (finalScore === 100 ? 4 : finalScore >= 90 ? 3 : 2);
      }
    }
    r.earnedStars = earnedNow;
    state.stars += earnedNow;
    state.history.unshift({ time: formatNow(), label: r.title, score: finalScore, stars: earnedNow });
    if (state.history.length > 50) state.history.length = 50;
    saveState();

    updateTopBarPills();
    if (state.phase === 'p1') renderUnitStrip();
    document.getElementById('stage-2').classList.remove('active');
    document.getElementById('stage-3').classList.add('active');
    if (state.phase === 'p1') {
      document.getElementById('tab-2').classList.add('done');
      [1, 2, 3].forEach(i => document.getElementById('tab-' + i).classList.toggle('active', i === 3));
    }
    renderStage3();
    if (escalatedCount > 0) window.showToast(`🚨 有 ${escalatedCount} 个考点连续 3 次同因做错，已通知家长区解锁！`);
    else if (earnedNow > 0) window.showToast(`🎉 ${finalScore}分，赢得 +${earnedNow} 颗星星 ⭐！`);
  };

  // ==================== STAGE 3: TARGETED MICRO-LOOP (3 CONSECUTIVE RIGHT) ====================
  function getPostSetForKp(kpId) {
    const r = state.activeRun;
    if (!r.postBank[kpId]) {
      const meta = findKpMeta(kpId);
      r.postBank[kpId] = window.MATH5A.UNITS[meta.unitId].generatePostSet(kpId, 3);
      saveState();
    }
    return r.postBank[kpId];
  }
  window.switchMicroKp = function (kpId) {
    closeNumpad();
    state.activeRun.activeKp = kpId;
    saveState();
    renderStage3();
  };
  window.refreshSingleKpPair = function (kpId) {
    closeNumpad();
    const r = state.activeRun;
    const meta = findKpMeta(kpId);
    r.postBank[kpId] = window.MATH5A.UNITS[meta.unitId].generatePostSet(kpId, 3);
    r.kpChecked[kpId] = false;
    if (r.kpPassOutcome) delete r.kpPassOutcome[kpId];
    r.postBank[kpId].forEach(q => { delete r.postAnswers[q.id]; });
    saveState();
    renderStage3();
    window.showToast('🔄 已换出 3 道全新数字变式题！');
  };
  window.pickMicroChoice = function (qid, val) {
    closeNumpad();
    state.activeRun.postAnswers[qid] = val;
    saveState();
    renderStage3();
  };
  window.checkSingleKpPass = function (kpId) {
    closeNumpad();
    const r = state.activeRun;
    const set3 = getPostSetForKp(kpId);
    r.kpChecked[kpId] = true;
    const allRight = set3.every(q => gradeQuestion(q, r.postAnswers[q.id]));
    let bonus = 0;
    let outcome = 'failed';
    let advancedCount = 0;
    let remainingWrongs = 0;
    if (allRight) {
      const nowDay = todayDay();
      const st = state.kpStats[kpId] || { attempts: 0, correct: 0, status: 'weak', lastSeenDay: nowDay, history: [], streak: { cause: null, count: 0 }, needsParent: false };
      if (!st.history) st.history = [];
      st.attempts += set3.length;
      st.correct += set3.length;
      st.lastSeenDay = nowDay;
      set3.forEach(q => st.history.push({ ok: true, unsure: false, type: q.type }));
      if (st.history.length > 10) st.history = st.history.slice(-10);
      st.streak = { cause: null, count: 0 };
      const prevStatus = st.status;
      const hasNonChoiceInSet = set3.some(q => q.type !== 'choice');
      const needNonChoiceCheck = kpHasNonChoiceTemplate(kpId);

      // 按同一 Run 防重推进该考点在错题本中的 passes
      for (let i = state.wrongBook.length - 1; i >= 0; i--) {
        const wb = state.wrongBook[i];
        if (wb.kp !== kpId) continue;
        if (wb.lastPassRunId !== r.runId) {
          wb.passes = (wb.passes || 0) + 1;
          if (hasNonChoiceInSet) wb.nonChoicePasses = (wb.nonChoicePasses || 0) + 1;
          wb.lastPassRunId = r.runId;
          wb.lastReviewDay = nowDay;
          wb.nextDueDay = nowDay + 1;
          advancedCount++;
        }
        const nonChoiceOk = !needNonChoiceCheck || (wb.nonChoicePasses || 0) >= 1;
        if (wb.passes >= PASSES_TO_GRADUATE && nonChoiceOk) {
          state.wrongBook.splice(i, 1);
        }
      }
      remainingWrongs = state.wrongBook.filter(w => w.kp === kpId).length;
      st.status = computeKpStatus(kpId, st);
      if (prevStatus !== 'ok' && st.status === 'ok') {
        bonus = 2;
        state.stars += bonus;
      }
      state.kpStats[kpId] = st;
      r.kpPassed = r.kpPassed || {};
      r.kpPassed[kpId] = true;
      r.kpPassOutcome = r.kpPassOutcome || {};
      outcome = st.status === 'ok' ? 'mastered' : 'consolidated';
      r.kpPassOutcome[kpId] = outcome;
    }
    saveState();
    updateTopBarPills();
    if (state.phase === 'p1') renderUnitStrip();
    renderStage3();
    if (bonus > 0) window.showToast(`🌟 连续做对 3 题，点亮 ✅ 已掌握并奖励 +${bonus}⭐！`);
    else if (outcome === 'mastered') window.showToast('✅ 3 题全对，继续保持已掌握状态！');
    else if (outcome === 'consolidated') {
      window.showToast(
        advancedCount > 0
          ? `🔧 当场巩固过关（3/3全对）！已记 1 次有效巩固，待隔天复查消错后点亮绿灯 +2⭐`
          : `🔧 本次已当场巩固过关（待隔天复查消错后点亮绿灯 +2⭐）`
      );
    } else window.showToast('有题没对哦，看看红框提示后点「换 3 道新题」再闯关！');
  };

  function buildVideoPlayerHTML(kp) {
    const v = kp.video;
    if (!v) return '';
    const embedSrc = `https://player.bilibili.com/player.html?bvid=${v.bvid}${v.cid ? '&cid=' + v.cid : ''}&page=1&high_quality=1&danmaku=0&as_wide=1&autoplay=0`;
    const biliUrl = `https://www.bilibili.com/video/${v.bvid}`;
    const allKps = (window.MATH5A.SPRINT && window.MATH5A.SPRINT.getAllKps) ? window.MATH5A.SPRINT.getAllKps() : [];
    const sharedKps = allKps.filter(k => k.video && k.video.bvid === v.bvid);
    const isShared = sharedKps.length > 1;
    const sharedTag = isShared ? ' <span class="tag warn">📚 合集精讲参考</span>' : '';
    const sharedNote = isShared
      ? `<div class="video-shared-note">📚 本视频为合集精讲参考，涵盖相近考点：${sharedKps.map(k => k.name).join(' / ')}，建议对照上方核心公式专注收看当前考点内容。</div>`
      : '';
    return `
      <div class="video-box">
        <div class="video-head">
          <div><strong style="font-size:14px;">📺 ${v.title}</strong> <span class="tag blue">⏱️ ${v.duration}</span>${sharedTag}</div>
          <a class="video-ext-link" href="${biliUrl}" target="_blank" rel="noopener" title="如内嵌播放器无法加载，可由家长打开 B 站原页">无法播放？原页 ↗</a>
        </div>
        ${sharedNote}
        <iframe class="bili-frame" src="${embedSrc}" allowfullscreen="allowfullscreen" scrolling="no"></iframe>
      </div>
    `;
  }

  // ==================== STAGE 3 MICRO SCRATCHPAD ====================
  let microPadState = { drawing: false, pen: 'black', undoStack: [], lastX: 0, lastY: 0 };
  function getMicroPadEls() {
    const canvas = document.getElementById('micro-pad');
    if (!canvas) return null;
    return { canvas, wrap: canvas.parentElement, pane: canvas.closest('.micro-pad-pane'), ctx: canvas.getContext('2d') };
  }
  function saveMicroPadSnapshot() {
    const r = state.activeRun; const els = getMicroPadEls();
    if (!r || !els || !r.activeKp) return;
    r.microScratches = r.microScratches || {};
    const tmp = document.createElement('canvas'); tmp.width = els.canvas.width; tmp.height = els.canvas.height;
    const tctx = tmp.getContext('2d'); tctx.fillStyle = '#FFFFFF'; tctx.fillRect(0, 0, tmp.width, tmp.height); tctx.drawImage(els.canvas, 0, 0);
    r.microScratches[r.activeKp] = tmp.toDataURL('image/png');
    saveState();
    const hint = document.getElementById('micro-pad-hint');
    if (hint) hint.textContent = '已自动留存本考点演算稿 ✓';
  }
  window.setMicroPen = function (type) {
    microPadState.pen = type;
    ['black', 'red', 'eraser'].forEach(t => {
      const btn = document.getElementById('micro-tool-' + t);
      if (btn) btn.className = 'tool-pill ' + (t === 'red' ? 'red ' : t === 'eraser' ? 'eraser ' : '') + (type === t ? 'active' : '');
    });
  };
  window.undoMicroPad = function () {
    const r = state.activeRun; const els = getMicroPadEls();
    if (!r || !els) return;
    if (!microPadState.undoStack.length) { window.clearMicroPad(); return; }
    els.ctx.putImageData(microPadState.undoStack.pop(), 0, 0);
    saveMicroPadSnapshot();
    if (!microPadState.undoStack.length && r.microScratches) { delete r.microScratches[r.activeKp]; saveState(); }
  };
  window.clearMicroPad = function () {
    const r = state.activeRun; const els = getMicroPadEls();
    if (!r || !els) return;
    els.ctx.clearRect(0, 0, els.canvas.width, els.canvas.height);
    microPadState.undoStack = [];
    if (r.microScratches) delete r.microScratches[r.activeKp];
    saveState();
    const hint = document.getElementById('micro-pad-hint');
    if (hint) hint.textContent = '可随手列竖式、画图或分段演算';
  };
  function initMicroPad() {
    const r = state.activeRun; const els = getMicroPadEls();
    if (!r || !els) return;
    const { canvas, wrap, pane, ctx } = els;
    const rect = wrap.getBoundingClientRect();
    const w = Math.max(260, Math.floor(rect.width)), h = Math.max(240, Math.floor(rect.height));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    ctx.clearRect(0, 0, w, h);
    microPadState.undoStack = [];
    microPadState.drawing = false;
    window.setMicroPen(microPadState.pen);
    const saved = r.microScratches && r.microScratches[r.activeKp];
    if (saved) { const img = new Image(); img.onload = () => ctx.drawImage(img, 0, 0, w, h); img.src = saved; }
    if (canvas.dataset.bound === '1') return;
    canvas.dataset.bound = '1';
    const pos = (e) => {
      const cr = canvas.getBoundingClientRect();
      return { x: (e.clientX - cr.left) * (canvas.width / cr.width), y: (e.clientY - cr.top) * (canvas.height / cr.height) };
    };
    ['contextmenu', 'selectstart', 'dragstart'].forEach(ev => {
      canvas.addEventListener(ev, e => e.preventDefault());
      if (wrap) wrap.addEventListener(ev, e => e.preventDefault());
      if (pane) pane.addEventListener(ev, e => e.preventDefault());
    });
    ['touchstart', 'touchmove'].forEach(ev => {
      canvas.addEventListener(ev, e => e.preventDefault(), { passive: false });
      if (wrap) wrap.addEventListener(ev, e => e.preventDefault(), { passive: false });
    });
    canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault(); closeNumpad();
      if (window.getSelection) { try { window.getSelection().removeAllRanges(); } catch (_) {} }
      if (canvas.setPointerCapture) { try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
      microPadState.undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));
      if (microPadState.undoStack.length > 20) microPadState.undoStack.shift();
      microPadState.drawing = true;
      const p = pos(e); microPadState.lastX = p.x; microPadState.lastY = p.y;
      ctx.beginPath(); ctx.arc(p.x, p.y, microPadState.pen === 'eraser' ? 9 : 1.5, 0, Math.PI * 2);
      if (microPadState.pen === 'eraser') { ctx.save(); ctx.globalCompositeOperation = 'destination-out'; ctx.fill(); ctx.restore(); }
      else { ctx.fillStyle = microPadState.pen === 'red' ? '#DC2626' : '#0F172A'; ctx.fill(); }
    });
    canvas.addEventListener('pointermove', (e) => {
      if (!microPadState.drawing) return;
      e.preventDefault();
      const p = pos(e);
      ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      if (microPadState.pen === 'eraser') { ctx.globalCompositeOperation = 'destination-out'; ctx.lineWidth = 22; }
      else { ctx.strokeStyle = microPadState.pen === 'red' ? '#DC2626' : '#0F172A'; ctx.lineWidth = microPadState.pen === 'red' ? 3 : 2.8; }
      ctx.beginPath(); ctx.moveTo(microPadState.lastX, microPadState.lastY); ctx.lineTo(p.x, p.y); ctx.stroke();
      ctx.restore();
      microPadState.lastX = p.x; microPadState.lastY = p.y;
    });
    ['pointerup', 'pointercancel'].forEach(ev => canvas.addEventListener(ev, () => {
      if (microPadState.drawing) { microPadState.drawing = false; saveMicroPadSnapshot(); }
    }));
  }

  function getRunQuestionResults(r) {
    if (!r || !Array.isArray(r.questions)) return [];
    if (Array.isArray(r.questionResults) && r.questionResults.length === r.questions.length) {
      return r.questionResults;
    }
    return r.questions.map((q, idx) => {
      const detail = gradeDetail(q, r.answers[q.id]);
      const ok = detail.status === 'correct';
      const isUnc = Boolean(r.uncertain && r.uncertain[q.id]);
      return {
        idx: idx + 1, qid: q.id, kp: q.kp, section: q.section || '', type: q.type,
        stem: q.stem, svgSpec: q.svgSpec || null, options: q.options || null, steps: q.steps || null,
        status: detail.status, ok, uncertain: isUnc,
        userAnsRaw: r.answers[q.id],
        userStr: formatUserAns(q, r.answers[q.id]),
        correctStr: formatCorrectAns(q),
        reasonTag: ok ? (isUnc ? '不确定(防假会)' : '答对') : (detail.reason || '做错'),
        diag: q.diag || '',
        scratchImg: (r.scratches && r.scratches[q.id]) || null,
        aiReview: (r.aiReviews && r.aiReviews[q.id]) || null
      };
    });
  }

  function getFilteredReviewIndices(results, filter) {
    const out = [];
    results.forEach((item, i) => {
      if (filter === 'wrong' && !item.ok) out.push(i);
      else if (filter === 'uncertain' && item.uncertain) out.push(i);
      else if (filter === 'all') out.push(i);
    });
    return out;
  }

  window.selectReviewQuestion = function (idx) {
    const r = state.activeRun; if (!r) return;
    r.reviewIdx = idx;
    saveState();
    renderStage3();
  };

  window.setReviewFilter = function (filter) {
    const r = state.activeRun; if (!r) return;
    r.reviewFilter = filter;
    const results = getRunQuestionResults(r);
    const visible = getFilteredReviewIndices(results, filter);
    if (visible.length > 0 && !visible.includes(r.reviewIdx)) {
      r.reviewIdx = visible[0];
    }
    saveState();
    renderStage3();
  };

  window.stepReviewQuestion = function (delta) {
    const r = state.activeRun; if (!r) return;
    const results = getRunQuestionResults(r);
    const visible = getFilteredReviewIndices(results, r.reviewFilter || 'all');
    if (!visible.length) return;
    const pos = visible.indexOf(r.reviewIdx);
    const nextPos = pos < 0 ? 0 : Math.max(0, Math.min(visible.length - 1, pos + delta));
    r.reviewIdx = visible[nextPos];
    saveState();
    renderStage3();
  };

  window.jumpToNextWrong = function () {
    const r = state.activeRun; if (!r) return;
    const results = getRunQuestionResults(r);
    const wrongIdxs = results.map((item, i) => (!item.ok ? i : -1)).filter(i => i >= 0);
    if (!wrongIdxs.length) return;
    const next = wrongIdxs.find(i => i > r.reviewIdx);
    r.reviewIdx = next !== undefined ? next : wrongIdxs[0];
    saveState();
    renderStage3();
  };

  window.jumpToQuestionMicro = function (kpId) {
    closeNumpad();
    const r = state.activeRun; if (!r) return;
    r.activeKp = kpId;
    saveState();
    renderStage3();
    const anchor = document.getElementById('micro-shell-anchor');
    if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  function formatChoiceText(options, val) {
    if (!val || val === '未作答') return '未作答';
    if (!Array.isArray(options)) return String(val);
    const found = options.find(o => String(o.k) === String(val));
    return found ? found.label : String(val);
  }

  function renderPaperReviewHTML(r) {
    const results = getRunQuestionResults(r);
    if (!results.length) return '';

    const okCnt = results.filter(x => x.ok && !x.uncertain).length;
    const wrongCnt = results.filter(x => !x.ok).length;
    const uncCnt = results.filter(x => x.uncertain).length;

    const filter = r.reviewFilter || 'all';
    const visibleIdxs = getFilteredReviewIndices(results, filter);
    if (typeof r.reviewIdx !== 'number' || r.reviewIdx < 0 || r.reviewIdx >= results.length) {
      const fw = results.findIndex(x => !x.ok);
      r.reviewIdx = fw >= 0 ? fw : 0;
    }
    if (visibleIdxs.length > 0 && !visibleIdxs.includes(r.reviewIdx)) {
      r.reviewIdx = visibleIdxs[0];
    }

    const dotsHtml = visibleIdxs.length === 0
      ? '<div style="font-size:13px;color:var(--muted);padding:6px 0;">当前筛选下没有题目。</div>'
      : visibleIdxs.map(i => {
          const item = results[i];
          const stateCls = !item.ok ? 'is-err' : (item.uncertain ? 'is-unc' : 'is-ok');
          const icon = !item.ok ? '✗' : (item.uncertain ? '?' : '✓');
          const curCls = i === r.reviewIdx ? 'current' : '';
          return `<button class="review-dot ${stateCls} ${curCls}" onclick="selectReviewQuestion(${i})" title="第 ${item.idx} 题 · ${item.reasonTag}">
            <span>${item.idx}</span><span style="font-size:11px;">${icon}</span>
          </button>`;
        }).join('');

    let detailHtml = '';
    if (visibleIdxs.length > 0) {
      const item = results[r.reviewIdx];
      const q = r.questions[r.reviewIdx] || item;
      const kpMeta = findKpMeta(item.kp);
      const posInVis = visibleIdxs.indexOf(r.reviewIdx);
      const detailCls = !item.ok ? 'is-err' : (item.uncertain ? 'is-unc' : 'is-ok');
      const statusBadge = !item.ok
        ? `<span class="tag err">❌ ${item.reasonTag}</span>`
        : (item.uncertain ? `<span class="tag warn">🤔 做对了但标了不确定（已入错题本）</span>` : `<span class="tag ok">✅ 回答正确</span>`);

      const svgHtml = item.svgSpec && window.SVG_BUILDERS[item.svgSpec.kind]
        ? `<div class="q-svg-box" style="margin-top:8px;">${window.SVG_BUILDERS[item.svgSpec.kind](item.svgSpec)}</div>`
        : '';

      let compareHtml = '';
      if (item.type === 'choice' && Array.isArray(item.options)) {
        const userPick = item.userAnsRaw;
        const correctKey = q.answer;
        compareHtml = `
          <div class="review-choices">
            ${item.options.map(op => {
              const isCorr = String(op.k) === String(correctKey);
              const isPick = String(op.k) === String(userPick);
              const cls = isCorr ? 'is-correct' : (isPick ? 'is-wrong-pick' : '');
              const mark = isCorr && isPick ? '✅ 你的选择（正确）' : (isCorr ? '✅ 正确答案' : (isPick ? '❌ 你的选择' : ''));
              return `<div class="review-choice ${cls}"><span>${op.label}</span>${mark ? `<span style="font-size:11.5px;white-space:nowrap;">${mark}</span>` : ''}</div>`;
            }).join('')}
          </div>
          ${!isQAnswered(q, userPick) ? '<div style="font-size:13px;color:#DC2626;font-weight:800;margin-top:4px;">⚠️ 本题未作答</div>' : ''}
        `;
      } else if (item.type === 'steps' && Array.isArray(item.steps)) {
        const ansObj = item.userAnsRaw || {};
        compareHtml = `
          <div class="review-steps-table">
            ${item.steps.map(st => {
              const uVal = ansObj[st.key];
              const hasVal = uVal !== undefined && String(uVal).trim() !== '';
              const stepStatus = hasVal
                ? window.DEC.checkDecimal(uVal, st.expected, st.places !== undefined ? { places: st.places } : {}).status
                : 'unanswered';
              const stepOk = stepStatus === 'correct';
              const uDisp = hasVal ? `${uVal}${st.unit || ''}` : '未填';
              return `<div class="review-step-line ${stepOk ? 'is-ok' : 'is-err'}">
                <span style="font-weight:800;">${st.label}</span>
                <span>你的填答：<b style="color:${stepOk ? '#15803D' : '#DC2626'};">${uDisp}</b> ｜ 正确：<b style="color:#15803D;">${st.expected}${st.unit || ''}</b> ${stepOk ? '✅' : '❌'}</span>
              </div>`;
            }).join('')}
          </div>
        `;
      } else {
        const uDisplay = item.type === 'choice' ? formatChoiceText(item.options, item.userStr) : item.userStr;
        const cDisplay = item.type === 'choice' ? formatChoiceText(item.options, item.correctStr) : item.correctStr;
        compareHtml = `
          <div class="review-compare">
            <div class="ans-cmp-card ${item.ok ? 'user-ok' : 'user-err'}">
              <div class="ans-cmp-label">你的答案</div>
              <div class="ans-cmp-val" style="color:${item.ok ? '#15803D' : '#DC2626'};">${uDisplay}</div>
            </div>
            <div class="ans-cmp-card std-ok">
              <div class="ans-cmp-label">正确答案</div>
              <div class="ans-cmp-val" style="color:#15803D;">${cDisplay}</div>
            </div>
          </div>
        `;
      }

      const aiHtml = item.aiReview && (item.aiReview.recognized_work || item.aiReview.reason) ? `
        <div class="review-ai-box">
          ${item.aiReview.recognized_work ? `<div>🤖 <strong>AI 识别算式：</strong><code>${item.aiReview.recognized_work}</code></div>` : ''}
          ${item.aiReview.reason ? `<div style="margin-top:3px;">💬 <strong>AI 过程点评：</strong>${item.aiReview.reason}</div>` : ''}
        </div>
      ` : '';

      const analysisHtml = !item.ok || item.uncertain ? `
        <div class="review-analysis-box">
          <div>🔍 <strong>错在哪了：</strong>${item.ok ? '虽然结果对了，但你标记了「不确定」，说明思路还不稳，已自动记入活错题本。' : item.reasonTag}</div>
          <div>💡 <strong>怎么改 / 解析：</strong>${item.diag || '请对照下方公式与步骤重新验算一遍。'}</div>
          ${kpMeta.formula ? `<div>📌 <strong>核心公式：</strong>${kpMeta.formula}</div>` : ''}
          ${kpMeta.pitfall ? `<div>🚨 <strong>易错提醒：</strong>${kpMeta.pitfall}</div>` : ''}
        </div>
      ` : `
        <div class="review-analysis-box ok-box">
          <div>✨ <strong>思路回顾：</strong>${item.diag || '解答正确，继续保持！'}</div>
        </div>
      `;

      const scratchHtml = item.scratchImg ? `
        <div style="margin-top:10px;">
          <div style="font-size:12.5px;font-weight:800;color:#475569;">✏️ 本题手写演草纸回看：</div>
          <img class="ink-thumb" src="${item.scratchImg}" alt="第 ${item.idx} 题演草纸">
        </div>
      ` : '';

      detailHtml = `
        <div class="review-detail ${detailCls}">
          <div class="review-detail-top">
            <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
              <span class="tag blue">第 ${item.idx} 题${item.section ? ' · ' + item.section : ''}</span>
              <span class="tag">${kpMeta.unitNum} · ${kpMeta.name}</span>
              ${statusBadge}
            </div>
            <div class="review-nav-btns">
              <button class="mini-btn" onclick="stepReviewQuestion(-1)" ${posInVis <= 0 ? 'disabled' : ''}>⬅ 上一题</button>
              <button class="mini-btn" onclick="stepReviewQuestion(1)" ${posInVis >= visibleIdxs.length - 1 ? 'disabled' : ''}>下一题 ➡</button>
              ${wrongCnt > 1 ? `<button class="mini-btn err" onclick="jumpToNextWrong()">⏭ 下一道错题</button>` : ''}
            </div>
          </div>
          <div class="q-stem" style="margin:6px 0 8px;">${item.stem}</div>
          ${svgHtml}
          ${compareHtml}
          ${aiHtml}
          ${analysisHtml}
          ${scratchHtml}
          <div class="review-detail-foot">
            <span style="font-size:12.5px;color:var(--muted);">
              ${!item.ok || item.uncertain ? '📕 本题已自动收入活错题本，可点右侧去学对应考点微课并闯关。' : '✅ 本题掌握不错，也可以去对应考点再巩固。'}
            </span>
            <button class="mini-btn primary" onclick="jumpToQuestionMicro('${item.kp}')">🎬 去看本题考点精讲 + 3题闯关</button>
          </div>
        </div>
      `;
    }

    return `
      <section class="review-shell">
        <div class="review-head">
          <div>
            <strong style="font-size:16px;">📋 整卷逐题复盘（点击任意题号看错因与怎么改）</strong>
            <div class="review-stats" style="margin-top:6px;">
              <span class="tag ok">✅ 答对 ${okCnt} 题</span>
              <span class="tag err">❌ 做错/未填 ${wrongCnt} 题</span>
              ${uncCnt > 0 ? `<span class="tag warn">🤔 不确定 ${uncCnt} 题</span>` : ''}
            </div>
          </div>
          <div class="review-filters">
            <button class="filter-pill ${filter === 'all' ? 'active' : ''}" onclick="setReviewFilter('all')">全部 (${results.length})</button>
            <button class="filter-pill ${filter === 'wrong' ? 'active' : ''}" onclick="setReviewFilter('wrong')">只看错题 (${wrongCnt})</button>
            ${uncCnt > 0 ? `<button class="filter-pill ${filter === 'uncertain' ? 'active' : ''}" onclick="setReviewFilter('uncertain')">不确定 (${uncCnt})</button>` : ''}
          </div>
        </div>
        <div class="review-grid">${dotsHtml}</div>
        ${detailHtml}
      </section>
    `;
  }

  function renderStage3() {
    const r = state.activeRun; if (!r) return;
    const el = document.getElementById('stage-3');
    const uniqKps = r.mode === 'direct_micro'
      ? [r.activeKp]
      : [...new Set(r.questions.map(q => q.kp))];
    if (!uniqKps.includes(r.activeKp) && uniqKps[0]) r.activeKp = uniqKps[0];
    const kp = findKpMeta(r.activeKp);
    const kpVisual = getKpVisualMeta(kp.id);
    const openWrongsForKp = state.wrongBook.filter(w => w.kp === kp.id);
    const hasOpenWrongs = openWrongsForKp.length > 0;
    const passOutcome = r.kpPassOutcome && r.kpPassOutcome[kp.id];

    const radarHtml = uniqKps.map(kid => {
      const m = findKpMeta(kid);
      const vm = getKpVisualMeta(kid);
      const cls = ['kp-tab', vm.tabCls, kid === kp.id ? 'current' : ''].filter(Boolean).join(' ');
      return `<button class="${cls}" onclick="switchMicroKp('${kid}')"><span>${m.name}</span><span class="tag ${vm.tagCls}">${vm.tabLabel}</span></button>`;
    }).join('');

    const paperReviewHtml = renderPaperReviewHTML(r);

    const set3 = getPostSetForKp(kp.id);
    const checked = Boolean(r.kpChecked[kp.id]);
    const mqHtml = set3.map((q, idx) => {
      const ans = r.postAnswers[q.id];
      const detail = checked ? gradeDetail(q, ans) : null;
      const ok = checked ? (detail.status === 'correct') : null;
      const cls = ['mq-item', checked ? (ok ? 'is-ok' : 'is-err') : ''].filter(Boolean).join(' ');
      let inp = '';
      if (q.type === 'number') {
        const val = ans || '';
        inp = `<div style="margin-top:8px;"><button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}" onclick="openNumpad({scope:'post',qid:'${q.id}',elId:'slot-${q.id}'}, '第 ${idx + 1} 题')">${val || '点此填数字'}</button> <b style="margin-left:6px;">${q.unit || ''}</b></div>`;
      } else if (q.type === 'steps') {
        const obj = ans || {};
        inp = `<div style="margin-top:8px;">${q.steps.map(s => {
          const val = obj[s.key] || '';
          return `<div class="step-row"><span>${s.label}</span><button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}-${s.key}" onclick="openNumpad({scope:'post',qid:'${q.id}',stepKey:'${s.key}',elId:'slot-${q.id}-${s.key}'}, '${s.label}')">${val || '点此填数字'}</button><span>${s.unit || ''}</span></div>`;
        }).join('')}</div>`;
      } else if (q.type === 'choice') {
        inp = `<div class="choice-grid" style="margin-top:8px;">${q.options.map(op => `<button class="choice-pill ${ans === op.k ? 'selected' : ''}" onclick="pickMicroChoice('${q.id}','${op.k}')">${op.label}</button>`).join('')}</div>`;
      }
      const svgHtml = q.svgSpec && window.SVG_BUILDERS[q.svgSpec.kind] ? window.SVG_BUILDERS[q.svgSpec.kind](q.svgSpec) : '';
      return `<div class="${cls}">
        <div style="font-weight:800;font-size:15px;">${q.stem}</div>
        ${svgHtml ? `<div class="q-svg-box" style="margin-top:8px;">${svgHtml}</div>` : ''}
        ${inp}
        ${checked && !ok ? `<div class="diag-box">⚠️ ${detail.reason ? detail.reason + '｜' : ''}💡 提示：${q.diag}</div>` : ''}
        ${checked && ok ? `<div style="margin-top:6px;color:#15803D;font-weight:800;font-size:13px;">✅ 正确！</div>` : ''}
      </div>`;
    }).join('');

    const quizGoalTitle = hasOpenWrongs
      ? '⚡ 当场巩固过关：连对 3 道变式题记 1 次有效巩固（待隔天复查彻底消错后点亮绿灯 +2⭐）'
      : '⚡ 通关冲刺：连续做对这 3 道变式题，立即点亮 ✅ 已掌握（+2⭐）！';

    let passCalloutHtml = '';
    if (passOutcome === 'mastered') {
      passCalloutHtml = `<div class="micro-pass-callout ok">🏆 恭喜彻底掌握【${kp.name}】！本考点已点亮 ✅ 已掌握 绿灯。</div>`;
    } else if (passOutcome === 'consolidated' || kpVisual.pendingReview) {
      passCalloutHtml = `<div class="micro-pass-callout warn">🔧 当场巩固已过关！已记录 1 次有效巩固（错题本还有 ${openWrongsForKp.length} 题待隔天复查），隔天再复练做对即可彻底消错并点亮 ✅ 已掌握 +2⭐！</div>`;
    }

    const bannerHtml = r.mode === 'direct_micro'
      ? `
        <div class="score-banner">
          <div>
            <div style="font-size:13px;color:#94A3B8;">🎯 今日推荐任务 · 考点微课专项巩固</div>
            <div style="font-size:24px;font-weight:900;color:#FACC15;margin-top:4px;">${kp.unitNum} · ${kp.name}</div>
            <div style="font-size:13px;color:#CBD5E1;margin-top:4px;">先看公式与精讲，再用右侧演草纸完成 3 道变式题！</div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="secondary-btn" style="background:#334155;color:#fff;" onclick="${state.phase === 'p2' ? 'backToHub()' : 'jumpStage(1)'}">⬅ 返回</button>
          </div>
        </div>
      `
      : `
        <div class="score-banner">
          <div>
            <div style="font-size:13px;color:#94A3B8;">${r.title} · 诊断报告</div>
            <div class="score-big">${r.score} <span style="font-size:17px;color:#E2E8F0;">/100 分</span></div>
            ${r.earnedStars > 0 ? `<div class="star-earn-chip">🎉 本次赢得 +${r.earnedStars} 颗星星！</div>` : '<div class="star-earn-chip" style="background:rgba(255,255,255,0.12);color:#E2E8F0;border-color:rgba(255,255,255,0.2);">🎯 消灭错题本 & 攻克短板可赢 +2⭐！</div>'}
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="refresh-btn" style="padding:10px 14px;font-size:13.5px;" onclick="refreshCurrentPractice()">🔄 换一组新题再练</button>
            <button class="secondary-btn" style="background:#334155;color:#fff;" onclick="${state.phase === 'p2' ? 'backToHub()' : 'jumpStage(1)'}">⬅ 返回</button>
          </div>
        </div>
      `;

    el.innerHTML = `
      ${bannerHtml}
      ${paperReviewHtml}

      ${r.mode === 'direct_micro' ? '' : `
        <div style="font-size:13.5px;font-weight:800;color:#475569;margin-bottom:8px;">📡 点击考点看精讲 + 3 题巩固过关（无未清错题或隔天消错后点亮绿灯 +2⭐）：</div>
        <div class="kp-radar">${radarHtml}</div>
      `}

      <div class="micro-shell" id="micro-shell-anchor">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 style="margin:0;font-size:18px;">🎬 考点微闭环：${kp.unitNum} · ${kp.name}</h2>
          <span class="tag ${kpVisual.tagCls}" id="micro-kp-status-badge">${kpVisual.headLabel}</span>
        </div>
        <div class="formula-box">📌 ${kp.formula}</div>
        ${buildVideoPlayerHTML(kp)}
        <div class="diag-box">🚨 <strong>避坑红灯：</strong>${kp.pitfall}</div>

        <div class="micro-quiz-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong style="font-size:15px;">${quizGoalTitle}</strong>
            <button class="refresh-btn" onclick="refreshSingleKpPair('${kp.id}')">🔄 换 3 道新题</button>
          </div>
          ${passCalloutHtml}
          <div class="micro-quiz-workspace">
            <div class="micro-quiz-col">
              ${mqHtml}
              <div style="display:flex;justify-content:flex-end;margin-top:10px;">
                <button class="green-btn" id="micro-check-btn" onclick="checkSingleKpPass('${kp.id}')">✅ 检验 3 题是否全对</button>
              </div>
            </div>
            <div class="micro-pad-pane">
              <div class="pad-head">
                <div style="font-size:13px;font-weight:800;">✏️ 闯关演草纸</div>
                <div class="pad-tools">
                  <button class="tool-pill active" id="micro-tool-black" onclick="setMicroPen('black')">🖋️ 黑笔</button>
                  <button class="tool-pill" id="micro-tool-red" onclick="setMicroPen('red')">🔴 红笔</button>
                  <button class="tool-pill" id="micro-tool-eraser" onclick="setMicroPen('eraser')">🧽 橡皮</button>
                  <button class="tool-pill" onclick="undoMicroPad()">↩</button>
                  <button class="tool-pill" onclick="clearMicroPad()">🗑️</button>
                </div>
              </div>
              <div class="canvas-wrap micro-canvas-wrap"><canvas id="micro-pad" class="scratch-canvas"></canvas></div>
              <div style="margin-top:6px;"><span class="pad-hint" id="micro-pad-hint">可随手列竖式、画图或分段演算</span></div>
            </div>
          </div>
        </div>
      </div>
    `;
    requestAnimationFrame(initMicroPad);
  }

  window.fillDemoErrors = function () {
    startUnitRun(state.unitId, 'standard');
    const r = state.activeRun;
    r.questions.forEach((q, idx) => {
      if (idx === 0 || idx === 1) {
        if (q.type === 'steps') { const obj = {}; q.steps.forEach(s => { obj[s.key] = String(Number(s.expected) + 99); }); r.answers[q.id] = obj; }
        else if (q.type === 'choice') { const wr = q.options.find(o => o.k !== q.answer); r.answers[q.id] = wr ? wr.k : 'A'; }
        else r.answers[q.id] = String(Number(q.answer) + 99);
      } else {
        if (q.type === 'steps') { const obj = {}; q.steps.forEach(s => { obj[s.key] = String(s.expected); }); r.answers[q.id] = obj; }
        else r.answers[q.id] = String(q.answer);
      }
    });
    window.submitCurrentRun(true);
  };

  // === INIT ===
  updateTopBarPills();
  renderPhaseView();
  pullCloudState(true);
  setInterval(() => pullCloudState(false), 10000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pullCloudState(false);
  });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
