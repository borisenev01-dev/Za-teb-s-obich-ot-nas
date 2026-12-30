{
const D = window.DATA;
const TOP = D.topics, QS = D.questions, EX = D.exams;
const byId = Object.fromEntries(TOP.map(t => [t.id, t]));
const exName = Object.fromEntries(EX.map(e => [e.id, e.name]));
const app = document.getElementById('app');
const GOALS = [
  {n:1, w:20, t:'Recognise and draw 2D and 3D figures from an equation and vice versa'},
  {n:2, w:40, t:'Partial derivatives for the tangent plane and total differential'},
  {n:3, w:40, t:'Integrate 2D and 3D functions for volume, mass, centre of mass and moment of inertia'}];
const CH = {1:'Interpreting 3D functions', 2:'Spatial derivatives', 3:'Volumetric integrals'};
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const lvl = d => ['','Easy','Medium','Exam level'][d];

/* ---------- progress state ---------- */
const KEY = 'meawi4-study-v1';
let S = {mastered:{}, prac:{}, exq:{}, mock:{}, updated:0};
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) S = Object.assign(S, s); } catch(e) {}
function save() {
  S.updated = Date.now();
  try { localStorage.setItem(KEY, JSON.stringify(S)); } catch(e) {}
}

function topicStatus(t) {
  if (S.mastered[t.id]) return 'm';
  const tried = t.practice.some((_, i) => S.prac[t.id + ':' + i]);
  return tried ? 'p' : '';
}
function topicPracDone(t) { return t.practice.filter((_, i) => S.prac[t.id + ':' + i] === 1).length; }
const topicQs = id => QS.filter(q => q.topics.includes(id));

/* ---------- math + plots helpers ---------- */
function typeset(el) {
  if (window.renderMathInElement) {
    try { renderMathInElement(el, {delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}], throwOnError:false}); } catch(e) {}
  } else if ((el._tries = (el._tries || 0) + 1) < 30) setTimeout(() => typeset(el), 300);
}
const css = n => getComputedStyle(document.body).getPropertyValue(n).trim() || '#111';
function theme() {
  const ink = getComputedStyle(document.body).color, dark = matchMedia('(prefers-color-scheme: dark)').matches && document.documentElement.dataset.theme !== 'light' || document.documentElement.dataset.theme === 'dark';
  return {ink, dark, grid: dark ? '#333' : '#dcdcdc', red:'#e4002b',
    scale: dark ? [[0,'#2b2b2b'],[1,'#d6d6d6']] : [[0,'#efefef'],[1,'#5a5a5a']]};
}
function plotReady(el, fn) {
  const go = () => {
    if (!window.Plotly) { el.innerHTML = '<div class="msg">The 3D library is still loading. If this stays, check your connection.</div>'; return false; }
    el.innerHTML = ''; fn(); return true;
  };
  if (!go()) { let n = 0; const iv = setInterval(() => { if (window.Plotly || ++n > 60) { clearInterval(iv); go(); } }, 250); }
}
const CFG = {displayModeBar:false, responsive:true};
function lay3(extra) {
  const T = theme();
  const ax = t => ({title:{text:t}, gridcolor:T.grid, zerolinecolor:T.ink, color:T.ink, backgroundcolor:'rgba(0,0,0,0)', showspikes:false});
  return Object.assign({margin:{l:0,r:0,t:0,b:0}, paper_bgcolor:'rgba(0,0,0,0)', showlegend:false, font:{family:'Archivo, sans-serif', color:T.ink, size:13},
    scene:{xaxis:ax('x'), yaxis:ax('y'), zaxis:ax('z'), camera:{eye:{x:1.6,y:-1.6,z:1.0}}, aspectmode:'cube'}}, extra || {});
}
function lay2(extra) {
  const T = theme();
  const ax = t => ({title:{text:t}, gridcolor:T.grid, zerolinecolor:T.mute || T.ink, color:T.ink});
  return Object.assign({margin:{l:46,r:12,t:12,b:40}, paper_bgcolor:'rgba(0,0,0,0)', plot_bgcolor:'rgba(0,0,0,0)', showlegend:false,
    font:{family:'Archivo, sans-serif', color:T.ink, size:13}, xaxis:ax('x'), yaxis:Object.assign(ax('y'), {scaleanchor:'x'})}, extra || {});
}
const lin = (a, b, n) => Array.from({length:n}, (_, i) => a + (b - a) * i / (n - 1));
function grid(f, xr, yr, n = 61) {
  const xs = lin(xr[0], xr[1], n), ys = lin(yr[0], yr[1], n);
  const z = ys.map(y => xs.map(x => { const v = f(x, y); return Number.isFinite(v) ? v : null; }));
  return {x:xs, y:ys, z};
}
/* surface over an ellipse domain, sampled in polar form so the edge is clean */
function ellSurf(f, cx, cy, px, py, n = 50) {
  const R = lin(0, 1, n), Th = lin(0, 2 * Math.PI, n * 2);
  const X = R.map(r => Th.map(t => cx + px * r * Math.cos(t))), Y = R.map(r => Th.map(t => cy + py * r * Math.sin(t)));
  const Z = X.map((row, i) => row.map((x, j) => { const v = f(x, Y[i][j]); return Number.isFinite(v) ? v : null; }));
  return {x:X, y:Y, z:Z};
}
function surf(g, opt) {
  const T = theme();
  return Object.assign({type:'surface', x:g.x, y:g.y, z:g.z, colorscale:T.scale, showscale:false, opacity:.95, hoverinfo:'x+y+z',
    lighting:{ambient:.75, diffuse:.6, specular:.08}, contours:{z:{show:false}}}, opt || {});
}
const line3 = (x, y, z, opt) => Object.assign({type:'scatter3d', mode:'lines', x, y, z, line:{color:'#e4002b', width:6}, hoverinfo:'skip'}, opt || {});
const pt3 = (x, y, z, opt) => Object.assign({type:'scatter3d', mode:'markers', x:[x], y:[y], z:[z], marker:{size:6, color:'#e4002b'}}, opt || {});
function integ(f, a, b, n = 400) { if (n % 2) n++; const h = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * h) * (i % 2 ? 4 : 2); return s * h / 3; }
const fmt = (v, d = 4) => Number.isFinite(v) ? (+v.toFixed(d)).toString() : '—';
const dnum = (f, x, y, h = 1e-5) => [(f(x + h, y) - f(x - h, y)) / (2 * h), (f(x, y + h) - f(x, y - h)) / (2 * h)];

/* solid from pieces: {dir:'x'|'y', a, b, lo, hi, top, bot} */
function solid(pieces, n = 34) {
  const T = theme(), tr = [];
  const P = (pc, u, v) => { const s = pc.a + (pc.b - pc.a) * u, w = pc.lo(s) + (pc.hi(s) - pc.lo(s)) * v; return pc.dir === 'x' ? [s, w] : [w, s]; };
  for (const pc of pieces) {
    const U = lin(0, 1, n), V = lin(0, 1, n);
    const mk = (zf, opt) => { const X = [], Y = [], Z = []; U.forEach(u => { const rx = [], ry = [], rz = []; V.forEach(v => { const [x, y] = P(pc, u, v); rx.push(x); ry.push(y); rz.push(zf(x, y)); }); X.push(rx); Y.push(ry); Z.push(rz); }); tr.push(surf({x:X, y:Y, z:Z}, opt)); };
    mk(pc.top, {});
    mk(pc.bot, {colorscale:[[0,'#e4002b'],[1,'#e4002b']], opacity:.35});
    const wall = (edge) => { const X = [], Y = [], Z = []; const W = lin(0, 1, 2); lin(0, 1, n).forEach(s => { const [x, y] = edge(s); X.push(W.map(() => x)); Y.push(W.map(() => y)); const zb = pc.bot(x, y), zt = pc.top(x, y); Z.push(W.map(w => zb + (zt - zb) * w)); }); tr.push(surf({x:X, y:Y, z:Z}, {colorscale:T.scale, opacity:.45})); };
    wall(s => P(pc, s, 0)); wall(s => P(pc, s, 1)); wall(s => P(pc, 0, s)); wall(s => P(pc, 1, s));
  }
  return tr;
}

/* ---------- tiny expression parser for the lab (no eval) ---------- */
function compile(src) {
  const toks = []; let s = src.replace(/\*\*/g, '^').trim();
  const NUM = /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?/i;
  /* names may be written together: xy = x*y, xexp(y) = x*exp(y) */
  const NAME = /^(asin|acos|atan|sinh|cosh|sqrt|sin|cos|tan|exp|abs|log|ln|pi|x|y|e)(?!\d)/i;
  while (s) {
    let m;
    if ((m = NUM.exec(s))) toks.push({t:'n', v:parseFloat(m[0])});
    else if ((m = NAME.exec(s))) toks.push({t:'id', v:m[0].toLowerCase()});
    else if ((m = /^[a-z][a-z0-9]*/i.exec(s))) throw new Error('Unknown name "' + m[0] + '"');
    else if ('+-*/^(),'.includes(s[0])) { m = [s[0]]; toks.push({t:s[0]}); }
    else throw new Error('Unexpected "' + s[0] + '"');
    s = s.slice(m[0].length).trimStart();
  }
  const FN = {sin:Math.sin, cos:Math.cos, tan:Math.tan, asin:Math.asin, acos:Math.acos, atan:Math.atan, sqrt:Math.sqrt, exp:Math.exp, ln:Math.log, log:Math.log10, abs:Math.abs, sinh:Math.sinh, cosh:Math.cosh};
  let p = 0; const peek = () => toks[p], take = t => { if (!toks[p] || toks[p].t !== t) throw new Error('Expected ' + t); return toks[p++]; };
  const startsAtom = k => k && (k.t === 'n' || k.t === 'id' || k.t === '(');
  function expr() { let a = term(); while (peek() && (peek().t === '+' || peek().t === '-')) { const o = toks[p++].t, b = term(), A = a; a = o === '+' ? (x, y) => A(x, y) + b(x, y) : (x, y) => A(x, y) - b(x, y); } return a; }
  function term() { let a = unary(); for (;;) { const k = peek(); if (k && (k.t === '*' || k.t === '/')) { p++; const b = unary(), A = a; a = k.t === '*' ? (x, y) => A(x, y) * b(x, y) : (x, y) => A(x, y) / b(x, y); } else if (startsAtom(k)) { const b = power(), A = a; a = (x, y) => A(x, y) * b(x, y); } else return a; } }
  function unary() { if (peek() && peek().t === '-') { p++; const a = unary(); return (x, y) => -a(x, y); } if (peek() && peek().t === '+') { p++; return unary(); } return power(); }
  function power() { const a = atom(); if (peek() && peek().t === '^') { p++; const b = unary(); return (x, y) => Math.pow(a(x, y), b(x, y)); } return a; }
  function atom() {
    const k = toks[p++]; if (!k) throw new Error('Unexpected end');
    if (k.t === 'n') return () => k.v;
    if (k.t === '(') { const a = expr(); take(')'); return a; }
    if (k.t === 'id') {
      if (k.v === 'x') return x => x; if (k.v === 'y') return (x, y) => y;
      if (k.v === 'pi') return () => Math.PI; if (k.v === 'e') return () => Math.E;
      if (FN[k.v]) { const f = FN[k.v]; if (peek() && peek().t === '(') { p++; const a = expr(); take(')'); return (x, y) => f(a(x, y)); } const a = power(); return (x, y) => f(a(x, y)); }
      throw new Error('Unknown name "' + k.v + '"');
    }
    throw new Error('Unexpected "' + k.t + '"');
  }
  const f = expr(); if (p < toks.length) throw new Error('Unexpected "' + toks[p].t + '"'); return f;
}

/* ---------- visuals per topic ---------- */
const VIZ = {};
function figure(host, cap, tall) {
  host.insertAdjacentHTML('beforeend', `<div class="ctrls"></div><div class="fig${tall ? ' tall' : ''}"><div class="plot"></div></div><div class="readout"></div><div class="cap">${cap || ''}</div>`);
  return {ctrls:host.querySelector('.ctrls'), plot:host.querySelector('.plot'), out:host.querySelector('.readout')};
}
function sel(ctrls, id, label, opts) { ctrls.insertAdjacentHTML('beforeend', `<label>${label}<select id="${id}">${opts.map((o, i) => `<option value="${i}">${esc(o)}</option>`).join('')}</select></label>`); return document.getElementById(id); }
function rng(ctrls, id, label, min, max, step, val) { ctrls.insertAdjacentHTML('beforeend', `<label>${label} <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${val}"><b id="${id}v">${val}</b></label>`); const el = document.getElementById(id); el.addEventListener('input', () => document.getElementById(id + 'v').textContent = el.value); return el; }

VIZ.std2d = host => {
  const F = figure(host, 'Move the sliders and watch the features update. The red dashed lines are asymptotes or the axis of symmetry.');
  const fam = sel(F.ctrls, 'v2f', 'Shape', ['Parabola y = ax² + bx + c', 'Hyperbola y = a/(x+b) + c', 'Ellipse (x−a)²/p² + (y−b)²/q² = 1']);
  const A = rng(F.ctrls, 'v2a', 'a', -4, 4, .5, 1), B = rng(F.ctrls, 'v2b', 'b', -4, 4, .5, -2), C = rng(F.ctrls, 'v2c', 'c', -4, 4, .5, -1), P = rng(F.ctrls, 'v2p', 'p', .5, 4, .5, 3), Qs = rng(F.ctrls, 'v2q', 'q', .5, 4, .5, 2);
  const draw = () => {
    const a = +A.value, b = +B.value, c = +C.value, p = +P.value, q = +Qs.value, k = +fam.value, T = theme();
    P.parentElement.style.display = Qs.parentElement.style.display = k === 2 ? '' : 'none'; C.parentElement.style.display = k === 2 ? 'none' : '';
    const tr = [], sh = []; let txt = '';
    const dash = (x0, y0, x1, y1) => sh.push({type:'line', x0, y0, x1, y1, line:{color:'#e4002b', dash:'dash', width:1.5}});
    if (k === 0) { const xs = lin(-8, 8, 400); tr.push({x:xs, y:xs.map(x => a * x * x + b * x + c), mode:'lines', line:{color:T.ink, width:3}});
      if (a) { const xe = -b / (2 * a), D = b * b - 4 * a * c; dash(xe, -20, xe, 20); txt = `Extreme at x = −b/2a = ${fmt(xe, 3)}, y = ${fmt(a * xe * xe + b * xe + c, 3)}. D = ${fmt(D, 3)}: ${D > 0 ? 'two x-intercepts ' + fmt(xe - Math.sqrt(D) / (2 * a), 3) + ' and ' + fmt(xe + Math.sqrt(D) / (2 * a), 3) : D === 0 ? 'one x-intercept' : 'no x-intercepts'}. y(0) = ${c}.`; } else txt = 'a = 0 gives a straight line.'; }
    if (k === 1) { if (!a) { txt = 'a = 0 is not a hyperbola.'; } else { for (const [l, r] of [[-8, -b - 1e-3], [-b + 1e-3, 8]]) { const xs = lin(l, r, 300); tr.push({x:xs, y:xs.map(x => a / (x + b) + c), mode:'lines', line:{color:T.ink, width:3}}); } dash(-b, -12, -b, 12); dash(-8, c, 8, c); txt = `Vertical asymptote x = ${-b}, horizontal y = ${c}. a ${a > 0 ? '> 0: upper right and lower left' : '< 0: upper left and lower right'}. Nearest distance √(2|a|) = ${fmt(Math.sqrt(2 * Math.abs(a)), 3)}.`; } }
    if (k === 2) { const t = lin(0, 2 * Math.PI, 300); tr.push({x:t.map(s => a + p * Math.cos(s)), y:t.map(s => b + q * Math.sin(s)), mode:'lines', line:{color:T.ink, width:3}}); tr.push({x:[a], y:[b], mode:'markers', marker:{color:'#e4002b', size:9}}); txt = `Centre (${a}, ${b}), horizontal radius p = ${p}, vertical radius q = ${q}${p === q ? ': a circle' : ''}.`; }
    Plotly.react(F.plot, tr, lay2({shapes:sh, xaxis:{range:[-8, 8], gridcolor:T.grid, color:T.ink, zerolinecolor:T.ink}, yaxis:{range:[-10, 10], gridcolor:T.grid, color:T.ink, zerolinecolor:T.ink}}), CFG);
    F.out.textContent = txt;
  };
  [fam, A, B, C, P, Qs].forEach(e => e.addEventListener('input', draw)); plotReady(F.plot, draw);
};

const S3 = [
  {n:'Lower half sphere z = 3 − √(4 − (x−2)² − (y−1)²)', t:'ell', f:(x, y) => 3 - Math.sqrt(Math.max(0, 4 - (x - 2) ** 2 - (y - 1) ** 2)), e:[2, 1, 2, 2]},
  {n:'Upper half ellipsoid z = √(16 − x²/4 − (y−4)²)', t:'ell', f:(x, y) => Math.sqrt(Math.max(0, 16 - x * x / 4 - (y - 4) ** 2)), e:[0, 4, 8, 4]},
  {n:'Full ellipsoid x² + ¼(y+2)² = 9 − (z−1)²', t:'ell2', f:(x, y) => Math.sqrt(Math.max(0, 9 - x * x - (y + 2) ** 2 / 4)), c:1, e:[0, -2, 3, 6]},
  {n:'Paraboloid z = 10 − x² − (y+3)²', t:'ell', f:(x, y) => 10 - x * x - (y + 3) ** 2, e:[0, -3, Math.sqrt(10), Math.sqrt(10)]},
  {n:'Elliptic cone z = 1 − √((x−1)² + y²/4)', t:'ell', f:(x, y) => 1 - Math.sqrt((x - 1) ** 2 + y * y / 4), e:[1, 0, 2, 4]},
  {n:'Hyperboloid z = √(4 + x² + y²)', t:'ell', f:(x, y) => Math.sqrt(4 + x * x + y * y), e:[0, 0, 6, 6]},
  {n:'Plane z = 4 − 2x − 4y', t:'rect', f:(x, y) => 4 - 2 * x - 4 * y, r:[[0, 2], [0, 1]]},
];
VIZ.std3d = host => {
  const F = figure(host, 'Drag to rotate, scroll or pinch to zoom. Contour lines are projected on the floor.', true);
  const s = sel(F.ctrls, 'v3s', 'Surface', S3.map(o => o.n));
  const draw = () => {
    const o = S3[+s.value], tr = [];
    if (o.t === 'rect') tr.push(surf(grid(o.f, o.r[0], o.r[1], 30), {contours:{z:{show:true, project:{z:true}, color:'#e4002b'}}}));
    else { const g = ellSurf(o.f, ...o.e); tr.push(surf(g, {contours:{z:{show:true, project:{z:true}, color:'#e4002b', start:-20, end:20, size:.5}}}));
      if (o.t === 'ell2') { tr[0].z = tr[0].z.map(r => r.map(v => v + o.c)); const g2 = ellSurf(o.f, ...o.e); g2.z = g2.z.map(r => r.map(v => o.c - v)); tr.push(surf(g2)); } }
    Plotly.react(F.plot, tr, lay3(), CFG);
  };
  s.addEventListener('input', draw); plotReady(F.plot, draw);
};

const SK = [
  {n:'z = 5 − (y+1)(x+1)', f:(x, y) => 5 - (y + 1) * (x + 1), z0:y => 5 / (y + 1) - 1, r:4},
  {n:'z = 4 − 2x − xy − y', f:(x, y) => 4 - 2 * x - x * y - y, z0:x => (4 - 2 * x) / (x + 1), r:4, zx:true},
  {n:'z = 6 − 2x − 3y', f:(x, y) => 6 - 2 * x - 3 * y, z0:x => 2 - 2 * x / 3, r:3, zx:true},
  {n:'z = 4 − √(x + y)', f:(x, y) => 4 - Math.sqrt(x + y), z0:x => 16 - x, r:16, zx:true},
];
VIZ.sketch = host => {
  const F = figure(host, 'Red lines: the three traces (y = 0, x = 0, z = 0). The surface is drawn in the first octant only.', true);
  const s = sel(F.ctrls, 'vks', 'Function', SK.map(o => o.n));
  const draw = () => {
    const o = SK[+s.value], R = o.r, g = grid((x, y) => { const v = o.f(x, y); return v >= 0 ? v : null; }, [0, R], [0, R], 60);
    const xs = lin(0, R, 120), tr = [surf(g)];
    tr.push(line3(xs, xs.map(() => 0), xs.map(x => { const v = o.f(x, 0); return v >= 0 ? v : null; })));
    tr.push(line3(xs.map(() => 0), xs, xs.map(y => { const v = o.f(0, y); return v >= 0 ? v : null; })));
    tr.push(line3(xs, xs.map(x => { const v = o.zx ? o.z0(x) : null; return v != null && v >= 0 && v <= R ? v : null; }), xs.map(() => 0)));
    if (!o.zx) tr.push(line3(xs.map(y => { const v = o.z0(y); return v >= 0 && v <= R ? v : null; }), xs, xs.map(() => 0)));
    Plotly.react(F.plot, tr, lay3(), CFG);
  };
  s.addEventListener('input', draw); plotReady(F.plot, draw);
};

const CT = [
  {n:'z = 100/(1 + x² + 4y²)', f:(x, y) => 100 / (1 + x * x + 4 * y * y), r:[[-3, 3], [-1.6, 1.6]], lv:[25, 50, 75], zr:[0, 100]},
  {n:'z = 5 − (y+1)(x+1)', f:(x, y) => 5 - (y + 1) * (x + 1), r:[[0, 5], [0, 5]], lv:[-2, 0, 2], zr:[-30, 5]},
  {n:'z = √(16 − x² − y²)', f:(x, y) => Math.sqrt(16 - x * x - y * y), r:[[-4, 4], [-4, 4]], lv:[1, 2, 3], zr:[0, 4]},
  {n:'z = 10 − x² − (y+3)²', f:(x, y) => 10 - x * x - (y + 3) ** 2, r:[[-3.5, 3.5], [-6.5, .5]], lv:[1, 9], zr:[-3, 10]},
];
VIZ.contour = host => {
  host.insertAdjacentHTML('beforeend', '<div class="ctrls" id="ctc"></div><div class="cols" style="margin-top:0"><div class="fig"><div class="plot" id="ct3"></div></div><div class="fig"><div class="plot" id="ct2"></div></div></div><div class="readout" id="cto"></div><div class="cap">Left: the horizontal plane z = level cuts the surface along the red line. Right: the contour plot, with the course levels labelled.</div>');
  const ctrls = host.querySelector('#ctc'), s = sel(ctrls, 'vcs', 'Function', CT.map(o => o.n)), L = rng(ctrls, 'vcl', 'Level z', 0, 100, 1, 50);
  const draw = () => {
    const o = CT[+s.value], T = theme(); L.min = o.zr[0]; L.max = o.zr[1]; const lv = Math.min(Math.max(+L.value, o.zr[0]), o.zr[1]);
    const g = grid(o.f, o.r[0], o.r[1], 70);
    const plane = {type:'surface', x:[o.r[0][0], o.r[0][1]], y:[o.r[1][0], o.r[1][1]], z:[[lv, lv], [lv, lv]], showscale:false, opacity:.35, colorscale:[[0,'#e4002b'],[1,'#e4002b']], hoverinfo:'skip'};
    const sf = surf(g, {contours:{z:{show:true, start:lv, end:lv, size:1, color:'#e4002b', width:8}}});
    Plotly.react(document.getElementById('ct3'), [sf, plane], lay3({scene:Object.assign(lay3().scene, {zaxis:{range:o.zr, title:{text:'z'}, color:T.ink, gridcolor:T.grid}})}), CFG);
    const lines = o.lv.map(v => ({type:'contour', x:g.x, y:g.y, z:g.z, autocontour:false, contours:{start:v, end:v, size:1, coloring:'none', showlabels:true, labelfont:{color:T.ink, size:13}}, line:{color:T.ink, width:2}, showscale:false, hoverinfo:'skip'}));
    lines.push({type:'contour', x:g.x, y:g.y, z:g.z, autocontour:false, contours:{start:lv, end:lv, size:1, coloring:'none'}, line:{color:'#e4002b', width:3, dash:'dash'}, showscale:false, hoverinfo:'skip'});
    Plotly.react(document.getElementById('ct2'), lines, lay2(), CFG);
    document.getElementById('cto').textContent = `Course levels: z = ${o.lv.join(', ')}. Red dashed: your level z = ${lv}.`;
  };
  L.addEventListener('input', draw); s.addEventListener('input', () => { const o = CT[+s.value]; L.min = o.zr[0]; L.max = o.zr[1]; L.value = o.lv[1] ?? o.lv[0]; document.getElementById('vclv').textContent = L.value; draw(); });
  plotReady(document.getElementById('ct3'), draw);
};

VIZ.partial = host => {
  const F = figure(host, 'z = ⅓x³ + 2cos(2y) + xy (Reader Example 2-3). Red: walking in the x-direction (y fixed). Black: walking in the y-direction (x fixed). The short straight segments have slopes ∂z/∂x and ∂z/∂y.', true);
  const A = rng(F.ctrls, 'vpa', 'a', -1.5, 2.5, .1, 2), B = rng(F.ctrls, 'vpb', 'b', 0, 3.5, .1, 3.1);
  const f = (x, y) => x ** 3 / 3 + 2 * Math.cos(2 * y) + x * y;
  const draw = () => {
    const a = +A.value, b = +B.value, zx = a * a + b, zy = -4 * Math.sin(2 * b) + a, z0 = f(a, b), T = theme();
    const xs = lin(-1.5, 2.5, 80), ys = lin(0, 3.5, 80), d = .6;
    const tr = [surf(grid(f, [-1.5, 2.5], [0, 3.5], 50), {opacity:.8}),
      line3(xs, xs.map(() => b), xs.map(x => f(x, b)), {line:{color:'#e4002b', width:5}}),
      line3(ys.map(() => a), ys, ys.map(y => f(a, y)), {line:{color:T.ink, width:5}}),
      line3([a - d, a + d], [b, b], [z0 - d * zx, z0 + d * zx], {line:{color:'#e4002b', width:10}}),
      line3([a, a], [b - d, b + d], [z0 - d * zy, z0 + d * zy], {line:{color:T.ink, width:10}}), pt3(a, b, z0)];
    Plotly.react(F.plot, tr, lay3(), CFG);
    F.out.innerHTML = `At (${a.toFixed(1)}, ${b.toFixed(1)}): z = ${fmt(z0, 3)}, ∂z/∂x = x² + y = <b>${fmt(zx, 3)}</b>, ∂z/∂y = −4 sin(2y) + x = <b>${fmt(zy, 3)}</b>`;
  };
  [A, B].forEach(e => e.addEventListener('input', draw)); plotReady(F.plot, draw);
};

const TG = [
  {n:'z = √(9 − x² − 2y²)', f:(x, y) => Math.sqrt(Math.max(0, 9 - x * x - 2 * y * y)), dom:[0, 0, 3, 3 / Math.SQRT2], a:1, b:1},
  {n:'z = 4 − x² − y²', f:(x, y) => 4 - x * x - y * y, dom:[0, 0, 2, 2], a:1, b:1},
  {n:'z = x² + y²', f:(x, y) => x * x + y * y, dom:[0, 0, 2.5, 2.5], a:1, b:1.5},
  {n:'z = 2x + xy', f:(x, y) => 2 * x + x * y, rect:[[0, 3], [0, 2]], a:2, b:1},
];
VIZ.tangent = host => {
  const F = figure(host, 'The red patch is the tangent plane p(x, y). It touches the surface at one point with the same slopes in x and y.', true);
  const s = sel(F.ctrls, 'vts', 'Function', TG.map(o => o.n)), A = rng(F.ctrls, 'vta', 'a', -2, 2.5, .1, 1), B = rng(F.ctrls, 'vtb', 'b', -2, 2, .1, 1);
  const draw = () => {
    const o = TG[+s.value], a = +A.value, b = +B.value, z0 = o.f(a, b);
    if (!Number.isFinite(z0)) { F.out.textContent = 'This point is outside the domain: move it inwards.'; return; }
    const [zx, zy] = dnum(o.f, a, b), p = (x, y) => z0 + zx * (x - a) + zy * (y - b);
    const g = o.rect ? grid(o.f, o.rect[0], o.rect[1], 40) : ellSurf(o.f, ...o.dom);
    const pg = grid(p, [a - 1.2, a + 1.2], [b - 1.2, b + 1.2], 6);
    Plotly.react(F.plot, [surf(g, {opacity:.85}), surf(pg, {colorscale:[[0,'#e4002b'],[1,'#e4002b']], opacity:.7}), pt3(a, b, z0)], lay3({scene:Object.assign(lay3().scene, {camera:{eye:{x:1.9, y:-1.1, z:.7}}})}), CFG);
    const c1 = z0 - zx * a - zy * b;
    F.out.innerHTML = `z(a,b) = ${fmt(z0, 3)}, ∂z/∂x = ${fmt(zx, 3)}, ∂z/∂y = ${fmt(zy, 3)} → <b>p = ${fmt(c1, 3)} ${zx < 0 ? '−' : '+'} ${fmt(Math.abs(zx), 3)}x ${zy < 0 ? '−' : '+'} ${fmt(Math.abs(zy), 3)}y</b>`;
  };
  [A, B].forEach(e => e.addEventListener('input', draw)); s.addEventListener('input', () => { const o = TG[+s.value]; A.value = o.a; B.value = o.b; A.dispatchEvent(new Event('input')); B.dispatchEvent(new Event('input')); });
  plotReady(F.plot, draw);
};

const GR = [
  {n:'z = 5 − (y+1)(x+1)', f:(x, y) => 5 - (y + 1) * (x + 1), r:[[-3, 3], [-5, 3]], p:[1, 1.5], k:.25},
  {n:'T = 1000/(1 + x² + 5y²)', f:(x, y) => 1000 / (1 + x * x + 5 * y * y), r:[[0, 4], [-2, 2]], p:[2, 1], k:.008},
  {n:'z = x² + 3y²', f:(x, y) => x * x + 3 * y * y, r:[[-3, 3], [-2, 2]], p:[1, 1], k:.08},
];
VIZ.gradient = host => {
  const F = figure(host, 'Tap or click anywhere on the contour plot to move the point. Grey arrows show ∇z on a grid; the red arrow is at your point. Every arrow crosses the contour lines at right angles, towards higher z.', true);
  const s = sel(F.ctrls, 'vgs', 'Function', GR.map(o => o.n)); let P = null;
  const draw = () => {
    const o = GR[+s.value], T = theme(); P = P || o.p.slice(); const g = grid(o.f, o.r[0], o.r[1], 80);
    const ann = [], arrow = (x, y, c, w, k) => { const [gx, gy] = dnum(o.f, x, y); ann.push({x:x + gx * k, y:y + gy * k, ax:x, ay:y, axref:'x', ayref:'y', xref:'x', yref:'y', showarrow:true, arrowhead:2, arrowsize:1, arrowwidth:w, arrowcolor:c, text:''}); };
    for (const x of lin(o.r[0][0], o.r[0][1], 7).slice(1, -1)) for (const y of lin(o.r[1][0], o.r[1][1], 7).slice(1, -1)) arrow(x, y, T.dark ? '#777' : '#aaa', 1.5, o.k);
    arrow(P[0], P[1], '#e4002b', 3, o.k * 1.4);
    Plotly.react(F.plot, [{type:'contour', x:g.x, y:g.y, z:g.z, ncontours:14, contours:{coloring:'none', showlabels:true, labelfont:{color:T.ink}}, line:{color:T.ink, width:1.2}, showscale:false}, {x:[P[0]], y:[P[1]], mode:'markers', marker:{color:'#e4002b', size:10}}], lay2({annotations:ann, xaxis:{range:o.r[0], color:T.ink, gridcolor:T.grid}, yaxis:{range:o.r[1], color:T.ink, gridcolor:T.grid, scaleanchor:'x'}}), CFG);
    const [gx, gy] = dnum(o.f, P[0], P[1]);
    F.out.innerHTML = `At (${fmt(P[0], 2)}, ${fmt(P[1], 2)}): ∇z = (<b>${fmt(gx, 3)}</b>, <b>${fmt(gy, 3)}</b>), |∇z| = ${fmt(Math.hypot(gx, gy), 3)}`;
    F.plot.removeAllListeners && F.plot.removeAllListeners('plotly_click');
    F.plot.on && F.plot.on('plotly_click', e => { if (e.points && e.points[0]) { P = [e.points[0].x, e.points[0].y]; draw(); } });
  };
  s.addEventListener('input', () => { P = null; draw(); }); plotReady(F.plot, draw);
};

VIZ.extrema = host => {
  const F = figure(host, 'Red points: where ∂z/∂x = 0 and ∂z/∂y = 0. The small red squares are the horizontal tangent planes.', true);
  const s = sel(F.ctrls, 'ves', 'Function', ['f = x³ − 3x + y²', 'f = x⁴ − 4xy³ + 6y² − 2 (2019 exam)', 'f = x³ + y³ − 3xy']);
  const L = [{f:(x, y) => x ** 3 - 3 * x + y * y, r:[[-2.2, 2.2], [-2, 2]], p:[[1, 0], [-1, 0]]}, {f:(x, y) => x ** 4 - 4 * x * y ** 3 + 6 * y * y - 2, r:[[-1.6, 1.6], [-1.6, 1.6]], p:[[0, 0], [1, 1], [-1, -1]]}, {f:(x, y) => x ** 3 + y ** 3 - 3 * x * y, r:[[-1.2, 1.8], [-1.2, 1.8]], p:[[0, 0], [1, 1]]}];
  const draw = () => {
    const o = L[+s.value], tr = [surf(grid(o.f, o.r[0], o.r[1], 60), {opacity:.85})];
    for (const [a, b] of o.p) { const z = o.f(a, b); tr.push(pt3(a, b, z)); tr.push(surf({x:[a - .3, a + .3], y:[b - .3, b + .3], z:[[z, z], [z, z]]}, {colorscale:[[0,'#e4002b'],[1,'#e4002b']], opacity:.7})); }
    Plotly.react(F.plot, tr, lay3(), CFG);
    F.out.textContent = 'Stationary points: ' + o.p.map(([a, b]) => `(${a}, ${b}, ${fmt(o.f(a, b), 3)})`).join(', ');
  };
  s.addEventListener('input', draw); plotReady(F.plot, draw);
};

VIZ.totaldiff = host => {
  const F = figure(host, 'z = xy² from P(2, 1). The total differential follows the red tangent plane; the exact change follows the surface. Small steps: nearly equal. Large steps: they drift apart.', true);
  const DX = rng(F.ctrls, 'vdx', 'Δx', -1, 1, .05, .1), DY = rng(F.ctrls, 'vdy', 'Δy', -1, 1, .05, -.1);
  const f = (x, y) => x * y * y;
  const draw = () => {
    const dx = +DX.value, dy = +DY.value, z0 = f(2, 1), exact = f(2 + dx, 1 + dy) - z0, tx = 1 * dx, ty = 4 * dy, est = tx + ty;
    const pg = grid((x, y) => z0 + (x - 2) + 4 * (y - 1), [1, 3], [0, 2], 5);
    Plotly.react(F.plot, [surf(grid(f, [1, 3], [0, 2], 40), {opacity:.8}), surf(pg, {colorscale:[[0,'#e4002b'],[1,'#e4002b']], opacity:.35}), pt3(2, 1, z0), pt3(2 + dx, 1 + dy, z0 + exact, {marker:{size:6, color:theme().ink}}), pt3(2 + dx, 1 + dy, z0 + est, {marker:{size:6, color:'#e4002b', symbol:'diamond'}})], lay3(), CFG);
    const mx = Math.max(Math.abs(tx), Math.abs(ty), .001);
    F.out.innerHTML = `Exact Δz = <b>${fmt(exact, 4)}</b> · total differential dz = z<sub>x</sub>Δx + z<sub>y</sub>Δy = ${fmt(tx, 3)} + ${fmt(ty, 3)} = <b>${fmt(est, 4)}</b> · difference ${fmt(exact - est, 4)}
      <div class="goal" style="margin-top:8px"><span>Contribution of x: y²·Δx = ${fmt(tx, 3)}</span><span></span><div class="meter"><i style="width:${Math.abs(tx) / mx * 100}%;background:var(--ink)"></i></div><span>Contribution of y: 2xy·Δy = ${fmt(ty, 3)}</span><span></span><div class="meter"><i style="width:${Math.abs(ty) / mx * 100}%"></i></div></div>`;
  };
  [DX, DY].forEach(e => e.addEventListener('input', draw)); plotReady(F.plot, draw);
};

const SOL = [
  {n:'z = yx³ on 1 ≤ x ≤ 2, 1 ≤ y ≤ 3 (V = 15)', pcs:[{dir:'x', a:1, b:2, lo:() => 1, hi:() => 3, top:(x, y) => y * x ** 3, bot:() => 0}]},
  {n:'Example 3-1 (V = 53/6)', pcs:[{dir:'x', a:2, b:3, lo:() => 0, hi:() => Math.PI / 4, top:(x, y) => 2 * Math.cos(2 * y) * x + 4 * x * x / Math.PI, bot:() => 0}]},
  {n:'z = 4 − 2x² − ½y², 2025 exam (V = 64/3)', pcs:[{dir:'x', a:-1, b:1, lo:() => -2, hi:() => 2, top:(x, y) => 4 - 2 * x * x - y * y / 2, bot:() => 0}]},
  {n:'z = yx³ over 1 ≤ y ≤ x² (V = 225/16)', pcs:[{dir:'x', a:1, b:2, lo:() => 1, hi:x => x * x, top:(x, y) => y * x ** 3, bot:() => 0}]},
  {n:'2024 exam: y ≤ x ≤ y² + 1, z = 2x + xy', pcs:[{dir:'y', a:0, b:1, lo:y => y, hi:y => y * y + 1, top:(x, y) => 2 * x + x * y, bot:() => 0}]},
  {n:'2019 exam: 0 ≤ x ≤ y ≤ 1, z = xy + y² (V = 3/8)', pcs:[{dir:'y', a:0, b:1, lo:() => 0, hi:y => y, top:(x, y) => x * y + y * y, bot:() => 0}]},
  {n:'x = y², x = 2, −1 ≤ z ≤ 1 + √x (Example 3-7)', pcs:[{dir:'x', a:0, b:2, lo:x => -Math.sqrt(x), hi:x => Math.sqrt(x), top:x => 1 + Math.sqrt(x), bot:() => -1}]},
  {n:'Two quarter cylinders, a = 1 (V = 2/3)', pcs:[{dir:'x', a:0, b:1, lo:() => 0, hi:x => x, top:x => Math.sqrt(Math.max(0, 1 - x * x)), bot:() => 0}, {dir:'y', a:0, b:1, lo:() => 0, hi:y => y, top:(x, y) => Math.sqrt(Math.max(0, 1 - y * y)), bot:() => 0}]},
  {n:'Tetrahedron x + y + z ≤ 2 (V = 4/3)', pcs:[{dir:'x', a:0, b:2, lo:() => 0, hi:x => 2 - x, top:(x, y) => Math.max(0, 2 - x - y), bot:() => 0}]},
  {n:'2025 April: y from x² to 4, z = y(4 − x²)', pcs:[{dir:'x', a:-2, b:2, lo:x => x * x, hi:() => 4, top:(x, y) => y * (4 - x * x), bot:() => 0}]},
];
function solidViz(host, idxs, cap) {
  const F = figure(host, cap, true);
  const list = idxs.map(i => SOL[i]), s = sel(F.ctrls, 'vsl' + idxs[0], 'Solid', list.map(o => o.n));
  const draw = () => {
    const o = list[+s.value]; Plotly.react(F.plot, solid(o.pcs), lay3(), CFG);
    let V = 0; for (const pc of o.pcs) V += integ(u => integ(v => { const [x, y] = pc.dir === 'x' ? [u, v] : [v, u]; return pc.top(x, y) - pc.bot(x, y); }, pc.lo(u), pc.hi(u), 80), pc.a, pc.b, 80);
    F.out.innerHTML = `Numerical check of the volume: <b>${fmt(V, 4)}</b>`;
  };
  s.addEventListener('input', draw); plotReady(F.plot, draw);
}
VIZ.dblconst = h => solidViz(h, [0, 1, 2], 'The grey top is z = f(x, y); the red floor is the base. With constant limits the base is a rectangle.');
VIZ.dblvar = h => solidViz(h, [3, 4, 5, 9], 'The base is no longer a rectangle: the walls follow the curves that bound it.');
VIZ.triple = h => solidViz(h, [6, 7, 8], 'Volume between a bottom surface (red) and a top surface (grey): the inner dz-integral gives top minus bottom.');

const RG = [
  {n:'Under y = x², 0 ≤ x ≤ 2', v:[{a:0, b:2, lo:() => 0, hi:x => x * x}], h:[{a:0, b:4, l:y => Math.sqrt(y), r:() => 2}], V:String.raw`0\le x\le2,\;0\le y\le x^2`, H:String.raw`0\le y\le4,\;\sqrt y\le x\le2`},
  {n:'Between y = x and y = 2x, x ≤ 3', v:[{a:0, b:3, lo:x => x, hi:x => 2 * x}], h:[{a:0, b:3, l:y => y / 2, r:y => y}, {a:3, b:6, l:y => y / 2, r:() => 3}], V:String.raw`0\le x\le3,\;x\le y\le2x`, H:String.raw`0\le y\le3:\tfrac y2\le x\le y;\;\;3\le y\le6:\tfrac y2\le x\le3`},
  {n:'Between y = x² and y = 2x', v:[{a:0, b:2, lo:x => x * x, hi:x => 2 * x}], h:[{a:0, b:4, l:y => y / 2, r:y => Math.sqrt(y)}], V:String.raw`0\le x\le2,\;x^2\le y\le2x`, H:String.raw`0\le y\le4,\;\tfrac y2\le x\le\sqrt y`},
  {n:'x = y² and x = 2', v:[{a:0, b:2, lo:x => -Math.sqrt(x), hi:x => Math.sqrt(x)}], h:[{a:-Math.SQRT2, b:Math.SQRT2, l:y => y * y, r:() => 2}], V:String.raw`0\le x\le2,\;-\sqrt x\le y\le\sqrt x`, H:String.raw`-\sqrt2\le y\le\sqrt2,\;y^2\le x\le2`},
  {n:'y = 0, 1, y = x, y = √(x−1) (2024)', v:[{a:0, b:1, lo:() => 0, hi:x => x}, {a:1, b:2, lo:x => Math.sqrt(x - 1), hi:() => 1}], h:[{a:0, b:1, l:y => y, r:y => y * y + 1}], V:String.raw`0\le x\le1: 0\le y\le x;\;\;1\le x\le2:\sqrt{x-1}\le y\le1`, H:String.raw`0\le y\le1,\;y\le x\le y^2+1`},
  {n:'y-axis, y = x/2, y = 1/(x+1) (Reader 4.4b)', v:[{a:0, b:1, lo:x => x / 2, hi:x => 1 / (x + 1)}], h:[{a:0, b:.5, l:() => 0, r:y => 2 * y}, {a:.5, b:1, l:() => 0, r:y => 1 / y - 1}], V:String.raw`0\le x\le1,\;\tfrac x2\le y\le\tfrac1{x+1}`, H:String.raw`0\le y\le\tfrac12:0\le x\le2y;\;\;\tfrac12\le y\le1:0\le x\le\tfrac1y-1`},
  {n:'y = −2x + 2, y = 5 − x², y-axis (2018)', v:[{a:0, b:3, lo:x => 2 - 2 * x, hi:x => 5 - x * x}], h:null, V:String.raw`0\le x\le3,\;-2x+2\le y\le5-x^2`, H:String.raw`\text{needs three parts: use vertical strips}`},
  {n:'y = 0, y = −(x+2), y = √(−x) (Feb 2025)', v:[{a:-4, b:-2, lo:x => -(x + 2), hi:x => Math.sqrt(-x)}, {a:-2, b:0, lo:() => 0, hi:x => Math.sqrt(-x)}], h:[{a:0, b:2, l:y => -y - 2, r:y => -y * y}], V:String.raw`\text{two parts at }x=-2`, H:String.raw`0\le y\le2,\;-y-2\le x\le-y^2`},
];
function regionPlot(el, o, mode, extra) {
  const T = theme(), tr = [], sh = [];
  for (const pc of o.v) { const xs = lin(pc.a, pc.b, 80); tr.push({x:xs.concat(xs.slice().reverse()), y:xs.map(pc.lo).concat(xs.slice().reverse().map(pc.hi)), fill:'toself', fillcolor:T.dark ? 'rgba(228,0,43,.25)' : 'rgba(228,0,43,.14)', line:{color:T.ink, width:2.5}, mode:'lines', hoverinfo:'skip'}); }
  if (mode === 'v') for (const pc of o.v) for (const x of lin(pc.a, pc.b, 9).slice(1, -1)) sh.push({type:'line', x0:x, x1:x, y0:pc.lo(x), y1:pc.hi(x), line:{color:'#e4002b', width:2}});
  if (mode === 'h' && o.h) for (const pc of o.h) for (const y of lin(pc.a, pc.b, 9).slice(1, -1)) sh.push({type:'line', y0:y, y1:y, x0:pc.l(y), x1:pc.r(y), line:{color:'#e4002b', width:2}});
  Plotly.react(el, tr.concat(extra || []), lay2({shapes:sh}), CFG);
}
VIZ.areas = host => {
  const F = figure(host, 'Shaded: the base. Red strips show which variable runs between curves. Vertical strips: integrate dy first. Horizontal strips: dx first.');
  const s = sel(F.ctrls, 'vas', 'Area', RG.map(o => o.n)), m = sel(F.ctrls, 'vam', 'Strips', ['Vertical (dy dx)', 'Horizontal (dx dy)']);
  const draw = () => { const o = RG[+s.value]; regionPlot(F.plot, o, +m.value ? 'h' : 'v'); F.out.innerHTML = `Vertical: $${o.V}$<br>Horizontal: $${o.H}$`; typeset(F.out); };
  [s, m].forEach(e => e.addEventListener('input', draw)); plotReady(F.plot, draw);
};

VIZ.mass = host => {
  const F = figure(host, 'The red cross is the centroid, computed numerically from the shaded area. Symmetric areas put it on the symmetry line.');
  const idx = [6, 0, 2, 3, 4], list = idx.map(i => RG[i]).concat([{n:'Under y = 4 − x², first quadrant', v:[{a:0, b:2, lo:() => 0, hi:x => 4 - x * x}]}, {n:'Rock section z = 4 − y² (as y, z)', v:[{a:-2, b:2, lo:() => 0, hi:x => 4 - x * x}]}]);
  const s = sel(F.ctrls, 'vms', 'Area', list.map(o => o.n));
  const draw = () => {
    const o = list[+s.value]; let A = 0, Mx = 0, My = 0;
    for (const pc of o.v) { A += integ(x => pc.hi(x) - pc.lo(x), pc.a, pc.b); Mx += integ(x => x * (pc.hi(x) - pc.lo(x)), pc.a, pc.b); My += integ(x => (pc.hi(x) ** 2 - pc.lo(x) ** 2) / 2, pc.a, pc.b); }
    const xc = Mx / A, yc = My / A;
    regionPlot(F.plot, o, '', [{x:[xc], y:[yc], mode:'markers', marker:{symbol:'x-thin', size:18, line:{width:4, color:'#e4002b'}}}]);
    F.out.innerHTML = `A = ${fmt(A, 4)} · x<sub>CoM</sub> = ∬x dA / A = <b>${fmt(xc, 4)}</b> · y<sub>CoM</sub> = ∬y dA / A = <b>${fmt(yc, 4)}</b>`;
  };
  s.addEventListener('input', draw); plotReady(F.plot, draw);
};

VIZ.inertia = host => {
  const F = figure(host, 'Colour shows r² = x² + y², the squared distance to the z-axis. Darker material far from the axis adds most to J_z.');
  const P = [
    {n:'Triangle (−a,−a), (a,−a), (a,a), a = 1 (Reader 6.3)', v:[{a:-1, b:1, lo:() => -1, hi:x => x}], rho:() => 1, ex:'4/3 · ρ d'},
    {n:'Triangle x = 1, y = 0, y = 3 − x, ρ = 600x (2022)', v:[{a:1, b:3, lo:() => 0, hi:x => 3 - x}], rho:x => 600 * x, ex:'8080 kg·m²'},
    {n:'Centred plate a = 1, b = 2', v:[{a:-1, b:1, lo:() => -.5, hi:() => .5}], rho:() => 1, ex:'m(a² + b²)/12 = 10/12 · ρt'},
    {n:'Propeller y = ±(x³ − x)/5 (Feb 2025)', v:[{a:-1, b:1, lo:x => -Math.abs(x ** 3 - x) / 5, hi:x => Math.abs(x ** 3 - x) / 5}], rho:() => 54, ex:'2259/625 ≈ 3.61 kg·m² with ρt = 54'},
  ];
  const s = sel(F.ctrls, 'vis', 'Plate', P.map(o => o.n));
  const draw = () => {
    const o = P[+s.value], T = theme(), pc = o.v[0], xs = lin(pc.a, pc.b, 120), lo = Math.min(...xs.map(pc.lo)), hi = Math.max(...xs.map(pc.hi)), ys = lin(lo, hi, 120);
    const z = ys.map(y => xs.map(x => (y >= pc.lo(x) - 1e-9 && y <= pc.hi(x) + 1e-9) ? x * x + y * y : null));
    const J = integ(x => integ(y => o.rho(x) * (x * x + y * y), pc.lo(x), pc.hi(x), 60), pc.a, pc.b, 120);
    Plotly.react(F.plot, [{type:'heatmap', x:xs, y:ys, z, colorscale:T.dark ? [[0,'#3a0d16'],[1,'#ff6b85']] : [[0,'#fde6ea'],[1,'#8a001a']], showscale:false, hoverinfo:'skip'}, {x:[0], y:[0], mode:'markers', marker:{size:10, color:T.ink, symbol:'circle-open', line:{width:3}}}], lay2(), CFG);
    F.out.innerHTML = `∬ ρ(x² + y²) dA = <b>${fmt(J, 4)}</b> (per unit thickness) · exact: ${o.ex}`;
  };
  s.addEventListener('input', draw); plotReady(F.plot, draw);
};

const RV = [
  {n:'Milled sphere, y = √(36 − x²), −4 ≤ x ≤ 4', ax:'x', a:-4, b:4, ro:x => Math.sqrt(36 - x * x), ex:'736π/3 ≈ 770.7'},
  {n:'y = x³, 0 ≤ x ≤ 2, about the y-axis (Example 3-11)', ax:'y', a:0, b:8, ro:y => Math.cbrt(y), ex:'96π/5 ≈ 60.32'},
  {n:'y = x³, 0 ≤ x ≤ 2, about the x-axis', ax:'x', a:0, b:2, ro:x => x ** 3, ex:'128π/7 ≈ 57.45'},
  {n:'Washer: between √x and x/2, about the x-axis', ax:'x', a:0, b:4, ro:x => Math.sqrt(x), ri:x => x / 2, ex:'8π/3 ≈ 8.378'},
  {n:'Washer: between √x and x/2, about the y-axis', ax:'y', a:0, b:2, ro:y => 2 * y, ri:y => y * y, ex:'64π/15 ≈ 13.40'},
  {n:'Between y = x − 5 and y = ²log x, about the y-axis (Apr 2025)', ax:'y', a:0, b:3, ro:y => y + 5, ri:y => 2 ** y, ex:'π(129 − 63/ln 4) ≈ 262.5'},
  {n:'Hull: cylinder plus half sphere (2019)', ax:'x', a:0, b:22, ro:x => x <= 20 ? 2 : Math.sqrt(Math.max(0, 4 - (x - 20) ** 2)), ex:'256π/3 ≈ 268.1'},
  {n:'Hyperboloid cup √(4 + r²) ≤ z ≤ 10 (2026)', ax:'y', a:2, b:10, ro:y => Math.sqrt(y * y - 4), ex:'896π/3 ≈ 938.3'},
];
VIZ.revolve = host => {
  const F = figure(host, 'The profile curve (red) is swept around the axis. A washer has an inner surface too. Volume = π∫(r_out² − r_in²).', true);
  const s = sel(F.ctrls, 'vrs', 'Solid', RV.map(o => o.n));
  const draw = () => {
    const o = RV[+s.value], T = theme(), U = lin(o.a, o.b, 70), Th = lin(0, 2 * Math.PI, 48), tr = [];
    const mk = r => { const X = [], Y = [], Z = []; U.forEach(u => { const rr = r(u); if (o.ax === 'x') { X.push(Th.map(() => u)); Y.push(Th.map(t => rr * Math.cos(t))); Z.push(Th.map(t => rr * Math.sin(t))); } else { X.push(Th.map(t => rr * Math.cos(t))); Y.push(Th.map(() => u)); Z.push(Th.map(t => rr * Math.sin(t))); } }); return {x:X, y:Y, z:Z}; };
    tr.push(surf(mk(o.ro), {opacity:.55}));
    if (o.ri) tr.push(surf(mk(o.ri), {colorscale:[[0,'#e4002b'],[1,'#e4002b']], opacity:.35}));
    const prof = r => o.ax === 'x' ? line3(U, U.map(r), U.map(() => 0)) : line3(U.map(r), U, U.map(() => 0));
    tr.push(prof(o.ro)); if (o.ri) tr.push(prof(o.ri));
    tr.push(o.ax === 'x' ? line3([o.a - .5, o.b + .5], [0, 0], [0, 0], {line:{color:T.ink, width:3, dash:'dash'}}) : line3([0, 0], [o.a - .5, o.b + .5], [0, 0], {line:{color:T.ink, width:3, dash:'dash'}}));
    Plotly.react(F.plot, tr, lay3({scene:Object.assign(lay3().scene, {aspectmode:'data', camera:{eye:{x:1.4, y:-1.8, z:.9}}})}), CFG);
    const V = Math.PI * integ(u => o.ro(u) ** 2 - (o.ri ? o.ri(u) ** 2 : 0), o.a, o.b, 600);
    F.out.innerHTML = `Numerical: π∫(r<sub>out</sub>² − r<sub>in</sub>²) = <b>${fmt(V, 3)}</b> · exact: ${o.ex}`;
  };
  s.addEventListener('input', draw); plotReady(F.plot, draw);
};

/* ---------- views ---------- */
function setTab(v) { document.querySelectorAll('#tabs a').forEach(a => a.classList.toggle('on', a.dataset.v === v)); }
function heroSurface(el) {
  plotReady(el, () => {
    const f = (x, y) => 100 / (1 + x * x + 4 * y * y), g = grid(f, [-3, 3], [-1.8, 1.8], 70);
    Plotly.react(el, [surf(g, {contours:{z:{show:true, start:10, end:90, size:15, color:'#e4002b', width:3, project:{z:true}}}}), pt3(1, .5, f(1, .5))], lay3({scene:Object.assign(lay3().scene, {camera:{eye:{x:1.5, y:-1.5, z:.9}}, aspectmode:'manual', aspectratio:{x:1.4, y:1, z:.7}})}), CFG);
  });
}
function viewOverview() {
  setTab('overview');
  const mastered = TOP.filter(t => S.mastered[t.id]).length;
  const pTot = TOP.reduce((s, t) => s + t.practice.length, 0), pDone = TOP.reduce((s, t) => s + topicPracDone(t), 0);
  const qDone = QS.filter(q => S.exq[q.id]).length;
  const next = TOP.find(t => !S.mastered[t.id]) || TOP[0];
  const gp = g => { const ts = TOP.filter(t => t.goal === g); return Math.round(100 * ts.filter(t => S.mastered[t.id]).length / ts.length); };
  const maxF = Math.max(...TOP.map(t => topicQs(t.id).length));
  const chap = c => `<div class="chap"><div class="num">${c}<small>${CH[c]}</small></div><table class="cov"><thead><tr><th>Section</th><th>Topic</th><th class="hide">Asked in exams</th><th>Status</th></tr></thead><tbody>${TOP.filter(t => t.ch === c).map(t => { const n = topicQs(t.id).length, st = topicStatus(t); return `<tr><td class="sec">${esc(t.sec)}</td><td><a class="t" href="#topic-${t.id}">${esc(t.title)}</a>${t.flag ? ' <span class="chip x">beyond reader</span>' : ''}</td><td class="hide"><div class="freq"><div class="b" style="width:${Math.max(4, 90 * n / maxF)}px"></div><span>${n} question${n === 1 ? '' : 's'}</span></div></td><td>${st === 'm' ? '<span class="chip m">Mastered</span>' : st === 'p' ? `<span class="chip p">${topicPracDone(t)}/${t.practice.length} solved</span>` : '<span class="chip x">Not started</span>'}</td></tr>`; }).join('')}</tbody></table></div>`;
  app.innerHTML = `<div class="hero"><div><h1>Spatial functions, every topic and every past exam</h1>
    <p class="lede">16 topics from the 2025 reader and the extra skills the exams test, with live 3D figures, ${pTot} practice problems and all ${QS.length} questions from ten past exams, each with a full solution.</p>
    <div class="row"><a class="btn red" href="#topic-${next.id}">${mastered ? 'Continue: ' + esc(next.title) : 'Start with ' + esc(next.title)}</a><a class="btn" href="#mock">Timed mock exam</a></div>
    <div class="stats" style="margin-top:26px"><div class="stat"><div class="n">${mastered}<span style="color:var(--mute);font-size:.5em">/${TOP.length}</span></div><div class="l">topics mastered</div></div><div class="stat"><div class="n">${pDone}</div><div class="l">practice problems solved</div></div><div class="stat"><div class="n">${qDone}</div><div class="l">exam questions done</div></div></div>
    <div class="goals">${GOALS.map(g => `<div class="goal"><span>Learning goal ${g.n} (${g.w}%): ${g.t}</span><span class="pct">${gp(g.n)}%</span><div class="meter"><i style="width:${gp(g.n)}%"></i></div></div>`).join('')}</div></div>
    <div><div class="fig" style="height:100%;min-height:420px"><div class="plot" id="hero3"></div></div><div class="cap">Reader Example 1-7, z = 100/(1 + x² + 4y²), with its contour lines projected underneath. Drag to rotate.</div></div></div>
    <section class="board"><div class="bhead"><h2>Coverage: reader sections and how often exams ask them</h2><span class="src">${QS.length} exam questions, 2018 to 2026, mapped to topics</span></div>${[1, 2, 3].map(chap).join('')}</section>
    <section class="notes"><div><h2>How to use this</h2><ul><li>Each topic: read the explanation, play with the figure, study the worked example, then do the practice problems from easy to exam level. Mark each one "Got it" or "Review".</li><li>Mark a topic mastered when you can do its exam-level problems without the hint.</li><li>Past exams: filter by topic to drill one skill, or by exam to do a whole paper. The 2024 to 2026 papers are closest to your exam (90 minutes, two teachers).</li><li>Allowed at the exam: Casio FX-82MS or FX-82NL and one A4 of handwritten notes. The formula sheet tab is a starting point for that A4.</li></ul></div>
    <div><h2>Accuracy notes</h2><ul>${D.flags.map(f => `<li>${f}</li>`).join('')}</ul></div></section>`;
  typeset(app); heroSurface(document.getElementById('hero3'));
}
function rail(cur) {
  return `<aside class="rail">${[1, 2, 3].map(c => `<h4>Chapter ${c}: ${CH[c]}</h4>` + TOP.filter(t => t.ch === c).map(t => `<a href="#topic-${t.id}" class="${t.id === cur ? 'on' : ''}"><span class="dot ${topicStatus(t)}"></span>${esc(t.title)}</a>`).join('')).join('')}</aside>`;
}
function qCard(q, showExam) {
  return `<div class="card${S.exq[q.id] ? ' good' : ''}" data-q="${q.id}"><div class="chead"><span class="lvl">${showExam ? esc(exName[q.exam]) + ', ' : ''}Question ${esc(q.num)}</span><span>${q.pts} points</span>${q.topics.map(t => `<a class="chip" href="#topic-${t}">${esc(byId[t].title)}</a>`).join('')}</div>
    <div class="q">${q.q}</div>${q.note ? `<div class="note">${esc(q.note)}</div>` : ''}
    <details class="sol"><summary>Solution</summary><div class="ans">${q.sol}</div></details>
    <div class="mark"><button class="btn sm" data-done="${q.id}">${S.exq[q.id] ? '✓ Done' : 'Mark as done'}</button></div></div>`;
}
function bindQ(root) {
  root.querySelectorAll('[data-done]').forEach(b => b.addEventListener('click', () => { const id = b.dataset.done; S.exq[id] = !S.exq[id]; if (!S.exq[id]) delete S.exq[id]; save(); b.textContent = S.exq[id] ? '✓ Done' : 'Mark as done'; b.closest('.card').classList.toggle('good', !!S.exq[id]); }));
}
function viewTopic(id) {
  setTab('topic');
  const t = byId[id] || TOP[0], i = TOP.indexOf(t), prev = TOP[i - 1], nxt = TOP[i + 1], qs = topicQs(t.id);
  app.innerHTML = `<div class="layout">${rail(t.id)}<article>
    <div class="thead"><div class="big">${esc(t.sec.split(/[ –(]/)[0])}</div><h1>${esc(t.title)}</h1><div class="src">${esc(t.src)} · Week ${t.week} · Learning goal ${t.goal} · ${qs.length} exam question${qs.length === 1 ? '' : 's'}</div></div>
    ${t.flag ? `<div class="flag">${t.flag}</div>` : ''}
    <div class="cols"><div class="prose">${t.explain}</div><div>
      <div class="box"><h3>Key formulas</h3>${t.formulas.map(f => `<div class="fm">$$${f}$$</div>`).join('')}</div>
      ${t.steps ? `<div class="box" style="margin-top:14px"><h3>Method (reader summary)</h3><ol>${t.steps.map(s => `<li>${s}</li>`).join('')}</ol></div>` : ''}
    </div></div>
    <div class="sect"><h2>See it</h2><div id="viz"></div></div>
    <div class="sect"><h2>Worked example</h2><div class="card"><div class="q"><b>${t.example.q}</b></div><div style="margin-top:8px">${t.example.sol}</div></div></div>
    <div class="sect"><h2>Practice, easy to exam level</h2><div id="prac">${t.practice.map((p, k) => { const v = S.prac[t.id + ':' + k]; return `<div class="card${v === 1 ? ' good' : v === -1 ? ' bad' : ''}"><div class="chead"><span class="lvl">${k + 1}. ${lvl(p.d)}</span></div><div class="q">${p.q}</div>
      <details><summary>Hint</summary><div class="ans">${p.hint}</div></details><details class="sol"><summary>Full solution</summary><div class="ans">${p.sol}</div></details>
      <div class="mark"><button class="btn sm" data-p="${k}" data-v="1">${v === 1 ? '✓ ' : ''}Got it</button><button class="btn sm" data-p="${k}" data-v="-1">${v === -1 ? '✓ ' : ''}Review later</button></div></div>`; }).join('')}</div></div>
    <div class="sect"><h2>Past exam questions on this topic</h2>${qs.length ? qs.map(q => qCard(q, true)).join('') : '<p class="empty">No exam question maps to this topic directly.</p>'}</div>
    <div class="sect row" style="justify-content:space-between;border-top:3px solid var(--ink);padding-top:16px">
      <button class="btn ${S.mastered[t.id] ? 'red' : 'pri'}" id="mst">${S.mastered[t.id] ? '✓ Mastered (click to undo)' : 'Mark topic as mastered'}</button>
      <div class="row">${prev ? `<a class="btn" href="#topic-${prev.id}">← ${esc(prev.title)}</a>` : ''}${nxt ? `<a class="btn" href="#topic-${nxt.id}">${esc(nxt.title)} →</a>` : ''}</div></div>
  </article></div>`;
  typeset(app);
  const vz = document.getElementById('viz'); if (VIZ[t.id]) { try { VIZ[t.id](vz); } catch(e) { vz.innerHTML = '<p class="empty">This figure could not be drawn.</p>'; } }
  app.querySelectorAll('[data-p]').forEach(b => b.addEventListener('click', () => {
    const k = t.id + ':' + b.dataset.p, v = +b.dataset.v; S.prac[k] = S.prac[k] === v ? 0 : v; if (!S.prac[k]) delete S.prac[k]; save();
    const card = b.closest('.card'); card.classList.toggle('good', S.prac[k] === 1); card.classList.toggle('bad', S.prac[k] === -1);
    card.querySelectorAll('[data-p]').forEach(x => x.textContent = (S.prac[k] === +x.dataset.v ? '✓ ' : '') + (+x.dataset.v === 1 ? 'Got it' : 'Review later'));
    app.querySelector('.rail a.on .dot').className = 'dot ' + topicStatus(t);
  }));
  document.getElementById('mst').addEventListener('click', () => { S.mastered[t.id] = !S.mastered[t.id]; if (!S.mastered[t.id]) delete S.mastered[t.id]; save(); viewTopic(t.id); });
  bindQ(app);
}
let exFilter = {exam:'all', topic:'all'};
function viewExams() {
  setTab('exams');
  const counts = Object.fromEntries(EX.map(e => [e.id, QS.filter(q => q.exam === e.id)]));
  app.innerHTML = `<div style="padding-top:28px"><div class="bhead"><h1>Past exams</h1><span class="src">${QS.length} questions from ${EX.length} exams, each with a worked solution</span></div>
    <div class="exgrid">${EX.map(e => { const qs = counts[e.id], d = qs.filter(q => S.exq[q.id]).length; return `<button data-ex="${e.id}" class="${exFilter.exam === e.id ? 'on' : ''}"><b>${esc(e.name)}</b><span>${qs.length} questions · ${d} done${e.min ? ' · ' + e.min + ' min' : ''}</span></button>`; }).join('')}</div>
    <div class="filters"><label>Exam<select id="fe"><option value="all">All exams</option>${EX.map(e => `<option value="${e.id}"${exFilter.exam === e.id ? ' selected' : ''}>${esc(e.full)}</option>`).join('')}</select></label>
    <label>Topic<select id="ft"><option value="all">All topics</option>${TOP.map(t => `<option value="${t.id}"${exFilter.topic === t.id ? ' selected' : ''}>${esc(t.sec + ' ' + t.title)}</option>`).join('')}</select></label>
    <button class="btn sm" id="fr">Show all</button></div><div id="ql"></div></div>`;
  const render = () => {
    const list = QS.filter(q => (exFilter.exam === 'all' || q.exam === exFilter.exam) && (exFilter.topic === 'all' || q.topics.includes(exFilter.topic)));
    const ql = document.getElementById('ql'); ql.innerHTML = list.length ? list.map(q => qCard(q, true)).join('') : '<p class="empty">No questions match these filters.</p>'; typeset(ql); bindQ(ql);
    app.querySelectorAll('[data-ex]').forEach(b => b.classList.toggle('on', exFilter.exam === b.dataset.ex));
  };
  document.getElementById('fe').addEventListener('input', e => { exFilter.exam = e.target.value; render(); });
  document.getElementById('ft').addEventListener('input', e => { exFilter.topic = e.target.value; render(); });
  document.getElementById('fr').addEventListener('click', () => { exFilter = {exam:'all', topic:'all'}; viewExams(); });
  app.querySelectorAll('[data-ex]').forEach(b => b.addEventListener('click', () => { exFilter.exam = exFilter.exam === b.dataset.ex ? 'all' : b.dataset.ex; document.getElementById('fe').value = exFilter.exam; render(); }));
  render();
}
let tick = null;
function viewMock() {
  setTab('mock'); clearInterval(tick);
  const M = D.mock, st = S.mock || {}, total = M.qs.reduce((s, q) => s + q.pts, 0);
  const running = st.start && !st.finished, finished = st.finished;
  if (!running && !finished) {
    app.innerHTML = `<div style="padding-top:28px;max-width:760px"><div class="bhead"><h1>Mock exam</h1></div>
      <p class="lede" style="color:var(--ink)">${M.qs.length} questions, ${total} points, ${M.minutes} minutes, in the style of the 2024 to 2026 papers. Work on paper with your calculator and A4. When you finish, the solutions open and you score yourself per question.</p>
      <table class="cov"><thead><tr><th>Question</th><th>Topics</th><th style="text-align:right">Points</th></tr></thead><tbody>${M.qs.map((q, i) => `<tr><td>${i + 1}</td><td>${q.topics.map(t => esc(byId[t].title)).join(', ')}</td><td style="text-align:right">${q.pts}</td></tr>`).join('')}</tbody></table>
      <div class="row" style="margin-top:20px"><button class="btn red" id="go">Start the ${M.minutes}-minute timer</button>${st.best != null ? `<span class="src">Best score so far: ${st.best}/${total}</span>` : ''}</div></div>`;
    document.getElementById('go').addEventListener('click', () => { S.mock = Object.assign({}, st, {start:Date.now(), finished:false, scores:{}}); save(); viewMock(); });
    return;
  }
  app.innerHTML = `<div style="padding-top:12px"><div class="mockbar"><div><div class="timer" id="tm">--:--</div><div class="src">${finished ? 'Finished: score each question below' : 'Time remaining'}</div></div>
    <div class="row">${finished ? `<span class="stat"><span class="n" id="tot">0</span><span class="l"> / ${total} points</span></span><button class="btn" id="again">New attempt</button>` : '<button class="btn pri" id="fin">Finish and show solutions</button>'}</div></div>
    ${M.qs.map((q, i) => `<div class="card"><div class="chead"><span class="lvl">Question ${i + 1}</span><span>${q.pts} points</span></div><div class="q">${q.q}</div>
    ${finished ? `<details class="sol" open><summary>Solution</summary><div class="ans">${q.sol}</div></details><div class="mark score"><label>Your points <input type="number" min="0" max="${q.pts}" step="1" data-sc="${i}" value="${(st.scores || {})[i] ?? ''}"> / ${q.pts}</label></div>` : ''}</div>`).join('')}</div>`;
  typeset(app);
  const tm = document.getElementById('tm');
  const upd = () => { const left = st.start + M.minutes * 60000 - Date.now(); if (finished) { const used = Math.min(M.minutes * 60000, (st.end || Date.now()) - st.start); tm.textContent = `${Math.floor(used / 60000)}:${String(Math.floor(used / 1000) % 60).padStart(2, '0')} used`; return; }
    if (left <= 0) { finish(); return; } tm.textContent = `${Math.floor(left / 60000)}:${String(Math.floor(left / 1000) % 60).padStart(2, '0')}`; tm.classList.toggle('low', left < 600000); };
  const finish = () => { clearInterval(tick); S.mock.finished = true; S.mock.end = Date.now(); save(); viewMock(); };
  upd(); if (!finished) { tick = setInterval(upd, 1000); document.getElementById('fin').addEventListener('click', finish); }
  else {
    const sum = () => { const sc = S.mock.scores || {}; const t = Object.values(sc).reduce((a, b) => a + (+b || 0), 0); document.getElementById('tot').textContent = t; return t; };
    app.querySelectorAll('[data-sc]').forEach(inp => inp.addEventListener('input', () => { const q = M.qs[+inp.dataset.sc]; let v = Math.max(0, Math.min(q.pts, +inp.value || 0)); S.mock.scores = S.mock.scores || {}; S.mock.scores[inp.dataset.sc] = inp.value === '' ? undefined : v; const t = sum(); S.mock.best = Math.max(S.mock.best || 0, t); save(); }));
    sum(); document.getElementById('again').addEventListener('click', () => { S.mock = {best:S.mock.best}; save(); viewMock(); });
  }
}
function viewLab() {
  setTab('lab');
  const pre = [['100/(1 + x^2 + 4y^2)', -3, 3, -2, 2], ['5 - (y+1)(x+1)', 0, 5, 0, 5], ['sqrt(16 - x^2/4 - (y-4)^2)', -8, 8, 0, 8], ['x^4 - 4x y^3 + 6y^2 - 2', -1.6, 1.6, -1.6, 1.6], ['sqrt(4 + x^2 + y^2)', -5, 5, -5, 5], ['x exp(x y)', -1.5, 1.5, -1.5, 1.5], ['y(4 - x^2)', -2, 2, 0, 4]];
  app.innerHTML = `<div style="padding-top:28px"><div class="bhead"><h1>3D lab: type any z = f(x, y)</h1><span class="src">Use x, y, + − * / ^, sqrt, exp, ln, sin, cos, tan, pi, e</span></div>
    <div class="ctrls" style="margin-top:16px"><label>z = <input type="text" id="lf" style="width:min(340px,70vw)" value="${esc(pre[0][0])}" spellcheck="false"></label>
    <label>x from <input type="number" id="lx0" value="${pre[0][1]}" style="width:76px"> to <input type="number" id="lx1" value="${pre[0][2]}" style="width:76px"></label>
    <label>y from <input type="number" id="ly0" value="${pre[0][3]}" style="width:76px"> to <input type="number" id="ly1" value="${pre[0][4]}" style="width:76px"></label></div>
    <div class="ctrls"><label>Point a <input type="number" id="la" value="1" step="0.1" style="width:80px"></label><label>b <input type="number" id="lb" value="0.5" step="0.1" style="width:80px"></label><label><input type="checkbox" id="ltp" checked> tangent plane</label><button class="btn sm pri" id="lgo">Draw</button></div>
    <div class="row">${pre.map((p, i) => `<button class="btn sm" data-pre="${i}">${esc(p[0])}</button>`).join('')}</div>
    <div class="lab"><div class="fig tall"><div class="plot" id="l3"></div></div><div class="fig tall"><div class="plot" id="l2"></div></div></div><div class="readout" id="lo"></div></div>`;
  const $ = id => document.getElementById(id);
  const draw = () => {
    let f; try { f = compile($('lf').value); } catch(e) { $('lo').textContent = 'Could not read the function: ' + e.message; return; }
    const xr = [+$('lx0').value, +$('lx1').value], yr = [+$('ly0').value, +$('ly1').value], a = +$('la').value, b = +$('lb').value, T = theme();
    if (!(xr[1] > xr[0] && yr[1] > yr[0])) { $('lo').textContent = 'Each range needs "from" below "to".'; return; }
    const g = grid(f, xr, yr, 70), z0 = f(a, b), tr = [surf(g, {opacity:.88, contours:{z:{show:true, project:{z:true}, color:'#e4002b'}}})], ann = [];
    let txt = '';
    if (Number.isFinite(z0)) {
      const [zx, zy] = dnum(f, a, b); tr.push(pt3(a, b, z0));
      if ($('ltp').checked) { const w = (xr[1] - xr[0]) / 6, h = (yr[1] - yr[0]) / 6; tr.push(surf(grid((x, y) => z0 + zx * (x - a) + zy * (y - b), [a - w, a + w], [b - h, b + h], 5), {colorscale:[[0,'#e4002b'],[1,'#e4002b']], opacity:.6})); }
      const c = z0 - zx * a - zy * b, k = Math.min(xr[1] - xr[0], yr[1] - yr[0]) / 5 / (Math.hypot(zx, zy) || 1);
      ann.push({x:a + zx * k, y:b + zy * k, ax:a, ay:b, axref:'x', ayref:'y', xref:'x', yref:'y', showarrow:true, arrowhead:2, arrowwidth:3, arrowcolor:'#e4002b', text:''});
      txt = `At (${a}, ${b}): z = ${fmt(z0)}, ∂z/∂x ≈ ${fmt(zx)}, ∂z/∂y ≈ ${fmt(zy)} · tangent plane p ≈ ${fmt(c)} ${zx < 0 ? '−' : '+'} ${fmt(Math.abs(zx))}x ${zy < 0 ? '−' : '+'} ${fmt(Math.abs(zy))}y · ∇z ≈ (${fmt(zx, 3)}, ${fmt(zy, 3)}), |∇z| ≈ ${fmt(Math.hypot(zx, zy), 3)}`;
    } else txt = 'The point (a, b) is outside the domain of f.';
    Plotly.react($('l3'), tr, lay3(), CFG);
    Plotly.react($('l2'), [{type:'contour', x:g.x, y:g.y, z:g.z, ncontours:14, contours:{coloring:'none', showlabels:true, labelfont:{color:T.ink}}, line:{color:T.ink, width:1.2}, showscale:false}, {x:[a], y:[b], mode:'markers', marker:{color:'#e4002b', size:10}}], lay2({annotations:ann, xaxis:{range:xr, color:T.ink, gridcolor:T.grid}, yaxis:{range:yr, color:T.ink, gridcolor:T.grid}}), CFG);
    $('lo').textContent = txt + ' (numerical derivatives)';
    $('l2').removeAllListeners && $('l2').removeAllListeners('plotly_click');
    $('l2').on && $('l2').on('plotly_click', e => { if (e.points && e.points[0]) { $('la').value = (+e.points[0].x).toFixed(2); $('lb').value = (+e.points[0].y).toFixed(2); draw(); } });
  };
  $('lgo').addEventListener('click', draw); $('lf').addEventListener('keydown', e => { if (e.key === 'Enter') draw(); });
  app.querySelectorAll('[data-pre]').forEach(b => b.addEventListener('click', () => { const p = pre[+b.dataset.pre]; $('lf').value = p[0]; $('lx0').value = p[1]; $('lx1').value = p[2]; $('ly0').value = p[3]; $('ly1').value = p[4]; $('la').value = ((p[1] + p[2]) / 2 + (p[2] - p[1]) / 6).toFixed(1); $('lb').value = ((p[3] + p[4]) / 2).toFixed(1); draw(); }));
  $('la').value = 1; $('lb').value = 0.5; $('ltp').checked = true;
  plotReady($('l3'), draw);
}
function viewFormulas() {
  setTab('formulas');
  app.innerHTML = `<div style="padding-top:28px"><div class="bhead"><h1>Formula sheet</h1><span class="src">Everything worth putting on your handwritten A4, in reader notation</span></div>
    <div class="fsheet">${TOP.map(t => `<div class="item"><b>${esc(t.sec)} ${esc(t.title)}</b>${t.formulas.map(f => `<div class="fm">$$${f}$$</div>`).join('')}${t.steps ? `<ol style="margin:4px 0 0;padding-left:20px;font-size:14px">${t.steps.map(s => `<li>${s}</li>`).join('')}</ol>` : ''}</div>`).join('')}</div></div>`;
  typeset(app);
}
function route() {
  clearInterval(tick);
  const h = (location.hash || '#overview').slice(1);
  if (h.startsWith('topic-')) viewTopic(h.slice(6));
  else if (h === 'exams') viewExams(); else if (h === 'mock') viewMock(); else if (h === 'lab') viewLab(); else if (h === 'formulas') viewFormulas(); else viewOverview();
  if (!h.startsWith('topic-') || !route.keep) window.scrollTo(0, 0);
}
addEventListener('hashchange', route);
route();
}
