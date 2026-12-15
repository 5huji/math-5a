// 全册动态 SVG 图元渲染器（西师大版五上 2022课标新版）
window.SVG_BUILDERS = {
  // ===== 第一单元：百格涂色 / 数轴定位 =====
  grid100: ({ shaded = 23 }) => {
    let cells = '';
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        const idx = c * 10 + r;
        const fill = idx < shaded ? '#60A5FA' : '#FFFFFF';
        cells += `<rect x="${20 + c * 14}" y="${10 + r * 14}" width="14" height="14" fill="${fill}" stroke="#94A3B8" stroke-width="0.8"/>`;
      }
    }
    return `<svg viewBox="0 0 180 160" style="max-width:170px;">${cells}</svg>`;
  },

  numberLine: ({ start = 0, step = 0.1, markIndex = 6 }) => {
    // 10小格代表1个step -> 共2大格20小格
    const x0 = 24, x1 = 296, y = 46;
    const w = x1 - x0;
    let ticks = '';
    for (let i = 0; i <= 20; i++) {
      const tx = x0 + (w * i) / 20;
      const tall = i % 10 === 0 ? 12 : i % 5 === 0 ? 8 : 5;
      ticks += `<line x1="${tx}" y1="${y - tall}" x2="${tx}" y2="${y + 2}" stroke="#334155" stroke-width="${i % 10 === 0 ? 2 : 1}"/>`;
      if (i % 10 === 0) {
        const val = window.r2(start + (i / 10) * step);
        ticks += `<text x="${tx}" y="${y + 18}" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">${val}</text>`;
      }
    }
    const mx = x0 + (w * markIndex) / 20;
    return `<svg viewBox="0 0 320 76" style="max-width:300px;">
      <line x1="${x0 - 8}" y1="${y}" x2="${x1 + 10}" y2="${y}" stroke="#1E293B" stroke-width="2"/>
      ${ticks}
      <line x1="${mx}" y1="10" x2="${mx}" y2="${y - 12}" stroke="#DC2626" stroke-width="2.2"/>
      <polygon points="${mx},${y - 8} ${mx - 4},${y - 15} ${mx + 4},${y - 15}" fill="#DC2626"/>
      <text x="${mx}" y="12" font-size="11.5" font-weight="900" fill="#DC2626" text-anchor="middle">?</text>
    </svg>`;
  },

  // ===== 第二单元：方格坐标图 + 旋转指针/图形 =====
  coordGrid: ({ points, cols = 6, rows = 5, arrow }) => {
    const cw = 36, ch = 26, ox = 36, oy = 14;
    const w = ox + cols * cw + 18, h = oy + rows * ch + 28;
    let lines = '';
    for (let c = 1; c <= cols; c++) {
      const gx = ox + (c - 0.5) * cw;
      lines += `<line x1="${gx}" y1="${oy}" x2="${gx}" y2="${oy + rows * ch}" stroke="#CBD5E1" stroke-width="1"/>`;
      lines += `<text x="${gx}" y="${oy + rows * ch + 18}" font-size="11.5" font-weight="800" fill="#2563EB" text-anchor="middle">${c}</text>`;
    }
    for (let r = 1; r <= rows; r++) {
      const gy = oy + (rows - r + 0.5) * ch;
      lines += `<line x1="${ox}" y1="${gy}" x2="${ox + cols * cw}" y2="${gy}" stroke="#CBD5E1" stroke-width="1"/>`;
      lines += `<text x="${ox - 12}" y="${gy + 4}" font-size="11.5" font-weight="800" fill="#16A34A" text-anchor="middle">${r}</text>`;
    }
    let arrowSvg = '';
    if (arrow) {
      const x1 = ox + (arrow.from[0] - 0.5) * cw, y1 = oy + (rows - arrow.from[1] + 0.5) * ch;
      const x2 = ox + (arrow.to[0] - 0.5) * cw, y2 = oy + (rows - arrow.to[1] + 0.5) * ch;
      arrowSvg = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#F59E0B" stroke-width="2.5" stroke-dasharray="4,3"/>`;
    }
    const ptsSvg = (points || []).map(p => {
      const px = ox + (p.x - 0.5) * cw, py = oy + (rows - p.y + 0.5) * ch, col = p.color || '#DC2626';
      return `<circle cx="${px}" cy="${py}" r="7" fill="${col}" stroke="#fff" stroke-width="1.5"/>
        <text x="${px + 10}" y="${py - 5}" font-size="12" font-weight="900" fill="${col}">${p.label || ''}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${w} ${h}" style="max-width:300px;"><rect x="${ox}" y="${oy}" width="${cols * cw}" height="${rows * ch}" fill="#FFFFFF" stroke="#94A3B8" rx="4"/>${lines}${arrowSvg}${ptsSvg}<text x="${ox + cols * cw - 6}" y="${oy + rows * ch + 18}" font-size="10.5" font-weight="700" fill="#64748B">(列)</text><text x="12" y="${oy + 10}" font-size="10.5" font-weight="700" fill="#64748B">(行)</text></svg>`;
  },

  clockAngle: ({ fromH = 12, toH = 3 }) => {
    const cx = 70, cy = 62, r = 46;
    const ang = h => ((h % 12) / 12) * Math.PI * 2 - Math.PI / 2;
    const x1 = cx + 32 * Math.cos(ang(fromH)), y1 = cy + 32 * Math.sin(ang(fromH));
    const x2 = cx + 32 * Math.cos(ang(toH)), y2 = cy + 32 * Math.sin(ang(toH));
    return `<svg viewBox="0 0 260 124" style="max-width:250px;">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
      <text x="${cx}" y="${cy - 32}" font-size="11" font-weight="800" fill="#1E293B" text-anchor="middle">12</text>
      <text x="${cx + 35}" y="${cy + 4}" font-size="11" font-weight="800" fill="#1E293B" text-anchor="middle">3</text>
      <text x="${cx}" y="${cy + 39}" font-size="11" font-weight="800" fill="#1E293B" text-anchor="middle">6</text>
      <text x="${cx - 35}" y="${cy + 4}" font-size="11" font-weight="800" fill="#1E293B" text-anchor="middle">9</text>
      <line x1="${cx}" y1="${cy}" x2="${x1}" y2="${y1}" stroke="#94A3B8" stroke-width="3" stroke-dasharray="3,2"/>
      <line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="#DC2626" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="${cx}" cy="${cy}" r="3.5" fill="#1E293B"/>
      <text x="190" y="55" font-size="13" font-weight="800" fill="#1E3A8A" text-anchor="middle">从 ${fromH}:00 到 ${toH}:00</text>
      <text x="190" y="77" font-size="12" font-weight="700" fill="#64748B" text-anchor="middle">顺时针旋转了几度？</text>
    </svg>`;
  },

  // ===== 第二单元：图形变换示意图（平移 + 旋转） =====
  transformDemo: ({ shiftDir = '向右', shiftSteps = 4, rotDir = '顺时针', rotDeg = 90 }) => {
    const isDown = shiftDir === '向下';
    const fig1 = isDown
      ? `<polygon points="32,46 72,46 72,18" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="58" y="40" font-size="11.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">图①</text>`
      : `<polygon points="22,86 64,86 64,52" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><text x="50" y="79" font-size="11.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">图①</text>`;
    const arrow = isDown
      ? `<line x1="52" y1="50" x2="52" y2="66" stroke="#F59E0B" stroke-width="2.4" stroke-dasharray="3,2"/><polygon points="52,70 47,63 57,63" fill="#F59E0B"/><text x="90" y="62" font-size="10.5" font-weight="800" fill="#B45309">向下 ${shiftSteps} 格</text>`
      : `<line x1="70" y1="70" x2="108" y2="70" stroke="#F59E0B" stroke-width="2.4" stroke-dasharray="4,3"/><polygon points="113,70 105,65 105,75" fill="#F59E0B"/><text x="90" y="61" font-size="10.5" font-weight="800" fill="#B45309" text-anchor="middle">向右 ${shiftSteps} 格</text>`;
    const mid = isDown
      ? `<polygon points="32,102 72,102 72,74" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4,3"/><circle cx="72" cy="102" r="4.5" fill="#DC2626"/><text x="72" y="114" font-size="11" font-weight="900" fill="#DC2626" text-anchor="middle">O</text>`
      : `<polygon points="118,86 160,86 160,52" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4,3"/><circle cx="160" cy="86" r="4.5" fill="#DC2626"/><text x="160" y="101" font-size="11" font-weight="900" fill="#DC2626" text-anchor="middle">O</text>`;
    const ox = isDown ? 72 : 160, oy = isDown ? 102 : 86;
    const fig2 = rotDir === '顺时针'
      ? `<polygon points="${ox},${oy} ${ox + 34},${oy} ${ox},${oy - 42}" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/><text x="${ox + 16}" y="${oy - 10}" font-size="11.5" font-weight="900" fill="#15803D" text-anchor="middle">图②</text>`
      : `<polygon points="${ox},${oy} ${ox + 42},${oy} ${ox + 42},${oy - 34}" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/><text x="${ox + 26}" y="${oy - 10}" font-size="11.5" font-weight="900" fill="#15803D" text-anchor="middle">图②</text>`;
    const arc = rotDir === '顺时针'
      ? `<path d="M ${ox - 12},${oy - 46} A 26,26 0 0,1 ${ox + 18},${oy - 38}" fill="none" stroke="#DC2626" stroke-width="2"/><polygon points="${ox + 21},${oy - 36} ${ox + 13},${oy - 37} ${ox + 18},${oy - 44}" fill="#DC2626"/>`
      : `<path d="M ${ox + 18},${oy - 38} A 26,26 0 0,0 ${ox - 12},${oy - 46}" fill="none" stroke="#DC2626" stroke-width="2"/><polygon points="${ox - 15},${oy - 45} ${ox - 7},${oy - 43} ${ox - 11},${oy - 51}" fill="#DC2626"/>`;
    return `<svg viewBox="0 0 260 120" style="max-width:255px;">
      <rect x="6" y="6" width="248" height="108" rx="8" fill="#FFFFFF" stroke="#CBD5E1"/>
      ${fig1}${arrow}${mid}${fig2}${arc}
      <text x="${ox + 28}" y="${oy - 52}" font-size="10.5" font-weight="800" fill="#DC2626" text-anchor="middle">绕点O ${rotDir}${rotDeg}°</text>
    </svg>`;
  },

  // ===== 第四单元：三角形边与角 =====
  triAngles: ({ a1, a2, ask = '?' }) => `<svg viewBox="0 0 270 125" style="max-width:250px;">
    <polygon points="45,102 225,102 125,24" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5"/>
    <text x="64" y="96" font-size="12" font-weight="800" fill="#1E293B">${a1}°</text>
    <text x="194" y="96" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">${a2}°</text>
    <text x="125" y="48" font-size="13" font-weight="900" fill="#2563EB" text-anchor="middle">${ask}</text>
  </svg>`,

  rtTriAngles: ({ a1, ask = '?' }) => `<svg viewBox="0 0 270 128" style="max-width:250px;">
    <polygon points="56,22 56,104 222,104" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5"/>
    <polyline points="56,90 70,90 70,104" fill="none" stroke="#DB2777" stroke-width="2.2"/>
    <text x="74" y="97" font-size="11.5" font-weight="800" fill="#BE185D">90°</text>
    <text x="188" y="97" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="end">${a1}°</text>
    <text x="68" y="54" font-size="13" font-weight="900" fill="#2563EB">${ask}</text>
  </svg>`,

  // ===== 第六单元：多边形面积系列 =====
  paraSlant: ({ a, s, h }) => `<svg viewBox="0 0 320 132" style="max-width:290px;"><polygon points="75,24 235,24 195,100 35,100" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/><line x1="75" y1="24" x2="75" y2="100" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/><polyline points="75,90 85,90 85,100" fill="none" stroke="#DC2626" stroke-width="2"/><text x="115" y="119" font-size="13" font-weight="800" fill="#1E293B" text-anchor="middle">底 ${a} cm</text><text x="84" y="66" font-size="12.5" font-weight="800" fill="#DC2626">高 ${h} cm</text><text x="223" y="68" font-size="12" font-weight="700" fill="#475569">斜边 ${s} cm</text></svg>`,
  triInv: ({ a, area }) => `<svg viewBox="0 0 300 132" style="max-width:270px;"><polygon points="45,102 255,102 150,24" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5"/><line x1="150" y1="24" x2="150" y2="102" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,4"/><polyline points="150,92 160,92 160,102" fill="none" stroke="#2563EB" stroke-width="2"/><text x="150" y="121" font-size="13" font-weight="800" fill="#1E293B" text-anchor="middle">底 ${a} cm</text><text x="160" y="74" font-size="12.5" font-weight="800" fill="#2563EB">高 ? cm</text><text x="24" y="34" font-size="12.5" font-weight="800" fill="#BE185D">面积 ${area} cm²</text></svg>`,
  rtTri: ({ a, b, c }) => `<svg viewBox="0 0 280 128" style="max-width:255px;"><polygon points="58,20 58,104 202,104" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/><polyline points="58,92 70,92 70,104" fill="none" stroke="#16A34A" stroke-width="2"/><text x="48" y="66" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="end">${a} cm</text><text x="130" y="122" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">${b} cm</text><text x="142" y="56" font-size="12.5" font-weight="800" fill="#64748B">${c} cm</text></svg>`,
  trap: ({ a, b, h }) => `<svg viewBox="0 0 300 130" style="max-width:270px;"><polygon points="88,26 202,26 248,102 42,102" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2.5"/><line x1="88" y1="26" x2="88" y2="102" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/><polyline points="88,92 98,92 98,102" fill="none" stroke="#DC2626" stroke-width="2"/><text x="145" y="19" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">上底 ${a}</text><text x="145" y="121" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">下底 ${b}</text><text x="96" y="69" font-size="12" font-weight="800" fill="#DC2626">高 ${h}</text></svg>`,
  house: ({ l, w, th }) => `<svg viewBox="0 0 280 142" style="max-width:255px;"><rect x="75" y="66" width="130" height="58" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><polygon points="75,66 205,66 140,22" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/><line x1="140" y1="22" x2="140" y2="66" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/><text x="140" y="138" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">长 ${l} m</text><text x="213" y="99" font-size="12" font-weight="800" fill="#1E293B">宽 ${w} m</text><text x="146" y="50" font-size="11.5" font-weight="800" fill="#DC2626">高 ${th} m</text></svg>`,
  cutRect: ({ l, w, ca, ch }) => `<svg viewBox="0 0 280 132" style="max-width:260px;"><polygon points="55,24 175,24 225,62 225,104 55,104" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><polygon points="175,24 225,24 225,62" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="4,3"/><text x="140" y="121" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">总长 ${l} cm</text><text x="46" y="68" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">宽 ${w} cm</text><text x="200" y="17" font-size="11" font-weight="800" fill="#DC2626" text-anchor="middle">剪底${ca}</text><text x="232" y="48" font-size="11" font-weight="800" fill="#DC2626">高${ch}</text></svg>`,
  lShape: ({ l, w, cl, cw }) => `<svg viewBox="0 0 280 132" style="max-width:255px;"><polygon points="55,24 165,24 165,58 225,58 225,104 55,104" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/><rect x="165" y="24" width="60" height="34" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/><text x="140" y="121" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">总长 ${l} m</text><text x="46" y="68" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">宽 ${w} m</text><text x="195" y="18" font-size="11" font-weight="800" fill="#DC2626" text-anchor="middle">缺口长${cl}</text><text x="231" y="45" font-size="11" font-weight="800" fill="#DC2626">宽${cw}</text></svg>`,
  fence: ({ tot, h }) => `<svg viewBox="0 0 300 132" style="max-width:275px;">
    <polygon points="62,26 172,26 220,100 62,100" fill="#DCFCE7"/>
    <polyline points="172,26 62,26 62,100 220,100" fill="none" stroke="#16A34A" stroke-width="3" stroke-linejoin="round"/>
    <polyline points="62,90 72,90 72,100" fill="none" stroke="#DC2626" stroke-width="2"/>
    <polyline points="62,36 72,36 72,26" fill="none" stroke="#DC2626" stroke-width="1.6"/>
    <line x1="164" y1="14" x2="229" y2="114" stroke="#64748B" stroke-width="6" stroke-linecap="round"/>
    <text x="52" y="68" font-size="12.5" font-weight="800" fill="#DC2626" text-anchor="end">高 ${h} m</text>
    <text x="117" y="19" font-size="11.5" font-weight="800" fill="#15803D" text-anchor="middle">上底（篱笆）</text>
    <text x="218" y="56" font-size="12" font-weight="800" fill="#475569">斜腰靠墙</text>
    <text x="218" y="72" font-size="10.5" font-weight="700" fill="#64748B">（不围篱笆）</text>
    <text x="140" y="122" font-size="12" font-weight="800" fill="#15803D" text-anchor="middle">三面绿线篱笆总长 ${tot} m</text>
  </svg>`,
  gridEst: ({ cw = 4, rh = 3, cellArea = 1, unit = 'cm²' }) => {
    const cols = cw + 2, rows = rh + 2, sz = 24, ox = 16, oy = 12;
    const gx = c => ox + c * sz, gy = r => oy + r * sz;
    let grid = '';
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        grid += `<rect x="${gx(c)}" y="${gy(r)}" width="${sz}" height="${sz}" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>`;
      }
    }
    const c0 = 1, r0 = 1;
    const pts = [
      [c0, r0], [c0 + 1, r0 - 0.55], [c0 + cw - 1, r0 - 0.55], [c0 + cw, r0],
      [c0 + cw + 0.55, r0 + 0.5], [c0 + cw + 0.55, r0 + rh - 0.5], [c0 + cw, r0 + rh],
      [c0 + cw - 1, r0 + rh + 0.55], [c0 + 1, r0 + rh + 0.55], [c0, r0 + rh],
      [c0 - 0.55, r0 + rh - 0.5], [c0 - 0.55, r0 + 0.5]
    ].map(([c, r]) => `${gx(c).toFixed(1)},${gy(r).toFixed(1)}`).join(' ');
    const w = ox * 2 + cols * sz, h = oy + rows * sz + 26;
    const full = cw * rh, half = 2 * (cw + rh);
    return `<svg viewBox="0 0 ${w} ${h}" style="max-width:270px;">
      ${grid}
      <polygon points="${pts}" fill="rgba(34,197,94,0.34)" stroke="#15803D" stroke-width="2.2" stroke-linejoin="round"/>
      <text x="${w / 2}" y="${h - 8}" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle">每格 ${cellArea} ${unit}（满格 ${full} 格，不满一格 ${half} 格）</text>
    </svg>`;
  },
  // 第七单元：字母表达图形
  ringPath: ({ xLabel = 'x', pathW = 1 }) => `<svg viewBox="0 0 240 124" style="max-width:220px;">
    <rect x="44" y="14" width="152" height="96" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
    <rect x="64" y="34" width="112" height="56" rx="2" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
    <text x="120" y="66" font-size="12.5" font-weight="800" fill="#1E3A8A" text-anchor="middle">内正方形边长 ${xLabel}</text>
    <text x="198" y="64" font-size="11.5" font-weight="800" fill="#B45309">路宽 ${pathW}m</text>
  </svg>`
};
