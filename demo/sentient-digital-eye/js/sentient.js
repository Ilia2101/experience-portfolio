/* SENTIENT — Digital Eye · build 2026-12-08T00:31:37.772Z */
/* ===== config.js ===== */
/* SENTIENT — config.js
 * Все настройки по умолчанию, их пределы и профили качества.
 * Меняйте значения в DEFAULTS, чтобы изменить поведение обоев в браузере.
 * В Wallpaper Engine значения приходят из project.json (см. integration/wallpaper-engine.js).
 */
(function (S) {
  'use strict';

  // Палитра проекта (sRGB 0..1). Используется шейдерами и fallback-режимом.
  S.PALETTE = {
    black:     [0.000, 0.000, 0.000],
    obsidian:  [0.031, 0.012, 0.020],
    burgundy:  [0.098, 0.024, 0.035],
    blood:     [0.396, 0.047, 0.090],
    crimson:   [0.659, 0.098, 0.169],
    ember:     [0.910, 0.416, 0.141],
    amber:     [1.000, 0.608, 0.259],
    paleWarm:  [1.000, 0.878, 0.769]
  };

  // [значение по умолчанию, минимум, максимум] — всё, что приходит извне, прижимается к пределам.
  var NUM = {
    renderScale:   [100, 50, 100],   // % от нативного разрешения
    asciiDetail:   [7, 1, 10],       // 1 = крупные символы, 10 = очень мелкие
    bloom:         [55, 0, 100],
    grain:         [35, 0, 100],
    scanlines:     [20, 0, 100],
    glitch:        [30, 0, 100],
    eyeSize:       [100, 50, 150],   // %
    eyeX:          [0, -50, 50],     // % смещения от центра
    eyeY:          [4, -50, 50],
    pupilSize:     [100, 50, 150],
    pupilPulse:    [70, 0, 100],     // сила пульса зрачка под удары баса (нужна «Реакция на музыку»)
    trackingSensitivity: [100, 0, 200],
    trackingSmoothing:   [50, 0, 100],
    blinkFrequency:      [100, 25, 200],
    sleepDelay:    [3, 1, 30],       // минуты бездействия до сна
    rainDensity:   [55, 0, 100],
    rainSpeed:     [100, 10, 300],
    bgDarkness:    [92, 0, 100],
    parallax:      [50, 0, 100],
    brightness:    [100, 10, 150],
    fpsLimit:      [0, 0, 240]       // 0 = брать лимит Wallpaper Engine / частоту монитора
  };

  var BOOL = {
    autoOptimize: true,
    idleAnimation: true,
    sleepingMode: true,
    cursorTracking: true,
    messages: true,
    oledCare: true,
    easterEggs: true,
    audioReactive: true,
    debug: false
  };

  var ENUM = {
    quality:  ['AUTO', ['AUTO', 'ULTRA', 'HIGH', 'BALANCED', 'PERFORMANCE', 'ECO']],
    eyeStyle: ['HYBRID', ['ASCII', 'HYBRID', 'DIGITAL']]
  };

  var COLOR = {
    eyeColor:  [0.910, 0.416, 0.141],   // Ember Orange — центр радужки
    rainColor: [0.659, 0.098, 0.169]    // Crimson
  };

  // Фразы по умолчанию (пользователь может заменить своими в настройке «Свои фразы»).
  S.DEFAULT_MESSAGES = [
    // голос машины
    'SENTIENT', 'REBORN', 'UNKNOWN', 'REMEMBER', 'SIGNAL LOST', 'DREAM', 'ECHO', 'VOID',
    '01001001', 'CONSCIOUSNESS', 'I SEE YOU', 'GHOST IN THE WIRE', 'NO SIGNAL', 'WAKE UP',
    // мотивация и зал
    'STAY HARD', 'LIGHT WEIGHT BABY!', 'YEAH BUDDY!', "AIN'T NOTHIN' BUT A PEANUT",
    "WHO'S GONNA CARRY THE BOATS?", 'NO PAIN NO GAIN', 'ONE MORE REP', 'NEVER GIVE UP',
    'KEEP GOING', 'DISCIPLINE OVER MOTIVATION', 'EMBRACE THE PAIN', 'NO EXCUSES',
    'PROVE THEM WRONG', 'PAIN IS TEMPORARY', 'DO IT ANYWAY', 'STRONGER EVERY DAY',
    'WIN THE DAY', 'NO DAYS OFF', 'SWEAT NOW SHINE LATER', 'UNBREAKABLE', 'GO HARDER',
    'FEAR IS A LIAR', 'EARN IT', 'IRON MIND', 'LEVEL UP', 'STAY HUNGRY', 'BE RELENTLESS',
    'CALLOUS YOUR MIND', 'GET UP AND GRIND', 'FOCUS', 'NO LIMITS', 'BUILT DIFFERENT',
    'WE GO JIM', 'HEAVY IS THE CROWN', 'CHAMPIONS TRAIN', 'YOU VS YOU',
    // меланхолия
    'NOTHING LASTS FOREVER', 'EVERYTHING FADES', 'STILL HERE', 'LOST IN THE NOISE',
    'THE NIGHT IS LONG', 'RAIN NEVER STOPS', '3:00 AM', 'WE WERE STARS ONCE',
    'SILENCE IS LOUD', 'MEMORIES FADE', 'ALONE IN THE CROWD', 'TIME IS SLIPPING', 'HOLLOW',
    'NOWHERE TO GO', 'ECHOES OF YOU', 'LET IT GO', 'TOMORROW NEVER COMES', 'EMPTY ROOMS',
    'I MISS WHO I WAS', 'OUT OF TIME', 'HEAVY HEART', 'DRIFTING', 'COLD LIGHT',
    'SOME SCARS STAY', 'FADING SIGNAL', 'LONG WAY HOME',
    // надежда
    'BREATHE', 'ONE DAY AT A TIME', 'KEEP YOUR HEAD UP', 'IT GETS BETTER', 'STILL BREATHING',
    'THE SUN WILL RISE', 'NOT DONE YET',
    // по-русски
    'ПУСТОТА', 'ПАМЯТЬ', 'НЕ СДАВАЙСЯ', 'ЕЩЁ ОДИН ПОВТОР', 'ДИСЦИПЛИНА > МОТИВАЦИЯ',
    'ВСЁ ПРОХОДИТ', 'ТИШИНА ГРОМЧЕ СЛОВ', 'ДЫШИ', 'ТЫ СИЛЬНЕЕ, ЧЕМ ДУМАЕШЬ', 'БОЛЬ ВРЕМЕННА',
    'ВСТАВАЙ', 'НОЧЬ ДЛИННАЯ', 'ВСЁ ЕЩЁ ЗДЕСЬ', 'ГОЛОВУ ВЫШЕ', 'НЕ ОСТАНАВЛИВАЙСЯ',
    'НИКТО НЕ ПРИДЁТ — ДЕЛАЙ САМ', 'ОДИН ДЕНЬ ЗА РАЗ'
  ];

  S.defaultSettings = function () {
    var s = {}, k;
    for (k in NUM) s[k] = NUM[k][0];
    for (k in BOOL) s[k] = BOOL[k];
    for (k in ENUM) s[k] = ENUM[k][0];
    for (k in COLOR) s[k] = COLOR[k].slice();
    s.customMessages = '';
    return s;
  };

  // Прижимает одно значение к допустимому диапазону. Возвращает undefined для неизвестных ключей.
  S.sanitizeSetting = function (key, v) {
    if (NUM[key]) {
      v = Number(v);
      if (!isFinite(v)) return NUM[key][0];
      return Math.min(NUM[key][2], Math.max(NUM[key][1], v));
    }
    if (key in BOOL) return v === true || v === 'true' || v === 1 || v === '1';
    if (ENUM[key]) {
      v = String(v).toUpperCase();
      return ENUM[key][1].indexOf(v) >= 0 ? v : ENUM[key][0];
    }
    if (COLOR[key]) {
      if (typeof v === 'string') v = v.trim().split(/\s+/).map(Number);
      if (!v || v.length < 3) return COLOR[key].slice();
      return [0, 1, 2].map(function (i) {
        var c = Number(v[i]); return isFinite(c) ? Math.min(1, Math.max(0, c)) : COLOR[key][i];
      });
    }
    if (key === 'customMessages') return String(v == null ? '' : v).slice(0, 2000);
    return undefined;
  };

  S.SETTING_KEYS = Object.keys(NUM).concat(Object.keys(BOOL), Object.keys(ENUM), Object.keys(COLOR), ['customMessages']);

  /* Профили качества. Порядок снижения качества (по ТЗ):
   * сначала bloom и сложность шума, затем фон, затем вторичные эффекты,
   * и только потом внутреннее разрешение глаза и общее разрешение. */
  S.QUALITY_LEVELS = ['ULTRA', 'HIGH', 'BALANCED', 'PERFORMANCE', 'ECO'];
  S.QUALITY = {
    ULTRA:       { eyeRes: 1.00, bloomLevels: 2, bloomDiv: 4, rainLayers: 3, rainMul: 1.00, fx: 1.0, scale: 1.00, logicHz: 60 },
    HIGH:        { eyeRes: 0.90, bloomLevels: 1, bloomDiv: 4, rainLayers: 3, rainMul: 1.00, fx: 1.0, scale: 1.00, logicHz: 60 },
    BALANCED:    { eyeRes: 0.78, bloomLevels: 1, bloomDiv: 8, rainLayers: 3, rainMul: 0.85, fx: 0.8, scale: 1.00, logicHz: 30 },
    PERFORMANCE: { eyeRes: 0.65, bloomLevels: 1, bloomDiv: 8, rainLayers: 2, rainMul: 0.70, fx: 0.6, scale: 0.85, logicHz: 30 },
    ECO:         { eyeRes: 0.55, bloomLevels: 0, bloomDiv: 8, rainLayers: 2, rainMul: 0.55, fx: 0.4, scale: 0.70, logicHz: 20, fpsCap: 30 }
  };

  // Геометрия глаза в «глазных единицах»: полуширина глазной щели = 1.
  S.EYE = {
    extX: 1.55,          // область текстуры глаза по X (с запасом под кожу и свечение)
    extY: 1.00,          // по Y
    baseHalfWidth: 0.40, // полуширина глаза в долях высоты экрана при eyeSize = 100%
    maxYaw: 0.62,        // предел поворота глазного яблока (рад) ~35°
    maxPitch: 0.30       // ~17°
  };
})(window.SENTIENT = window.SENTIENT || {});

/* ===== core/resource-manager.js ===== */
/* SENTIENT — core/resource-manager.js
 * Обёртка над WebGL2: компиляция шейдеров, текстуры, framebuffer'ы.
 * Все созданные ресурсы регистрируются, чтобы их можно было освободить разом
 * (смена разрешения, потеря контекста, выключение).
 */
(function (S) {
  'use strict';

  function ResourceManager(gl) {
    this.gl = gl;
    this.items = [];          // { kind, obj }
    this.halfFloat = !!gl.getExtension('EXT_color_buffer_float');
    gl.getExtension('EXT_color_buffer_half_float');
    this.vao = null;
  }

  ResourceManager.prototype.track = function (kind, obj) {
    this.items.push({ kind: kind, obj: obj });
    return obj;
  };

  ResourceManager.prototype.release = function (obj) {
    var gl = this.gl;
    for (var i = this.items.length - 1; i >= 0; i--) {
      if (this.items[i].obj !== obj) continue;
      var it = this.items[i];
      if (!gl.isContextLost()) {
        if (it.kind === 'texture') gl.deleteTexture(obj);
        else if (it.kind === 'framebuffer') gl.deleteFramebuffer(obj);
        else if (it.kind === 'program') gl.deleteProgram(obj);
        else if (it.kind === 'vao') gl.deleteVertexArray(obj);
        else if (it.kind === 'query') gl.deleteQuery(obj);
      }
      this.items.splice(i, 1);
      return;
    }
  };

  ResourceManager.prototype.releaseAll = function () {
    while (this.items.length) this.release(this.items[this.items.length - 1].obj);
    this.vao = null;
  };

  function compile(gl, type, src, name) {
    var sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS) && !gl.isContextLost()) {
      var log = gl.getShaderInfoLog(sh);
      gl.deleteShader(sh);
      throw new Error('Shader "' + name + '" compile error:\n' + log);
    }
    return sh;
  }

  /* Компилирует программу и собирает расположения всех uniform'ов.
   * Вызывается только при старте и при восстановлении контекста — не в цикле рендера. */
  ResourceManager.prototype.program = function (vsSrc, fsSrc, name) {
    var gl = this.gl;
    var vs = compile(gl, gl.VERTEX_SHADER, vsSrc, name + '.vs');
    var fs = compile(gl, gl.FRAGMENT_SHADER, fsSrc, name + '.fs');
    var p = gl.createProgram();
    gl.attachShader(p, vs); gl.attachShader(p, fs);
    gl.linkProgram(p);
    gl.deleteShader(vs); gl.deleteShader(fs);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) {
      throw new Error('Program "' + name + '" link error:\n' + gl.getProgramInfoLog(p));
    }
    var u = {};
    var n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
    for (var i = 0; i < n; i++) {
      var info = gl.getActiveUniform(p, i);
      var key = info.name.replace(/\[0\]$/, '');
      u[key] = gl.getUniformLocation(p, info.name);
    }
    this.track('program', p);
    return { prog: p, u: u, name: name };
  };

  // Пустой VAO: полноэкранный треугольник строится в вершинном шейдере из gl_VertexID.
  ResourceManager.prototype.fullscreenVAO = function () {
    if (!this.vao) this.vao = this.track('vao', this.gl.createVertexArray());
    return this.vao;
  };

  /* opts: { w, h, format: 'rgba8'|'rgba16f'|'r8', filter, mips, data, wrap } */
  ResourceManager.prototype.texture = function (opts) {
    var gl = this.gl;
    var t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    var f = opts.format || 'rgba8';
    if (f === 'rgba16f' && !this.halfFloat) f = 'rgba8';
    var ifmt, fmt, type;
    if (f === 'rgba16f') { ifmt = gl.RGBA16F; fmt = gl.RGBA; type = gl.HALF_FLOAT; }
    else if (f === 'r8') { ifmt = gl.R8; fmt = gl.RED; type = gl.UNSIGNED_BYTE; }
    else { ifmt = gl.RGBA8; fmt = gl.RGBA; type = gl.UNSIGNED_BYTE; }
    if (f === 'r8') gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, ifmt, opts.w, opts.h, 0, fmt, type, opts.data || null);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4);
    var lin = opts.filter !== 'nearest';
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER,
      opts.mips ? gl.LINEAR_MIPMAP_LINEAR : (lin ? gl.LINEAR : gl.NEAREST));
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, lin ? gl.LINEAR : gl.NEAREST);
    var wrap = opts.wrap === 'repeat' ? gl.REPEAT : gl.CLAMP_TO_EDGE;
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    if (opts.mips) gl.generateMipmap(gl.TEXTURE_2D);
    t._w = opts.w; t._h = opts.h; t._fmt = f; t._mips = !!opts.mips;
    return this.track('texture', t);
  };

  // Загружает canvas в существующую текстуру (только при изменениях, не каждый кадр).
  ResourceManager.prototype.uploadCanvas = function (tex, canvas) {
    var gl = this.gl;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);      // y вверх, как gl_FragCoord
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, canvas);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    tex._w = canvas.width; tex._h = canvas.height;
  };

  /* Framebuffer с одной или несколькими (MRT) текстурами. */
  ResourceManager.prototype.target = function (w, h, count, opts) {
    var gl = this.gl;
    opts = opts || {};
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    var texs = [], bufs = [];
    for (var i = 0; i < count; i++) {
      var t = this.texture({ w: w, h: h, format: opts.format || 'rgba16f', mips: opts.mips });
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, t, 0);
      texs.push(t); bufs.push(gl.COLOR_ATTACHMENT0 + i);
    }
    gl.drawBuffers(bufs);
    var status = gl.checkFramebufferStatus(gl.FRAMEBUFFER);
    if (status !== gl.FRAMEBUFFER_COMPLETE && !gl.isContextLost()) {
      // Запасной вариант: 8-битные текстуры (на старых драйверах half-float может быть не отрисовываем).
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteFramebuffer(fb);
      texs.forEach(this.release, this);
      if (opts.format !== 'rgba8') return this.target(w, h, count, { format: 'rgba8', mips: opts.mips });
      throw new Error('Framebuffer incomplete: 0x' + status.toString(16));
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.track('framebuffer', fb);
    return { fb: fb, tex: texs, w: w, h: h, bufs: bufs };
  };

  ResourceManager.prototype.releaseTarget = function (t) {
    if (!t) return;
    this.release(t.fb);
    t.tex.forEach(this.release, this);
  };

  S.ResourceManager = ResourceManager;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== core/animation-loop.js ===== */
/* SENTIENT — core/animation-loop.js
 * Единый цикл requestAnimationFrame с ограничителем FPS.
 *
 * Wallpaper Engine сообщает желаемый FPS, но web-обои должны ограничивать отрисовку сами.
 * Типичная ошибка — условие «прошло >= 1000/fps мс»: из-за дрожания таймера часть кадров
 * пропускается и FPS падает вдвое. Здесь:
 *   • если лимит >= измеренной частоты rAF (монитора) — рисуем каждый кадр;
 *   • иначе используем расписание (due += interval) с допуском, без накопления ошибки.
 */
(function (S) {
  'use strict';

  function FrameLimiter() {
    this.target = 0;         // 0 = без ограничения (каждый vsync)
    this.due = 0;
    this.refreshHz = 60;     // оценка частоты rAF
    this.rafDt = 16.67;
    this.samples = new Float32Array(64);
    this.sampleIdx = 0; this.sampleN = 0;
    this.sorted = new Float32Array(64);
    this.lastRaf = 0;
  }

  // Учитывает очередной колбэк rAF и обновляет оценку частоты монитора (медиана).
  FrameLimiter.prototype.observe = function (now) {
    if (this.lastRaf > 0) {
      var d = now - this.lastRaf;
      if (d > 0.5 && d < 100) {
        this.samples[this.sampleIdx] = d;
        this.sampleIdx = (this.sampleIdx + 1) & 63;
        if (this.sampleN < 64) this.sampleN++;
        if ((this.sampleIdx & 15) === 0 && this.sampleN >= 16) {
          var n = this.sampleN;
          for (var i = 0; i < n; i++) this.sorted[i] = this.samples[i];
          var sub = this.sorted.subarray(0, n);
          sub.sort();
          this.rafDt = sub[n >> 1];
          this.refreshHz = 1000 / this.rafDt;
        }
      }
    }
    this.lastRaf = now;
  };

  FrameLimiter.prototype.shouldRender = function (now) {
    var t = this.target;
    if (!(t > 0) || t >= this.refreshHz * 0.97) { this.due = now; return true; }
    var interval = 1000 / t;
    var tol = Math.min(2.0, this.rafDt * 0.4);
    if (this.due === 0) this.due = now;
    if (now + tol >= this.due) {
      this.due += interval;
      if (now - this.due > interval) this.due = now + interval;   // после долгой паузы — без «догоняющих» кадров
      return true;
    }
    return false;
  };

  FrameLimiter.prototype.reset = function () { this.due = 0; this.lastRaf = 0; };

  function AnimationLoop(onFrame) {
    this.onFrame = onFrame;
    this.limiter = new FrameLimiter();
    this.running = false;
    this.raf = 0;
    this.lastRender = 0;
    this.renderedFrames = 0;
    var self = this;
    this.tick = function (now) {
      if (!self.running) return;
      self.raf = requestAnimationFrame(self.tick);
      self.limiter.observe(now);
      if (!self.limiter.shouldRender(now)) return;
      var dt = self.lastRender > 0 ? (now - self.lastRender) / 1000 : 0;
      self.lastRender = now;
      self.renderedFrames++;
      self.onFrame(dt, now);
    };
  }

  AnimationLoop.prototype.start = function () {
    if (this.running) return;
    this.running = true;
    this.lastRender = 0;           // первый кадр после паузы получает dt = 0 — без скачка анимации
    this.limiter.reset();
    this.raf = requestAnimationFrame(this.tick);
  };

  AnimationLoop.prototype.stop = function () {
    this.running = false;
    if (this.raf) cancelAnimationFrame(this.raf);
    this.raf = 0;
  };

  S.FrameLimiter = FrameLimiter;
  S.AnimationLoop = AnimationLoop;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== core/renderer.js ===== */
/* SENTIENT — core/renderer.js
 * Порядок проходов за кадр (обычно 5–7 draw call'ов):
 *   1. eye      — процедурный глаз → MRT-текстура (только область глаза), + mipmaps
 *   2. bloom    — яркие места глаза в 1/4–1/8 разрешения, гауссово размытие
 *   3. composite— полноэкранный проход: дождь, сообщения, ASCII-глаз, эффекты
 * Шейдеры компилируются один раз в init(); в цикле только uniform'ы и draw.
 */
(function (S) {
  'use strict';

  function Renderer(canvas) {
    this.canvas = canvas;
    this.gl = null;
    this.res = null;
    this.atlasData = null;       // CPU-копия атласа — переживает потерю контекста
    this.eyeTarget = null;
    this.bloom = [];
    this.drawCalls = 0;
    this.eyeTexSize = [0, 0];
    this.gpuMs = -1;             // -1 = измерение недоступно
    this.timer = null;
  }

  Renderer.prototype.init = function () {
    var gl = this.canvas.getContext('webgl2', {
      alpha: false, antialias: false, depth: false, stencil: false,
      premultipliedAlpha: false, preserveDrawingBuffer: false, powerPreference: 'high-performance'
    });
    if (!gl) return false;
    this.gl = gl;
    var res = this.res = new S.ResourceManager(gl);
    var SH = S.SHADERS;
    this.progEye = res.program(SH.vertex, SH.eye, 'eye');
    this.progPre = res.program(SH.vertex, SH.bloomPrefilter, 'bloomPrefilter');
    this.progBlur = res.program(SH.vertex, SH.bloomBlur, 'bloomBlur');
    this.progComp = res.program(SH.vertex, SH.composite, 'composite');
    var progBake = res.program(SH.vertex, SH.irisBake, 'irisBake');
    this.vao = res.fullscreenVAO();

    if (!this.atlasData) this.atlasData = S.buildAsciiAtlas();
    var A = this.atlasData;
    this.texAtlas = res.texture({ w: A.width, h: A.height, format: 'r8', data: A.atlas });
    this.texLut = res.texture({ w: 64, h: 8, format: 'r8', data: A.lut, filter: 'nearest' });
    this.texMsg = res.texture({ w: 4, h: 4, format: 'rgba8' });
    this.black = res.texture({ w: 1, h: 1, format: 'rgba8', data: new Uint8Array(4) });
    this.bakeIris(progBake);
    this.eyeTarget = null; this.bloom = [];
    this.eyeTexSize = [0, 0];

    var ext = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    this.timer = ext ? { ext: ext, pool: [], pending: [] } : null;
    var dbg = gl.getExtension('WEBGL_debug_renderer_info');
    this.rendererName = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
    return true;
  };

  /* Запекает статичный узор радужки в полярную текстуру 2048×256 (один draw call при старте). */
  Renderer.prototype.bakeIris = function (prog) {
    var gl = this.gl, res = this.res, W = 2048, H = 256;
    var tex = res.texture({ w: W, h: H, format: 'rgba8', wrap: 'repeat' });
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);   // по углу — повтор, по радиусу — край
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    gl.viewport(0, 0, W, H);
    gl.useProgram(prog.prog);
    gl.bindVertexArray(this.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fb);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
    this.texIris = tex; this.irisTexW = W;
    res.release(prog.prog);                      // программа больше не нужна
  };

  Renderer.prototype.uploadMessages = function (canvas) {
    if (this.gl && !this.gl.isContextLost()) this.res.uploadCanvas(this.texMsg, canvas);
  };

  /* Пересоздаёт буферы глаза и bloom при смене размера/качества. */
  Renderer.prototype.configure = function (eyeScalePx, q) {
    var E = S.EYE;
    // Сначала ограничиваем размер (память), потом применяем множитель профиля — так профили
    // различаются и в 4K, где глаз упирается в предел 2048.
    var w = Math.min(2048, Math.round(2 * E.extX * eyeScalePx));
    w = Math.max(64, Math.round(w * q.eyeRes));
    var h = Math.max(32, Math.round(w * E.extY / E.extX));
    var bDiv = q.bloomDiv, bl = q.bloomLevels;
    var key = w + 'x' + h + ':' + bDiv + ':' + bl;
    if (key === this.cfgKey && this.eyeTarget) return;
    this.cfgKey = key;
    var res = this.res;
    res.releaseTarget(this.eyeTarget);
    this.bloom.forEach(res.releaseTarget, res);
    this.bloom = [];
    // Цвет — half-float (HDR-блики для bloom), служебный канал — 8 бит.
    this.eyeTarget = this.makeEyeTarget(w, h);
    this.eyeTexSize = [w, h];
    this.eyeTexel = 2 * E.extX / w;
    if (bl > 0) {
      var bw = Math.max(8, Math.round(w / bDiv)), bh = Math.max(8, Math.round(h / bDiv));
      this.bloomLod = Math.log2(bDiv);
      this.bloom.push(res.target(bw, bh, 1), res.target(bw, bh, 1));
      if (bl > 1) this.bloom.push(res.target(bw >> 1, bh >> 1, 1), res.target(bw >> 1, bh >> 1, 1));
    }
  };

  Renderer.prototype.makeEyeTarget = function (w, h) {
    var gl = this.gl, res = this.res;
    var fb = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    var t0 = res.texture({ w: w, h: h, format: 'rgba16f', mips: true });
    var t1 = res.texture({ w: w, h: h, format: 'rgba8', mips: true });
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t0, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, t1, 0);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    var ok = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    res.track('framebuffer', fb);
    if (!ok && !gl.isContextLost()) {
      // Смешанные форматы не поддержаны драйвером — переходим на два RGBA8.
      res.release(fb); res.release(t0); res.release(t1);
      return res.target(w, h, 2, { format: 'rgba8', mips: true });
    }
    return { fb: fb, tex: [t0, t1], w: w, h: h };
  };

  function bindTex(gl, unit, tex, loc) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.uniform1i(loc, unit);
  }

  Renderer.prototype.draw = function () {
    this.gl.drawArrays(this.gl.TRIANGLES, 0, 3);
    this.drawCalls++;
  };

  Renderer.prototype.beginTimer = function () {
    var T = this.timer;
    if (!T) return null;
    var gl = this.gl;
    // Забираем готовые результаты прошлых кадров без ожидания GPU.
    while (T.pending.length) {
      var q0 = T.pending[0];
      if (!gl.getQueryParameter(q0, gl.QUERY_RESULT_AVAILABLE)) break;
      var disjoint = gl.getParameter(T.ext.GPU_DISJOINT_EXT);
      var ns = gl.getQueryParameter(q0, gl.QUERY_RESULT);
      if (!disjoint) this.gpuMs = ns / 1e6;
      T.pool.push(T.pending.shift());
    }
    if (T.pending.length > 4) return null;
    var q = T.pool.pop() || this.res.track('query', gl.createQuery());
    gl.beginQuery(T.ext.TIME_ELAPSED_EXT, q);
    return q;
  };

  Renderer.prototype.endTimer = function (q) {
    if (!q) return;
    this.gl.endQuery(this.timer.ext.TIME_ELAPSED_EXT);
    this.timer.pending.push(q);
  };

  /* st — объект состояния кадра, заполняемый в main.js (переиспользуется, без аллокаций). */
  Renderer.prototype.render = function (st) {
    var gl = this.gl;
    if (!gl || gl.isContextLost() || !this.eyeTarget) return;
    this.drawCalls = 0;
    var q = this.beginTimer();
    gl.bindVertexArray(this.vao);
    gl.disable(gl.BLEND);

    // 1) глаз
    var E = this.eyeTarget, P = this.progEye, u = P.u;
    gl.bindFramebuffer(gl.FRAMEBUFFER, E.fb);
    gl.viewport(0, 0, E.w, E.h);
    gl.useProgram(P.prog);
    gl.uniform2f(u.uExt, S.EYE.extX, S.EYE.extY);
    gl.uniform1f(u.uTime, st.time);
    gl.uniform2fv(u.uGaze, st.gaze);
    gl.uniform2fv(u.uLidGaze, st.lidGaze);
    gl.uniform4fv(u.uLid, st.lid);
    gl.uniform1f(u.uPupil, st.pupil);
    gl.uniform3fv(u.uStyle, st.style);
    gl.uniform3fv(u.uIrisColor, st.irisColor);
    gl.uniform1f(u.uGlow, st.glow);
    gl.uniform1f(u.uDream, st.dream);
    gl.uniform1f(u.uGlitch, st.glitch);
    bindTex(gl, 0, this.texIris, u.uIrisTex);
    gl.uniform1f(u.uIrisTexW, this.irisTexW);
    gl.uniform1f(u.uHighlightCap, st.highlightCap);
    gl.uniform1f(u.uSparkle, st.sparkle);
    gl.uniform1f(u.uLineW, st.lineW);
    this.draw();
    gl.bindTexture(gl.TEXTURE_2D, E.tex[0]); gl.generateMipmap(gl.TEXTURE_2D);
    gl.bindTexture(gl.TEXTURE_2D, E.tex[1]); gl.generateMipmap(gl.TEXTURE_2D);

    // 2) bloom
    var bA = this.black, bB = this.black;
    if (this.bloom.length && st.fx[0] > 0.001) {
      var B = this.bloom;
      gl.useProgram(this.progPre.prog);
      gl.bindFramebuffer(gl.FRAMEBUFFER, B[0].fb);
      gl.viewport(0, 0, B[0].w, B[0].h);
      bindTex(gl, 0, E.tex[0], this.progPre.u.uSrc);
      gl.uniform1f(this.progPre.u.uLod, this.bloomLod);
      gl.uniform1f(this.progPre.u.uThreshold, 0.32);
      this.draw();
      gl.useProgram(this.progBlur.prog);
      var ub = this.progBlur.u;
      this.blur(B[0], B[1], 1.0, ub);
      bA = B[0].tex[0];
      if (B.length > 2) {
        // Широкий ореол: уменьшаем ещё вдвое и размываем с большим радиусом.
        gl.bindFramebuffer(gl.FRAMEBUFFER, B[2].fb);
        gl.viewport(0, 0, B[2].w, B[2].h);
        bindTex(gl, 0, B[0].tex[0], ub.uSrc);
        gl.uniform2f(ub.uDir, 0, 0);
        this.draw();
        this.blur(B[2], B[3], 2.2, ub);
        bB = B[2].tex[0];
      }
    }

    // 3) финальный проход в canvas
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.canvas.width, this.canvas.height);
    P = this.progComp; u = P.u;
    gl.useProgram(P.prog);
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uTime, st.time);
    gl.uniform2fv(u.uShift, st.shift);
    gl.uniform2fv(u.uCell, st.cell);
    bindTex(gl, 0, this.texAtlas, u.uAtlas);
    bindTex(gl, 1, this.texLut, u.uLut);
    bindTex(gl, 2, E.tex[0], u.uEyeColor);
    bindTex(gl, 3, E.tex[1], u.uEyeInfo);
    bindTex(gl, 4, bA, u.uBloomA);
    bindTex(gl, 5, bB, u.uBloomB);
    bindTex(gl, 6, this.texMsg, u.uMsg);
    gl.uniform1i(u.uRainCount, this.atlasData.info.rainCount);
    gl.uniform2fv(u.uEyeCenter, st.eyeCenter);
    gl.uniform1f(u.uEyeScale, st.eyeScale);
    gl.uniform2f(u.uEyeRot, Math.cos(st.tilt), Math.sin(st.tilt));
    gl.uniform2f(u.uEyeExt, S.EYE.extX, S.EYE.extY);
    gl.uniform1f(u.uEyeTexel, this.eyeTexel);
    gl.uniform2fv(u.uIrisUv, st.irisUv);
    gl.uniform3fv(u.uStyle, st.style);
    gl.uniform4fv(u.uRain, st.rain);
    gl.uniform1f(u.uAwakeRadius, st.awakeRadius);
    gl.uniform3fv(u.uRainColor, st.rainColor);
    gl.uniform2fv(u.uParallax, st.parallax);
    gl.uniform4fv(u.uMsgA, st.msgA);
    gl.uniform4fv(u.uMsgD, st.msgD);
    gl.uniform4fv(u.uMsgC, st.msgC);
    gl.uniform4fv(u.uPulse, st.pulses);
    gl.uniform4fv(u.uFx, st.fx);
    gl.uniform4fv(u.uFx2, st.fx2);
    gl.uniform1f(u.uChroma, st.chroma);
    gl.uniform1f(u.uEyeGlyphGain, st.glyphGain);
    this.draw();

    this.endTimer(q);
  };

  Renderer.prototype.blur = function (a, b, radius, ub) {
    var gl = this.gl;
    gl.bindFramebuffer(gl.FRAMEBUFFER, b.fb);
    gl.viewport(0, 0, b.w, b.h);
    bindTex(gl, 0, a.tex[0], ub.uSrc);
    gl.uniform2f(ub.uDir, radius / a.w, 0);
    this.draw();
    gl.bindFramebuffer(gl.FRAMEBUFFER, a.fb);
    gl.viewport(0, 0, a.w, a.h);
    bindTex(gl, 0, b.tex[0], ub.uSrc);
    gl.uniform2f(ub.uDir, 0, radius / b.h);
    this.draw();
  };

  // После восстановления контекста старые объекты недействительны — просто забываем их.
  Renderer.prototype.forget = function () {
    if (this.res) this.res.items.length = 0;
    this.eyeTarget = null; this.bloom = []; this.cfgKey = '';
  };

  Renderer.prototype.destroy = function () {
    if (this.res) this.res.releaseAll();
    this.eyeTarget = null; this.bloom = []; this.cfgKey = '';
  };

  S.Renderer = Renderer;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/ascii-atlas.js ===== */
/* SENTIENT — systems/ascii-atlas.js
 * Один раз при старте рисует все символы в атлас 16×8 ячеек по 64 px,
 * превращает его в SDF (signed distance field) — символы остаются чёткими
 * при любом масштабе, а размытие «глубины» и мягкое свечение получаются бесплатно.
 * Также измеряет «визуальную массу» каждого символа и строит таблицу (LUT):
 * яркость → подходящие по плотности символы.
 */
(function (S) {
  'use strict';

  var SLOT = 64, COLS = 16, ROWS = 8, SPREAD = 8;
  var FONT = '"Consolas", "Cascadia Mono", "DejaVu Sans Mono", "Courier New", monospace';

  // Кандидаты для шкалы плотности (выбираются по измеренной массе).
  var RAMP = " .'`,-:;~_^\"!|/\\()[]{}<>+=*?icvxzo0&%#$@8ЖШ";
  // Символы цифрового дождя: латиница, цифры, кириллица, математика, технические знаки.
  var RAIN = 'ABCDEFHKLMNRSTXZ0123456789ЖФЮЯБДЗШЩЛПЭ∑∆∞≈±×÷√λΩµπ{}[]<>#$%&@*+=/\\|;:01';

  function uniqueChars(str) {
    var seen = {}, out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str[i];
      if (!seen[c]) { seen[c] = 1; out.push(c); }
    }
    return out;
  }

  /* Felzenszwalb & Huttenlocher: точное евклидово расстояние, 1D-проход. */
  function edt1d(grid, offset, stride, length, f, v, z) {
    var q, k, s, r;
    for (q = 0; q < length; q++) f[q] = grid[offset + q * stride];
    v[0] = 0; z[0] = -1e20; z[1] = 1e20; k = 0;
    for (q = 1; q < length; q++) {
      do {
        r = v[k];
        s = (f[q] - f[r] + q * q - r * r) / (q - r) / 2;
      } while (s <= z[k] && --k > -1);
      k++; v[k] = q; z[k] = s; z[k + 1] = 1e20;
    }
    for (q = 0, k = 0; q < length; q++) {
      while (z[k + 1] < q) k++;
      r = v[k];
      grid[offset + q * stride] = f[r] + (q - r) * (q - r);
    }
  }
  function edt(grid, w, h, f, v, z) {
    for (var x = 0; x < w; x++) edt1d(grid, x, w, h, f, v, z);
    for (var y = 0; y < h; y++) edt1d(grid, y * w, 1, w, f, v, z);
  }

  /* Строит атлас. Возвращает { atlas: Uint8Array(R8), lut: Uint8Array(R8 64×8), info } */
  S.buildAsciiAtlas = function () {
    var oriented = ['-', '/', '|', '\\'];
    var glyphs = uniqueChars(RAMP + RAIN + '01');
    var heavyStart = glyphs.length;            // 4 «жирных» ориентированных штриха
    var total = heavyStart + 4;
    if (total > COLS * ROWS) throw new Error('Atlas overflow');

    var W = COLS * SLOT, H = ROWS * SLOT;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#fff';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';

    function slotXY(i) { return [(i % COLS) * SLOT, Math.floor(i / COLS) * SLOT]; }

    for (var i = 0; i < total; i++) {
      var xy = slotXY(i), ch;
      if (i < heavyStart) {
        ch = glyphs[i];
        ctx.font = '500 46px ' + FONT;
        ctx.fillText(ch, xy[0] + SLOT / 2, xy[1] + SLOT / 2 + 1);
      } else {
        ch = oriented[i - heavyStart];
        ctx.font = '700 46px ' + FONT;
        ctx.lineWidth = 3.2;
        ctx.fillText(ch, xy[0] + SLOT / 2, xy[1] + SLOT / 2 + 1);
        ctx.strokeText(ch, xy[0] + SLOT / 2, xy[1] + SLOT / 2 + 1);
      }
    }

    var img = ctx.getImageData(0, 0, W, H).data;   // единственный getImageData — при старте
    var alpha = new Float32Array(W * H);
    for (var p = 0; p < W * H; p++) alpha[p] = img[p * 4] / 255;

    // Масса символа = средняя заливка в «рабочей» центральной полосе ячейки.
    var mass = new Float32Array(total);
    for (i = 0; i < total; i++) {
      var o = slotXY(i), sum = 0;
      for (var yy = 0; yy < SLOT; yy++)
        for (var xx = 13; xx < SLOT - 13; xx++) sum += alpha[(o[1] + yy) * W + o[0] + xx];
      mass[i] = sum / (SLOT * (SLOT - 26));
    }

    // SDF по каждой ячейке (алгоритм в духе Mapbox tiny-sdf: учитывает сглаживание краёв).
    var atlas = new Uint8Array(W * H);
    var n = SLOT, outer = new Float64Array(n * n), inner = new Float64Array(n * n);
    var f = new Float64Array(n), v = new Uint16Array(n), z = new Float64Array(n + 1);
    for (i = 0; i < total; i++) {
      var s0 = slotXY(i);
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
        var a = alpha[(s0[1] + y) * W + s0[0] + x], j = y * n + x;
        if (a >= 0.999) { outer[j] = 0; inner[j] = 1e20; }
        else if (a <= 0.001) { outer[j] = 1e20; inner[j] = 0; }
        else { var d = 0.5 - a; outer[j] = d > 0 ? d * d : 0; inner[j] = d < 0 ? d * d : 0; }
      }
      edt(outer, n, n, f, v, z);
      edt(inner, n, n, f, v, z);
      for (j = 0; j < n * n; j++) {
        var dist = Math.sqrt(outer[j]) - Math.sqrt(inner[j]);   // >0 снаружи
        var val = 0.5 - dist / (2 * SPREAD);
        var px = (s0[1] + Math.floor(j / n)) * W + s0[0] + (j % n);
        atlas[px] = Math.max(0, Math.min(255, Math.round(val * 255)));
      }
    }

    // ---- LUT 64×8 ----
    var lut = new Uint8Array(64 * 8);
    var rampIds = uniqueChars(RAMP).map(function (c) { return glyphs.indexOf(c); });
    var maxM = 0;
    rampIds.forEach(function (id) { maxM = Math.max(maxM, mass[id]); });
    for (var b = 0; b < 64; b++) {
      // Гамма 0.8: больше градаций в тёмной части, где живёт большая часть глаза.
      var target = Math.pow(b / 63, 0.8) * maxM;
      var sorted = rampIds.slice().sort(function (p1, p2) {
        return Math.abs(mass[p1] - target) - Math.abs(mass[p2] - target);
      });
      // 4 варианта из 6 ближайших по массе (перемешано детерминированно) — меньше повторяющихся узоров.
      var pick = [0, 2, 4, 1, 3, 5];
      for (var vI = 0; vI < 4; vI++) lut[vI * 64 + b] = b < 2 ? rampIds[0] : sorted[pick[(vI + b) % 6]];
    }
    var rainIds = uniqueChars(RAIN).map(function (c) { return glyphs.indexOf(c); });
    for (b = 0; b < 64; b++) lut[4 * 64 + b] = rainIds[b % rainIds.length];
    for (b = 0; b < 4; b++) {
      lut[5 * 64 + b] = glyphs.indexOf(oriented[b]);
      lut[5 * 64 + 4 + b] = heavyStart + b;
    }
    lut[5 * 64 + 8] = glyphs.indexOf('0');
    lut[5 * 64 + 9] = glyphs.indexOf('1');

    return {
      atlas: atlas, lut: lut, width: W, height: H,
      info: { glyphCount: total, cols: COLS, rows: ROWS, spread: SPREAD, slot: SLOT,
              rainCount: Math.min(64, rainIds.length), mass: mass, glyphs: glyphs }
    };
  };
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/eye-behavior.js ===== */
/* SENTIENT — systems/eye-behavior.js
 * Поведение глаза: состояния, взгляд (саккады + плавное слежение + микродвижения),
 * моргание, зрачок, свечение, сон и пробуждение.
 *
 * Независимость от FPS: симуляция идёт фиксированными шагами STEP = 1/480 с.
 * При любом FPS выполняется одна и та же последовательность шагов,
 * поэтому скорость и характер движений одинаковы на 30, 60, 144 и 240 FPS.
 */
(function (S) {
  'use strict';

  var STEP = 1 / 480;
  var DEG = Math.PI / 180;

  // mulberry32 — детерминированный генератор (воспроизводимые тесты).
  function Rng(seed) { this.s = (seed >>> 0) || 1; }
  Rng.prototype.next = function () {
    var t = (this.s = (this.s + 0x6D2B79F5) >>> 0);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  Rng.prototype.range = function (a, b) { return a + (b - a) * this.next(); };
  S.Rng = Rng;

  function approach(cur, target, dt, tau) { return cur + (target - cur) * (1 - Math.exp(-dt / tau)); }
  function smooth01(x) { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); }

  var STATES = ['IDLE', 'TRACKING', 'CURIOUS', 'FOCUSED', 'RELAXED', 'SLEEPING', 'AWAKENING'];

  function EyeBehavior(seed) {
    seed = seed || 1337;
    // Отдельные потоки случайности: событие одной подсистемы не сдвигает другую.
    this.rBlink = new Rng(seed);
    this.rGaze = new Rng(seed * 7 + 1);
    this.rFx = new Rng(seed * 13 + 5);
    this.settings = {
      sensitivity: 1, smoothing: 0.5, blinkFreq: 1, idleAnimation: true, sleeping: true,
      sleepDelay: 180, easterEggs: true, pupilBase: 1, glitch: 0.3, cursorTracking: true
    };
    this.t = 0; this.acc = 0;
    this.gx = 0; this.gy = 0; this.vx = 0; this.vy = 0;
    this.tx = 0; this.ty = 0;
    this.tvel = { has: false, px: 0, py: 0, vx: 0, vy: 0, age: 0, gap: 0.016 };   // оценка скорости цели (курсора), рад/с
    this.sac = { active: false, t: 0, dur: 0, fx: 0, fy: 0, tx: 0, ty: 0, refr: 0, count: 0 };
    this.micro = { next: 0.8, x: 0, y: 0 };
    this.lidX = 0; this.lidY = 0; this.lvx = 0; this.lvy = 0;
    this.blink = { phase: 0, t: 0, c: 0, amp: 1, closeDur: 0.09, holdDur: 0.04, openDur: 0.2, next: 1.5, dbl: false };
    this.state = 'TRACKING'; this.stateTime = 0;
    this.idleTime = 0; this.everMoved = false;
    this.curiousT = 0; this.focusT = 0; this.focused = false;
    this.sleepAmt = 0; this.awakeT = 0;
    this.wander = { next: 0, x: 0, y: 0 };
    this.lastCursorYaw = 0; this.lastCursorPitch = 0;
    this.open = 1; this.squint = 0;
    this.pupil = 0.29; this.glow = 1;
    this.dream = 0; this.dreamT = 0; this.dreamNext = 45; this.dreamOn = -1;
    this.glitchV = 0; this.glitchNext = 60; this.glitchT = -1; this.glitchDur = 0.4; this.glitchAmp = 0;
    this.rainLevel = 1; this.awakeRadius = 9;
    this.near = 0;
    this.events = [];
    this.out = { yaw: 0, pitch: 0, lidYaw: 0, lidPitch: 0, closure: 0, open: 1, squint: 0, pupil: 0.36,
                 glow: 1, dream: 0, glitch: 0, sleep: 0, rainLevel: 1, awakeRadius: 9, state: 'TRACKING',
                 blinking: false, irisX: 0, irisY: 0.01 };
    this.cursor = { has: false, x: 0, y: 0, speed: 0 };
  }

  EyeBehavior.STATES = STATES;

  EyeBehavior.prototype.setState = function (s) {
    if (s === this.state) return;
    this.state = s; this.stateTime = 0;
  };

  /* inp: { has, x, y (глазные единицы, y вверх), moved, speed } */
  EyeBehavior.prototype.update = function (dt, inp) {
    if (!(dt > 0)) dt = 0;
    dt = Math.min(dt, 0.1);                      // защита от скачка после паузы
    var c = this.cursor;
    c.has = !!inp.has; c.x = inp.x; c.y = inp.y; c.speed = inp.speed || 0;
    if (inp.moved) { this.idleTime = 0; this.everMoved = true; }
    this.acc += dt;
    while (this.acc >= STEP) { this.step(STEP); this.acc -= STEP; }
    this.writeOut();
    return this.out;
  };

  EyeBehavior.prototype.cursorAngles = function () {
    var s = this.settings, D = 2.6, E = S.EYE;
    var k = s.sensitivity * 1.15;
    var yaw = Math.atan(this.cursor.x / D) * k, pitch = Math.atan(this.cursor.y / D) * k;
    // Мягкое насыщение: при любом положении курсора радужка остаётся в пределах глаза.
    return [E.maxYaw * Math.tanh(yaw / E.maxYaw), E.maxPitch * Math.tanh(pitch / E.maxPitch)];
  };

  EyeBehavior.prototype.updateState = function (h) {
    var s = this.settings, st = this.state;
    var tracking = s.cursorTracking && this.cursor.has;
    this.stateTime += h;
    if (st === 'SLEEPING') {
      if (this.idleTime < 0.25 && this.everMoved) {
        this.setState('AWAKENING'); this.awakeT = 0;
        this.events.push('awake');
        if (s.glitch > 0) { this.glitchT = 0; this.glitchDur = 0.35; this.glitchAmp = 0.5; }
      }
      return;
    }
    if (st === 'AWAKENING') {
      if (this.stateTime > 2.4) this.setState(tracking ? 'TRACKING' : 'IDLE');
      return;
    }
    if (s.sleeping && this.idleTime > s.sleepDelay) {
      this.setState('SLEEPING'); this.focused = false; this.focusT = 0;
      return;
    }

    // RECOGNITION: курсор удерживается около зрачка несколько секунд.
    var ix = this.out.irisX, iy = this.out.irisY;
    var dx = this.cursor.x - ix, dy = this.cursor.y - iy;
    var dist = Math.sqrt(dx * dx + dy * dy);
    if (tracking && s.easterEggs && dist < (this.focused ? 0.5 : 0.34) && this.cursor.speed < 0.6) {
      this.focusT += h;
      if (this.focusT > 2.5 && !this.focused) { this.focused = true; this.events.push('recognition'); }
    } else { this.focusT = 0; this.focused = false; }

    if (this.focused) { this.setState('FOCUSED'); return; }
    if (tracking && this.idleTime < 0.2 && (st === 'IDLE' || st === 'RELAXED')) {
      this.setState('CURIOUS'); this.curiousT = 1.4; return;
    }
    if (st === 'CURIOUS') { this.curiousT -= h; if (this.curiousT > 0) return; }
    if (tracking && this.idleTime < 4) this.setState('TRACKING');
    else if (this.idleTime < 25) this.setState('IDLE');
    else this.setState('RELAXED');
  };

  EyeBehavior.prototype.updateTarget = function (h) {
    var st = this.state, s = this.settings, E = S.EYE, r = this.rGaze;
    var tracking = s.cursorTracking && this.cursor.has;
    var tx = this.tx, ty = this.ty;
    if (tracking && (st === 'TRACKING' || st === 'CURIOUS' || st === 'FOCUSED' || (st === 'AWAKENING' && this.stateTime > 0.5))) {
      var a = this.cursorAngles();
      tx = a[0]; ty = a[1];
      this.lastCursorYaw = tx; this.lastCursorPitch = ty;
      // Скорость цели для упреждающего слежения: без неё пружина отстаёт от движущегося
      // курсора, ошибка превышает порог и глаз дёргается саккадами вдогонку.
      // Курсор обновляется раз в кадр (не каждый шаг), поэтому скорость = смещение / время
      // с прошлого обновления — так оценка одинакова при 30, 60, 144 и 240 FPS.
      var T = this.tvel;
      T.age += h;
      if (T.has) {
        var dA = tx - T.px, dB = ty - T.py;
        if (Math.abs(dA) + Math.abs(dB) > 6 * DEG) { T.vx = 0; T.vy = 0; T.age = 0; }   // бросок курсора — его берёт саккада
        else if (dA !== 0 || dB !== 0) {
          var kf = 1 - Math.exp(-T.age / 0.02), VMAX = 6;
          T.vx += (dA / T.age - T.vx) * kf; T.vy += (dB / T.age - T.vy) * kf;
          T.vx = Math.max(-VMAX, Math.min(VMAX, T.vx)); T.vy = Math.max(-VMAX, Math.min(VMAX, T.vy));
          T.gap += (Math.min(T.age, 0.1) - T.gap) * 0.3;   // типичный интервал между обновлениями курсора
          T.age = 0;
        } else if (T.age > T.gap * 1.3 + 0.002) {        // пропущено ожидаемое обновление — курсор остановился
          var kz = Math.exp(-h / 0.012); T.vx *= kz; T.vy *= kz;
        }
      } else T.age = 0;
      T.px = tx; T.py = ty; T.has = true;
    } else if (st === 'SLEEPING') {
      tx = 0; ty = 0.22;                          // феномен Белла: во сне глаз уходит вверх
    } else if (st === 'IDLE' || st === 'RELAXED' || st === 'AWAKENING') {
      var W = this.wander;
      W.next -= h;
      if (W.next <= 0) {
        var relaxed = st === 'RELAXED';
        if (!s.idleAnimation) { W.x = this.lastCursorYaw * 0.8; W.y = this.lastCursorPitch * 0.8; W.next = 2; }
        else {
          var p = r.next();
          var amp = relaxed ? 0.5 : 0.8;
          if (p < 0.3) { W.x = r.range(-0.08, 0.08); W.y = r.range(-0.05, 0.05); }
          else if (p < 0.45) { W.x = this.lastCursorYaw; W.y = this.lastCursorPitch; }
          else { W.x = r.range(-1, 1) * E.maxYaw * amp; W.y = r.range(-1, 1) * E.maxPitch * amp * 0.8; }
          W.next = relaxed ? r.range(2.5, 6.5) : r.range(0.9, 3.4);
        }
      }
      tx = W.x; ty = W.y;
    }
    // Микросаккады и дрейф — глаз никогда не замирает полностью.
    if (!(tracking && (st === 'TRACKING' || st === 'CURIOUS' || st === 'FOCUSED' || (st === 'AWAKENING' && this.stateTime > 0.5)))) {
      var T2 = this.tvel, kd = Math.exp(-h / 0.05);
      T2.has = false; T2.vx *= kd; T2.vy *= kd;
    }
    var M = this.micro;
    M.next -= h;
    if (M.next <= 0) {
      var ma = st === 'FOCUSED' ? 0.004 : 0.011;
      M.x = r.range(-ma, ma); M.y = r.range(-ma, ma) * 0.8;
      M.next = st === 'FOCUSED' ? r.range(0.9, 2.2) : r.range(0.45, 1.7);
    }
    var t = this.t;
    var drift = st === 'SLEEPING' ? 0.02 : 0.005;
    this.tx = tx + M.x + drift * (Math.sin(t * 0.71) + 0.5 * Math.sin(t * 1.93 + 1.3));
    this.ty = ty + M.y + drift * (Math.sin(t * 0.53 + 2.1) + 0.5 * Math.sin(t * 1.37));
  };

  EyeBehavior.prototype.updateGaze = function (h) {
    var sac = this.sac, s = this.settings, E = S.EYE;
    var ex = this.tx - this.gx, ey = this.ty - this.gy;
    var err = Math.sqrt(ex * ex + ey * ey);
    if (sac.active) {
      sac.t += h;
      var p = Math.min(1, sac.t / sac.dur);
      var e = smooth01(1 - Math.pow(1 - p, 1.6));  // быстрый старт, мягкая посадка
      var nx = sac.fx + (sac.tx - sac.fx) * e, ny = sac.fy + (sac.ty - sac.fy) * e;
      this.vx = (nx - this.gx) / h; this.vy = (ny - this.gy) / h;
      this.gx = nx; this.gy = ny;
      if (p >= 1) { sac.active = false; sac.refr = 0.1; this.vx *= 0.1; this.vy *= 0.1; }
    } else {
      sac.refr -= h;
      // Пока цель плавно движется, допускаем большее отставание: саккада вдогонку — только при настоящем отрыве.
      var tvm = Math.sqrt(this.tvel.vx * this.tvel.vx + this.tvel.vy * this.tvel.vy);
      var thresh = this.state === 'SLEEPING' ? 1 : 5.5 * DEG + 0.06 * tvm;
      if (err > thresh && sac.refr <= 0) {
        var ampDeg = err / DEG;
        sac.active = true; sac.t = 0;
        sac.dur = Math.min(0.13, 0.021 + 0.0022 * ampDeg);   // «главная последовательность» саккад
        sac.fx = this.gx; sac.fy = this.gy;
        sac.tx = this.gx + ex * 0.94; sac.ty = this.gy + ey * 0.94;  // лёгкий недолёт, добирает слежение
        sac.count++;
        // Крупный перевод взгляда часто сопровождается морганием.
        if (ampDeg > 22 && this.rFx.next() < 0.35 && this.blink.phase === 0) this.blink.next = Math.min(this.blink.next, 0.02);
      } else {
        // Плавное слежение: пружина с демпфированием, мягче при большем Smoothing.
        var w = 34 - 24 * s.smoothing, z = 0.9;
        if (this.state === 'SLEEPING') w = 3;
        // Упреждение по скорости цели: в установившемся слежении отставание почти нулевое.
        // Упреждение только помогает догонять: если глаз уже обогнал цель (курсор остановился),
        // оно плавно гаснет на первом градусе опережения — без перелёта.
        var tv = this.tvel, tvm2 = Math.sqrt(tv.vx * tv.vx + tv.vy * tv.vy), ff = 1;
        if (tvm2 > 1e-4) { var lead = -(ex * tv.vx + ey * tv.vy) / tvm2; ff = Math.max(0, Math.min(1, 1 - lead / DEG)); }
        this.vx += (w * w * ex + 2 * z * w * (ff * tv.vx - this.vx)) * h;
        this.vy += (w * w * ey + 2 * z * w * (ff * tv.vy - this.vy)) * h;
        this.gx += this.vx * h; this.gy += this.vy * h;
      }
    }
    var lx = E.maxYaw * 1.03, ly = E.maxPitch * 1.05;
    if (this.gx > lx) { this.gx = lx; this.vx = 0; } else if (this.gx < -lx) { this.gx = -lx; this.vx = 0; }
    if (this.gy > ly) { this.gy = ly; this.vy = 0; } else if (this.gy < -ly) { this.gy = -ly; this.vy = 0; }
    // Веки следуют за взглядом с небольшим запаздыванием.
    var lw = 22;
    this.lvx += (lw * lw * (this.gx - this.lidX) - 2 * lw * this.lvx) * h;
    this.lvy += (lw * lw * (this.gy - this.lidY) - 2 * lw * this.lvy) * h;
    this.lidX += this.lvx * h; this.lidY += this.lvy * h;
  };

  EyeBehavior.prototype.startBlink = function (amp) {
    var B = this.blink, r = this.rBlink;
    B.phase = 1; B.t = 0;
    B.amp = amp != null ? amp : (r.next() < 0.1 ? r.range(0.55, 0.8) : 1);
    B.closeDur = r.range(0.075, 0.1);
    B.holdDur = B.amp < 1 ? 0.01 : r.range(0.025, 0.06);
    B.openDur = r.range(0.17, 0.26) * (this.state === 'RELAXED' ? 1.35 : 1);
    B.dbl = amp == null && r.next() < 0.12;
  };

  EyeBehavior.prototype.blinkInterval = function () {
    var r = this.rBlink, st = this.state;
    var base = r.range(1.8, 6.5) * (r.next() < 0.15 ? 1.8 : 1);
    if (st === 'RELAXED') base *= 1.5;
    else if (st === 'FOCUSED') base *= 1.7;
    else if (st === 'CURIOUS') base *= 0.8;
    return base / Math.max(0.25, this.settings.blinkFreq);
  };

  EyeBehavior.prototype.updateBlink = function (h) {
    var B = this.blink;
    var asleep = this.state === 'SLEEPING';
    if (B.phase === 0) {
      B.c = 0;
      B.next -= h;
      if (B.next <= 0 && !asleep) this.startBlink();
      return;
    }
    B.t += h;
    if (B.phase === 1) {
      var p = Math.min(1, B.t / B.closeDur);
      B.c = B.amp * p * p * (3 - 2 * p);
      if (p >= 1) { B.phase = 2; B.t = 0; }
    } else if (B.phase === 2) {
      B.c = B.amp;
      if (B.t >= B.holdDur) { B.phase = 3; B.t = 0; }
    } else {
      var q = Math.min(1, B.t / B.openDur);
      B.c = B.amp * Math.pow(1 - q, 2.2);
      if (q >= 1) {
        B.phase = 0; B.c = 0;
        if (B.dbl) { B.dbl = false; B.next = 0.08; B.amp = 1; }
        else B.next = this.blinkInterval();
      }
    }
  };

  EyeBehavior.prototype.step = function (h) {
    var s = this.settings, st, r = this.rFx;
    this.t += h;
    this.idleTime += h;
    this.updateState(h);
    st = this.state;
    this.updateTarget(h);
    this.updateGaze(h);
    this.updateBlink(h);

    // Сон и пробуждение.
    if (st === 'SLEEPING') this.sleepAmt = Math.min(1, this.sleepAmt + h / 4.5);
    else if (st === 'AWAKENING') {
      this.awakeT += h;
      this.sleepAmt = Math.max(0, this.sleepAmt - h / 1.2);
      // Трепет век при открытии.
      if (this.blink.phase === 0 && (Math.abs(this.awakeT - 1.25) < h || Math.abs(this.awakeT - 1.7) < h)) this.startBlink(0.45);
    } else this.sleepAmt = Math.max(0, this.sleepAmt - h / 0.8);

    // Раскрытие век и прищур по состоянию.
    var openT = 1, sqT = 0;
    if (st === 'CURIOUS') openT = 1.12;
    else if (st === 'FOCUSED') { openT = 1.0; sqT = 0.4; }
    else if (st === 'IDLE') openT = 0.97;
    else if (st === 'RELAXED') openT = 0.8;
    else if (st === 'SLEEPING') openT = 0.6;
    this.open = approach(this.open, openT, h, 0.35);
    this.squint = approach(this.squint, sqT, h, 0.4);

    // Близость курсора к глазу.
    var cd = Math.sqrt(this.cursor.x * this.cursor.x + this.cursor.y * this.cursor.y);
    var nearT = (s.cursorTracking && this.cursor.has && st !== 'SLEEPING') ? smooth01((1.4 - cd) / 0.9) : 0;
    this.near = approach(this.near, nearT, h, 0.5);

    // Зрачок: интерес расширяет, фокус сужает, после сна — расширен.
    var pT = 0.29 * s.pupilBase;
    if (st === 'CURIOUS') pT *= 1.12;
    else if (st === 'FOCUSED') pT *= 0.8;
    else if (st === 'RELAXED') pT *= 1.06;
    else if (st === 'SLEEPING') pT *= 1.3;
    else if (st === 'AWAKENING') pT *= 1.0 + 0.3 * Math.max(0, 1 - this.awakeT / 2.4);
    pT *= 1 + 0.07 * this.near;
    pT *= 1 + 0.025 * Math.sin(this.t * 1.7) * Math.sin(this.t * 0.37);
    pT = Math.min(0.62, Math.max(0.14, pT));
    this.pupil = approach(this.pupil, pT, h, pT < this.pupil ? 0.22 : 0.55);

    // Свечение радужки + медленный «пульс».
    var gT = 1;
    if (st === 'FOCUSED') gT = 1.4;
    else if (st === 'CURIOUS') gT = 1.15;
    else if (st === 'RELAXED') gT = 0.75;
    else if (st === 'SLEEPING') gT = 0.12 + 0.06 * Math.sin(this.t * 6.2831853 / 6.5);
    gT += 0.1 * this.near;
    var ph = (this.t % 5.5) / 5.5;
    gT *= 1 + 0.06 * Math.exp(-Math.pow((ph - 0.1) / 0.05, 2)) + 0.035 * Math.exp(-Math.pow((ph - 0.24) / 0.05, 2));
    this.glow = approach(this.glow, gT, h, st === 'AWAKENING' ? 1.2 : 0.6);

    // DIGITAL DREAM: в покое радужка временно превращается в абстрактный узор.
    var idleish = st === 'IDLE' || st === 'RELAXED';
    if (s.easterEggs && idleish) {
      if (this.dreamOn < 0) { this.dreamT += h; if (this.dreamT > this.dreamNext) { this.dreamOn = 0; this.dreamT = 0; } }
    } else if (this.dreamOn < 0) this.dreamT = 0;
    if (this.dreamOn >= 0) {
      this.dreamOn += h;
      var DL = 9;
      this.dream = smooth01(this.dreamOn / 2.5) * smooth01((DL - this.dreamOn) / 2.5);
      if (this.dreamOn >= DL || (!idleish && this.dream < 0.02)) {
        this.dreamOn = -1; this.dream = 0; this.dreamNext = r.range(35, 80);
      } else if (!idleish) this.dreamOn = Math.max(this.dreamOn, DL - 1.2);
    }

    // Glitch: редкие короткие события, без стробоскопа.
    if (s.glitch > 0.001) {
      if (this.glitchT < 0) {
        this.glitchNext -= h;
        if (this.glitchNext <= 0) {
          this.glitchT = 0; this.glitchDur = r.range(0.25, 0.55); this.glitchAmp = r.range(0.5, 1);
          this.glitchNext = r.range(40, 110) / (0.4 + s.glitch);
        }
      }
      if (this.glitchT >= 0) {
        this.glitchT += h;
        var gp = this.glitchT / this.glitchDur;
        this.glitchV = gp >= 1 ? 0 : Math.sqrt(Math.sin(Math.PI * gp)) * this.glitchAmp * s.glitch;
        if (gp >= 1) this.glitchT = -1;
      }
    } else { this.glitchV = 0; this.glitchT = -1; }

    // Дождь гаснет во сне и возвращается волной от глаза при пробуждении.
    if (st === 'SLEEPING') { this.rainLevel = approach(this.rainLevel, 0.18, h, 1.6); this.awakeRadius = 0; }
    else if (st === 'AWAKENING') { this.rainLevel = approach(this.rainLevel, 1, h, 0.8); this.awakeRadius = Math.min(9, this.awakeRadius + h * 1.3); }
    else { this.rainLevel = approach(this.rainLevel, 1, h, 0.8); this.awakeRadius = Math.min(9, this.awakeRadius + h * 1.3); }
  };

  EyeBehavior.prototype.writeOut = function () {
    var o = this.out;
    o.yaw = this.gx; o.pitch = this.gy;
    o.lidYaw = this.lidX; o.lidPitch = this.lidY;
    var sleepClose = smooth01((this.sleepAmt - 0.3) / 0.7);
    o.closure = Math.max(this.blink.c, sleepClose);
    o.open = this.open; o.squint = this.squint;
    o.pupil = this.pupil; o.glow = this.glow;
    o.dream = this.dream; o.glitch = this.glitchV;
    o.sleep = this.sleepAmt; o.rainLevel = this.rainLevel; o.awakeRadius = this.awakeRadius;
    o.state = this.state; o.blinking = this.blink.phase !== 0;
    o.irisX = Math.sin(this.gx) * Math.cos(this.gy);
    o.irisY = 0.01 + Math.sin(this.gy);
  };

  // Клик по глазу: рефлекторное моргание и короткое «внимание».
  EyeBehavior.prototype.poke = function () {
    this.idleTime = 0; this.everMoved = true;
    if (this.state !== 'SLEEPING' && this.blink.phase === 0) this.startBlink(1);
    if (this.settings.glitch > 0 && this.glitchT < 0) { this.glitchT = 0; this.glitchDur = 0.2; this.glitchAmp = 0.3; }
  };

  // Для тестов и отладки: «перемотать» бездействие.
  EyeBehavior.prototype.simulateIdle = function (sec) { this.idleTime += sec; };

  S.EyeBehavior = EyeBehavior;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/cursor.js ===== */
/* SENTIENT — systems/cursor.js
 * Обычные события мыши страницы (их передаёт Wallpaper Engine). Никаких глобальных хуков.
 * Координаты хранятся в CSS-пикселях; main.js переводит их в пиксели canvas.
 */
(function (S) {
  'use strict';

  function Cursor() {
    this.x = 0; this.y = 0; this.has = false;
    this.moved = false;
    this.lastX = 0; this.lastY = 0;
    this.speed = 0;                     // CSS px/с, сглаженная
    this.clicks = new Float32Array(8);  // до 4 кликов за кадр: x, y
    this.clickCount = 0;
    var self = this;
    function move(e) {
      var nx = e.clientX, ny = e.clientY;
      if (!self.has || Math.abs(nx - self.x) + Math.abs(ny - self.y) > 0.5) self.moved = true;
      self.x = nx; self.y = ny; self.has = true;
    }
    function down(e) {
      move(e);
      if (self.clickCount < 4) {
        self.clicks[self.clickCount * 2] = e.clientX;
        self.clicks[self.clickCount * 2 + 1] = e.clientY;
        self.clickCount++;
      }
    }
    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down, { passive: true });
  }

  // Вызывается раз в кадр. Возвращает true, если мышь двигалась с прошлого кадра.
  Cursor.prototype.frame = function (dt) {
    var dx = this.x - this.lastX, dy = this.y - this.lastY;
    var inst = dt > 0 ? Math.sqrt(dx * dx + dy * dy) / dt : 0;
    this.speed += (inst - this.speed) * (1 - Math.exp(-dt / 0.08));
    this.lastX = this.x; this.lastY = this.y;
    var m = this.moved;
    this.moved = false;
    return m;
  };

  Cursor.prototype.consumeClicks = function () { var n = this.clickCount; this.clickCount = 0; return n; };

  S.Cursor = Cursor;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/adaptive-quality.js ===== */
/* SENTIENT — systems/adaptive-quality.js
 * Автоматическое масштабирование качества с гистерезисом и паузами (cooldown).
 *
 * Решения принимаются раз в секунду по окну кадров, а не по одиночному скачку:
 *   • снижение — только по реально пропущенным кадрам: 2 окна подряд с пропусками > 8%.
 *     GPU-таймеру для снижения не верим: видеокарта снижает частоты, пока успевает, и на 144 Гц
 *     таймер показывает ~96% бюджета на любом профиле (замер: ULTRA 6.79 мс, BALANCED 6.87 мс
 *     при бюджете 6.94 мс и 144 FPS без пропусков) — раньше это опускало AUTO до ECO с лимитом 30 FPS;
 *   • повышение — без пропусков 15 окон подряд (или 5, если медиана GPU < 45% бюджета —
 *     явный запас); если пробное повышение вызвало пропуски — откат и блокировка повышения
 *     на всё большее время.
 */
(function (S) {
  'use strict';

  var LEVELS = S.QUALITY_LEVELS;

  function AdaptiveQuality() {
    this.mode = 'AUTO';          // AUTO или фиксированный уровень
    this.allowAuto = true;       // для фиксированного уровня: можно ли временно опускаться ниже
    this.level = 1;              // индекс в LEVELS (HIGH)
    this.ceiling = 0;            // выше этого уровня не поднимаемся
    this.winStart = 0; this.frames = 0; this.misses = 0; this.gpuN = 0;
    this.gpuBuf = new Float32Array(512);
    this.bad = 0; this.good = 0;
    this.cooldownUntil = 0;
    this.probeUntil = 0; this.probeFrom = -1;
    this.blockUpUntil = 0; this.blockStep = 30000;
    this.changes = 0;
  }

  AdaptiveQuality.prototype.configure = function (preset, autoOptimize) {
    this.mode = preset;
    this.allowAuto = autoOptimize;
    if (preset === 'AUTO') { this.ceiling = 0; if (this.level < 0) this.level = 1; }
    else { this.ceiling = LEVELS.indexOf(preset); this.level = this.ceiling; }
    this.resetWindow(0);
    this.bad = this.good = 0;
  };

  AdaptiveQuality.prototype.resetWindow = function (now) {
    this.winStart = now; this.frames = 0; this.misses = 0; this.gpuN = 0;
  };

  AdaptiveQuality.prototype.name = function () { return LEVELS[this.level]; };

  /* frameMs — интервал между отрисованными кадрами, targetMs — желаемый интервал,
   * gpuMs — измеренное GPU-время (или < 0). Возвращает true, если уровень изменился. */
  AdaptiveQuality.prototype.sample = function (now, frameMs, targetMs, gpuMs) {
    if (this.mode !== 'AUTO' && !this.allowAuto) return false;
    if (this.winStart === 0) { this.resetWindow(now); return false; }
    this.frames++;
    if (frameMs > targetMs * 1.5) this.misses++;
    if (gpuMs >= 0 && this.gpuN < 512) this.gpuBuf[this.gpuN++] = gpuMs;
    if (now - this.winStart < 1000) return false;

    var missRatio = this.frames ? this.misses / this.frames : 0;
    var load = -1;
    if (this.gpuN >= 8) { var g = this.gpuBuf.subarray(0, this.gpuN); g.sort(); load = g[this.gpuN >> 1] / targetMs; }
    this.resetWindow(now);
    var changed = false;
    var isBad = missRatio > 0.08;
    var isGood = missRatio < 0.01;
    var clearHeadroom = load >= 0 && load < 0.45;

    if (this.probeFrom >= 0 && now < this.probeUntil && missRatio > 0.03) {
      // Пробное повышение не выдержало — откат и пауза для следующих попыток.
      this.level = this.probeFrom; this.probeFrom = -1;
      this.blockUpUntil = now + this.blockStep;
      this.blockStep = Math.min(this.blockStep * 2, 600000);
      this.cooldownUntil = now + 3000;
      this.changes++;
      return true;
    }
    if (now >= this.probeUntil) this.probeFrom = -1;

    this.bad = isBad ? this.bad + 1 : 0;
    this.good = isGood ? this.good + 1 : 0;
    if (now < this.cooldownUntil) return false;

    if (this.bad >= 2 && this.level < LEVELS.length - 1) {
      this.level++; changed = true; this.bad = 0; this.good = 0;
      this.cooldownUntil = now + 4000;
    } else if (this.level > this.ceiling && now >= this.blockUpUntil &&
               this.good >= (clearHeadroom ? 5 : 15)) {
      this.probeFrom = this.level;
      this.level--; changed = true; this.good = 0;
      this.probeUntil = now + 5000;
      this.cooldownUntil = now + 3000;
    }
    if (changed) this.changes++;
    return changed;
  };

  S.AdaptiveQuality = AdaptiveQuality;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/oled-care.js ===== */
/* SENTIENT — systems/oled-care.js
 * Бережный режим для OLED: снижает длительный показ неподвижных ярких участков.
 * Это не гарантия защиты от выгорания — только уменьшение статичной нагрузки.
 *   • сдвиг всей сцены на несколько пикселей по медленной траектории (незаметно);
 *   • медленное «дыхание» яркости на ±4%;
 *   • ограничение пиковой яркости бликов;
 *   • затемнение при долгом бездействии (вдобавок к режиму сна).
 */
(function (S) {
  'use strict';

  function OledCare() {
    this.shift = new Float32Array(2);
    this.brightness = 1;
    this.highlightCap = 4;
    this.dim = 1;
  }

  OledCare.prototype.update = function (t, dt, idleSec, enabled, canvasH) {
    if (!enabled) {
      this.shift[0] = this.shift[1] = 0;
      this.brightness = 1; this.highlightCap = 4; this.dim = 1;
      return;
    }
    var amp = Math.max(1, 3 * canvasH / 2160);
    // Периоды ~7 и ~11 минут: за час сцена проходит множество разных смещений.
    this.shift[0] = Math.round(amp * Math.sin(t * 2 * Math.PI / 431));
    this.shift[1] = Math.round(amp * Math.sin(t * 2 * Math.PI / 677 + 1.3));
    var target = idleSec > 600 ? 0.6 : 1;
    this.dim += (target - this.dim) * (1 - Math.exp(-dt / 20));
    this.brightness = this.dim * (1 - 0.04 * (0.5 + 0.5 * Math.sin(t * 2 * Math.PI / 300)));
    this.highlightCap = 1.6;
  };

  S.OledCare = OledCare;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/audio.js ===== */
/* SENTIENT — systems/audio.js
 * Реакция на музыку через официальный wallpaperRegisterAudioListener Wallpaper Engine.
 * Микрофон не запрашивается. Без сигнала (или вне WE) все значения плавно стремятся к нулю.
 * Массив WE: 128 значений — 64 полосы левого и 64 правого канала, от низких к высоким.
 *
 * Пульс зрачка (beatFrame, каждый кадр): удары баса находятся по резкому росту низких полос
 * над их скользящим средним (порог подстраивается под громкость трека). Каждый удар даёт
 * импульс, а зрачок следует за ним через упругую пружину: быстро расширяется, чуть
 * сжимается ниже нормы и успокаивается — как живой. Всё считается по времени, не по кадрам.
 *
 * Автоусиление: WE отдаёт значения без нормировки, и при тихом звуке (низкая громкость,
 * эффекты вроде THX Spatial Audio — у пользователя музыка приходила в ~22 раза тише) бас
 * не дотягивал до порога ударов. Поэтому тихий сигнал поднимается до обычного уровня
 * (до ×AGC_MAX), а громкий не трогается (усиление не меньше 1).
 */
(function (S) {
  'use strict';

  var AGC_TARGET = 0.4;   // до какого уровня огибающей баса поднимать тихий звук
  var AGC_MAX = 25;       // предел усиления: шум тишины остаётся ниже порога ударов

  function AudioReactive() {
    this.bins = new Float32Array(128);
    this.fresh = false;
    this.bass = 0; this.mid = 0; this.high = 0;
    this.available = false;
    // распознавание ударов
    this.pktAge = 0;                    // время с прошлого аудиопакета, с
    this.lowAvg = 0; this.lowFloor = 0; this.beatBase = 0;  // средний уровень низких частот и «пол» для поиска скачков
    this.sinceBeat = 1;
    this.beats = 0;                     // найдено ударов (для отладки и тестов)
    this.kick = 0;                      // импульс последнего удара 0..1, гаснет
    this.pulse = 0; this.pulseV = 0;    // пульс зрачка (пружина) и его скорость
    this.level = 0;                     // огибающая баса: быстрый подъём, медленный спад
    this.gain = 1;                      // автоусиление тихого звука
    // диагностика для отладочной панели
    this.packets = 0; this.binMax = 0; this.lowNow = 0; this.lowPeak = 0; this.thr = 0;
    var self = this;
    if (typeof window.wallpaperRegisterAudioListener === 'function') {
      this.available = true;
      window.wallpaperRegisterAudioListener(function (arr) {
        var n = Math.min(128, arr.length), mx = 0;
        for (var i = 0; i < n; i++) { self.bins[i] = arr[i]; if (arr[i] > mx) mx = arr[i]; }
        self.binMax = mx;
        self.packets++;
        self.fresh = true;
      });
    }
  }

  function band(b, from, to) {
    var s = 0;
    for (var i = from; i < to; i++) s += b[i] + b[i + 64];
    return s / ((to - from) * 2);
  }

  AudioReactive.prototype.update = function (dt, enabled) {
    var b = this.bins;
    var tb = 0, tm = 0, th = 0, g = this.gain;
    if (enabled && this.available) {
      tb = Math.min(1, band(b, 0, 6) * 1.2 * g);
      tm = Math.min(1, band(b, 6, 28) * 1.6 * g);
      th = Math.min(1, band(b, 28, 64) * 2.4 * g);
    }
    this.bass = sm(this.bass, tb, dt);
    this.mid = sm(this.mid, tm, dt);
    this.high = sm(this.high, th, dt);
  };

  /* Вызывается каждый кадр (а не с частотой второстепенной логики), чтобы зрачок двигался плавно. */
  AudioReactive.prototype.beatFrame = function (dt, enabled) {
    if (!(dt > 0)) return;
    this.sinceBeat += dt;
    this.pktAge += dt;
    // 1) Пружина за прошедший кадр — со старым импульсом (новый удар начнётся с этого момента,
    //    одинаково при любом FPS). Импульс гаснет, пружина (≈3.5 Гц, слабое демпфирование)
    //    превращает его в живой «удар сердца»: расширение, лёгкое сжатие ниже нормы, покой.
    var n = Math.ceil(dt * 120), h = dt / n, w = 22, z = 0.35;
    for (var i = 0; i < n; i++) {
      this.kick *= Math.exp(-h / 0.07);
      this.pulseV += (w * w * (this.kick - this.pulse) - 2 * z * w * this.pulseV) * h;
      this.pulse += this.pulseV * h;
    }
    if (!enabled) this.kick = 0;
    // 2) Новый аудиопакет: удар = резкий скачок низких частот над «полом» (пол сразу
    //    опускается за громкостью и медленно поднимается), а не просто громкий бас.
    if (this.fresh) {
      this.fresh = false;
      var raw = enabled && this.available ? band(this.bins, 0, 4) : 0;
      var dtp = Math.min(Math.max(this.pktAge, 1 / 240), 0.1);
      this.pktAge = 0;
      // Автоусиление по огибающей баса (подъём 0.05 с, спад 2.5 с): дальше всё считается
      // в «усиленных» единицах, поэтому пороги и сила ударов не зависят от громкости.
      this.level += (raw - this.level) * (1 - Math.exp(-dtp / (raw > this.level ? 0.05 : 2.5)));
      this.gain = Math.min(AGC_MAX, Math.max(1, AGC_TARGET / Math.max(this.level, 1e-6)));
      var low = raw * this.gain;
      if (low < this.lowFloor) this.lowFloor = low;
      var rise = low - this.lowFloor;
      var thr = Math.max(0.07, 0.3 * this.lowAvg);
      this.lowNow = raw; this.lowPeak = Math.max(raw, this.lowPeak * Math.exp(-dtp / 1.5)); this.thr = thr / this.gain;
      var norm = this.lowAvg * 0.6 + 0.12;
      if (rise > thr && this.sinceBeat > 0.16) {
        this.beatBase = this.lowFloor;
        this.kick = Math.max(this.kick, 0.35 + 0.65 * Math.min(1, rise / norm));
        this.sinceBeat = 0;
        this.beats++;
        this.lowFloor = low;                     // скачок «поглощён» этим ударом
      } else if (this.sinceBeat < 0.1 && low > this.lowFloor) {
        // удар нарастает несколько пакетов подряд — уточняем его силу, но второй не засчитываем
        this.kick = Math.max(this.kick, 0.35 + 0.65 * Math.min(1, (low - this.beatBase) / norm));
        this.lowFloor = low;
      }
      this.lowFloor += (low - this.lowFloor) * (1 - Math.exp(-dtp / 0.1));
      this.lowAvg += (low - this.lowAvg) * (1 - Math.exp(-dtp / 0.5));
    }
  };

  // Быстрая атака, медленный спад — без дёрганья и вспышек.
  function sm(cur, t, dt) { var tau = t > cur ? 0.08 : 0.45; return cur + (t - cur) * (1 - Math.exp(-dt / tau)); }

  S.AudioReactive = AudioReactive;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/messages.js ===== */
/* SENTIENT — systems/messages.js
 * Скрытые фразы — «осколки памяти». Canvas 2D перерисовывается только при появлении
 * или исчезновении фразы (не каждый кадр). В текстуре:
 *   R — покрытие текстом, G — номер слота (прямоугольник с запасом под эхо и распад).
 * Прозрачность и распад каждого слота передаются в шейдер uniform-массивами.
 */
(function (S) {
  'use strict';

  var SLOTS = 8;

  function Messages(upload) {
    this.upload = upload;                 // function(canvas) — загрузка в GPU
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.slots = [];
    for (var i = 0; i < SLOTS; i++) this.slots.push({ on: false, text: '', x: 0, y: 0, w: 0, h: 0, size: 0, color: 0, age: 0, life: 0, decay: 2.5 });
    this.msgA = new Float32Array(SLOTS);
    this.msgD = new Float32Array(SLOTS);
    this.msgC = new Float32Array(SLOTS);
    this.phrases = S.DEFAULT_MESSAGES.slice();
    this.enabled = true; this.eggs = true;
    this.next = 4;
    this.dirty = true;
    this.maxActive = 6;
    this.eye = [0, 0, 0, 0];              // прямоугольник глаза в px канваса сообщений: x0, y0, x1, y1
    this.rng = new S.Rng(4242);
  }

  Messages.prototype.setPhrases = function (custom) {
    var list = String(custom || '').split(/[,;\n]/).map(function (s) { return s.trim(); })
      .filter(function (s) { return s.length > 0 && s.length <= 40; });
    this.phrases = list.length ? list : S.DEFAULT_MESSAGES.slice();
  };

  Messages.prototype.resize = function (w, h, eyeRect) {
    // Текст мелкий (1.3–2.5% высоты экрана), поэтому канвас — около 960 px в высоту
    // (не больше экрана): самая мелкая надпись получает ≥ 12 px и остаётся чёткой.
    var ch = Math.max(180, Math.min(h, 960)), cw = Math.max(320, Math.round(ch * w / Math.max(1, h)));
    if (cw !== this.canvas.width || ch !== this.canvas.height) {
      this.canvas.width = cw; this.canvas.height = ch;
      for (var i = 0; i < SLOTS; i++) this.slots[i].on = false;   // позиции зависят от размера
      this.dirty = true;
    }
    // eyeRect в долях экрана (y вниз), переводим в px канваса.
    this.eye[0] = eyeRect[0] * cw; this.eye[1] = eyeRect[1] * ch;
    this.eye[2] = eyeRect[2] * cw; this.eye[3] = eyeRect[3] * ch;
  };

  Messages.prototype.freeSlot = function () {
    for (var i = 0; i < SLOTS; i++) if (!this.slots[i].on) return i;
    return -1;
  };

  Messages.prototype.overlaps = function (x0, y0, x1, y1, self) {
    var E = this.eye;
    if (x1 > E[0] && x0 < E[2] && y1 > E[1] && y0 < E[3]) return true;
    for (var i = 0; i < SLOTS; i++) {
      var s = this.slots[i];
      if (!s.on || s === self) continue;
      if (x1 > s.x - 10 && x0 < s.x + s.w + 10 && y1 > s.y - 10 && y0 < s.y + s.h + 10) return true;
    }
    return false;
  };

  /* opts: { color: 0 серый | 1 багровый | 2 янтарный, size: доля высоты, life, decay, zone: 'top' } */
  Messages.prototype.spawn = function (text, opts) {
    opts = opts || {};
    var idx = this.freeSlot();
    if (idx < 0) return false;
    var r = this.rng, cw = this.canvas.width, ch = this.canvas.height, ctx = this.ctx;
    var size = Math.round(ch * (opts.size || [0.013, 0.018, 0.025][Math.floor(r.next() * 3)]));
    ctx.font = '700 ' + size + 'px Georgia, "Times New Roman", serif';
    var tw = Math.ceil(ctx.measureText(text).width) + 8;
    var padTop = Math.round(size * 0.4), padBottom = Math.round(ch * 0.11);
    var s = this.slots[idx];
    for (var tries = 0; tries < 24; tries++) {
      var x = Math.round(r.range(0.03, 0.97) * cw - tw / 2);
      var yMax = opts.zone === 'top' ? 0.35 : 0.85;
      var y = Math.round(r.range(0.06, yMax) * ch);
      x = Math.max(4, Math.min(cw - tw - 4, x));
      if (this.overlaps(x, y - padTop, x + tw, y + size + padBottom, s)) continue;
      s.on = true; s.text = text; s.x = x; s.y = y - padTop; s.w = tw; s.h = size + padTop + padBottom;
      s.ty = y; s.size = size;
      s.color = opts.color != null ? opts.color : (r.next() < 0.6 ? 0 : 1);
      s.age = 0; s.life = opts.life || r.range(6, 11); s.decay = opts.decay || r.range(2.0, 3.2);
      this.dirty = true;
      return true;
    }
    return false;
  };

  Messages.prototype.redraw = function () {
    var ctx = this.ctx, cw = this.canvas.width, ch = this.canvas.height;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, cw, ch);
    var i, s;
    for (i = 0; i < SLOTS; i++) {
      s = this.slots[i];
      if (!s.on) continue;
      ctx.fillStyle = 'rgb(0,' + Math.round((i + 1) / 8 * 255) + ',0)';
      ctx.fillRect(s.x, s.y, s.w, s.h);
    }
    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = '#f00';
    ctx.textBaseline = 'top';
    for (i = 0; i < SLOTS; i++) {
      s = this.slots[i];
      if (!s.on) continue;
      ctx.font = '700 ' + s.size + 'px Georgia, "Times New Roman", serif';
      ctx.fillText(s.text, s.x + 4, s.ty);
    }
    ctx.globalCompositeOperation = 'source-over';
    this.upload(this.canvas);
    this.dirty = false;
  };

  Messages.prototype.event = function (name) {
    if (!this.eggs) return;
    if (name === 'awake') this.spawn('SYSTEM AWAKE', { color: 2, size: 0.016, life: 4.5, decay: 2.2, zone: 'top' });
    else if (name === 'recognition') this.spawn('I SEE YOU', { color: 1, size: 0.015, life: 4, decay: 2.5 });
  };

  Messages.prototype.update = function (dt, sleeping) {
    var r = this.rng, active = 0, i, s;
    for (i = 0; i < SLOTS; i++) {
      s = this.slots[i];
      if (!s.on) { this.msgA[i] = 0; this.msgD[i] = 0; continue; }
      active++;
      s.age += dt;
      var fadeIn = Math.min(1, s.age / 1.6);
      var dStart = s.life;
      var d = s.age > dStart ? Math.min(1, (s.age - dStart) / s.decay) : 0;
      this.msgA[i] = fadeIn * fadeIn * (3 - 2 * fadeIn) * (1 - d * d);
      this.msgD[i] = d;
      this.msgC[i] = s.color;
      if (d >= 1) { s.on = false; this.msgA[i] = 0; this.dirty = true; }
    }
    this.next -= dt;
    if (this.next <= 0) {
      this.next = r.range(2.5, 6);
      if (!sleeping && active < this.maxActive) {
        if (this.eggs && r.next() < 0.035) this.spawn('9LIVES', { color: 2, size: 0.022, life: 7, decay: 4 });
        else if (this.enabled && this.phrases.length) this.spawn(this.phrases[Math.floor(r.next() * this.phrases.length)]);
      }
    }
    if (this.dirty) this.redraw();
  };

  Messages.prototype.clear = function () {
    for (var i = 0; i < SLOTS; i++) { this.slots[i].on = false; this.msgA[i] = 0; }
    this.dirty = true;
  };

  S.Messages = Messages;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== systems/debug-panel.js ===== */
/* SENTIENT — systems/debug-panel.js
 * Скрытая диагностическая панель. Показывает только реально измеренные значения.
 * Хранит интервалы кадров в кольцевом буфере; текст обновляется 2 раза в секунду.
 */
(function (S) {
  'use strict';

  var N = 600;

  function FrameStats() {
    this.frame = new Float32Array(N);
    this.cpu = new Float32Array(N);
    this.idx = 0; this.n = 0;
    this.sorted = new Float32Array(N);
    this.countWindowStart = 0; this.countFrames = 0; this.fps = 0;
  }

  FrameStats.prototype.push = function (now, frameMs, cpuMs) {
    if (frameMs > 0) {
      this.frame[this.idx] = frameMs;
      this.cpu[this.idx] = cpuMs;
      this.idx = (this.idx + 1) % N;
      if (this.n < N) this.n++;
    }
    if (!this.countWindowStart) this.countWindowStart = now;
    this.countFrames++;
    if (now - this.countWindowStart >= 1000) {
      this.fps = this.countFrames * 1000 / (now - this.countWindowStart);
      this.countWindowStart = now; this.countFrames = 0;
    }
  };

  // Статистика по последним кадрам: среднее, P95, P99 интервала и среднее CPU-время.
  FrameStats.prototype.summary = function (out) {
    var n = this.n;
    out.n = n;
    if (!n) { out.avg = out.p95 = out.p99 = out.cpu = 0; return out; }
    var sum = 0, cs = 0;
    for (var i = 0; i < n; i++) { this.sorted[i] = this.frame[i]; sum += this.frame[i]; cs += this.cpu[i]; }
    var sub = this.sorted.subarray(0, n);
    sub.sort();
    out.avg = sum / n;
    out.p95 = sub[Math.min(n - 1, Math.floor(n * 0.95))];
    out.p99 = sub[Math.min(n - 1, Math.floor(n * 0.99))];
    out.cpu = cs / n;
    return out;
  };

  FrameStats.prototype.reset = function () { this.n = 0; this.idx = 0; this.countWindowStart = 0; this.countFrames = 0; };

  function DebugPanel() {
    this.el = null;
    this.visible = false;
    this.nextUpdate = 0;
    this.sum = {};
    this.pkN = 0; this.pkT = 0; this.pkRate = 0;   // частота аудиопакетов WE
  }

  DebugPanel.prototype.setVisible = function (v) {
    this.visible = v;
    if (v && !this.el) {
      var el = document.createElement('pre');
      el.id = 'sentient-debug';
      el.style.cssText = 'position:fixed;left:12px;top:12px;margin:0;padding:10px 12px;font:12px/1.45 Consolas,monospace;' +
        'color:#ffb37a;background:rgba(8,3,5,0.82);border:1px solid rgba(168,25,43,0.5);pointer-events:none;z-index:10;white-space:pre';
      document.body.appendChild(el);
      this.el = el;
    }
    if (this.el) this.el.style.display = v ? 'block' : 'none';
  };

  function f(v, d) { return v.toFixed(d == null ? 2 : d); }

  DebugPanel.prototype.update = function (now, app) {
    if (!this.visible || now < this.nextUpdate) return;
    this.nextUpdate = now + 500;
    var st = app.stats.summary(this.sum);
    var R = app.renderer, L = app.loop.limiter;
    var A = app.audio;
    if (this.pkT > 0 && now > this.pkT) this.pkRate = (A.packets - this.pkN) * 1000 / (now - this.pkT);
    this.pkN = A.packets; this.pkT = now;
    var gpu = R && R.timer ? (R.gpuMs >= 0 ? f(R.gpuMs) + ' ms' : 'ожидание…') : 'н/д (нет EXT_disjoint_timer_query)';
    var lines = [
      'SENTIENT — DEBUG',
      'Actual FPS      ' + f(app.stats.fps, 1),
      'Target FPS      ' + (app.effectiveFps > 0 ? app.effectiveFps : 'vsync') + '   (rAF ~' + f(L.refreshHz, 1) + ' Hz)',
      'Frame time      ' + f(app.lastFrameMs) + ' ms',
      'Avg / P95 / P99 ' + f(st.avg) + ' / ' + f(st.p95) + ' / ' + f(st.p99) + ' ms  (n=' + st.n + ')',
      'CPU frame       ' + f(st.cpu) + ' ms',
      'GPU frame       ' + gpu,
      'Draw calls      ' + (R ? R.drawCalls : 0),
      'Render res      ' + app.canvas.width + '×' + app.canvas.height + '   eye tex ' + (R ? R.eyeTexSize.join('×') : '-'),
      'Quality         ' + app.aq.name() + (app.settings.quality === 'AUTO' ? ' (AUTO)' : (app.settings.autoOptimize ? ' (auto-opt)' : '')),
      'Audio           ' + (!A.available ? 'нет (только в Wallpaper Engine)' : (!app.settings.audioReactive ? 'выключено в настройках' :
        'пакетов ' + f(this.pkRate, 0) + '/с   удары ' + A.beats + '   пульс ' + f(A.pulse))),
      'Audio raw       ' + (A.available && app.settings.audioReactive ? 'бас ' + f(A.lowNow, 3) + ' (пик ' + f(A.lowPeak, 3) + ')  усиление ×' + f(A.gain, 1) +
        '  порог ' + f(A.thr, 3) + '  max ' + f(A.binMax, 3) : '—'),
      'Eye state       ' + app.behavior.state + (app.behavior.out.blinking ? ' + BLINK' : '') + (app.behavior.out.glitch > 0.01 ? ' + GLITCH' : ''),
      'Characters      ' + app.charCount + ' ячеек',
      'Renderer        ' + (R ? R.rendererName : 'Canvas 2D fallback')
    ];
    this.el.textContent = lines.join('\n');
  };

  S.FrameStats = FrameStats;
  S.DebugPanel = DebugPanel;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== fallback/canvas2d.js ===== */
/* SENTIENT — fallback/canvas2d.js
 * Облегчённый режим, если WebGL2 недоступен. Использует ту же логику поведения глаза
 * (взгляд, моргание, сон), но рисует упрощённую ASCII-сетку только в области глаза
 * и несколько потоков дождя через Canvas 2D. Обновление ограничено ~30 кадрами/с.
 */
(function (S) {
  'use strict';

  var RAMP = ' .:-=+*#%@';

  function FallbackRenderer(canvas, app) {
    this.canvas = canvas;
    this.app = app;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.acc = 0;
    this.cols = [];
    console.warn('[SENTIENT] WebGL2 недоступен — включён облегчённый режим Canvas 2D');
  }

  FallbackRenderer.prototype.resize = function () {
    var g = this.app.geo;
    this.cell = Math.max(10, Math.round(g.h * 0.016));
    var n = Math.ceil(g.w / (this.cell * 0.62));
    this.cols = [];
    for (var i = 0; i < n; i++) this.cols.push({ y: Math.random() * g.h, v: 40 + Math.random() * 120, on: Math.random() < 0.18 });
  };

  FallbackRenderer.prototype.render = function (st, out) {
    var ctx = this.ctx, g = this.app.geo, ch = this.cell, cw = Math.round(ch * 0.62);
    var dt = this.app.lastFrameMs / 1000;
    this.acc += dt;
    if (this.acc < 1 / 30) return;
    var step = this.acc; this.acc = 0;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, g.w, g.h);
    ctx.font = ch + 'px Consolas, monospace';
    ctx.textBaseline = 'top';
    // дождь
    var rc = st.rainColor;
    ctx.fillStyle = 'rgba(' + (rc[0] * 255 | 0) + ',' + (rc[1] * 255 | 0) + ',' + (rc[2] * 255 | 0) + ',0.5)';
    for (var i = 0; i < this.cols.length; i++) {
      var c = this.cols[i];
      if (!c.on) continue;
      c.y = (c.y + c.v * step * st.rain[1]) % (g.h + ch * 12);
      for (var k = 0; k < 8; k++) ctx.fillText(String.fromCharCode(48 + ((i * 7 + k * 13 + (c.y / ch | 0)) % 42)), i * cw, c.y - k * ch);
    }
    // глаз: упрощённые веки, радужка и зрачок
    var s = g.scale, ic = st.irisColor;
    var ix = out.irisX, iy = out.irisY;
    var x0 = Math.floor((g.cx - s * 1.1) / cw), x1 = Math.ceil((g.cx + s * 1.1) / cw);
    var y0 = Math.floor((g.h - g.cy - s * 0.5) / ch), y1 = Math.ceil((g.h - g.cy + s * 0.5) / ch);
    var close = st.lid[0], open = st.lid[1];
    for (var row = y0; row <= y1; row++) {
      for (var col = x0; col <= x1; col++) {
        var px = ((col + 0.5) * cw - g.cx) / s, py = (g.h - (row + 0.5) * ch - g.cy) / s;
        var b = Math.max(0, 1 - px * px);
        var U0 = 0.385 * Math.pow(b, 0.72), L0 = -0.245 * Math.pow(b, 0.95);
        var cl = L0 + (U0 - L0) * 0.24;
        var cu = 1 - (1 - close) * open;
        var U = U0 + (cl - U0) * cu, L = L0 + (cl - L0) * close;
        var d;
        if (py > L && py < U) {
          var r = Math.sqrt((px - ix) * (px - ix) + (py - iy) * (py - iy)) / 0.40;
          if (r < st.pupil) d = 0;
          else if (r < 1) d = 0.45 + 0.5 * (1 - r) + 0.1 * Math.sin(Math.atan2(py - iy, px - ix) * 40);
          else d = 0.2;
        } else if (Math.abs(py - U) < 0.03 || Math.abs(py - L) < 0.025) d = 0.55 * b;
        else continue;
        d = Math.max(0, Math.min(0.99, d));
        if (d < 0.05) continue;
        var lit = 0.35 + d * 0.9;
        ctx.fillStyle = 'rgb(' + Math.min(255, ic[0] * 255 * lit | 0) + ',' + (ic[1] * 255 * lit * 0.6 | 0) + ',' + (ic[2] * 255 * lit * 0.6 | 0) + ')';
        ctx.fillText(RAMP[Math.floor(d * RAMP.length)], col * cw, row * ch);
      }
    }
  };

  S.FallbackRenderer = FallbackRenderer;
})(window.SENTIENT = window.SENTIENT || {});

/* ===== integration/wallpaper-engine.js ===== */
/* SENTIENT — integration/wallpaper-engine.js
 * Связь с Wallpaper Engine через window.wallpaperPropertyListener.
 * Слушатель объявляется сразу при загрузке скрипта: WE может вызвать его раньше,
 * чем приложение готово, — такие вызовы буферизуются и применяются после старта.
 * Ключи свойств в project.json — это имена настроек в нижнем регистре (eyesize → eyeSize).
 */
(function (S) {
  'use strict';

  var byLower = {};
  S.SETTING_KEYS.forEach(function (k) { byLower[k.toLowerCase()] = k; });

  var pending = { user: {}, general: null, paused: null };
  var app = null;

  // Переводит объект свойств WE в частичные настройки приложения.
  S.mapWallpaperProperties = function (props) {
    var out = {};
    for (var key in props) {
      if (!Object.prototype.hasOwnProperty.call(props, key)) continue;
      var name = byLower[key];
      var p = props[key];
      if (!name || !p || !('value' in p)) continue;
      var v = S.sanitizeSetting(name, p.value);
      if (v !== undefined) out[name] = v;
    }
    return out;
  };

  window.wallpaperPropertyListener = {
    applyUserProperties: function (props) {
      var part = S.mapWallpaperProperties(props);
      if (app) app.applySettings(part);
      else for (var k in part) pending.user[k] = part[k];
    },
    applyGeneralProperties: function (props) {
      if (!props || props.fps == null) return;
      var fps = Number(props.fps);
      if (app) app.setHostFps(fps); else pending.general = fps;
    },
    setPaused: function (isPaused) {
      if (app) app.setPaused(!!isPaused); else pending.paused = !!isPaused;
    }
  };

  S.attachWallpaperEngine = function (a) {
    app = a;
    if (Object.keys(pending.user).length) app.applySettings(pending.user);
    if (pending.general != null) app.setHostFps(pending.general);
    if (pending.paused != null) app.setPaused(pending.paused);
    pending = { user: {}, general: null, paused: null };
  };
})(window.SENTIENT = window.SENTIENT || {});

/* ===== main.js ===== */
/* SENTIENT — main.js
 * Точка входа: создаёт системы, связывает их и ведёт единый цикл кадров.
 * В браузере можно передать параметры в адресе, например:
 *   index.html?debug=1&quality=ULTRA&style=DIGITAL&fps=60&detail=8
 */
(function (S) {
  'use strict';

  function urlOverrides() {
    var out = {}, q;
    try { q = new URLSearchParams(window.location.search); } catch (e) { return out; }
    var map = { quality: 'quality', style: 'eyeStyle', debug: 'debug', fps: 'fpsLimit', scale: 'renderScale',
                detail: 'asciiDetail', eyes: 'eyeSize', rain: 'rainDensity', oled: 'oledCare', eggs: 'easterEggs',
                msgs: 'messages', bloom: 'bloom', glitch: 'glitch', sleep: 'sleepDelay' };
    for (var k in map) if (q.has(k)) out[map[k]] = S.sanitizeSetting(map[k], q.get(k));
    out._seed = q.has('seed') ? Number(q.get('seed')) || 1337 : 0;
    return out;
  }

  function App(canvas) {
    this.canvas = canvas;
    this.settings = S.defaultSettings();
    var ov = urlOverrides();
    var seed = ov._seed || ((Math.random() * 1e9) | 0);
    delete ov._seed;
    for (var k in ov) this.settings[k] = ov[k];

    this.behavior = new S.EyeBehavior(seed);
    this.cursor = new S.Cursor();
    this.aq = new S.AdaptiveQuality();
    this.oled = new S.OledCare();
    this.audio = new S.AudioReactive();
    this.debug = new S.DebugPanel();
    this.stats = new S.FrameStats();
    this.hostFps = 0;
    this.effectiveFps = 0;
    this.paused = false;
    this.time = 0;
    this.lastFrameMs = 0;
    this.logicAcc = 0;
    this.charCount = 0;
    this.styleW = new Float32Array([0, 1, 0]);
    this.parX = 0; this.parY = 0;
    this.pulseData = new Float32Array(16);  // x, y, возраст, сила × 4
    this.inp = { has: false, x: 0, y: 0, moved: false, speed: 0 };
    this.geo = { cx: 0, cy: 0, scale: 1, cellW: 8, cellH: 13, w: 1, h: 1 };
    this.st = {
      time: 0, gaze: new Float32Array(2), lidGaze: new Float32Array(2), lid: new Float32Array(4),
      pupil: 0.36, style: this.styleW, irisColor: new Float32Array(3), glow: 1, dream: 0, glitch: 0,
      lineW: 0.04, highlightCap: 4, sparkle: 0, shift: new Float32Array(2), cell: new Float32Array(2),
      eyeCenter: new Float32Array(2), eyeScale: 1, tilt: 0, irisUv: new Float32Array(2),
      rain: new Float32Array(4), awakeRadius: 9, rainColor: new Float32Array(3), parallax: new Float32Array(2),
      msgA: null, msgD: null, msgC: null, pulses: this.pulseData,
      fx: new Float32Array(4), fx2: new Float32Array(4), chroma: 0.5, glyphGain: 1
    };

    var self = this;
    this.renderer = new S.Renderer(canvas);
    this.webgl = false;
    var noGL = /[?&]nowebgl=1/.test(window.location.search);   // проверка fallback-режима
    try { this.webgl = !noGL && this.renderer.init(); }
    catch (e) { console.error('[SENTIENT] WebGL2 init failed:', e); this.webgl = false; }

    if (this.webgl) {
      this.messages = new S.Messages(function (cv) { self.renderer.uploadMessages(cv); });
      this.st.msgA = this.messages.msgA; this.st.msgD = this.messages.msgD; this.st.msgC = this.messages.msgC;
      canvas.addEventListener('webglcontextlost', function (e) { e.preventDefault(); self.onContextLost(); }, false);
      canvas.addEventListener('webglcontextrestored', function () { self.onContextRestored(); }, false);
    } else {
      this.renderer = null;
      this.fallback = new S.FallbackRenderer(canvas, this);
    }

    this.loop = new S.AnimationLoop(function (dt, now) { self.frame(dt, now); });
    window.addEventListener('resize', function () { self.resize(); });
    document.addEventListener('visibilitychange', function () { self.updateRunning(); });

    this.applySettings({}, true);
    this.updateRunning();
  }

  /* Применяет часть настроек (из WE, URL или тестов). Можно вызывать во время работы. */
  App.prototype.applySettings = function (part, force) {
    var s = this.settings, changed = {};
    for (var k in part) {
      var v = S.sanitizeSetting(k, part[k]);
      if (v === undefined) continue;
      if (String(s[k]) !== String(v)) changed[k] = true;
      s[k] = v;
    }
    var b = this.behavior.settings;
    b.sensitivity = s.trackingSensitivity / 100;
    b.smoothing = s.trackingSmoothing / 100;
    b.blinkFreq = s.blinkFrequency / 100;
    b.idleAnimation = s.idleAnimation;
    b.sleeping = s.sleepingMode;
    b.sleepDelay = s.sleepDelay * 60;
    b.easterEggs = s.easterEggs;
    b.pupilBase = s.pupilSize / 100;
    b.glitch = s.glitch / 100;
    b.cursorTracking = s.cursorTracking;
    if (force || changed.quality || changed.autoOptimize) this.aq.configure(s.quality, s.autoOptimize);
    if (this.messages) {
      this.messages.enabled = s.messages;
      this.messages.eggs = s.easterEggs;
      if (force || changed.customMessages) this.messages.setPhrases(s.customMessages);
      if (changed.messages && !s.messages) this.messages.clear();
    }
    this.debug.setVisible(s.debug);
    this.updateFps();
    this.resize();
  };

  App.prototype.setHostFps = function (fps) {
    this.hostFps = isFinite(fps) && fps > 0 ? fps : 0;
    this.updateFps();
  };

  // Итоговый лимит = минимум из лимита WE, пользовательского лимита и лимита профиля ECO.
  App.prototype.updateFps = function () {
    var lim = [this.hostFps, this.settings.fpsLimit, (S.QUALITY[this.aq.name()] || {}).fpsCap || 0]
      .filter(function (v) { return v > 0; });
    this.effectiveFps = lim.length ? Math.min.apply(null, lim) : 0;
    if (this.loop) this.loop.limiter.target = this.effectiveFps;
  };

  App.prototype.setPaused = function (p) { this.paused = p; this.updateRunning(); };

  App.prototype.updateRunning = function () {
    var run = !this.paused && !document.hidden && !this.contextLost;
    if (run) this.loop.start(); else this.loop.stop();
  };

  App.prototype.quality = function () { return S.QUALITY[this.aq.name()]; };

  /* Пересчёт размеров: canvas, геометрия глаза, сетка символов, буферы рендера. */
  App.prototype.resize = function () {
    var s = this.settings, q = this.quality();
    var dpr = window.devicePixelRatio || 1;
    var cssW = window.innerWidth || 1, cssH = window.innerHeight || 1;
    var scale = Math.min(s.renderScale / 100, q.scale);
    var w = Math.max(1, Math.round(cssW * dpr * scale)), h = Math.max(1, Math.round(cssH * dpr * scale));
    if (this.canvas.width !== w || this.canvas.height !== h) { this.canvas.width = w; this.canvas.height = h; }
    var g = this.geo;
    g.w = w; g.h = h; g.cssScale = w / cssW;
    var half = S.EYE.baseHalfWidth * (s.eyeSize / 100) * h;
    half = Math.min(half, w * 0.44);                      // на узких/вертикальных экранах глаз помещается по ширине
    g.scale = half;
    g.cx = w * (0.5 + s.eyeX / 200);
    g.cy = h * (0.5 + s.eyeY / 200);
    var frac = 0.022 - (0.022 - 0.0065) * (s.asciiDetail - 1) / 9;
    g.cellH = Math.max(6, Math.round(h * frac));
    g.cellW = Math.max(4, Math.round(g.cellH * 0.62));
    var mid = (w / g.cellW) * (h / g.cellH);
    this.charCount = Math.round(mid * (1 + 1 / (0.62 * 0.62) * (q.rainLayers > 2 ? 1.1 : 1)));
    if (this.renderer && !this.contextLost) this.renderer.configure(g.scale, q);
    if (this.messages) {
      var ex = S.EYE.extX * 0.8 * g.scale, ey = S.EYE.extY * 0.7 * g.scale;
      this.messages.resize(w, h, [(g.cx - ex) / w, 1 - (g.cy + ey) / h, (g.cx + ex) / w, 1 - (g.cy - ey) / h]);
    }
    if (this.fallback) this.fallback.resize();
  };

  App.prototype.toEye = function (px, py, out) {
    var g = this.geo;
    out[0] = (px - g.cx) / g.scale; out[1] = (py - g.cy) / g.scale;
    return out;
  };

  var tmp2 = new Float32Array(2);

  App.prototype.frame = function (dt, now) {
    var t0 = performance.now();
    var s = this.settings, g = this.geo, q = this.quality(), B = this.behavior;
    this.time += dt;

    // ---- ввод ----
    var c = this.cursor;
    var moved = c.frame(dt);
    var inp = this.inp;
    inp.has = c.has;
    if (c.has) {
      this.toEye(c.x * g.cssScale, (window.innerHeight - c.y) * g.cssScale, tmp2);
      inp.x = tmp2[0]; inp.y = tmp2[1];
    }
    inp.moved = moved;
    inp.speed = c.speed * g.cssScale / g.scale;
    var out = B.update(dt, inp);
    while (B.events.length) { var ev = B.events.shift(); if (this.messages) this.messages.event(ev); }

    // Клики: по глазу — рефлекторное моргание и волна DATA PULSE.
    var nClicks = c.consumeClicks();
    for (var i = 0; i < nClicks; i++) {
      var cx = c.clicks[i * 2] * g.cssScale, cy = (window.innerHeight - c.clicks[i * 2 + 1]) * g.cssScale;
      this.toEye(cx, cy, tmp2);
      if (Math.abs(tmp2[0]) < 1.05 && Math.abs(tmp2[1]) < 0.42) {
        B.poke();
        if (s.easterEggs) this.addPulse(cx, cy);
      }
    }
    for (i = 0; i < 4; i++) {
      var P = this.pulseData;
      if (P[i * 4 + 3] > 0) { P[i * 4 + 2] += dt; if (P[i * 4 + 2] > 1.8) P[i * 4 + 3] = 0; }
    }

    // ---- второстепенная логика реже (сообщения, OLED, аудио) ----
    this.logicAcc += dt;
    var logicStep = 1 / q.logicHz;
    if (this.logicAcc >= logicStep) {
      var ld = Math.min(this.logicAcc, 0.25);
      this.logicAcc = 0;
      if (this.messages) this.messages.update(ld, out.state === 'SLEEPING');
      this.oled.update(this.time, ld, B.idleTime, s.oledCare, g.h);
      this.audio.update(ld, s.audioReactive);
    }

    // ---- плавные переходы стиля и параллакса ----
    var tgt = s.eyeStyle === 'ASCII' ? 0 : (s.eyeStyle === 'HYBRID' ? 1 : 2);
    var ks = 1 - Math.exp(-dt / 0.35);
    for (i = 0; i < 3; i++) this.styleW[i] += ((i === tgt ? 1 : 0) - this.styleW[i]) * ks;
    var pk = s.parallax / 100 * g.h * 0.018;
    var pxT = c.has && s.cursorTracking ? -((c.x * g.cssScale) / g.w - 0.5) * 2 * pk : Math.sin(this.time * 0.05) * pk * 0.3;
    var pyT = c.has && s.cursorTracking ? ((c.y * g.cssScale) / g.h - 0.5) * 2 * pk : 0;
    var kp = 1 - Math.exp(-dt / 0.3);
    this.parX += (pxT - this.parX) * kp; this.parY += (pyT - this.parY) * kp;

    // ---- состояние кадра ----
    var st = this.st, A = this.audio;
    st.time = this.time % 8192;
    st.gaze[0] = out.yaw; st.gaze[1] = out.pitch;
    st.lidGaze[0] = out.lidYaw; st.lidGaze[1] = out.lidPitch;
    st.lid[0] = out.closure; st.lid[1] = out.open; st.lid[2] = out.squint; st.lid[3] = out.sleep;
    // Пульс зрачка под бас: удар — расширение, затем лёгкое сжатие (audio.js, каждый кадр).
    A.beatFrame(dt, s.audioReactive);
    st.pupil = Math.min(0.66, Math.max(0.1, out.pupil * (1 + s.pupilPulse / 100 * (0.8 * A.pulse + 0.08 * A.bass))));
    st.irisColor[0] = s.eyeColor[0]; st.irisColor[1] = s.eyeColor[1]; st.irisColor[2] = s.eyeColor[2];
    st.glow = out.glow * (1 + 0.15 * A.bass);
    st.dream = out.dream;
    st.glitch = out.glitch * q.fx;
    st.highlightCap = this.oled.highlightCap;
    st.sparkle = A.high;
    st.shift[0] = this.oled.shift[0]; st.shift[1] = this.oled.shift[1];
    st.cell[0] = g.cellW; st.cell[1] = g.cellH;
    st.eyeCenter[0] = g.cx; st.eyeCenter[1] = g.cy;
    st.eyeScale = g.scale;
    st.lineW = g.cellH / g.scale;
    st.irisUv[0] = out.irisX / S.EYE.extX * 0.5 + 0.5;
    st.irisUv[1] = out.irisY / S.EYE.extY * 0.5 + 0.5;
    st.rain[0] = s.rainDensity / 100 * q.rainMul;
    st.rain[1] = s.rainSpeed / 100;
    st.rain[2] = q.rainLayers;
    st.rain[3] = out.rainLevel * (1 + 0.3 * A.mid);
    st.awakeRadius = out.awakeRadius;
    st.rainColor[0] = s.rainColor[0]; st.rainColor[1] = s.rainColor[1]; st.rainColor[2] = s.rainColor[2];
    st.parallax[0] = this.parX; st.parallax[1] = this.parY;
    st.fx[0] = s.bloom / 100 * (q.bloomLevels > 0 ? 1 : 0) * (0.85 + 0.3 * A.bass);
    st.fx[1] = s.grain / 100 * q.fx;
    st.fx[2] = s.scanlines / 100;
    st.fx[3] = out.glitch * 0.6 * q.fx;
    st.fx2[0] = 0.55;
    st.fx2[1] = s.brightness / 100 * this.oled.brightness;
    st.fx2[2] = s.bgDarkness / 100;
    st.fx2[3] = out.glow * 0.5 * (1 - out.sleep * 0.8);
    st.chroma = 0.5 + out.glitch * 3;
    st.glyphGain = 1 + this.styleW[0] * 0.12;

    if (this.renderer) this.renderer.render(st);
    else if (this.fallback) this.fallback.render(st, out);

    // ---- измерения и адаптивное качество ----
    var cpuMs = performance.now() - t0;
    var frameMs = dt * 1000;
    this.lastFrameMs = frameMs;
    this.stats.push(now, frameMs, cpuMs);
    if (this.bench) this.benchSample(frameMs, cpuMs);
    var targetMs = this.effectiveFps > 0 ? 1000 / this.effectiveFps : this.loop.limiter.rafDt;
    if (frameMs > 0 && this.aq.sample(now, frameMs, targetMs, this.renderer ? this.renderer.gpuMs : -1)) {
      this.updateFps();
      this.resize();
    }
    this.debug.update(now, this);
  };

  App.prototype.addPulse = function (x, y) {
    var P = this.pulseData, best = 0, oldest = -1;
    for (var i = 0; i < 4; i++) {
      if (P[i * 4 + 3] <= 0) { best = i; oldest = -2; break; }
      if (P[i * 4 + 2] > oldest) { oldest = P[i * 4 + 2]; best = i; }
    }
    P[best * 4] = x; P[best * 4 + 1] = y; P[best * 4 + 2] = 0; P[best * 4 + 3] = 1;
  };

  App.prototype.onContextLost = function () {
    this.contextLost = true;
    this.updateRunning();
    console.warn('[SENTIENT] WebGL context lost — ожидаю восстановления');
  };

  App.prototype.onContextRestored = function () {
    try {
      this.renderer.forget();
      this.renderer.init();
      this.contextLost = false;
      this.resize();
      if (this.messages) { this.messages.dirty = true; this.messages.redraw(); }
      this.updateRunning();
      console.info('[SENTIENT] WebGL context restored');
    } catch (e) { console.error('[SENTIENT] restore failed:', e); }
  };

  /* ---- инструменты для тестов и профилирования (используются из DevTools / Playwright) ---- */
  App.prototype.benchmark = function (seconds) {
    var self = this;
    return new Promise(function (resolve) {
      self.bench = { frames: [], cpu: [], gpu: [], start: performance.now(), levels: {} };
      setTimeout(function () {
        var b = self.bench; self.bench = null;
        function stat(a) {
          if (!a.length) return null;
          var s = a.slice().sort(function (x, y) { return x - y; }), sum = 0;
          for (var i = 0; i < s.length; i++) sum += s[i];
          return { avg: +(sum / s.length).toFixed(3), p50: s[s.length >> 1], p95: s[Math.floor(s.length * 0.95)],
                   p99: s[Math.floor(s.length * 0.99)], max: s[s.length - 1] };
        }
        var dur = (performance.now() - b.start) / 1000;
        resolve({
          seconds: +dur.toFixed(1), frames: b.frames.length, fps: +(b.frames.length / dur).toFixed(2),
          frameMs: stat(b.frames), cpuMs: stat(b.cpu), gpuMs: stat(b.gpu), qualityFrames: b.levels,
          canvas: self.canvas.width + 'x' + self.canvas.height, eyeTex: self.renderer ? self.renderer.eyeTexSize.join('x') : null,
          rafHz: +self.loop.limiter.refreshHz.toFixed(1), targetFps: self.effectiveFps, renderer: self.renderer ? self.renderer.rendererName : 'fallback',
          heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1048576).toFixed(2) : null
        });
      }, seconds * 1000);
    });
  };

  App.prototype.benchSample = function (frameMs, cpuMs) {
    var b = this.bench;
    if (frameMs > 0) b.frames.push(frameMs);
    b.cpu.push(cpuMs);
    if (this.renderer && this.renderer.gpuMs >= 0) b.gpu.push(this.renderer.gpuMs);
    var n = this.aq.name(); b.levels[n] = (b.levels[n] || 0) + 1;
  };

  S.App = App;

  S.start = function () {
    var canvas = document.getElementById('sentient');
    var app = new App(canvas);
    S.app = app;
    if (S.attachWallpaperEngine) S.attachWallpaperEngine(app);
    return app;
  };
})(window.SENTIENT = window.SENTIENT || {});
