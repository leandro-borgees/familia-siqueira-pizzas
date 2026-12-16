(() => {
  const WA = '5511993276865';
  const doc = document.documentElement;
  doc.classList.add('js');
  document.querySelectorAll('[data-ano]').forEach(e => e.textContent = new Date().getFullYear());
  const link = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  // Eventos de analytics sem dados pessoais. Só enviam se já existir dataLayer/gtag configurado.
  const track = (nome, extra = {}) => { try { (window.dataLayer = window.dataLayer || []).push({ event: nome, ...extra }); } catch (e) {} };

  // cada área inicializa isolada: se uma falhar ou não existir na página, as outras continuam
  const secao = (nome, fn) => { try { fn(); } catch (e) { console.error('[' + nome + ']', e); } };

  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = link(a.dataset.wa);
    a.addEventListener('click', () => track('clique_whatsapp', { origem: a.dataset.origem || 'pagina' }));
  });

  // cabeçalho
  const porQuadro = fn => { let p = false; return () => { if (p) return; p = true; requestAnimationFrame(() => { p = false; fn(); }); }; };
  secao('cabecalho', () => {
    const topo = document.getElementById('topo');
    // histerese: fica sólido após 32px e só volta a transparente perto do topo
    let solido = false;
    const medir = () => { const s = solido ? scrollY > 8 : scrollY > 32; if (s !== solido) topo.classList.toggle('solido', solido = s); };
    addEventListener('scroll', porQuadro(medir), { passive: true }); medir();
  });
  // página ativa (menu e barra inferior), pela rota: ignora parâmetros e trata "/" como index.html
  secao('rota', () => {
    const arq = p => p.split('/').pop() || 'index.html';
    const marcar = () => {
      const aqui = arq(location.pathname);
      document.querySelectorAll('.menu a, .abas a').forEach(a => {
        const u = new URL(a.href);
        const ativo = arq(u.pathname) === aqui && (!u.hash || u.hash === location.hash);
        const exp = a.closest('.menu') && location.hash === '#experiencia' && aqui === 'index.html';
        if (ativo && !(exp && !u.hash)) a.setAttribute('aria-current', u.hash ? 'location' : 'page'); else a.removeAttribute('aria-current');
      });
    };
    addEventListener('hashchange', marcar); marcar();
  });

  // revelação ao rolar: só esconde o que está abaixo da tela e só depois que o observador existe
  secao('revelacao', () => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const grupos = {
      'rev-sobe': '.bloco-cab,.cd-lista,.fecho-in',
      'rev-foto': '.cd-foto',
      'rev-fade': '.vitrine,.depo-faixa .depo,.faq-mestre,.cd-rodizio .cx',
      'rev-grupo': '.familia,.como,.duas,.fim-texto,.fim-foto'
    };
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    Object.entries(grupos).forEach(([tipo, sel]) => document.querySelectorAll(sel).forEach(el => {
      if (el.getBoundingClientRect().top < innerHeight * .94) return;
      el.classList.add('rev', tipo); io.observe(el);
    }));
  });

  // diálogos
  const travar = on => document.body.classList.toggle('travado', on);
  let acionador = null;
  const abrir = d => { if (!d.open) { document.querySelectorAll('dialog[open]').forEach(o => o.close()); acionador = document.activeElement; d.showModal(); travar(true); window.__sincVideos && window.__sincVideos(); } };
  document.querySelectorAll('dialog').forEach(d => {
    d.addEventListener('close', () => { travar(false); d.querySelectorAll('video').forEach(v => v.pause()); if (acionador && document.contains(acionador)) acionador.focus({ preventScroll: true }); });
    let noFundo = false;
    d.addEventListener('pointerdown', e => { noFundo = e.target === d; });
    d.addEventListener('click', e => { if (e.target === d && noFundo && d.id !== 'orc') d.close(); noFundo = false; });
    d.querySelectorAll('[data-fechar]').forEach(b => b.addEventListener('click', () => d.close()));
  });

  secao('orcamento', () => {
  // orçamento (um único formulário, igual em todas as páginas)
  const orc = document.getElementById('orc');
  const form = document.getElementById('form-orc');
  const $f = id => document.getElementById(id);
  const nomeEl = $f('f-nome'), dataEl = $f('f-data'), adef = $f('f-adefinir'), convEl = $f('f-conv'), localEl = $f('f-local'), outroEl = $f('f-outro'), obsEl = $f('f-obs');
  const radios = [...form.querySelectorAll('input[name=tipo]')];
  const tipoAtual = () => (radios.find(r => r.checked) || {}).value || '';
  const hojeLocal = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()); };
  // rascunho só na aba atual (sessionStorage): some quando a aba é fechada; nunca vai para analytics
  const RASC = 'siqueira:orcamento';
  const salvar = () => { try { sessionStorage.setItem(RASC, JSON.stringify({ nome: nomeEl.value, tipo: tipoAtual(), outro: outroEl.value, data: dataEl.value, adef: adef.checked, conv: convEl.value, local: localEl.value, obs: obsEl.value })); } catch (e) {} };
  const refletir = () => {
    dataEl.disabled = adef.checked;
    $f('oc-outro').classList.toggle('on', tipoAtual() === 'Outro');
    outroEl.tabIndex = tipoAtual() === 'Outro' ? 0 : -1;
    form.querySelectorAll('[data-conv]').forEach(x => x.setAttribute('aria-pressed', x.dataset.conv === convEl.value.trim()));
  };
  const restaurar = () => {
    let s = null; try { s = JSON.parse(sessionStorage.getItem(RASC)); } catch (e) {}
    if (s) {
      nomeEl.value = s.nome || ''; outroEl.value = s.outro || ''; convEl.value = s.conv || ''; localEl.value = s.local || ''; obsEl.value = s.obs || '';
      adef.checked = !!s.adef; dataEl.value = !s.adef && s.data >= hojeLocal() ? s.data : '';
      radios.forEach(r => r.checked = r.value === s.tipo);
    }
    refletir();
  };
  const regras = {
    nome: () => nomeEl.value.trim() ? '' : 'Informe seu nome para continuarmos.',
    tipo: () => tipoAtual() ? '' : 'Selecione o tipo de evento.',
    data: () => adef.checked || (/^\d{4}-\d{2}-\d{2}$/.test(dataEl.value) && dataEl.value >= hojeLocal()) ? '' : dataEl.value && dataEl.value < hojeLocal() ? 'Essa data já passou. Escolha a partir de hoje.' : 'Informe uma data ou indique que ainda não definiu.',
    conv: () => { const v = convEl.value.trim(); return !v || /^0*[1-9]\d*$/.test(v) ? '' : 'Informe uma quantidade válida de convidados.'; },
    local: () => localEl.value.trim() ? '' : 'Conte em qual cidade ou bairro será o evento.'
  };
  const alvo = { nome: nomeEl, tipo: radios[0], data: dataEl, conv: convEl, local: localEl };
  const setErro = (k, msg) => {
    $f('e-' + k).textContent = msg;
    (k === 'tipo' ? radios : [alvo[k]]).forEach(e => e.setAttribute('aria-invalid', !!msg));
    $f('e-' + k).closest('.oc-campo').classList.toggle('tem-erro', !!msg);
  };
  const revalidar = () => {
    Object.keys(regras).forEach(k => { if ($f('e-' + k).textContent) setErro(k, regras[k]()); });
    if (!form.querySelector('.tem-erro')) $f('oc-aviso').textContent = '';
  };
  const telaOrc = fim => { $f('oc-campos').hidden = fim; $f('oc-fim').hidden = !fim; };
  restaurar();
  let tocou = false;
  const mudou = () => {
    if (!tocou) { tocou = true; track('inicio_preenchimento_orcamento'); }
    refletir(); revalidar(); salvar();
  };
  form.addEventListener('input', mudou);
  form.addEventListener('change', e => { if (e.target === adef && adef.checked) dataEl.value = ''; mudou(); });
  form.querySelectorAll('[data-conv]').forEach(b => b.addEventListener('click', () => { convEl.value = b.dataset.conv; mudou(); }));
  document.querySelectorAll('[data-open-orc]').forEach(b => b.addEventListener('click', () => {
    const o = b.dataset.origem || 'pagina';
    track('clique_orcamento', { origem: o }); if (window.__viuVideo) track('orcamento_apos_video', { origem: o }); track('abertura_formulario', { origem: o });
    dataEl.min = hojeLocal(); telaOrc(false); abrir(orc);
    $f('orc-t').focus({ preventScroll: true });
    orc.scrollTop = 0; orc.querySelector('.oc-corpo').scrollTop = 0;
  }));
  orc.addEventListener('close', () => track('fechamento_formulario'));
  form.querySelector('[data-wa]').addEventListener('click', () => track('contato_direto_whatsapp'));
  $f('oc-voltar').addEventListener('click', () => { telaOrc(false); nomeEl.focus(); });
  document.querySelectorAll('[data-track]').forEach(a => a.addEventListener('click', () => track(a.dataset.track, a.dataset.origem ? { origem: a.dataset.origem } : {})));
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    track('tentativa_envio_orcamento');
    const ruins = Object.keys(regras).filter(k => { const m = regras[k](); setErro(k, m); return m; });
    $f('oc-aviso').textContent = ruins.length ? (ruins.length === 1 ? 'Falta só um detalhe.' : 'Faltam alguns detalhes. Marcamos os campos abaixo.') : '';
    if (ruins.length) {
      track('erro_validacao_orcamento', { campos: ruins.join(',') });
      const el = alvo[ruins[0]];
      el.focus({ preventScroll: true });
      el.closest('.oc-campo').scrollIntoView({ block: 'center' });
      return;
    }
    const tipo = tipoAtual(), outro = outroEl.value.trim(), conv = convEl.value.trim(), obs = obsEl.value.trim();
    const L = ['Olá! Conheci a Família Siqueira Pizzas pelo site e gostaria de solicitar um orçamento para meu evento.', '',
      'Nome: ' + nomeEl.value.trim(),
      'Tipo de evento: ' + (tipo === 'Outro' ? 'Outro evento' + (outro ? ' (' + outro + ')' : '') : tipo),
      'Data desejada: ' + (adef.checked ? 'a definir' : dataEl.value.split('-').reverse().join('/')),
      'Quantidade estimada de convidados: ' + (conv ? Number(conv) + (Number(conv) === 1 ? ' pessoa' : ' pessoas') : 'a definir'),
      'Local: ' + localEl.value.trim()];
    if (obs) L.push('Informações adicionais: ' + obs);
    L.push('', 'Gostaria de conhecer melhor os valores e detalhes do rodízio.');
    const url = link(L.join('\n'));
    $f('oc-link').href = url;
    window.open(url, '_blank', 'noopener');
    track('encaminhamento_whatsapp', { origem: 'formulario' });
    telaOrc(true);
    $f('oc-fim').querySelector('h2').focus({ preventScroll: true });
  });

  form.addEventListener('focusin', e => { if (e.target.matches('input:not([type=radio]):not([type=checkbox]),textarea') && matchMedia('(pointer:coarse)').matches) setTimeout(() => e.target.scrollIntoView({ block: 'center' }), 300); });
  });

  // mídias (acervo em data.js)
  const CAT = window.CATEGORIAS || {};
  const M = (window.MIDIAS || []).filter(m => m.publico !== false).sort((a, b) => a.ordem - b.ordem);
  const ehVideo = m => m.tipo === 'video';
  const card = (m, sizes) => {
    const v = ehVideo(m);
    const img = v ? `src="${m.poster}"` : `src="img/web/${m.arq}-m.webp" srcset="img/web/${m.arq}-m.webp ${m.wm}w, img/web/${m.arq}-l.webp ${m.w}w" sizes="${sizes}"`;
    return `<button class="slide ${v ? 'e-video' : 'e-foto'}${m.w > m.h ? ' hz' : ''}" type="button" data-id="${m.id}"${m.preview ? ` data-preview="${m.preview}"` : ''} aria-label="${v ? 'Assistir ao vídeo' : 'Ampliar a foto'}: ${m.titulo}${v && m.dur ? ', ' + m.dur : ''}">`
      + `<span class="slide-img"><img ${img} alt="${m.alt}" width="${m.w}" height="${m.h}" loading="lazy" decoding="async" fetchpriority="low"${m.pos ? ` style="object-position:${m.pos}"` : ''}>${v ? '<span class="play" aria-hidden="true"></span>' + (m.dur ? `<span class="dur">${m.dur}</span>` : '') : ''}</span>`
      + `<span class="slide-leg"><b>${m.titulo}</b><small>${m.desc}</small></span></button>`;
  };
  const semMidia = el => { el.innerHTML = '<p class="vazio">Em breve, mais registros dos nossos eventos. Veja agora no <a href="https://www.instagram.com/familiasiqueirapizzas/" target="_blank" rel="noopener">Instagram oficial</a>.</p>'; };
  const limpaQuebradas = el => el.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.closest('.slide')?.remove(); }, true);

  // página inicial: mídia principal + seleção
  const vit = document.getElementById('vitrine');
  const naHome = M.filter(m => m.home).sort((a, b) => a.home - b.home).slice(0, 5);
  if (vit) {
    if (!naHome.length) semMidia(vit);
    else {
      vit.innerHTML = card(naHome[0], '(max-width:859px) 92vw, 340px') + `<div class="vit-resto" id="vit-resto">${naHome.slice(1).map(m => card(m, '(max-width:859px) 36vw, 190px')).join('')}</div>`;
      limpaQuebradas(vit);
      const car = document.getElementById('vit-resto'), pontos = document.getElementById('pontos');
      pontos.innerHTML = naHome.slice(1).map(() => '<i></i>').join('');
      const atual = () => {
        const max = car.scrollWidth - car.clientWidth, n = pontos.children.length;
        const idx = max > 0 ? Math.round(car.scrollLeft / max * (n - 1)) : 0;
        [...pontos.children].forEach((d, k) => d.classList.toggle('on', k === idx));
      };
      car.addEventListener('scroll', porQuadro(atual), { passive: true }); atual();
    }
  }

  // galeria completa com filtros
  const gal = document.getElementById('galeria');
  let lista = M, mostrados = 0;
  const POR = 24;
  if (gal) {
    const mais = document.getElementById('mais'), filtro = document.getElementById('filtro'), conta = document.getElementById('conta');
    if (!M.length) { semMidia(gal); } else {
      const opcoes = [['todos', 'Todos', () => true], ['foto', 'Fotos', m => !ehVideo(m)], ['video', 'Vídeos', ehVideo],
        ...Object.entries(CAT).map(([k, nome]) => [k, nome, m => m.cat === k]).filter(o => M.filter(o[2]).length >= 3)]
        .filter(o => M.some(o[2]));
      filtro.innerHTML = opcoes.map(([k, nome], n) => `<button type="button" data-f="${k}" aria-pressed="${!n}"${n ? '' : ' class="on"'}>${nome}</button>`).join('');
      filtro.hidden = opcoes.length < 2;
      const feitos = new Map();
      const criar = m => { if (!feitos.has(m.id)) { const t = document.createElement('template'); t.innerHTML = card(m, '(max-width:679px) 47vw, (max-width:1023px) 31vw, 270px'); feitos.set(m.id, t.content.firstElementChild); } return feitos.get(m.id); };
      const render = reset => {
        if (reset) mostrados = 0;
        const prox = lista.slice(mostrados, mostrados + POR);
        if (reset) gal.replaceChildren(...prox.map(criar)); else gal.append(...prox.map(criar));
        [...gal.children].slice(mostrados).forEach((el, k) => { el.style.setProperty('--n', Math.min(k, 8)); if (!mostrados && k < 3) Object.assign(el.querySelector('img'), { loading: 'eager', fetchPriority: 'auto' }); });
        mostrados += prox.length;
        mais.hidden = mostrados >= lista.length;
        conta.textContent = lista.length + (lista.length === 1 ? ' registro' : ' registros');
      };
      mais.addEventListener('click', () => render(false));
      filtro.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        filtro.querySelectorAll('button').forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
        const op = opcoes.find(o => o[0] === b.dataset.f);
        lista = M.filter(op[2]);
        gal.classList.toggle('todos', op[0] === 'todos');
        gal.classList.remove('anima');
        render(true);
        void gal.offsetWidth; gal.classList.add('anima');
        track('portfolio_filtro', { filtro: op[0] });
      });
      render(true);
      limpaQuebradas(gal);
    }
  }

  secao('visualizador', () => {
  // visualizador (fotos e vídeos; também usado pelo cardápio)
  const lb = document.getElementById('lb'), box = document.getElementById('lb-midia'), leg = document.getElementById('lb-leg'), posEl = document.getElementById('lb-pos');
  let seq = [], pos = 0;
  const mostrar = () => {
    const m = seq[pos];
    box.querySelectorAll('video').forEach(v => v.pause());
    box.textContent = '';
    box.classList.remove('carregando');
    let el;
    if (ehVideo(m)) {
      el = document.createElement('video');
      Object.assign(el, { controls: true, playsInline: true, preload: 'none', poster: m.poster, src: m.src });
      el.setAttribute('playsinline', ''); el.setAttribute('aria-label', m.alt || m.titulo);
      el.style.aspectRatio = m.w + '/' + m.h; el.style.setProperty('--ar', m.w / m.h);
      el.addEventListener('play', () => { window.__viuVideo = true; track('visualizacao_video', { titulo: m.titulo }); }, { once: true });
      el.addEventListener('ended', () => track('video_completo', { titulo: m.titulo }));
      const espera = on => box.classList.toggle('carregando', on);
      el.addEventListener('waiting', () => espera(true));
      el.addEventListener('play', () => { if (el.readyState < 3) espera(true); });
      ['playing', 'pause', 'canplay'].forEach(t => el.addEventListener(t, () => espera(false)));
      el.addEventListener('error', () => {
        if (!box.contains(el)) return;
        espera(false); track('video_erro', { onde: 'visualizador' });
        const av = document.createElement('div');
        av.className = 'lb-erro'; av.setAttribute('role', 'alert');
        av.innerHTML = '<p>Não conseguimos carregar este vídeo agora.</p><button type="button">Tentar de novo</button>';
        av.querySelector('button').addEventListener('click', mostrar);
        box.replaceChildren(av);
      });
    } else {
      el = document.createElement('img');
      el.src = `img/web/${m.arq}-l.webp`; el.alt = m.alt;
      if (m.w) { el.width = m.w; el.height = m.h; }
    }
    box.append(el);
    leg.textContent = m.titulo + (m.desc ? ' · ' + m.desc : '');
    posEl.textContent = (pos + 1) + ' / ' + seq.length;
    lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = seq.length < 2;
  };
  const passo = d => { pos = (pos + d + seq.length) % seq.length; mostrar(); track('portfolio_navegacao'); };
  document.addEventListener('click', e => {
    const pf = e.target.closest('.prato-foto');
    if (pf) {
      seq = [...document.querySelectorAll('.prato-foto')].filter(b => !b.closest('[data-cat]').hidden).map(b => ({ tipo: 'foto', arq: b.dataset.arq, titulo: b.dataset.titulo, desc: b.dataset.categoria, alt: b.querySelector('img').alt, el: b }));
      pos = seq.findIndex(m => m.el === pf); if (pos < 0) return; mostrar(); abrir(lb); track('abertura_galeria', { origem: 'cardapio' }); return;
    }
    const s = e.target.closest('.slide'); if (!s) return;
    seq = s.closest('#galeria') ? lista : naHome;
    pos = seq.findIndex(m => m.id === s.dataset.id);
    if (pos < 0) return;
    s.focus({ preventScroll: true });
    track('abertura_galeria', { origem: s.closest('#galeria') ? 'eventos' : 'home' });
    mostrar(); abrir(lb);
  });
  lb.querySelector('.lb-prev').addEventListener('click', () => passo(-1));
  lb.querySelector('.lb-next').addEventListener('click', () => passo(1));
  lb.addEventListener('keydown', e => { if (seq.length < 2 || e.target.tagName === 'VIDEO') return; if (e.key === 'ArrowRight') passo(1); if (e.key === 'ArrowLeft') passo(-1); });
  lb.addEventListener('close', () => { box.textContent = ''; });
  // gesto de deslizar: só horizontal e fora do vídeo, para não disputar com os controles
  let x0 = null, y0 = 0;
  lb.addEventListener('touchstart', e => { x0 = e.touches.length === 1 && !e.target.closest('video,button') ? e.touches[0].clientX : null; y0 = e.touches[0].clientY; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 === null || seq.length < 2) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; if (Math.abs(dx) > 50 && Math.abs(dx) > 1.5 * Math.abs(dy)) passo(dx < 0 ? 1 : -1); x0 = null; });
  });

  secao('cardapio', () => {
  // cardápio: os links de categoria são âncoras; aqui só marcamos qual está à vista
  const seletor = document.getElementById('seletor');
  if (seletor) {
    const links = [...seletor.querySelectorAll('a[data-c]')], doces = document.getElementById('doces');
    const marcar = () => {
      const fim = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      const atual = fim || doces.getBoundingClientRect().top < innerHeight * .45 ? 'doces' : 'salgadas';
      links.forEach(l => l.dataset.c === atual ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'));
    };
    addEventListener('scroll', porQuadro(marcar), { passive: true }); addEventListener('hashchange', marcar); marcar();
  }
  });

  secao('audiovisual', () => {
  // ===== vídeo do hero + prévia de eventos: um único gerenciador (nunca dois vídeos ao mesmo tempo) =====
  const H = window.HERO, hm = document.getElementById('hero-midia'), heroSec = document.querySelector('.hero');
  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  const lento = () => navigator.connection && (navigator.connection.saveData || /(^|-)2g$/.test(navigator.connection.effectiveType || ''));
  const Q = { hero: null, heroVis: true, heroUser: false, prev: null, prevVis: false };
  const modalAberto = () => [...document.querySelectorAll('dialog')].some(d => d.open);
  // play() é assíncrono: se a vontade mudou enquanto ele resolvia, o sync seguinte pausa
  const tocar = v => {
    if (v.__tocando) return; v.__tocando = true;
    const p = v.play();
    if (p && p.then) p.then(() => { v.__tocando = false; sync(); }, e => { v.__tocando = false; if (e && e.name === 'NotAllowedError' && v === Q.hero) { Q.heroUser = true; pintaPausa(); } });
    else v.__tocando = false;
  };
  let pintaPausa = () => {};
  const sync = () => {
    const livre = !document.hidden && !modalAberto();
    const base = livre && !reduz.matches;
    const h = Q.hero, pv = Q.prev;
    if (h) { const quer = livre && (!reduz.matches || (Q.heroManual && Q.heroManual())) && Q.heroVis && !Q.heroUser; if (quer && h.paused) tocar(h); if (!quer && !h.paused) h.pause(); }
    if (pv) { const quer = base && Q.prevVis && !Q.heroVis; if (quer && pv.paused) tocar(pv); if (!quer && !pv.paused) pv.pause(); }
  };
  document.addEventListener('visibilitychange', () => { if (document.hidden) document.querySelectorAll('#lb video').forEach(x => x.pause()); sync(); });
  reduz.addEventListener && reduz.addEventListener('change', sync);
  window.__sincVideos = sync;
  document.querySelectorAll('dialog').forEach(d => { d.addEventListener('close', () => setTimeout(sync, 60)); });
  const ic = on => `<svg viewBox="0 0 24 24" aria-hidden="true">${on ? '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>' : '<path d="M8 5l11 7-11 7z"/>'}</svg>`;

  if (H && H.desktop && hm && heroSec) {
    // automático só quando não há pedido de menos movimento nem de economia de dados; fora disso, só se a pessoa tocar no play
    const automatico = !lento() && !reduz.matches;
    let v = null, manual = false;
    Q.heroUser = !automatico;
    const p = document.createElement('button');
    p.type = 'button'; p.className = 'hero-pausa'; p.hidden = automatico;
    pintaPausa = () => { p.hidden = false; p.setAttribute('aria-label', Q.heroUser ? 'Reproduzir o vídeo' : 'Pausar o vídeo'); p.innerHTML = ic(!Q.heroUser); };
    if (!automatico) pintaPausa();
    heroSec.append(p);
    const falhou = () => { if (v) v.remove(); v = null; Q.hero = null; Q.heroUser = true; heroSec.classList.remove('video-on'); p.hidden = true; track('video_erro', { onde: 'hero' }); };
    const iniciar = () => {
      if (v) return;
      v = document.createElement('video');
      v.className = 'hero-video'; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'auto'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      v.src = matchMedia('(max-width: 859px)').matches ? H.mobile : H.desktop; // só uma das versões é baixada
      const revelar = () => { heroSec.classList.add('video-on'); pintaPausa(); };
      // a foto fica até existir um quadro de vídeo de verdade na tela
      v.addEventListener('playing', () => { v.requestVideoFrameCallback ? v.requestVideoFrameCallback(revelar) : v.addEventListener('timeupdate', revelar, { once: true }); }, { once: true });
      v.addEventListener('error', falhou);
      hm.append(v); Q.hero = v;
      sync();
    };
    p.addEventListener('click', () => {
      Q.heroUser = !Q.heroUser; pintaPausa();
      track('hero_video_' + (Q.heroUser ? 'pausa' : 'retoma'));
      if (!Q.heroUser) { manual = true; iniciar(); if (v) tocar(v); } else { manual = false; }
      sync();
    });
    Q.heroManual = () => manual;
    // histerese: liga com 35% do Hero visível, desliga abaixo de 15%
    const ver = r => { Q.heroVis = Q.heroVis ? r >= .15 : r >= .35; sync(); };
    if ('IntersectionObserver' in window) new IntersectionObserver(es => ver(es[0].isIntersecting ? es[0].intersectionRatio : 0), { threshold: [0, .15, .35] }).observe(heroSec);
    else addEventListener('scroll', () => { const b = heroSec.getBoundingClientRect(); ver(Math.max(0, Math.min(b.bottom, innerHeight) - Math.max(b.top, 0)) / b.height); }, { passive: true });
    if (automatico) {
      const quando = () => (window.requestIdleCallback || (f => setTimeout(f, 800)))(iniciar, { timeout: 2500 });
      document.readyState === 'complete' ? quando() : addEventListener('load', quando, { once: true });
    }
  }

  // prévia silenciosa do card de vídeo em Nossos eventos (só com o Hero fora da tela)
  const cardPrev = document.querySelector('#vitrine .slide[data-preview]');
  if (cardPrev && !lento() && !reduz.matches && 'IntersectionObserver' in window) {
    const pv = document.createElement('video');
    pv.className = 'slide-prev'; pv.muted = true; pv.defaultMuted = true; pv.loop = true; pv.playsInline = true; pv.preload = 'none'; pv.setAttribute('aria-hidden', 'true'); pv.tabIndex = -1;
    pv.setAttribute('muted', ''); pv.setAttribute('playsinline', '');
    let pronto = false;
    pv.addEventListener('playing', () => cardPrev.classList.add('prev-on'));
    pv.addEventListener('pause', () => cardPrev.classList.remove('prev-on'));
    pv.addEventListener('error', () => { pv.remove(); Q.prev = null; });
    new IntersectionObserver(es => {
      Q.prevVis = es[0].isIntersecting;
      if (Q.prevVis && !pronto) { pronto = true; pv.src = cardPrev.dataset.preview; pv.preload = 'auto'; cardPrev.querySelector('.slide-img img').after(pv); Q.prev = pv; }
      sync();
    }, { threshold: .55 }).observe(cardPrev);
  }
  });


})();
