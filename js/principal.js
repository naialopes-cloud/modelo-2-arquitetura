(() => {
  const raiz = document.documentElement, $ = (s) => document.querySelector(s);
  const topo = $('#topo'), menu = $('#menu'), abrir = $('#abrir'), hero = $('.hero'), heroTexto = $('.hero__texto'), roda = $('.roda'), palco = $('.palco'), fundo = $('.palco__fundo'),
    cena = $('.cena'), aro = $('.aro'), cards = $('.cards'), miolo = $('.miolo'), sombra = $('.sombra'), sobre = $('.sobre');
  const N = PROJETOS.length, REPETE = 5; // cards repetidos antes do primeiro e depois do último, para a meia roda nunca ficar vazia
  const anima = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  const limite = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const entre = (a, b, t) => a + (b - a) * t;
  const suave = (t) => t * t * (3 - 2 * t);

  /* ---------- monta os cards e os textos ---------- */
  const el = (tag, props = {}, ...f) => { const e = Object.assign(document.createElement(tag), props); e.append(...f); return e; };
  const novoCard = (p, i) => {
    const c = el('div', { className: 'card' });
    c.dataset.i = i; c.style.backgroundColor = p.tom;
    if (p.foto) c.append(el('img', { src: p.foto, alt: '', decoding: 'async' }));
    else c.innerHTML = `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">${p.desenho}</svg>`; // desenhos fixos do próprio site
    return c;
  };
  cards.setAttribute('aria-hidden', 'true');
  for (let i = anima ? -REPETE : 0; i < N + (anima ? REPETE : 0); i++) cards.append(novoCard(PROJETOS[((i % N) + N) % N], i));
  PROJETOS.forEach((p) => miolo.append(el('article', {}, el('p', { textContent: p.tipo }), el('h2', { textContent: p.nome }))));
  const lista = [...cards.children], textos = [...miolo.children];

  /* ---------- menu do celular ---------- */
  const fecharMenu = () => { menu.classList.remove('aberto'); topo.classList.remove('com-menu'); abrir.setAttribute('aria-expanded', 'false'); abrir.setAttribute('aria-label', 'Abrir menu'); };
  abrir.addEventListener('click', () => {
    if (menu.classList.contains('aberto')) return fecharMenu();
    menu.classList.add('aberto'); topo.classList.add('com-menu'); abrir.setAttribute('aria-expanded', 'true'); abrir.setAttribute('aria-label', 'Fechar menu');
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('aberto')) { fecharMenu(); abrir.focus(); } });

  /* ---------- rolagem suave ---------- */
  if (anima) raiz.classList.add('anima');
  const lenis = anima && window.Lenis ? new Lenis({ lerp: 0.075, wheelMultiplier: 0.9, autoRaf: true }) : null;
  const irPara = (y) => (lenis ? lenis.scrollTo(y, { duration: 1.6 }) : scrollTo({ top: y, behavior: anima ? 'smooth' : 'auto' }));

  /* ---------- medidas ---------- */
  let H = 0, W = 0, R = 0, passo = 0, cw = 0, ch = 0, alto = 0, giro = 0, espia = 0.22, rodaY = 0, sobreY = 0;
  const absoluto = (e) => e.getBoundingClientRect().top + scrollY;
  function medir() {
    if (!anima) return;
    H = palco.offsetHeight; W = raiz.clientWidth;
    const cab = topo.offsetHeight;
    espia = parseFloat(getComputedStyle(raiz).getPropertyValue('--espia')) / 100;
    const cel = W < 860;
    ch = cel ? Math.min(H * 0.33, W * 0.68) : Math.min(H * 0.34, W * 0.3); cw = ch * 0.75;
    alto = cab + H * (cel ? 0.06 : 0.035);               // topo do card que está no centro
    R = Math.min(H - alto - ch / 2, W * 1.5);               // até a borda de baixo da tela: só metade da roda aparece
    passo = 2 * Math.atan((cw * 0.54) / (R - ch / 2)) * (180 / Math.PI); // cantos de dentro sem encostar
    giro = Math.round(N * Math.max(260, H * 0.42));
    raiz.style.setProperty('--giro', giro + 'px');
    for (const c of lista) { c.style.width = cw + 'px'; c.style.height = ch + 'px'; }
    const r = R - ch / 2 - Math.max(14, ch * 0.07);          // disco de dentro
    Object.assign(aro.style, { width: 2 * r + 'px', height: 2 * r + 'px' });
    aro.innerHTML = `<svg viewBox="0 0 ${2 * r} ${2 * r}"><circle cx="${r}" cy="${r}" r="${r - 6}" pathLength="360"/></svg>`;
    miolo.style.width = Math.min(r * 1.45, W * 0.86, 640) + 'px';
    miolo.style.top = alto + ch + (R - ch / 2) * 0.36 + 'px';
    rodaY = absoluto(roda); sobreY = absoluto(sobre);
    desenhar();
  }

  /* ---------- desenho: tudo sai da posição da rolagem ---------- */
  function desenhar() {
    const y = Math.max(0, scrollY), ry = rodaY - y;
    const chega = limite(1 - ry / (H * (1 - espia)));        // 0 = espiando na hero, 1 = tela cheia
    const p = limite(-ry / giro) * (N - 1);                  // projeto no centro
    const base = Math.floor(p), pos = base + entre(p - base, suave(p - base), 0.65); // descansa um pouco em cada card
    const cobre = limite(1 - (sobreY - y) / H);              // Sobre subindo por cima

    const s = suave(chega), sobeRoda = entre(-(alto + H * 0.045), 0, s), extra = entre(-2, 0, s); // a roda gira enquanto sobe
    const cx = W / 2, cy = alto + ch / 2 + R + sobeRoda, atual = pos + extra;
    lista.forEach((c) => {
      const a = (Number(c.dataset.i) - atual) * passo, rad = (a * Math.PI) / 180, vis = Math.abs(a) < 96;
      c.style.visibility = vis ? 'visible' : 'hidden';
      if (vis) c.style.transform = `translate3d(${(cx + Math.sin(rad) * R - cw / 2).toFixed(2)}px,${(cy - Math.cos(rad) * R - ch / 2).toFixed(2)}px,0) rotate(${a.toFixed(3)}deg)`;
    });
    const r = aro.offsetWidth / 2;
    aro.style.transform = `translate3d(${cx - r}px,${cy - r}px,0) rotate(${(-atual * passo).toFixed(3)}deg)`;
    textos.forEach((t, i) => {
      const d = i - pos, o = limite(1.35 - Math.abs(d) * 2.9) * limite((chega - 0.72) / 0.28);
      t.style.opacity = o; t.style.visibility = o ? 'visible' : 'hidden'; t.style.transform = `translate3d(0,${(d * 46).toFixed(1)}px,0)`;
    });
    const curva = (1 - s) * Math.min(H * 0.2, W * 0.24);     // a borda de cima acompanha a curva da roda
    fundo.style.borderRadius = curva > 0.5 ? `50% 50% 0 0 / ${curva}px ${curva}px 0 0` : '0';
    cena.style.transform = cobre ? `scale(${1 - cobre * 0.07})` : 'none';
    sombra.style.opacity = cobre * 0.55;

    hero.style.visibility = chega >= 1 ? 'hidden' : 'visible';
    heroTexto.style.opacity = limite(1 - chega * 1.9); heroTexto.style.transform = `translate3d(0,${(-chega * 90).toFixed(1)}px,0)`;
    cabecalho(y, chega);
  }
  const links = [...menu.children];
  let marcado = '';
  function cabecalho(y, chega) {
    const meio = topo.offsetHeight / 2, noSobre = sobreY - y < meio;
    topo.classList.toggle('claro', noSobre); topo.classList.toggle('sobre-roda', !noSobre && chega > 0.96);
    const aqui = noSobre ? '#sobre' : chega > 0.6 ? '#projetos' : '#inicio';
    if (aqui !== marcado) { marcado = aqui; links.forEach((a) => (a.hash === aqui ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
  }

  /* ---------- links e cliques ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      const alvo = document.querySelector(a.hash); if (!alvo) return;
      e.preventDefault(); fecharMenu();
      const y = a.hash === '#inicio' ? 0 : a.hash === '#contato' ? absoluto(alvo) - innerHeight * 0.6 : absoluto(alvo);
      irPara(Math.max(a.hash === '#contato' ? absoluto(sobre) : 0, y));
      if (a.hash !== '#contato') { alvo.tabIndex = -1; alvo.focus({ preventScroll: true }); }
      return;
    }
    const c = e.target.closest('.anima .card');              // clicar num card do lado traz ele para o centro
    if (c) irPara(rodaY + (limite(Number(c.dataset.i), 0, N - 1) / (N - 1)) * giro);
  });

  if (anima) {
    let pedido = 0;
    addEventListener('scroll', () => { pedido ||= requestAnimationFrame(() => { pedido = 0; desenhar(); }); }, { passive: true });
    let larg = 0, altura = 0;
    new ResizeObserver(() => { if (palco.offsetHeight !== altura || raiz.clientWidth !== larg) { altura = palco.offsetHeight; larg = raiz.clientWidth; medir(); medir(); } }).observe(palco);
    addEventListener('load', medir); document.fonts?.ready.then(medir);
  } else {
    const claro = () => topo.classList.toggle('claro', sobre.getBoundingClientRect().top < 40);
    addEventListener('scroll', claro, { passive: true }); claro();
  }
})();
