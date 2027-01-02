{
  const S = window.SITE, U = window.UI;
  const $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = 'uz', world = 'all';
  try { lang = localStorage.getItem('jokha-lang') || 'uz'; } catch (e) {}
  if (!U[lang]) lang = 'uz';

  const nm = () => (lang === 'uz' ? 'Javoxir' : 'Javokhir');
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
    $('.logo').textContent = nm(); $('#name').textContent = nm().toUpperCase(); if (typeof Hero !== 'undefined') { Hero.setWord(nm().toUpperCase()); if (typeof heroSize === 'function' && $('.hero')) heroSize(); }
    $$('[data-t]').forEach((el) => { el.textContent = t[el.dataset.t]; });
    $$('.langs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));
    $('#statement').textContent = tx(S.person.statement);
    $('#manTr').textContent = t.manifestoTr; $('#manHint').textContent = matchMedia('(hover: none)').matches ? (t.touch || t.hover) : t.hover;
    $('#aboutText').textContent = t.aboutText;
    { const b = $('#cvBtn'); if (b) { b.href = cvUrl(); b.textContent = t.cv + ' · PDF ↓'; } }
    $('#finaleTr').textContent = t.finaleTr; 
    $('#cta').textContent = t.cta;
    $('#contacts').innerHTML = S.person.contacts.length
      ? S.person.contacts.map((c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener" data-hover>${esc(c.label)}</a></li>`).join('')
      : `<li>${esc(t.contactsSoon)}</li>`;
    $('#aboutName').textContent = tx(S.person.full);
    { const ap = $('.about-photo img'); if (ap) { ap.alt = tx(S.person.full); const M = window.MEDIA || {}; if (M['img/about/javoxir-face.jpg']) ap.src = 'opt/img/about/javoxir-face.jpg.t.webp'; } }
    const items = S.tabs.map((w) => `<span>${esc(tx(w.name))} ✦</span>`).join('');
    $('#band').innerHTML = items.repeat(24);
    $('#menuContacts').innerHTML = S.person.contacts.map((c) => `<li><a href="${esc(c.url)}" target="_blank" rel="noopener"><b>${esc(c.label)}</b><span>${esc(c.handle || '')} ↗</span></a></li>`).join('');
    $('#menuWorlds').innerHTML = S.tabs.map((w) => `<li><a href="#work" data-world="${w.id}" style="--w:${w.color}">${esc(tx(w.name))}<span>${esc(tx(w.sub))}</span></a></li>`).join('');
    renderWork();
  }

  function renderWork() {
    const t = U[lang];
    $('#topTabs').innerHTML = [{ id: 'all', name: t.all, color: '#F3EEE4' }, ...S.tabs].map((w) => {
      const n = (w.id === 'all' ? S.projects : S.projects.filter((p) => p.tab === w.id)).length;
      return `<button type="button" role="menuitem" aria-selected="${world === w.id}" data-world="${w.id}" style="--w:${w.color}" data-hover><i></i><span>${esc(tx(w.name))}${w.sub ? `<em>${esc(tx(w.sub))}</em>` : ''}</span><small>${n}</small></button>`; }).join('');
    const list = featured.filter((p) => world === 'all' || p.tab === world);
    $('#cards').innerHTML = list.map((p, i) => `<a class="card rv${i === 0 ? ' wide' : ''}" href="#${p.slug}" style="--w:${color(p)};transition-delay:${Math.min(i, 6) * 70}ms" data-hover>
      <div class="cov">${coverHtml(p)}</div>
      <div class="txt"><div class="meta"><b>${esc(tabName(p))}</b><span>${esc(tx(p.status))}</span></div>
      <h3>${esc(tx(p.title))}</h3><p>${esc(tx(p.short))}</p></div></a>`).join('');
    const all = S.projects.filter((p) => world === 'all' || p.tab === world);
    reveal(); enhanceCards();
  }

  /* case page */
  function renderCase(p) {
    const t = U[lang], c = color(p), i = featured.indexOf(p), nx = featured[(i + 1) % featured.length];
    document.documentElement.style.setProperty('--acc', c);
    const scenes = [['task', p.task], ['idea', p.idea], ['result', p.result]].filter((s) => s[1]);
    const facts = p.facts ? tx(p.facts) : [];
    const rel = p.related && bySlug[p.related];
    $('#case').innerHTML = `<div class="wrap" style="--w:${c}">
      <div class="c-top c-meta"><span class="dot" style="--w:${c}"><i></i>${esc(tabName(p))}</span>${p.status ? `<span>${esc(tx(p.status))}</span>` : ''}</div>
      <h1 class="c-title rv">${esc(tx(p.title))}</h1>
      <p class="c-lead rv">${esc(tx(p.short))}</p>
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
    document.title = `${tx(p.title)} — ${nm()}`;
    enhanceCase(p);
    reveal();
  }

  /* ---- enhancements: open-site buttons, photo loading + lightbox, video/file availability ---- */
  const X = {
    ru: { open: 'Открыть сайт', soonV: 'Видео скоро появится на сайте', soonF: 'скоро', zoom: 'Открыть фото', close: 'Закрыть', loadErr: 'Не удалось загрузить' },
    en: { open: 'Open website', soonV: 'The video will be here soon', soonF: 'soon', zoom: 'Open photo', close: 'Close', loadErr: 'Could not load' },
    uz: { open: 'Saytni ochish', soonV: 'Video tez orada saytga qo‘shiladi', soonF: 'tez orada', zoom: 'Rasmni ochish', close: 'Yopish', loadErr: 'Yuklab bo‘lmadi' }
  };
  const xt = (k) => (X[lang] || X.ru)[k];
  const ecss = document.createElement('style');
  ecss.textContent = [
    '.site-btns{display:flex;flex-wrap:wrap;gap:12px;margin:28px 0 0}',
    '.site-btn{display:inline-flex;align-items:center;gap:12px;padding:16px 26px;border-radius:999px;background:var(--acc,#E8B04B);color:#0B0A0F;font-weight:800;font-size:17px;text-decoration:none;transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}',
    '.site-btn small{font-weight:500;opacity:.7;font-size:14px}.site-btn:hover{transform:translateY(-2px);box-shadow:0 10px 30px -10px var(--acc,#E8B04B)}',
    '.card-open{align-self:flex-start;margin-top:6px;display:inline-flex;gap:8px;align-items:center;padding:9px 16px;border-radius:999px;border:1px solid var(--w);color:var(--w);font-size:14px;font-weight:700;cursor:pointer;position:relative;z-index:2;transition:background .25s,color .25s}',
    '.card-open:hover{background:var(--w);color:#0B0A0F}',
    '.ph{position:relative;background:#141219;overflow:hidden}',
    '.ph::before{content:"";position:absolute;inset:0;background:linear-gradient(100deg,transparent 30%,rgba(255,255,255,.07) 50%,transparent 70%);background-size:220% 100%;animation:phs 1.3s linear infinite;pointer-events:none}',
    '.ph::after{content:"";position:absolute;left:50%;top:50%;width:34px;height:34px;margin:-17px 0 0 -17px;border-radius:50%;border:3px solid rgba(255,255,255,.18);border-top-color:var(--acc,#E8B04B);animation:spin .8s linear infinite;pointer-events:none}',
    '.ph.ld::before,.ph.ld::after{display:none}.ph img{opacity:0;transition:opacity .5s}.ph.ld img{opacity:1}',
    '.ph.bad::after{display:none}.ph.bad::before{animation:none;background:none}',
    '@keyframes phs{from{background-position:120% 0}to{background-position:-120% 0}}@keyframes spin{to{transform:rotate(360deg)}}',
    '.zoomable{cursor:zoom-in!important}.zw{position:relative;display:block}',
    '.zw .zi{position:absolute;right:12px;top:12px;width:42px;height:42px;border-radius:50%;background:rgba(11,10,15,.72);backdrop-filter:blur(6px);color:#fff;display:grid;place-items:center;font-size:18px;opacity:.85;transition:opacity .25s,transform .25s;pointer-events:none}',
    '.zw:hover .zi{opacity:1;transform:scale(1.08)}',
    '#lb{position:fixed;inset:0;z-index:400;background:rgba(7,6,10,.94);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .3s}#lb.on{opacity:1}',
    '#lb img{max-width:94vw;max-height:86svh;object-fit:contain;border-radius:4px;box-shadow:0 30px 80px -20px #000}',
    '#lb .lb-c{position:absolute;bottom:18px;left:0;right:0;text-align:center;color:#cfc9d6;font-size:15px;padding:0 70px}',
    '#lb button{position:absolute;width:54px;height:54px;border-radius:50%;border:1px solid rgba(255,255,255,.25);background:rgba(20,18,25,.7);color:#fff;font-size:22px;cursor:pointer}',
    '#lb .lb-x{top:18px;right:18px}#lb .lb-p{left:18px;top:50%;margin-top:-27px}#lb .lb-n{right:18px;top:50%;margin-top:-27px}',
    '#lb .ph{background:none;min-width:60px;min-height:60px}',
    '.v-soon{position:relative;border-radius:6px;overflow:hidden;background:#07060a;aspect-ratio:16/9;display:grid;place-items:center}',
    '.v-soon img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.35;filter:blur(2px)}',
    '.v-soon span{position:relative;padding:14px 22px;border-radius:999px;background:rgba(11,10,15,.75);color:#fff;font-weight:700;font-size:16px}',
    '.lnk a.off{opacity:.45;pointer-events:none}'
  ].join('');
  document.head.appendChild(ecss);

  const isSite = (u) => /^https?:\/\//.test(u) && !/github\.com|claude\.ai|youtube\.com|youtu\.be|t\.me|instagram\.com/.test(u);
  const host = (u) => { try { return new URL(u).host.replace(/^www\./, ''); } catch (e) { return u; } };
  const siteLinks = (p) => (p.links || []).filter((l) => isSite(l.url) && !/github\.io/.test(l.url));
  const exists = {};
  const probe = (u) => (exists[u] = exists[u] || fetch(u, { method: 'HEAD' }).then((r) => r.ok).catch(() => true));

  /* load a file with a progress callback (0..100), cached as an object URL */
  const blobCache = {};
  function loadPct(url, onPct) {
    let c = blobCache[url];
    if (!c) {
      c = blobCache[url] = { pct: 0, subs: new Set(), done: null };
      const tell = (n) => { c.pct = n; c.subs.forEach((f) => f(n)); };
      c.done = fetch(url).then((r) => {
        if (!r.ok) throw new Error(r.status);
        const total = +r.headers.get('content-length') || 0;
        if (!r.body || !total) { tell(-1); return r.blob(); }
        const rd = r.body.getReader(); const parts = []; let got = 0;
        const pump = () => rd.read().then(({ done, value }) => {
          if (done) return new Blob(parts, { type: r.headers.get('content-type') || '' });
          parts.push(value); got += value.length; tell(Math.min(99, Math.round(got / total * 100))); return pump();
        });
        return pump();
      }).then((b) => { tell(100); c.subs.clear(); return URL.createObjectURL(b); })
        .catch((e) => { c.subs.clear(); delete blobCache[url]; throw e; });
    }
    onPct(c.pct); c.subs.add(onPct);
    return c.done;
  }
  /* light WebP copies: page size for the page, full size only in the viewer */
  const MED = window.MEDIA || {};
  const pageSrc = (u) => (MED[u] && MED[u][0] ? 'opt/' + u + '.t.webp' : u);
  const fullSrc = (u) => (MED[u] && MED[u][1] ? 'opt/' + u + '.f.webp' : u);
  const pctIO = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { pctIO.unobserve(x.target); x.target._go && x.target._go(); } }), { rootMargin: '300px' });

  function photo(img) {
    if (img.closest('.ph')) return;
    const w = document.createElement('span'); w.className = 'ph zw'; w.style.display = 'block';
    img.parentNode.insertBefore(w, img); w.appendChild(img);
    const pc = document.createElement('b'); pc.className = 'pct'; w.appendChild(pc);
    const done = () => w.classList.add('ld');
    const fail = () => { const f = img.closest('.gal-s figure'); if (f) f.remove(); else w.classList.add('bad'); };
    if (img.complete && img.naturalWidth) { done(); return w; }
    const src = img.getAttribute('src');
    if (!src || /^(data|blob):/.test(src)) { img.addEventListener('load', done); img.addEventListener('error', fail); return w; }
    img.dataset.orig = src; img.removeAttribute('src');
    w._go = () => {
      loadPct(pageSrc(src), (n) => { pc.textContent = n < 0 ? '' : n + '%'; })
        .then((u) => { img.addEventListener('load', done, { once: true }); img.src = u; })
        .catch(() => { img.addEventListener('load', done, { once: true }); img.addEventListener('error', fail, { once: true }); img.src = src; });
    };
    pctIO.observe(w);
    return w;
  }

  function enhanceCase(p) {
    const box = $('#case'); if (!box) return;
    /* one-click open website */
    const sl = siteLinks(p);
    if (sl.length) {
      const lead = $('.c-lead', box);
      const d = document.createElement('div'); d.className = 'site-btns rv on';
      d.innerHTML = sl.map((l) => `<a class="site-btn" href="${esc(l.url)}" target="_blank" rel="noopener" data-hover>${esc(xt('open'))} <small>${esc(host(l.url))}</small> ↗</a>`).join('');
      lead.after(d);
    }
    /* photos: loader + zoom */
    $$('.gal-s img, .c-cover img', box).forEach((img) => {
      const w = photo(img); if (!w) return;
      img.classList.add('zoomable'); img.title = xt('zoom');
      const i = document.createElement('span'); i.className = 'zi'; i.textContent = '⤢'; i.setAttribute('aria-hidden', 'true'); w.appendChild(i);
    });
    /* videos: show a clear state when a file is not on the site yet */
    $$('video', box).forEach((v) => {
      const src = v.getAttribute('src'); if (!src) return;
      const ps = v.getAttribute('poster'); if (ps) v.setAttribute('poster', pageSrc(ps));
      const soon = () => { const f = v.closest('figure') || v; if (f.isConnected) f.remove(); };
      v.addEventListener('error', soon);
      probe(src).then((ok) => { if (!ok) soon(); });
      /* loading percentage while the video buffers */
      const box2 = document.createElement('div'); box2.className = 'vwrap';
      v.parentNode.insertBefore(box2, v); box2.appendChild(v);
      const ov = document.createElement('div'); ov.className = 'vload'; ov.innerHTML = '<i></i><b>0%</b>'; box2.appendChild(ov);
      const pct = () => { const d = v.duration; if (!d || !isFinite(d)) return 0; let e = 0; for (let k = 0; k < v.buffered.length; k++) if (v.buffered.start(k) <= v.currentTime + 0.5) e = Math.max(e, v.buffered.end(k)); return Math.min(100, Math.round(e / d * 100)); };
      const upd = () => { ov.querySelector('b').textContent = pct() + '%'; };
      const show = () => { upd(); box2.classList.add('loading'); };
      const hide = () => box2.classList.remove('loading');
      v.addEventListener('play', () => { if (v.readyState < 3) show(); });
      v.addEventListener('waiting', show);
      v.addEventListener('progress', upd);
      v.addEventListener('playing', hide); v.addEventListener('canplaythrough', hide); v.addEventListener('pause', hide);
    });
    /* files that are not uploaded yet */
    $$('.lnk a[data-file]', box).forEach((a) => {
      const u = a.getAttribute('href'); if (/^https?:/.test(u)) return;
      probe(u).then((ok) => { if (!ok) { a.classList.add('off'); a.removeAttribute('href'); const s = a.querySelector('small') || a.firstElementChild; const m = document.createElement('small'); m.textContent = xt('soonF'); (a.firstElementChild || a).appendChild(m); } });
    });
  }

  function enhanceCards() {
    $$('#cards .card').forEach((c) => {
      const p = bySlug[c.getAttribute('href').slice(1)]; if (!p) return;
      const img = $('.cov img', c); if (img) photo(img);
      const sl = siteLinks(p); if (!sl.length || $('.card-open', c)) return;
      const b = document.createElement('span'); b.className = 'card-open'; b.setAttribute('role', 'link'); b.tabIndex = 0;
      b.dataset.open = sl[0].url; b.innerHTML = `${esc(xt('open'))} ↗`;
      $('.txt', c).appendChild(b);
    });
  }
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); e.stopPropagation(); window.open(o.dataset.open, '_blank', 'noopener'); }
  }, true);
  document.addEventListener('keydown', (e) => {
    const o = e.target.closest && e.target.closest('[data-open]');
    if (o && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); window.open(o.dataset.open, '_blank', 'noopener'); }
  }, true);

  /* lightbox */
  let lbList = [], lbI = 0;
  let lbTok = 0;
  function lbShow() {
    const lb = $('#lb'); const img = lbList[lbI]; const tok = ++lbTok;
    const fig = img.closest('figure'); const cap = fig && fig.querySelector('figcaption');
    lb.querySelector('.lb-c').textContent = cap ? cap.textContent : '';
    const holder = lb.querySelector('.ph'); holder.classList.remove('ld', 'bad');
    let pc = holder.querySelector('.pct'); if (!pc) { pc = document.createElement('b'); pc.className = 'pct'; holder.appendChild(pc); }
    const old = holder.querySelector('img'); const big = document.createElement('img'); big.alt = img.alt; old.replaceWith(big);
    const ready = () => { if (tok === lbTok) holder.classList.add('ld'); };
    big.addEventListener('load', ready); big.addEventListener('error', () => { if (tok === lbTok) holder.classList.add('bad'); });
    const orig = img.dataset.orig || img.getAttribute('src');
    const have = img.getAttribute('src');
    const full = fullSrc(orig);
    if (have && img.complete && img.naturalWidth) big.src = have; /* show the page copy at once */
    if (full === orig && have && img.complete && img.naturalWidth && !MED[orig]) { pc.textContent = ''; }
    else {
      pc.textContent = '0%';
      loadPct(full, (n) => { if (tok === lbTok) pc.textContent = n < 0 ? '' : n + '%'; })
        .then((u) => { if (tok === lbTok) { big.src = u; pc.textContent = ''; } })
        .catch(() => { if (tok === lbTok && !big.getAttribute('src')) big.src = orig; });
    }
    /* fetch the neighbours in the background so paging feels instant */
    [lbI + 1, lbI - 1].forEach((k) => { const n = lbList[(k + lbList.length) % lbList.length]; if (n && n !== img) { const o = n.dataset.orig || n.getAttribute('src'); if (o && !/^blob:/.test(o)) loadPct(fullSrc(o), () => {}).catch(() => {}); } });
    lb.querySelector('.lb-p').hidden = lb.querySelector('.lb-n').hidden = lbList.length < 2;
  }
  function lbOpen(img) {
    const scope = img.closest('.gal-s') || img.closest('.c-cover');
    lbList = $$('img', scope); lbI = Math.max(0, lbList.indexOf(img));
    let lb = $('#lb');
    if (!lb) {
      lb = document.createElement('div'); lb.id = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = '<span class="ph"><img alt=""></span><div class="lb-c"></div><button type="button" class="lb-x">✕</button><button type="button" class="lb-p">←</button><button type="button" class="lb-n">→</button>';
      document.body.appendChild(lb);
      lb.addEventListener('click', (e) => {
        if (e.target.closest('.lb-p')) { lbI = (lbI - 1 + lbList.length) % lbList.length; lbShow(); return; }
        if (e.target.closest('.lb-n')) { lbI = (lbI + 1) % lbList.length; lbShow(); return; }
        if (e.target.closest('.lb-x') || e.target === lb) lbClose();
      });
    }
    lb.querySelector('.lb-x').setAttribute('aria-label', xt('close'));
    lb.hidden = false; lbShow(); requestAnimationFrame(() => lb.classList.add('on'));
    document.documentElement.style.overflow = 'hidden';
  }
  function lbClose() { const lb = $('#lb'); if (!lb) return; lb.classList.remove('on'); const cu = $('#cursor'); if (cu) cu.classList.remove('big'); document.documentElement.style.overflow = ''; setTimeout(() => { lb.hidden = true; }, 300); }
  document.addEventListener('click', (e) => {
    const img = e.target.closest('#case .gal-s img, #case .c-cover img'); if (img) { e.preventDefault(); lbOpen(img); }
  });
  document.addEventListener('keydown', (e) => {
    const lb = $('#lb'); if (!lb || lb.hidden) return;
    if (e.key === 'Escape') { lbClose(); e.stopImmediatePropagation(); }
    else if (e.key === 'ArrowRight') { lbI = (lbI + 1) % lbList.length; lbShow(); e.stopImmediatePropagation(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { lbI = (lbI - 1 + lbList.length) % lbList.length; lbShow(); e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);

  /* contacts page */
  function cvUrl() { return 'files/resume/Mirkomilov-resume-' + lang.toUpperCase() + '.pdf?v=20270102b'; }
  function renderContact() {
    const t = U[lang];
    document.documentElement.style.setProperty('--acc', '#E8B04B');
    $('#case').innerHTML = `<div class="wrap contact-page">
      <h1 class="c-title rv on">${esc(t.contactTitle)}</h1>
      <p class="c-lead rv on">${esc(t.contactLead)}</p>
      <ul class="ct-list">${S.person.contacts.map((c, i) => `<li class="rv on" style="transition-delay:${i * 80}ms"><a href="${esc(c.url)}" target="_blank" rel="noopener" data-hover><small>${esc(c.label)}</small><strong>${esc(c.handle || c.label)}</strong><span>↗</span></a></li>`).join('')}</ul>
      <p class="rv on"><a class="cv-btn" href="${cvUrl()}" target="_blank" rel="noopener" data-hover>${esc(t.cv)} · PDF ↓</a></p>
      <p class="ct-big">Xammasi yaxshilikka.</p>
    </div>`;
    document.title = `${t.contactTitle} — ${nm()}`;
  }

  /* routing on plain #name */
  let view = 'home', first = true;
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = bySlug[id] && bySlug[id].featured ? bySlug[id] : null;
    const isC = id === 'contacts';
    const next = p ? 'case' : isC ? 'contact' : 'home';
    const apply = () => {
      closeMenu(); if (typeof ddSet === 'function') ddSet(false);
      if (isC) { renderContact(); $('#home').hidden = true; $('#case').hidden = false; Hero.pause(); window.scrollTo(0, 0); }
      else if (p) { renderCase(p); $('#home').hidden = true; $('#case').hidden = false; Hero.pause(); window.scrollTo(0, 0); }
      else {
        document.documentElement.style.setProperty('--acc', '#E8B04B'); document.title = `${nm()} — ${tx(S.person.full)}`;
        $('#case').hidden = true; $('#home').hidden = false; Hero.resume();
        const el = id && document.getElementById(id); if (el) el.scrollIntoView({ behavior: first || view !== 'home' ? 'auto' : 'smooth' }); else if (view !== 'home') window.scrollTo(0, 0);
      }
      view = next; document.body.dataset.view = next; document.body.dataset.tab = p ? p.tab : '';
    };
    if (first || reduced || (view === 'home' && next === 'home')) { apply(); first = false; return; }
    const cur = $('#curtain'); cur.className = 'in';
    setTimeout(() => { apply(); cur.className = 'out'; setTimeout(() => { cur.className = ''; }, 600); }, 560);
  }

  /* menu */
  const menu = $('#menu'), btn = $('#menuBtn');
  function openMenu() { const h = location.hash || '#top'; $$('.menu-main a').forEach((a) => a.classList.toggle('cur', a.getAttribute('href') === h)); menu.hidden = false; requestAnimationFrame(() => menu.classList.add('open')); btn.setAttribute('aria-expanded', 'true'); btn.firstElementChild.textContent = U[lang].close; }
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
    const w = e.target.closest('#topTabs [data-world]'); if (w) { if (view !== 'home') { location.hash = '#work'; setTab(w.dataset.world, true); } else { setTab(w.dataset.world); const wk = document.getElementById('work'); if (wk && wk.getBoundingClientRect().top > 200 || wk.getBoundingClientRect().top < -wk.offsetHeight + 200) wk.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }); } }
    const gb = e.target.closest('[data-gal]'); if (gb) galGo(+gb.dataset.gal, gb.closest('.gal'));
    const fl = e.target.closest('[data-file]');
    if (fl && dl) {
      e.preventDefault();
      fetch(fl.dataset.file).then((r) => r.blob()).then((b) => dl.save({ filename: fl.dataset.name, data: b })).catch(() => {});
    }
    const l = e.target.closest('[data-lang]');
    if (l) { lang = l.dataset.lang; try { localStorage.setItem('jokha-lang', lang); } catch (err) {} texts(); if (view !== 'home') route(); }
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

  /* solid top bar once the page is scrolled, so it never sits on top of headings */
  const onScroll = () => document.body.classList.toggle('scrolled', scrollY > 40);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* «Projects» dropdown in the top bar */
  const dd = $('#dd'), ddBtn = $('#dd .dd-btn');
  let ddT = 0;
  const ddSet = (on) => { clearTimeout(ddT); dd.classList.toggle('open', on); ddBtn.setAttribute('aria-expanded', on); };
  if (matchMedia('(hover: hover)').matches) {
    dd.addEventListener('pointerenter', () => ddSet(true));
    dd.addEventListener('pointerleave', () => { ddT = setTimeout(() => ddSet(false), 220); });
  }
  ddBtn.addEventListener('click', (e) => { e.stopPropagation(); ddSet(!dd.classList.contains('open')); });
  document.addEventListener('click', (e) => { if (!e.target.closest('#dd') || e.target.closest('[data-world]')) ddSet(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ddSet(false); });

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
  function heroSize() { const h = $('.hero'); let fs = Math.min(h.clientWidth * (h.clientWidth < 700 ? 0.26 : 0.2), h.clientHeight * 0.42); fs = Math.min(fs, h.clientWidth * 0.92 / (nm().length * 0.85)); h.style.setProperty("--nh", fs * 0.92 + "px"); }
  heroSize(); addEventListener('resize', heroSize);
  const startHero = () => { if (!Hero.start($('#kod'))) document.body.classList.add('no-gl'); };
  (document.fonts && document.fonts.load ? document.fonts.load('800 100px Unbounded').catch(() => {}) : Promise.resolve()).then(startHero);

  texts();
  addEventListener('hashchange', route);
  route();
}
