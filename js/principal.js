(() => {
  const raiz = document.documentElement, $ = (s) => document.querySelector(s);
  const topo = $('#topo'), menu = $('#menu'), abrir = $('#abrir'), hero = $('.hero'), heroTexto = $('.hero__texto'), roda = $('.roda'), palco = $('.palco'), fundo = $('.palco__fundo'),
    cena = $('.cena'), aro = $('.aro'), cards = $('.cards'), miolo = $('.miolo'), sombra = $('.sombra'), sobre = $('.sobre');
  const T = PROJETOS.length, N = Math.min(4, T), REPETE = 6; // N = projetos com legenda; REPETE = cards antes e depois, para a meia roda nunca ficar vazia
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
    else c.innerHTML = `<svg viewBox="0 ${p.corte ?? 128} 300 200" preserveAspectRatio="xMidYMid slice">${p.desenho}</svg>`; // desenhos fixos do próprio site
    return c;
  };
  cards.setAttribute('aria-hidden', 'true');
  for (let i = anima ? -REPETE : 0; i < N + (anima ? REPETE : 0); i++) cards.append(novoCard(PROJETOS[((i % T) + T) % T], i));
  PROJETOS.slice(0, N).forEach((p) => miolo.append(el('article', {}, el('p', { textContent: p.tipo }), el('h2', { textContent: p.nome }), el('p', { className: 'legenda', textContent: p.texto || '' }))));
  const lista = [...cards.children], textos = [...miolo.children];

  /* ---------- botão da roleta e tela com todos os projetos ---------- */
  const verTudo = el('button', { className: 'btn miolo__botao', type: 'button', textContent: 'Ver portfólio' }), portfolio = $('#portfolio');
  miolo.append(verTudo);
  PROJETOS.forEach((p, i) => $('.portfolio__lista').append(el('li', {}, novoCard(p, i), el('h3', { textContent: p.nome }), el('p', { textContent: p.tipo }))));
  verTudo.addEventListener('click', () => { portfolio.showModal(); portfolio.scrollTop = 0; lenis?.stop(); });
  $('.portfolio__fechar').addEventListener('click', () => portfolio.close());
  portfolio.addEventListener('close', () => { lenis?.start(); verTudo.focus({ preventScroll: true }); });

  /* ---------- serviços, depoimentos e contato (textos em js/conteudo.js) ---------- */
  const fundos = $('.servicos__fundos'), itens = $('.servicos__lista');
  SERVICOS.forEach((s) => {
    const p = PROJETOS[s.projeto] || PROJETOS[0], foto = s.foto || p.foto;
    if (foto) fundos.append(el('img', { src: foto, alt: '', loading: 'lazy' }));
    else fundos.insertAdjacentHTML('beforeend', `<svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid slice">${p.desenho}</svg>`);
    itens.append(el('li', {}, el('h3', { textContent: s.nome }), el('p', { textContent: s.texto })));
  });
  const linhas = [...itens.children];
  const ativar = (i) => { linhas.forEach((l, k) => l.classList.toggle('ativo', k === i)); [...fundos.children].forEach((f, k) => f.classList.toggle('ativo', k === i)); };
  ativar(0);
  const comMouse = matchMedia('(hover: hover)').matches;
  linhas.forEach((l, i) => l.addEventListener(comMouse ? 'mouseenter' : 'click', () => ativar(i)));

  const previa = new URLSearchParams(location.search).get('previa') === 'depoimentos'; // ?previa=depoimentos mostra o visual, sem dado real
  const falas = DEPOIMENTOS.length ? DEPOIMENTOS : previa ? [1, 2, 3].map((n) => ({ texto: 'Aqui entra a frase real de um cliente, com autorização para publicar.', nome: 'Nome do cliente ' + n, projeto: 'Projeto' })) : [];
  if (falas.length) {
    $('#depoimentos').hidden = false;
    falas.forEach((d) => $('.depoimentos__lista').append(el('blockquote', {}, d.texto, el('cite', { textContent: d.nome + (d.projeto ? ', ' + d.projeto : '') }))));
  }

  const vias = [];
  if (CONTATO.whatsapp) vias.push(['Conversar no WhatsApp', `https://wa.me/${CONTATO.whatsapp}?text=${encodeURIComponent(CONTATO.mensagem)}`]);
  if (CONTATO.instagram) vias.push(['Instagram', `https://www.instagram.com/${CONTATO.instagram}/`]);
  if (CONTATO.email) vias.push(['Email', 'mailto:' + CONTATO.email]);
  vias.forEach(([t, u], i) => {
    const novo = (c) => el('a', { className: c, href: u, textContent: t, target: '_blank', rel: 'noopener' });
    $('.contato__acoes').append(novo(i ? 'btn btn--vazado' : 'btn'));
  });
  if (!vias.length) {
    const b = el('button', { className: 'btn', type: 'button', textContent: 'Começar a conversa' });
    b.onclick = () => { $('.contato__aviso').textContent = 'Aqui abre o WhatsApp ou o Instagram do escritório.'; };
    b.style.cursor = 'pointer'; $('.contato__acoes').append(b);
  }

  /* rodapé: cada item é [texto, link]; vazio não aparece, a não ser na demonstração */
  const C = CONTATO, item = (valor, texto, link, exemplo) => (valor ? [texto, link] : C.demonstracao && exemplo ? [exemplo] : null);
  [['Contato', [item(C.whatsapp, 'WhatsApp', `https://wa.me/${C.whatsapp}`, 'WhatsApp do escritório'), item(C.telefone, C.telefone, 'tel:' + C.telefone.replace(/[^+\d]/g, ''), 'Telefone'), item(C.email, C.email, 'mailto:' + C.email, 'Email')]],
    ['Redes sociais', [item(C.instagram, 'Instagram', `https://www.instagram.com/${C.instagram}/`, 'Instagram'), item(C.facebook, 'Facebook', C.facebook, 'Facebook'), item(C.linkedin, 'LinkedIn', C.linkedin, 'LinkedIn'), item(C.pinterest, 'Pinterest', C.pinterest, 'Pinterest')]],
    ['Endereço', [item(C.endereco, C.endereco, 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(C.endereco), 'Rua, número, bairro e cidade'), item(C.horario, C.horario, '', 'Horário de atendimento'), item(C.registro, C.registro, '', 'Registro profissional')]],
  ].forEach(([titulo, itens]) => {
    const ha = itens.filter(Boolean); if (!ha.length) return;
    $('.rodape__colunas').append(el('div', {}, el('h3', { textContent: titulo }), el('ul', {}, ...ha.map(([t, u]) => el('li', {}, u ? Object.assign(el('a', { href: u, textContent: t }), u.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {}) : t)))));
  });
  $('.ano').textContent = new Date().getFullYear();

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
  const irPara = (y) => (lenis ? lenis.scrollTo(y, { duration: Math.min(3, 1.4 + Math.abs(y - scrollY) / 9000) }) : scrollTo({ top: y, behavior: anima ? 'smooth' : 'auto' }));

  /* ---------- medidas ---------- */
  let H = 0, W = 0, R = 0, passo = 0, cw = 0, ch = 0, alto = 0, giro = 0, espia = 0.22, rodaY = 0, sobreY = 0, destY = 0, procY = 0, procAlt = 0, linhaDe = 0, linhaAte = 0, pontos = [], raioAro = 0, inicios = [];
  const destaque = $('.destaque'), destFoto = $('.destaque__foto'), destTitulo = $('.destaque__titulo'), destDados = $('.destaque__dados'), processo = $('.processo'), etapas = [...document.querySelectorAll('.processo li')],
    passos = $('.passos'), trilho = $('.trilho'), secoes = [...document.querySelectorAll('[data-topo]')];
  const absoluto = (e) => e.getBoundingClientRect().top + scrollY;
  function medir() {
    if (!anima) return;
    H = palco.offsetHeight; W = raiz.clientWidth;
    const cab = topo.offsetHeight;
    espia = parseFloat(getComputedStyle(raiz).getPropertyValue('--espia')) / 100;
    const cel = W < 860;
    ch = cel ? Math.min(H * 0.3, W * 0.54) : Math.min(H * 0.31, W * 0.24); cw = ch * 1.5; // cards horizontais
    alto = cab + H * (cel ? 0.06 : 0.035);               // topo do card que está no centro
    R = Math.min(H - alto - ch / 2, W * 1.5);               // até a borda de baixo da tela: só metade da roda aparece
    passo = 2 * Math.atan((cw * 0.54) / (R - ch / 2)) * (180 / Math.PI); // cantos de dentro sem encostar
    giro = Math.round((N - 1) * H * (1 - espia));           // um card por subida da hero: ela começa com um card reto no centro
    raiz.style.setProperty('--giro', giro + 'px');
    for (const c of lista) { c.style.width = cw + 'px'; c.style.height = ch + 'px'; }
    const r = raioAro = R - ch / 2 - Math.max(14, ch * 0.07);          // disco de dentro
    Object.assign(aro.style, { width: 2 * r + 'px', height: 2 * r + 'px' });
    aro.innerHTML = `<svg viewBox="0 0 ${2 * r} ${2 * r}"><circle cx="${r}" cy="${r}" r="${r - 6}" pathLength="360"/></svg>`;
    miolo.style.width = Math.min(r * 1.45, W * 0.86, 640) + 'px';
    miolo.style.top = alto + ch + (R - ch / 2) * (cel ? 0.3 : 0.25) + 'px';
    /* o botão fica parado abaixo da legenda mais alta, sem sair da tela */
    const maior = Math.max(...textos.map((t) => t.offsetHeight)), folga = H - parseFloat(miolo.style.top) - verTudo.offsetHeight - 20;
    verTudo.style.top = Math.max(maior + 8, Math.min(maior + 30, folga)) + 'px';
    rodaY = absoluto(roda); sobreY = absoluto(sobre); destY = absoluto(destaque); procY = absoluto(processo); procAlt = processo.offsetHeight;
    inicios = secoes.map(absoluto); // medido uma vez: ler posições a cada quadro travaria a animação
    /* a linha vem do topo da tela (no celular, do começo da lista) e termina no último título */
    const pt = passos.getBoundingClientRect().top;
    pontos = etapas.map((l) => { const h = l.firstElementChild; return l.offsetTop + h.offsetTop + h.offsetHeight / 2; });
    linhaDe = cel ? -6 : $('.processo__palco').getBoundingClientRect().top + cab - pt; linhaAte = pontos[pontos.length - 1];
    trilho.style.setProperty('--de', linhaDe + 'px'); trilho.style.setProperty('--ate', linhaAte + 'px');
    desenhar();
  }

  /* ---------- desenho: tudo sai da posição da rolagem ---------- */
  function desenhar() {
    const y = Math.max(0, scrollY), ry = rodaY - y;
    const chega = limite(1 - ry / (H * (1 - espia)));        // 0 = espiando na hero, 1 = tela cheia
    const p = limite(-ry / giro) * (N - 1);                  // projeto no centro
    const base = Math.floor(p), pos = base + entre(p - base, suave(p - base), 0.1); // giro praticamente constante
    const cobre = limite(1 - (sobreY - y) / H);              // Sobre subindo por cima

    const s = suave(chega), sobeRoda = entre(-(alto + H * 0.045), 0, s);
    /* mesma velocidade de giro o tempo todo: subindo da hero, com a roda parada na tela e enquanto o Sobre cobre */
    const porPx = (N - 1) / giro, extra = -(1 - chega) * H * (1 - espia) * porPx + cobre * H * porPx;
    const cx = W / 2, cy = alto + ch / 2 + R + sobeRoda, atual = pos + extra;
    lista.forEach((c) => {
      const a = (Number(c.dataset.i) - atual) * passo, rad = (a * Math.PI) / 180, vis = Math.abs(a) < 150; // só some bem abaixo da tela
      c.style.visibility = vis ? 'visible' : 'hidden';
      if (vis) c.style.transform = `translate3d(${(cx + Math.sin(rad) * R - cw / 2).toFixed(2)}px,${(cy - Math.cos(rad) * R - ch / 2).toFixed(2)}px,0) rotate(${a.toFixed(3)}deg)`;
    });
    const r = raioAro;
    aro.style.transform = `translate3d(${cx - r}px,${cy - r}px,0) rotate(${(-atual * passo).toFixed(3)}deg)`;
    textos.forEach((t, i) => {
      const d = i - pos, o = limite(1.42 - Math.abs(d) * 2.75) * limite((chega - 0.72) / 0.28);
      t.style.opacity = o; t.style.visibility = o ? 'visible' : 'hidden';
      [...t.children].forEach((l, k) => { l.style.transform = `translate3d(0,${(d * (40 + k * 45)).toFixed(1)}px,0)`; }); // as linhas chegam uma depois da outra
    });
    const bt = limite((chega - 0.72) / 0.28); verTudo.style.opacity = bt; verTudo.style.visibility = bt ? 'visible' : 'hidden';
    const curva = (1 - s) * Math.min(H * 0.2, W * 0.24);     // a borda de cima acompanha a curva da roda
    fundo.style.borderRadius = curva > 0.5 ? `50% 50% 0 0 / ${curva}px ${curva}px 0 0` : '0';
    cena.style.transform = cobre ? `scale(${1 - cobre * 0.07})` : 'none';
    sombra.style.opacity = cobre * 0.55;

    hero.style.visibility = chega >= 1 ? 'hidden' : 'visible';
    heroTexto.style.opacity = limite(1 - chega * 1.9); heroTexto.style.transform = `translate3d(0,${(-chega * 90).toFixed(1)}px,0)`;
    /* destaque: a moldura cresce até a tela toda */
    const g = suave(limite((y - destY) / (H * 0.95)));
    if (y > destY - H * 1.2 && y < destY + H * 3) {
      const cel = W < 860, lado = entre(cel ? 20 : W * 0.26, 0, g), cima = entre(cel ? H * 0.28 : H * 0.33, 0, g), baixo = entre(H * 0.08, 0, g);
      destFoto.style.clipPath = g < 1 ? `inset(${cima.toFixed(1)}px ${lado.toFixed(1)}px ${baixo.toFixed(1)}px round ${entre(14, 0, g).toFixed(1)}px)` : 'none';
      destTitulo.style.opacity = limite(1 - g * 2.6);
      const m = limite((g - 0.8) / 0.2); destDados.style.opacity = m; destDados.style.visibility = m ? 'visible' : 'hidden';
    }
    /* como funciona: a bolinha desce, a linha fica para trás e cada texto aparece quando ela chega nele */
    if (y > procY - H * 1.5 && y < procY + procAlt + H) {
    const q = procAlt > H * 1.6 ? limite((y - procY + H * 0.45) / (procAlt - H * 0.8)) : limite((y - procY + H * 0.6) / procAlt), bola = entre(linhaDe, linhaAte, q);
    trilho.style.setProperty('--v', q.toFixed(4)); trilho.style.setProperty('--y', (bola - linhaDe).toFixed(1) + 'px');
    etapas.forEach((l, i) => { const v = suave(limite((bola - pontos[i] + 28) / 64 + (q === 1 ? 1 : 0))); l.style.opacity = v; l.style.transform = v < 1 ? `translate3d(${((1 - v) * 28).toFixed(1)}px,0,0)` : 'none'; });
    }
    /* sem mouse, o serviço ativo é o que está mais perto do meio da tela */
    if (!comMouse && y > inicios[1] - H && y < destY) { let melhor = -1, dist = H * 0.5; linhas.forEach((l, i) => { const c = l.getBoundingClientRect(), d = Math.abs(c.top + c.height / 2 - H * 0.5); if (d < dist) { dist = d; melhor = i; } }); if (melhor >= 0) ativar(melhor); }

    cabecalho(y, chega, g);
  }
  const links = [...menu.children];
  let marcado = '';
  function cabecalho(y, chega, g = 0) {
    const meio = topo.offsetHeight / 2;
    let s = null; secoes.forEach((x, i) => { if (!x.hidden && (anima ? inicios[i] - y : x.getBoundingClientRect().top) < meio) s = x; });
    let tema = s ? s.dataset.topo : chega > 0.96 ? 'roda' : '';
    if (s === destaque && g > 0.75) tema = '';                // foto em tela cheia: volta o degradê
    if (tema) topo.dataset.tema = tema; else delete topo.dataset.tema;
    topo.classList.toggle('claro', tema === 'papel' || tema === 'concreto');
    const id = s ? '#' + s.id : '', aqui = !s ? (chega > 0.6 ? '#projetos' : '#inicio') : ['#sobre', '#contato'].includes(id) ? id : ['#servicos', '#destaque', '#processo'].includes(id) ? '#servicos' : '';
    if (aqui !== marcado) { marcado = aqui; links.forEach((a) => (a.hash === aqui ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'))); }
  }

  /* ---------- links e cliques ---------- */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (a) {
      const alvo = document.querySelector(a.hash); if (!alvo) return;
      e.preventDefault(); fecharMenu();
      irPara(a.hash === '#inicio' ? 0 : absoluto(alvo));
      alvo.tabIndex = -1; alvo.focus({ preventScroll: true });
      return;
    }
    const c = e.target.closest('.cards .card');              // clicar num card do lado traz ele para o centro
    if (c && anima) irPara(rodaY + (limite(Number(c.dataset.i), 0, N - 1) / (N - 1)) * giro);
  });

  if (anima) {
    let pedido = 0;
    lenis?.on('scroll', desenhar);                            // desenha no mesmo quadro em que a página rola
    addEventListener('scroll', () => { pedido ||= requestAnimationFrame(() => { pedido = 0; desenhar(); }); }, { passive: true });
    let larg = 0, altura = 0;
    new ResizeObserver(() => { if (palco.offsetHeight !== altura || raiz.clientWidth !== larg) { altura = palco.offsetHeight; larg = raiz.clientWidth; medir(); medir(); } }).observe(palco);
    let total = 0; new ResizeObserver(() => { const t = document.body.offsetHeight; if (t !== total) { total = t; medir(); } }).observe(document.body);
    addEventListener('load', medir); document.fonts?.ready.then(medir);
  } else {
    const claro = () => cabecalho(scrollY, roda.getBoundingClientRect().top < 40 ? 1 : 0);
    addEventListener('scroll', claro, { passive: true }); claro();
  }
})();
