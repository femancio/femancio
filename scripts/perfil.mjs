// Pra trocar as frases do banner, procure "servidor morreu?"; as da serpente, "nenhum commit".
// Gera o banner e a serpente do perfil. Roda no GitHub Actions, sem dependencias.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';

// letras em curvas: Noto Serif JP Black (licenca OFL), [largura, contorno]
const G = {
  '亜': [1000, 'M25 899L747 899L829 794Q829 794 844 806Q859 817 882 835Q905 853 930 873Q956 893 977 911Q973 927 947 927L33 927ZM67 129L719 129L799 27Q799 27 814 38Q828 49 851 66Q874 84 899 104Q924 124 945 141Q943 149 935 153Q927 157 916 157L75 157ZM107 343L107 285L107 285L260 343L821 343L821 371L249 371L249 688Q249 694 231 704Q213 715 185 724Q157 732 127 732L107 732ZM180 628L818 628L818 656L180 656ZM746 343L736 343L799 273L930 372Q926 378 916 384Q907 391 891 394L891 678Q891 681 870 688Q850 696 822 702Q795 709 771 709L746 709ZM317 129L457 129L457 910L317 910ZM531 129L673 129L673 910L531 910Z'],
  '人': [1000, 'M523 85Q531 232 556 348Q581 464 632 552Q683 639 768 702Q853 764 980 805L979 817Q924 828 890 868Q857 907 845 966Q738 911 672 827Q607 743 572 632Q538 522 524 385Q511 248 507 86ZM523 85Q521 167 516 249Q512 331 499 412Q486 493 456 570Q426 647 374 719Q322 791 240 855Q157 919 38 974L28 961Q133 878 198 790Q263 702 298 610Q333 518 347 424Q361 329 364 232Q366 136 366 39L560 57Q559 68 551 75Q543 82 523 85Z'],
  '0': [612, 'M306 897Q237 897 177 856Q117 815 80 728Q43 641 43 505Q43 369 80 284Q117 198 177 157Q237 116 306 116Q375 116 436 157Q496 198 533 284Q570 369 570 505Q570 641 533 728Q496 815 436 856Q375 897 306 897ZM306 862Q328 862 348 846Q368 829 384 788Q399 748 408 679Q417 610 417 505Q417 401 408 332Q399 263 384 224Q368 184 348 168Q328 151 306 151Q284 151 264 168Q244 184 228 224Q213 263 204 332Q196 400 196 505Q196 610 204 680Q213 749 228 789Q244 829 264 846Q284 862 306 862Z'],
  '3': [612, 'M283 897Q169 897 108 850Q48 803 41 719Q49 695 67 684Q85 673 104 673Q134 673 152 692Q171 710 178 760L196 868L145 839Q167 850 186 856Q205 862 231 862Q308 862 350 819Q391 776 391 692Q391 603 352 557Q312 511 235 511L196 511L196 472L230 472Q296 472 336 430Q377 388 377 299Q377 225 345 188Q313 150 256 150Q236 150 212 156Q189 161 161 172L224 147L204 250Q197 288 176 303Q155 318 129 318Q110 318 96 310Q81 301 73 287Q75 227 106 189Q138 151 190 134Q242 116 303 116Q422 116 479 166Q536 216 536 293Q536 345 511 388Q486 431 430 459Q374 487 279 496L279 480Q384 485 445 513Q506 541 532 586Q559 632 559 691Q559 752 526 798Q492 845 430 871Q369 897 283 897Z'],
  'F': [657, 'M41 880L41 846L202 830L250 830L412 846L412 880ZM130 880Q132 794 132 706Q133 618 133 529L133 485Q133 396 132 308Q132 221 130 133L306 133Q304 219 304 308Q303 397 303 489L303 520Q303 614 304 703Q304 792 306 880ZM218 517L218 481L469 481L469 517ZM455 625L440 513L440 482L455 375L505 375L505 625ZM41 167L41 133L218 133L218 182L202 182ZM562 332L505 133L591 172L218 172L218 133L621 133L619 332Z'],
  'E': [674, 'M41 880L41 846L202 830L218 830L218 880ZM130 880Q132 794 132 706Q133 618 133 529L133 485Q133 396 132 308Q132 221 130 133L306 133Q304 219 304 308Q303 397 303 489L303 520Q303 614 304 703Q304 792 306 880ZM218 880L218 841L605 841L519 879L576 673L632 673L634 880ZM218 517L218 481L467 481L467 517ZM454 617L438 506L438 485L454 375L504 375L504 617ZM41 167L41 133L218 133L218 182L202 182ZM554 332L499 133L583 172L218 172L218 133L613 133L612 332Z'],
  'M': [1014, 'M24 880L24 846L148 830L172 830L295 846L295 880ZM40 167L40 133L198 133L198 182L182 182ZM133 880L137 133L176 133L182 534L182 880ZM424 880L157 180L150 180L150 133L313 133L525 701L497 701L504 682L709 133L767 133L767 180L735 180L722 215L476 880ZM621 880L621 846L782 830L811 830L973 846L973 880ZM708 880Q711 792 711 707Q711 622 712 553L716 133L884 133Q881 220 880 308Q880 396 880 485L880 529Q880 618 880 706Q881 794 884 880ZM795 182L795 133L970 133L970 167L812 182Z'],
  'A': [761, 'M14 880L14 846L114 831L133 831L242 846L242 880ZM82 880L333 130L437 130L693 880L520 880L314 233L335 233L332 247L135 880ZM194 643L203 608L527 608L536 643ZM408 880L408 845L544 830L606 830L749 845L749 880Z'],
  'N': [825, 'M35 880L35 846L140 830L171 830L312 846L312 880ZM133 880L133 162L171 162L185 650L185 880ZM514 167L514 133L792 133L792 167L687 182L657 182ZM605 882L159 238L156 234L117 175L41 167L41 133L287 133L673 691L653 698L649 402L649 133L693 133L693 882Z'],
  'C': [708, 'M441 900Q357 900 285 877Q213 854 158 806Q104 758 74 686Q43 613 43 514Q43 413 74 338Q105 262 160 212Q215 162 288 138Q360 113 442 113Q513 113 563 128Q613 143 661 170L657 352L598 352L536 139L619 167L619 200Q582 174 547 162Q512 151 470 151Q400 151 344 188Q287 226 254 305Q221 384 221 507Q221 630 254 708Q288 787 345 824Q402 861 474 861Q515 861 550 848Q585 836 625 807L625 844L544 872L605 661L664 661L668 841Q622 868 567 884Q512 900 441 900Z'],
  'I': [437, 'M41 880L41 846L202 830L233 830L395 846L395 880ZM130 880Q133 794 134 706Q134 618 134 529L134 485Q134 396 134 308Q133 221 130 133L307 133Q305 219 304 308Q304 396 304 485L304 528Q304 616 304 704Q305 792 307 880ZM41 167L41 133L395 133L395 167L233 182L202 182Z'],
  'O': [795, 'M398 900Q328 900 264 875Q200 850 150 800Q100 751 72 678Q43 604 43 506Q43 409 72 336Q100 262 150 212Q200 163 264 138Q328 113 398 113Q469 113 532 138Q596 163 646 212Q695 262 724 336Q752 409 752 506Q752 603 724 677Q695 751 646 800Q596 850 532 875Q469 900 398 900ZM398 862Q444 862 477 836Q510 809 532 761Q553 713 564 648Q574 583 574 506Q574 429 564 364Q553 300 532 252Q510 204 477 178Q444 151 398 151Q352 151 318 178Q285 204 264 252Q242 300 232 364Q221 429 221 506Q221 583 232 648Q242 713 264 761Q285 809 318 836Q352 862 398 862Z']
};

// ---------- base ----------
const rng = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f = v => String(+v.toFixed(1));
const TEMA = {
  dark:  { bg: '#0d1117', ink: '#f0f6fc', mid: '#8b949e', low: '#30363d', faint: '#21262d', soot: '#6e7681', r: '#ff2b4e', c: '#16dff5', n: ['#161b22', '#3d444d', '#768390', '#b6c0cb', '#f0f6fc'] },
  light: { bg: '#ffffff', ink: '#0b0e13', mid: '#59636e', low: '#c4ccd4', faint: '#e3e8ed', soot: '#24292f', r: '#ff2b4e', c: '#00b4cf', n: ['#ebedf0', '#c3cad1', '#8c959f', '#4d5661', '#0b0e13'] } };

// texto em curvas -> poligonos
function polys(txt, size, cx, top) {
  const k = size / 1000; let w = 0; for (const ch of txt) w += ch === ' ' ? 260 : G[ch][0]; let x = cx - w * k / 2; const out = [];
  for (const ch of txt) {
    if (ch === ' ') { x += 260 * k; continue; }
    let P = [], c = [0, 0]; const pt = (a, i) => [x + a[i] * k, top + a[i + 1] * k];
    for (const [, op, args] of G[ch][1].matchAll(/([MLQZ])([^MLQZ]*)/g)) {
      const a = args.trim().split(/\s+/).map(Number);
      if (op === 'M') { P = [c = pt(a, 0)]; } else if (op === 'L') P.push(c = pt(a, 0));
      else if (op === 'Q') { const q = pt(a, 0), e = pt(a, 2), n = 5; for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; P.push([u * u * c[0] + 2 * u * t * q[0] + t * t * e[0], u * u * c[1] + 2 * u * t * q[1] + t * t * e[1]]); } c = e; }
      else if (op === 'Z') out.push(P);
    }
    x += G[ch][0] * k;
  }
  return out;
}
// recorta contra poligono convexo (Sutherland-Hodgman)
function clip(P, C) {
  let s = 0; for (let i = 0; i < C.length; i++) { const a = C[i], b = C[(i + 1) % C.length]; s += a[0] * b[1] - b[0] * a[1]; }
  const sg = s > 0 ? 1 : -1;
  for (let i = 0; i < C.length && P.length; i++) {
    const a = C[i], b = C[(i + 1) % C.length], d = p => sg * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0])), O = [];
    P.forEach((p, j) => { const q = P[(j + 1) % P.length], dp = d(p), dq = d(q); if (dp >= 0) O.push(p); if (dp >= 0 !== dq >= 0) { const t = dp / (dp - dq); O.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); } });
    P = O;
  }
  return P;
}
const dPath = ps => ps.map(P => { let o = 'M', l = ''; for (const p of P) { const s = f(p[0]) + ' ' + f(p[1]); if (s !== l) o += (l ? 'L' : '') + s; l = s; } return o + 'Z'; }).join('');
const area = P => { let s = 0; P.forEach((p, i) => { const q = P[(i + 1) % P.length]; s += p[0] * q[1] - q[0] * p[1]; }); return Math.abs(s / 2); };
// lasca irregular de materia preta
const lasca = (r, s) => { const n = 3 + Math.floor(r() * 3), a0 = r() * 6.28; return 'M' + Array.from({ length: n }, (_, i) => { const a = a0 + i / n * 6.28, m = s * (.5 + r() * .7); return f(Math.cos(a) * m) + ' ' + f(Math.sin(a) * m * .8); }).join('L') + 'Z'; };

// ==================== banner: morre, vira materia preta e volta ====================
const T = 16, D = -9.1, NB = 11; // ciclo (s), ponto de partida, fatias
const pc = t => +(t / T * 100).toFixed(2) + '%';
// quadros-chave em degraus: [[t, css], ...]
const kf = (n, a) => `@keyframes ${n}{${a.map(([t, c]) => `${[].concat(t).map(pc)}{${c}}`).join('')}}`;

function banner(tema, W) {
  const k = W / 1000, CX = W / 2, CY = 140 * k, by = 246 * k + 37, H = by + 47;
  const C = TEMA[tema], r = rng(33), css = [], defs = [], o = [];
  const A = polys('亜人 003', 212 * k, CX, 38 * k), B = polys('FEMANCIO', 158 * k, CX, 66 * k);
  const y0 = 40 * k, y1 = 246 * k, bh = (y1 - y0) / NB;
  const faixa = (P, i) => { const a = y0 + bh * i - .7, b = a + bh + 1.4, S = [[-50, a], [W + 50, a], [W + 50, b], [-50, b]]; return dPath(P.map(p => clip(p, S)).filter(p => p.length > 2)); };
  for (let i = 0; i < NB; i++) { defs.push(`<path id="a${i}" d="${faixa(A, i)}"/>`); const d = faixa(B, i); if (d) defs.push(`<path id="b${i}" d="${d}"/>`); }

  // ---- 1. glitch em fatias (degraus) ----
  const passo = (t0, t1, dt, amp, prob) => { const s = []; for (let t = t0; t < t1 - .001; t += dt) { const k = (t - t0) / (t1 - t0); s.push([t, r() < prob ? (r() < .5 ? -1 : 1) * amp(k) * (.35 + r() * .65) : 0]); } s.push([t1, 0]); return s; };
  for (let i = 0; i < NB; i++) {
    const s = [[0, 0],
      ...passo(1.15, 1.45, .07, () => 16, .35),
      ...passo(2.4, 2.85, .075, k => 46 * Math.sin(Math.PI * k) + 8, .8),
      ...passo(3.5, 3.7, .07, () => 14, .3),
      ...passo(4.4, 4.85, .075, k => 46 * Math.sin(Math.PI * k) + 8, .8),
      ...passo(5.6, 6.98, .07, k => 5 + 88 * k * k, .55),
      ...passo(10.9, 11.75, .07, k => 58 * (1 - k) ** 2 + 3, .7),
      ...passo(13.6, 13.95, .07, () => 20, .4)];
    css.push(kf('g' + i, s.map(([t, x]) => [t, `transform:translateX(${f(x * k)}px)`])) + `.g${i}{animation:g${i} ${T}s ${D}s steps(1,end) infinite}`);
    // ---- 2. as faixas se desenrolam na morte ----
    const dir = i % 2 ? 1 : -1, dx = dir * (90 + r() * 190) * k, ini = 7 + r() * .1;
    css.push(kf('u' + i, [[0, 'opacity:1;transform:none'], [ini, 'opacity:1;transform:none;animation-timing-function:cubic-bezier(.3,0,.9,.4)'], [ini + .42, `opacity:0;transform:translate(${f(dx)}px,${f((r() - .5) * 26)}px) scaleY(.12)`], [10.88, 'opacity:0;transform:none'], [10.9, 'opacity:1;transform:none'], [T, 'opacity:1;transform:none']]) +
      `.u${i}{animation:u${i} ${T}s ${D}s infinite;transform-origin:${CX}px ${f(y0 + bh * (i + .5))}px}`);
  }
  // qual palavra aparece
  const flip = (a, b) => [[0, a], [2.55, b], [2.62, a], [2.7, b], [4.55, a], [4.62, b], [4.7, a], [6.3, b], [6.37, a], [6.72, b], [6.79, a], [T, a]].map(([t, v]) => [t, `visibility:${v}`]);
  css.push(kf('wa', flip('visible', 'hidden')), kf('wb', flip('hidden', 'visible')), `.wa{animation:wa ${T}s ${D}s steps(1,end) infinite}.wb{visibility:hidden;animation:wb ${T}s ${D}s steps(1,end) infinite}`);
  // ---- 3. canais vermelho / ciano ----
  const canal = (n, sg) => { const s = [[0, 2.6 * sg, 0]]; for (const [a, b, m] of [[1.15, 1.45, 9], [2.4, 2.85, 15], [3.5, 3.7, 8], [4.4, 4.85, 15], [5.6, 6.98, 22], [10.9, 11.75, 20], [13.6, 13.95, 10]]) { for (let t = a; t < b; t += .07) s.push([t, sg * (3 + r() * m), (r() - .5) * m * .45]); s.push([b, 2.6 * sg, 0]); } css.push(kf(n, s.map(([t, x, y]) => [t, `transform:translate(${f(x * Math.sqrt(k))}px,${f(y * k)}px)`])) + `.${n}{animation:${n} ${T}s ${D}s steps(1,end) infinite}`); };
  canal('cr', -1); canal('cc', 1);
  const pilha = (l, ex) => Array.from({ length: NB }, (_, i) => l === 'b' && !defs.some(d => d.startsWith(`<path id="b${i}"`)) ? '' : `<g class="u${i}"><use class="g${ex ? (i * 5 + 3) % NB : i}" href="#${l}${i}"/></g>`).join('');

  // ---- 4. estilhacos: triangulos recortados da propria letra ----
  const xs = A.flat().map(p => p[0]), x0 = Math.min(...xs), x1 = Math.max(...xs), st = 26 * k ** .7, gx = [], cacos = [];
  for (let y = y0 - st; y <= y1 + st; y += st) { const L = []; for (let x = x0 - st; x <= x1 + st * 2; x += st) L.push([x + (r() - .5) * st * .62, y + (r() - .5) * st * .62]); gx.push(L); }
  const orb = (th, m) => [CX + Math.cos(th) * (300 + 130 * m) * k, CY + 8 * k + Math.sin(th) * (64 + 52 * m) * Math.sqrt(k)];
  for (let j = 0; j + 1 < gx.length; j++) for (let i = 0; i + 1 < gx[0].length; i++) {
    const [a, b, c, d] = [gx[j][i], gx[j][i + 1], gx[j + 1][i + 1], gx[j + 1][i]];
    for (const tri of (i + j) % 2 ? [[a, b, c], [a, c, d]] : [[a, b, d], [b, c, d]]) {
      const ps = A.map(p => clip(p, tri)).filter(p => p.length > 2), ar = ps.reduce((s, p) => s + area(p), 0);
      if (ar < 14 * k) continue;
      const x = (tri[0][0] + tri[1][0] + tri[2][0]) / 3, y = (tri[0][1] + tri[1][1] + tri[2][1]) / 3;
      const th = Math.atan2((y - CY) * 2.4, x - CX), p1 = [x + (Math.cos(th) * (40 + 90 * r()) + (r() - .5) * 60) * k, y + (Math.sin(th) * (26 + 46 * r()) - 14 * r()) * k], p2 = orb(th + .75 + r() * .5, r()), p3 = orb(th + 1.75 + r() * .7, r() * .9);
      const v = [p1, p2, p3].map((p, n) => `--${'pqs'[n]}:${f(p[0] - x)}px,${f(p[1] - y)}px`).join(';');
      cacos.push(`<path class="h h${Math.min(4, Math.max(0, Math.floor((x - x0) / (x1 - x0) * 4 + r() * 1.4)))}" style="${v};--r:${Math.round((r() - .5) * 900)}deg;transform-origin:${f(x)}px ${f(y)}px" d="${dPath(ps)}"/>`);
    }
  }
  for (let n = 0; n < 5; n++) { const a = 7 + n * .11, b = 10.25 + n * .15;
    css.push(kf('h' + n, [[0, 'opacity:0;transform:none'], [6.98, 'opacity:0;transform:none'], [7, `opacity:1;transform:none;fill:${C.ink}`], [a + .02, `opacity:1;transform:none;fill:${C.ink};animation-timing-function:cubic-bezier(.05,.75,.3,1)`], [a + .85, `transform:translate(var(--p)) rotate(calc(var(--r)*.45)) scale(.92);fill:${C.ink};animation-timing-function:cubic-bezier(.4,0,.6,1)`], [8.7, `transform:translate(var(--q)) rotate(calc(var(--r)*.8)) scale(.5);fill:${C.mid};animation-timing-function:linear`], [9.55, `transform:translate(var(--s)) rotate(var(--r)) scale(.42);fill:${C.soot};animation-timing-function:cubic-bezier(.7,0,.85,.45)`], [b, `opacity:1;transform:none;fill:${C.mid}`], [10.88, `opacity:1;transform:none;fill:${C.ink}`], [10.9, 'opacity:0;transform:none'], [T, 'opacity:0;transform:none']]) + `.h${n}{animation-name:h${n}}`); }
  css.push(`.h{opacity:0;animation:h0 ${T}s ${D}s infinite}`);

  // ---- 5. materia preta: fuligem que nasce da letra, orbita e volta ----
  const alvo = A.flat(), soot = [];
  for (let i = 0; i < 170; i++) {
    const [x, y] = alvo[Math.floor(r() * alvo.length)], th = Math.atan2((y - CY) * 2.4, x - CX) + (r() - .5) * .5, s = r() < .2 ? 5 + r() * 5 : 1.4 + r() * 3.4;
    const p1 = [x + (Math.cos(th) * 70 * r() + (r() - .5) * 90) * k, y + (Math.sin(th) * 60 * r() - 30 * r()) * k], p2 = orb(th + .9 + r() * .6, r() * 1.35), p3 = orb(th + 2.1 + r() * .8, r() * 1.35);
    soot.push(`<path class="s s${i % 4}" style="--o:${f(x)}px,${f(y)}px;--p:${f(p1[0])}px,${f(p1[1])}px;--q:${f(p2[0])}px,${f(p2[1])}px;--s:${f(p3[0])}px,${f(p3[1])}px" d="${lasca(r, s)}"/>`);
  }
  for (let n = 0; n < 4; n++) { const a = 6.5 + n * .16, b = 10.35 + n * .16;
    css.push(kf('s' + n, [[0, 'opacity:0;transform:translate(var(--o)) scale(0)'], [a, 'opacity:0;transform:translate(var(--o)) scale(0);animation-timing-function:cubic-bezier(.1,.7,.3,1)'], [a + .12, 'opacity:1;transform:translate(var(--o)) scale(1.3);animation-timing-function:cubic-bezier(.1,.7,.3,1)'], [a + 1.1, 'opacity:1;transform:translate(var(--p)) rotate(140deg) scale(1.1);animation-timing-function:cubic-bezier(.4,0,.6,1)'], [8.75, 'opacity:.95;transform:translate(var(--q)) rotate(280deg);animation-timing-function:linear'], [9.6, 'opacity:.95;transform:translate(var(--s)) rotate(420deg);animation-timing-function:cubic-bezier(.7,0,.8,.4)'], [b, 'opacity:1;transform:translate(var(--o)) rotate(600deg) scale(1)'], [b + .3, 'opacity:0;transform:translate(var(--o)) rotate(600deg) scale(0)'], [T, 'opacity:0;transform:translate(var(--o)) scale(0)']]) + `.s${n}{animation-name:s${n}}`); }
  css.push(`.s{fill:${C.soot};opacity:0;animation:s0 ${T}s ${D}s infinite}.s:nth-child(3n){fill:${C.low}}.s:nth-child(7n){fill:${C.ink}}`);

  // fuligem ambiente: corroi a letra viva, de baixo pra cima
  const amb = Array.from({ length: 46 }, (_, i) => { const [x, y] = alvo[Math.floor(r() * alvo.length)], d = 2.6 + r() * 2.8; return `<path class="m" style="--x:${f(x)}px;--y:${f(y + 8)}px;--dx:${f((r() - .3) * 46)}px;animation-duration:${f(d)}s;animation-delay:-${f(r() * 6)}s" fill="${i % 3 ? C.bg : C.soot}" d="${lasca(r, i % 3 ? 4 + r() * 8 : 2 + r() * 3)}"/>`; }).join('');
  css.push(`.m{animation:m 4s linear infinite}@keyframes m{0%{opacity:0;transform:translate(var(--x),var(--y)) scale(.2)}18%{opacity:1}70%{opacity:1}100%{opacity:0;transform:translate(calc(var(--x) + var(--dx)),calc(var(--y) - ${84 * k}px)) rotate(200deg) scale(.5)}}`,
    kf('mv', [[[0, 6.9], 'opacity:1'], [[7.05, 11.3], 'opacity:0'], [[11.9, T], 'opacity:1']]) + `.mv{animation:mv ${T}s ${D}s infinite}`);

  // ---- 6. silhueta negra que se forma antes da volta ----
  css.push(kf('si', [[[0, 10.15], 'opacity:0'], [10.8, 'opacity:1'], [10.9, `opacity:0`], [T, 'opacity:0']]) + `.si{opacity:0;animation:si ${T}s ${D}s infinite}`);
  // rasgos de luz: morte e retorno
  css.push(kf('fl', [[[0, 6.96], 'opacity:0;transform:scaleX(0)'], [7, 'opacity:1;transform:scaleX(1)'], [7.28, 'opacity:0;transform:scaleX(1.02)'], [10.84, 'opacity:0;transform:scaleX(0)'], [10.92, 'opacity:1;transform:scaleX(1)'], [11.35, 'opacity:0;transform:scaleX(1.04)'], [T, 'opacity:0;transform:scaleX(0)']]) + `.fl{opacity:0;transform-origin:${CX}px 0;animation:fl ${T}s ${D}s infinite}`);
  const rasgos = Array.from({ length: 9 }, () => { const y = (44 + r() * 200) * k, w = (260 + r() * 700) * k, x = CX - w / 2 + (r() - .5) * 200 * k, h = r() < .3 ? 3.2 : 1.1; return `M${f(x)} ${f(y)}h${f(w)}v${h}h${f(-w)}Z`; }).join('');

  // ---- 7. batimento ----
  const nb = Math.round(5 * k), beat = x => `L${x - 46} ${by}q7 -8 14 0h12l5 5 9 -43 9 55 6 -17h13q10 -13 21 0`;
  const vivo = `M0 ${by}` + Array.from({ length: nb }, (_, i) => beat(W / nb * (i + .5))).join('') + `L${W} ${by}`, morto = `M0 ${by}H${W}`;
  css.push(`.p{fill:none;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:90 910;animation:p 2s ${D}s linear infinite}.p2{stroke-dasharray:240 760;stroke-dashoffset:150;opacity:.32;animation-name:p2}@keyframes p{from{stroke-dashoffset:1090}to{stroke-dashoffset:90}}@keyframes p2{from{stroke-dashoffset:1240}to{stroke-dashoffset:240}}`,
    kf('vi', [[[0, 7], 'opacity:1'], [[7.01, 10.89], 'opacity:0'], [[10.9, T], 'opacity:1']]) + kf('mo', [[[0, 7], 'opacity:0'], [[7.01, 10.89], 'opacity:1'], [[10.9, T], 'opacity:0']]) + `.vi{animation:vi ${T}s ${D}s steps(1,end) infinite}.mo{opacity:0;animation:mo ${T}s ${D}s steps(1,end) infinite}`);
  const linha = (d, cor) => `<path d="${d}" fill="none" stroke="${C.faint}" stroke-width="1.5"/><path class="p p2" pathLength="1000" d="${d}" stroke="${cor}" stroke-width="2"/><path class="p" pathLength="1000" d="${d}" stroke="${cor}" stroke-width="2.6"/>`;

  // ---- 8. legenda digitada em sincronia ----
  const leg = [['infra e automação para servidores de jogos', 12.9, 22.9], ['servidor morreu?', 7.25, 9.5], ['restart: always', 9.65, 12.7]].map(([t, a, b], i) => {
    const n = t.length, w = n * 13.3 + 10, x = CX - w / 2, wrap = b > T, dig = n * .035;
    const S = wrap ? [[0, 1], [6.9, 1], [6.95, 0], [a, 0], [a + dig, 1], [T, 1]] : [[0, 0], [a, 0], [a + dig, 1], [b, 1], [b + .02, 0], [T, 0]];
    css.push(`@keyframes l${i}{${S.map(([t, v], j) => `${pc(t)}{transform:scaleX(${v})${S[j + 1] && S[j + 1][1] > v ? `;animation-timing-function:steps(${n},end)` : ''}}`).join('')}}.l${i}{transform-origin:${f(x)}px 0;animation:l${i} ${T}s ${D}s steps(1,end) infinite}`);
    defs.push(`<clipPath id="k${i}"><rect class="l${i}" x="${f(x)}" y="${f(by + 17)}" width="${f(w)}" height="30"/></clipPath>`);
    return `<g clip-path="url(#k${i})"><text x="${CX}" y="${f(by + 38)}" textLength="${f(n * 13.3)}" fill="${i === 1 ? C.r : i === 2 ? C.ink : C.mid}">${t}</text></g>`;
  }).join('');

  o.push(`<g class="mo">${linha(morto, C.r)}</g><g class="vi">${linha(vivo, C.ink)}</g>`,
    `<g fill="${C.r}" class="cr"><g class="wa">${pilha('a', 1)}</g><g class="wb">${pilha('b', 1)}</g></g><g fill="${C.c}" class="cc"><g class="wa">${pilha('a', 1)}</g><g class="wb">${pilha('b', 1)}</g></g>`,
    `<g>${soot.slice(0, 85).join('')}</g>`,
    `<g class="si" fill="${C.low}">${Array.from({ length: NB }, (_, i) => `<use href="#a${i}"/>`).join('')}</g>`,
    `<g>${cacos.join('')}</g>`,
    `<g fill="${C.ink}"><g class="wa">${pilha('a')}</g><g class="wb">${pilha('b')}</g></g>`,
    `<g class="mv">${amb}</g><g>${soot.slice(85).join('')}</g><path class="fl" fill="${C.ink}" d="${rasgos}"/>`, leg);
  const st0 = `text{font:600 22px ui-monospace,SFMono-Regular,"JetBrains Mono",Consolas,monospace;text-anchor:middle}@media(prefers-reduced-motion:reduce){*{animation:none!important}.s,.h,.m,.p2{display:none}.p{stroke-dasharray:none}}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${f(H)}" width="${W}" height="${f(H)}" role="img" aria-label="亜人 003"><style>${st0}${css.join('')}</style><defs>${defs.join('')}</defs>${o.join('')}</svg>`;
}

// ==================== serpente ====================
const MES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

function cobra(dias, total, tema, W) {
  const movel = W < 800;
  const C = TEMA[tema], r = rng(7), css = [], o = [];
  // ---- janela: comeca perto da primeira atividade (26 a 53 semanas) ----
  const sem = []; for (const d of dias) { const w = new Date(d.date + 'T00:00Z').getUTCDay(); if (!w || !sem.length) sem.push([]); sem.at(-1).push({ ...d, w }); }
  const ini = Math.max(0, sem.findIndex(s => s.some(d => d.level))), N = Math.min(movel ? 26 : 53, Math.max(movel ? 15 : 26, sem.length - ini + 3)), S = sem.slice(-N);
  const p = (W - 16) / N, c = p * .78, rx = c * .2, y0 = 34, H = y0 + 7 * p + 40, b = Math.min(13.5, Math.max(8.5, p * .37));
  const cel = [], fundo = []; let mesAnt = -1, meses = '';
  S.forEach((s, i) => { s.forEach(d => { const x = 8 + p * (i + .5), y = y0 + p * (d.w + .5); fundo.push([x, y]); if (d.level) cel.push({ x, y, l: d.level }); });
    const m = +s[0].date.slice(5, 7) - 1; if (m !== mesAnt) { if (mesAnt >= 0 && i < N - 1) meses += `<text x="${f(8 + p * i + p * .11)}" y="22">${MES[m]}</text>`; mesAnt = m; } });

  // ---- caca: a cabeca persegue os commits com raio de curva limitado ----
  const simula = v => {
    let x = -70, y = y0 + p * 3.5, a = 0, t = 0; const vivos = new Set(cel), rota = [], dt = 1 / 60, come = new Map();
    const x1 = Math.min(...cel.map(k => k.x), W), ronda = []; for (let i = 0, X = p * 2.5; X < x1 - p * 2; i++, X += p * 4.2) ronda.push({ x: X, y: y0 + p * (i % 2 ? 5.6 : 1.4) });
    let alvo = null, saindo = false;
    for (let k = 0; k < 60 * 120; k++) {
      rota.push([x, y, a]);
      for (const q of vivos) if (Math.hypot(q.x - x, q.y - y) < p * .5) { vivos.delete(q); come.set(q, t); if (q === alvo) alvo = null; }
      if (alvo && !vivos.has(alvo) && !saindo && Math.hypot(alvo.x - x, alvo.y - y) < p * 1.1) alvo = null;
      if (!alvo) {
        if (ronda.length) alvo = ronda.shift();
        else if (vivos.size) alvo = [...vivos].map(q => { const d = Math.hypot(q.x - x, q.y - y); let g = Math.atan2(q.y - y, q.x - x) - a; g = Math.abs(Math.atan2(Math.sin(g), Math.cos(g))); return [d + g * p * .9 + (q.x - x1) * .12, q]; }).sort((m, n) => m[0] - n[0])[0][1];
        else { alvo = { x: W + 400, y: y0 + p * 3 }; saindo = true; }
      }
      const d = Math.hypot(alvo.x - x, alvo.y - y); let g = Math.atan2(alvo.y - y, alvo.x - x) - a; g = Math.atan2(Math.sin(g), Math.cos(g));
      const w = v / Math.min(p * 1.5, Math.max(p * .5, d * .5)) * dt; a += Math.max(-w, Math.min(w, g)); a += Math.sin(t * 5.2) * .012;
      x += Math.cos(a) * v * dt; y += Math.sin(a) * v * dt; t += dt;
      if (saindo && x > W + 60) break;
    }
    return { rota, T: t, come };
  };
  let v = 150, R = simula(v); if (R.T > 26) { v = Math.min(330, v * R.T / 26); R = simula(v); }
  const { rota, come } = R, T = +R.T.toFixed(2), an = (n, d, tf = '') => `animation:${n} ${T}s ${d}s ${tf} infinite`;

  // quadros-chave so onde a curva pede
  const K = [0]; for (let i = 2, a = 0; i < rota.length; i++) { let ok = i - a < 40; for (let j = a + 1; j < i && ok; j++) { const u = (j - a) / (i - a), q = n => rota[a][n] + (rota[i][n] - rota[a][n]) * u; if (Math.hypot(q(0) - rota[j][0], q(1) - rota[j][1]) > .45 || Math.abs(q(2) - rota[j][2]) > .09) ok = false; } if (!ok) K.push(a = i - 1); } K.push(rota.length - 1);
  css.push(`@keyframes z{${K.map(i => `${+(i / (rota.length - 1) * 100).toFixed(2)}%{transform:translate(${f(rota[i][0])}px,${f(rota[i][1])}px) rotate(${Math.round(rota[i][2] * 57.296)}deg)}`).join('')}}.z{animation:z ${T}s linear infinite}`);

  // ---- grade ----
  const cx = (x, y, s) => `M${f(x - s / 2 + rx)} ${f(y - s / 2)}h${f(s - 2 * rx)}a${f(rx)} ${f(rx)} 0 0 1 ${f(rx)} ${f(rx)}v${f(s - 2 * rx)}a${f(rx)} ${f(rx)} 0 0 1 ${f(-rx)} ${f(rx)}h${f(2 * rx - s)}a${f(rx)} ${f(rx)} 0 0 1 ${f(-rx)} ${f(-rx)}v${f(2 * rx - s)}a${f(rx)} ${f(rx)} 0 0 1 ${f(rx)} ${f(-rx)}Z`;
  o.push(`<path fill="${C.n[0]}" d="${fundo.map(([x, y]) => cx(x, y, c)).join('')}"/>`);

  // ---- commits: estouram em materia preta e regeneram ----
  const cheio = cel.length > 110, np = cheio ? 3 : cel.length > 60 ? 5 : 7, P = t => +(t / T * 100).toFixed(2) + '%', volta = Math.min(T * .5, 8);
  css.push(`.v{transform-box:fill-box;transform-origin:center;${an('v', 0)};animation-delay:var(--d)}@keyframes v{0%{transform:none;opacity:1}${P(.07)}{transform:scale(1.28);opacity:1}${P(.13)}{transform:scale(1.1);opacity:0}${P(volta + .72)}{opacity:0;transform:scale(1.22)}${P(volta + .76)}{opacity:1;transform:scale(1.22)}${P(volta + .82)}{opacity:.2;transform:translateX(3px)}${P(volta + .9)}{opacity:1;transform:translateX(-2px)}${P(volta + 1.05)},to{opacity:1;transform:none}}`,
    `.k{opacity:0;transform-box:fill-box;transform-origin:center;${an('k', 0)};animation-delay:var(--d)}@keyframes k{0%{opacity:0;transform:none}${P(.1)}{opacity:1;transform:none;animation-timing-function:cubic-bezier(.1,.8,.3,1)}${P(.75)}{opacity:1;transform:translate(var(--p)) rotate(var(--r));animation-timing-function:ease-in}${P(1.9)}{opacity:0;fill:${C.soot};transform:translate(var(--q)) rotate(calc(var(--r)*2)) scale(.2)}${P(volta)}{opacity:0;fill:${C.soot};transform:translate(var(--q)) rotate(calc(var(--r)*2)) scale(.2);animation-timing-function:cubic-bezier(.6,0,.9,.5)}${P(volta + .2)}{opacity:1}${P(volta + .73)}{opacity:1;transform:none}${P(volta + .78)},to{opacity:0;transform:none}}`,
    `.x{opacity:0;${an('x', 0, 'steps(1,end)')};animation-delay:var(--d)}@keyframes x{0%{opacity:1;transform:translateX(-5px)}${P(.08)}{transform:translateX(7px)}${P(.16)}{transform:translateX(-3px)}${P(.24)}{opacity:0}${P(volta + .72)}{opacity:1;transform:translateX(6px)}${P(volta + .8)}{transform:translateX(-6px)}${P(volta + .9)},to{opacity:0}}`);
  css.push(`.o{fill:none;stroke-width:1.6;opacity:0;transform-box:fill-box;transform-origin:center;${an('o', 0)};animation-delay:var(--d)}@keyframes o{0%{opacity:0;transform:scale(.3)}${P(.05)}{opacity:.9;transform:scale(.4);animation-timing-function:cubic-bezier(.1,.7,.3,1)}${P(.6)}{opacity:0;transform:scale(2.1)}${P(volta + .7)}{opacity:0;transform:scale(1.9);animation-timing-function:cubic-bezier(.7,0,.9,.4)}${P(volta + .82)}{opacity:.9;transform:scale(.7)}${P(volta + .95)},to{opacity:0;transform:scale(.6)}}`);
  for (const q of cel) {
    const te = come.get(q); if (te === undefined) { o.push(`<path fill="${C.n[q.l]}" d="${cx(q.x, q.y, c)}"/>`); continue; }
    const h = c / 2, m = [q.x + (r() - .5) * h, q.y + (r() - .5) * h], bd = Array.from({ length: np }, (_, i) => { const a = (i + r() * .6) / np * 6.283, ca = Math.cos(a), sa = Math.sin(a), k = h / Math.max(Math.abs(ca), Math.abs(sa)); return [q.x + ca * k, q.y + sa * k]; });
    const ks = bd.map((u, i) => { const w = bd[(i + 1) % np], gx = (u[0] + w[0]) / 2 - q.x, gy = (u[1] + w[1]) / 2 - q.y, L = Math.hypot(gx, gy) || 1, e = p * (.5 + r() * .9); return `<path class="k" style="--p:${f(gx / L * e)}px,${f(gy / L * e)}px;--q:${f(gx / L * e * 1.6 + (r() - .5) * p)}px,${f(gy / L * e * 1.2 - p * r())}px;--r:${Math.round((r() - .5) * 300)}deg" d="M${f(m[0])} ${f(m[1])}L${f(u[0])} ${f(u[1])}L${f(w[0])} ${f(w[1])}Z"/>`; }).join('');
    o.push(`<g fill="${C.n[q.l]}" style="--d:${f(te - T)}s"><path class="v" d="${cx(q.x, q.y, c)}"/>${ks}${cheio ? '' : `<circle class="o" cx="${f(q.x)}" cy="${f(q.y)}" r="${f(c)}" stroke="${C.n[q.l]}"/><path class="x" fill="${C.r}" d="M${f(q.x - h * 1.3)} ${f(q.y - h * .5)}h${f(c * 1.2)}v2h${f(-c * 1.2)}Z"/><path class="x" fill="${C.c}" d="M${f(q.x - h)} ${f(q.y + h * .4)}h${f(c * 1.25)}v2h${f(-c * 1.25)}Z"/>`}</g>`);
  }

  // ---- rastro de fuligem ----
  css.push(`.f{opacity:0;fill:${C.soot};${an('f', 0)}}.f:nth-child(3n){fill:${C.mid}}.f:nth-child(5n){fill:${C.low}}.f:nth-child(11n){fill:${C.ink}}@keyframes f{0%{opacity:0;transform:translate(var(--o)) scale(.3)}${P(.12)}{opacity:.95;transform:translate(var(--o)) scale(1)}${P(2.3)}{opacity:0;transform:translate(var(--w)) rotate(260deg) scale(.2)}to{opacity:0;transform:translate(var(--w))}}`);
  let ra = ''; for (let t = .1; t < T - .2; t += Math.max(.05, T / 300)) { const q = rota[Math.min(rota.length - 1, Math.floor(t * 60))]; if (q[0] < -10 || q[0] > W + 10) continue; const l = (r() < .5 ? -1 : 1) * b * (.35 + r() * .8), nx = -Math.sin(q[2]) * Math.sign(l), ny = Math.cos(q[2]) * Math.sign(l), x = q[0] + nx * Math.abs(l), y = q[1] + ny * Math.abs(l), e = 12 + r() * 30; ra += `<path class="f" style="--o:${f(x)}px,${f(y)}px;--w:${f(x + nx * e + (r() - .5) * 16)}px,${f(y + ny * e - 16)}px;animation-delay:${f(t + r() * 1.1 - T)}s" d="${lasca(r, 2.2 + r() * r() * 7.5)}"/>`; }
  o.push(`<g>${ra}</g>`);

  // ---- a serpente: faixas em volta do vazio ----
  const n = 25, sp = b * 1.02, dl = i => (i * sp / v - T).toFixed(3), esc = i => { const u = i / (n - 1); return (1 - u ** 2 * .88) * (.84 + .26 * Math.sin(Math.PI * Math.min(1, u * 2.3 + .1))); };
  const borda = tema === 'dark' ? '#4b535d' : '#000', seg = (i, x) => `<g class="z" style="animation-delay:${dl(i)}s">${x}</g>`;
  let vazio = '', faixas = '';
  css.push(`.w{animation:w 1.1s ease-in-out infinite alternate}@keyframes w{from{transform:rotate(-13deg) scaleY(.92)}to{transform:rotate(16deg) scaleY(1.08)}}`,
    `.y{animation:y .7s ease-in-out infinite alternate}@keyframes y{from{transform:rotate(-20deg) scaleX(.85)}to{transform:rotate(26deg) scaleX(1.12)}}`,
    `.q{fill:${C.soot};stroke:none;animation:q 1.3s linear infinite}@keyframes q{0%{transform:scale(0)}35%{transform:scale(1);opacity:1}to{transform:translate(var(--p)) rotate(160deg) scale(.2);opacity:0}}`);
  for (let i = n - 1; i >= 1; i--) {
    const s = esc(i), h = b * s, g = Math.max(1.9, (b * .3 * s + .9) * (.72 + r() * .6)), tor = (r() - .5) * 22;
    vazio += seg(i, `<ellipse rx="${f(sp * 1.15)}" ry="${f(h * .9)}"/>`);
    const arco = (k, m) => `${f(-g * k)} ${f(-h * m)}Q${f(g * (2.3 - k * 1.05))} 0 ${f(-g * k)} ${f(h * m)}`;
    let x = `<path d="M${arco(.5, 1.05)}L${f(-g * 1.8)} ${f(h * .84)}Q${f(g * .3)} 0 ${f(-g * 1.8)} ${f(-h * .84)}Z"/>`;
    if (h > b * .6) x += `<path fill="none" stroke-width=".7" opacity=".6" d="M${arco(.95, .86)}"/>`;
    const lado = i % 2 ? 1 : -1, fita = (L, y) => `<g transform="translate(${f(-g)} ${f(y)})"><g class="y" style="animation-delay:${f(-r() * 1.4)}s"><path d="M1.5 0C${f(-L * .3)} ${f(lado * L * .34)} ${f(-L * .6)} ${f(-lado * L * .1)} ${f(-L)} ${f(lado * L * .2)}C${f(-L * .62)} ${f(lado * L * .06)} ${f(-L * .34)} ${f(lado * L * .56)} 1 ${f(lado * 2.6)}Z"/></g></g>`;
    if ([3, 7, 10, 14, 18].includes(i)) x += fita(b * (1.5 + r() * .7), lado * h * .92);
    if (i > n - 4) x += fita(b * 2.1, 0) + fita(b * 1.5, 0);
    let fe = ''; for (const k of [-1, 1]) if (r() < .85) { const y = k * h * (.7 + r() * .4); fe += `<g transform="translate(${f((r() - .5) * sp)} ${f(y)})"><path class="q" style="--p:${f(-6 - r() * 10)}px,${f(k * (5 + r() * 9))}px;animation-delay:${f(-r() * 1.3)}s" d="${lasca(r, 2 + r() * 3.2 * s)}"/></g>`; }
    faixas += seg(i, fe + `<g class="w" style="animation-delay:${f(-i * .17)}s"><g transform="rotate(${f(tor)})">${x}</g></g>`);
  }
  // cabeca sem rosto: duas mandibulas enfaixadas, dentes de agulha
  const e = b * 1.12, j = s => { const q = (...a) => { let z = ''; for (let i = 0; i < a.length; i += 2) z += f(a[i] * e) + ' ' + f(a[i + 1] * e * s) + ' '; return z; };
    return `<path d="M${q(-.95, -.3)}C${q(-.8, -1.2, .4, -1.38, 1.25, -.98)}C${q(1.8, -.72, 2.25, -.5, 2.6, .02)}L${q(2.04, -.4, 1.9, .2, 1.68, -.52, 1.46, .26, 1.24, -.56, 1, .24, .8, -.52, .56, .18, .34, -.42, .08, .08)}C${q(-.2, -.24, -.6, -.14, -.95, -.3)}Z"/><path fill="none" stroke-width="1.5" d="M${q(-.35, -1.12)}Q${q(-.05, -.7, -.3, -.2)}M${q(.36, -1.3)}Q${q(.66, -.9, .5, -.46)}M${q(1.08, -1.1)}Q${q(1.32, -.8, 1.2, -.54)}"/>`; };
  css.push(`.j{animation:j .5s cubic-bezier(.5,0,.3,1) infinite alternate}.i{animation:i .5s cubic-bezier(.5,0,.3,1) infinite alternate}@keyframes j{from{transform:rotate(3deg)}to{transform:rotate(-25deg)}}@keyframes i{from{transform:rotate(-3deg)}to{transform:rotate(25deg)}}`);
  const boca = `<g class="j">${j(1)}</g><g class="i">${j(-1)}</g>`;
  // eco vermelho/ciano a cada mordida
  const eco = [...new Set([...come.values()].map(t => +t.toFixed(2)))].sort((m, k) => m - k), ek = (nm, sg) => { let q = '0%{opacity:0}', u = -1; for (const t of eco) { if (t - u < .3) continue; u = t; q += `${P(t)}{opacity:.95;transform:translate(${-5 * sg}px,${2 * sg}px)}${P(t + .07)}{opacity:.95;transform:translate(${4 * sg}px,${-2 * sg}px)}${P(t + .14)}{opacity:.8;transform:translate(${-3 * sg}px,0)}${P(t + .21)}{opacity:0}`; } css.push(`@keyframes ${nm}{${q}to{opacity:0}}.${nm}{opacity:0;animation:${nm} ${T}s steps(1,end) infinite}`); };
  ek('er', 1); ek('ec', -1);
  o.push(`<g fill="#000" stroke="${borda}" stroke-width="1">${vazio}</g><g fill="#f0f6fc" stroke="#000" stroke-width=".9" stroke-linejoin="round">${faixas}</g>`,
    `<g class="er" stroke="none" fill="${C.r}">${seg(0, boca)}</g><g class="ec" stroke="none" fill="${C.c}">${seg(0, boca)}</g>`,
    `<g fill="#f0f6fc" stroke="#000" stroke-width=".9" stroke-linejoin="round">${seg(0, `<path fill="#000" stroke="${borda}" d="M${f(-e * 1.5)} ${f(-e * .72)}Q${f(-e * .2)} ${f(-e * 1.25)} ${f(e * .9)} ${f(-e * .62)}Q${f(e * .5)} 0 ${f(e * .9)} ${f(e * .62)}Q${f(-e * .2)} ${f(e * 1.25)} ${f(-e * 1.5)} ${f(e * .72)}Z"/>${boca}`)}</g>`);

  o.push(`<g fill="${C.mid}">${meses}<text x="8" y="${f(H - 10)}">${total} contribuições em 12 meses</text>${movel ? '' : `<text x="${W - 8}" y="${f(H - 10)}" text-anchor="end">nenhum commit morre de vez</text>`}</g>`);
  const st = `text{font:600 ${movel ? 20 : 15}px ui-monospace,SFMono-Regular,"JetBrains Mono",Consolas,monospace}@media(prefers-reduced-motion:reduce){*{animation:none!important}.z,.f,.k,.x,.o{display:none}}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${f(H)}" width="${W}" height="${f(H)}" role="img" aria-label="Serpente de matéria preta devorando o gráfico de commits, que regenera"><style>${st}${css.join('')}</style>${o.join('')}</svg>`;
}

// ==================== gera os arquivos ====================
const USER = process.env.GITHUB_REPOSITORY_OWNER || 'femancio', NIVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
async function calendario() {
  if (process.env.TESTE) return JSON.parse(readFileSync(process.env.TESTE, 'utf8'));
  const query = 'query($u:String!){user(login:$u){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionLevel}}}}}}';
  const res = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, 'content-type': 'application/json' }, body: JSON.stringify({ query, variables: { u: USER } }) });
  const j = await res.json(); if (!j.data?.user) throw new Error('API do GitHub: ' + JSON.stringify(j).slice(0, 300));
  const c = j.data.user.contributionsCollection.contributionCalendar;
  return { total: c.totalContributions, dias: c.weeks.flatMap(w => w.contributionDays).map(d => ({ date: d.date, level: NIVEL[d.contributionLevel] })) };
}
const { total, dias } = await calendario(); mkdirSync('dist', { recursive: true });
for (const [nome, tema, W] of [['dark', 'dark', 1000], ['light', 'light', 1000], ['dark-m', 'dark', 600]]) {
  writeFileSync(`dist/banner-${nome}.svg`, banner(tema, W)); writeFileSync(`dist/serpente-${nome}.svg`, cobra(dias, total, tema, W));
}
console.log(`ok: ${total} contribuicoes, ${dias.filter(d => d.level).length} dias com commit`);
