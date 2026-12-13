{
  const S = window.SITE, U = window.UI;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = 'ru', world = 'all';
  try { lang = localStorage.getItem('jokha-lang') || (navigator.language || '').slice(0, 2); } catch (e) {}
  if (!U[lang]) lang = 'ru';

  const tx = (v) => (v == null ? '' : typeof v === 'string' ? v : v[lang] || v.en || v.ru);
  const T = Object.fromEntries(S.tabs.map((w) => [w.id, w]));
  const bySlug = Object.fromEntries(S.projects.map((p) => [p.slug, p]));
  const featured = S.projects.filter((p) => p.featured);
  const color = (p) => T[p.tab].color;
  const tabName = (p) => tx(T[p.tab].name);

  /* case media: gallery, links, files (optional project fields) */
  const mcss = document.createElement('style');
  mcss.textContent = '.gal{margin:96px 0 0}.gal-h{display:flex;justify-content:space-between;align-items:end;gap:16px;margin-bottom:20px}.gal-h h2{margin:0;font-weight:800;font-size:28px}.gal-nav{display:flex;gap:8px}.gal-nav button{width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:none;cursor:pointer;font-size:18px}.gal-nav button:hover{border-color:var(--acc);color:var(--acc)}.gal-s{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;padding-bottom:12px}.gal-s figure{flex:0 0 min(88%,960px);margin:0;scroll-snap-align:start}.gal-s img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;border-radius:6px;background:var(--bg2)}.gal-s figcaption{margin-top:10px;font-size:15px;color:var(--mute)}.gal-s figcaption b{color:var(--acc);font-family:Unbounded,sans-serif;font-weight:500;margin-right:10px}.lnk{list-style:none;margin:0 0 40px;padding:0}.lnk li{border-top:1px solid var(--line)}.lnk a{display:flex;justify-content:space-between;gap:16px;padding:16px 0;text-decoration:none}.lnk a:hover{color:var(--acc)}.lnk small{display:block;color:var(--dim);font-size:13px}';
  document.head.appendChild(mcss);
  /* optional decks[] (several swipeable slide sets) + video styling */
  const vcss = document.createElement('style');
  vcss.textContent = '.c-video{margin:96px 0 0}.c-video+.c-video{margin-top:64px}.c-video h2{margin:0 0 20px;font-weight:800;font-size:28px}.c-video video{display:block;width:100%;max-height:80svh;background:#000;border-radius:6px}.c-video figcaption{margin-top:12px;font-size:15px;color:var(--mute)}.gal-d .gal-s img{aspect-ratio:var(--ar,16/9);object-fit:contain;background:#07060a;max-height:78svh}.gal-d+.gal-d{margin-top:72px}';
  document.head.appendChild(vcss);
  let dl = null;
  if (window.claude && claude.use) claude.use('downloads').then((d) => { dl = d; }).catch(() => {});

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

  /* one framed cover style for every project: its own picture, or a type poster until a photo is added */
  function coverHtml(p) {
    if (p.cover) return `<img src="${esc(tx(p.cover))}" alt="" loading="lazy">`;
    return `<div class="poster" style="--w:${color(p)}"><span>${esc(tx(p.title))}</span><small>${esc(tabName(p))}</small></div>`;
  }

  /* static text */
  function texts() {
    const t = U[lang]; document.documentElement.lang = lang;
    $$('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
    $$('.langs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $('#statement').textContent = tx(S.person.statement);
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
    const items = S.tabs.map((w) => `<span>${esc(tx(w.name))} ✦</span>`).join('');
    $('#band').innerHTML = items + items + items + items;
    $('#menuWorlds').innerHTML = S.tabs.map((w) => `<li><a href="#work" data-world="${w.id}" style="--w:${w.color}">${esc(tx(w.name))}<span>${esc(tx(w.sub))}</span></a></li>`).join('');
    renderWork();
  }

  function renderWork() {
    const t = U[lang];
    $('#worlds').innerHTML = [{ id: 'all', name: t.all, color: '#F3EEE4' }, ...S.tabs].map((w) => {
      const n = (w.id === 'all' ? S.projects : S.projects.filter((p) => p.tab === w.id)).length;
      return `<button type="button" role="tab" aria-selected="${world === w.id}" data-world="${w.id}" style="--w:${w.color}" data-hover><i></i>${esc(tx(w.name))} <small>${n}</small></button>`; }).join('');
    const list = featured.filter((p) => world === 'all' || p.tab === world);
    $('#cards').innerHTML = list.map((p, i) => `<a class="card rv${i === 0 ? ' wide' : ''}" href="#${p.slug}" style="--w:${color(p)};transition-delay:${Math.min(i, 6) * 70}ms" data-hover>
      <div class="cov">${coverHtml(p)}</div>
      <div class="txt"><div class="meta"><b>${esc(tabName(p))}</b><span>${esc(tx(p.status))}</span></div>
      <h3>${esc(tx(p.title))}</h3><p>${esc(tx(p.short))}</p><span class="who-line">${esc(t.roleLine)}</span></div></a>`).join('');
    const all = S.projects.filter((p) => world === 'all' || p.tab === world);
    $('#index').innerHTML = all.map((p) => {
      const inner = `<strong>${esc(tx(p.title))}</strong><em>${esc(tabName(p))}</em><span>${esc(tx(p.short))}</span>`;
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
      <div class="c-top"><a href="#work" data-hover>← ${esc(t.back)}</a><span class="chip" style="--w:${c}"><i></i>${esc(tabName(p))}</span>${p.status ? `<span>${esc(tx(p.status))}</span>` : ''}</div>
      <h1 class="c-title rv">${esc(tx(p.title))}</h1>
      <p class="c-lead rv">${esc(tx(p.short))}</p>
      <p class="who-line rv" style="margin:16px 0 0">${esc(t.roleLine)}</p>
      <div class="c-cover rv">${coverHtml(p)}</div>
      <div class="scenes">${scenes.map((s, k) => `<div class="scene rv"><small>${esc(t.scene)} ${k + 1}</small><h3>${esc(t[s[0]])}</h3><p>${esc(tx(s[1]))}</p></div>`).join('')}</div>
      ${p.gallery ? `<div class="gal rv"><div class="gal-h"><h2>${esc(p.galleryTitle ? tx(p.galleryTitle) : t.frames)}</h2><div class="gal-nav"><button type="button" data-gal="-1" aria-label="${esc(t.prev)}" data-hover>←</button><button type="button" data-gal="1" aria-label="${esc(t.nextImg)}" data-hover>→</button></div></div><div class="gal-s" tabindex="0">${p.gallery.map((g) => `<figure><img src="${esc(tx(g.src))}" alt="${esc(tx(g.cap))}" loading="lazy"><figcaption>${g.n ? `<b>${esc(g.n)}</b>` : ''}${esc(tx(g.cap))}</figcaption></figure>`).join('')}</div></div>` : ''}
      ${p.video && !Array.isArray(p.video) && p.video.src ? `<figure class="c-video rv">${p.video.title ? `<h2>${esc(tx(p.video.title))}</h2>` : ''}<video src="${esc(tx(p.video.src))}"${p.video.poster ? ` poster="${esc(p.video.poster)}"` : ''} controls playsinline preload="metadata"></video>${p.video.cap ? `<figcaption>${esc(tx(p.video.cap))}</figcaption>` : ''}</figure>` : ''}
      ${Array.isArray(p.videos) ? p.videos.map((v) => `<figure class="c-video rv">${v.title ? `<h2>${esc(tx(v.title))}</h2>` : ''}<video src="${esc(tx(v.src))}"${v.poster ? ` poster="${esc(v.poster)}"` : ''} controls playsinline preload="metadata"></video>${v.cap ? `<figcaption>${esc(tx(v.cap))}</figcaption>` : ''}</figure>`).join('') : ''}
      ${Array.isArray(p.decks) ? p.decks.map((d) => `<div class="gal gal-d rv" style="--ar:${esc(d.ar || '16/9')}"><div class="gal-h"><h2>${esc(tx(d.title))}</h2><div class="gal-nav"><button type="button" data-gal="-1" aria-label="${esc(t.prev)}" data-hover>←</button><button type="button" data-gal="1" aria-label="${esc(t.nextImg)}" data-hover>→</button></div></div><div class="gal-s" tabindex="0">${d.slides.map((s, k) => `<figure><img src="${esc(tx(s.src || s))}" alt="${esc(tx(d.title))} ${k + 1}" loading="lazy"><figcaption><b>${k + 1}/${d.slides.length}</b>${s.cap ? esc(tx(s.cap)) : ''}</figcaption></figure>`).join('')}</div></div>`).join('') : ''}
      <div class="c-row">
        ${facts.length ? `<div class="rv"><h2>${esc(t.facts)}</h2><ul class="facts">${facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
        <div class="rv">${p.tools ? `<h2>${esc(t.tools)}</h2><ul class="tools">${p.tools.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}
        ${rel ? `<a class="rel" href="#${rel.slug}" data-hover><small>${esc(t.related)}</small><strong>${esc(tx(rel.title))}</strong></a>` : ''}</div>
        ${p.links || p.files ? `<div class="rv">${p.links ? `<h2>${esc(t.links)}</h2><ul class="lnk">${p.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" data-hover><span>${esc(tx(l.label))}${l.note ? `<small>${esc(tx(l.note))}</small>` : ''}</span><span>↗</span></a></li>`).join('')}</ul>` : ''}${p.files ? `<h2>${esc(t.files)}</h2><ul class="lnk">${p.files.map((f) => `<li><a href="${esc(f.src)}" target="_blank" data-file="${esc(f.src)}" data-name="${esc(f.name)}" data-hover><span>${esc(tx(f.label))}${f.note ? `<small>${esc(tx(f.note))}</small>` : ''}</span><span>↓</span></a></li>`).join('')}</ul>` : ''}</div>` : ''}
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
        document.documentElement.style.setProperty('--acc', '#E8B04B'); document.title = 'Jokha — Javokhirmirzo';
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
    if (a.dataset.world) setTab(a.dataset.world, true);
    if (a.getAttribute('href') === location.hash) { e.preventDefault(); closeMenu(); const el = document.getElementById(location.hash.slice(1)); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  });

  /* world filter + language */
  document.addEventListener('click', (e) => {
    const w = e.target.closest('#worlds [data-world]'); if (w) setTab(w.dataset.world);
    const gb = e.target.closest('[data-gal]'); if (gb) galGo(+gb.dataset.gal, gb.closest('.gal'));
    const fl = e.target.closest('[data-file]');
    if (fl && dl) {
      e.preventDefault();
      fetch(fl.dataset.file).then((r) => r.blob()).then((b) => dl.save({ filename: fl.dataset.name, data: b })).catch(() => {});
    }
    const l = e.target.closest('[data-lang]');
    if (l) { lang = l.dataset.lang; try { localStorage.setItem('jokha-lang', lang); } catch (err) {} texts(); if (view === 'case') route(); }
  });

  function galGo(d, box) {
    const s = (box && box.querySelector('.gal-s')) || $('.gal-s'); if (!s) return;
    const f = s.firstElementChild; const step = f ? f.getBoundingClientRect().width + 16 : s.clientWidth;
    s.scrollBy({ left: d * step, behavior: reduced ? 'auto' : 'smooth' });
  }
  document.addEventListener('keydown', (e) => {
    if (view !== 'case' || !$('.gal-s')) return;
    if (e.target.closest && e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); galGo(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); galGo(-1); }
  });

  /* animated tab switch */
  function setTab(id, now) {
    if (id === world) return;
    const cards = $('#cards');
    if (now || reduced) { world = id; renderWork(); return; }
    cards.classList.add('swap');
    setTimeout(() => { world = id; renderWork(); requestAnimationFrame(() => cards.classList.remove('swap')); }, 280);
  }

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
