(function () {
  'use strict';

  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- Mobile menu ---------- */
  var header = $('#site-header');
  var menuBtn = $('#menu-btn');
  if (header && menuBtn) {
    menuBtn.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    $$('#primary-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && header.classList.contains('is-open')) {
        header.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        menuBtn.focus();
      }
    });
  }

  /* ---------- Spine: scroll progress and active section ---------- */
  var spine = $('#spine');
  if (spine) {
    var links = $$('a', spine);
    var sections = links.map(function (a) { return document.getElementById(a.dataset.section); });
    var ticking = false;

    var update = function () {
      ticking = false;
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      spine.style.setProperty('--p', p.toFixed(4));

      var probe = window.innerHeight * 0.35;
      var activeIndex = 0;
      sections.forEach(function (s, i) {
        if (s && s.getBoundingClientRect().top <= probe) activeIndex = i;
      });
      if (max > 0 && window.scrollY >= max - 4) activeIndex = sections.length - 1;
      links.forEach(function (a, i) {
        a.classList.toggle('is-active', i === activeIndex);
        a.classList.toggle('is-passed', i < activeIndex);
        if (i === activeIndex) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    };
    var onScroll = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    update();
  }

  /* ---------- Configurator ---------- */
  var svg = $('#cfg-svg');
  if (svg) {
    var FINISHES = {
      ash:      { name: 'Ash',          board: '#c9b99a', back: '#a89a7e', mult: 1 },
      walnut:   { name: 'Walnut',       board: '#7a4f33', back: '#5e3b25', mult: 1.18 },
      graphite: { name: 'Graphite',     board: '#3b4a52', back: '#2a363c', mult: 1.08 },
      teal:     { name: 'Teal lacquer', board: '#0fb5ba', back: '#0a8a8f', mult: 1.25 }
    };

    var state = { width: 140, shelves: 4, finish: 'ash' };
    var shown = { width: state.width };
    var widthInput = $('#cfg-width');
    var widthOut = $('#cfg-width-out');
    var finishOut = $('#cfg-finish-out');
    var priceEl = $('#cfg-price');
    var summaryEl = $('#cfg-summary');
    var addBtn = $('#cfg-add');
    var statusEl = $('#cfg-status');

    var NS = 'http://www.w3.org/2000/svg';
    var FLOOR = 292, TOP = 46, H = 226, T = 9;

    function price() {
      var f = FINISHES[state.finish];
      var raw = (120 + state.width * 1.6 + state.shelves * 22) * f.mult;
      return Math.round(raw / 5) * 5;
    }

    function draw() {
      var f = FINISHES[state.finish];
      var w = shown.width;
      var W = 100 + (w - 80) / 120 * 190;
      var x0 = 200 - W / 2;
      var x1 = x0 + W;
      var bottom = TOP + H;
      var innerTop = TOP + T;
      var innerH = H - 2 * T;
      var out = '';

      out += '<line x1="30" y1="' + FLOOR + '" x2="370" y2="' + FLOOR + '" stroke="#15303a" stroke-width="1"/>';
      // legs
      out += '<rect x="' + (x0 + 14) + '" y="' + bottom + '" width="7" height="' + (FLOOR - bottom) + '" rx="1.5" fill="#1c2a31"/>';
      out += '<rect x="' + (x1 - 21) + '" y="' + bottom + '" width="7" height="' + (FLOOR - bottom) + '" rx="1.5" fill="#1c2a31"/>';
      // back panel
      out += '<rect x="' + (x0 + T) + '" y="' + innerTop + '" width="' + (W - 2 * T) + '" height="' + innerH + '" fill="' + f.back + '"/>';
      // inner shelves
      for (var i = 1; i <= state.shelves; i++) {
        var y = innerTop + innerH * i / (state.shelves + 1) - T / 2;
        out += '<rect x="' + (x0 + T) + '" y="' + y.toFixed(1) + '" width="' + (W - 2 * T) + '" height="' + T + '" fill="' + f.board + '" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
      }
      // frame: top, bottom, sides
      out += '<rect x="' + x0 + '" y="' + TOP + '" width="' + W + '" height="' + T + '" fill="' + f.board + '" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
      out += '<rect x="' + x0 + '" y="' + (bottom - T) + '" width="' + W + '" height="' + T + '" fill="' + f.board + '" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
      out += '<rect x="' + x0 + '" y="' + TOP + '" width="' + T + '" height="' + H + '" fill="' + f.board + '" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
      out += '<rect x="' + (x1 - T) + '" y="' + TOP + '" width="' + T + '" height="' + H + '" fill="' + f.board + '" stroke="rgba(0,0,0,.25)" stroke-width="1"/>';
      // circuit nodes at the corners: the brand showing up in the product
      [[x0, TOP], [x1, TOP], [x0, bottom], [x1, bottom]].forEach(function (p) {
        out += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="3.5" fill="#00e6e6"/>';
      });
      // width dimension
      var dy = FLOOR + 22;
      out += '<path d="M' + x0 + ' ' + (dy - 4) + ' V' + (dy + 4) + ' M' + x1 + ' ' + (dy - 4) + ' V' + (dy + 4) + ' M' + x0 + ' ' + dy + ' H' + x1 + '" stroke="#5f7a82" stroke-width="1" fill="none"/>';
      out += '<text x="200" y="' + (dy + 17) + '" text-anchor="middle" font-size="12" fill="#8ba3a9" font-family="Hanken Grotesk, system-ui, sans-serif">' + Math.round(w) + ' cm</text>';

      svg.innerHTML = out;
    }

    function tweenTo(target) {
      if (reduceMotion) { shown.width = target; draw(); return; }
      var start = shown.width;
      var t0 = null;
      var dur = 320;
      var token = (tweenTo.token = (tweenTo.token || 0) + 1);
      function step(ts) {
        if (token !== tweenTo.token) return;
        if (t0 === null) t0 = ts;
        var k = Math.min(1, (ts - t0) / dur);
        var e = 1 - Math.pow(1 - k, 3);
        shown.width = start + (target - start) * e;
        draw();
        if (k < 1) window.requestAnimationFrame(step);
      }
      window.requestAnimationFrame(step);
    }

    function refresh() {
      var f = FINISHES[state.finish];
      var p = price();
      widthOut.textContent = state.width + ' cm';
      finishOut.textContent = f.name;
      priceEl.textContent = '$' + p.toLocaleString('en-US');
      summaryEl.textContent = 'Shelving unit, ' + state.width + ' centimetres wide, ' + state.shelves + ' shelves, ' + f.name + ' finish. Total $' + p.toLocaleString('en-US') + '.';
      statusEl.textContent = '';
      addBtn.textContent = 'Add to cart';
    }

    widthInput.addEventListener('input', function () {
      state.width = parseInt(widthInput.value, 10);
      tweenTo(state.width);
      refresh();
    });
    $$('input[name="shelves"]').forEach(function (r) {
      r.addEventListener('change', function () {
        state.shelves = parseInt(r.value, 10);
        draw();
        refresh();
      });
    });
    $$('input[name="finish"]').forEach(function (r) {
      r.addEventListener('change', function () {
        state.finish = r.value;
        draw();
        refresh();
      });
    });
    var resetTimer;
    addBtn.addEventListener('click', function () {
      addBtn.textContent = 'Added';
      statusEl.textContent = 'Demo only. Nothing is charged. This is how we build the real thing.';
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () { addBtn.textContent = 'Add to cart'; }, 1800);
    });

    draw();
    refresh();
  }

  /* ---------- Contact form ---------- */
  var form = $('#contact-form');
  if (form) {
    var statusMsg = $('#form-status');
    var submitBtn = $('#form-submit');
    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    function setStatus(text, isError, withMailLink) {
      statusMsg.textContent = text;
      statusMsg.classList.toggle('is-error', !!isError);
      if (withMailLink) {
        var a = document.createElement('a');
        a.href = 'mailto:info@gridandlogic.com';
        a.textContent = 'info@gridandlogic.com';
        statusMsg.appendChild(document.createTextNode(' '));
        statusMsg.appendChild(a);
        statusMsg.appendChild(document.createTextNode('.'));
      }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var email = form.email.value.trim();
      var project = form.project.value.trim();
      var company = form.company.value;

      [form.name, form.email, form.project].forEach(function (el) { el.removeAttribute('aria-invalid'); });
      if (!name) { form.name.setAttribute('aria-invalid', 'true'); form.name.focus(); return setStatus('Add your name so we know who to reply to.', true); }
      if (!EMAIL.test(email)) { form.email.setAttribute('aria-invalid', 'true'); form.email.focus(); return setStatus('Enter a valid email address, like name@company.com.', true); }
      if (project.length < 10) { form.project.setAttribute('aria-invalid', 'true'); form.project.focus(); return setStatus('Tell us a little more about the project (at least 10 characters).', true); }

      submitBtn.disabled = true;
      setStatus('Sending...', false);

      fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name, email: email, project: project, company: company })
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) { return { ok: res.ok && data.ok !== false, data: data }; });
        })
        .then(function (r) {
          if (r.ok) {
            form.reset();
            setStatus('Sent. We will reply to ' + email + '.', false);
          } else {
            setStatus('That did not send. Try again, or email', true, true);
          }
        })
        .catch(function () {
          setStatus('That did not send. Check your connection and try again, or email', true, true);
        })
        .then(function () { submitBtn.disabled = false; });
    });
  }
})();
