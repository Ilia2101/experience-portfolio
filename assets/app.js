/* Experience Portfolio — рисует сайт из window.PORTFOLIO.
   Данные создаёт команда node tools/build.mjs из data/projects.json; здесь только отображение.
   Обычный скрипт без модулей и fetch, поэтому сайт открывается двойным щелчком (file://). */
(function () {
  'use strict';

  var D = window.PORTFOLIO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  if (!D || !Array.isArray(D.projects)) { $('#no-data').hidden = false; return; }

  var STATUS = { released: 'Рабочая версия', 'in-progress': 'В разработке', concept: 'Идея', paused: 'На паузе' };
  var PROOF = {
    confirmed: { label: 'Подтверждено', hint: 'Проверено в настоящей работе.' },
    tested: { label: 'Тесты и замеры', hint: 'Автотесты, проверки в браузере и измерения — с указанием, где.' },
    unverified: { label: 'Не проверено', hint: 'Сделано, но в настоящих условиях ещё не проверялось.' },
    assumption: { label: 'Предположение', hint: 'Вывод без прямой проверки.' }
  };
  var MONTHS = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var MON = ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
  var CHALK = '237 239 243';
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- помощники ---------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function ymd(s) { return s.split('-').map(Number); }
  function longDate(s) { var p = ymd(s); return p[2] + ' ' + MONTHS[p[1] - 1] + ' ' + p[0]; }
  function shortDate(s) { var p = ymd(s); return p[2] + ' ' + MON[p[1] - 1]; }
  function dateRange(a, b) {
    if (!b) return 'с ' + longDate(a) + ', в работе';
    if (a === b) return longDate(a);
    var x = ymd(a), y = ymd(b);
    if (x[0] === y[0] && x[1] === y[1]) return x[2] + '–' + y[2] + ' ' + MONTHS[y[1] - 1] + ' ' + y[0];
    if (x[0] === y[0]) return x[2] + ' ' + MONTHS[x[1] - 1] + ' — ' + y[2] + ' ' + MONTHS[y[1] - 1] + ' ' + y[0];
    return longDate(a) + ' — ' + longDate(b);
  }
  function daysBetween(a, b) {
    var x = ymd(a), y = ymd(b);
    return Math.round((Date.UTC(y[0], y[1] - 1, y[2]) - Date.UTC(x[0], x[1] - 1, x[2])) / 864e5) + 1;
  }
  function plural(n, one, few, many) {
    var a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return one;
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return few;
    return many;
  }
  function glowOf(hex) {
    if (!hex) return CHALK;
    var n = parseInt(hex.slice(1), 16);
    return (n >> 16 & 255) + ' ' + (n >> 8 & 255) + ' ' + (n & 255);
  }
  function chips(items) { return items.map(function (t) { return '<li class="chip">' + esc(t) + '</li>'; }).join(''); }
  function paragraphs(text) { return String(text).split(/\n{2,}/).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join(''); }

  // Картинка с WebP-вариантами разной ширины: браузер сам берёт подходящую (телефону — маленькую, 4K — большую).
  // Нет вариантов — показываем исходный файл. Список вариантов кладёт в данные сборка (D.media).
  var MEDIA = D.media || {};
  function pic(src, alt, sizes, opt) {
    opt = opt || {};
    var img = '<img class="fade' + (opt.cls ? ' ' + opt.cls : '') + '" src="' + esc(src) + '" alt="' + esc(alt) + '"'
      + (opt.eager ? '' : ' loading="lazy"') + ' decoding="async">';
    var ws = MEDIA[src];
    if (!ws || !ws.length) return img;
    var base = esc(src.replace(/\.(jpe?g|png)$/i, ''));
    return '<picture><source type="image/webp" sizes="' + sizes + '" srcset="'
      + ws.map(function (w) { return base + '-' + w + '.webp ' + w + 'w'; }).join(', ') + '">' + img + '</picture>';
  }
  // Плавное появление картинок после загрузки (один слушатель на весь документ).
  document.addEventListener('load', function (ev) { if (ev.target.tagName === 'IMG') ev.target.classList.add('ok'); }, true);
  document.addEventListener('error', function (ev) { if (ev.target.tagName === 'IMG') ev.target.classList.add('ok'); }, true);
  function settle(root) { $$('img.fade', root).forEach(function (i) { if (i.complete) i.classList.add('ok'); }); }

  // Появление при прокрутке — один раз и только если анимации разрешены.
  var revealIO = !reduceMotion && 'IntersectionObserver' in window
    ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); revealIO.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -6% 0px' })
    : null;
  if (revealIO) document.documentElement.classList.add('motion');
  function reveal(root) {
    if (!revealIO) return;
    $$('.rv:not(.in)', root).forEach(function (el, i) { el.style.setProperty('--d', Math.min(i, 5) * 70 + 'ms'); revealIO.observe(el); });
  }

  var byId = {};
  D.projects.forEach(function (p) { byId[p.id] = p; });
  function categoryLabel(id) {
    for (var i = 0; i < D.categories.length; i++) if (D.categories[i].id === id) return D.categories[i].label;
    return id;
  }

  /* ---------- шапка и первый экран ---------- */
  document.title = D.site.title;
  $('#brand-title').textContent = D.site.title;
  // Каждое предложение заголовка — своя строка.
  $('#hero-title').innerHTML = String(D.site.headline || D.site.title).replace(/([.!?])\s+/g, '$1\n').split('\n')
    .map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('');
  $('#hero-lead').textContent = D.site.lead || '';
  $('#updated').textContent = D.generatedAt ? 'Обновлено ' + longDate(D.generatedAt) + '.' : '';

  var top = $('.top');
  function onScroll() { top.classList.toggle('is-scrolled', window.scrollY > 8); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- линия роста ---------- */
  var events = [];
  (D.site.journey || []).forEach(function (e) { events.push({ date: e.date, title: e.title, text: e.text, learned: e.learned, project: null }); });
  D.projects.forEach(function (p) {
    p.timeline.forEach(function (t, j) {
      if (t.highlight) events.push({ date: t.date, title: t.title, text: t.text, learned: t.learned, image: t.image, version: t.version, project: p, t: j });
    });
  });
  events.sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

  var days = [];
  events.forEach(function (e, i) {
    e.i = i;
    var d = days[days.length - 1];
    if (!d || d.date !== e.date) days.push(d = { date: e.date, items: [] });
    d.items.push(e);
  });

  if (events.length) {
    var span = daysBetween(events[0].date, events[events.length - 1].date);
    $('#journey-note').textContent = events.length + ' ' + plural(events.length, 'шаг', 'шага', 'шагов') + ' за ' + span + ' ' + plural(span, 'день', 'дня', 'дней');
  }

  $('#line').innerHTML = days.map(function (d, di) {
    return '<li class="day" style="--i:' + di + '"><time datetime="' + d.date + '">' + shortDate(d.date) + '</time><ul class="day-events">'
      + d.items.map(function (e) {
        return '<li><button class="step" type="button" data-i="' + e.i + '" aria-pressed="false" style="--glow:' + glowOf(e.project && e.project.accent) + '">'
          + '<span class="step-dot" aria-hidden="true"></span><span>' + esc(e.title) + '</span></button></li>';
      }).join('') + '</ul></li>';
  }).join('');

  function showStep(i) {
    var e = events[i];
    if (!e) return;
    $$('.step').forEach(function (b) { b.setAttribute('aria-pressed', String(+b.dataset.i === i)); });
    var box = $('#step-detail');
    box.style.setProperty('--glow', glowOf(e.project && e.project.accent));
    box.classList.toggle('has-media', !!e.image);
    box.innerHTML = (e.image ? '<div class="step-media media-bg">' + pic(e.image, e.title, '(max-width: 960px) 92vw, 52vw', { eager: true }) + '</div>' : '')
      + '<div class="step-info">'
      + '<p class="step-when"><time datetime="' + e.date + '">' + longDate(e.date) + '</time>'
      + (e.project ? '<span>' + esc(e.project.title) + '</span>' : '')
      + (e.version ? '<span>' + esc(e.version) + '</span>' : '') + '</p>'
      + '<h3>' + esc(e.title) + '</h3>'
      + (e.text ? '<p class="step-text">' + esc(e.text) + '</p>' : '')
      + (e.learned && e.learned.length ? '<div class="learned"><span class="learned-label">Новое для меня:</span>' + e.learned.map(function (l) { return '<span class="chip">' + esc(l) + '</span>'; }).join('') + '</div>' : '')
      + (e.project ? '<div class="step-actions"><a class="btn btn-ghost" href="#p/' + e.project.id + '/' + e.t + '">Открыть историю проекта</a></div>' : '')
      + '</div>';
    settle(box);
  }

  $('#line').addEventListener('click', function (ev) {
    var b = ev.target.closest('.step');
    if (b) showStep(+b.dataset.i);
  });
  $('#line').addEventListener('keydown', function (ev) {
    var b = ev.target.closest('.step');
    if (!b) return;
    var dir = ev.key === 'ArrowRight' || ev.key === 'ArrowDown' ? 1 : ev.key === 'ArrowLeft' || ev.key === 'ArrowUp' ? -1 : 0;
    if (!dir) return;
    ev.preventDefault();
    var next = $('.step[data-i="' + (+b.dataset.i + dir) + '"]');
    if (next) { next.focus(); showStep(+next.dataset.i); }
  });
  // По умолчанию — последний шаг со снимком работы (свет на первом экране идёт от проекта).
  var initial = events.length - 1;
  for (var k = events.length - 1; k >= 0; k--) if (events[k].image) { initial = k; break; }
  if (events.length) showStep(initial);
  // Когда дней много, линия листается вбок — начинаем с самых свежих.
  $('#line').scrollLeft = $('#line').scrollWidth;

  /* ---------- проекты: поиск, фильтры, сетка ---------- */
  // Рассчитано на сотни проектов: поиск, первые 8 технологий + «Ещё», карточки порциями по 12.
  var filter = { q: '', cat: '', tech: '' };
  var TECH_TOP = 8, PAGE = 12;
  var allTech = false, limit = PAGE;
  var grid = $('#grid');
  function norm(s) { return String(s || '').toLowerCase().replace(/ё/g, 'е'); }
  var hay = {};
  D.projects.forEach(function (p) {
    hay[p.id] = norm([p.title, p.summary, p.idea, categoryLabel(p.category)].concat(p.technologies, p.tools || [], p.skills || []).join(' '));
  });

  function filterButton(kind, value, label, count) {
    return '<button class="chip-btn" type="button" data-kind="' + kind + '" data-value="' + esc(value) + '" aria-pressed="' + (filter[kind] === value) + '">'
      + esc(label) + (count != null ? '<span class="n">' + count + '</span>' : '') + '</button>';
  }

  function renderFilters() {
    var cats = D.categories.filter(function (c) { return D.projects.some(function (p) { return p.category === c.id; }); });
    var count = {};
    D.projects.forEach(function (p) { p.technologies.forEach(function (t) { count[t] = (count[t] || 0) + 1; }); });
    var techs = Object.keys(count).sort(function (a, b) { return count[b] - count[a] || a.localeCompare(b, 'ru'); });
    var shown = allTech ? techs : techs.slice(0, TECH_TOP);
    if (filter.tech && shown.indexOf(filter.tech) === -1) shown = shown.concat(filter.tech);
    var rest = techs.length - shown.length;
    var toggle = rest > 0
      ? '<button class="chip-btn chip-btn--more" type="button" data-kind="more" aria-expanded="false">Ещё ' + rest + '</button>'
      : allTech && techs.length > TECH_TOP ? '<button class="chip-btn chip-btn--more" type="button" data-kind="more" aria-expanded="true">Свернуть</button>' : '';
    $('#filters').innerHTML =
      '<div class="filter-row" role="group" aria-label="Категория"><span class="filter-label" aria-hidden="true">Категория</span>'
      + filterButton('cat', '', 'Все', D.projects.length)
      + cats.map(function (c) { return filterButton('cat', c.id, c.label, D.projects.filter(function (p) { return p.category === c.id; }).length); }).join('')
      + '</div><div class="filter-row" role="group" aria-label="Технология"><span class="filter-label" aria-hidden="true">Технология</span>'
      + filterButton('tech', '', 'Все', null)
      + shown.map(function (t) { return filterButton('tech', t, t, count[t]); }).join('') + toggle
      + '</div>';
  }

  function card(p, featured) {
    var techs = p.technologies.slice(0, featured ? 6 : 4);
    var more = p.technologies.length - techs.length;
    var media = p.cover
      ? pic(p.cover, '', featured ? '(max-width: 900px) 94vw, 58vw' : '(max-width: 760px) 94vw, (max-width: 1300px) 46vw, 31vw')
      : '<span class="card-ph" aria-hidden="true">' + esc(p.title.charAt(0)) + '</span>';
    return '<article class="card rv' + (featured ? ' card--featured' : '') + '" style="--glow:' + glowOf(p.accent) + '">'
      + '<a class="card-media media-bg" href="#p/' + p.id + '" tabindex="-1" aria-hidden="true">' + media + '</a>'
      + '<div class="card-body">'
      + '<p class="card-meta"><span class="status status--' + p.status + '">' + STATUS[p.status] + '</span>'
      + (p.version ? '<span>Версия ' + esc(p.version) + '</span>' : '')
      + '<span>' + esc(categoryLabel(p.category)) + '</span></p>'
      + '<h3>' + esc(p.title) + '</h3>'
      + '<p class="card-summary">' + esc(p.summary) + '</p>'
      + '<ul class="chips" aria-label="Технологии">' + chips(techs) + (more > 0 ? '<li class="chip">+' + more + '</li>' : '') + '</ul>'
      + '<div class="card-actions"><a class="btn" href="#p/' + p.id + '">История проекта</a>'
      + (p.demo ? '<a class="btn btn-ghost" href="#p/' + p.id + '/demo">Запустить демо</a>' : '')
      + '</div></div></article>';
  }

  function matches(p) {
    if (filter.cat && p.category !== filter.cat) return false;
    if (filter.tech && p.technologies.indexOf(filter.tech) === -1) return false;
    var words = norm(filter.q).split(/\s+/).filter(Boolean);
    for (var i = 0; i < words.length; i++) if (hay[p.id].indexOf(words[i]) === -1) return false;
    return true;
  }

  function renderGrid() {
    var active = filter.cat || filter.tech || filter.q.trim();
    var today = D.generatedAt || '9999-12-31';
    var list = D.projects.filter(matches).sort(function (a, b) {
      if (!!b.featured !== !!a.featured) return b.featured ? 1 : -1;
      var ea = a.dates.end || today, eb = b.dates.end || today;
      return ea < eb ? 1 : ea > eb ? -1 : 0;
    });
    var html = list.slice(0, limit).map(function (p, i) { return card(p, !!p.featured && i === 0); });
    if (D.site.showNextSlot && !active && list.length <= limit) {
      html.push('<div class="card card--next rv"><span class="plus" aria-hidden="true">+</span><h3>Следующий проект</h3><p>Скоро здесь появится новая работа.</p></div>');
    }
    grid.innerHTML = html.join('');
    settle(grid);
    reveal(grid);
    var left = list.length - limit;
    $('#more').hidden = left <= 0;
    $('#more').textContent = 'Показать ещё ' + Math.min(PAGE, Math.max(left, 0));
    $('#empty').hidden = list.length > 0;
    var total = D.projects.length;
    $('#projects-note').textContent = active
      ? 'Найдено ' + list.length + ' из ' + total
      : total + ' ' + plural(total, 'проект', 'проекта', 'проектов');
  }

  $('#filters').addEventListener('click', function (ev) {
    var b = ev.target.closest('.chip-btn');
    if (!b) return;
    if (b.dataset.kind === 'more') {
      allTech = !allTech;
      renderFilters();
      var t = $('.chip-btn--more'); if (t) t.focus();
      return;
    }
    filter[b.dataset.kind] = b.dataset.value;
    limit = PAGE;
    renderFilters();
    renderGrid();
    var again = $('.chip-btn[data-kind="' + b.dataset.kind + '"][data-value="' + b.dataset.value.replace(/"/g, '\\"') + '"]');
    if (again) again.focus();
  });
  var searchTimer = 0;
  $('#search').addEventListener('input', function () {
    clearTimeout(searchTimer);
    var v = this.value;
    searchTimer = setTimeout(function () { filter.q = v; limit = PAGE; renderGrid(); }, 140);
  });
  $('#more').addEventListener('click', function () {
    var first = limit;
    limit += PAGE;
    renderGrid();
    var next = $$('.card .btn', grid).filter(function (a) { return a.closest('.card'); })[first];
    if ($('#more').hidden && next) next.focus();
  });
  $('#reset-filters').addEventListener('click', function () {
    filter.q = ''; filter.cat = ''; filter.tech = ''; limit = PAGE;
    $('#search').value = '';
    renderFilters(); renderGrid();
  });
  renderFilters();
  renderGrid();

  // Свет на карточке идёт за курсором (только мышь; не чаще одного раза за кадр).
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    var glowRaf = 0, glowEv = null;
    grid.addEventListener('pointermove', function (ev) {
      glowEv = ev;
      if (glowRaf) return;
      glowRaf = requestAnimationFrame(function () {
        glowRaf = 0;
        var c = glowEv.target.closest && glowEv.target.closest('.card');
        if (!c) return;
        var r = c.getBoundingClientRect();
        c.style.setProperty('--mx', Math.round(glowEv.clientX - r.left) + 'px');
        c.style.setProperty('--my', Math.round(glowEv.clientY - r.top) + 'px');
      });
    }, { passive: true });
  }

  /* ---------- что я освоил: новое по дням ---------- */
  var learnedByDay = {};
  function addLearned(date, list) {
    (list || []).forEach(function (l) {
      var day = learnedByDay[date] || (learnedByDay[date] = []);
      if (day.indexOf(l) === -1) day.push(l);
    });
  }
  (D.site.journey || []).forEach(function (e) { addLearned(e.date, e.learned); });
  D.projects.forEach(function (p) { p.timeline.forEach(function (t) { addLearned(t.date, t.learned); }); });
  $('#skill-days').innerHTML = Object.keys(learnedByDay).sort().map(function (d) {
    return '<li class="skill-day"><time datetime="' + d + '">' + longDate(d) + '</time><ul class="chips">' + chips(learnedByDay[d]) + '</ul></li>';
  }).join('');

  /* ---------- история проекта ---------- */
  var dialog = $('#story');
  var scroller = $('#story-scroll');
  var openedByLink = false;
  var returnFocus = null;
  var tocObserver = null;

  function timelineHtml(p) {
    return '<ol class="tl">' + p.timeline.map(function (t, i) {
      return '<li class="tl-item' + (t.version ? ' is-version' : '') + (t.image ? ' has-thumb' : '') + '" id="tl-' + i + '">'
        + '<p class="tl-when"><time datetime="' + t.date + '">' + longDate(t.date) + '</time>' + (t.version ? '<span class="tl-version">' + esc(t.version) + '</span>' : '') + '</p>'
        + '<h4>' + esc(t.title) + '</h4>'
        + (t.text ? '<p class="tl-text">' + esc(t.text) + '</p>' : '')
        + (t.learned && t.learned.length ? '<div class="learned"><span class="learned-label">Новое:</span>' + t.learned.map(function (l) { return '<span class="chip">' + esc(l) + '</span>'; }).join('') + '</div>' : '')
        + (t.image ? '<a class="tl-thumb media-bg" href="' + esc(t.image) + '" target="_blank" rel="noopener">' + pic(t.image, t.title, '(max-width: 1200px) 88vw, 26vw') + '</a>' : '')
        + '</li>';
    }).join('') + '</ol>';
  }

  function featuresHtml(p) {
    var html = Object.keys(PROOF).map(function (k) {
      var items = (p.features || []).filter(function (f) { return f.proof === k; });
      if (!items.length) return '';
      return '<div class="proof-group"><div class="proof-head"><span class="badge badge--' + k + '">' + PROOF[k].label + '</span><span class="proof-hint">' + PROOF[k].hint + '</span></div>'
        + '<ul class="feature-list">' + items.map(function (f) { return '<li>' + esc(f.text) + (f.where ? '<span class="where">' + esc(f.where) + '</span>' : '') + '</li>'; }).join('') + '</ul></div>';
    }).join('');
    return html ? '<div class="proof-groups">' + html + '</div>' : '';
  }

  // Проблемы — раскрывающиеся карточки: сразу видно всё, что ломалось, решение — по нажатию.
  function problemsHtml(p) {
    if (!p.problems || !p.problems.length) return '';
    return '<div class="problems">' + p.problems.map(function (x, i) {
      return '<details class="problem"' + (i === 0 ? ' open' : '') + '><summary><span><span class="p-label">Проблема</span>' + esc(x.problem) + '</span></summary>'
        + '<div class="p-solution"><span class="p-label">Решение</span>' + esc(x.solution)
        + (x.proof ? '<div><span class="badge badge--' + x.proof + '">' + PROOF[x.proof].label + '</span></div>' : '') + '</div></details>';
    }).join('') + '</div>';
  }

  function resultsHtml(p) {
    if (!p.results || !p.results.length) return '';
    return '<ul class="results">' + p.results.map(function (r) {
      return '<li class="result"><span class="result-metric">' + esc(r.metric) + '</span><span class="result-value">' + esc(r.value) + '</span>'
        + (r.where ? '<span class="result-where">' + esc(r.where) + '</span>' : '')
        + '<span class="badge badge--' + r.proof + '">' + PROOF[r.proof].label + '</span></li>';
    }).join('') + '</ul>';
  }

  function techHtml(p) {
    function group(title, items, empty) {
      return '<div class="tech-group"><h4>' + title + '</h4>'
        + (items && items.length ? '<ul class="chips">' + chips(items) + '</ul>' : '<p class="tech-none">' + empty + '</p>') + '</div>';
    }
    return '<div class="tech">'
      + group('Технологии', p.technologies, '—')
      + group('Инструменты', p.tools, 'нет')
      + group('Навыки Claude', p.skills, 'не использовались')
      + group('Библиотеки и агенты', (p.libraries || []).concat(p.agents || []), 'Без внешних библиотек и без субагентов')
      + '</div>'
      + (p.notUsed && p.notUsed.length
        ? '<div class="not-used"><h4>Не использовал и почему</h4><ul>' + p.notUsed.map(function (x) { return '<li><span>' + esc(x.name) + '</span><span>' + esc(x.why) + '</span></li>'; }).join('') + '</ul></div>'
        : '');
  }

  function listHtml(items, cls) {
    return items && items.length ? '<ul class="' + cls + '">' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '';
  }

  function galleryHtml(p) {
    if (!p.gallery || !p.gallery.length) return '';
    return '<div class="gallery">' + p.gallery.map(function (g) {
      return '<a href="' + esc(g.src) + '" target="_blank" rel="noopener"><figure><div class="g-img media-bg">' + pic(g.src, g.caption, '(max-width: 640px) 80vw, (max-width: 1400px) 30vw, 20vw') + '</div>'
        + '<figcaption>' + (g.version ? '<span class="v">' + esc(g.version) + '</span>' : '') + '<span>' + esc(g.caption) + '</span></figcaption></figure></a>';
    }).join('') + '</div>';
  }

  var STAGE_SIZES = '(max-width: 1100px) 94vw, 82vw';
  function compareHtml(p) {
    var c = p.compare;
    return '<div class="ba">'
      + pic(c.after.src, c.after.label, STAGE_SIZES, { eager: true, cls: 'ba-after' })
      + pic(c.before.src, c.before.label, STAGE_SIZES, { eager: true, cls: 'ba-before' })
      + '<input class="ba-range sr-only" type="range" min="0" max="100" step="1" value="50" aria-label="Сравнение версий: слева было, справа стало">'
      + '<div class="ba-handle" aria-hidden="true"><span class="ba-knob"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span></div>'
      + '<span class="ba-tag ba-tag--before" aria-hidden="true">' + esc(c.before.label) + '</span>'
      + '<span class="ba-tag ba-tag--after" aria-hidden="true">' + esc(c.after.label) + '</span>'
      + '</div>';
  }

  // Живое демо не грузится, пока его не запустят: сначала постер и кнопка.
  function demoHtml(p) {
    return '<div class="demo-poster">' + (p.cover ? pic(p.cover, '', STAGE_SIZES) : '')
      + '<button class="btn" type="button" data-demo-start><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13l11-6.5z"/></svg>Запустить живое демо</button>'
      + '<p>Работает прямо здесь, на видеокарте. Само встаёт на паузу, когда уходит с экрана или вкладка скрыта.</p></div>'
      + '<span class="demo-state" hidden>Пауза</span>';
  }

  function stageHtml(p) {
    var panes = [];
    if (p.compare) panes.push(['compare', 'Было и стало', compareHtml(p)]);
    if (p.demo) panes.push(['demo', 'Живое демо', demoHtml(p)]);
    if (!panes.length && p.cover) panes.push(['cover', '', pic(p.cover, p.title, STAGE_SIZES, { eager: true, cls: 'stage-cover' })]);
    if (!panes.length) return '';
    var many = panes.length > 1;
    return '<section class="stage" aria-label="Превью проекта">'
      + (many ? '<div class="stage-tabs" role="tablist" aria-label="Что показать">' + panes.map(function (x, i) {
        return '<button class="tab" type="button" role="tab" id="tab-' + x[0] + '" aria-controls="pane-' + x[0] + '" aria-selected="' + (i === 0) + '" data-pane="' + x[0] + '"' + (i ? ' tabindex="-1"' : '') + '>' + x[1] + '</button>';
      }).join('') + '</div>' : '')
      + '<div class="stage-frame media-bg">' + panes.map(function (x, i) {
        return '<div class="stage-pane" id="pane-' + x[0] + '"' + (many ? ' role="tabpanel" aria-labelledby="tab-' + x[0] + '"' : '') + (i ? ' hidden' : '') + '>' + x[2] + '</div>';
      }).join('') + '</div>'
      + (p.compare ? '<p class="stage-caption" data-for="compare">Потяни шторку, чтобы сравнить версии.</p>' : '')
      + '</section>';
  }

  function storyHtml(p) {
    var sections = [
      ['s-about', 'О проекте', '<div class="about"><div class="prose">' + paragraphs(p.description) + '</div><aside class="idea"><h4>С чего всё началось</h4><p>' + esc(p.idea) + '</p></aside></div>'],
      ['s-path', 'Путь', timelineHtml(p)],
      ['s-features', 'Что умеет', featuresHtml(p)],
      ['s-problems', 'Проблемы и решения', problemsHtml(p)],
      ['s-results', 'Оптимизация и тесты', resultsHtml(p)],
      ['s-tech', 'Технологии', techHtml(p)],
      ['s-lessons', 'Чему я научился', listHtml(p.lessons, 'lessons')],
      ['s-future', 'Что дальше', listHtml(p.future, 'future')],
      ['s-gallery', 'Версии', galleryHtml(p)]
    ].filter(function (s) { return s[2]; });
    var repo = p.repo || {};
    return '<div class="story-bar"><div class="wrap story-bar-inner">'
      + '<button class="back" type="button" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>Все проекты</button>'
      + '<span class="story-bar-title" aria-hidden="true">' + esc(p.title) + '</span>'
      + '</div><span class="progress" aria-hidden="true"></span></div>'
      + '<div class="wrap">'
      + '<header class="story-head"><div>'
      + '<p class="story-meta"><span class="status status--' + p.status + '">' + STATUS[p.status] + '</span>'
      + (p.version ? '<span>Версия ' + esc(p.version) + '</span>' : '')
      + '<span>' + esc(categoryLabel(p.category)) + '</span><span>' + dateRange(p.dates.start, p.dates.end) + '</span></p>'
      + '<h2 id="story-title">' + esc(p.title) + '</h2></div>'
      + '<div><p class="story-summary">' + esc(p.summary) + '</p>'
      + '<div class="story-actions">'
      + (p.demo ? '<button class="btn" type="button" data-demo-start>Запустить демо</button><a class="btn btn-ghost" href="' + esc(p.demo) + '" target="_blank" rel="noopener">На весь экран</a>' : '')
      + (repo.url ? '<a class="btn btn-ghost" href="' + esc(repo.url) + '" target="_blank" rel="noopener">Открыть репозиторий</a>' : '')
      + '</div>'
      + (!repo.url && repo.note ? '<p class="story-repo">' + esc(repo.note) + ' Публичной ссылки пока нет.</p>' : '')
      + '</div></header>'
      + stageHtml(p)
      + '<div class="story-body">'
      + '<nav class="story-toc" aria-label="Разделы истории">' + sections.map(function (s) { return '<a href="#' + s[0] + '" data-target="' + s[0] + '">' + s[1] + '</a>'; }).join('') + '</nav>'
      + '<div class="story-main">' + sections.map(function (s) {
        return '<section class="story-section rv" id="' + s[0] + '" aria-labelledby="' + s[0] + '-h"><h3 id="' + s[0] + '-h">' + s[1] + '</h3>' + s[2] + '</section>';
      }).join('') + '</div></div></div>';
  }

  function setupCompare(ba) {
    if (!ba) return;
    var range = $('.ba-range', ba);
    function set(v) {
      v = Math.max(0, Math.min(100, v));
      ba.style.setProperty('--pos', v + '%');
      range.value = String(Math.round(v));
    }
    function fromPointer(ev) { var r = ba.getBoundingClientRect(); set((ev.clientX - r.left) / r.width * 100); }
    ba.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0) return;
      ba.setPointerCapture(ev.pointerId);
      ba.classList.add('is-dragging');
      fromPointer(ev);
    });
    ba.addEventListener('pointermove', function (ev) { if (ba.hasPointerCapture(ev.pointerId)) fromPointer(ev); });
    function end(ev) {
      if (ba.hasPointerCapture(ev.pointerId)) ba.releasePointerCapture(ev.pointerId);
      ba.classList.remove('is-dragging');
    }
    ba.addEventListener('pointerup', end);
    ba.addEventListener('pointercancel', end);
    range.addEventListener('input', function () { set(+range.value); });
  }

  function setupToc() {
    if (tocObserver) tocObserver.disconnect();
    var links = $$('.story-toc a', scroller);
    if (!('IntersectionObserver' in window) || !links.length) return;
    tocObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-active', a.dataset.target === en.target.id); });
      });
    }, { root: scroller, rootMargin: '-25% 0px -65% 0px' });
    $$('.story-section', scroller).forEach(function (s) { tocObserver.observe(s); });
  }

  /* сцена: вкладки «Было и стало» / «Живое демо» */
  function showPane(name) {
    $$('.tab', scroller).forEach(function (t) {
      var on = t.dataset.pane === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    $$('.stage-pane', scroller).forEach(function (pn) { pn.hidden = pn.id !== 'pane-' + name; });
    var cap = $('.stage-caption', scroller);
    if (cap) cap.hidden = name !== 'compare';
  }

  /* живое демо: запускается по кнопке, встаёт на паузу вне экрана и в скрытой вкладке, выгружается при закрытии */
  var demo = { frame: null, io: null, paused: false, visible: true };
  function demoPauseApi(paused) {
    try {
      var l = demo.frame.contentWindow && demo.frame.contentWindow.wallpaperPropertyListener;
      if (l && l.setPaused) { l.setPaused(paused); return true; }
    } catch (e) { /* file:// — окно демо недоступно */ }
    return false;
  }
  function demoUpdate() {
    if (!demo.frame) return;
    var paused = document.hidden || !demo.visible;
    if (paused === demo.paused) return;
    demo.paused = paused;
    // Без доступа к паузе (открыто через file://) демо просто выгружается, чтобы не грузить видеокарту.
    if (!demoPauseApi(paused) && paused) { stopDemo(); return; }
    var st = $('.demo-state', scroller);
    if (st) st.hidden = !paused;
  }
  function startDemo() {
    var pane = $('#pane-demo', scroller);
    var p = byId[currentId];
    if (!pane || !p || demo.frame) return;
    var f = document.createElement('iframe');
    f.className = 'demo-frame';
    f.title = 'Живое демо: ' + p.title;
    f.src = p.demo;
    pane.appendChild(f);
    $('.demo-poster', pane).hidden = true;
    demo = { frame: f, io: null, paused: false, visible: true };
    if ('IntersectionObserver' in window) {
      demo.io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { demo.visible = e.isIntersecting; });
        demoUpdate();
      }, { threshold: 0.2 });
      demo.io.observe(pane);
    }
  }
  function stopDemo() {
    if (demo.io) demo.io.disconnect();
    if (demo.frame) demo.frame.remove();
    demo = { frame: null, io: null, paused: false, visible: true };
    var poster = $('.demo-poster', scroller);
    if (poster) poster.hidden = false;
    var st = $('.demo-state', scroller);
    if (st) st.hidden = true;
  }
  document.addEventListener('visibilitychange', demoUpdate);

  /* прогресс чтения и название проекта в верхней панели */
  var barRaf = 0;
  function updateBar() {
    barRaf = 0;
    var max = scroller.scrollHeight - scroller.clientHeight;
    var bar = $('.progress', scroller);
    if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scroller.scrollTop / max) : 0).toFixed(4) + ')';
    var head = $('.story-head', scroller);
    dialog.classList.toggle('is-past-head', !!head && scroller.scrollTop > head.offsetTop + head.offsetHeight - 80);
  }
  scroller.addEventListener('scroll', function () { if (!barRaf) barRaf = requestAnimationFrame(updateBar); }, { passive: true });

  var currentId = null;
  function openStory(id, t) {
    var p = byId[id];
    if (!p) return;
    if (!dialog.open) returnFocus = document.activeElement;
    stopDemo();
    currentId = id;
    dialog.style.setProperty('--glow', glowOf(p.accent));
    scroller.innerHTML = storyHtml(p);
    scroller.scrollTop = 0;
    if (!dialog.open) dialog.showModal();
    settle(scroller);
    setupCompare($('.ba', scroller));
    setupToc();
    reveal(scroller);
    updateBar();
    if (t === 'demo') {
      showPane('demo');
      startDemo();
    } else if (t != null) {
      var item = $('#tl-' + t, scroller);
      if (item) {
        item.classList.add('is-target');
        requestAnimationFrame(function () { item.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' }); });
      }
    }
  }

  function clearHash() {
    if (!/^#p\//.test(location.hash)) return;
    if (openedByLink) { openedByLink = false; history.back(); return; }
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
  }

  function route(fromLink) {
    var m = location.hash.match(/^#p\/([a-z0-9-]+)(?:\/(\d+|demo))?$/);
    if (m && byId[m[1]]) {
      if (fromLink) openedByLink = true;
      openStory(m[1], m[2] == null ? null : m[2] === 'demo' ? 'demo' : +m[2]);
    } else if (dialog.open) {
      dialog.close();
    }
  }

  window.addEventListener('hashchange', function () { route(true); });
  dialog.addEventListener('close', function () {
    stopDemo();
    if (tocObserver) tocObserver.disconnect();
    dialog.classList.remove('is-past-head');
    clearHash();
    if (returnFocus && document.contains(returnFocus)) returnFocus.focus();
  });
  dialog.addEventListener('click', function (ev) {
    if (ev.target.closest('[data-close]')) { dialog.close(); return; }
    if (ev.target.closest('[data-demo-start]')) {
      showPane('demo');
      startDemo();
      var stage = $('.stage', scroller);
      if (stage) stage.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
      return;
    }
    var tab = ev.target.closest('.tab');
    if (tab) { showPane(tab.dataset.pane); return; }
    var toc = ev.target.closest('.story-toc a');
    if (toc) {
      ev.preventDefault();
      var sec = document.getElementById(toc.dataset.target);
      if (sec) sec.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });
  dialog.addEventListener('keydown', function (ev) {
    var tab = ev.target.closest && ev.target.closest('.tab');
    if (!tab || (ev.key !== 'ArrowRight' && ev.key !== 'ArrowLeft')) return;
    var tabs = $$('.tab', scroller), i = tabs.indexOf(tab);
    var next = tabs[(i + (ev.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
    next.focus();
    showPane(next.dataset.pane);
  });

  route(false);

  // Одна согласованная анимация при загрузке: прорисовка линии роста.
  requestAnimationFrame(function () { requestAnimationFrame(function () { document.body.classList.add('is-ready'); }); });
})();
