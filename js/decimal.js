// 精确十进制小数运算（迁移自 math-5a-review/src/core/decimal.js，零构建全局版）
(function () {
  const MAX_SCALE = 12;
  const P10 = [];
  function pow10(k) {
    if (!Number.isInteger(k) || k < 0) throw new RangeError(`pow10: k must be >= 0, got ${k}`);
    if (P10[k] === undefined) P10[k] = 10n ** BigInt(k);
    return P10[k];
  }
  function absBig(n) { return n < 0n ? -n : n; }

  const proto = {
    toString() { return format(this); },
    toJSON() { return format(this); }
  };
  function make(n, s) {
    const d = Object.create(proto);
    d.n = n; d.s = s;
    return Object.freeze(d);
  }
  function isDec(x) { return x != null && typeof x === 'object' && Object.getPrototypeOf(x) === proto; }

  const STRICT_RE = /^([+-]?)(\d*)(?:\.(\d*))?$/;
  function parseStrict(text) {
    const m = STRICT_RE.exec(text);
    if (!m) return null;
    const sign = m[1], ip = m[2], fp = m[3] ?? '';
    if (ip === '' && fp === '') return null;
    const n = BigInt((ip || '0') + fp);
    return make(sign === '-' ? -n : n, fp.length);
  }

  function D(x) {
    if (isDec(x)) return x;
    if (typeof x === 'bigint') return make(x, 0);
    if (typeof x === 'number') {
      if (!Number.isFinite(x)) throw new RangeError(`Not finite: ${x}`);
      if (Number.isInteger(x)) return make(BigInt(x), 0);
      const text = String(x);
      if (/e/i.test(text)) return parseStrict(x.toFixed(10).replace(/0+$/, '').replace(/\.$/, ''));
      return parseStrict(text);
    }
    if (typeof x === 'string') {
      const d = parseStrict(x.trim());
      if (!d) throw new TypeError(`Invalid decimal: ${JSON.stringify(x)}`);
      return d;
    }
    throw new TypeError(`Cannot convert to decimal: ${String(x)}`);
  }

  function align(a, b) {
    a = D(a); b = D(b);
    const s = Math.max(a.s, b.s);
    return [a.n * pow10(s - a.s), b.n * pow10(s - b.s), s];
  }
  function add(a, b) { const [x, y, s] = align(a, b); return make(x + y, s); }
  function sub(a, b) { const [x, y, s] = align(a, b); return make(x - y, s); }
  function mul(a, b) { a = D(a); b = D(b); return make(a.n * b.n, a.s + b.s); }
  function cmp(a, b) { const [x, y] = align(a, b); return x < y ? -1 : x > y ? 1 : 0; }
  function eq(a, b) { return cmp(a, b) === 0; }
  function isZero(a) { return D(a).n === 0n; }

  function trim(a) {
    a = D(a);
    let n = a.n, s = a.s;
    while (s > 0 && n % 10n === 0n) { n /= 10n; s--; }
    return s === a.s ? a : make(n, s);
  }
  function withScale(a, s) {
    a = D(a);
    if (s < a.s) a = trim(a);
    return make(a.n * pow10(s - a.s), s);
  }
  function shift(a, k) {
    a = D(a);
    const r = k >= 0
      ? (k <= a.s ? make(a.n, a.s - k) : make(a.n * pow10(k - a.s), 0))
      : make(a.n, a.s - k);
    return trim(r);
  }
  function roundTo(a, p, mode = 'half-up') {
    a = D(a);
    if (a.s <= p) return withScale(a, p);
    const f = pow10(a.s - p), m = absBig(a.n);
    let q = m / f; const r = m % f;
    if (mode === 'half-up' && r * 2n >= f) q += 1n;
    else if (mode === 'up' && r > 0n) q += 1n;
    return make(a.n < 0n ? -q : q, p);
  }
  function powerOfTenRatio(wrong, right, maxK = 6) {
    try {
      wrong = D(wrong); right = D(right);
      if (isZero(wrong) || isZero(right)) return null;
      for (let k = 1; k <= maxK; k++) {
        if (eq(wrong, shift(right, k))) return k;
        if (eq(wrong, shift(right, -k))) return -k;
      }
    } catch (_) {}
    return null;
  }

  function format(a) {
    const neg = a.n < 0n;
    let digits = absBig(a.n).toString();
    if (a.s === 0) return (neg ? '-' : '') + digits;
    digits = digits.padStart(a.s + 1, '0');
    const ip = digits.slice(0, digits.length - a.s), fp = digits.slice(digits.length - a.s);
    return (neg ? '-' : '') + ip + '.' + fp;
  }
  function str(a) { return format(trim(D(a))); }
  function raw(a) { return format(D(a)); }
  function fixed(a, p, mode = 'half-up') { return format(roundTo(a, p, mode)); }

  const FULLWIDTH_RE = /[０-９＋－．]/g;
  function normalizeInput(input) {
    return String(input)
      .replace(FULLWIDTH_RE, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
      .replace(/[。·•]/g, '.')
      .replace(/[−–—]/g, '-')
      .replace(/\s+/g, '');
  }
  function parseAnswer(input) {
    if (input == null) return null;
    const text = normalizeInput(input);
    const value = parseStrict(text);
    return value ? { value, places: value.s, text } : null;
  }
  function checkDecimal(input, expected, { places } = {}) {
    const parsed = parseAnswer(input);
    if (!parsed) return { status: 'invalid', parsed: null };
    if (places === undefined) {
      return { status: eq(parsed.value, expected) ? 'correct' : 'wrong', parsed };
    }
    const target = roundTo(expected, places);
    if (!eq(parsed.value, target)) return { status: 'wrong', parsed };
    return { status: parsed.places === places ? 'correct' : 'format', parsed };
  }

  window.DEC = {
    MAX_SCALE, D, add, sub, mul, cmp, eq, trim, withScale, shift, roundTo,
    powerOfTenRatio, str, raw, fixed, normalizeInput, parseAnswer, checkDecimal
  };
})();
