/* ==========================================================================
   You normally never need to edit this file. Change your content in data.js.
   ========================================================================== */
(() => {
  'use strict';
  const P = window.PROFILE || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // tiny markdown: **bold** and [text](url)
  const md = s => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  const has = a => Array.isArray(a) && a.length > 0;

  const ICON = {
    github: '<path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>',
    linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
    mail: '<path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>',
    scholar: '<path d="M22 10 12 5 2 10l10 5 10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    orcid: '<circle cx="12" cy="12" r="10"/><path d="M8 8v8M12 8h1.5a3.5 3.5 0 0 1 0 8H12z"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    folder: '<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/>',
    ext: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    moon: '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>',
    sun: '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>',
    menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>'
  };
  const svg = (n, cls = 'icon') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const t = P.theme || {};
  if (t.accent1) root.style.setProperty('--a1', t.accent1);
  if (t.accent2) root.style.setProperty('--a2', t.accent2);
  if (t.accent3) root.style.setProperty('--a3', t.accent3);
  const saved = localStorage.getItem('theme');
  const initial = saved || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  const setTheme = m => {
    root.setAttribute('data-theme', m);
    localStorage.setItem('theme', m);
    $('#themeBtn').innerHTML = svg(m === 'dark' ? 'sun' : 'moon');
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', m === 'dark' ? '#070b17' : '#f6f7fc');
  };

  /* ---------- document title ---------- */
  document.title = `${P.name || 'Portfolio'} | Portfolio`;

  /* ---------- nav ---------- */
  const NAV = [
    ['home', 'Home', true], ['about', 'About', has(P.about)], ['journey', 'Journey', has(P.education) || has(P.experience) || has(P.leadership)],
    ['projects', 'Projects', has(P.projects)], ['skills', 'Skills', has(P.skills)],
    ['recognition', 'Recognition', has(P.awards) || has(P.courses) || has(P.publications)], ['contact', 'Contact', true]
  ].filter(x => x[2]);
  $('#brand').innerHTML = `<i>${esc(P.initials || (P.name || 'YN').split(' ').map(w => w[0]).join('').slice(0, 2))}</i><span>${esc(P.name || 'Your Name')}</span>`;
  $('#links').innerHTML = NAV.map(([id, label]) => `<a href="#${id}" data-id="${id}">${label}</a>`).join('');
  $('#burger').innerHTML = svg('menu');
  $('#burger').addEventListener('click', () => {
    const open = $('#links').classList.toggle('open');
    $('#burger').innerHTML = svg(open ? 'close' : 'menu');
    $('#burger').setAttribute('aria-expanded', open);
  });
  $('#links').addEventListener('click', e => { if (e.target.closest('a')) { $('#links').classList.remove('open'); $('#burger').innerHTML = svg('menu'); } });
  setTheme(initial);
  $('#themeBtn').addEventListener('click', () => setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark'));

  /* ---------- socials ---------- */
  const S = P.socials || {};
  const socialsHtml = () => [
    ['github', S.github, 'GitHub'], ['linkedin', S.linkedin, 'LinkedIn'], ['scholar', S.scholar, 'Google Scholar'],
    ['orcid', S.orcid, 'ORCID'], ['mail', P.email ? 'mailto:' + P.email : '', 'Email']
  ].filter(x => x[1]).map(([i, u, l]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${l}" title="${l}">${svg(i)}</a>`).join('');

  /* ---------- hero ---------- */
  const nameParts = (P.name || 'Your Name').split(' ');
  const first = nameParts.shift(); const rest = nameParts.join(' ');
  $('#home').innerHTML = `
    <div class="wrap">
      <div>
        ${P.badge ? `<div class="pill reveal">${esc(P.badge)}</div>` : ''}
        <h1 class="reveal" style="--d:.08s"><small>${esc(P.greeting || "Hi, I'm")}</small><span class="grad-text">${esc(first)}</span> ${esc(rest)}</h1>
        <div class="typed reveal" style="--d:.16s"><span id="typed"></span><span class="caret"></span></div>
        <p class="lead reveal" style="--d:.24s">${md(P.tagline || '')}</p>
        <div class="cta reveal" style="--d:.32s">
          ${has(P.projects) ? `<a class="btn primary" href="#projects">${svg('folder')} View my work</a>` : ''}
          ${P.cv ? `<a class="btn ghost" href="${esc(P.cv)}" target="_blank" rel="noopener">${svg('download')} Download CV</a>` : ''}
        </div>
        <div class="socials reveal" style="--d:.4s">${socialsHtml()}</div>
      </div>
      <div class="portrait reveal" style="--d:.2s">
        <div class="halo"></div><div class="ring"></div>
        <img src="${esc(P.photo || 'assets/photo-placeholder.svg')}" alt="Portrait of ${esc(P.name)}" onerror="this.onerror=null;this.src='assets/photo-placeholder.svg'">
        ${(P.stats || []).slice(0, 3).map((s, i) => `<div class="chip-float c${i + 1}"><em>${esc(s.value)}${esc(s.suffix || '')}</em> ${esc(s.label)}</div>`).join('')}
      </div>
    </div>
    <div class="scroll-hint" aria-hidden="true"></div>`;

  /* typing effect */
  (() => {
    const roles = has(P.roles) ? P.roles : [''];
    const el = $('#typed'); let r = 0, c = 0, del = false;
    if (reduceMotion) { el.textContent = roles[0]; return; }
    const tick = () => {
      const word = roles[r];
      el.textContent = word.slice(0, c);
      if (!del && c === word.length) { del = true; return setTimeout(tick, 1700); }
      if (del && c === 0) { del = false; r = (r + 1) % roles.length; return setTimeout(tick, 350); }
      c += del ? -1 : 1;
      setTimeout(tick, del ? 28 : 62);
    };
    tick();
  })();

  /* ---------- marquee ---------- */
  if (has(P.keywords)) {
    const row = P.keywords.map(k => `<span>${esc(k)}</span>`).join('');
    $('#marquee').innerHTML = `<div class="track">${row}${row}</div>`;
  } else { $('#marquee').remove(); }

  /* ---------- section wrapper ---------- */
  const sec = (id, kicker, title, inner, extra = '') =>
    $(`#${id}`).innerHTML = `<div class="wrap"><div class="kicker reveal">${kicker}</div><h2 class="title reveal" style="--d:.06s">${title}</h2>${inner}${extra}</div>`;

  /* ---------- about ---------- */
  if (has(P.about)) {
    const stats = has(P.stats) ? `<div class="stats">${P.stats.map((s, i) => `<div class="card stat reveal tilt" style="--d:${i * .08}s"><b data-count="${Number(s.value) || 0}" data-suffix="${esc(s.suffix || '')}">0</b><span>${esc(s.label)}</span></div>`).join('')}</div>` : '';
    sec('about', 'About me', 'A bit about <span class="grad-text">me</span>',
      `<div class="about-grid"><div class="about-text reveal">${P.about.map(p => `<p>${md(p)}</p>`).join('')}</div>
       <div class="about-cards">${(P.aboutCards || []).map((c, i) => `<div class="card reveal tilt" style="--d:${i * .1}s"><h4>${esc(c.title)}</h4><p>${md(c.text)}</p></div>`).join('')}</div></div>`, stats);
  } else { $('#about').remove(); }

  /* ---------- tabs helper ---------- */
  const timeline = list => has(list)
    ? `<div class="timeline">${list.map((e, i) => `<div class="t-item reveal" style="--d:${i * .08}s"><div class="t-date">${esc(e.date)}<small>${esc(e.place || '')}</small></div>
        <div class="card t-body tilt"><h3>${esc(e.title)}</h3>${e.org ? `<div class="org">${esc(e.org)}</div>` : ''}${e.text ? `<p>${md(e.text)}</p>` : ''}</div></div>`).join('')}</div>`
    : '<div class="empty">Nothing here yet.</div>';
  const tabs = (id, defs) => {
    const live = defs.filter(d => has(d.data));
    const bar = `<div class="tabs reveal">${live.map((d, i) => `<button class="tab ${i ? '' : 'active'}" data-tab="${id}-${d.key}">${d.label}</button>`).join('')}</div>`;
    const panels = live.map((d, i) => `<div class="panel ${i ? '' : 'active'}" id="${id}-${d.key}">${d.render(d.data)}</div>`).join('');
    return bar + panels;
  };

  /* ---------- journey ---------- */
  if (NAV.find(n => n[0] === 'journey')) {
    sec('journey', 'My journey', 'Education, <span class="grad-text">experience</span> &amp; leadership',
      tabs('j', [
        { key: 'edu', label: 'Education', data: P.education, render: timeline },
        { key: 'exp', label: 'Experience', data: P.experience, render: timeline },
        { key: 'lead', label: 'Leadership', data: P.leadership, render: timeline }
      ]));
  } else { $('#journey').remove(); }

  /* ---------- projects ---------- */
  if (has(P.projects)) {
    const hues = [[250, 190], [330, 260], [190, 150], [20, 340], [160, 220], [280, 330]];
    const thumb = (p, i) => {
      const [a, b] = hues[i % hues.length];
      const ini = p.title.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();
      return `<div class="thumb" style="--g:linear-gradient(135deg,hsl(${a} 80% 55%),hsl(${b} 85% 50%))"><span>${esc(ini)}</span></div>`;
    };
    const link = (u, label, icon) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${svg(icon)} ${label}</a>` : '';
    const filters = has(P.projectFilters) ? `<div class="filters reveal">${P.projectFilters.map((f, i) => `<button class="filter ${i ? '' : 'active'}" data-f="${esc(f)}">${esc(f)}</button>`).join('')}</div>` : '';
    sec('projects', 'Selected work', 'Things I have <span class="grad-text">built</span>',
      filters + `<div class="projects">${P.projects.map((p, i) => `
        <article class="card project reveal tilt" data-cat="${esc(p.category || '')}" style="--d:${(i % 3) * .08}s">${p.image ? `<div class="thumb"><img src="${esc(p.image)}" alt="" style="width:100%;height:100%;object-fit:cover"></div>` : thumb(p, i)}
          <div class="p-body"><h3>${esc(p.title)}</h3><p>${md(p.desc)}</p>
            <div class="tags">${(p.tags || []).map(x => `<span class="tag">${esc(x)}</span>`).join('')}</div>
            <div class="p-links">${link(p.links?.github, 'Code', 'github')}${link(p.links?.demo, 'Live demo', 'ext')}${link(p.links?.report, 'Report', 'ext')}</div></div></article>`).join('')}</div>`);
    $$('.filter').forEach(b => b.addEventListener('click', () => {
      $$('.filter').forEach(x => x.classList.toggle('active', x === b));
      const f = b.dataset.f;
      $$('.project').forEach(c => c.classList.toggle('hide', f !== 'All' && c.dataset.cat !== f));
    }));
  } else { $('#projects').remove(); }

  /* ---------- skills ---------- */
  if (has(P.skills)) {
    sec('skills', 'Toolbox', 'Skills &amp; <span class="grad-text">tools</span>',
      `<div class="skills-grid">${P.skills.map((g, i) => `<div class="card skill-group reveal tilt" style="--d:${i * .1}s"><h3>${esc(g.title)}</h3>
        ${(g.items || []).map(it => `<div class="bar"><div class="row"><span>${esc(it.name)}</span><em>${Number(it.level) || 0}%</em></div><div class="track"><span class="fill" data-w="${Number(it.level) || 0}"></span></div></div>`).join('')}</div>`).join('')}</div>`);
  } else { $('#skills').remove(); }

  /* ---------- recognition ---------- */
  if (NAV.find(n => n[0] === 'recognition')) {
    sec('recognition', 'Recognition & learning', 'Awards, courses &amp; <span class="grad-text">publications</span>',
      tabs('r', [
        { key: 'aw', label: 'Awards', data: P.awards, render: l => `<div class="awards">${l.map((a, i) => `<div class="card award reveal tilt" style="--d:${(i % 3) * .08}s"><div class="yr">${esc(a.year)}</div><h3>${esc(a.title)}</h3><div class="by">${esc(a.issuer || '')}</div><p>${md(a.text || '')}</p></div>`).join('')}</div>` },
        { key: 'co', label: 'Courses', data: P.courses, render: l => `<div class="rows">${l.map(c => `<a class="row-link reveal" href="${esc(c.link || '#')}" target="_blank" rel="noopener"><div><h3>${esc(c.title)}</h3><p>${esc(c.provider || '')}${c.year ? ' · ' + esc(c.year) : ''}</p></div>${svg('ext')}</a>`).join('')}</div>` },
        { key: 'pu', label: 'Publications & talks', data: P.publications, render: l => `<div class="rows">${l.map(c => `<a class="row-link reveal" href="${esc(c.link || '#')}" target="_blank" rel="noopener"><div><h3>${esc(c.title)}</h3><p>${esc(c.type || '')}${c.venue ? ' · ' + esc(c.venue) : ''}${c.year ? ' · ' + esc(c.year) : ''}</p></div>${svg('ext')}</a>`).join('')}</div>` }
      ]));
  } else { $('#recognition').remove(); }

  /* ---------- contact + footer ---------- */
  $('#contact').innerHTML = `<div class="wrap"><div class="card contact-card reveal">
      <div class="kicker" style="justify-content:center">Get in touch</div>
      <h2>Let's build something <span class="grad-text">great</span> together</h2>
      <p>I am open to graduate study, research collaborations, internships and interesting problems. The fastest way to reach me is email.</p>
      <div class="cta">${P.email ? `<a class="btn primary" href="mailto:${esc(P.email)}">${svg('mail')} ${esc(P.email)}</a>` : ''}${P.cv ? `<a class="btn ghost" href="${esc(P.cv)}" target="_blank" rel="noopener">${svg('download')} Download CV</a>` : ''}</div>
      <div class="socials">${socialsHtml()}</div>
      ${P.location ? `<div class="loc">${svg('pin')} ${esc(P.location)}</div>` : ''}
    </div></div>`;
  $('#footer').innerHTML = `<div class="socials">${socialsHtml()}</div><div>&copy; ${new Date().getFullYear()} ${esc(P.name || '')}. All rights reserved.</div>`;

  /* ---------- tab switching ---------- */
  document.addEventListener('click', e => {
    const b = e.target.closest('.tab'); if (!b) return;
    const group = b.closest('.wrap');
    $$('.tab', group).forEach(x => x.classList.toggle('active', x === b));
    $$('.panel', group).forEach(p => p.classList.toggle('active', p.id === b.dataset.tab));
    $$('.panel.active .reveal', group).forEach(r => r.classList.add('in'));
  });

  /* ---------- decorative rings ---------- */
  (() => {
    const g = $('#rings'); let h = `<defs><linearGradient id="rg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--a1)"/><stop offset=".5" stop-color="var(--a2)"/><stop offset="1" stop-color="var(--a3)"/></linearGradient></defs>`;
    for (let i = 1; i <= 26; i++) {
      const r = i * 14.5;
      h += `<circle r="${r}" fill="none" stroke="url(#rg)" stroke-width="${i % 5 === 0 ? 1.6 : .8}" stroke-dasharray="${i % 2 ? '2 7' : '1 4'}" opacity="${(.9 - i * .025).toFixed(2)}"/>`;
    }
    g.innerHTML = h;
  })();

  /* ---------- reveal, counters, skill bars, active nav, progress ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    $$('[data-count]', e.target).forEach(countUp);
    $$('.fill', e.target).forEach(f => f.style.width = f.dataset.w + '%');
  }), { threshold: .12 });
  const observeAll = () => $$('.reveal').forEach(r => io.observe(r));
  observeAll();

  function countUp(el) {
    if (el.dataset.done) return; el.dataset.done = 1;
    const end = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now(), dur = 1500;
    if (reduceMotion) { el.textContent = end + suf; return; }
    const step = now => { const k = Math.min(1, (now - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - k, 3))); el.textContent = v + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }
  // counters sit inside .stat cards, which are .reveal, so they start when visible

  const secs = NAV.map(n => $('#' + n[0])).filter(Boolean);
  const links = $$('#links a');
  const onScroll = () => {
    const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    $('#progress').style.width = (h > 0 ? y / h * 100 : 0) + '%';
    $('#toTop').classList.toggle('show', y > 700);
    let cur = secs[0]?.id;
    secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * .4) cur = s.id; });
    links.forEach(a => a.classList.toggle('active', a.dataset.id === cur));
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  $('#toTop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- cursor glow + 3D tilt (mouse devices only) ---------- */
  const fine = window.matchMedia('(pointer: fine)').matches;
  if (fine && !reduceMotion) {
    const glow = $('#glow');
    addEventListener('mousemove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; glow.classList.add('on'); });
    document.addEventListener('mousemove', e => {
      const c = e.target.closest?.('.tilt'); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-3px)`;
    });
    document.addEventListener('mouseout', e => { const c = e.target.closest?.('.tilt'); if (c && !c.contains(e.relatedTarget)) c.style.transform = ''; });
  }

  /* ---------- interactive particle network ---------- */
  (() => {
    const cv = $('#net'), ctx = cv.getContext('2d'); let W, H, pts = [], dpr = Math.min(devicePixelRatio || 1, 2);
    const mouse = { x: -9999, y: -9999 };
    const resize = () => {
      W = innerWidth; H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(110, Math.floor(W * H / 15000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6 }));
    };
    resize(); addEventListener('resize', resize);
    addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });
    addEventListener('mouseout', () => { mouse.x = mouse.y = -9999; });
    const col = () => getComputedStyle(root).getPropertyValue('--a2').trim() || '#06b6d4';
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const dark = root.getAttribute('data-theme') === 'dark', base = dark ? '255,255,255' : '70,80,140', link = 140;
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 130) { p.x += dx / d * 1.4; p.y += dy / d * 1.4; }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fillStyle = `rgba(${base},${dark ? .55 : .5})`; ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const a = pts[i], b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < link) { ctx.strokeStyle = `rgba(${base},${(1 - d / link) * (dark ? .22 : .2)})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
      }
      // lines from the cursor to nearby particles in the accent colour
      ctx.strokeStyle = col(); ctx.lineWidth = 1;
      for (const p of pts) { const d = Math.hypot(p.x - mouse.x, p.y - mouse.y); if (d < 170) { ctx.globalAlpha = (1 - d / 170) * .7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); } }
      ctx.globalAlpha = 1;
      if (!reduceMotion) requestAnimationFrame(draw);
    };
    document.addEventListener('visibilitychange', () => { if (!document.hidden && !reduceMotion) requestAnimationFrame(draw); });
    draw();
  })();
})();
