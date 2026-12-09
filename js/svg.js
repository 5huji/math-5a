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

  // ===== 第四单元：三角形边与角 =====
  triAngles: ({ a1, a2, ask = '?' }) => `<svg viewBox="0 0 270 125" style="max-width:250px;">
    <polygon points="45,102 225,102 125,24" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5"/>
    <text x="64" y="96" font-size="12" font-weight="800" fill="#1E293B">${a1}°</text>
    <text x="194" y="96" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">${a2}°</text>
    <text x="125" y="48" font-size="13" font-weight="900" fill="#2563EB" text-anchor="middle">${ask}</text>
  </svg>`,

  // ===== 第六单元：多边形面积系列 =====
  paraSlant: ({ a, s, h }) => `<svg viewBox="0 0 320 132" style="max-width:290px;"><polygon points="75,24 235,24 195,100 35,100" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/><line x1="75" y1="24" x2="75" y2="100" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/><polyline points="75,90 85,90 85,100" fill="none" stroke="#DC2626" stroke-width="2"/><text x="115" y="119" font-size="13" font-weight="800" fill="#1E293B" text-anchor="middle">底 ${a} cm</text><text x="84" y="66" font-size="12.5" font-weight="800" fill="#DC2626">高 ${h} cm</text><text x="223" y="68" font-size="12" font-weight="700" fill="#475569">斜边 ${s} cm</text></svg>`,
  triInv: ({ a, area }) => `<svg viewBox="0 0 300 132" style="max-width:270px;"><polygon points="45,102 255,102 150,24" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5"/><line x1="150" y1="24" x2="150" y2="102" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,4"/><polyline points="150,92 160,92 160,102" fill="none" stroke="#2563EB" stroke-width="2"/><text x="150" y="121" font-size="13" font-weight="800" fill="#1E293B" text-anchor="middle">底 ${a} cm</text><text x="160" y="74" font-size="12.5" font-weight="800" fill="#2563EB">高 ? cm</text><text x="24" y="34" font-size="12.5" font-weight="800" fill="#BE185D">面积 ${area} cm²</text></svg>`,
  rtTri: ({ a, b, c }) => `<svg viewBox="0 0 280 128" style="max-width:255px;"><polygon points="58,20 58,104 202,104" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/><polyline points="58,92 70,92 70,104" fill="none" stroke="#16A34A" stroke-width="2"/><text x="48" y="66" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="end">${a} cm</text><text x="130" y="122" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">${b} cm</text><text x="142" y="56" font-size="12.5" font-weight="800" fill="#64748B">${c} cm</text></svg>`,
  trap: ({ a, b, h }) => `<svg viewBox="0 0 300 130" style="max-width:270px;"><polygon points="88,26 202,26 248,102 42,102" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2.5"/><line x1="88" y1="26" x2="88" y2="102" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/><polyline points="88,92 98,92 98,102" fill="none" stroke="#DC2626" stroke-width="2"/><text x="145" y="19" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">上底 ${a}</text><text x="145" y="121" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">下底 ${b}</text><text x="96" y="69" font-size="12" font-weight="800" fill="#DC2626">高 ${h}</text></svg>`,
  house: ({ l, w, th }) => `<svg viewBox="0 0 280 142" style="max-width:255px;"><rect x="75" y="66" width="130" height="58" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><polygon points="75,66 205,66 140,22" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/><line x1="140" y1="22" x2="140" y2="66" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/><text x="140" y="138" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">长 ${l} m</text><text x="213" y="99" font-size="12" font-weight="800" fill="#1E293B">宽 ${w} m</text><text x="146" y="50" font-size="11.5" font-weight="800" fill="#DC2626">高 ${th} m</text></svg>`,
  cutRect: ({ l, w, ca, ch }) => `<svg viewBox="0 0 280 132" style="max-width:260px;"><polygon points="55,24 175,24 225,62 225,104 55,104" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><polygon points="175,24 225,24 225,62" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="4,3"/><text x="140" y="121" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">总长 ${l} cm</text><text x="46" y="68" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">宽 ${w} cm</text><text x="200" y="17" font-size="11" font-weight="800" fill="#DC2626" text-anchor="middle">剪底${ca}</text><text x="232" y="48" font-size="11" font-weight="800" fill="#DC2626">高${ch}</text></svg>`,
  lShape: ({ l, w, cl, cw }) => `<svg viewBox="0 0 280 132" style="max-width:255px;"><polygon points="55,24 165,24 165,58 225,58 225,104 55,104" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/><rect x="165" y="24" width="60" height="34" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/><text x="140" y="121" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">总长 ${l} m</text><text x="46" y="68" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">宽 ${w} m</text><text x="195" y="18" font-size="11" font-weight="800" fill="#DC2626" text-anchor="middle">缺口长${cl}</text><text x="231" y="45" font-size="11" font-weight="800" fill="#DC2626">宽${cw}</text></svg>`,
  fence: ({ tot, h }) => `<svg viewBox="0 0 290 128" style="max-width:265px;"><line x1="55" y1="14" x2="55" y2="112" stroke="#64748B" stroke-width="6"/><text x="41" y="66" font-size="12" font-weight="800" fill="#475569" text-anchor="end">墙</text><polygon points="58,28 168,28 212,102 58,102" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/><text x="46" y="70" font-size="12" font-weight="800" fill="#DC2626" text-anchor="end">高 ${h} m</text><text x="168" y="121" font-size="12" font-weight="800" fill="#15803D" text-anchor="middle">三面篱笆总长 ${tot} m</text></svg>`,
  // 第七单元：字母表达图形
  ringPath: ({ xLabel = 'x', pathW = 1 }) => `<svg viewBox="0 0 240 124" style="max-width:220px;">
    <rect x="44" y="14" width="152" height="96" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
    <rect x="64" y="34" width="112" height="56" rx="2" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
    <text x="120" y="66" font-size="12.5" font-weight="800" fill="#1E3A8A" text-anchor="middle">内正方形边长 ${xLabel}</text>
    <text x="198" y="64" font-size="11.5" font-weight="800" fill="#B45309">路宽 ${pathW}m</text>
  </svg>`
};
