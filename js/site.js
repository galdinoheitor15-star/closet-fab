(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const LIMA = [.8, .8, .2];
  const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const parado = calmo || innerHeight < 520;
  if (parado) document.documentElement.classList.add('parado');
  gsap.registerPlugin(ScrollTrigger, Flip);
  ScrollTrigger.config({ ignoreMobileResize: true });
  gsap.defaults({ ease: 'power3.out' });

  /* rolagem */
  let lenis = null;
  if (!calmo && matchMedia('(pointer: fine)').matches) {
    lenis = new Lenis({ lerp: .11 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
  }
  const irPara = (alvo, imediato) => {
    if (lenis) lenis.scrollTo(alvo, { duration: 1.3, immediate: !!imediato, force: true });
    else scrollTo({ top: typeof alvo === 'number' ? alvo : alvo.getBoundingClientRect().top + scrollY, behavior: calmo || imediato ? 'auto' : 'smooth' });
  };
  $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const id = a.getAttribute('href'); const el = $(id); if (id.length < 2 || !el) return;
    e.preventDefault(); irPara(id === '#inicio' ? 0 : el);
    el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true });
  }));

  const brl = n => 'R$ ' + n.toFixed(2).replace('.', ',');
  const precoTxt = p => p.preco ? brl(p.preco) : 'Preço no WhatsApp';
  const zap = t => `https://wa.me/${LOJA.whats}?text=${encodeURIComponent(t)}`;
  const peca = id => PECAS.find(p => p.id === id);
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };
  const recorte = (n, alt = '') => { const i = el('img', 'rec'); i.width = 620; i.height = 1080; i.decoding = 'async'; i.alt = alt; i.src = `img/${n}.webp`; return i; };
  const foto = (n, alt = '') => { const i = el('img', 'foto'); i.decoding = 'async'; i.alt = alt; i.src = `img/d-${n}.webp`; return i; };

  /* hero: fila que entra, segue o ponteiro e se abre na saída */
  const figs = $$('#fila img');
  function entradaHero() {
    const tl = gsap.timeline();
    tl.from('.linha > span', { yPercent: 115, duration: 1.1, stagger: .09, ease: 'power4.out' }, .1)
      .from(figs, { yPercent: 112, duration: 1.5, stagger: { each: .09, from: 'center' }, ease: 'power4.out' }, 0)
      .from('.sobe', { y: 26, autoAlpha: 0, duration: .9, stagger: .1 }, .5);
    return tl;
  }
  if (!parado) {
    const vai = figs.map(f => gsap.quickTo(f, 'x', { duration: .9, ease: 'power3' }));
    let mx = 0;
    const abre = [-1.6, -.8, 0, .8, 1.6]; let q = 0;
    const pinta = () => figs.forEach((f, i) => vai[i](mx * -26 * +f.dataset.p + abre[i] * q * innerWidth * .09));
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && scrollY < innerHeight) { mx = e.clientX / innerWidth - .5; pinta(); } }, { passive: true });
    ScrollTrigger.create({ start: 0, end: () => innerHeight, onUpdate: s => { q = s.progress; pinta(); } });
    if (innerWidth > 860) gsap.to('.hero-texto', { yPercent: -18, ease: 'none', scrollTrigger: { start: 0, end: () => innerHeight, scrub: true } });
  }

  /* abertura: logo se desenha, cortina abre */
  const ab = $('#abertura');
  (function abertura() {
    const pular = calmo || scrollY > 40 || location.hash.length > 1;
    if (pular) { ab.remove(); return; }
    let c; try { c = Cortina($('canvas', ab), LIMA); } catch (e) { ab.remove(); entradaHero(); return; }
    c.ligar(); if (lenis) lenis.stop();
    const tr = $$('.laco, .ab-coruja path', ab);
    gsap.set(tr, { strokeDasharray: 1, strokeDashoffset: 1 });
    const hero = entradaHero().pause(0);
    const o = { v: 0 };
    const fim = () => { c.soltar(); ab.remove(); if (lenis) lenis.start(); };
    const tl = gsap.timeline({ onComplete: fim });
    tl.to('.laco', { strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut' }, .1)
      .from('.haste', { scaleY: 0, transformOrigin: '50% 100%', duration: .6, stagger: .12, ease: 'power3.out' }, .45)
      .to('.ab-coruja path', { strokeDashoffset: 0, duration: .8, stagger: .12, ease: 'power2.inOut' }, .45)
      .from('.ab-logo text', { autoAlpha: 0, duration: .4 }, .9)
      .from('.olhos', { scaleY: 0, transformOrigin: '50% 50%', duration: .22, repeat: 0 }, 1.05)
      .to('.olhos', { scaleY: .08, transformOrigin: '50% 50%', duration: .08, repeat: 1, yoyo: true }, 1.45)
      .addPause(1.68, () => { const pronto = Promise.all(figs.map(f => f.decode().catch(() => 0))); Promise.race([pronto, new Promise(k => setTimeout(k, 3500))]).then(() => tl.play()); })
      .to('.abertura-logo', { autoAlpha: 0, scale: .94, duration: .4, ease: 'power2.in' }, 1.7)
      .to(o, { v: 1, duration: 1.75, ease: 'power2.inOut', onUpdate: () => c.abertura = o.v }, 1.85)
      .add(() => hero.play(), 2.35);
    const corta = () => tl.timeScale(3.2);
    ab.addEventListener('pointerdown', corta, { once: true }); addEventListener('keydown', corta, { once: true }); addEventListener('wheel', corta, { once: true, passive: true });
  })();

  /* topo: cor da tinta por seção, some ao descer */
  const topo = $('#topo'); let ult = scrollY;
  const secoes = $$('[data-tinta], .cores');
  function cabecalho() {
    const y = scrollY; let t = 'escura', branco = false;
    for (const s of secoes) { const r = s.getBoundingClientRect(); if (r.top <= 40 && r.bottom > 40) { t = s.dataset.tinta || 'escura'; branco = /catalogo|avaliacoes/.test(s.id) && r.top < -40; } }
    if (t === 'clara') { const f = $('#filme').getBoundingClientRect(), l = $('#loja').getBoundingClientRect();
      if (f.top <= 40 && f.bottom > 40 && !parado && filmeP < .5) t = 'escura';
      if (l.top <= 40 && (parado ? $('#fecho').getBoundingClientRect().top <= 40 : fechoP > .8)) t = 'escura'; }
    topo.classList.toggle('clara', t === 'clara'); topo.classList.toggle('branco', branco);
    if (Math.abs(y - ult) > 8) { topo.classList.toggle('some', y > ult && y > innerHeight * .6); ult = y; }
  }
  let filmeP = 0, fechoP = 0, textoFilme = () => {};
  addEventListener('scroll', cabecalho, { passive: true });

  /* treze cores: cada cor é um plano inteiro que sobe por cima do anterior */
  const PEP = PECAS[0].v, camadas = $('#camadas'), trilho = $('#trilho'), secCores = $('#cores');
  let corAtual = -1;
  const planos = PEP.map(([nome, , hex, rec], i) => {
    const d = el('div', 'camada'); d.style.background = hex; d.style.zIndex = i;
    d.append(el('span', '', nome.toLowerCase()), recorte(rec)); if (i > 2) $('img', d).loading = 'lazy';
    camadas.append(d);
    const b = el('button'); b.type = 'button'; b.setAttribute('aria-label', nome); const p = el('i'); p.style.background = hex; b.append(p);
    b.addEventListener('click', () => {
      if (parado) return mostra(i, 1);
      const r = secCores.getBoundingClientRect(), curso = secCores.offsetHeight - innerHeight;
      irPara(r.top + scrollY + curso * Math.min((i + .3) / PEP.length, 1));
    });
    trilho.append(b); return d;
  });
  function nomesGrandes() {
    planos.forEach(d => { const s = $('span', d); s.style.fontSize = '100px'; const w = s.offsetWidth || 1; const pe = innerWidth / innerHeight < 1;
      s.style.fontSize = Math.min(100 * innerWidth * (pe ? .94 : .76) / w, innerHeight * (pe ? .2 : .6)) + 'px'; });
  }
  const suave = gsap.parseEase('power2.inOut');
  function mostra(i, f) {
    planos.forEach((d, k) => {
      const on = k === i || (k === i - 1 && f < 1); d.classList.toggle('on', on);
      if (k !== i) { if (k === i - 1) gsap.set(d.children, { y: -innerHeight * .16 * f }); return; }
      const inv = 1 - f;
      d.style.clipPath = f >= 1 ? 'none' : `polygon(0 ${inv * 118}%, 100% ${inv * 118 - 18 * Math.min(1, inv * 3)}%, 100% 100%, 0 100%)`;
      gsap.set(d.children[0], { y: innerHeight * .3 * inv }); gsap.set(d.children[1], { y: innerHeight * .12 * inv });
    });
    const vis = f > .5 || !i ? i : i - 1;
    if (vis !== corAtual) {
      corAtual = vis; $('#cor-nome').textContent = PEP[vis][0]; $('#cor-n').textContent = vis + 1;
      [...trilho.children].forEach((b, k) => b.setAttribute('aria-pressed', k === vis));
    }
  }
  mostra(0, 1); nomesGrandes();
  document.fonts.ready.then(() => { nomesGrandes(); ScrollTrigger.refresh(); });
  let lw = innerWidth, lh = innerHeight; addEventListener('resize', () => { if (innerWidth !== lw || Math.abs(innerHeight - lh) > 120) { lw = innerWidth; lh = innerHeight; nomesGrandes(); } });
  if (!parado) ScrollTrigger.create({
    trigger: secCores, start: 'top top', end: 'bottom bottom', onUpdate: s => {
      const p = s.progress * PEP.length, i = Math.min(Math.floor(p), PEP.length - 1), f = p - i;
      /* em cada trecho: 45% da rolagem parado na cor, 55% trocando */
      const troca = gsap.utils.clamp(0, 1, (f - .45) / .55);
      if (i === PEP.length - 1 || troca <= 0) mostra(i, 1); else mostra(i + 1, suave(troca));
    }
  });
  $('#cor-add').addEventListener('click', () => adicionar('peplum', corAtual, null, $('img', planos[corAtual])));

  /* catálogo */
  const grade = $('#grade'), LIM = 12; let corF = '', tipoF = '', todas = false, itens = [];
  const TIPOS = [['', 'Tudo'], ['vestidos', 'Vestidos'], ['macacoes', 'Macacões'], ['conjuntos', 'Conjuntos'], ['blusas', 'Blusas']];
  const grupos = p => p.v ? p.v.map(v => v[1]) : p.g;
  function pinta(it, k, anima) {
    const v = it.p.v[k]; if (it.k === k) return; it.k = k;
    it.bt.style.setProperty('--fundo', v[2]);
    const velho = $('.rec', it.palco), novo = recorte(v[3], `${it.p.nome}, ${v[0].toLowerCase()}`);
    if (!velho) { novo.loading = 'lazy'; it.palco.append(novo); return; }
    if (!anima || calmo) { velho.replaceWith(novo); return; }
    const troca = () => { if (it.k !== k) return; $$('.rec', it.palco).forEach(o => o !== novo && gsap.to(o, { yPercent: 104, duration: .45, ease: 'power2.in', onComplete: () => o.remove() }));
      it.palco.append(novo); gsap.from(novo, { yPercent: 104, duration: .75, delay: .14, ease: 'power4.out' }); };
    novo.decode ? novo.decode().then(troca, troca) : troca();
  }
  PECAS.forEach(p => {
    const li = el('li', p.larga ? 'larga' : ''), bt = el('button', 'peca'), palco = el('span', 'peca-palco'), tx = el('span', 'peca-txt');
    bt.type = 'button'; bt.setAttribute('aria-haspopup', 'dialog');
    const meta = el('span'); meta.append(el('span', '', precoTxt(p)));
    if (p.v && p.v.length > 1) meta.append(el('span', '', p.v.length + (/linho|floral/.test(p.id) ? ' estampas' : ' cores')));
    tx.append(el('b', '', p.nome), meta); bt.append(palco, tx); li.append(bt); grade.append(li);
    const it = { p, li, bt, palco, k: -1 }; itens.push(it);
    if (p.v) pinta(it, 0); else { const f = foto(p.foto, p.nome); f.loading = 'lazy'; palco.append(f); }
    bt.addEventListener('click', () => abrirFicha(p.id, Math.max(it.k, 0), bt));
    if (p.v && p.v.length > 1 && !calmo && matchMedia('(hover:hover)').matches) {
      let tm; bt.addEventListener('pointerenter', () => { if (corF) return; const gira = () => { if (corF) return; pinta(it, (it.k + 1) % p.v.length, true); tm = setTimeout(gira, 1500); }; tm = setTimeout(gira, 550); });
      bt.addEventListener('pointerleave', () => clearTimeout(tm));
    }
  });
  function filtrar(animar) {
    const antes = animar && !calmo ? Flip.getState(itens.filter(i => !i.li.hidden).map(i => i.li)) : null;
    let n = 0, vistos = 0;
    itens.forEach(it => {
      const ok = (!corF || grupos(it.p).includes(corF)) && (!tipoF || it.p.cat === tipoF);
      if (ok) n++;
      const vis = ok && (todas || corF || tipoF || vistos < LIM); if (vis) vistos++;
      it.li.hidden = !vis;
      if (vis && it.p.v) pinta(it, corF ? it.p.v.findIndex(v => v[1] === corF) : 0, animar);
    });
    $('#vazio').hidden = n > 0; $('#mais').hidden = !!(todas || corF || tipoF);
    $('#resultado').textContent = n + (n === 1 ? ' peça' : ' peças');
    $$('#paleta button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cor === corF));
    $$('#tipos button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tipo === tipoF));
    if (antes) Flip.from(antes, { duration: .7, ease: 'power3.inOut', absolute: false, onEnter: e => gsap.fromTo(e, { autoAlpha: 0 }, { autoAlpha: 1, duration: .5, clearProps: 'opacity,visibility' }), onComplete: () => ScrollTrigger.refresh() });
    else ScrollTrigger.refresh();
  }
  CORES.forEach(([id, nome, hex]) => {
    const b = el('button', /vermelho|verde|azul|terra|preto/.test(id) ? 'sol' : 'lua'); b.type = 'button'; b.dataset.cor = id; b.style.background = hex; b.setAttribute('aria-label', nome); b.append(el('span', '', nome));
    b.addEventListener('click', () => { corF = corF === id ? '' : id; filtrar(true); }); $('#paleta').append(b);
  });
  TIPOS.forEach(([id, nome]) => { const b = el('button', '', nome); b.type = 'button'; b.dataset.tipo = id; b.addEventListener('click', () => { tipoF = id; filtrar(true); }); $('#tipos').append(b); });
  $('#limpar').addEventListener('click', () => { corF = tipoF = ''; filtrar(true); $('#tipos button').focus(); });
  $('#ver-mais').addEventListener('click', () => { todas = true; filtrar(false); const p = itens.filter(i => !i.li.hidden)[LIM]; if (p) p.bt.focus({ preventScroll: true }); });
  filtrar(false);
  if (!parado) {
    gsap.from('#paleta button', { scaleY: 0, transformOrigin: '50% 100%', duration: .9, stagger: .05, ease: 'power4.out', clearProps: 'transform', scrollTrigger: { trigger: '#paleta', start: 'top 92%', once: true } });
    /* a peça entra em cena subindo dentro do próprio quadro */
    const io = new IntersectionObserver(es => es.filter(e => e.isIntersecting).forEach((e, i) => {
      io.unobserve(e.target); const r = $('.rec', e.target);
      if (r) gsap.from(r, { yPercent: 100, duration: 1.1, delay: i * .08, ease: 'power4.out', clearProps: 'transform' });
    }), { rootMargin: '0px 0px -8% 0px' });
    itens.forEach(i => io.observe(i.palco));
  }

  /* ficha da peça */
  const ficha = $('#ficha'), corpo = $('.ficha-corpo', ficha); let fA = null, fK = 0, fT = '', origem = null, fechando = false;
  const travar = v => { if (lenis) v ? lenis.stop() : lenis.start(); document.documentElement.style.overflow = v ? 'hidden' : ''; };
  function planoFicha(anima) {
    const p = fA, palco = $('#ficha-palco'), d = el('div', 'plano');
    if (p.v) { const v = p.v[fK]; d.style.background = v[2]; d.append(recorte(v[3], `${p.nome}, ${v[0].toLowerCase()}`)); }
    else { const f = foto(p.foto, p.nome); if (p.larga) f.classList.add('larga'); d.append(f); }
    if (!anima || calmo) { palco.replaceChildren(d); }
    else {
      palco.append(d); const img = $('img', d);
      gsap.fromTo(d, { clipPath: 'polygon(0 118%,100% 100%,100% 100%,0 100%)' }, { clipPath: 'polygon(0 0%,100% -18%,100% 100%,0 100%)', duration: .85, ease: 'power3.inOut', onComplete: () => { while (palco.firstChild !== d && palco.contains(d)) palco.firstChild.remove(); } });
      gsap.from(img, { y: 90, duration: 1, ease: 'power3.out' });
    }
    const det = $('#ficha-detalhe'); det.replaceChildren();
    if (p.v && p.v[fK][4]) det.append(foto(p.v[fK][4], `Foto no provador: ${p.nome}, ${p.v[fK][0].toLowerCase()}`));
    if (p.v) { $('#cor-sel').textContent = p.v[fK][0]; $$('.sw', ficha).forEach((b, i) => b.setAttribute('aria-pressed', i === fK)); }
    linkFicha();
  }
  const descreve = (p, k, t) => p.nome + (p.v ? `, ${p.v[k][0].toLowerCase()}` : '') + (t ? `, tamanho ${t}` : '');
  const linkFicha = () => $('#ficha-whats').href = zap(`Oi! Vi no site e queria saber desta peça: ${descreve(fA, fK, fT)}.`);
  function abrirFicha(id, k, de) {
    fA = peca(id); fK = k; fT = ''; origem = de || null;
    $('#ficha-nome').textContent = fA.nome; $('#ficha-preco').textContent = precoTxt(fA);
    const obs = $('#ficha-obs'); obs.textContent = fA.obs || ''; obs.hidden = !fA.obs;
    const c = $('#ficha-cores'), t = $('#ficha-tam'); c.replaceChildren(); t.replaceChildren();
    if (fA.v) {
      const l = el('p', 'op-t', /linho|floral/.test(id) ? 'Estampa: ' : 'Cor: '); const s = el('span'); s.id = 'cor-sel'; l.append(s);
      const o = el('div', 'op'); fA.v.forEach((v, i) => { const b = el('button', 'sw'); b.type = 'button'; b.setAttribute('aria-label', v[0]); const x = el('i'); x.style.background = v[2]; b.append(x);
        b.addEventListener('click', () => { if (i !== fK) { fK = i; planoFicha(true); } }); o.append(b); });
      c.append(l, o);
    }
    if (fA.tam) {
      const o = el('div', 'op'); fA.tam.forEach(x => { const b = el('button', 'tm', x); b.type = 'button'; b.setAttribute('aria-pressed', false); b.setAttribute('aria-label', 'Tamanho ' + x);
        b.addEventListener('click', () => { fT = fT === x ? '' : x; $$('.tm', ficha).forEach(q => q.setAttribute('aria-pressed', q.textContent === fT)); linkFicha(); }); o.append(b); });
      t.append(el('p', 'op-t', 'Tamanho'), o);
    } else t.append(el('p', '', 'Tamanhos disponíveis: pergunte no WhatsApp.'));
    planoFicha(false); $('.ficha-info').scrollTop = 0; corpo.scrollTop = 0;
    ficha.showModal(); $('#ficha-nome').focus({ preventScroll: true }); travar(true); corpo.scrollTop = 0;
    if (!calmo) {
      const r = origem && origem.isConnected ? origem.getBoundingClientRect() : { top: innerHeight, bottom: innerHeight, left: innerWidth / 2, right: innerWidth / 2 };
      gsap.fromTo(corpo, { clipPath: `inset(${Math.max(r.top, 0)}px ${innerWidth - r.right}px ${Math.max(innerHeight - r.bottom, 0)}px ${r.left}px)` }, { clipPath: 'inset(0px 0px 0px 0px)', duration: .75, ease: 'power4.inOut', clearProps: 'clipPath' });
      gsap.from('#ficha-palco img', { scale: .82, transformOrigin: '50% 100%', duration: 1, ease: 'power3.out' });
      gsap.from($$('.ficha-info > *'), { y: 34, autoAlpha: 0, duration: .7, stagger: .05, delay: .35, clearProps: 'all' });
    }
  }
  function fechar(d) {
    if (!d.open || fechando) return; fechando = true;
    const fim = () => { gsap.killTweensOf(alvo); d.close(); gsap.set(alvo, { clearProps: 'all' }); travar(false); fechando = false; if (d === ficha && origem) origem.focus({ preventScroll: true }); };
    const alvo = d.firstElementChild; if (calmo) return fim();
    if (d === ficha) { const r = origem && origem.isConnected ? origem.getBoundingClientRect() : null;
      gsap.to(alvo, { clipPath: r && r.bottom > 0 && r.top < innerHeight ? `inset(${Math.max(r.top, 0)}px ${innerWidth - r.right}px ${Math.max(innerHeight - r.bottom, 0)}px ${r.left}px)` : 'inset(100% 0px 0px 0px)', duration: .5, ease: 'power3.inOut', onComplete: fim }); }
    else gsap.to(alvo, { xPercent: 104, duration: .4, ease: 'power3.in', onComplete: fim });
  }
  $$('dialog').forEach(d => {
    d.addEventListener('cancel', e => { e.preventDefault(); fechar(d); });
    d.addEventListener('click', e => { if (e.target === d || e.target.closest('[data-fecha]')) fechar(d); });
  });
  $$('[data-abre]').forEach(b => b.addEventListener('click', () => abrirFicha(b.dataset.abre, 0, b)));
  $('#ficha-add').addEventListener('click', () => { adicionar(fA.id, fK, fT, $('#ficha-palco .plano:last-child img')); fechar(ficha); });

  /* provador: lista guardada no aparelho e enviada pelo WhatsApp */
  let lista = []; try { lista = (JSON.parse(localStorage.getItem('fab-provador')) || []).filter(x => { const p = peca(x.id); return p && (!p.v || p.v[x.k]); }); } catch (e) { lista = []; }
  const prov = $('#provador');
  function desenhaProv() {
    try { localStorage.setItem('fab-provador', JSON.stringify(lista)); } catch (e) { /* aba privada */ }
    $('#conta').textContent = lista.length; $('#abrir-provador').setAttribute('aria-label', `Provador, ${lista.length} ${lista.length === 1 ? 'peça' : 'peças'}`);
    const ul = $('#prov-lista'); ul.replaceChildren(); ul.hidden = !lista.length; $('#prov-vazio').hidden = !!lista.length; $('#prov-enviar').hidden = !lista.length;
    lista.forEach((x, i) => {
      const p = peca(x.id), li = el('li'), m = el('div', 'mini'), t = el('div'), b = el('button', 'tira', '✕'); b.type = 'button'; b.setAttribute('aria-label', 'Tirar ' + descreve(p, x.k, x.t));
      if (p.v) { m.style.setProperty('--fundo', p.v[x.k][2]); m.append(recorte(p.v[x.k][3])); } else m.append(foto(p.foto));
      t.append(el('b', '', p.nome), el('span', '', [p.v && p.v[x.k][0], x.t && 'Tamanho ' + x.t, precoTxt(p)].filter(Boolean).join(', ')));
      b.addEventListener('click', () => { lista.splice(i, 1); desenhaProv(); ($('.tira', ul) || $('#prov-t')).focus(); }); li.append(m, t, b); ul.append(li);
    });
    $('#prov-enviar').href = zap('Oi! Montei meu provador no site da Closet Fab:\n' + lista.map((x, i) => `${i + 1}. ${descreve(peca(x.id), x.k, x.t)}`).join('\n') + '\nEssas peças estão disponíveis?');
  }
  function adicionar(id, k, t, img) {
    if (!lista.some(x => x.id === id && x.k === k && x.t === (t || ''))) lista.push({ id, k, t: t || '' });
    desenhaProv(); $('#aviso').textContent = `${descreve(peca(id), k, t)} foi para o provador.`; topo.classList.remove('some');
    const bt = $('#abrir-provador');
    if (calmo || !img) return;
    const a = img.getBoundingClientRect(), v = img.cloneNode(); v.className = 'voa'; v.alt = ''; v.removeAttribute('style');
    Object.assign(v.style, { left: a.left + 'px', top: a.top + 'px', height: a.height + 'px' }); document.body.append(v);
    /* popover: fica acima da ficha enquanto ela fecha */
    if (v.showPopover) { v.popover = 'manual'; v.showPopover(); }
    requestAnimationFrame(() => { const r = bt.getBoundingClientRect();
      gsap.timeline({ onComplete: () => v.remove() })
        .to(v, { x: r.left + r.width / 2 - a.left - a.width / 2, duration: .85, ease: 'power2.in' }, 0)
        .to(v, { y: Math.max(r.top, 14) + 23 - a.top - a.height / 2, duration: .85, ease: 'power3.inOut' }, 0)
        .to(v, { scale: .05, rotation: 14, duration: .85, ease: 'power2.in' }, 0)
        .fromTo('#conta', { scale: 1.7 }, { scale: 1, duration: .7, ease: 'back.out(3)' }, .82); });
  }
  $('#abrir-provador').addEventListener('click', () => { prov.showModal(); $('#prov-t').focus({ preventScroll: true }); travar(true);
    if (!calmo) { gsap.fromTo('.prov-corpo', { xPercent: 104 }, { xPercent: 0, duration: .6, ease: 'power4.out', clearProps: 'transform' }); gsap.from('#prov-lista li', { x: 70, autoAlpha: 0, duration: .5, stagger: .05, delay: .15, clearProps: 'all' }); } });
  desenhaProv();

  /* filme: o quadro do meio abre até ocupar a tela */
  if (!parado) {
    const pe = () => innerWidth / innerHeight < 1 || innerWidth <= 860;
    const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '#filme', start: 'top top', end: 'bottom bottom', scrub: .4, invalidateOnRefresh: true, onUpdate: s => { filmeP = s.progress; textoFilme(filmeP); } } });
    tl.fromTo('.quadro.centro', { clipPath: () => pe() ? 'inset(20% 24% 20% 24%)' : 'inset(12% 33% 12% 33%)', '--veu': 0 }, { clipPath: 'inset(0% 0% 0% 0%)', '--veu': 1, duration: .6, ease: 'power2.inOut' }, 0)
      .fromTo('.quadro.centro img', { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
      .to('.quadro.esq', { xPercent: -130, duration: .5, ease: 'power1.in' }, 0)
      .to('.quadro.dir', { xPercent: 130, duration: .5, ease: 'power1.in' }, 0);
    const ft = $('.filme-texto'), partes = [...ft.children]; let ftOn = false; gsap.set(ft, { opacity: 0, pointerEvents: 'none' });
    textoFilme = p => { const on = p > .5; if (on === ftOn) return; ftOn = on; gsap.to(ft, { opacity: on ? 1 : 0, pointerEvents: on ? 'auto' : 'none', duration: .35, overwrite: true }); if (on) gsap.fromTo(partes, { y: 60 }, { y: 0, duration: .9, stagger: .08, ease: 'power4.out', overwrite: true }); };
  }

  /* etiquetas: pêndulo que balança com a rolagem */
  const tons = ['#cccc33', '#f3b9a4', '#a9c8e4', '#f6dc74', '#cdbbe0', '#c3d79b', '#f58345', '#f6c9c6'], fios = [56, 104, 38, 84, 62, 112, 46, 90];
  AVALIACOES.forEach(([txt, quem, nota, quando], i) => {
    const li = el('li', 'etq'), b = el('blockquote'), f = el('footer'); li.style.setProperty('--fio', fios[i % 8] + 'px'); li.style.setProperty('--c', tons[i % 8]);
    f.append(el('b', '', quem), document.createTextNode(`${nota} de 5 no Google, ${quando}`)); b.append(el('q', '', txt), f); li.append(b); $('#etiquetas').append(li);
  });
  const arara = $('#arara');
  if (!calmo) {
    const pend = $$('.etq').map((n, i) => ({ n, a: 0, w: 0, k: 26 + i % 3 * 7 })); let on = false, sx = 0, sy = scrollY, raf = 0;
    const passo = () => {
      const dx = arara.scrollLeft - sx, dy = scrollY - sy; sx = arara.scrollLeft; sy = scrollY; const dt = 1 / 60;
      pend.forEach((p, i) => { p.w += (dx * 1.1 + dy * .32 * (i % 2 ? 1 : -1)) * .9; p.w += -p.k * p.a * dt; p.w *= .975; p.w = gsap.utils.clamp(-90, 90, p.w); p.a = gsap.utils.clamp(-16, 16, p.a + p.w * dt); p.n.style.transform = `rotate(${p.a.toFixed(3)}deg)`; });
      if (on) raf = requestAnimationFrame(passo);
    };
    new IntersectionObserver(e => { const v = e[0].isIntersecting; if (v && !on) { on = true; sx = arara.scrollLeft; sy = scrollY; passo(); } else if (!v) { on = false; cancelAnimationFrame(raf); } }).observe(arara);
    pend.forEach(p => p.n.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') p.w += e.movementX > 0 ? -34 : 34; }));
  }
  let pego = null;
  arara.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { pego = { x: e.clientX, s: arara.scrollLeft, v: 0, u: e.clientX }; arara.classList.add('pega'); } });
  addEventListener('pointermove', e => { if (pego) { arara.scrollLeft = pego.s - (e.clientX - pego.x); pego.v = pego.u - e.clientX; pego.u = e.clientX; } });
  addEventListener('pointerup', () => { if (!pego) return; const v = pego.v; pego = null; arara.classList.remove('pega'); if (!calmo) gsap.to(arara, { scrollLeft: arara.scrollLeft + v * 16, duration: .9 }); });

  /* fim: a cortina fecha sobre a loja */
  if (!parado) {
    const fecho = $('#fecho'); gsap.set(fecho, { opacity: 0, pointerEvents: 'none' });
    let c = null; try { c = Cortina($('#cortina-final'), LIMA); c.abertura = 1; } catch (e) { fecho.style.background = '#cccc33'; }
    let ligado = false;
    ScrollTrigger.create({ trigger: '#loja', start: 'top bottom', end: 'bottom bottom', onToggle: s => { if (c) s.isActive ? c.ligar() : (!s.progress && c.parar()); }, onUpdate: s => {
      const curso = (s.progress - .5) / .42; fechoP = gsap.utils.clamp(0, 1, curso);
      if (c) c.abertura = 1 - fechoP;
      const mostrar = fechoP > .86; if (mostrar !== ligado) { ligado = mostrar;
        gsap.to(fecho, { opacity: mostrar ? 1 : 0, pointerEvents: mostrar ? 'auto' : 'none', duration: .35, overwrite: true });
        if (mostrar) gsap.fromTo($$('#fecho > *'), { y: 40 }, { y: 0, duration: .8, stagger: .07, ease: 'power4.out' }); }
    } });
    if (c) new IntersectionObserver(e => e[0].isIntersecting ? c.ligar() : c.parar()).observe($('#cortina-final'));
  }
  /* teclado: ao focar algo numa cena fixa, a rolagem vai até o ponto em que ele aparece */
  if (!parado) {
    const vai = (sec, p) => { const n = $(sec); window.scrollTo({ top: n.getBoundingClientRect().top + scrollY + (n.offsetHeight - innerHeight) * p, behavior: 'instant' }); };
    const aoFocar = (alvo, sec, p, fora) => $(alvo).addEventListener('focusin', e => { if (e.target.matches(':focus-visible') && fora()) vai(sec, p); });
    aoFocar('.hero', 'main', 0, () => scrollY > innerHeight * .4);
    aoFocar('.filme-texto', '#filme', .8, () => filmeP < .6 || filmeP >= 1);
    aoFocar('.visita', '#loja', 0, () => fechoP > .1);
    aoFocar('#fecho', '#loja', 1, () => fechoP < .95);
  }
  $$('[data-anda]').forEach(b => b.addEventListener('click', () => arara.scrollBy({ left: +b.dataset.anda * Math.min(innerWidth * .7, 760), behavior: calmo ? 'auto' : 'smooth' })));
  cabecalho();
})();
