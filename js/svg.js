// 全册 SVG 图形实时渲染器（参数化联动，数字变化图形同步更新）
window.SVG_BUILDERS = {
  // ===== 第一/三单元：小数点移动 / 竖式放大对比框 =====
  decShift: ({ a, b, mode }) => {
    const isDiv = mode === 'div';
    const factor = isDiv ? (String(b).includes('.') ? Math.pow(10, String(b).split('.')[1].length) : 10) : 10;
    const title = isDiv ? `除数扩大 ${factor} 倍变整数，被除数也同步 ×${factor}` : `按整数先算，再看因数一共有几位小数`;
    return `<svg viewBox="0 0 360 118" style="max-width:340px;">
      <rect x="8" y="10" width="344" height="98" rx="12" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
      <text x="180" y="34" font-size="12.5" font-weight="800" fill="#1E3A8A" text-anchor="middle">${title}</text>
      <rect x="26" y="48" width="132" height="44" rx="10" fill="#FFFFFF" stroke="#CBD5E1"/>
      <text x="92" y="76" font-size="16" font-weight="900" fill="#1E293B" text-anchor="middle">${a} ${isDiv ? '÷' : '×'} ${b}</text>
      <text x="180" y="75" font-size="18" font-weight="900" fill="#2563EB" text-anchor="middle">➡</text>
      <rect x="202" y="48" width="132" height="44" rx="10" fill="#FEFCE8" stroke="#FACC15"/>
      <text x="268" y="76" font-size="15" font-weight="900" fill="#854D0E" text-anchor="middle">${isDiv ? `${window.r2(a * factor)} ÷ ${window.r2(b * factor)}` : '整数算完点小数点'}</text>
    </svg>`;
  },

  // ===== 第二单元：方格坐标图（先列后行） =====
  coordGrid: ({ points, cols = 6, rows = 5, arrow }) => {
    // points: [{ x, y, label, color }] (1-indexed col x, row y)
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
      const px = ox + (p.x - 0.5) * cw;
      const py = oy + (rows - p.y + 0.5) * ch;
      const col = p.color || '#DC2626';
      return `<circle cx="${px}" cy="${py}" r="7" fill="${col}" stroke="#fff" stroke-width="1.5"/>
        <text x="${px + 10}" y="${py - 5}" font-size="12" font-weight="900" fill="${col}">${p.label || ''}</text>`;
    }).join('');
    return `<svg viewBox="0 0 ${w} ${h}" style="max-width:300px;">
      <rect x="${ox}" y="${oy}" width="${cols * cw}" height="${rows * ch}" fill="#FFFFFF" stroke="#94A3B8" rx="4"/>
      ${lines}${arrowSvg}${ptsSvg}
      <text x="${ox + cols * cw - 6}" y="${oy + rows * ch + 18}" font-size="10.5" font-weight="700" fill="#64748B">(列)</text>
      <text x="12" y="${oy + 10}" font-size="10.5" font-weight="700" fill="#64748B">(行)</text>
    </svg>`;
  },

  // ===== 第四单元：摸球袋子图 =====
  ballJar: ({ red = 5, blue = 2, yellow = 0 }) => {
    const balls = [];
    for (let i = 0; i < Math.min(red, 8); i++) balls.push({ c: '#EF4444', t: '红' });
    for (let i = 0; i < Math.min(blue, 8); i++) balls.push({ c: '#3B82F6', t: '蓝' });
    for (let i = 0; i < Math.min(yellow, 6); i++) balls.push({ c: '#F59E0B', t: '黄' });
    const dots = balls.map((b, i) => {
      const col = i % 5, row = Math.floor(i / 5);
      const cx = 92 + col * 24 + (row % 2 ? 6 : 0);
      const cy = 96 - row * 22;
      return `<circle cx="${cx}" cy="${cy}" r="9" fill="${b.c}" stroke="#fff" stroke-width="1.2"/>`;
    }).join('');
    return `<svg viewBox="0 0 300 130" style="max-width:270px;">
      <path d="M80 28 L200 28 L215 112 Q215 120 200 120 L80 120 Q65 120 65 112 Z" fill="#F8FAFC" stroke="#64748B" stroke-width="2.2"/>
      ${dots}
      <text x="230" y="55" font-size="12.5" font-weight="800" fill="#DC2626">红球 ${red} 个</text>
      <text x="230" y="77" font-size="12.5" font-weight="800" fill="#2563EB">蓝球 ${blue} 个</text>
      ${yellow > 0 ? `<text x="230" y="99" font-size="12.5" font-weight="800" fill="#D97706">黄球 ${yellow} 个</text>` : ''}
    </svg>`;
  },

  // ===== 第五单元：方程天平图 =====
  eqScale: ({ leftText, rightText }) => `<svg viewBox="0 0 340 124" style="max-width:320px;">
    <polygon points="150,112 190,112 170,86" fill="#94A3B8"/>
    <line x1="55" y1="82" x2="285" y2="82" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
    <rect x="28" y="34" width="114" height="40" rx="10" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/>
    <text x="85" y="59" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="middle">${leftText}</text>
    <rect x="198" y="34" width="114" height="40" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
    <text x="255" y="59" font-size="14" font-weight="900" fill="#166534" text-anchor="middle">${rightText}</text>
    <text x="170" y="60" font-size="17" font-weight="900" fill="#475569" text-anchor="middle">=</text>
  </svg>`,

  // ===== 第六单元：多边形面积系列（完整保留验证尺寸） =====
  paraSlant: ({ a, s, h }) => `<svg viewBox="0 0 320 132" style="max-width:290px;"><polygon points="75,24 235,24 195,100 35,100" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/><line x1="75" y1="24" x2="75" y2="100" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/><polyline points="75,90 85,90 85,100" fill="none" stroke="#DC2626" stroke-width="2"/><text x="115" y="119" font-size="13" font-weight="800" fill="#1E293B" text-anchor="middle">底 ${a} cm</text><text x="84" y="66" font-size="12.5" font-weight="800" fill="#DC2626">高 ${h} cm</text><text x="223" y="68" font-size="12" font-weight="700" fill="#475569">斜边 ${s} cm</text></svg>`,
  triInv: ({ a, area }) => `<svg viewBox="0 0 300 132" style="max-width:270px;"><polygon points="45,102 255,102 150,24" fill="#FCE7F3" stroke="#DB2777" stroke-width="2.5"/><line x1="150" y1="24" x2="150" y2="102" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,4"/><polyline points="150,92 160,92 160,102" fill="none" stroke="#2563EB" stroke-width="2"/><text x="150" y="121" font-size="13" font-weight="800" fill="#1E293B" text-anchor="middle">底 ${a} cm</text><text x="160" y="74" font-size="12.5" font-weight="800" fill="#2563EB">高 ? cm</text><text x="24" y="34" font-size="12.5" font-weight="800" fill="#BE185D">面积 ${area} cm²</text></svg>`,
  rtTri: ({ a, b, c }) => `<svg viewBox="0 0 280 128" style="max-width:255px;"><polygon points="58,20 58,104 202,104" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/><polyline points="58,92 70,92 70,104" fill="none" stroke="#16A34A" stroke-width="2"/><text x="48" y="66" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="end">${a} cm</text><text x="130" y="122" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">${b} cm</text><text x="142" y="56" font-size="12.5" font-weight="800" fill="#64748B">${c} cm</text></svg>`,
  trap: ({ a, b, h }) => `<svg viewBox="0 0 300 130" style="max-width:270px;"><polygon points="88,26 202,26 248,102 42,102" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2.5"/><line x1="88" y1="26" x2="88" y2="102" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,4"/><polyline points="88,92 98,92 98,102" fill="none" stroke="#DC2626" stroke-width="2"/><text x="145" y="19" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">上底 ${a}</text><text x="145" y="121" font-size="12.5" font-weight="800" fill="#1E293B" text-anchor="middle">下底 ${b}</text><text x="96" y="69" font-size="12" font-weight="800" fill="#DC2626">高 ${h}</text></svg>`,
  parallelTris: ({ a }) => `<svg viewBox="0 0 330 120" style="max-width:300px;"><line x1="15" y1="22" x2="315" y2="22" stroke="#475569" stroke-width="2" stroke-dasharray="6,4"/><line x1="15" y1="98" x2="315" y2="98" stroke="#475569" stroke-width="2"/><polygon points="28,98 88,98 48,22" fill="#DBEAFE" stroke="#2563EB" stroke-width="2"/><polygon points="122,98 182,98 174,22" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><polygon points="216,98 276,98 302,22" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/><text x="58" y="88" font-size="11.5" font-weight="800" fill="#1D4ED8" text-anchor="middle">甲</text><text x="152" y="88" font-size="11.5" font-weight="800" fill="#B45309" text-anchor="middle">乙</text><text x="246" y="88" font-size="11.5" font-weight="800" fill="#15803D" text-anchor="middle">丙</text><text x="165" y="114" font-size="11.5" font-weight="700" fill="#475569" text-anchor="middle">底都是 ${a} cm</text></svg>`,
  house: ({ l, w, th }) => `<svg viewBox="0 0 280 142" style="max-width:255px;"><rect x="75" y="66" width="130" height="58" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><polygon points="75,66 205,66 140,22" fill="#FEF3C7" stroke="#D97706" stroke-width="2.2"/><line x1="140" y1="22" x2="140" y2="66" stroke="#DC2626" stroke-width="2" stroke-dasharray="4,3"/><text x="140" y="138" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">长 ${l} m</text><text x="213" y="99" font-size="12" font-weight="800" fill="#1E293B">宽 ${w} m</text><text x="146" y="50" font-size="11.5" font-weight="800" fill="#DC2626">高 ${th} m</text></svg>`,
  cutRect: ({ l, w, ca, ch }) => `<svg viewBox="0 0 280 132" style="max-width:260px;"><polygon points="55,24 175,24 225,62 225,104 55,104" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.2"/><polygon points="175,24 225,24 225,62" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="4,3"/><text x="140" y="121" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">总长 ${l} cm</text><text x="46" y="68" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">宽 ${w} cm</text><text x="200" y="17" font-size="11" font-weight="800" fill="#DC2626" text-anchor="middle">剪底${ca}</text><text x="232" y="48" font-size="11" font-weight="800" fill="#DC2626">高${ch}</text></svg>`,
  lShape: ({ l, w, cl, cw }) => `<svg viewBox="0 0 280 132" style="max-width:255px;"><polygon points="55,24 165,24 165,58 225,58 225,104 55,104" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.2"/><rect x="165" y="24" width="60" height="34" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="4,3"/><text x="140" y="121" font-size="12" font-weight="800" fill="#1E293B" text-anchor="middle">总长 ${l} m</text><text x="46" y="68" font-size="12" font-weight="800" fill="#1E293B" text-anchor="end">宽 ${w} m</text><text x="195" y="18" font-size="11" font-weight="800" fill="#DC2626" text-anchor="middle">缺口长${cl}</text><text x="231" y="45" font-size="11" font-weight="800" fill="#DC2626">宽${cw}</text></svg>`,
  fence: ({ tot, h }) => `<svg viewBox="0 0 290 128" style="max-width:265px;"><line x1="55" y1="14" x2="55" y2="112" stroke="#64748B" stroke-width="6"/><text x="41" y="66" font-size="12" font-weight="800" fill="#475569" text-anchor="end">墙</text><polygon points="58,28 168,28 212,102 58,102" fill="#DCFCE7" stroke="#16A34A" stroke-width="2.5"/><text x="46" y="70" font-size="12" font-weight="800" fill="#DC2626" text-anchor="end">高 ${h} m</text><text x="168" y="121" font-size="12" font-weight="800" fill="#15803D" text-anchor="middle">三面篱笆总长 ${tot} m</text></svg>`,

  // ===== 第七单元：植树问题示意图（示意段数封顶，防止圆点挤叠且不泄露计数答案） =====
  treeLine: ({ mode, totalLen, dist }) => {
    const drawSegs = 4;
    const startX = 42, endX = 298, y = 62;
    const step = (endX - startX) / drawSegs;
    let trees = '';
    const hasStart = (mode === 'both' || mode === 'one');
    const hasEnd = (mode === 'both');
    for (let i = 0; i <= drawSegs; i++) {
      const tx = startX + i * step;
      if (i === 0 && !hasStart) {
        trees += `<circle cx="${tx}" cy="${y}" r="4.5" fill="#fff" stroke="#DC2626" stroke-width="2"/>`;
        continue;
      }
      if (i === drawSegs && !hasEnd) {
        trees += `<circle cx="${tx}" cy="${y}" r="4.5" fill="#fff" stroke="#DC2626" stroke-width="2"/>`;
        continue;
      }
      trees += `<circle cx="${tx}" cy="${y - 14}" r="10" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>
        <line x1="${tx}" y1="${y - 4}" x2="${tx}" y2="${y}" stroke="#78350F" stroke-width="3"/>`;
    }
    const modeTxt = mode === 'both' ? '两端都栽（示意图）' : mode === 'none' ? '两端都不栽（示意图）' : '只栽一端（示意图）';
    return `<svg viewBox="0 0 340 108" style="max-width:320px;">
      <line x1="${startX}" y1="${y}" x2="${endX}" y2="${y}" stroke="#475569" stroke-width="3" stroke-dasharray="140,8,20,8"/>
      ${trees}
      <text x="170" y="20" font-size="12" font-weight="800" fill="#1E3A8A" text-anchor="middle">${modeTxt}</text>
      <text x="170" y="92" font-size="12" font-weight="800" fill="#475569" text-anchor="middle">全长 ${totalLen} m，每隔 ${dist} m 栽 1 棵</text>
    </svg>`;
  },

  treeCircle: ({ totalLen, dist }) => {
    const cx = 150, cy = 58, r = 36, drawSegs = 6;
    let trees = '';
    for (let i = 0; i < drawSegs; i++) {
      const ang = (i / drawSegs) * Math.PI * 2 - Math.PI / 2;
      const tx = cx + r * Math.cos(ang), ty = cy + r * Math.sin(ang);
      trees += `<circle cx="${tx}" cy="${ty}" r="7" fill="#22C55E" stroke="#15803D" stroke-width="1.5"/>`;
    }
    return `<svg viewBox="0 0 300 116" style="max-width:270px;">
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5"/>
      ${trees}
      <text x="150" y="62" font-size="11.5" font-weight="900" fill="#1E3A8A" text-anchor="middle">周长 ${totalLen} m</text>
      <text x="150" y="110" font-size="11.5" font-weight="800" fill="#475569" text-anchor="middle">封闭图形（示意图）：每隔 ${dist} m 栽 1 棵</text>
    </svg>`;
  }
};
