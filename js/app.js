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
  /* order along the road and in the chain of portals: tile.o first, the rest in data order */
  const featured = S.projects.filter((p) => p.featured).map((p, i) => [p.tile && p.tile.o ? p.tile.o : 100 + i, p]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  const color = (p) => T[p.tab].color;
  const tabName = (p) => tx(T[p.tab].name);

  /* case media: gallery, links, files (optional project fields) */
  const mcss = document.createElement('style');
  mcss.textContent = '.gal{margin:96px 0 0}.gal-h{display:flex;justify-content:space-between;align-items:end;gap:16px;margin-bottom:20px}.gal-h h2{margin:0;font-weight:800;font-size:28px}.gal-nav{display:flex;gap:8px}.gal-nav button{width:48px;height:48px;border-radius:50%;border:1px solid var(--line);background:none;cursor:pointer;font-size:18px}.gal-nav button:hover{border-color:var(--acc);color:var(--acc)}.gal-s{display:flex;gap:16px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:thin;padding-bottom:12px}.gal-s figure{flex:0 0 min(88%,960px);margin:0;scroll-snap-align:start}.gal-s img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block;border-radius:6px;background:var(--bg2)}.gal-s figcaption{margin-top:10px;font-size:15px;color:var(--mute)}.gal-s figcaption b{color:var(--acc);font-family:Unbounded,sans-serif;font-weight:500;margin-right:10px}.lnk{list-style:none;margin:0 0 40px;padding:0}.lnk li{border-top:1px solid var(--line)}.lnk a{display:flex;justify-content:space-between;gap:16px;padding:16px 0;text-decoration:none}.lnk a:hover{color:var(--acc)}.lnk small{display:block;color:var(--dim);font-size:13px}';
  document.head.appendChild(mcss);
  /* optional decks[] (several swipeable slide sets) + video styling */
  const vcss = document.createElement('style');
  vcss.textContent = '.c-video{margin:96px 0 0}.c-video+.c-video{margin-top:64px}.c-video h2{margin:0 0 20px;font-weight:800;font-size:28px}.c-video video{display:block;width:100%;max-height:80svh;background:#000;border-radius:6px}.c-video.tall .vwrap{width:min(100%,45svh);min-width:min(100%,280px)}.c-video.tall video{aspect-ratio:9/16}.c-video figcaption{margin-top:12px;font-size:15px;color:var(--mute)}.gal-d .gal-s img{aspect-ratio:var(--ar,16/9);object-fit:contain;background:#07060a;max-height:78svh}.gal-d+.gal-d{margin-top:72px}';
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

  function renderTabs() {
    const t = U[lang];
    $('#topTabs').innerHTML = [{ id: 'all', name: t.all, color: '#F3EEE4' }, ...S.tabs].map((w) => {
      const n = (w.id === 'all' ? S.projects : S.projects.filter((p) => p.tab === w.id)).length;
      return `<button type="button" role="menuitem" aria-selected="${world === w.id}" data-world="${w.id}" style="--w:${w.color}" data-hover><i></i><span>${esc(tx(w.name))}${w.sub ? `<em>${esc(tx(w.sub))}</em>` : ''}</span><small>${n}</small></button>`; }).join('');
  }
  function renderWork() { renderTabs(); buildTable(); if (allv.innerHTML) renderAll(); reveal(); }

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
      ${p.model ? `<figure class="c-model rv" data-src="${esc(p.model.src)}?lang=${lang}"><div class="cm-box"><img src="${esc(pageSrc(p.model.poster))}" alt="" decoding="async"><button type="button" class="site-btn" data-hover>${esc(tx(p.model.start))}</button></div>${p.model.cap ? `<figcaption class="wrap">${esc(tx(p.model.cap))}</figcaption>` : ''}</figure>` : `<div class="c-cover${p.coverFull ? ' full' : ''} rv">${coverHtml(p)}</div>`}
      <div class="scenes">${scenes.map((s, k) => `<div class="scene rv"><small>${esc(t.scene)} ${k + 1}</small><h3>${esc(t[s[0]])}</h3><p>${esc(tx(s[1]))}</p></div>`).join('')}</div>
      ${p.gallery ? `<div class="gal rv"><div class="gal-h"><h2>${esc(p.galleryTitle ? tx(p.galleryTitle) : t.frames)}</h2><div class="gal-nav"><button type="button" data-gal="-1" aria-label="${esc(t.prev)}" data-hover>←</button><button type="button" data-gal="1" aria-label="${esc(t.nextImg)}" data-hover>→</button></div></div><div class="gal-s" tabindex="0">${p.gallery.map((g) => `<figure><img src="${esc(tx(g.src))}" alt="${esc(tx(g.cap))}" loading="lazy"><figcaption>${g.n ? `<b>${esc(g.n)}</b>` : ''}${esc(tx(g.cap))}</figcaption></figure>`).join('')}</div></div>` : ''}
      ${p.video && !Array.isArray(p.video) && p.video.src ? `<figure class="c-video rv">${p.video.title ? `<h2>${esc(tx(p.video.title))}</h2>` : ''}<video src="${esc(tx(p.video.src))}"${p.video.poster ? ` poster="${esc(p.video.poster)}"` : ''} controls playsinline preload="metadata"></video>${p.video.cap ? `<figcaption>${esc(tx(p.video.cap))}</figcaption>` : ''}</figure>` : ''}
      ${Array.isArray(p.videos) ? p.videos.map((v) => `<figure class="c-video${v.tall ? ' tall' : ''} rv">${v.title ? `<h2>${esc(tx(v.title))}</h2>` : ''}<video src="${esc(tx(v.src))}"${v.poster ? ` poster="${esc(tx(v.poster))}"` : ''} controls playsinline preload="metadata"></video>${v.cap ? `<figcaption>${esc(tx(v.cap))}</figcaption>` : ''}</figure>`).join('') : ''}
      ${Array.isArray(p.decks) ? p.decks.map((d) => `<div class="gal gal-d rv" style="--ar:${esc(d.ar || '16/9')}"><div class="gal-h"><h2>${esc(tx(d.title))}</h2><div class="gal-nav"><button type="button" data-gal="-1" aria-label="${esc(t.prev)}" data-hover>←</button><button type="button" data-gal="1" aria-label="${esc(t.nextImg)}" data-hover>→</button></div></div><div class="gal-s" tabindex="0">${d.slides.map((s, k) => `<figure><img src="${esc(tx(s.src || s))}" alt="${esc(tx(d.title))} ${k + 1}" loading="lazy"><figcaption><b>${k + 1}/${d.slides.length}</b>${s.cap ? esc(tx(s.cap)) : ''}</figcaption></figure>`).join('')}</div></div>`).join('') : ''}
      <div class="c-row">
        ${facts.length ? `<div class="rv"><h2>${esc(t.facts)}</h2><ul class="facts">${facts.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}
        <div class="rv">${p.tools ? `<h2>${esc(t.tools)}</h2><ul class="tools">${p.tools.map((x) => `<li>${esc(tx(x))}</li>`).join('')}</ul>` : ''}
        ${rel ? `<a class="rel" href="#${rel.slug}" data-hover><small>${esc(t.related)}</small><strong>${esc(tx(rel.title))}</strong></a>` : ''}</div>
        ${p.links || p.files ? `<div class="rv">${p.links ? `<h2>${esc(t.links)}</h2><ul class="lnk">${p.links.map((l) => `<li><a href="${esc(l.url)}" target="_blank" rel="noopener" data-hover><span>${esc(tx(l.label))}${l.note ? `<small>${esc(tx(l.note))}</small>` : ''}</span><span>↗</span></a></li>`).join('')}</ul>` : ''}${p.files ? `<h2>${esc(t.files)}</h2><ul class="lnk">${p.files.map((f) => `<li><a href="${esc(f.src)}" target="_blank" data-file="${esc(f.src)}" data-name="${esc(f.name)}" data-hover><span>${esc(tx(f.label))}${f.note ? `<small>${esc(tx(f.note))}</small>` : ''}</span><span>↓</span></a></li>`).join('')}</ul>` : ''}</div>` : ''}
      </div></div>
      <a class="door" href="#${nx.slug}" style="--w:${color(nx)}" data-hover><span class="door-in">
        <span class="door-img">${nx.cover ? `<img src="${esc(pageSrc(tx(nx.cover)))}" alt="" decoding="async">` : ''}</span>
        <svg class="door-line" aria-hidden="true"><path/><path/></svg>
        <span class="door-txt"><small>${esc(t.next)}</small><strong>${esc(tx(nx.title))}</strong></span></span></a>`;
    document.title = `${tx(p.title)} — ${nm()}`;
    enhanceCase(p);
    reveal(); doorInit(nx);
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

  /* optional p.model: an interactive 3D page in a frame. A computer starts it when it comes into view, a phone on tap */
  let model = null;
  function modelInit(el) {
    model = null; if (!el) return;
    const box = $('.cm-box', el), btn = $('button', el), m = model = { el, box, fr: null };
    const go = () => {
      if (m.fr || !el.isConnected) return;
      const f = m.fr = document.createElement('iframe');
      f.src = el.dataset.src; f.title = btn.textContent; f.allow = 'fullscreen'; f.allowFullscreen = true;
      /* the page's own cursor cannot follow into the frame */
      const cu = $('#cursor'); f.addEventListener('pointerenter', () => { cu.style.opacity = 0; });
      btn.disabled = true; el.classList.add('wait'); box.prepend(f);
    };
    btn.addEventListener('click', go);
    const net = navigator.connection;
    if (reduced || innerWidth <= 820 || !matchMedia('(pointer:fine)').matches || (net && net.saveData)) return;
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); setTimeout(go, 1200); } }, { threshold: 0.35 });
    io.observe(box);
  }
  addEventListener('message', (e) => {
    const m = model, d = e.data; if (!m || !m.fr || e.source !== m.fr.contentWindow || !d) return;
    if (d.maket === 'live') m.el.classList.add('live');
    if (d.maket === 'size') m.box.style.height = d.h > 0 ? Math.min(2000, +d.h) + 'px' : '';
  });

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
    modelInit($('.c-model', box));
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

  /* ---- the caravan road: one winding line, works are stops of different size along it ---- */
  /* stops alternate left / right; w = width in % of the road's field, in = inset from the outer edge */
  const STOPS = [{ w: 50 }, { w: 29, in: 4 }, { w: 33, in: 3 }, { w: 45 }, { w: 37 }, { w: 27, in: 7 }, { w: 42 }, { w: 36 }, { w: 29, in: 5 }, { w: 43 }];
  const STOPS_S = [88, 80, 84, 86, 80];
  /* the home page keeps a short road; everything else waits behind the gate */
  const SHORT = 4;
  const GATE = { ru: 'Показать все', en: 'Show all', uz: 'Hammasini ko‘rish' };
  const tb = $('#table'); let pcs = [], tbW = 0, road = null;
  const tile = (p) => p.tile || {};

  function buildTable() {
    const st = (r, cls) => `<polygon class="${cls}" points="${star(0, 0, r, 0)}"/>`;
    tb.innerHTML = `<svg class="road" aria-hidden="true"><path class="rd-bed"/><path class="rd-dots"/><path class="rd-glow"/><path class="rd-line"/><g class="rd-stops"></g><g class="rd-van">${[5, 6.5, 8, 15].map((r) => `<g>${st(r, 'van')}</g>`).join('')}</g></svg>` + featured.map((p) => {
      const k = tile(p), sl = siteLinks(p);
      return `<div class="pc" data-slug="${p.slug}" style="--c:${color(p)}">
        <a href="#${p.slug}" data-hover>
          <span class="pc-cov" style="aspect-ratio:${k.ar || 16 / 9};--zoom:${k.zoom || 1}">${coverHtml(p)}</span>
          <span class="pc-txt"><small>${esc(tabName(p))}</small><strong>${esc(tx(p.title))}</strong><em>${esc(tx(p.short))}</em></span></a>
        ${sl.length ? `<a class="pc-open" href="${esc(sl[0].url)}" target="_blank" rel="noopener" data-hover>${esc(xt('open'))} ↗</a>` : ''}</div>`;
    }).join('') + `<a class="gate" href="#all" data-hover><span class="gate-in">${featured.slice(SHORT, SHORT + 6).map((p) => `<span>${p.cover ? `<img src="${esc(pageSrc(tx(p.cover)))}" alt="" loading="lazy" decoding="async">` : ''}</span>`).join('')}</span>
      <svg viewBox="0 0 100 125" aria-hidden="true"><path d="M2 124V56C2 27 31 14 50 2C69 14 98 27 98 56V124Z"/></svg><b>${esc(GATE[lang])} <i>${featured.length}</i></b></a>`;
    pcs = $$('.pc', tb).map((el) => ({ el, cov: $('.pc-cov', el), p: bySlug[el.dataset.slug], on: true }));
    pcs.forEach((c) => { const img = $('.pc-cov img', c.el); if (img) photo(img); });
    layoutTable(true);
  }

  function layoutTable(still) {
    const W = tb.clientWidth; if (!W) { tbW = -1; return; } tbW = W;
    const slim = W < 720;
    if (still) tb.classList.add('still');
    let left = world === 'all' ? SHORT : pcs.length;
    const live = pcs.filter((c) => { c.on = (world === 'all' || c.p.tab === world) && left-- > 0; c.el.classList.toggle('off', !c.on); c.el.inert = !c.on; return c.on; });
    live.forEach((c, i) => {
      const s = STOPS[i % STOPS.length]; c.right = i % 2 === 1;
      c.w = (slim ? STOPS_S[i % STOPS_S.length] : s.w) * W / 100;
      const inset = slim ? 0 : (s.in || 0) * W / 100;
      c.x = c.right ? W - c.w - inset : inset;
      c.el.style.width = c.w.toFixed(1) + 'px';
      c.el.classList.toggle('sm', !slim && c.w < 420); c.el.classList.toggle('lg', c.w > 540);
    });
    live.forEach((c) => { c.h = c.el.offsetHeight; c.ch = c.cov.offsetHeight; });
    const f = (n) => n.toFixed(1); let d = '', end = 0;
    const gate = $('.gate', tb), gw = slim ? Math.min(230, W * 0.62) : Math.min(300, W * 0.22), gh = gw * 1.25; let gx = W / 2, gy = 0;
    if (slim) {
      /* phone: the road goes round every stop, in the free strip beside it */
      const gap = 76; let y = 44;
      live.forEach((c) => { c.y = y; y += c.h + gap; });
      const lane = (c) => (c.right ? (W - c.w) / 2 - 5 : W - (W - c.w) / 2 + 5);
      live.forEach((c, i) => {
        const x = lane(c), a = live[i - 1];
        if (!a) d = `M${f(W / 2)} 0C${f(W / 2)} 30 ${f(x)} -6 ${f(x)} ${f(c.y + 16)}`;
        else { const y0 = a.y + a.h - 6, y1 = c.y + 14; d += `L${f(lane(a))} ${f(y0)}C${f(lane(a))} ${f(y0 + (y1 - y0) * 0.72)} ${f(x)} ${f(y1 - (y1 - y0) * 0.72)} ${f(x)} ${f(y1)}`; }
        c.sx = x; c.sy = c.y + c.ch * 0.5;
      });
      const l = live[live.length - 1];
      if (l) { const y0 = l.y + l.h - 6; gy = y0 + 96; d += `L${f(lane(l))} ${f(y0)}C${f(lane(l))} ${f(y0 + 84)} ${f(gx)} ${f(y0 + 40)} ${f(gx)} ${f(gy)}`; }
    } else {
      /* wide: the road crosses the field from stop to stop and hides behind each picture */
      const col = [0, 0], gap = Math.max(64, W * 0.055), IN = 0.3, OUT = 0.74;
      live.forEach((c, i) => {
        const a = live[i - 1], k = c.right ? 1 : 0;
        c.y = Math.max(i ? col[k] : 70, a ? a.y + a.ch * OUT + W * 0.085 - c.ch * IN : 0);
        col[k] = c.y + c.h + gap;
      });
      live.forEach((c, i) => {
        const edge = c.right ? c.x : c.x + c.w, dir = c.right ? 1 : -1, yi = c.y + c.ch * IN, yo = c.y + c.ch * OUT, q = c.w * 0.45;
        const a = live[i - 1];
        if (!a) { const x0 = W * 0.72; d = `M${f(x0)} -40C${f(x0)} ${f(yi * 0.9)} ${f(edge + (x0 - edge) * 0.7)} ${f(yi)} ${f(edge)} ${f(yi)}`; }
        else { const e0 = a.right ? a.x : a.x + a.w, y0 = a.y + a.ch * OUT, dx = edge - e0; d += `C${f(e0 + dx * 0.74)} ${f(y0)} ${f(edge - dx * 0.74)} ${f(yi)} ${f(edge)} ${f(yi)}`; }
        d += `C${f(edge + dir * q)} ${f(yi)} ${f(edge + dir * q)} ${f(yo)} ${f(edge)} ${f(yo)}`;
        c.sx = edge - dir * 16; c.sy = yi;
      });
      const l = live[live.length - 1];
      if (l) {
        /* the gate stands on the free side of the last stop */
        const e0 = l.right ? l.x : l.x + l.w, y0 = l.y + l.ch * OUT, far = l.right ? 0 : W;
        const n = live[live.length - 2], k = l.right ? 0 : 1, xm = n ? (e0 + (n.right ? n.x : n.x + n.w)) / 2 : (e0 + W - far) / 2;
        const yc = Math.max(y0 + 50, n ? col[k] - gap + 6 : 0);
        gx = far + (e0 - far) * 0.52; gy = yc + 92;
        d += `C${f(e0 + (xm - e0) * 0.75)} ${f(y0)} ${f(xm)} ${f(y0 + 8)} ${f(xm)} ${f(yc)}C${f(xm)} ${f(yc + 66)} ${f(gx)} ${f(yc + 26)} ${f(gx)} ${f(gy)}`;
      }
    }
    live.forEach((c) => { c.el.style.setProperty('--x', f(c.x) + 'px'); c.el.style.setProperty('--y', f(c.y) + 'px'); });
    end = Math.max(gy + gh + 40, ...live.map((c) => c.y + c.h));
    gate.style.width = gw + 'px'; gate.style.setProperty('--x', f(gx - gw / 2) + 'px'); gate.style.setProperty('--y', f(gy) + 'px');
    tb.style.height = end + 'px';
    drawRoad(d, live, still);
    if (still) { void tb.offsetWidth; requestAnimationFrame(() => tb.classList.remove('still')); }
  }

  function drawRoad(d, live, still) {
    const svg = $('.road', tb); $$('path', svg).forEach((p) => p.setAttribute('d', d));
    $('.rd-stops', svg).innerHTML = live.map((c) => `<g style="--c:${color(c.p)}" transform="translate(${c.sx.toFixed(1)} ${c.sy.toFixed(1)})"><circle r="17"/><polygon points="${star(0, 0, 10, 0)}"/></g>`).join('');
    const line = $('.rd-line', svg), len = line.getTotalLength(), n = 400, ys = [];
    for (let i = 0; i <= n; i++) ys.push(line.getPointAtLength(len * i / n).y);
    road = { line, glow: $('.rd-glow', svg), van: $$('.rd-van>g', svg), marks: [...$('.rd-stops', svg).children], live, len, ys, n, at: road && !still ? road.at : null };
    [road.line, road.glow].forEach((p) => { p.style.strokeDasharray = len + ' ' + len; });
    if (!still) { svg.classList.remove('fresh'); void svg.getBoundingClientRect(); svg.classList.add('fresh'); }
    roadGo();
  }
  /* the head of the road keeps a constant height on the screen, so scrolling is walking */
  function roadLen() {
    const y = innerHeight * 0.66 - tb.getBoundingClientRect().top, r = road;
    if (reduced || y >= r.ys[r.n]) return r.len; if (y <= r.ys[0]) return 0;
    let a = 0, b = r.n; while (b - a > 1) { const m = (a + b) >> 1; if (r.ys[m] <= y) a = m; else b = m; }
    return r.len * (a + (y - r.ys[a]) / Math.max(0.01, r.ys[b] - r.ys[a])) / r.n;
  }
  let roadRaf = 0, roadT = 0;
  function roadGo() { if (!roadRaf) roadRaf = requestAnimationFrame(roadStep); }
  function roadStep(now) {
    const dt = Math.min(100, now - roadT); roadT = now; roadRaf = 0; const r = road; if (!r || !tb.clientWidth) return;
    const goal = roadLen(); if (r.at == null) r.at = goal;
    /* after a long jump the road is already there, otherwise it catches up within a third of a second */
    if (Math.abs(goal - r.at) > innerHeight * 1.6) r.at = goal;
    r.at += (goal - r.at) * (1 - Math.exp(-Math.max(8, dt) / 95)); if (Math.abs(goal - r.at) < 0.5) r.at = goal;
    r.line.style.strokeDashoffset = r.glow.style.strokeDashoffset = (r.len - r.at).toFixed(1);
    let y = 0;
    r.van.forEach((g, i) => { const l = Math.max(0, r.at - [70, 50, 29, 0][i]), p = r.line.getPointAtLength(l); y = p.y; g.setAttribute('transform', `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${(l * 0.35).toFixed(1)})`); });
    r.live.forEach((c, i) => { const on = reduced || y >= c.sy - 24; r.marks[i].classList.toggle('lit', on); c.el.classList.toggle('lit', on); });
    if (r.at !== goal) roadGo();
  }

  /* ---- all works: compact uneven rows, nearly one screen ---- */
  const allv = $('#allv'); let allTab = 'all';
  const AROWS = { wide: { 1: [[1]], 2: [[1.3, 1], [1, 1.3]], 3: [[1.45, 1, 1.2], [1.1, 1.5, 1]], 4: [[1, 1.4, 1, 1.2], [1.35, 1, 1.25, 1], [1, 1.15, 1, 1.45]] }, slim: { 1: [[1]], 2: [[1.25, 1], [1, 1.15], [1.1, 1], [1, 1.3]] } };
  function renderAll() {
    const t = U[lang], W = innerWidth, slim = W < 720, set = AROWS[slim ? 'slim' : 'wide'];
    const list = featured.filter((p) => allTab === 'all' || p.tab === allTab), rows = [], used = {};
    const plan = slim ? [2] : list.length === 5 ? [2, 3] : list.length === 11 ? [4, 3, 4] : list.length === 12 ? [4] : [3, 4, 3];
    for (let i = 0, k = 0; i < list.length; k++) { const n = Math.min(plan[k % plan.length], list.length - i); const v = set[n]; used[n] = (used[n] || 0) + 1; rows.push([list.slice(i, i + n), v[(used[n] - 1) % v.length]]); i += n; }
    const n = { v: 0 };
    allv.innerHTML = `<div class="all-in"><div class="all-h"><h2>${esc(t.back)}</h2>
      <div class="all-f" role="group" aria-label="${esc(t.projects)}">${[{ id: 'all', name: t.all, color: '#F3EEE4' }, ...S.tabs].map((w) => `<button type="button" data-all="${w.id}" aria-pressed="${w.id === allTab}" style="--w:${w.color}" data-hover>${esc(tx(w.name))}</button>`).join('')}</div>
      <button type="button" class="all-x" data-hover aria-label="${esc(t.close)}"><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M2 2l16 16M18 2L2 18" stroke="currentColor" stroke-width="2"/></svg></button></div>
      ${rows.map(([ps, w], ri) => `<div class="all-r r${ri % 3}">${ps.map((p, k) => `<a class="al" href="#${p.slug}" data-slug="${p.slug}" style="--g:${w[k]};--c:${color(p)};--i:${n.v++}" data-hover><span class="pc-cov" style="--zoom:${tile(p).zoom || 1}">${coverHtml(p)}</span><span class="al-t"><strong>${esc(tx(p.title))}</strong><small>${esc(tabName(p))}</small></span></a>`).join('')}</div>`).join('')}</div>`;
    /* these pictures are already warm from the road and the gate, so no loader here */
    $$('.pc-cov img', allv).forEach((im) => { im.loading = 'eager'; im.decoding = 'async'; im.src = pageSrc(im.getAttribute('src')); });
    allv.classList.add('fresh'); clearTimeout(renderAll.t); renderAll.t = setTimeout(() => allv.classList.remove('fresh'), 1600);
  }
  const shutAll = () => { clicked = null; if (location.hash === '#all') location.hash = '#work'; };
  allv.addEventListener('click', (e) => {
    const b = e.target.closest('[data-all]');
    if (b) { allTab = b.dataset.all; renderAll(); const f = $(`[data-all="${allTab}"]`, allv); if (f) f.focus({ preventScroll: true }); }
    else if (e.target.closest('.all-x')) shutAll();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && view === 'all' && menu.hidden) shutAll(); });
  let allSlim = innerWidth < 720;
  addEventListener('resize', () => { const k = innerWidth < 720; if (k !== allSlim) { allSlim = k; if (allv.innerHTML) renderAll(); } });

  function initTable() {
    let rt = 0; new ResizeObserver(() => { if (tb.clientWidth && Math.abs(tb.clientWidth - tbW) > 1) { clearTimeout(rt); rt = setTimeout(() => layoutTable(true), 60); } }).observe(tb);
    if (document.fonts) document.fonts.ready.then(() => layoutTable(true));
    addEventListener('scroll', () => { if (tb.clientWidth) roadGo(); }, { passive: true });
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

  /* ---- portals ---- */
  /* pointed Central Asian arch as an SVG path: centre x, top y, width, bottom y */
  function archD(cx, top, w, bot) {
    const h = w / 2, s = top + w * 0.56, l = cx - h, r = cx + h, f = (n) => n.toFixed(1);
    return `M${f(l)} ${f(Math.max(bot, s))}L${f(l)} ${f(s)}C${f(l)} ${f(s - w * 0.3)} ${f(cx - w * 0.2)} ${f(top + w * 0.13)} ${f(cx)} ${f(top)}C${f(cx + w * 0.2)} ${f(top + w * 0.13)} ${f(r)} ${f(s - w * 0.3)} ${f(r)} ${f(s)}L${f(r)} ${f(Math.max(bot, s))}Z`;
  }
  const mixN = (a, b, t) => a + (b - a) * t, clamp1 = (t) => Math.max(0, Math.min(1, t));
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const fullArch = () => { const w = Math.max(innerWidth * 1.9, innerHeight * 1.1); return { cx: innerWidth / 2, top: -w * 0.58, w, bot: innerHeight + 60 }; };
  const archIn = (r) => { const w = Math.min(r.width * 0.9, r.height * 0.72); return { cx: r.left + r.width / 2, top: r.top, w, bot: r.bottom }; };
  const archMix = (a, b, t) => ({ cx: mixN(a.cx, b.cx, t), top: mixN(a.top, b.top, t), w: mixN(a.w, b.w, t), bot: mixN(a.bot, b.bot, t) });
  const dOf = (a, grow = 0) => archD(a.cx, a.top - grow * 1.3, a.w + grow * 2, a.bot + grow);

  const pt = $('#portal'), ptImg = $('.pt-img', pt), ptLines = $$('path', pt), caseEl = $('#case');
  let ptRaf = 0, ptEnd = null;
  function ptFinish() { cancelAnimationFrame(ptRaf); const f = ptEnd; ptEnd = null; if (f) f(); }
  function ptRun(ms, step, end) {
    let t0 = 0; ptEnd = end;
    const loop = (now) => { t0 = t0 || now; const t = clamp1((now - t0) / ms); step(t); if (t < 1) ptRaf = requestAnimationFrame(loop); else ptFinish(); };
    ptRaf = requestAnimationFrame(loop);
  }
  function ptSet(p) {
    const k = tile(p);
    ptImg.innerHTML = p.cover ? `<img src="${esc(pageSrc(tx(p.cover)))}" alt="">` : '';
    ptImg.style.setProperty('--pos', k.pos || '50% 50%'); pt.style.setProperty('--w', color(p));
    ptImg.style.opacity = 1; pt.style.opacity = 1; pt.hidden = false;
  }
  /* picture travels from the work's place on the table to the full screen */
  function ptPicture(r, t) {
    ptImg.style.left = mixN(r.left, 0, t) + 'px'; ptImg.style.top = mixN(r.top, 0, t) + 'px';
    ptImg.style.width = mixN(r.width, innerWidth, t) + 'px'; ptImg.style.height = mixN(r.height, innerHeight, t) + 'px';
  }
  function ptArch(a) {
    const d = dOf(a); $('.pt-clip', pt).style.clipPath = `path('${d}')`;
    ptLines[0].setAttribute('d', dOf(a, 9)); ptLines[1].setAttribute('d', dOf(a, 22 + a.w * 0.03));
    return d;
  }
  const gateRect = () => $('.gate', tb).getBoundingClientRect();
  const covRect = (slug) => {
    if (!allv.hidden) { const a = $(`.al[data-slug="${slug}"] .pc-cov`, allv); return a ? a.getBoundingClientRect() : null; }
    const c = pcs.find((x) => x.p.slug === slug); return c && c.on ? $('.pc-cov', c.el).getBoundingClientRect() : null; };
  const inSight = (r) => r && r.width && r.bottom > 40 && r.top < innerHeight - 40;

  /* table -> work: the page itself is already alive inside the growing arch */
  function enterFromTable(p, done) {
    let r = covRect(p.slug); if (!inSight(r)) r = { left: innerWidth * 0.35, top: innerHeight * 0.3, width: innerWidth * 0.3, height: innerHeight * 0.4, right: 0, bottom: innerHeight * 0.7 };
    const a0 = archIn(r), a1 = fullArch(), small = { cx: a0.cx, top: mixN(a0.top, a0.bot, 0.35), w: a0.w * 0.35, bot: a0.bot };
    renderCase(p); ptSet(p); caseEl.hidden = false; caseEl.classList.add('in-portal');
    ptRun(1000, (t) => {
      const a = t < 0.28 ? archMix(small, a0, 1 - Math.pow(1 - t / 0.28, 3)) : archMix(a0, a1, ease((t - 0.28) / 0.72));
      const d = ptArch(a); caseEl.style.clipPath = `path('${d}')`;
      const k = ease(clamp1((t - 0.24) / 0.6)); ptPicture(r, k); ptImg.style.opacity = 1 - clamp1((t - 0.55) / 0.3);
    }, () => { caseEl.classList.remove('in-portal'); caseEl.style.clipPath = ''; pt.hidden = true; done(); });
  }
  /* work -> table: the same arch closes back onto the print */
  function leaveToTable(p, done) {
    caseEl.style.setProperty('--sy', -scrollY + 'px'); caseEl.classList.add('in-portal', 'leaving');
    done();
    let r = covRect(p.slug) || ($('#home').hidden ? null : gateRect());
    if (r && r.width && !inSight(r)) { jump(scrollY + r.top + r.height / 2 - innerHeight / 2); r = covRect(p.slug); }
    ptSet(p);
    const end = () => { caseEl.classList.remove('in-portal', 'leaving'); caseEl.style.clipPath = ''; caseEl.hidden = true; pt.hidden = true; };
    if (!inSight(r)) { end(); return; }
    const a0 = archIn(r), a1 = fullArch();
    ptRun(760, (t) => {
      const k = ease(t), a = archMix(a1, a0, k); caseEl.style.clipPath = `path('${ptArch(a)}')`;
      ptPicture(r, 1 - k); ptImg.style.opacity = clamp1((t - 0.25) / 0.35); pt.style.opacity = 1 - clamp1((t - 0.88) / 0.12);
    }, end);
  }
  /* road -> all works and back: the same arch, growing out of the gate */
  function gatePass(open, done) {
    if (!open) { allv.style.setProperty('--sy', -scrollY + 'px'); allv.classList.add('in-portal', 'leaving'); done(); }
    let r = gateRect();
    if (!open && !inSight(r)) { jump(scrollY + r.top + r.height / 2 - innerHeight / 2); r = gateRect(); }
    const a0 = { cx: r.left + r.width / 2, top: r.top, w: r.width, bot: r.bottom }, a1 = fullArch();
    pt.style.setProperty('--w', '#E8B04B'); ptImg.style.opacity = 0; pt.style.opacity = 1; pt.hidden = false;
    if (open) { allv.hidden = false; allv.classList.add('in-portal'); }
    ptRun(open ? 900 : 680, (t) => {
      allv.style.clipPath = `path('${ptArch(archMix(a0, a1, open ? ease(t) : 1 - ease(t)))}')`;
      if (!open) { allv.style.opacity = pt.style.opacity = 1 - clamp1((t - 0.8) / 0.2); }
    }, () => { allv.classList.remove('in-portal', 'leaving'); allv.style.clipPath = allv.style.opacity = ''; pt.hidden = true; if (open) done(); else allv.hidden = true; });
  }
  /* work -> work: the next world grows over the current one (from the door it already fills the screen) */
  function enterNext(p, swap, fromDoor) {
    ptSet(p); ptPicture({ left: 0, top: 0, width: 0, height: 0 }, 1);
    const a1 = fullArch(), a0 = { cx: innerWidth / 2, top: innerHeight * 0.45, w: 40, bot: innerHeight * 0.6 };
    let swapped = false; const sw = () => { if (!swapped) { swapped = true; swap(); } };
    const grow = fromDoor ? 0.02 : 0.58;
    document.documentElement.classList.add('hold');
    ptArch(fromDoor ? a1 : a0);
    ptRun(fromDoor ? 620 : 1000, (t) => {
      if (t < grow) { ptArch(archMix(a0, a1, fromDoor ? 1 : ease(t / grow))); return; }
      if (!swapped) ptArch(a1); sw(); pt.style.opacity = 1 - ease((t - grow) / (1 - grow));
    }, () => { sw(); pt.hidden = true; document.documentElement.classList.remove('hold'); });
  }

  /* the door at the end of a case: opens with the scroll, then you are in the next work */
  let door = null;
  function doorInit(nx) {
    const el = $('.door', caseEl); door = el ? { el, nx, armed: false, open: 0 } : null;
    if (door && !reduced) requestAnimationFrame(doorTick);
  }
  function doorTick() {
    if (!door || !door.el.isConnected || reduced || caseEl.classList.contains('in-portal')) return;
    const box = door.el.firstElementChild, vh = box.offsetHeight, vw = box.offsetWidth, r = door.el.getBoundingClientRect();
    if (r.top > innerHeight) { door.armed = true; }
    const near = clamp1((innerHeight - r.top) / innerHeight), t = clamp1(-r.top / (r.height - vh)); door.open = t;
    const k = t * t * (3 - 2 * t), w1 = Math.max(vw * 1.9, vh * 1.1), w0 = Math.min(vw * 0.5, vh * 0.34);
    const a = { cx: vw / 2, w: mixN(w0 * (0.25 + 0.75 * near), w1, k), top: mixN(vh * 0.16, -w1 * 0.58, k), bot: mixN(vh * 0.7, vh + 60, clamp1(k * 2.2)) };
    $('.door-img', box).style.clipPath = `path('${dOf(a)}')`;
    const ls = $$('.door-line path', box); ls[0].setAttribute('d', dOf(a, 9)); ls[1].setAttribute('d', dOf(a, 24));
    const im = $('img', box); if (im) {
      /* keep the work's main detail in the middle of the slit, then settle into the full picture */
      const k2 = tile(door.nx), f = (k2.f || 50) / 100, iw = vh * ((im.naturalWidth / im.naturalHeight) || 1.78), px = parseFloat(k2.pos || '50') / 100;
      if (iw > vw) { im.style.objectPosition = -mixN(Math.max(0, Math.min(iw - vw, f * iw - vw / 2)), (iw - vw) * px, k).toFixed(1) + 'px 50%'; im.style.transform = ''; }
      else { im.style.objectPosition = k2.pos || '50% 50%'; im.style.transform = `translateX(${((50 - f * 100) * Math.pow(1 - k, 3)).toFixed(2)}%) scale(${mixN(1.1, 1, k).toFixed(3)})`; im.style.transformOrigin = f * 100 + '% 50%'; }
    }
    $('.door-txt', box).style.opacity = 1 - clamp1((t - 0.16) / 0.2);
    if (t > 0.985 && door.armed && view === 'case' && !ptEnd) { const s = door.nx.slug; door.armed = false; viaDoor = true; location.hash = '#' + s; }
  }
  addEventListener('scroll', () => { if (door) doorTick(); }, { passive: true });
  addEventListener('resize', () => { if (door) doorTick(); });

  /* routing on plain #name */
  let view = 'home', first = true, curP = null, homeY = 0, allY = 0, clicked = null, viaDoor = false;
  document.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a) clicked = a.getAttribute('href'); }, true);
  const jump = (y) => window.scrollTo({ top: y, behavior: 'instant' });
  function route() {
    ptFinish();
    const id = decodeURIComponent(location.hash.slice(1));
    const p = bySlug[id] && bySlug[id].featured ? bySlug[id] : null;
    const isC = id === 'contacts', isAll = id === 'all';
    const next = p ? 'case' : isC ? 'contact' : isAll ? 'all' : 'home', prev = view, from = curP;
    const back = clicked !== location.hash; clicked = null;
    const fromDoor = viaDoor || (p && door && door.nx === p && door.open > 0.9); viaDoor = false;
    const mark = () => { view = next; curP = p; document.body.dataset.view = next; document.body.dataset.tab = p ? p.tab : ''; };
    const shut = () => { closeMenu(); if (typeof ddSet === 'function') ddSet(false); };
    const off = (el) => { if (!el.classList.contains('leaving')) el.hidden = true; };
    const toCase = (ready) => { if (!ready) renderCase(p); $('#home').hidden = allv.hidden = true; caseEl.hidden = false; Hero.pause(); jump(0); };
    const toHome = () => {
      document.documentElement.style.setProperty('--acc', '#E8B04B'); document.title = `${nm()} — ${tx(S.person.full)}`;
      door = null; off(caseEl); off(allv);
      $('#home').hidden = false; Hero.resume();
      if (tb.clientWidth !== tbW) layoutTable(true);
      const el = id && document.getElementById(id);
      if ((prev === 'case' || prev === 'all') && back) jump(homeY);
      else if (el) el.scrollIntoView({ behavior: first || prev !== 'home' ? 'instant' : 'smooth' });
      else if (prev !== 'home') jump(0);
    };
    const toAll = () => {
      document.documentElement.style.setProperty('--acc', '#E8B04B'); document.title = `${U[lang].back} — ${nm()}`;
      door = null; off(caseEl); if (!allv.innerHTML) renderAll();
      $('#home').hidden = true; allv.hidden = false; Hero.pause(); jump(prev === 'case' && back ? allY : 0);
    };
    const apply = () => {
      shut();
      if (isC) { door = null; renderContact(); $('#home').hidden = allv.hidden = true; caseEl.hidden = false; Hero.pause(); jump(0); }
      else if (p) toCase(); else if (isAll) toAll(); else toHome();
      mark();
    };
    if (prev === 'home' && next !== 'home') homeY = scrollY;
    if (prev === 'all' && next !== 'all') allY = scrollY;
    if (!first && prev === 'all' && isAll) { document.title = `${U[lang].back} — ${nm()}`; return; }
    try { history.scrollRestoration = next === 'home' ? 'auto' : 'manual'; } catch (e) {}
    if (first || reduced || (prev === 'home' && next === 'home')) { apply(); first = false; return; }
    if ((prev === 'home' || prev === 'all') && p) { shut(); enterFromTable(p, () => { toCase(true); requestAnimationFrame(doorTick); }); mark(); return; }
    if (prev === 'home' && isAll) { shut(); allTab = 'all'; renderAll(); gatePass(true, toAll); mark(); return; }
    if (prev === 'all' && next === 'home' && back) { shut(); gatePass(false, () => { toHome(); mark(); }); return; }
    if (prev === 'case' && p && p !== from) { shut(); enterNext(p, apply, fromDoor); return; }
    if (prev === 'case' && p) { const y = scrollY; renderCase(p); jump(y); return; }
    if (prev === 'case' && (next === 'home' || isAll) && back) { shut(); leaveToTable(from, () => { if (isAll) toAll(); else toHome(); mark(); }); return; }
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

  /* tab switch: the works that stay slide to new places, the rest leave the road */
  function setTab(id) {
    if (id === world) return;
    world = id; renderTabs(); layoutTable();
  }

  /* reveal on scroll */
  const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('on'); io.unobserve(x.target); } }), { rootMargin: '0px 0px -8% 0px' });
  function reveal() { $$('.rv:not(.on)').forEach((el) => io.observe(el)); }

  /* custom cursor + magnetic buttons */
  if (matchMedia('(pointer: fine)').matches && !reduced) {
    const cur = $('#cursor'), dot = cur.firstElementChild, ring = cur.lastElementChild;
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    document.body.classList.add('cur');
    addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; cur.style.opacity = ''; dot.style.transform = `translate(${mx}px,${my}px)`; });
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

  initTable();
  texts();
  addEventListener('hashchange', route);
  route();
}
