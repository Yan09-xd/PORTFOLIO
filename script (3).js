(function () {
  'use strict';
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ====== EDIT YOUR PROJECTS HERE ====== */
  var projects = [
    { title: 'TaskFlow', cat: 'web', icon: '✅', colors: ['#6d5dfc', '#22d3ee'],
      desc: 'Real-time team task manager with drag-and-drop boards, comments and notifications.',
      tags: ['React', 'Node.js', 'WebSocket'], live: '#', code: '#' },
    { title: 'FitTrack', cat: 'mobile', icon: '🏃', colors: ['#f97316', '#ec4899'],
      desc: 'Cross-platform fitness app with workout plans, progress charts and offline sync.',
      tags: ['React Native', 'Firebase'], live: '#', code: '#' },
    { title: 'Aurora UI Kit', cat: 'design', icon: '🎨', colors: ['#14b8a6', '#6366f1'],
      desc: 'A themeable, accessible component library with 60+ components and design tokens.',
      tags: ['Figma', 'Storybook', 'TypeScript'], live: '#', code: '#' },
    { title: 'ShopSphere', cat: 'web', icon: '🛒', colors: ['#eab308', '#f43f5e'],
      desc: 'Headless e-commerce storefront with Stripe checkout and sub-second page loads.',
      tags: ['Next.js', 'Stripe', 'PostgreSQL'], live: '#', code: '#' },
    { title: 'Pulse Analytics', cat: 'web', icon: '📊', colors: ['#3b82f6', '#8b5cf6'],
      desc: 'Privacy-friendly analytics dashboard with custom event tracking and live charts.',
      tags: ['Vue', 'Python', 'ClickHouse'], live: '#', code: '#' },
    { title: 'Wanderly', cat: 'mobile', icon: '🧭', colors: ['#22c55e', '#06b6d4'],
      desc: 'Travel planning app that builds itineraries from your interests and budget.',
      tags: ['Flutter', 'Maps API'], live: '#', code: '#' }
  ];

  /* Year */
  $('#year').textContent = new Date().getFullYear();

  /* Theme */
  var root = document.documentElement;
  $('#themeBtn').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    drawInit();
  });
  if (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: light)').matches) {
    root.setAttribute('data-theme', 'light');
  }

  /* Mobile menu */
  var burger = $('#burger'), menu = $('#menu');
  function closeMenu() { menu.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    burger.setAttribute('aria-expanded', String(open));
  });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', closeMenu); });

  /* Scroll: progress bar, nav state, back-to-top */
  var nav = $('#nav'), prog = $('#progress'), toTop = $('#toTop');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    prog.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    nav.classList.toggle('scrolled', y > 20);
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

  /* Active nav link */
  var links = $$('#menu a');
  var secObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        links.forEach(function (l) { l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id); });
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(function (l) { var s = $(l.getAttribute('href')); if (s) secObs.observe(s); });

  /* Reveal on scroll (with stagger) + skill bars + counters */
  $$('.reveal').forEach(function (el, i) { el.style.setProperty('--d', (i % 4) * 0.08 + 's'); });
  function countUp(el) {
    var target = +el.getAttribute('data-count'), start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    reduce ? (el.textContent = target) : requestAnimationFrame(step);
  }
  var revObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var el = e.target; el.classList.add('in'); revObs.unobserve(el);
      if (el.classList.contains('skill')) $('i', el).style.width = el.getAttribute('data-level') + '%';
      $$('[data-count]', el).forEach(countUp);
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(function (el) { revObs.observe(el); });

  /* Typing effect */
  var words = ['modern web apps.', 'fast, accessible UIs.', 'scalable APIs.', 'products people love.'];
  var tEl = $('#typed'), wi = 0, ci = 0, del = false;
  function type() {
    var w = words[wi];
    tEl.textContent = w.slice(0, ci);
    if (!del && ci === w.length) { del = true; return setTimeout(type, 1600); }
    if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
    ci += del ? -1 : 1;
    setTimeout(type, del ? 35 : 75);
  }
  if (reduce) tEl.textContent = words[0]; else type();

  /* Projects */
  var cards = $('#cards');
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function render(filter) {
    cards.innerHTML = projects.filter(function (p) { return filter === 'all' || p.cat === filter; }).map(function (p, i) {
      return '<article class="card" style="animation-delay:' + i * 0.06 + 's">' +
        '<div class="thumb" style="background:linear-gradient(135deg,' + p.colors[0] + ',' + p.colors[1] + ')"><span aria-hidden="true">' + p.icon + '</span></div>' +
        '<div class="card-body"><h3>' + esc(p.title) + '</h3><p>' + esc(p.desc) + '</p>' +
        '<div class="tags">' + p.tags.map(function (t) { return '<span>' + esc(t) + '</span>'; }).join('') + '</div>' +
        '<div class="links"><a href="' + esc(p.live) + '" target="_blank" rel="noopener">Live demo ↗</a><a href="' + esc(p.code) + '" target="_blank" rel="noopener">Source ↗</a></div></div></article>';
    }).join('');
  }
  render('all');
  $$('.filters .chip').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.filters .chip').forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active'); render(b.getAttribute('data-filter'));
    });
  });
  // subtle 3D tilt on cards (pointer devices only)
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    cards.addEventListener('mousemove', function (e) {
      var c = e.target.closest('.card'); if (!c) return;
      var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = 'translateY(-6px) perspective(800px) rotateX(' + (-y * 5) + 'deg) rotateY(' + (x * 5) + 'deg)';
    });
    cards.addEventListener('mouseout', function (e) { var c = e.target.closest('.card'); if (c) c.style.transform = ''; });
  }

  /* Testimonial slider */
  var slides = $$('.slide'), dotsBox = $('#dots'), si = 0, timer;
  slides.forEach(function (_, i) {
    var d = document.createElement('button'); d.setAttribute('aria-label', 'Show testimonial ' + (i + 1));
    d.addEventListener('click', function () { go(i); auto(); }); dotsBox.appendChild(d);
  });
  function go(i) {
    si = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) { s.classList.toggle('active', k === si); });
    $$('button', dotsBox).forEach(function (d, k) { d.classList.toggle('active', k === si); });
  }
  function auto() { clearInterval(timer); if (!reduce) timer = setInterval(function () { go(si + 1); }, 6000); }
  go(0); auto();

  /* Contact form */
  var form = $('#form'), status = $('#status');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = true;
    $$('input[required], textarea[required]', form).forEach(function (f) {
      var bad = !f.value.trim() || (f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
      f.classList.toggle('invalid', bad); if (bad) ok = false;
    });
    status.className = 'status';
    if (!ok) { status.textContent = 'Please fill in all fields with valid details.'; status.classList.add('err'); return; }
    if (/YOUR_FORM_ID/.test(form.action)) {
      // Fallback: open the visitor's email app (change the address!)
      var d = new FormData(form);
      location.href = 'mailto:hello@example.com?subject=' + encodeURIComponent('Portfolio message from ' + d.get('name')) +
        '&body=' + encodeURIComponent(d.get('message') + '\n\n' + d.get('email'));
      return;
    }
    status.textContent = 'Sending…';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) {
        if (!r.ok) throw new Error();
        form.reset(); status.textContent = 'Thanks! Your message has been sent.'; status.classList.add('ok');
      })
      .catch(function () { status.textContent = 'Something went wrong. Please email me directly.'; status.classList.add('err'); });
  });

  /* Hero background: interactive particle network */
  var cv = $('#bg'), ctx = cv.getContext('2d'), pts = [], W, H, mouse = { x: -999, y: -999 }, raf;
  function color() { return getComputedStyle(root).getPropertyValue('--accent').trim() || '#6d5dfc'; }
  function drawInit() {
    W = cv.width = cv.offsetWidth; H = cv.height = cv.offsetHeight;
    var n = Math.min(90, Math.floor(W * H / 14000));
    pts = []; for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .5, vy: (Math.random() - .5) * .5 });
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    var c = color(); ctx.fillStyle = c; ctx.strokeStyle = c;
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      ctx.globalAlpha = .7; ctx.beginPath(); ctx.arc(p.x, p.y, 1.8, 0, 6.283); ctx.fill();
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
        if (d < 14000) { ctx.globalAlpha = (1 - d / 14000) * .28; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
      }
      var mx = p.x - mouse.x, my = p.y - mouse.y, md = mx * mx + my * my;
      if (md < 20000) { ctx.globalAlpha = (1 - md / 20000) * .6; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
    }
    raf = requestAnimationFrame(frame);
  }
  if (!reduce) {
    drawInit(); frame();
    window.addEventListener('resize', drawInit);
    $('#home').addEventListener('mousemove', function (e) { var r = cv.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    $('#home').addEventListener('mouseleave', function () { mouse.x = mouse.y = -999; });
    document.addEventListener('visibilitychange', function () { document.hidden ? cancelAnimationFrame(raf) : frame(); });
  }
})();
