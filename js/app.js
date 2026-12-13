{
  const S = window.SITE, U = window.UI;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = 'ru', world = 'all';
  try { lang = localStorage.getItem('jokha-lang') || (navigator.language || '').slice(0, 2); } catch (e) {}
  if (!U[lang]) lang = 'ru';

  const tx = (v) => (v == null ? '' : typeof v === 'string' ? v : v[lang] || v.en || v.ru);
  const W = Object.fromEntries(S.worlds.map((w) => [w.id, w]));
  const bySlug = Object.fromEntries(S.projects.map((p) => [p.slug, p]));
  const featured = S.projects.filter((p) => p.featured);
  const color = (p) => W[p.worlds[0]].color;

  /* generative girih cover, seeded by slug */
  function rng(seed) { let h = 2166136261; for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => ((h = Math.imul(h ^ (h >>> 15), 2246822507) ^ Math.imul(h ^ (h >>> 13), 3266489909)) >>> 0) / 4294967296; }
  function star(cx, cy, r, rot) {
    const pts = []; for (let k = 0; k < 16; k++) { const a = rot + Math.PI * k / 8, rr = k % 2 ? r * 0.62 : r; pts.push((cx + rr * Math.cos(a)).toFixed(1) + ',' + (cy + rr * Math.sin(a)).toFixed(1)); }
    return pts.join(' ');
  }
  function cover(p, w = 1200, h = 900) {
    const r = rng(p.slug), c = color(p), alt = ['#3D6BFF', '#2EC4B6', '#E8B04B', '#F3EEE4'];
    const step = 120 + Math.floor(r() * 60), off = r() * step;
    let g = '';
    for (let y = -step; y < h + step; y += step) for (let x = -step; x < w + step; x += step) {
      const sx = x + off + ((y / step) % 2 ? step / 2 : 0), rr = step * (0.18 + r() * 0.28), k = r();
      if (k < 0.55) g += `<polygon points="${star(sx, y, rr, r())}" fill="none" stroke="${c}" stroke-opacity=".55" stroke-width="2"/>`;
      else if (k < 0.85) g += `<polygon points="${star(sx, y, rr, 0)}" fill="${alt[Math.floor(r() * 4)]}" fill-opacity=".85"/>`;
      else g += `<circle cx="${sx}" cy="${y}" r="${rr * 0.3}" fill="${c}"/>`;
    }
    const bx = w * (0.55 + r() * 0.3), by = h * (0.35 + r() * 0.3), br = Math.min(w, h) * 0.42;
    return `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="${w}" height="${h}" fill="#14121B"/>${g}<polygon points="${star(bx, by, br, 0.2)}" fill="${c}"/><polygon points="${star(bx, by, br * 0.55, 0.6)}" fill="#0B0A0F"/><circle cx="${bx}" cy="${by}" r="${br * 0.14}" fill="${c}"/></svg>`;
  }

  /* static text */
  function texts() {
    const t = U[lang]; document.documentElement.lang = lang;
    $$('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
    $$('.langs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $('#role').textContent = tx(S.person.role);
    $('#manTr').textContent = t.manifestoTr; $('#manHint').textContent = t.hover;
    $('#now').textContent = tx(S.person.now);
    $('#aboutText').textContent = t.aboutText;
    $('#skills').innerHTML = t.skills.map((s) => `<li>${esc(s)}</li>`).join('');
    $('#finaleTr').textContent = t.finaleTr; $('#finaleNote').textContent = t.finaleNote;
    $('#cta').textContent = t.cta;
    $('#contacts').innerHTML = S.person.contacts.length
      ? S.person.contacts.map((c) => `<li><a href="${esc(c.url)}" data-hover>${esc(c.label)}</a></li>`).join('')
      : `<li>${esc(t.contactsSoon)}</li>`;
    $('#copy').textContent = `© ${new Date().getFullYear()} ${tx(S.person.full)} · ${t.langs}`;
    const items = S.worlds.map((w) => `<span>${w.name} ✦</span>`).join('');
    $('#band').innerHTML = items + items + items + items;
    $('#menuWorlds').innerHTML = S.worlds.map((w) => `<li><a href="#work" data-world="${w.id}" style="--w:${w.color}">${w.name}<span>${esc(tx(w.sub))}</span></a></li>`).join('');
    renderWork();
  }

  function renderWork() {
    const t = U[lang];
    $('#worlds').innerHTML = [{ id: 'all', name: t.all, color: '#F3EEE4' }, ...S.worlds].map((w) =>
      `<button type="button" role="tab" aria-selected="${world === w.id}" data-world="${w.id}" style="--w:${w.color}" data-hover><i></i>${esc(w.name)}</button>`).join('');
    const list = featured.filter((p) => world === 'all' || p.worlds.includes(world));
    $('#cards').innerHTML = list.map((p, i) => `<a class="card rv${i === 0 ? ' wide' : ''}" href="#${p.slug}" style="--w:${color(p)}" data-hover>
      <div class="cov">${cover(p, i === 0 ? 1400 : 1200, i === 0 ? 600 : 900)}</div>
      <div class="txt"><div class="meta"><b>${p.worlds.map((w) => W[w].name).join(' · ')}</b><span>${esc(tx(p.status))}</span></div>
      <h3>${esc(tx(p.title))}</h3><p>${esc(tx(p.short))}</p></div></a>`).join('');
    const all = S.projects.filter((p) => world === 'all' || p.worlds.includes(world));
    $('#index').innerHTML = all.map((p) => {
      const inner = `<strong>${esc(tx(p.title))}</strong><em>${p.worlds.map((w) => W[w].name).join(' · ')}</em><span>${esc(tx(p.short))}</span>`;
      return `<li style="--w:${color(p)}">${p.featured ? `<a href="#${p.slug}" data-hover>${inner}</a>` : `<div>${inner}</div>`}</li>`;
    }).join('');
    reveal();
  }

  /* case page */
  function renderCase(p) {
    const t = U[lang], c = color(p), i = featured.indexOf(p), nx = featured[(i + 1) % featured.length];
    document.documentElement.style.setProperty('--acc', c);
    const scenes = [['task', p.task], ['idea', p.idea], ['result', p.result]].filter((s) => s[1]);
    const facts = p.facts ? tx(p.facts) : [];
    const rel = p.related && bySlug[p.related];
    $('#case').innerHTML = `<div class="wrap" style="--w:${c}">
      <div class="c-top"><a href="#work" data-hover>← ${esc(t.back)}</a>${p.worlds.map((w) => `<span class="chip" style="--w:${W[w].color}"><i></i>${W[w].name}</span>`).join('')}${p.status ? `<span>${esc(tx(p.status))}</span>` : ''}</div>
      <h1 class="c-title rv">${esc(tx(p.title))}</h1>
      <p class="c-lead rv">${esc(tx(p.short))}</p>
      <div class="c-cover rv">${cover(p, 1600, 686)}</div>
      <div class="scenes">${scenes.map((s, k) => `<div class="scene rv"><small>${esc(t.scene)} ${k + 1}</small><h3>${esc(t[s[0]])}</h3><p>${esc(tx(s[1]))}</p></div>`).join('')}</div>
      <div class="c-row">
        ${facts.length ? `<div class="rv"><h2>${esc(t.facts)}</h2><ul class="facts">${facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
        <div class="rv">${p.tools ? `<h2>${esc(t.tools)}</h2><ul class="tools">${p.tools.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${rel ? `<a class="rel" href="#${rel.slug}" data-hover><small>${esc(t.related)}</small><strong>${esc(tx(rel.title))}</strong></a>` : ''}</div>
      </div></div>
      <a class="next" href="#${nx.slug}" style="--w:${color(nx)}" data-hover><small>${esc(t.next)}</small><strong>${esc(tx(nx.title))}</strong></a>`;
    document.title = `${tx(p.title)} — Jokha`;
    reveal();
  }

  /* routing on plain #name */
  let view = 'home', first = true;
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = bySlug[id] && bySlug[id].featured ? bySlug[id] : null;
    const next = p ? 'case' : 'home';
    const apply = () => {
      closeMenu();
      if (p) { renderCase(p); $('#home').hidden = true; $('#case').hidden = false; Hero.pause(); window.scrollTo(0, 0); }
      else {
        document.documentElement.style.setProperty('--acc', '#E8B04B'); document.title = 'Jokha — Creative Strategist & Storyteller';
        $('#case').hidden = true; $('#home').hidden = false; Hero.resume();
        const el = id && document.getElementById(id); if (el) el.scrollIntoView({ behavior: first || view !== 'home' ? 'auto' : 'smooth' }); else if (view !== 'home') window.scrollTo(0, 0);
      }
      view = next;
    };
    if (first || reduced || (view === 'home' && next === 'home')) { apply(); first = false; return; }
    const cur = $('#curtain'); cur.className = 'in';
    setTimeout(() => { apply(); cur.className = 'out'; setTimeout(() => { cur.className = ''; }, 600); }, 560);
  }

  /* menu */
  const menu = $('#menu'), btn = $('#menuBtn');
  function openMenu() { menu.hidden = false; requestAnimationFrame(() => menu.classList.add('open')); btn.setAttribute('aria-expanded', 'true'); btn.firstElementChild.textContent = U[lang].close; }
  function closeMenu() { if (menu.hidden) return; menu.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); btn.firstElementChild.textContent = U[lang].menu; setTimeout(() => { if (!menu.classList.contains('open')) menu.hidden = true; }, 800); }
  btn.addEventListener('click', () => (menu.hidden ? openMenu() : closeMenu()));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a'); if (!a) return;
    if (a.dataset.world) { world = a.dataset.world; renderWork(); }
    if (a.getAttribute('href') === location.hash) { e.preventDefault(); closeMenu(); const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  });

  /* world filter + language */
  document.addEventListener('click', (e) => {
    const w = e.target.closest('#worlds [data-world]'); if (w) { world = w.dataset.world; renderWork(); }
    const l = e.target.closest('[data-lang]');
    if (l) { lang = l.dataset.lang; try { localStorage.setItem('jokha-lang', lang); } catch (err) {} texts(); if (view === 'case') route(); }
  });

  /* reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  function reveal() { $$('.rv:not(.on)').forEach((el) => io.observe(el)); }

  /* custom cursor + magnetic buttons */
  if (matchMedia('(pointer: fine)').matches && !reduced) {
    const cur = $('#cursor'), dot = cur.firstElementChild, ring = cur.lastElementChild;
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    document.body.classList.add('cur');
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
    document.addEventListener('pointerover', (e) => cur.classList.toggle('big', !!e.target.closest('[data-hover],a,button')));
    (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
    $$('.mag').forEach((m) => {
      m.addEventListener('pointermove', (e) => { const r = m.getBoundingClientRect(); m.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.35}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`; });
      m.addEventListener('pointerleave', () => { m.style.transition = 'transform .5s cubic-bezier(.2,.8,.2,1)'; m.style.transform = ''; setTimeout(() => { m.style.transition = ''; }, 500); });
    });
  }

  /* hero */
  function heroSize() { const h = $('.hero'); let fs = Math.min(h.clientWidth * (h.clientWidth < 700 ? 0.26 : 0.2), h.clientHeight * 0.42); fs = Math.min(fs, h.clientWidth * 0.92 / 4.3); h.style.setProperty("--nh", fs * 0.92 + "px"); }
  heroSize(); addEventListener('resize', heroSize);
  const startHero = () => { if (!Hero.start($('#kod'))) document.body.classList.add('no-gl'); };
  (document.fonts && document.fonts.load ? document.fonts.load('800 100px Unbounded').catch(() => {}) : Promise.resolve()).then(startHero);

  texts();
  addEventListener('hashchange', route);
  route();
}
