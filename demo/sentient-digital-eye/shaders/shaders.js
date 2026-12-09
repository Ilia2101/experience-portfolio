/* SENTIENT — Digital Eye · build 2026-12-08T00:31:37.772Z */
/* ===== shaders/common.js ===== */
/* SENTIENT — shaders/common.js
 * Общие куски GLSL: вершинный шейдер полноэкранного треугольника, хэши и шум.
 * Шейдеры хранятся в JS-строках, чтобы работать через file:// (Wallpaper Engine) без fetch.
 */
(function (S) {
  'use strict';
  S.SHADERS = S.SHADERS || {};

  S.SHADERS.vertex = /* glsl */`#version 300 es
out vec2 vUv;
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = p;
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

  // Хэши без sin() (Dave Hoskins) — стабильны на разных GPU.
  S.SHADERS.noise = /* glsl */`
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float vnoise3(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash13(i),                   b = hash13(i + vec3(1.0, 0.0, 0.0));
  float c = hash13(i + vec3(0.0, 1.0, 0.0)), d = hash13(i + vec3(1.0, 1.0, 0.0));
  float e = hash13(i + vec3(0.0, 0.0, 1.0)), g = hash13(i + vec3(1.0, 0.0, 1.0));
  float h = hash13(i + vec3(0.0, 1.0, 1.0)), k = hash13(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(a, b, f.x), mix(c, d, f.x), f.y), mix(mix(e, g, f.x), mix(h, k, f.x), f.y), f.z);
}
float fbm3(vec3 p, int oct) {
  float a = 0.5, s = 0.0, n = 0.0;
  for (int i = 0; i < 6; i++) {
    if (i >= oct) break;
    s += a * vnoise3(p); n += a;
    p = p * 2.03 + vec3(1.7, 9.2, 3.1);
    a *= 0.5;
  }
  return s / n;
}
// Направление штриха в «двойном угле»: усреднение по mip-уровням не ломает ориентацию.
vec2 dbl(vec2 d) { d = normalize(d + 1e-6); return vec2(d.x * d.x - d.y * d.y, 2.0 * d.x * d.y); }
`;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== shaders/eye.js ===== */
/* SENTIENT — shaders/eye.js
 * Процедурный глаз. Рисуется в отдельную текстуру (2 выхода, MRT):
 *   oColor.rgb — цвет (HDR), oColor.a — «плотность» для выбора ASCII-символа;
 *   oInfo.rg  — направление структуры (волокна, веко, ресницы) в двойном угле,
 *   oInfo.b   — сколько показывать гладкой картинки в режиме HYBRID,
 *   oInfo.a   — подсказка «бинарные символы» (режим DIGITAL, цифровые осколки).
 * Пространство глаза: полуширина глазной щели = 1, y вверх.
 */
(function (S) {
  'use strict';
  S.SHADERS = S.SHADERS || {};

  S.SHADERS.eye = /* glsl */`#version 300 es
precision highp float;
in vec2 vUv;
layout(location = 0) out vec4 oColor;
layout(location = 1) out vec4 oInfo;

uniform vec2 uExt;
uniform float uTime;
uniform vec2 uGaze;        // yaw, pitch (рад)
uniform vec2 uLidGaze;     // взгляд с запаздыванием — за ним следуют веки
uniform vec4 uLid;         // x закрытие 0..1, y раскрытие (1 норма), z прищур, w сон
uniform float uPupil;      // радиус зрачка в долях радиуса радужки
uniform vec3 uStyle;       // веса: ASCII, HYBRID, DIGITAL
uniform vec3 uIrisColor;
uniform float uGlow;
uniform float uDream;
uniform float uGlitch;
uniform sampler2D uIrisTex;  // запечённый узор радужки
uniform float uIrisTexW;
uniform float uHighlightCap;
uniform float uSparkle;    // аудио: высокие частоты
uniform float uLineW;      // высота ячейки символа в глазных единицах — минимальная толщина линий

${S.SHADERS.noise}

const float IRIS_ANG = 0.42;           // угловой радиус радужки (~24°): диаметр ≈ 38% ширины глазной щели
const vec3 LIGHT = vec3(-0.338, 0.531, 0.777);
const vec3 WARM_WHITE = vec3(1.0, 0.878, 0.769);

float bumpU(float s) { s = clamp(s, -1.0, 1.0); return pow(max(1.0 - s * s, 0.0), 0.72) * (1.0 + 0.16 * s); }
float bumpL(float s) { s = clamp(s, -1.0, 1.0); return pow(max(1.0 - s * s, 0.0), 0.95) * (1.0 - 0.14 * s); }
float cornerY(float s) { return mix(0.045, -0.025, clamp(s * 0.5 + 0.5, 0.0, 1.0)); }

// Края век для координаты x: открытая форма (U0/L0) и текущая с учётом моргания (U/Lo).
void lidCurves(float x, out float U, out float Lo, out float U0, out float L0) {
  float b = max(1.0 - x * x, 0.0);
  U0 = cornerY(x) + 0.385 * bumpU(x) + uLidGaze.y * 0.30 * b;
  L0 = cornerY(x) - 0.245 * bumpL(x) + uLidGaze.y * (uLidGaze.y < 0.0 ? 0.24 : 0.08) * b;
  float cl = mix(L0, U0, 0.24) - 0.012 * b;           // линия смыкания — ближе к нижнему веку
  float cu = 1.0 - (1.0 - uLid.x) * uLid.y;          // <0 = глаз раскрыт шире обычного
  U = mix(U0, cl, cu);
  Lo = mix(L0, cl, clamp(uLid.x + uLid.z * 0.28, 0.0, 1.0));
  U = max(U, Lo);
}

void lids(float x, out float U, out float Lo, out float U0, out float L0) {
  lidCurves(x, U, Lo, U0, L0);
  if (uStyle.z > 0.001) {                            // DIGITAL: веки как ломаная линия
    float q0 = floor(x * 6.0) / 6.0, f = fract(x * 6.0);
    float a, b, c, d, a2, b2, c2, d2;
    lidCurves(q0, a, b, c, d);
    lidCurves(q0 + 1.0 / 6.0, a2, b2, c2, d2);
    float k = uStyle.z * 0.85;
    U = mix(U, mix(a, a2, f), k); Lo = mix(Lo, mix(b, b2, f), k);
    U0 = mix(U0, mix(c, c2, f), k); L0 = mix(L0, mix(d, d2, f), k);
  }
}

// Радужка: статичный узор «запечён» при старте в полярную текстуру uIrisTex (θ × t),
// здесь только одна выборка + цвет + динамические слои (сон, DIGITAL — в main).
// t — 0 у зрачка, 1 у лимба; расширение зрачка двигает t, поэтому волокна сжимаются как настоящие.
void irisPattern(float th, float t, float lod, out vec3 col, out float dens, out float fiberCoh, out float ring) {
  float thd = th + uDream * (t * 5.0 - uTime * 0.25);
  vec4 B = textureLod(uIrisTex, vec2(thd / 6.2831853 + 0.5, t), lod);
  float lum = B.r * 2.0;
  ring = B.a;
  fiberCoh = B.b;
  float limb = smoothstep(0.84, 1.0, t);
  vec3 cIn  = mix(uIrisColor, vec3(1.0, 0.72, 0.42), 0.22) * 0.95;
  vec3 cOut = uIrisColor * uIrisColor * 0.62;
  col = mix(cOut, cIn, B.g) * lum;
  // Абстрактные узоры «цифрового сна».
  if (uDream > 0.001) {
    float sp = th * 3.0 + log(max(t, 0.02)) * 6.0 - uTime * 0.6;
    float pat = 0.5 + 0.5 * sin(sp * 4.0) * sin(t * 28.0 - uTime * 1.4);
    col = mix(col, mix(uIrisColor * 0.35, vec3(1.0, 0.8, 0.55), pat) * (1.0 - limb * 0.6), uDream * 0.7);
    lum = mix(lum, pat, uDream * 0.6);
  }
  dens = clamp(0.30 + 0.75 * lum, 0.0, 1.0);
}

void main() {
  vec2 p = (vUv * 2.0 - 1.0) * uExt;
  float px = max(fwidth(p.x), 1e-4);

  if (uGlitch > 0.001) {                               // горизонтальные сдвиги полос
    float band = floor(p.y * 18.0) + floor(uTime * 7.0) * 13.0;
    p.x += step(0.82, hash11(band)) * (hash11(band + 3.1) - 0.5) * 0.22 * uGlitch;
  }

  // Ранний выход: далеко за пределами кожи ничего нет (~40% текселей текстуры глаза).
  if (length(p * vec2(0.66, 1.18)) > 0.93) { oColor = vec4(0.0); oInfo = vec4(0.5, 0.5, 0.0, 0.0); return; }

  float sD = uStyle.z;
  float xs = p.x - uLidGaze.x * 0.10 * (1.0 - p.x * p.x);
  float U, Lo, U0, L0;
  lids(xs, U, Lo, U0, L0);
  float e = 0.01, Ua, La, Ub, Lb, t0, t1;
  lids(xs + e, Ua, La, t0, t1);
  lids(xs - e, Ub, Lb, t0, t1);
  vec2 tanU = vec2(1.0, (Ua - Ub) / (2.0 * e));
  vec2 tanL = vec2(1.0, (La - Lb) / (2.0 * e));

  float aa = px * 1.5;
  float open = smoothstep(Lo - aa, Lo + aa, p.y) * smoothstep(U + aa, U - aa, p.y) * step(abs(p.x), 1.05);
  float closure = 1.0 - (1.0 - uLid.x) * uLid.y;
  float b = max(1.0 - p.x * p.x, 0.0);

  // ---------- глазное яблоко (сфера) ----------
  vec2 q = p - vec2(0.0, 0.01);
  float r2 = dot(q, q);
  vec3 n = vec3(q, sqrt(max(1.0 - r2, 0.0)));
  vec3 axis = normalize(vec3(sin(uGaze.x) * cos(uGaze.y), sin(uGaze.y), cos(uGaze.x) * cos(uGaze.y)));
  vec3 t1v = normalize(cross(vec3(0.0, 1.0, 0.0), axis));
  vec3 t2v = cross(axis, t1v);
  float cosA = clamp(dot(n, axis), -1.0, 1.0);
  float rI = acos(cosA) / IRIS_ANG;                    // 1 = лимб
  float th = atan(dot(n, t2v), dot(n, t1v));
  vec2 ic = vec2(0.0, 0.01) + axis.xy;                 // центр радужки на экране
  vec3 nl = vec3(dot(n, t1v), dot(n, t2v), cosA);      // координаты, вращающиеся вместе с глазом

  float lidSh = smoothstep(0.0, 0.17, U - p.y);        // тень верхнего века
  float lowSh = smoothstep(0.0, 0.05, p.y - Lo);
  float ao = mix(0.16, 1.0, lidSh) * mix(0.55, 1.0, lowSh) * mix(0.45, 1.0, smoothstep(1.05, 0.65, abs(p.x)));
  float diff = max(dot(n, LIGHT), 0.0);

  vec3 ball = vec3(0.0); float bDens = 0.0, bHyb = 0.0, bBin = 0.0; vec2 bOri = vec2(0.0);
  float spec = 0.0;
  if (open > 0.0) {
    // Склера: тёмная, тёплая; сосуды вращаются вместе с глазом.
    vec3 scl = mix(vec3(0.085, 0.022, 0.030), vec3(0.24, 0.085, 0.075), 0.35 + 0.65 * diff);
    float v1 = pow(1.0 - abs(vnoise3(nl * 7.0 + 3.0) * 2.0 - 1.0), 12.0);
    float v2 = pow(1.0 - abs(vnoise3(nl * 15.0 + 9.0) * 2.0 - 1.0), 16.0);
    float vmask = smoothstep(1.1, 1.9, rI) * (0.35 + 0.65 * smoothstep(0.3, 0.9, abs(nl.x)));
    float vess = (v1 * 0.6 + v2 * 0.4) * vmask;
    scl = mix(scl, vec3(0.45, 0.05, 0.075), vess);
    scl *= mix(1.0, 1.12, smoothstep(1.3, 1.04, rI));   // светлее у лимба — граница радужки читается
    if (sD > 0.001) {
      float grid = max(smoothstep(0.95, 1.0, cos(nl.x * 42.0)), smoothstep(0.95, 1.0, cos(nl.y * 42.0)));
      scl = mix(scl, scl * 0.6 + uIrisColor * 0.12 * grid, sD);
    }
    float sDens = 0.17 + 0.28 * diff * ao + vess * 0.35 + (vnoise3(nl * 18.0 + 5.0) - 0.5) * 0.16;
    // Штриховка склеры вдоль контура век (приём ASCII-графики): у краёв век — линии.
    float fy = clamp((p.y - Lo) / max(U - Lo, 1e-3), 0.0, 1.0);
    float nearLid = smoothstep(0.42, 0.0, min(fy, 1.0 - fy));
    vec2 sOriB = dbl(mix(tanL, tanU, fy)) * nearLid * 0.9;

    // Зрачок: дыхание (hippus), в DIGITAL — диафрагма из 7 лепестков.
    float pupil = uPupil * (1.0 + 0.035 * (vnoise3(vec3(cos(th) * 5.0, sin(th) * 5.0, uTime * 0.3)) - 0.5));
    if (sD > 0.001) {
      float seg = 0.8975979;                           // 2π / 7
      float a2 = mod(th + uTime * 0.05, seg) - seg * 0.5;
      pupil = mix(pupil, pupil * cos(seg * 0.5) / cos(a2), sD);
    }
    float tI = clamp((rI - pupil) / (1.0 - pupil), 0.0, 1.0);
    vec3 irisC; float iDens, fCoh, ring;
    // mip-уровень текстуры радужки по плотности текселей (без производных — безопасно в ветвлении).
    float rPx = max(sin(rI * IRIS_ANG), 0.004) / px;
    float lodI = max(0.0, max(log2(uIrisTexW / (6.2831853 * rPx)), log2(256.0 * px / max((1.0 - pupil) * 0.41, 0.05))) - 0.5);
    irisPattern(th, tI, lodI, irisC, iDens, fCoh, ring);
    vec2 rdir = p - ic;
    vec2 iOri = mix(dbl(rdir), dbl(vec2(-rdir.y, rdir.x)), ring * 0.8) * fCoh;
    float iBin = 0.0;
    if (sD > 0.001) {                                  // цифровые кольца данных
      float ri = floor(tI * 7.0), fr = fract(tI * 7.0);
      float a01 = th / 6.2831853 + 0.5 + uTime * (hash11(ri * 3.7) - 0.5) * 0.5;
      float segs = 8.0 + floor(hash11(ri * 1.3) * 5.0) * 6.0;
      float on = step(0.35, fract(a01 * segs)) * step(0.15, fr) * step(fr, 0.85)
               * step(0.3, hash11(floor(a01 * segs) + ri * 17.0 + floor(uTime * 0.5 + ri)));
      float spoke = smoothstep(0.93, 1.0, cos(th * 24.0)) * 0.35;
      vec3 dc = mix(uIrisColor * 0.25, vec3(1.0, 0.75, 0.5), on * 0.75) * (0.25 + 0.9 * on) + spoke * uIrisColor;
      irisC = mix(irisC, dc * (1.0 - smoothstep(0.85, 1.0, tI) * 0.5), sD);
      iDens = mix(iDens, 0.2 + 0.75 * on, sD);
      iOri = mix(iOri, dbl(vec2(-rdir.y, rdir.x)) * on, sD);
      iBin = sD * on;
    }
    // Свет на радужке: тень века, каустика на противоположной от света стороне, свечение.
    float caus = smoothstep(0.5, 0.95, tI) * max(0.0, dot(normalize(rdir + 1e-5), -LIGHT.xy)) * 0.55;
    vec3 irisLit = irisC * (0.35 + 0.65 * lidSh) * (0.6 + 0.4 * diff) + irisC * uGlow * 0.42 * mix(0.55, 1.0, lidSh)
                 + caus * vec3(1.0, 0.62, 0.3) * irisC * 1.4;
    float irisMask = smoothstep(1.03, 0.96, rI);
    float pupMask = smoothstep(pupil - 0.015, pupil + 0.015, rI);
    float core = exp(-pow(rI / max(pupil * 0.55, 0.01), 2.0)) * 0.05 * uGlow;   // тлеющее ядро в глубине зрачка
    vec3 pupC = vec3(0.35, 0.05, 0.02) * core;

    vec3 ir = mix(pupC, irisLit, pupMask);
    ball = mix(scl * ao, ir * mix(0.35, 1.0, ao), irisMask);
    bDens = mix(sDens * ao, iDens * pupMask * mix(0.5, 1.0, lidSh), irisMask);
    float rimP = exp(-pow((rI - pupil) / 0.03, 2.0));  // контур зрачка — плотное кольцо символов
    bDens = max(bDens, rimP * 0.75 * irisMask);
    bOri = mix(sOriB * (1.0 - vess), iOri, irisMask * pupMask);
    bOri = mix(bOri, dbl(vec2(-rdir.y, rdir.x)), rimP * irisMask);
    bHyb = mix(0.55, 0.95, irisMask);
    bBin = iBin * irisMask;

    // Роговица: выпуклость, резкий блик, отражение окна и «падающего кода».
    float bulge = smoothstep(1.35, 0.0, rI);
    vec3 nc = normalize(n + axis * 0.42 * bulge);
    vec3 rv = reflect(vec3(0.0, 0.0, -1.0), nc);
    float sp = pow(max(dot(rv, LIGHT), 0.0), 700.0) * 3.2;
    vec2 wq = (rv.xy - LIGHT.xy - vec2(0.015, -0.01)) / vec2(0.065, 0.05);
    float win = (1.0 - smoothstep(0.8, 1.0, max(abs(wq.x), abs(wq.y))))
              * smoothstep(0.05, 0.13, abs(wq.x)) * smoothstep(0.05, 0.13, abs(wq.y)) * 0.42;
    float code = smoothstep(0.80, 1.0, vnoise3(vec3(rv.x * 70.0, rv.y * 5.0 + uTime * 1.6, 4.0))) * 0.10 * bulge;
    spec = (sp + win * smoothstep(1.5, 0.9, rI)) * mix(0.15, 1.0, lidSh) * (1.0 + uSparkle * 0.5) + code;
    ball += WARM_WHITE * spec;
    bDens = max(bDens, clamp(spec * 1.2, 0.0, 1.0));
    bHyb = max(bHyb, clamp(spec * 2.0, 0.0, 1.0));

    // Слёзная плёнка у нижнего века и слёзное мясцо во внутреннем углу.
    float tear = exp(-pow((p.y - Lo - 0.009) / 0.0045, 2.0)) * b * 0.35;
    ball += WARM_WHITE * tear * 0.5;
    vec2 cq = (p - vec2(0.955, -0.018)) * vec2(1.0, 1.35);
    float car = smoothstep(0.09, 0.03, length(cq));
    vec3 carC = vec3(0.28, 0.055, 0.065) * (0.7 + 0.6 * vnoise3(vec3(p * 60.0, 1.0)))
              + WARM_WHITE * step(0.92, vnoise3(vec3(p * 95.0, 2.0))) * 0.35;
    ball = mix(ball, carC, car);
    bDens = mix(bDens, 0.32, car);
    // За пределами сферы (у самых уголков) — тёмная складка конъюнктивы.
    float beyond = smoothstep(0.96, 1.02, sqrt(r2));
    ball = mix(ball, vec3(0.09, 0.015, 0.02), beyond * (1.0 - car));
  }

  // ---------- веки, ресницы, кожа ----------
  float dU = p.y - U, dL = Lo - p.y;
  float fadeR = length(p * vec2(0.66, 1.18));
  float skinFade = 1.0 - smoothstep(0.48, 0.92, fadeR);
  vec3 skin = vec3(0.0); float sDen = 0.0, lashAll = 0.0; vec2 sOri = vec2(0.0); float sBin = 0.0;
  if (skinFade > 0.0 && open < 1.0) {
    float sdiff = r2 < 1.0 ? max(dot(n, LIGHT), 0.0) : 0.45;     // закрытое веко повторяет форму яблока
    float creaseY = U0 + (0.17 * pow(b, 0.6) + 0.02) * (1.0 - 0.45 * closure);
    float dc = p.y - creaseY;
    float lw = max(0.012, uLineW * 0.45);
    float crease = exp(-pow(dc / max(0.018, lw), 2.0)) * step(0.0, dU) * pow(b, 0.5);
    float fold = smoothstep(0.0, 0.05, dc) * exp(-max(dc, 0.0) * 6.0) * pow(b, 0.5);
    float mU = exp(-pow((dU - lw * 0.9) / lw, 2.0)) * step(0.0, dU) * pow(b, 0.3);
    float mL = exp(-pow((dL - lw * 0.8) / (lw * 0.85), 2.0)) * step(0.0, dL) * pow(b, 0.3);
    float wv = (p.y > U) ? (p.y - U0) : (L0 - p.y);
    float wr = vnoise3(vec3(p.x * 6.0, wv * 42.0, 1.0));
    float wrin = smoothstep(0.55, 0.85, wr) * 0.5 * smoothstep(0.03, 0.12, abs(wv));
    float pores = vnoise3(vec3(p * 150.0, 3.0));
    vec2 dI = p - ic;
    float spill = exp(-dot(dI, dI) * 2.6) * uGlow;
    float nearM = smoothstep(0.22, 0.0, min(abs(dU), abs(dL)));

    vec3 sk = vec3(0.050, 0.013, 0.016) * (0.45 + 0.9 * sdiff) * (0.85 + 0.3 * pores);
    sk *= 1.0 - crease * 0.75;
    sk *= 1.0 - wrin * 0.35;
    sk += fold * vec3(0.05, 0.015, 0.017);
    sk += (mU + mL) * vec3(0.26, 0.065, 0.07);
    sk += spill * vec3(0.14, 0.03, 0.022) * (0.3 + nearM);
    sDen = 0.015 + 0.05 * sdiff + 0.32 * crease + 0.12 * fold + 0.85 * (mU + mL) + wrin * 0.08 + spill * 0.06;
    sOri = dbl(tanU) * clamp(mU * 1.2 + crease + fold * 0.6 + wrin * 0.6, 0.0, 1.0) * step(0.0, dU)
         + dbl(tanL) * clamp(mL * 1.2 + wrin * 0.6, 0.0, 1.0) * step(0.0, dL);

    // Ресницы: верхние — длинные, загнутые наружу; при закрытом глазе опускаются вниз.
    float lflip = mix(1.0, -0.85, smoothstep(0.55, 0.95, closure));
    float dUs = dU * sign(lflip) - lw * 1.4;      // ресницы растут чуть выше края века
    float bb = pow(b, 0.35);
    float lash = 0.0; vec2 lDir = vec2(0.0, 1.0);
    if (dUs > -0.004 && dUs < 0.16 && abs(p.x) < 1.02) {
      for (int i = 0; i < 2; i++) {
        float fi = float(i);
        float N = 56.0 + 19.0 * fi;
        float slant = p.x * 0.55;
        float curl = 1.9;
        float xx = p.x - dUs * slant - dUs * dUs * curl * p.x;
        float k = floor(xx * N + fi * 0.5);
        float lr = fract(xx * N + fi * 0.5) - 0.5;
        float len = (0.055 + 0.075 * hash11(k * 7.31 + fi * 3.0)) * bb * abs(lflip);
        float w = 0.16 * (1.0 - smoothstep(0.0, len, dUs)) + 0.025;
        lash = max(lash, smoothstep(w, w * 0.35, abs(lr)) * step(dUs, len) * smoothstep(-0.004, 0.004, dUs) * (1.0 - 0.3 * fi));
        lDir = vec2(slant + 2.0 * dUs * curl * p.x, 1.0);
      }
    }
    // Нижние ресницы: короче, реже, вниз и наружу.
    float dLl = dL - lw * 1.3;
    if (dLl > -0.003 && dLl < 0.06 && abs(p.x) < 0.95) {
      float N = 38.0;
      float xx = p.x - dLl * p.x * 0.7;
      float k = floor(xx * N);
      float lr = fract(xx * N) - 0.5;
      float len = (0.022 + 0.03 * hash11(k * 3.17 + 9.0)) * pow(b, 0.5);
      float w = 0.13 * (1.0 - smoothstep(0.0, len, dLl)) + 0.02;
      float ll = smoothstep(w, w * 0.35, abs(lr)) * step(dLl, len) * smoothstep(-0.003, 0.003, dLl) * 0.7;
      if (ll > lash) { lash = ll; lDir = vec2(p.x * 0.7, -1.0); }
    }
    lashAll = lash;
    sk = mix(sk, vec3(0.010, 0.003, 0.004) + spill * vec3(0.05, 0.01, 0.008), lash * 0.85);
    sDen = max(sDen, lash * 0.48);
    sOri = mix(sOri, dbl(lDir), lash);

    // Цифровые осколки по краю кожи: блоки медленно отрываются и исчезают.
    float edge = smoothstep(0.02, 0.25, skinFade) * (1.0 - smoothstep(0.55, 0.9, skinFade));
    vec2 blk = floor(p * vec2(22.0, 26.0));
    float hb = hash12(blk + floor(uTime * 0.35 + hash12(blk) * 3.0));
    float keep = step(hb, skinFade * 1.25);
    float frag = edge * step(skinFade, hb) * step(hb, skinFade + 0.06) * step(0.6, hash12(blk * 1.7 + 4.0));
    skin = sk * skinFade * keep + frag * uIrisColor * 0.05;
    sDen = sDen * skinFade * skinFade * keep + frag * 0.28;
    sOri *= skinFade * keep;
    sBin = frag;
  }

  vec3 col = mix(skin, ball, open);
  float dens = mix(sDen, bDens, open);
  vec2 ori = mix(sOri, bOri, open);
  float hyb = mix(0.22 + lashAll * -0.1, bHyb, open);
  float bin = mix(sBin, bBin, open);

  col = min(col, vec3(uHighlightCap));
  oColor = vec4(col, clamp(dens, 0.0, 1.0));
  oInfo = vec4(clamp(ori * 0.5 + 0.5, 0.0, 1.0), hyb, bin);
}`;

  // Запекание статичного узора радужки (один раз при старте и после восстановления контекста).
  // x — угол (−π..π, бесшовно по кругу), y — t (0 у зрачка, 1 у лимба).
  S.SHADERS.irisBake = /* glsl */`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
${S.SHADERS.noise}
void main() {
  float th = (vUv.x * 2.0 - 1.0) * 3.14159265, t = vUv.y;
  float c = cos(th), s = sin(th);
  float warp = vnoise3(vec3(c * 3.0, s * 3.0, t * 2.5 + 11.0)) - 0.5;
  float thw = th + warp * 0.24;
  float cw = cos(thw), sw = sin(thw);
  float f1 = fbm3(vec3(cw * 20.0, sw * 20.0, t * 3.2), 5);          // радиальные волокна стромы
  float f2 = vnoise3(vec3(cw * 64.0, sw * 64.0, t * 3.2 + 5.0));   // тонкие волокна
  float fibers = f1 * 0.62 + f2 * 0.38;
  float tc = 0.31 + 0.075 * (vnoise3(vec3(c * 4.0, s * 4.0, 3.1)) - 0.5);   // колларетка
  float ring = exp(-pow((t - tc) / 0.032, 2.0));
  float inner = 1.0 - smoothstep(tc - 0.03, tc + 0.03, t);
  float cn = vnoise3(vec3(cw * 11.0, sw * 11.0, t * 5.5 + 17.0));           // крипты Фукса
  float zone = smoothstep(tc + 0.02, tc + 0.10, t) * (1.0 - smoothstep(0.70, 0.88, t));
  float crypt = smoothstep(0.60, 0.74, cn) * zone;
  float cryptRim = (smoothstep(0.52, 0.60, cn) - smoothstep(0.60, 0.66, cn)) * zone;
  float fur = smoothstep(0.78, 1.0, sin(t * 34.0 + vnoise3(vec3(c * 4.0, s * 4.0, t * 2.0)) * 3.0))
            * smoothstep(0.58, 0.76, t) * step(0.45, vnoise3(vec3(c * 6.0, s * 6.0, 9.0)));   // бороздки
  float ruff = 1.0 - smoothstep(0.0, 0.045 + 0.03 * vnoise3(vec3(c * 18.0, s * 18.0, 2.0)), t); // кайма
  float limb = smoothstep(0.84, 1.0, t);
  float nev = smoothstep(0.86, 0.9, vnoise3(vec3(c * 9.0, s * 9.0, t * 4.0 + 40.0))) * zone;     // пятнышки
  float fc = smoothstep(0.32, 0.74, fibers);
  float streak = smoothstep(0.58, 0.86, f2) * (1.0 - inner * 0.4)
               * smoothstep(0.3, 0.62, vnoise3(vec3(cw * 30.0, sw * 30.0, t * 9.0 + 2.0)));
  float lum = 0.07 + 0.95 * fc * fc + 0.38 * streak + ring * 0.22 + cryptRim * 0.25;
  lum *= 1.0 - crypt * 0.75;
  lum *= 1.0 - fur * 0.4;
  lum = lum * (1.0 - limb * 0.85) + 0.05 * (1.0 - limb);
  lum *= 1.0 - nev * 0.5;
  lum *= 1.0 - ruff * 0.9;
  float coh = clamp(abs(f2 - 0.5) * 1.6 + 0.45, 0.0, 1.0) * (1.0 - crypt) * (1.0 - limb * 0.5);
  o = vec4(clamp(lum * 0.5, 0.0, 1.0), clamp(inner * 0.85 + ring * 0.25, 0.0, 1.0), coh, ring);
}`;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== shaders/bloom.js ===== */
/* SENTIENT — shaders/bloom.js
 * Свечение считается только по текстуре глаза и в уменьшенном разрешении (1/4 или 1/8):
 * это в десятки раз дешевле полноэкранного bloom в 4K и выглядит так же.
 */
(function (S) {
  'use strict';
  S.SHADERS = S.SHADERS || {};

  // Выделение ярких участков. Читает сразу нужный mip-уровень текстуры глаза.
  S.SHADERS.bloomPrefilter = /* glsl */`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uSrc;
uniform float uLod;
uniform float uThreshold;
void main() {
  vec3 c = textureLod(uSrc, vUv, uLod).rgb;
  float br = max(c.r, max(c.g, c.b));
  float soft = clamp(br - uThreshold + 0.25, 0.0, 0.5);
  soft = soft * soft / 2.0;                         // мягкое колено
  float w = max(soft, br - uThreshold) / max(br, 1e-4);
  o = vec4(c * w, 1.0);
}`;

  // Раздельное гауссово размытие: 5 выборок с линейной фильтрацией = 9 тапов.
  S.SHADERS.bloomBlur = /* glsl */`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 o;
uniform sampler2D uSrc;
uniform vec2 uDir;      // шаг в UV (с учётом радиуса)
void main() {
  vec3 c = texture(uSrc, vUv).rgb * 0.2270270;
  c += texture(uSrc, vUv + uDir * 1.3846154).rgb * 0.3162162;
  c += texture(uSrc, vUv - uDir * 1.3846154).rgb * 0.3162162;
  c += texture(uSrc, vUv + uDir * 3.2307692).rgb * 0.0702703;
  c += texture(uSrc, vUv - uDir * 3.2307692).rgb * 0.0702703;
  o = vec4(c, 1.0);
}`;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== shaders/composite.js ===== */
/* SENTIENT — shaders/composite.js
 * Главный полноэкранный проход в нативном разрешении:
 *   1) фон и 3 слоя цифрового дождя (процедурно, без геометрии);
 *   2) скрытые сообщения с цифровым эхом и распадом на символы;
 *   3) ASCII-глаз: экран делится на ячейки, в каждой символ выбирается по плотности
 *      и направлению структуры из текстуры глаза; в HYBRID поверх — гладкая радужка;
 *   4) bloom, волны DATA PULSE, glitch, зерно, сканлайны, виньетка, дизеринг.
 * Символы рисуются из SDF-атласа, поэтому остаются резкими в любом разрешении.
 */
(function (S) {
  'use strict';
  S.SHADERS = S.SHADERS || {};

  S.SHADERS.composite = /* glsl */`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uShift;          // сдвиг пикселей OLED Care
uniform vec2 uCell;           // размер ячейки глаза (px)
uniform sampler2D uAtlas;
uniform sampler2D uLut;
uniform sampler2D uEyeColor;
uniform sampler2D uEyeInfo;
uniform sampler2D uBloomA;
uniform sampler2D uBloomB;
uniform sampler2D uMsg;
uniform int uRainCount;
uniform vec2 uEyeCenter;      // px
uniform float uEyeScale;      // px на глазную единицу
uniform vec2 uEyeRot;         // cos, sin наклона
uniform vec2 uEyeExt;
uniform float uEyeTexel;      // глазных единиц на тексель текстуры глаза
uniform vec2 uIrisUv;         // центр радужки в UV текстуры глаза
uniform vec3 uStyle;
uniform vec4 uRain;           // плотность, скорость, число слоёв, яркость (сон/аудио)
uniform float uAwakeRadius;   // волна возвращения дождя после сна (0..2+)
uniform vec3 uRainColor;
uniform vec2 uParallax;       // смещение в px для среднего слоя
uniform vec4 uMsgA[2];
uniform vec4 uMsgD[2];
uniform vec4 uMsgC[2];
uniform vec4 uPulse[4];       // x, y (px), возраст (с), сила
uniform vec4 uFx;             // bloom, зерно, сканлайны, glitch
uniform vec4 uFx2;            // виньетка, яркость, темнота фона, свет глаза
uniform float uChroma;
uniform float uEyeGlyphGain;

${S.SHADERS.noise}

const vec3 EMBER = vec3(0.910, 0.416, 0.141);
const vec3 AMBER = vec3(1.0, 0.608, 0.259);
const vec3 WARM_WHITE = vec3(1.0, 0.878, 0.769);

int lutId(int x, int row) { return int(texelFetch(uLut, ivec2(x, row), 0).r * 255.0 + 0.5); }

// Покрытие символа id в точке uv ячейки (0..1, y вверх). aa/blur — в единицах SDF.
float glyph(int id, vec2 uv, float aa, float blur) {
  vec2 slot = vec2(float(id % 16), float(id / 16));
  vec2 g = vec2(0.19 + clamp(uv.x, 0.0, 1.0) * 0.62, 1.0 - clamp(uv.y, 0.0, 1.0));
  float d = textureLod(uAtlas, (slot + g) / vec2(16.0, 8.0), 0.0).r;
  return smoothstep(0.5 - aa - blur, 0.5 + aa, d);
}
float aaFor(float cellH) { return clamp(1.6 / cellH, 0.02, 0.45); }   // 64px-слот, SPREAD 8

vec2 toEye(vec2 f) {
  vec2 d = (f - uEyeCenter) / uEyeScale;
  return vec2(d.x * uEyeRot.x + d.y * uEyeRot.y, -d.x * uEyeRot.y + d.y * uEyeRot.x);
}
float slotVal(vec4 a[2], int i) { return a[i / 4][i % 4]; }

vec3 rainLayer(vec2 frag, float cellH, float speed, float dens, float bright, float blur,
               float seed, vec3 tint, float pulse, out float covOut) {
  covOut = 0.0;
  vec2 cs = vec2(cellH * 0.62, cellH);
  vec2 g = frag / cs;
  vec2 id = floor(g);
  vec2 cuv = fract(g);
  float colSeed = hash11(id.x * 1.37 + seed);
  if (colSeed > dens) return vec3(0.0);
  float row = floor(uRes.y / cs.y) - id.y;
  float sp = (0.55 + 1.45 * hash11(colSeed * 91.7 + seed)) * speed;
  float len = 5.0 + 22.0 * hash11(colSeed * 53.1 + seed);
  float cyc = len + 8.0 + 40.0 * hash11(colSeed * 17.3 + seed);
  float head = uTime * sp + colSeed * 977.0;
  float dd = mod(head - row, cyc);
  if (dd > len && pulse < 0.05) return vec3(0.0);
  float tr = clamp(1.0 - dd / len, 0.0, 1.0);
  float inten = tr * tr * step(dd, len) + pulse * 0.35;
  float isHead = smoothstep(1.3, 0.0, dd);
  float gh = hash12(id + seed);
  float rate = gh < 0.55 ? 0.0 : (0.4 + 3.0 * gh);
  float gsel = hash12(id * 1.13 + floor(uTime * rate + gh * 10.0) * 0.731 + seed + pulse * 7.0);
  bool binary = hash11(colSeed * 7.7 + seed) > 0.78;
  int gid = binary ? lutId(8 + int(gsel * 2.0), 5) : lutId(int(gsel * float(uRainCount)), 4);
  float cov = glyph(gid, cuv, aaFor(cellH), blur);
  covOut = cov * inten;
  vec3 head3 = mix(EMBER, WARM_WHITE, step(0.93, hash11(colSeed * 3.3 + floor(uTime * 0.2))));
  return mix(tint, head3, isHead * 0.75) * (inten * 0.85 + isHead * 0.55) * bright * cov;
}

void main() {
  vec2 frag = gl_FragCoord.xy + uShift;
  float glitch = uFx.w;
  if (glitch > 0.001) {
    float band = floor(frag.y / (uCell.y * 2.0));
    float gq = hash12(vec2(band, floor(uTime * 7.0)));
    frag.x += step(0.88, gq) * (gq - 0.94) * glitch * uCell.x * 9.0;
  }
  vec2 uv = frag / uRes;
  float aspect = uRes.x / uRes.y;

  // ---------- клетка основной сетки ----------
  vec2 cellId = floor(frag / uCell);
  vec2 cuv = fract(frag / uCell);
  vec2 cc = (cellId + 0.5) * uCell;

  // DATA PULSE: мягкие кольцевые волны от клика.
  float pulse = 0.0;
  for (int k = 0; k < 4; k++) {
    vec4 P = uPulse[k];
    if (P.w <= 0.0) continue;
    float dist = length(cc - P.xy) / uRes.y;
    float r = P.z * 0.55;
    pulse += exp(-pow((dist - r) / 0.03, 2.0)) * P.w * (1.0 - smoothstep(0.5, 1.6, P.z));
  }

  vec2 ep = toEye(frag);
  vec2 epc = toEye(cc);
  float eyeR = length(ep * vec2(0.72, 1.25));

  // ---------- фон ----------
  float darkness = uFx2.z;
  vec3 col = vec3(0.098, 0.024, 0.035) * exp(-eyeR * eyeR * 0.5) * (1.0 - darkness) * 0.6;

  // ---------- цифровой дождь ----------
  vec3 rain = vec3(0.0);
  float rainCovMid = 0.0;
  if (uRain.x > 0.001 && uRain.w > 0.001) {
    float c0, c1, c2;
    float top = mix(0.22, 1.25, smoothstep(0.05, 1.0, uv.y));        // как на референсе: плотнее сверху
    float eyeLight = 1.0 + 1.6 * uFx2.w * exp(-eyeR * eyeR * 0.9);  // глаз подсвечивает символы рядом
    float voidMask = smoothstep(0.85, 1.55, eyeR);                   // пустое пространство вокруг глаза
    float wake = smoothstep(uAwakeRadius, uAwakeRadius - 0.35, eyeR * 0.5);
    float k = top * mix(0.25, 1.0, voidMask) * eyeLight * uRain.w * wake;
    // дальний: мелкий, тусклый, медленный, слегка размытый
    rain += rainLayer(frag + uParallax * 0.35, uCell.y * 0.62, 2.6 * uRain.y, 0.60 * uRain.x, 0.30,
                      0.07, 11.0, uRainColor * 0.55, 0.0, c0);
    // средний: на сетке глаза, читаемый
    rain += rainLayer(frag + uParallax, uCell.y, 4.5 * uRain.y, 0.36 * uRain.x, 0.95,
                      0.0, 23.0, uRainColor, pulse, c1);
    rainCovMid = c1;
    // передний: редкие крупные символы, размыты «глубиной резкости»
    if (uRain.z > 2.5)
      rain += rainLayer(frag + uParallax * 2.2, uCell.y * 2.3, 1.3 * uRain.y, 0.08 * uRain.x, 0.16,
                        0.16, 37.0, mix(uRainColor, EMBER, 0.25), 0.0, c2);
    rain *= k;
  }

  // ---------- скрытые сообщения ----------
  vec3 msg = vec3(0.0);
  vec4 m0 = textureLod(uMsg, uv, 0.0);
  if (m0.g > 0.01) {
    int slot = int(m0.g * 8.0 + 0.5) - 1;
    float A = slotVal(uMsgA, slot), D = slotVal(uMsgD, slot), C = slotVal(uMsgC, slot);
    if (A > 0.002) {
      float ch = hash12(cellId + 3.1);
      float fall = D * D * (0.4 + ch) * 0.07;
      vec2 off = vec2(0.0, fall);
      float st = 0.006;                      // эхо-копии текста (под размер надписей)
      float t0 = textureLod(uMsg, uv + off, 0.0).r;
      float t1 = textureLod(uMsg, uv + off + vec2(0.0, st), 0.0).r;
      float t2 = textureLod(uMsg, uv + off + vec2(0.0015, st * 2.0), 0.0).r;
      float alive = step(D * 1.2, ch);
      float band = step(ch, D * 1.2) * step(D * 1.2 - 0.3, ch);
      float cellCov = textureLod(uMsg, cc / uRes + off, 0.0).r;
      int gid = lutId(int(hash12(cellId + floor(uTime * 3.0)) * float(uRainCount)), 4);
      float gm = glyph(gid, cuv, aaFor(uCell.y), 0.0) * cellCov * band;
      vec3 mc = C < 0.5 ? vec3(0.52, 0.47, 0.47) : (C < 1.5 ? vec3(0.62, 0.10, 0.16) : AMBER * 0.85);
      msg = mc * ((t0 + t1 * 0.42 + t2 * 0.2) * alive * 0.36 + gm * 0.9) * A;
    }
  }

  // ---------- глаз ----------
  vec3 eyeCol = vec3(0.0);
  float eyeCell = 0.0;
  vec2 euv = ep / uEyeExt * 0.5 + 0.5;
  if (all(greaterThan(euv, vec2(-0.02))) && all(lessThan(euv, vec2(1.02)))) {
    vec2 cuvE = epc / uEyeExt * 0.5 + 0.5;
    float texelPx = uEyeScale * uEyeTexel;          // экранных px на тексель
    float lod = log2(max(uCell.x / texelPx, 1.0));
    vec4 C = textureLod(uEyeColor, cuvE, lod);
    vec4 I = textureLod(uEyeInfo, cuvE, lod);
    float d = clamp(C.a * uEyeGlyphGain, 0.0, 1.0);
    eyeCell = smoothstep(0.02, 0.09, d);

    float h = hash12(cellId + floor(uTime / 4.5 + hash12(cellId * 0.71) * 9.0));
    h = fract(h + pulse * 2.7);
    vec2 o = I.rg * 2.0 - 1.0;
    float coh = length(o);
    float aa = aaFor(uCell.y);
    float cov;
    if (I.a > 0.45) {
      int id = lutId(8 + int(hash12(cellId + floor(uTime * 1.5 + h * 5.0)) * 2.0), 5);
      cov = glyph(id, cuv, aa, 0.0);
    } else if (coh > 0.34 && d > 0.10) {
      float ang = atan(o.y, o.x) * 0.5;
      int bin = int(mod(floor(ang / 0.7853982 + 0.5), 4.0));
      cov = glyph(lutId(bin + (d > 0.62 ? 4 : 0), 5), cuv, aa, 0.0);
    } else {
      float fb = d * 63.0;
      int b0 = int(fb), v = int(h * 4.0);
      float w = smoothstep(0.65, 1.0, fract(fb));
      cov = glyph(lutId(b0, v), cuv, aa, 0.0);
      if (w > 0.0) cov = mix(cov, glyph(lutId(min(b0 + 1, 63), v), cuv, aa, 0.0), w);
    }
    float mx = max(C.r, max(C.g, C.b));
    vec3 hue = C.rgb / max(mx, 0.02);
    float hot = smoothstep(0.9, 2.2, mx);
    vec3 gcol = mix(hue * (0.2 + 1.2 * pow(d, 1.1)), WARM_WHITE, hot) * (1.0 + pulse * 2.2);
    vec3 ascii = gcol * cov * eyeCell;

    // Гладкое изображение в полном разрешении (+ локальная хроматическая аберрация).
    vec2 ca = (euv - uIrisUv) * 0.006 * uChroma + vec2(glitch * 0.01, 0.0);
    vec3 sm = vec3(textureLod(uEyeColor, euv + ca, 0.0).r,
                   textureLod(uEyeColor, euv, 0.0).g,
                   textureLod(uEyeColor, euv - ca, 0.0).b);
    float hw = textureLod(uEyeInfo, euv, 0.0).b;
    float sH = uStyle.y * hw;
    // HYBRID: гладкая радужка «проступает» сквозь форму символов — символы остаются частью структуры.
    eyeCol = ascii * (1.0 - 0.3 * sH) + sm * (sH * (0.78 + 0.45 * cov) + uStyle.x * 0.12 + uStyle.z * 0.22 * hw);
    // Свечение (bloom) из уменьшенных буферов.
    vec3 bl = textureLod(uBloomA, euv, 0.0).rgb * 0.75 + textureLod(uBloomB, euv, 0.0).rgb * 0.9;
    eyeCol += bl * uFx.x;
  }

  // Сборка: дождь и надписи не видны сквозь глаз.
  float block = clamp(eyeCell, 0.0, 1.0);
  col += (rain + msg) * (1.0 - block * 0.92);
  col += eyeCol;
  col += uRainColor * pulse * 0.05 * (1.0 - block);

  // ---------- постобработка ----------
  vec2 vq = (uv - 0.5) * vec2(aspect, 1.0);
  col *= mix(1.0, smoothstep(1.25, 0.25, length(vq)), uFx2.x);
  float sl = max(2.0, floor(uRes.y / 540.0) + 1.0);
  col *= 1.0 - uFx.z * 0.22 * (0.5 + 0.5 * sin(frag.y * 6.2831853 / sl));
  float nz = hash12(gl_FragCoord.xy + fract(uTime * 13.17) * vec2(113.0, 71.0)) - 0.5;
  float mxc = max(col.r, max(col.g, col.b));
  col *= 1.0 + nz * uFx.y * 0.45;                       // зерно только на светлом — чёрный остаётся чёрным
  col *= uFx2.y;
  col = mix(col, 0.6 + 0.4 * (1.0 - exp(-(col - 0.6) / 0.4)), step(0.6, col));   // мягкое колено
  col += nz / 255.0 * step(1.5 / 255.0, mxc);          // дизеринг против полос на OLED
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`;
})(window.SENTIENT = window.SENTIENT || {});
