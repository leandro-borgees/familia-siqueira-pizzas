(() => {
  const WA = '5511993276865';
  const doc = document.documentElement;
  doc.classList.add('js');
  document.querySelectorAll('[data-ano]').forEach(e => e.textContent = new Date().getFullYear());
  const link = t => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
  // Eventos de analytics sem dados pessoais. Só enviam se já existir dataLayer/gtag configurado.
  const track = (nome, extra = {}) => { try { (window.dataLayer = window.dataLayer || []).push({ event: nome, ...extra }); } catch (e) {} };

  document.querySelectorAll('[data-wa]').forEach(a => {
    a.href = link(a.dataset.wa);
    a.addEventListener('click', () => track('clique_whatsapp', { origem: a.dataset.origem || 'pagina' }));
  });

  // cabeçalho
  const topo = document.getElementById('topo');
  const onScroll = () => topo.classList.toggle('solido', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // revelação ao rolar
  const rev = document.querySelectorAll('.bloco-cab,.familia,.como,.depo-faixa .depo,.duas,.pratos,.fecho-in,.fim-texto,.fim-foto,.faq-mestre,.carrossel-wrap');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('vis'); io.unobserve(e.target); } }), { threshold: .12 });
    rev.forEach(el => { el.classList.add('rev'); io.observe(el); });
  }

  // diálogos
  const travar = on => document.body.classList.toggle('travado', on);
  let acionador = null;
  const abrir = d => { if (!d.open) { acionador = document.activeElement; d.showModal(); travar(true); window.__sincVideos && window.__sincVideos(); } };
  document.querySelectorAll('dialog').forEach(d => {
    d.addEventListener('close', () => { travar(false); d.querySelectorAll('video').forEach(v => v.pause()); if (acionador && document.contains(acionador)) acionador.focus({ preventScroll: true }); });
    d.addEventListener('click', e => { if (e.target === d) d.close(); });
    d.querySelectorAll('[data-fechar]').forEach(b => b.addEventListener('click', () => d.close()));
  });

  // orçamento
  const orc = document.getElementById('orc');
  const form = document.getElementById('form-orc');
  const dataEl = form.querySelector('#f-data'), adef = form.querySelector('#f-adefinir');
  const hoje = new Date(); hoje.setMinutes(hoje.getMinutes() - hoje.getTimezoneOffset());
  dataEl.min = hoje.toISOString().slice(0, 10);
  adef.addEventListener('change', () => { dataEl.disabled = adef.checked; if (adef.checked) { dataEl.value = ''; setErro(dataEl, ''); } });
  document.querySelectorAll('[data-open-orc]').forEach(b => b.addEventListener('click', () => { const o = b.dataset.origem || 'pagina'; track('clique_orcamento', { origem: o }); track('abertura_formulario', { origem: o }); abrir(orc); }));
  form.querySelectorAll('[data-conv]').forEach(b => b.addEventListener('click', () => { form.conv.value = b.dataset.conv; setErro(form.conv, ''); form.querySelectorAll('[data-conv]').forEach(x => x.classList.toggle('on', x === b)); }));
  form.conv.addEventListener('input', () => form.querySelectorAll('[data-conv]').forEach(x => x.classList.toggle('on', x.dataset.conv === form.conv.value.trim())));
  let tocou = false; form.addEventListener('input', () => { if (!tocou) { tocou = true; track('interacao_formulario'); } }, { once: false });
  document.querySelectorAll('[data-track]').forEach(a => a.addEventListener('click', () => track(a.dataset.track, a.dataset.origem ? { origem: a.dataset.origem } : {})));
  const setErro = (el, msg) => { const e = document.getElementById('e-' + el.id.replace('f-', '').replace('conv', 'conv')); if (e) e.textContent = msg; el.setAttribute('aria-invalid', msg ? 'true' : 'false'); };
  form.addEventListener('submit', ev => {
    ev.preventDefault();
    const nome = form.nome.value.trim(), conv = form.conv.value.trim(), data = dataEl.value, local = form.local.value.trim(), tipo = (form.querySelector('input[name=tipo]:checked') || {}).value || '';
    let ok = true;
    setErro(form.nome, ''); setErro(dataEl, ''); setErro(form.conv, '');
    if (nome.length < 2) { setErro(form.nome, 'Informe seu nome.'); ok = false; }
    if (!adef.checked && data) {
      if (isNaN(Date.parse(data))) { setErro(dataEl, 'Data inválida.'); ok = false; }
      else if (data < dataEl.min) { setErro(dataEl, 'Escolha uma data a partir de hoje.'); ok = false; }
    }
    if (conv) {
      const n = Number(conv);
      if (!/^\d+$/.test(conv) || n < 1 || n > 5000) { setErro(form.conv, 'Use um número de 1 a 5000.'); ok = false; }
    }
    if (!ok) { track('erro_validacao_formulario', { campos: form.querySelectorAll('[aria-invalid=true]').length }); form.querySelector('[aria-invalid=true]')?.focus(); return; }
    const L = ['Olá! Vim pelo site da Família Siqueira Pizzas e gostaria de solicitar um orçamento.'];
    L.push('Nome: ' + nome);
    if (tipo) L.push('Tipo de evento: ' + tipo);
    if (data) L.push('Data prevista: ' + data.split('-').reverse().join('/')); else if (adef.checked) L.push('Data prevista: ainda não definida');
    if (conv) L.push('Quantidade de convidados: ' + conv);
    if (local) L.push('Local: ' + local);
    L.push('Gostaria de conhecer mais detalhes sobre o rodízio.');
    window.open(link(L.join('\n')), '_blank', 'noopener');
    track('redirecionamento_whatsapp', { origem: 'formulario' }); track('envio_solicitacao');
    orc.close();
  });

  form.addEventListener('focusin', e => { if (e.target.matches('input,select')) setTimeout(() => e.target.scrollIntoView({ block: 'center', behavior: 'smooth' }), 250); });

  // mídias
  const M = (window.MIDIAS || []).map((m, i) => ({ ...m, i })).sort((a, b) => (a.ordem ?? 1e3 + a.i) - (b.ordem ?? 1e3 + b.i)).map((m, i) => ({ ...m, i }));
  const slide = m => {
    const poster = m.tipo === 'video' ? m.poster : `img/web/${m.arq}-m.webp`;
    const play = m.tipo === 'video' ? '<span class="play" aria-hidden="true"></span>' : '';
    const pos = m.pos ? ` style="object-position:${m.pos}"` : '';
    const acao = m.tipo === 'video' ? 'Assistir vídeo' : 'Ampliar foto';
    const dur = m.tipo === 'video' && m.dur ? ` <i>· ${m.dur}</i>` : '';
    const hz = m.formato === 'horizontal';
    return `<button class="slide${hz ? ' hz' : ''}" type="button" data-i="${m.i}"${m.preview ? ` data-preview="${m.preview}"` : ''} aria-label="${m.titulo} ${m.cat}${m.tipo === 'video' && m.dur ? ' · ' + m.dur : ''}"><img src="${poster}" alt="${m.alt}" width="${hz ? 1024 : 640}" height="${hz ? 576 : 853}" loading="lazy" decoding="async"${pos}>${play}<span class="slide-leg"><b>${m.titulo}</b> ${m.cat}${dur}</span></button>`;
  };
  const semMidia = el => { el.innerHTML = '<p class="vazio">Em breve, mais registros dos nossos eventos. Veja agora no <a href="https://www.instagram.com/familiasiqueirapizzas/" target="_blank" rel="noopener">Instagram oficial</a>.</p>'; };
  const limpaQuebradas = el => el.addEventListener('error', e => { if (e.target.tagName === 'IMG') { const sl = e.target.closest('.slide'); if (sl) sl.remove(); } }, true);
  const car = document.getElementById('car-eventos');
  if (car) {
    const dest = M.filter(m => m.destaque);
    if (!dest.length) { semMidia(car); document.querySelectorAll('.seta,#pontos').forEach(x => x.hidden = true); }
    else {
      car.innerHTML = dest.map(slide).join('');
      limpaQuebradas(car);
      const setas = document.querySelectorAll('.seta'), pontos = document.getElementById('pontos');
      const slides = () => car.querySelectorAll('.slide');
      const passo = () => { const s0 = slides()[0]; return s0 ? s0.getBoundingClientRect().width + 16 : 0; };
      const desenha = () => { pontos.innerHTML = [...slides()].map(() => '<i></i>').join(''); pontos.hidden = slides().length < 2; };
      const atual = () => {
        const n = slides().length, p = passo();
        setas.forEach(s => s.hidden = n < 2);
        if (n && p) {
          const max = car.scrollWidth - car.clientWidth;
          if (setas.length) { setas[0].disabled = car.scrollLeft < 8; setas[1].disabled = car.scrollLeft >= max - 8; }
          const idx = max > 0 && car.scrollLeft >= max - 8 ? n - 1 : Math.round(car.scrollLeft / p);
          pontos.querySelectorAll('i').forEach((d, k) => d.classList.toggle('on', k === idx));
        }
      };
      desenha();
      setas.forEach(s => s.addEventListener('click', () => { const p = passo(); if (p) car.scrollBy({ left: Number(s.dataset.dir) * p * 2, behavior: 'smooth' }); }));
      car.addEventListener('scroll', atual, { passive: true }); atual();
      car.addEventListener('keydown', e => { const p = passo(); if (!p) return; if (e.key === 'ArrowRight') car.scrollBy({ left: p, behavior: 'smooth' }); if (e.key === 'ArrowLeft') car.scrollBy({ left: -p, behavior: 'smooth' }); });
    }
  }

  // galeria completa (carregamento progressivo)
  const gal = document.getElementById('galeria');
  let lista = M, mostrados = 0;
  const POR = 12;
  if (gal) {
    const mais = document.getElementById('mais'), filtro = document.getElementById('filtro');
    const temVideo = M.some(m => m.tipo === 'video');
    if (temVideo && M.some(m => m.tipo === 'foto')) filtro.hidden = false;
    if (!M.length) { semMidia(gal); filtro.hidden = true; document.getElementById('mais').hidden = true; } else {
    const render = reset => {
      if (reset) { gal.innerHTML = ''; mostrados = 0; }
      const prox = lista.slice(mostrados, mostrados + POR);
      gal.insertAdjacentHTML('beforeend', prox.map(slide).join(''));
      mostrados += prox.length;
      mais.hidden = mostrados >= lista.length;
    };
    mais.addEventListener('click', () => render(false));
    filtro.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      filtro.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
      lista = b.dataset.f === 'todos' ? M : M.filter(m => m.tipo === b.dataset.f);
      render(true);
    });
    render(true);
    limpaQuebradas(gal);
    }
  }

  // visualizador
  const lb = document.getElementById('lb'), box = document.getElementById('lb-midia'), leg = document.getElementById('lb-leg');
  let seq = [], pos = 0;
  const mostrar = () => {
    const m = seq[pos];
    box.querySelectorAll('video').forEach(v => v.pause());
    if (m.tipo === 'video') {
      lb.classList.toggle('lb-vert', m.formato === 'vertical');
      box.innerHTML = `<video controls playsinline preload="metadata" poster="${m.poster}" aria-label="${m.alt || m.titulo}" src="${m.src}"></video>`;
      track('visualizacao_video', { titulo: m.titulo });
    } else {
      lb.classList.remove('lb-vert');
      box.innerHTML = `<img src="img/web/${m.arq}-l.webp" alt="${m.alt}">`;
    }
    leg.textContent = m.titulo + ' · ' + m.cat + (m.desc ? ' — ' + m.desc : '');
    lb.querySelector('.lb-prev').hidden = lb.querySelector('.lb-next').hidden = seq.length < 2;
  };
  const passo = d => { pos = (pos + d + seq.length) % seq.length; mostrar(); };
  document.addEventListener('click', e => {
    const pf = e.target.closest('.prato-foto');
    if (pf) {
      seq = [...document.querySelectorAll('.prato-foto')].filter(b => !b.closest('[data-cat]').hidden).map((b, k) => ({ tipo: 'foto', arq: b.dataset.arq, titulo: b.dataset.titulo, cat: b.dataset.categoria, alt: b.querySelector('img').alt, k, el: b }));
      pos = seq.findIndex(m => m.el === pf); if (pos < 0) return; mostrar(); abrir(lb); track('abertura_galeria'); return;
    }
    const s = e.target.closest('.slide'); if (!s) return;
    seq = s.closest('#galeria') ? lista : M.filter(m => m.destaque);
    pos = seq.findIndex(m => m.i === Number(s.dataset.i));
    if (pos < 0) return;
    mostrar(); abrir(lb); track('abertura_galeria');
  });
  lb.querySelector('.lb-prev').addEventListener('click', () => passo(-1));
  lb.querySelector('.lb-next').addEventListener('click', () => passo(1));
  lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') passo(1); if (e.key === 'ArrowLeft') passo(-1); });
  lb.addEventListener('close', () => { box.innerHTML = ''; });
  // gesto de deslizar no visualizador
  let x0 = null;
  lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 60) passo(dx < 0 ? 1 : -1); x0 = null; });

  // seletor do cardápio
  const seletor = document.getElementById('seletor');
  if (seletor) {
    seletor.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      seletor.querySelectorAll('button').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
      document.querySelectorAll('[data-cat]').forEach(sec => { sec.hidden = b.dataset.c !== 'todos' && sec.id !== b.dataset.c; });
    });
    const h = location.hash.slice(1);
    if (h === 'salgadas' || h === 'doces') seletor.querySelector(`[data-c="${h}"]`).click();
  }

  // ===== vídeo do hero + prévia de eventos: um único gerenciador (nunca dois vídeos ao mesmo tempo) =====
  const H = window.HERO, hm = document.getElementById('hero-midia'), heroSec = document.querySelector('.hero');
  const reduz = matchMedia('(prefers-reduced-motion: reduce)');
  const lento = () => navigator.connection && (navigator.connection.saveData || /(^|-)2g$/.test(navigator.connection.effectiveType || ''));
  const Q = { hero: null, heroVis: true, heroUser: false, prev: null, prevVis: false };
  const modalAberto = () => [...document.querySelectorAll('dialog')].some(d => d.open);
  const tocar = v => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  const sync = () => {
    const base = !document.hidden && !modalAberto() && !reduz.matches;
    const h = Q.hero, pv = Q.prev;
    if (h) { const quer = base && Q.heroVis && !Q.heroUser; if (quer && h.paused) tocar(h); if (!quer && !h.paused) h.pause(); }
    if (pv) { const quer = base && Q.prevVis && !Q.heroVis; if (quer && pv.paused) tocar(pv); if (!quer && !pv.paused) pv.pause(); }
  };
  document.addEventListener('visibilitychange', sync);
  reduz.addEventListener && reduz.addEventListener('change', sync);
  window.__sincVideos = sync;
  document.querySelectorAll('dialog').forEach(d => { d.addEventListener('close', () => setTimeout(sync, 60)); });
  const ic = on => `<svg viewBox="0 0 24 24" aria-hidden="true">${on ? '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/>' : '<path d="M8 5l11 7-11 7z"/>'}</svg>`;

  if (H && H.video && hm && heroSec && !lento() && !reduz.matches) {
    const v = document.createElement('video');
    v.className = 'hero-video'; v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'none'; v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    const iniciar = () => {
      v.src = H.video; v.preload = 'auto';
      v.addEventListener('playing', () => {
        if (heroSec.classList.contains('video-on')) return;
        heroSec.classList.add('video-on');
        const p = document.createElement('button');
        p.type = 'button'; p.className = 'hero-pausa'; p.setAttribute('aria-label', 'Pausar movimento do vídeo'); p.innerHTML = ic(true);
        p.addEventListener('click', () => { Q.heroUser = !Q.heroUser; p.setAttribute('aria-label', Q.heroUser ? 'Retomar movimento do vídeo' : 'Pausar movimento do vídeo'); p.innerHTML = ic(!Q.heroUser); track('hero_video_' + (Q.heroUser ? 'pausa' : 'retoma')); sync(); });
        heroSec.append(p);
      });
      v.addEventListener('error', () => { v.remove(); Q.hero = null; heroSec.classList.remove('video-on'); heroSec.querySelector('.hero-pausa')?.remove(); });
      hm.append(v); Q.hero = v;
      if ('IntersectionObserver' in window) new IntersectionObserver(es => { Q.heroVis = es[0].isIntersecting; sync(); }, { threshold: .2 }).observe(heroSec);
      sync();
    };
    const quando = () => (window.requestIdleCallback || (f => setTimeout(f, 800)))(iniciar, { timeout: 2500 });
    document.readyState === 'complete' ? quando() : addEventListener('load', quando, { once: true });
  }

  // prévia silenciosa do card de vídeo em Nossos eventos (só com o Hero fora da tela)
  const cardPrev = document.querySelector('#car-eventos .slide[data-preview]');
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
      if (Q.prevVis && !pronto) { pronto = true; pv.src = cardPrev.dataset.preview; pv.preload = 'auto'; cardPrev.prepend(pv); Q.prev = pv; }
      sync();
    }, { threshold: .55 }).observe(cardPrev);
  }
})();
