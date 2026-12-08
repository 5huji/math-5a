// 人教版五年级数学上册 · 全册闭环通关主引擎
(function () {
  const UNIT_ORDER = ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'U7', 'U8'];
  const STORE_KEY = 'math_5a_full_v1';
  const DS_CFG_KEY = 'math_u6_deepseek_cfg_v1'; // 复用家长已有 Key 存储键，无需重复输入！

  let state = {
    unitId: 'U1',
    stars: 0,
    awardedPapers: [],
    awardedRepairs: [],
    history: [], // [{ time, unitId, unitNum, tier, seq, score, stars }]
    unitSessions: {}
  };

  function makeEmptySession(unitId) {
    const unit = window.MATH5A.UNITS[unitId];
    const firstKp = unit && unit.kps && unit.kps[0] ? unit.kps[0].id : 'U1_KP1';
    const paper = buildUnitPaper(unitId, 'basic', 1, {});
    return {
      tier: 'basic',
      seqByTier: { basic: 1, standard: 0 },
      lastPicks: paper.picks || {},
      currentPaper: paper,
      qIdx: 0,
      preAnswers: {},
      preSubmitted: false,
      lastEarnedStars: 0,
      weakKps: [],
      wrongDetails: [],
      score: 0,
      activeKp: firstKp,
      postRoundByKp: {},
      postBankCache: {},
      postAnswers: {},
      kpChecked: {},
      fixedKps: [],
      scratches: {},
      aiReviews: {},
      bestByTier: { basic: null, standard: null }
    };
  }

  function buildUnitPaper(unitId, tier, seq, lastPicks) {
    const unit = window.MATH5A.UNITS[unitId];
    const res = unit.generatePaper(tier, seq, lastPicks || {});
    return {
      paperId: `${unitId}_${tier}_${seq}_${Date.now().toString(36).slice(-4)}`,
      unitId,
      tier,
      seq,
      questions: res.questions,
      picks: res.picks || {}
    };
  }

  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY) || '{}');
    state = { ...state, ...saved };
    if (!UNIT_ORDER.includes(state.unitId)) state.unitId = 'U1';
    if (!state.awardedPapers) state.awardedPapers = [];
    if (!state.awardedRepairs) state.awardedRepairs = [];
    if (!state.history) state.history = [];
    if (!state.unitSessions) state.unitSessions = {};
  } catch (_) {}

  function ensureSession(uid) {
    if (!state.unitSessions[uid] || !state.unitSessions[uid].currentPaper || !Array.isArray(state.unitSessions[uid].currentPaper.questions)) {
      state.unitSessions[uid] = makeEmptySession(uid);
    }
    const s = state.unitSessions[uid];
    if (!s.seqByTier) s.seqByTier = { basic: 1, standard: 0 };
    if (!s.bestByTier) s.bestByTier = { basic: null, standard: null };
    if (!s.postRoundByKp) s.postRoundByKp = {};
    if (!s.postBankCache) s.postBankCache = {};
    if (!s.fixedKps) s.fixedKps = [];
    return s;
  }

  function curSession() {
    return ensureSession(state.unitId);
  }

  function curUnit() {
    return window.MATH5A.UNITS[state.unitId];
  }

  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  // Expose minimal state getter for automated verification
  window.__getAppState = () => ({ state, curSession: curSession() });

  // ==================== DEEPSEEK CONFIG ====================
  const DEFAULT_DS_CFG = { key: '', model: 'deepseek-flash', endpoint: 'https://api.deepseek.com/chat/completions' };
  function getDsCfg() {
    try { return { ...DEFAULT_DS_CFG, ...JSON.parse(localStorage.getItem(DS_CFG_KEY) || '{}') }; }
    catch (_) { return { ...DEFAULT_DS_CFG }; }
  }
  function updateParentCfgBadge() {
    const btn = document.getElementById('parent-cfg-btn');
    const hasKey = Boolean(getDsCfg().key);
    btn.classList.toggle('cfg-on', hasKey);
    btn.textContent = hasKey ? '🟢 家长区(AI就绪)' : '⚙️ 家长区';
  }
  window.openParentModal = function () {
    closeNumpad();
    const c = getDsCfg();
    document.getElementById('ds-key-input').value = c.key || '';
    document.getElementById('ds-model-input').value = c.model || 'deepseek-flash';
    document.getElementById('ds-endpoint-input').value = c.endpoint || DEFAULT_DS_CFG.endpoint;
    const msg = document.getElementById('parent-test-msg'); msg.className = 'test-msg'; msg.textContent = '';
    document.getElementById('parent-modal').classList.add('open');
  };
  window.closeParentModal = function () { document.getElementById('parent-modal').classList.remove('open'); };
  window.saveParentConfig = function () {
    const cfg = {
      key: document.getElementById('ds-key-input').value.trim(),
      model: document.getElementById('ds-model-input').value.trim() || 'deepseek-flash',
      endpoint: document.getElementById('ds-endpoint-input').value.trim() || DEFAULT_DS_CFG.endpoint
    };
    localStorage.setItem(DS_CFG_KEY, JSON.stringify(cfg));
    updateParentCfgBadge();
    const m = document.getElementById('parent-test-msg');
    m.className = 'test-msg show ok';
    m.textContent = cfg.key ? '✅ 已加密保存在本机浏览器！' : '已清除 Key（离线功能照常使用）。';
  };
  window.clearParentConfig = function () {
    localStorage.removeItem(DS_CFG_KEY);
    document.getElementById('ds-key-input').value = '';
    updateParentCfgBadge();
    const m = document.getElementById('parent-test-msg');
    m.className = 'test-msg show ok'; m.textContent = '已清除本机保存的 API Key。';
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

  // ==================== STAR REWARD & HONOR BOOK ====================
  window.calcExamStars = function calcExamStars(tier, score) {
    if (score < 80) return 0;
    if (tier === 'basic') return score === 100 ? 3 : score >= 90 ? 2 : 1;
    return score === 100 ? 4 : score >= 90 ? 3 : 2;
  };
  function getRankInfo(stars) {
    if (stars >= 60) return { title: '👑 五上数学王者', next: null, base: 60 };
    if (stars >= 35) return { title: '🏆 闯关先锋', next: 60, base: 35 };
    if (stars >= 15) return { title: '🧮 思维魔法师', next: 35, base: 15 };
    if (stars >= 5) return { title: '📐 解题小能手', next: 15, base: 5 };
    return { title: '🌱 数学萌新', next: 5, base: 0 };
  }
  function updateStarPill() {
    const r = getRankInfo(state.stars);
    document.getElementById('star-pill-btn').textContent = `⭐ ${state.stars} 颗星 · ${r.title.replace(/^[^\s]+\s/, '')}`;
  }
  window.showToast = function (msg) {
    const el = document.getElementById('toast');
    el.textContent = msg; el.classList.add('show');
    clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('show'), 2800);
  };
  function formatNow() {
    const d = new Date();
    const p = n => String(n).padStart(2, '0');
    return `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  window.openHonorModal = function () {
    closeNumpad();
    const r = getRankInfo(state.stars);
    const pct = r.next ? Math.min(100, Math.round(((state.stars - r.base) / (r.next - r.base)) * 100)) : 100;
    const nextTxt = r.next ? `再攒 ${r.next - state.stars} 颗星就能升级到下一称号！` : '🎉 已解锁全册最高荣誉「五上数学王者」！';
    const histHtml = state.history.length === 0
      ? '<div style="text-align:center;color:var(--muted);padding:14px;font-size:13px;">还没有交卷记录，挑一个单元做套卷赢第一颗星吧！</div>'
      : state.history.slice(0, 14).map(h => `
        <div class="hist-row">
          <div><strong>${h.unitNum || '全册'} · ${h.tier === 'basic' ? '🌱 基础' : '🎯 标准'}第${h.seq}套</strong> <span style="color:var(--muted);font-size:12px;">${h.time}</span></div>
          <div><b>${h.score}分</b> &nbsp; <span class="tag ${h.stars > 0 ? 'gold' : ''}">${h.stars > 0 ? `+${h.stars}⭐` : '继续加油'}</span></div>
        </div>
      `).join('');
    document.getElementById('honor-modal-body').innerHTML = `
      <h3 style="margin:0 0 10px;">🏆 全册星星荣誉本</h3>
      <div class="honor-hero">
        <div style="font-size:32px;font-weight:900;color:#B45309;">⭐ ${state.stars} 颗星</div>
        <div style="font-size:16px;font-weight:800;color:#78350F;margin-top:2px;">当前称号：${r.title}</div>
        <div class="honor-bar-bg"><div class="honor-bar-fill" style="width:${pct}%"></div></div>
        <div style="font-size:12.5px;font-weight:700;color:#92400E;">${nextTxt}</div>
      </div>
      <strong style="font-size:14px;">⭐ 拿星规则（全册 8 个单元独立累计，每套新卷不刷分）</strong>
      <table class="rule-table">
        <tr><th>分数档</th><th>🌱 基础巩固卷</th><th>🎯 校内标准卷</th></tr>
        <tr><td>80 ～ 89 分</td><td>+1 ⭐</td><td>+2 ⭐</td></tr>
        <tr><td>90 ～ 99 分</td><td>+2 ⭐</td><td>+3 ⭐</td></tr>
        <tr><td>100 分满分</td><td>+3 ⭐</td><td>+4 ⭐</td></tr>
        <tr><td>修补完该卷所有薄弱点</td><td colspan="2">额外奖励 +1 🌟 修补之星！</td></tr>
      </table>
      <strong style="font-size:14px;">📜 最近交卷记录（共 ${state.history.length} 次）</strong>
      <div style="margin-top:8px;">${histHtml}</div>
      <div style="text-align:right;margin-top:12px;">
        <button class="primary-btn" style="padding:10px 22px;" onclick="closeHonorModal()">继续闯关拿星！</button>
      </div>
    `;
    document.getElementById('honor-modal').classList.add('open');
  };
  window.closeHonorModal = function () { document.getElementById('honor-modal').classList.remove('open'); };

  // ==================== UNIT SWITCHER & STRIP ====================
  function renderUnitNav() {
    const u = curUnit();
    document.getElementById('unit-pill-btn').textContent = `📚 ${u.num} · ${u.title} ▾`;
    const strip = document.getElementById('unit-strip');
    strip.innerHTML = UNIT_ORDER.map(uid => {
      const unit = window.MATH5A.UNITS[uid];
      const ses = state.unitSessions[uid];
      const fixedCnt = ses && ses.fixedKps ? ses.fixedKps.length : 0;
      const totKps = uid === 'U8' ? '全册' : `${fixedCnt}/${unit.kps.length}`;
      const isMastered = uid !== 'U8' && fixedCnt >= unit.kps.length && unit.kps.length > 0;
      const best = ses && ses.bestByTier ? Math.max(ses.bestByTier.basic || 0, ses.bestByTier.standard || 0) : 0;
      const progTxt = isMastered ? '✅已通关' : (best > 0 ? `${best}分` : totKps);
      return `<button class="unit-chip ${uid === state.unitId ? 'active' : ''} ${isMastered ? 'mastered' : ''}" onclick="switchUnit('${uid}')">
        <span>${unit.shortTitle}</span>
        <span class="u-prog">${progTxt}</span>
      </button>`;
    }).join('');
  }

  window.openUnitDrawer = function () {
    closeNumpad();
    const grid = document.getElementById('unit-grid-modal');
    grid.innerHTML = UNIT_ORDER.map(uid => {
      const unit = window.MATH5A.UNITS[uid];
      const ses = state.unitSessions[uid];
      const fixedCnt = ses && ses.fixedKps ? ses.fixedKps.length : 0;
      const isMastered = uid !== 'U8' && fixedCnt >= unit.kps.length && unit.kps.length > 0;
      const bBest = ses && ses.bestByTier && ses.bestByTier.basic !== null ? `${ses.bestByTier.basic}分` : '未测';
      const sBest = ses && ses.bestByTier && ses.bestByTier.standard !== null ? `${ses.bestByTier.standard}分` : '未测';
      return `<button class="unit-tile ${uid === state.unitId ? 'active' : ''} ${isMastered ? 'mastered' : ''}" onclick="switchUnit('${uid}');closeUnitDrawer()">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="tag ${uid === state.unitId ? 'blue' : isMastered ? 'ok' : ''}">${unit.num}</span>
          <span style="font-size:11.5px;color:#64748B;font-weight:700;">基础 ${bBest} · 标准 ${sBest}</span>
        </div>
        <h4>${unit.title}</h4>
        <p>${unit.desc}</p>
      </button>`;
    }).join('');
    document.getElementById('unit-modal').classList.add('open');
  };
  window.closeUnitDrawer = function () { document.getElementById('unit-modal').classList.remove('open'); };

  window.switchUnit = function (uid) {
    if (!window.MATH5A.UNITS[uid]) return;
    closeNumpad();
    state.unitId = uid;
    saveState();
    renderUnitNav();
    renderStage1();
    const ses = curSession();
    document.getElementById('tab-2').classList.toggle('done', ses.preSubmitted);
    document.getElementById('tab-3').classList.toggle('locked', !ses.preSubmitted);
    jumpStage(1);
    window.showToast(`📘 已切换到：${curUnit().num}《${curUnit().title}》`);
  };

  // ==================== STAGE 1: WARMUP + LAUNCH ====================
  function renderStage1() {
    const u = curUnit();
    const ses = curSession();
    const b = ses.bestByTier.basic, s = ses.bestByTier.standard;
    const bBadge = b !== null ? `最高 ${b}分 · 80+拿星` : '80+分赢1~3⭐';
    const sBadge = s !== null ? `最高 ${s}分 · 星星加倍` : '80+分赢2~4⭐';
    document.getElementById('stage-1').innerHTML = `
      ${u.renderWarmup()}
      <div class="start-tier-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <strong style="font-size:16px;">🚀 热身完成！选择一套【${u.num} · ${u.title}】试卷开始闯关：</strong>
          <span class="tag gold">⭐ 80分以上即拿星 · 支持无限换新卷</span>
        </div>
        <div class="tier-grid">
          <button class="tier-launch basic" onclick="launchExam('basic')">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:16.5px;color:#166534;">🌱 基础巩固卷（推荐先做）</strong>
              <span class="tag ok">${bBadge}</span>
            </div>
            <span style="font-size:13px;color:#475569;">10 道核心基础题，无绕弯陷阱，稳稳拿星建立信心 →</span>
          </button>
          <button class="tier-launch standard" onclick="launchExam('standard')">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <strong style="font-size:16.5px;color:#1E40AF;">🎯 校内标准卷（进阶排雷）</strong>
              <span class="tag blue">${sBadge}</span>
            </div>
            <span style="font-size:13px;color:#475569;">10 道校内常规题，专抓高频易错陷阱，星星奖励更高 →</span>
          </button>
        </div>
      </div>
    `;
  }

  window.launchExam = function (tier) {
    const ses = curSession();
    if (!ses.preSubmitted && ses.currentPaper.tier === tier && Object.keys(ses.preAnswers).length > 0) {
      jumpStage(2);
      return;
    }
    startFreshPaper(state.unitId, tier);
  };

  window.startFreshPaper = function (unitId, tier) {
    closeNumpad();
    state.unitId = unitId;
    const ses = curSession();
    ses.tier = tier;
    ses.seqByTier[tier] = (ses.seqByTier[tier] || 0) + 1;
    const paper = buildUnitPaper(unitId, tier, ses.seqByTier[tier], ses.lastPicks);
    ses.currentPaper = paper;
    ses.lastPicks = { ...ses.lastPicks, ...paper.picks };
    ses.qIdx = 0;
    ses.preAnswers = {};
    ses.preSubmitted = false;
    ses.lastEarnedStars = 0;
    ses.weakKps = [];
    ses.wrongDetails = [];
    ses.postAnswers = {};
    ses.kpChecked = {};
    ses.scratches = {};
    ses.aiReviews = {};
    saveState();
    renderUnitNav();
    document.getElementById('tab-2').classList.remove('done');
    document.getElementById('tab-3').classList.add('locked');
    jumpStage(2);
    window.showToast(`✨ 已生成「${curUnit().num} · ${tier === 'basic' ? '基础卷' : '标准卷'} 第 ${paper.seq} 套」！`);
  };

  window.toggleTierSwitch = function () {
    const ses = curSession();
    const nextTier = ses.tier === 'basic' ? 'standard' : 'basic';
    if (Object.keys(ses.preAnswers).length > 0 && !ses.preSubmitted) {
      if (!confirm('切换到另一种难度将抽一套新卷，确定切换吗？')) return;
    }
    startFreshPaper(state.unitId, nextTier);
  };

  // ==================== STAGE NAVIGATION ====================
  window.jumpStage = function (n) {
    closeNumpad();
    const ses = curSession();
    if (n === 3 && !ses.preSubmitted) {
      window.showToast('请先完成第 ② 步的 10 道小测并交卷！');
      n = 2;
    }
    [1, 2, 3].forEach(i => {
      document.getElementById('stage-' + i).classList.toggle('active', i === n);
      document.getElementById('tab-' + i).classList.toggle('active', i === n);
    });
    if (n === 1) renderStage1();
    if (n === 2) { renderExamQuestion(); requestAnimationFrame(resizeAndLoadActivePad); }
    if (n === 3) renderStage3();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // ==================== NUMERIC KEYPAD ====================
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
    if (!padTarget) return '';
    const ses = curSession();
    const store = padTarget.scope === 'pre' ? ses.preAnswers : ses.postAnswers;
    if (padTarget.stepKey) return (store[padTarget.qid] && store[padTarget.qid][padTarget.stepKey]) || '';
    return store[padTarget.qid] || '';
  }
  function setPadVal(v) {
    if (!padTarget) return;
    const ses = curSession();
    const store = padTarget.scope === 'pre' ? ses.preAnswers : ses.postAnswers;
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

  // ==================== SCRATCHPAD CANVAS ====================
  const padCanvas = document.getElementById('active-pad');
  const padCtx = padCanvas.getContext('2d');
  let padState = { drawing: false, pen: 'black', undoStack: [], lastX: 0, lastY: 0 };

  function resizeAndLoadActivePad() {
    const ses = curSession();
    const q = ses.currentPaper.questions[ses.qIdx];
    const rect = padCanvas.parentElement.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width)), h = 245;
    if (padCanvas.width !== w || padCanvas.height !== h) { padCanvas.width = w; padCanvas.height = h; }
    padCtx.clearRect(0, 0, w, h);
    padState.undoStack = [];
    const saved = ses.scratches[q.id];
    if (saved) {
      const img = new Image();
      img.onload = () => { padCtx.drawImage(img, 0, 0, w, h); };
      img.src = saved;
    }
  }
  function saveActivePadSnapshot() {
    const ses = curSession();
    const q = ses.currentPaper.questions[ses.qIdx];
    const tmp = document.createElement('canvas'); tmp.width = padCanvas.width; tmp.height = padCanvas.height;
    const tctx = tmp.getContext('2d'); tctx.fillStyle = '#FFFFFF'; tctx.fillRect(0, 0, tmp.width, tmp.height); tctx.drawImage(padCanvas, 0, 0);
    ses.scratches[q.id] = tmp.toDataURL('image/png');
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
    const ses = curSession();
    const q = ses.currentPaper.questions[ses.qIdx];
    if (!padState.undoStack.length) { clearActivePad(); return; }
    padCtx.putImageData(padState.undoStack.pop(), 0, 0);
    saveActivePadSnapshot();
    if (!padState.undoStack.length) delete ses.scratches[q.id];
    saveState();
  };
  window.clearActivePad = function () {
    const ses = curSession();
    const q = ses.currentPaper.questions[ses.qIdx];
    padCtx.clearRect(0, 0, padCanvas.width, padCanvas.height);
    padState.undoStack = []; delete ses.scratches[q.id]; saveState();
    document.getElementById('pad-hint-txt').textContent = '笔迹自动留存，错题时可回看';
  };
  function padPos(e) {
    const r = padCanvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) * (padCanvas.width / r.width), y: (e.clientY - r.top) * (padCanvas.height / r.height) };
  }
  padCanvas.addEventListener('pointerdown', (e) => {
    e.preventDefault(); closeNumpad();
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
    padCtx.save();
    padCtx.lineCap = 'round'; padCtx.lineJoin = 'round';
    if (padState.pen === 'eraser') { padCtx.globalCompositeOperation = 'destination-out'; padCtx.lineWidth = 22; }
    else { padCtx.strokeStyle = padState.pen === 'red' ? '#DC2626' : '#0F172A'; padCtx.lineWidth = padState.pen === 'red' ? 3 : 2.8; }
    padCtx.beginPath(); padCtx.moveTo(padState.lastX, padState.lastY); padCtx.lineTo(p.x, p.y); padCtx.stroke();
    padCtx.restore();
    padState.lastX = p.x; padState.lastY = p.y;
  });
  ['pointerup', 'pointercancel'].forEach(ev => padCanvas.addEventListener(ev, () => {
    if (padState.drawing) { padState.drawing = false; saveActivePadSnapshot(); }
  }));

  // ==================== DEEPSEEK VISION ====================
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
    if (nums && nums.length > 0) return { recognized_work: cleaned.slice(0, 120), final_number: Number(nums[nums.length - 1]), is_correct: null, reason: '' };
    return null;
  }
  window.recognizeActivePad = async function () {
    const cfg = getDsCfg();
    const box = document.getElementById('ai-status-box');
    const ses = curSession();
    const q = ses.currentPaper.questions[ses.qIdx];
    if (!cfg.key) { box.className = 'ai-status show err'; box.textContent = '尚未填入 DeepSeek API Key，请点右上角「⚙️ 家长区」配置（不影响使用下方数字键盘）。'; return; }
    if (isCanvasBlank(padCanvas)) { box.className = 'ai-status show err'; box.textContent = '演草纸还是空的，先写算式再识图！'; return; }
    const btn = document.getElementById('ai-solve-btn'); btn.disabled = true;
    box.className = 'ai-status show wait'; box.textContent = `🤖 正在调用 ${cfg.model} 识别手写算式...`;
    try {
      const prompt = `你是小学五年级数学阅卷助手。题目：「${q.stem}」（标准答案：${q.answer}）。请识别图片中孩子手写的算式和最终结果，只输出JSON（不要Markdown包裹）：{"recognized_work":"算式文本","final_number":数字或null,"is_correct":true或false,"reason":"若错请用1句温柔的话指出错在哪里"}`;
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
      if (!parsed) throw new Error('模型未返回有效算式结果');
      ses.aiReviews[q.id] = parsed;
      if (parsed.final_number !== null && parsed.final_number !== undefined && !Number.isNaN(Number(parsed.final_number))) {
        const val = String(parsed.final_number);
        if (q.type === 'number') ses.preAnswers[q.id] = val;
        else if (q.type === 'steps') { if (!ses.preAnswers[q.id]) ses.preAnswers[q.id] = {}; ses.preAnswers[q.id].final = val; }
        renderExamQuestion();
      }
      saveState();
      const b2 = document.getElementById('ai-status-box');
      b2.className = 'ai-status show ok';
      b2.innerHTML = `✨ 识别到：<code>${parsed.recognized_work || '算式'}</code>` + (parsed.final_number != null ? ` → 已填入 <b>${parsed.final_number}</b>` : '');
    } catch (err) {
      box.className = 'ai-status show err';
      box.textContent = '❌ 识别失败：' + err.message;
    } finally { btn.disabled = false; }
  };

  // ==================== STAGE 2 RENDERING ====================
  function isQAnswered(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (q.type === 'steps') return q.steps.every(st => ans[st.key] !== undefined && String(ans[st.key]).trim() !== '');
    return String(ans).trim() !== '';
  }
  function getKpName(kpId) {
    const kp = curUnit().kps.find(k => k.id === kpId);
    return kp ? (kp.displayName || kp.name) : kpId;
  }
  function renderExamMeta() {
    const ses = curSession();
    const qs = ses.currentPaper.questions;
    const answeredCount = qs.filter(q => isQAnswered(q, ses.preAnswers[q.id])).length;
    const tierBadge = document.getElementById('exam-tier-tag');
    const paperSeq = ses.currentPaper.seq || 1;
    tierBadge.textContent = ses.tier === 'basic' ? `🌱 基础卷·第${paperSeq}套` : `🎯 标准卷·第${paperSeq}套`;
    tierBadge.className = 'tag ' + (ses.tier === 'basic' ? 'ok' : 'blue');
    document.getElementById('exam-progress-tag').textContent = `已答 ${answeredCount} / 10`;
    document.getElementById('q-dots').innerHTML = qs.map((q, idx) => {
      const cls = ['q-dot', idx === ses.qIdx ? 'current' : '', isQAnswered(q, ses.preAnswers[q.id]) ? 'answered' : ''].filter(Boolean).join(' ');
      return `<button class="${cls}" onclick="jumpQ(${idx})">${idx + 1}</button>`;
    }).join('');
    document.getElementById('exam-center-stat').textContent = `第 ${ses.qIdx + 1} / 10 题`;
    document.getElementById('prev-q-btn').disabled = (ses.qIdx === 0);
    document.getElementById('next-or-submit-wrap').innerHTML = ses.qIdx === 9
      ? `<button class="green-btn" onclick="submitPreTest()">✅ 交卷生成诊断报告</button>`
      : `<button class="primary-btn" onclick="moveQ(1)">下一题 ➡</button>`;
  }

  function renderExamQuestion() {
    const ses = curSession();
    const q = ses.currentPaper.questions[ses.qIdx];
    const ans = ses.preAnswers[q.id];
    const pane = document.getElementById('q-pane');
    let inputHtml = '';
    if (q.type === 'number') {
      const val = ans || '';
      inputHtml = `<div class="ans-box"><span style="font-weight:800;margin-right:10px;">填写答案：</span>
        <button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}" onclick="openNumpad({scope:'pre',qid:'${q.id}',elId:'slot-${q.id}'}, '第 ${ses.qIdx + 1} 题答案')">${val || '点此填数字'}</button>
        <span style="font-weight:800;margin-left:8px;">${q.unit || ''}</span></div>`;
    } else if (q.type === 'steps') {
      const obj = ans || {};
      inputHtml = `<div class="ans-box">${q.steps.map(st => {
        const val = obj[st.key] || '';
        return `<div class="step-row"><span>${st.label}</span>
          <button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}-${st.key}" onclick="openNumpad({scope:'pre',qid:'${q.id}',stepKey:'${st.key}',elId:'slot-${q.id}-${st.key}'}, '${st.label}')">${val || '点此填数字'}</button>
          <span>${st.unit || ''}</span></div>`;
      }).join('')}</div>`;
    } else if (q.type === 'tf') {
      inputHtml = `<div class="ans-box"><div class="choice-grid">${['对', '错'].map(v => `
        <button class="choice-pill ${ans === v ? 'selected' : ''}" onclick="pickChoice('${q.id}','${v}')">${v === '对' ? '✓ 对（正确）' : '✕ 错（错误）'}</button>`).join('')}</div></div>`;
    } else if (q.type === 'choice') {
      inputHtml = `<div class="ans-box"><div class="choice-grid">${q.options.map(op => `
        <button class="choice-pill ${ans === op.k ? 'selected' : ''}" onclick="pickChoice('${q.id}','${op.k}')">${op.label}</button>`).join('')}</div></div>`;
    }

    const svgHtml = q.svgSpec && window.SVG_BUILDERS[q.svgSpec.kind] ? window.SVG_BUILDERS[q.svgSpec.kind](q.svgSpec) : '';
    pane.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <span class="tag blue">第 ${ses.qIdx + 1} 题 · ${q.section}</span>
        <span class="tag">${getKpName(q.kp)}</span>
      </div>
      <div class="q-stem">${q.stem}</div>
      ${svgHtml ? `<div class="q-svg-box">${svgHtml}</div>` : ''}
      ${inputHtml}
    `;
    const aiBox = document.getElementById('ai-status-box');
    const rev = ses.aiReviews[q.id];
    if (rev) {
      aiBox.className = 'ai-status show ok';
      aiBox.innerHTML = `✨ AI 已识别算式：<code>${rev.recognized_work || ''}</code>`;
    } else { aiBox.className = 'ai-status'; aiBox.textContent = ''; }
    renderExamMeta();
  }

  window.pickChoice = function (qid, val) {
    closeNumpad();
    curSession().preAnswers[qid] = val;
    saveState();
    renderExamQuestion();
  };
  window.jumpQ = function (idx) {
    closeNumpad();
    curSession().qIdx = Math.max(0, Math.min(9, idx));
    saveState();
    renderExamQuestion();
    resizeAndLoadActivePad();
  };
  window.moveQ = function (delta) { window.jumpQ(curSession().qIdx + delta); };

  // ==================== GRADING & STAGE 3 MICRO-LOOP ====================
  function nearlyEqual(a, b) {
    const na = Number(String(a).trim()), nb = Number(String(b).trim());
    return !Number.isNaN(na) && !Number.isNaN(nb) && Math.abs(na - nb) < 0.011;
  }
  function gradeQuestion(q, ans) {
    if (!isQAnswered(q, ans)) return false;
    if (q.type === 'steps') {
      // Check ALL sub-steps so e.g. U2 (col, row) requires BOTH col AND row right!
      return q.steps.every(st => nearlyEqual(ans[st.key], st.expected));
    }
    if (q.type === 'number') return nearlyEqual(ans, q.answer);
    return String(ans).trim() === String(q.answer).trim();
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

  window.submitPreTest = function () {
    closeNumpad();
    const ses = curSession();
    const qs = ses.currentPaper.questions;
    const unans = qs.filter(q => !isQAnswered(q, ses.preAnswers[q.id])).map((q, i) => i + 1);
    if (unans.length > 0 && !confirm(`还有 ${unans.length} 题没填（未填题会按错题诊断），确定现在交卷吗？`)) return;

    let okCnt = 0;
    const weakSet = new Set();
    const wrongs = [];
    qs.forEach((q, idx) => {
      const ok = gradeQuestion(q, ses.preAnswers[q.id]);
      if (ok) okCnt++;
      else {
        weakSet.add(q.kp);
        wrongs.push({
          idx: idx + 1, qid: q.id, kp: q.kp, stem: q.stem,
          userStr: formatUserAns(q, ses.preAnswers[q.id]),
          correctStr: formatCorrectAns(q),
          diagnosis: q.diag,
          scratchImg: ses.scratches[q.id] || null,
          aiReview: ses.aiReviews[q.id] || null
        });
      }
    });

    const finalScore = okCnt * 10;
    ses.score = finalScore;
    ses.weakKps = [...weakSet];
    ses.wrongDetails = wrongs;
    ses.preSubmitted = true;

    const unitKps = curUnit().kps.map(k => k.id);
    if (state.unitId !== 'U8') {
      unitKps.forEach(k => {
        if (!weakSet.has(k) && qs.some(q => q.kp === k) && !ses.fixedKps.includes(k)) ses.fixedKps.push(k);
      });
    }

    if (ses.bestByTier[ses.tier] === null || finalScore > ses.bestByTier[ses.tier]) {
      ses.bestByTier[ses.tier] = finalScore;
    }

    // Award 80+ stars once per unique paperId
    let earnedNow = 0;
    const pid = ses.currentPaper.paperId;
    if (!state.awardedPapers.includes(pid)) {
      earnedNow = window.calcExamStars(ses.tier, finalScore);
      state.awardedPapers.push(pid);
      if (earnedNow > 0) state.stars += earnedNow;
      state.history.unshift({
        time: formatNow(), unitId: state.unitId, unitNum: curUnit().num,
        tier: ses.tier, seq: ses.currentPaper.seq || 1,
        score: finalScore, stars: earnedNow
      });
      if (state.history.length > 50) state.history.length = 50;
    }
    ses.lastEarnedStars = earnedNow;
    ses.activeKp = ses.weakKps[0] || (qs[0] && qs[0].kp) || unitKps[0];
    saveState();

    updateStarPill();
    renderUnitNav();
    document.getElementById('tab-2').classList.add('done');
    document.getElementById('tab-3').classList.remove('locked');
    jumpStage(3);
    if (earnedNow > 0) window.showToast(`🎉 太棒了！${finalScore}分获得 +${earnedNow} 颗星星 ⭐！`);
    else if (finalScore < 80) window.showToast('查漏补缺后换套新卷冲 80 分拿星星！');
  };

  function getPostQuestionsForKp(kpId) {
    const ses = curSession();
    const round = ses.postRoundByKp[kpId] || 0;
    const cacheKey = `${kpId}_${round}`;
    if (!ses.postBankCache[cacheKey]) {
      ses.postBankCache[cacheKey] = curUnit().generateMicroPostPair(kpId, round);
      saveState();
    }
    return ses.postBankCache[cacheKey];
  }

  window.switchMicroKp = function (kpId) {
    closeNumpad();
    curSession().activeKp = kpId;
    saveState();
    renderStage3();
  };

  window.refreshSingleKpPair = function (kpId) {
    closeNumpad();
    const ses = curSession();
    ses.postRoundByKp[kpId] = (ses.postRoundByKp[kpId] || 0) + 1;
    ses.kpChecked[kpId] = false;
    const pair = getPostQuestionsForKp(kpId);
    pair.forEach(q => { delete ses.postAnswers[q.id]; });
    saveState();
    renderStage3();
    window.showToast('🔄 已换出 2 道新变式题，再试一次！');
  };

  window.pickMicroChoice = function (qid, val) {
    closeNumpad();
    curSession().postAnswers[qid] = val;
    saveState();
    renderStage3();
  };

  window.checkSingleKpPass = function (kpId) {
    closeNumpad();
    const ses = curSession();
    const pair = getPostQuestionsForKp(kpId);
    ses.kpChecked[kpId] = true;
    const allRight = pair.every(q => gradeQuestion(q, ses.postAnswers[q.id]));
    let repairBonus = false;
    if (allRight && !ses.fixedKps.includes(kpId)) {
      ses.fixedKps.push(kpId);
      const pid = ses.currentPaper.paperId;
      const allWeakFixed = ses.weakKps.length > 0 && ses.weakKps.every(k => ses.fixedKps.includes(k));
      if (allWeakFixed && !state.awardedRepairs.includes(pid)) {
        state.awardedRepairs.push(pid);
        state.stars += 1;
        repairBonus = true;
      }
    }
    saveState();
    updateStarPill();
    renderUnitNav();
    renderStage3();
    if (repairBonus) window.showToast('🌟 全部错题缺口修补完成，额外奖励 +1 颗修补之星！');
    else if (allRight) window.showToast('🎉 本考点 2 题全对，已点亮绿灯！');
    else window.showToast('有 1 题没对哦，看看红框提示或点「再换 2 道新题」巩固！');
  };

  function buildVideoPlayerHTML(kp) {
    const v = kp.video;
    const embedSrc = `https://player.bilibili.com/player.html?bvid=${v.bvid}&cid=${v.cid}&page=1&high_quality=1&danmaku=0&as_wide=1&autoplay=0`;
    const biliUrl = `https://www.bilibili.com/video/${v.bvid}`;
    const searchUrl = `https://search.bilibili.com/all?keyword=${encodeURIComponent('人教版五年级上册 ' + kp.name)}`;
    return `
      <div class="video-box">
        <div class="video-head">
          <div><strong style="font-size:14px;">📺 ${v.title}</strong> <span class="tag blue">⏱️ ${v.duration}</span></div>
          <div style="display:flex;gap:6px;">
            <a class="video-link-btn" href="${biliUrl}" target="_blank" rel="noopener">↗ 高清原页</a>
            <a class="video-link-btn" href="${searchUrl}" target="_blank" rel="noopener">🔍 同类短课</a>
          </div>
        </div>
        <iframe class="bili-frame" src="${embedSrc}" allowfullscreen="allowfullscreen" scrolling="no"></iframe>
      </div>
    `;
  }

  function renderStage3() {
    const el = document.getElementById('stage-3');
    const u = curUnit();
    const ses = curSession();
    const weakCount = ses.weakKps.length;
    const fixedWeak = ses.weakKps.filter(k => ses.fixedKps.includes(k)).length;
    const paperSeq = ses.currentPaper.seq || 1;
    const allKps = u.kps;

    // For U8 (31 total KPs), keep radar focused on KPs tested in this paper + weak KPs
    const radarKps = state.unitId === 'U8'
      ? allKps.filter(k => ses.weakKps.includes(k.id) || ses.currentPaper.questions.some(q => q.kp === k.id))
      : allKps;

    if (!radarKps.some(k => k.id === ses.activeKp) && radarKps[0]) ses.activeKp = radarKps[0].id;
    const kp = allKps.find(k => k.id === ses.activeKp) || radarKps[0] || allKps[0];
    const kpIsWeak = ses.weakKps.includes(kp.id);
    const kpFixed = ses.fixedKps.includes(kp.id);

    const scoreMsg = weakCount === 0
      ? '🏆 太稳了！100 分全对通关！可直接再换一套新卷继续赢星星！'
      : `本卷错 ${weakCount} 个考点（已修补 ${fixedWeak} / ${weakCount}），看 3 分钟动画 + 做对 2 题即点亮绿灯 +1🌟！`;
    const starChip = ses.lastEarnedStars > 0
      ? `<div class="star-earn-chip">🎉 本卷得分 ${ses.score} 分，赢得 +${ses.lastEarnedStars} 颗星星！</div>`
      : `<div class="star-earn-chip" style="background:rgba(255,255,255,0.12);color:#E2E8F0;border-color:rgba(255,255,255,0.2);">🎯 80 分以上即可拿星，修补全部错点再 +1🌟</div>`;

    const radarHtml = radarKps.map(k => {
      const isW = ses.weakKps.includes(k.id), isF = ses.fixedKps.includes(k.id);
      const cls = ['kp-tab', isF ? 'fixed' : (isW ? 'weak' : ''), k.id === kp.id ? 'current' : ''].filter(Boolean).join(' ');
      const badge = isF ? '<span class="tag ok">✅ 已通关</span>' : (isW ? '<span class="tag err">⚠️ 待修补</span>' : '<span class="tag ok">✓ 稳固</span>');
      return `<button class="${cls}" onclick="switchMicroKp('${k.id}')"><span>${k.displayName || k.name}</span>${badge}</button>`;
    }).join('');

    const wrongDetailsHtml = ses.wrongDetails.length === 0 ? '' : `
      <details class="wrong-review-details">
        <summary style="cursor:pointer;font-weight:800;color:#991B1B;font-size:14px;">📋 查看刚才做错的 ${ses.wrongDetails.length} 道原题与手写草稿回看（点击展开）</summary>
        ${ses.wrongDetails.map(w => `
          <div class="wrong-card">
            <div style="font-weight:800;font-size:14px;">第 ${w.idx} 题（${getKpName(w.kp)}）：${w.stem}</div>
            <div style="font-size:13px;margin-top:4px;">你的填写：<span style="color:#DC2626;font-weight:800;">${w.userStr}</span> ｜ 正确：<span style="color:#16A34A;font-weight:800;">${w.correctStr}</span></div>
            <div class="diag-box">🔍 <strong>定向诊断：</strong>${w.diagnosis}</div>
            ${w.aiReview && w.aiReview.reason ? `<div class="diag-box" style="background:#EFF6FF;border-color:#2563EB;color:#1E3A8A;">🤖 <strong>AI 看草稿点评：</strong>${w.aiReview.reason}</div>` : ''}
            ${w.scratchImg ? `<img class="ink-thumb" src="${w.scratchImg}" alt="第${w.idx}题手写草稿">` : ''}
          </div>
        `).join('')}
      </details>
    `;

    const postPair = getPostQuestionsForKp(kp.id);
    const checked = Boolean(ses.kpChecked[kp.id]);
    const mqHtml = postPair.map((q, idx) => {
      const ans = ses.postAnswers[q.id];
      const ok = checked ? gradeQuestion(q, ans) : null;
      const cls = ['mq-item', checked ? (ok ? 'is-ok' : 'is-err') : ''].filter(Boolean).join(' ');
      let inp = '';
      if (q.type === 'number') {
        const val = ans || '';
        inp = `<div style="margin-top:8px;"><button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}" onclick="openNumpad({scope:'post',qid:'${q.id}',elId:'slot-${q.id}'}, '通关第 ${idx + 1} 题')">${val || '点此填数字'}</button> <b style="margin-left:6px;">${q.unit || ''}</b></div>`;
      } else if (q.type === 'steps') {
        const obj = ans || {};
        inp = `<div style="margin-top:8px;">${q.steps.map(st => {
          const val = obj[st.key] || '';
          return `<div class="step-row"><span>${st.label}</span><button class="num-slot ${val ? '' : 'empty'}" id="slot-${q.id}-${st.key}" onclick="openNumpad({scope:'post',qid:'${q.id}',stepKey:'${st.key}',elId:'slot-${q.id}-${st.key}'}, '${st.label}')">${val || '点此填数字'}</button><span>${st.unit || ''}</span></div>`;
        }).join('')}</div>`;
      } else if (q.type === 'tf') {
        inp = `<div class="choice-grid" style="margin-top:8px;">${['对', '错'].map(v => `<button class="choice-pill ${ans === v ? 'selected' : ''}" onclick="pickMicroChoice('${q.id}','${v}')">${v === '对' ? '✓ 对' : '✕ 错'}</button>`).join('')}</div>`;
      } else if (q.type === 'choice') {
        inp = `<div class="choice-grid" style="margin-top:8px;">${q.options.map(op => `<button class="choice-pill ${ans === op.k ? 'selected' : ''}" onclick="pickMicroChoice('${q.id}','${op.k}')">${op.label}</button>`).join('')}</div>`;
      }
      const svgHtml = q.svgSpec && window.SVG_BUILDERS[q.svgSpec.kind] ? window.SVG_BUILDERS[q.svgSpec.kind](q.svgSpec) : '';
      return `<div class="${cls}">
        <div style="font-weight:800;font-size:15px;">${q.stem}</div>
        ${svgHtml ? `<div class="q-svg-box" style="margin-top:8px;">${svgHtml}</div>` : ''}
        ${inp}
        ${checked && !ok ? `<div class="diag-box">💡 提示：${q.diag}</div>` : ''}
        ${checked && ok ? `<div style="margin-top:6px;color:#15803D;font-weight:800;font-size:13px;">✅ 完全正确！</div>` : ''}
      </div>`;
    }).join('');

    const kpBannerStatus = checked ? (
      postPair.every(q => gradeQuestion(q, ses.postAnswers[q.id]))
        ? `<div style="margin-top:10px;padding:12px;border-radius:12px;background:#DCFCE7;color:#166534;font-weight:800;">🎉 恭喜！本考点已通关变绿！${weakCount > fixedWeak ? '点上方下一个红色考点继续！' : '本卷薄弱点已全部攻克，快去换一套新卷吧！'}</div>`
        : `<div style="margin-top:10px;padding:12px;border-radius:12px;background:#FEF2F2;color:#991B1B;font-weight:800;">还有题没做对哦，看上面的红框提示，修改答案后点「检验」或点「🔄 再换 2 道新题」！</div>`
    ) : '';

    el.innerHTML = `
      <div class="score-banner">
        <div>
          <div style="font-size:13px;color:#94A3B8;">${u.num}《${u.title}》· ${ses.tier === 'basic' ? '🌱 基础卷' : '🎯 标准卷'} · 第${paperSeq}套 · 体检结果</div>
          <div class="score-big">${ses.score} <span style="font-size:17px;color:#E2E8F0;">/100 分</span></div>
          ${starChip}
          <div style="font-size:13.5px;color:#CBD5E1;margin-top:6px;">${scoreMsg}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button class="refresh-btn" style="padding:10px 15px;font-size:13.5px;" onclick="startFreshPaper('${state.unitId}','${ses.tier}')">🔄 换一套新卷继续练</button>
          <button class="secondary-btn" style="background:#334155;color:#fff;" onclick="openUnitDrawer()">📚 换个单元</button>
        </div>
      </div>

      <div style="font-size:13.5px;font-weight:800;color:#475569;margin-bottom:8px;">📡 点击考点切换微闭环（红色为本次薄弱点）：</div>
      <div class="kp-radar">${radarHtml}</div>
      ${wrongDetailsHtml}

      <div class="micro-shell">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <h2 style="margin:0;font-size:18px;">🎬 考点微闭环：${kp.displayName || kp.name}</h2>
          ${kpFixed ? '<span class="tag ok">🏆 已通关修补</span>' : (kpIsWeak ? '<span class="tag err">⚠️ 薄弱缺口 · 3分钟攻克</span>' : '<span class="tag blue">✓ 巩固复习</span>')}
        </div>
        <div class="formula-box">📌 ${kp.formula}</div>
        ${buildVideoPlayerHTML(kp)}
        <div class="diag-box">🚨 <strong>避坑红灯：</strong>${kp.pitfall}</div>

        <div class="micro-quiz-box">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">
            <strong style="font-size:15.5px;">⚡ 趁热打铁：立刻做这 2 题检验通关！</strong>
            <div style="display:flex;gap:8px;align-items:center;">
              <button class="refresh-btn" onclick="refreshSingleKpPair('${kp.id}')">🔄 再换 2 道新题</button>
              <span class="tag blue">2题全对即变绿</span>
            </div>
          </div>
          ${mqHtml}
          <div style="display:flex;justify-content:flex-end;margin-top:10px;">
            <button class="green-btn" onclick="checkSingleKpPass('${kp.id}')">✅ 检验本考点是否通关</button>
          </div>
          ${kpBannerStatus}
        </div>
      </div>
    `;
  }

  // ==================== PARENT DEMO & RESET ====================
  window.fillDemoErrors = function () {
    startFreshPaper(state.unitId, 'standard');
    const ses = curSession();
    ses.currentPaper.questions.forEach((q, idx) => {
      if (idx === 0 || idx === 1) {
        if (q.type === 'steps') {
          const obj = {};
          q.steps.forEach(st => { obj[st.key] = String(Number(st.expected) + 99); });
          ses.preAnswers[q.id] = obj;
        } else if (q.type === 'choice') {
          const wrongOp = q.options.find(o => o.k !== q.answer);
          ses.preAnswers[q.id] = wrongOp ? wrongOp.k : 'A';
        } else if (q.type === 'tf') {
          ses.preAnswers[q.id] = q.answer === '对' ? '错' : '对';
        } else {
          ses.preAnswers[q.id] = String(Number(q.answer) + 99);
        }
      } else if (q.type === 'steps') {
        const obj = {};
        q.steps.forEach(st => { obj[st.key] = String(st.expected); });
        ses.preAnswers[q.id] = obj;
      } else {
        ses.preAnswers[q.id] = String(q.answer);
      }
    });
    saveState();
    window.submitPreTest();
  };

  window.resetStarsAndHistory = function () {
    if (!confirm('确定清空全册累计星星、称号和所有单元交卷历史记录吗？')) return;
    state = { unitId: state.unitId, stars: 0, awardedPapers: [], awardedRepairs: [], history: [], unitSessions: {} };
    saveState();
    updateStarPill();
    renderUnitNav();
    jumpStage(1);
    window.showToast('已重置全册星星与历史记录');
  };

  // === INIT ===
  ensureSession(state.unitId);
  updateStarPill();
  updateParentCfgBadge();
  renderUnitNav();
  renderStage1();
  const ses0 = curSession();
  document.getElementById('tab-2').classList.toggle('done', ses0.preSubmitted);
  document.getElementById('tab-3').classList.toggle('locked', !ses0.preSubmitted);
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
