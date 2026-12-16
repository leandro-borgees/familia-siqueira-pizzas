# Gera index.html, eventos.html e cardapio.html (cabeçalho, navegação, rodapé e diálogos compartilhados).
# Uso: python tools/build.py
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Cardápio oficial (fotografia do cardápio impresso, recebida em 15/12). Única fonte dos sabores e das contagens.
# Para incluir, remover ou reordenar um sabor, altere as listas. Terceiro campo = foto em img/web, só com correspondência confirmada.
CARDAPIO = [
 ('salgadas', 'Pizzas salgadas', 'Dos clássicos às combinações especiais.', [
   ('Mussarela',), ('Portuguesa', 'portuguesa'), ('Calabresa',), ('Quatro queijos',), ('Mussarela com alho',),
   ('Atum com mussarela',), ('Marguerita',), ('Atum',), ('Palmito',), ('Baiana',), ('Abobrinha',),
   ('Milho com Catupiry',), ('Rúcula com tomate seco', 'rucula-tomate-seco'), ('Lombo com Catupiry',),
   ('Milho com mussarela',), ('Palmito com Catupiry',)]),
 ('doces', 'Pizzas doces', 'Um final irresistível para sua celebração.', [
   ('Brigadeiro',), ('Prestígio',), ('Beijinho',), ('Banana', 'banana-canela')]),
]
N = {c[0]: len(c[3]) for c in CARDAPIO}
TOTAL = sum(N.values())
HORAS = 4

I = {
 'home': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
 'cam': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="12" cy="12" r="3.5"/></svg>',
 'pizza': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 1 9 9L12 21 3 12a9 9 0 0 1 9-9z"/><circle cx="10" cy="10" r="1.3"/><circle cx="14.5" cy="13" r="1.3"/></svg>',
 'chat': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
}

def head(title, desc, path, extra=''):
    path = '' if path == 'index.html' else path
    preload = '<link rel="preload" as="image" href="img/web/hero-d-1100.avif" type="image/avif" media="(min-width:860px)" fetchpriority="high">\n' if path == '' else ''
    return f'''<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<link rel="canonical" href="https://leandro-borgees.github.io/familia-siqueira-pizzas/{path}">
<meta property="og:url" content="https://leandro-borgees.github.io/familia-siqueira-pizzas/{path}">
<meta property="og:site_name" content="Família Siqueira Pizzas">
<meta property="og:image" content="https://leandro-borgees.github.io/familia-siqueira-pizzas/img/og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Pizza de mussarela artesanal da Família Siqueira">
<meta name="twitter:card" content="summary_large_image">
<meta property="og:locale" content="pt_BR">
<meta name="theme-color" content="#171713">
<link rel="icon" href="img/web/logo-circ-112.webp" type="image/webp">
<link rel="apple-touch-icon" href="img/web/logo-circ-224.webp">
{preload}<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,700;1,9..144,500;1,9..144,700&family=Manrope:wght@400;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
{extra}</head>
'''

def header(active):
    def a(k, href, label):
        cur = ' aria-current="page"' if k == active else ''
        return f'<a href="{href}"{cur}>{label}</a>'
    return f'''<a class="pular" href="#conteudo">Ir para o conteúdo</a>
<header class="topo" id="topo">
  <a class="marca" href="index.html"><img src="img/web/logo-circ-112.webp" srcset="img/web/logo-circ-112.webp 1x, img/web/logo-circ-224.webp 2x" alt="" width="52" height="52"><span>Família Siqueira <small>Pizzas para seu evento</small></span></a>
  <nav class="menu" aria-label="Principal">
    {a('home','index.html','Início')}
    {a('eventos','eventos.html','Eventos')}
    {a('cardapio','cardapio.html','Cardápio')}
    {a('exp','index.html#experiencia','A experiência')}
  </nav>
  <button class="btn btn-sm btn-seta topo-cta" type="button" data-open-orc data-origem="cabecalho">Solicitar orçamento <span aria-hidden="true">→</span></button>
</header>
'''

def bottomnav(active):
    def a(k, href, ic, label):
        cur = ' aria-current="page"' if k == active else ''
        return f'<a href="{href}"{cur}>{I[ic]}<span>{label}</span></a>'
    return f'''<nav class="abas" aria-label="Navegação rápida">
  {a('home','index.html','home','Início')}
  {a('eventos','eventos.html','cam','Eventos')}
  {a('cardapio','cardapio.html','pizza','Cardápio')}
  <button type="button" class="aba-cta" data-open-orc data-origem="barra_inferior">{I['chat']}<span>Orçamento</span></button>
</nav>
'''

FOOT = '''<footer class="rodape">
  <div class="cx rodape-in">
    <a class="rodape-marca" href="index.html"><img src="img/web/logo-circ-112.webp" srcset="img/web/logo-circ-112.webp 1x, img/web/logo-circ-224.webp 2x" alt="" width="48" height="48" loading="lazy"><span><strong>Família Siqueira Pizzas</strong><small>Rodízio artesanal para eventos · São Paulo (SP)</small></span></a>
    <nav class="rodape-nav" aria-label="Rodapé"><a href="index.html" data-track="navegacao" data-origem="rodape">Início</a><a href="eventos.html" data-track="navegacao" data-origem="rodape">Eventos</a><a href="cardapio.html" data-track="acesso_cardapio" data-origem="rodape">Cardápio</a></nav>
    <div class="rodape-links"><a data-origem="rodape" data-wa="Olá! Vim pelo site da Família Siqueira Pizzas." href="https://wa.me/5511993276865" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9 9c0 3.3 2.7 6 6 6"/></svg><span>(11) 99327-6865</span></a><a data-track="clique_instagram" data-origem="rodape" href="https://www.instagram.com/familiasiqueirapizzas/" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6"/></svg><span>@familiasiqueirapizzas</span></a></div>
  </div>
  <p class="cx rodape-c">© <span data-ano>2026</span> Família Siqueira Pizzas</p>
</footer>
'''

DIALOGS = '''<dialog class="modal oc" id="orc" aria-labelledby="orc-t">
  <div class="oc-grade">
    <aside class="oc-lado">
      <img class="oc-foto" src="img/web/experiencia-poster.webp" alt="" loading="lazy" decoding="async">
      <div class="oc-lado-in">
        <img class="oc-logo" src="img/web/logo-circ-112.webp" alt="" width="56" height="56" loading="lazy">
        <p class="oc-marca">Família Siqueira Pizzas</p>
        <p class="oc-tit">Sua próxima celebração <em>começa aqui.</em></p>
        <p class="oc-desc">Conte um pouco sobre seu evento e vamos conversar sobre uma experiência especial para seus convidados.</p>
        <ul class="oc-bens"><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2"/></svg><span>__HORAS__ horas de atendimento</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6.5c5-3 11-3 16 0L12 21zM5.2 8.8c4.4-2.3 9.2-2.3 13.6 0M10 12h.01M14 12.5h.01M12 16h.01"/></svg><span>__TOTAL__ sabores no cardápio</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19c0-9 5-14 15-14c0 10-5 15-14 14zM5 19l9-9"/></svg><span>Massas e molhos artesanais</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17zM8.5 12.2l2.4 2.4 4.6-5"/></svg><span>Estrutura completa</span></li></ul>
      </div>
    </aside>
    <div class="oc-corpo">
      <button class="oc-fechar" type="button" data-fechar aria-label="Fechar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      <div class="oc-faixa">
        <p class="oc-marca">Família Siqueira Pizzas</p>
        <p class="oc-tit">Sua próxima celebração <em>começa aqui.</em></p>
        <p class="oc-desc">Conte um pouco sobre seu evento e vamos conversar sobre uma experiência especial para seus convidados.</p>
        <ul class="oc-bens"><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2"/></svg><span>__HORAS__ horas de atendimento</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6.5c5-3 11-3 16 0L12 21zM5.2 8.8c4.4-2.3 9.2-2.3 13.6 0M10 12h.01M14 12.5h.01M12 16h.01"/></svg><span>__TOTAL__ sabores no cardápio</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 19c0-9 5-14 15-14c0 10-5 15-14 14zM5 19l9-9"/></svg><span>Massas e molhos artesanais</span></li><li><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3.5a8.5 8.5 0 1 0 0 17a8.5 8.5 0 0 0 0-17zM8.5 12.2l2.4 2.4 4.6-5"/></svg><span>Estrutura completa</span></li></ul>
      </div>
      <form id="form-orc" novalidate>
        <div id="oc-campos">
          <h2 id="orc-t" tabindex="-1">Conte sobre seu evento</h2>
          <p class="oc-sub">São poucos campos. O resto a gente combina na conversa.</p>
          <p class="oc-aviso" id="oc-aviso" role="alert"></p>
          <div class="oc-campo"><label for="f-nome">Seu nome</label><input id="f-nome" name="nome" autocomplete="given-name" autocapitalize="words" placeholder="Como podemos chamar você?" required aria-describedby="e-nome"><span class="oc-erro" id="e-nome"></span></div>
          <fieldset class="oc-campo" id="f-tipo"><legend>Qual será a ocasião?</legend>
            <div class="oc-ops"><label class="oc-op"><input type="radio" name="tipo" value="Aniversário" aria-describedby="e-tipo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 20h16M5.5 20v-7.5h13V20M5.5 15.5c2.2 1.6 4.3 1.6 6.5 0 2.2 1.6 4.3 1.6 6.5 0M12 12.5V8M12 5.5v.01"/></svg><span>Aniversário</span></label><label class="oc-op"><input type="radio" name="tipo" value="Casamento" aria-describedby="e-tipo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 19.5C5 15 3.5 11.5 4.3 8.6C5.2 5.4 9.8 4.6 12 8c2.2-3.400 6.800-2.600 7.700.600.800 2.900-.700 6.400-7.700 10.900z"/></svg><span>Casamento</span></label><label class="oc-op"><input type="radio" name="tipo" value="Confraternização" aria-describedby="e-tipo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 11a3.2 3.2 0 1 0 0-6.4A3.2 3.2 0 0 0 9 11zM3.5 19.5c.4-6.5 10.6-6.5 11 0M16 5a3 3 0 0 1 0 6M17 14.3c2.2.5 3.4 2.2 3.5 5.2"/></svg><span>Confraternização</span></label><label class="oc-op"><input type="radio" name="tipo" value="Evento de igreja ou comunidade" aria-describedby="e-tipo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 3v5M9.8 5h4.4M5 20.5V12l7-4 7 4v8.500M3.500 20.500h17M10 20.500v-4a2 2 0 0 1 4 0v4"/></svg><span>Igreja ou comunidade</span></label><label class="oc-op"><input type="radio" name="tipo" value="Outro" aria-describedby="e-tipo"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 6h14v14H5zM5 10h14M9 3.5V8M15 3.5V8M12 13v4M10 15h4"/></svg><span>Outro evento</span></label></div>
            <div class="oc-mais" id="oc-outro"><div><label for="f-outro">Qual ocasião? <small>(opcional)</small></label><input id="f-outro" name="outro" placeholder="Ex.: chá de bebê, formatura"></div></div>
            <span class="oc-erro" id="e-tipo"></span></fieldset>
          <div class="oc-dupla">
            <div class="oc-campo"><label for="f-data">Data desejada</label><input id="f-data" name="data" type="date" aria-describedby="e-data"><label class="oc-check"><input type="checkbox" id="f-adefinir" name="adefinir"><span>Ainda não defini a data</span></label><span class="oc-erro" id="e-data"></span></div>
            <div class="oc-campo"><label for="f-conv">Convidados <small>(opcional)</small></label><input id="f-conv" name="conv" inputmode="numeric" autocomplete="off" placeholder="Quantidade estimada" aria-describedby="e-conv"><div class="oc-atalhos" role="group" aria-label="Sugestões de quantidade"><button type="button" data-conv="30" aria-pressed="false">30</button><button type="button" data-conv="50" aria-pressed="false">50</button><button type="button" data-conv="80" aria-pressed="false">80</button><button type="button" data-conv="100" aria-pressed="false">100</button></div><span class="oc-erro" id="e-conv"></span></div>
          </div>
          <div class="oc-campo"><label for="f-local">Onde será o evento?</label><input id="f-local" name="local" placeholder="Cidade ou bairro" required aria-describedby="e-local"><span class="oc-erro" id="e-local"></span></div>
          <details class="oc-extra"><summary>Quer acrescentar alguma informação?</summary><label class="oc-so-leitor" for="f-obs">Informações adicionais (opcional)</label><textarea id="f-obs" name="obs" rows="3" placeholder="Preferências, detalhes do local, dúvidas…"></textarea></details>
          <button class="oc-enviar" type="submit"><svg class="oc-wa" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 14.96l-.3-.19-3.1.82.83-3.02-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.9c-.2 0-.5.07-.76.35-.26.28-1 .98-1 2.4s1.03 2.78 1.17 2.97c.14.2 2 3.2 4.95 4.36 2.45.96 2.95.77 3.48.72.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.27.17-1.39-.07-.12-.26-.2-.55-.34-.29-.14-1.7-.84-1.96-.94-.27-.1-.46-.14-.65.14-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.07-.29-.14-1.22-.45-2.32-1.43-.86-.77-1.44-1.71-1.6-2-.17-.29-.02-.45.13-.59.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.2.05-.36-.02-.5-.07-.15-.65-1.57-.9-2.15-.23-.56-.47-.48-.65-.49h-.55Z"/></svg><span>Solicitar orçamento pelo WhatsApp</span></button>
          <p class="oc-nota">Você continua o atendimento com nossa equipe, sem compromisso. Seus dados servem só para montar a mensagem.</p>
          <a class="oc-direto" data-wa="Olá! Vim pelo site da Família Siqueira Pizzas e gostaria de um orçamento." data-origem="orcamento_direto" href="https://wa.me/5511993276865" target="_blank" rel="noopener">Prefiro falar diretamente pelo WhatsApp</a>
        </div>
        <div class="oc-fim" id="oc-fim" hidden>
          <h2 tabindex="-1">Continue seu atendimento pelo WhatsApp.</h2>
          <p>Deixamos a mensagem pronta. É só conferir e tocar em enviar na conversa.</p>
          <a class="oc-enviar" id="oc-link" href="https://wa.me/5511993276865" target="_blank" rel="noopener"><svg class="oc-wa" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.5 14.9L2 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2Zm0 1.8a8.1 8.1 0 1 1-4.3 14.96l-.3-.19-3.1.82.83-3.02-.2-.31A8.1 8.1 0 0 1 12.04 3.8Zm-3.2 3.9c-.2 0-.5.07-.76.35-.26.28-1 .98-1 2.4s1.03 2.78 1.17 2.97c.14.2 2 3.2 4.95 4.36 2.45.96 2.95.77 3.48.72.53-.05 1.72-.7 1.96-1.38.24-.68.24-1.27.17-1.39-.07-.12-.26-.2-.55-.34-.29-.14-1.7-.84-1.96-.94-.27-.1-.46-.14-.65.14-.2.29-.75.94-.92 1.13-.17.2-.34.22-.63.07-.29-.14-1.22-.45-2.32-1.43-.86-.77-1.44-1.71-1.6-2-.17-.29-.02-.45.13-.59.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.2.05-.36-.02-.5-.07-.15-.65-1.57-.9-2.15-.23-.56-.47-.48-.65-.49h-.55Z"/></svg><span>O WhatsApp não abriu? Toque aqui</span></a>
          <button class="oc-voltar" type="button" id="oc-voltar">Voltar e editar os dados</button>
        </div>
      </form>
    </div>
  </div>
</dialog>
<dialog class="modal modal-lb" id="lb" aria-label="Visualizador de mídia">
  <div class="lb-topo"><span class="lb-pos" id="lb-pos" aria-live="polite"></span><button class="lb-btn lb-fechar" type="button" data-fechar aria-label="Fechar visualizador"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
  <div class="lb-midia" id="lb-midia"></div>
  <div class="lb-base"><button class="lb-btn lb-prev" type="button" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><p id="lb-leg"></p><button class="lb-btn lb-next" type="button" aria-label="Próxima"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div>
</dialog>
'''

SPRITE='<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><symbol id="ramo" viewBox="0 0 28 20"><path fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round" d="M26 18C14 17 6 11 3 2M3 2c3 1 4 4 2 6M6 8c3 0 5 2 4 5M10 13c3 0 5 1 5 4M26 18c-3-1-4-4-2-6M23 12c-3 0-5-2-4-5"/></symbol></svg>\n'

def page(name, title, desc, active, body, scripts, extra=''):
    html = head(title, desc, name, extra) + '<body class="' + ('home' if active=='home' else 'interna') + '">\n' + SPRITE + header(active) + '<main id="conteudo">\n' + body + '</main>\n' + FOOT + bottomnav(active) + DIALOGS + scripts + '</body>\n</html>\n'
    html = html.replace('__TOTAL__', str(TOTAL)).replace('__HORAS__', str(HORAS))
    open(os.path.join(ROOT, name), 'w', encoding='utf-8').write(html)

JSONLD = '''<script type="application/ld+json">
{"@context":"https://schema.org","@type":"FoodEstablishment","name":"Família Siqueira Pizzas","description":"Rodízio de pizza artesanal para eventos: levamos forno, equipe e estrutura até o local da festa.","telephone":"+5511993276865","areaServed":"São Paulo, SP","servesCuisine":"Pizza","url":"https://leandro-borgees.github.io/familia-siqueira-pizzas/","image":"https://leandro-borgees.github.io/familia-siqueira-pizzas/img/og.jpg","sameAs":["https://www.instagram.com/familiasiqueirapizzas/"]}
</script>
'''

def pic(n, alt, cls='', sizes='(max-width:700px) 70vw, 320px', pos='', lazy=True, w=640, h=1138):
    st = f' style="object-position:{pos}"' if pos else ''
    ld = ' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high" decoding="async"'
    c = f' class="{cls}"' if cls else ''
    from PIL import Image as _I
    _d=lambda x: _I.open(os.path.join(ROOT, "img", "web", f"{n}-{x}.webp")).size
    (w,h),(wl,_h)=_d('m'),_d('l')
    ss=f'img/web/{n}-m.webp {w}w' + (f', img/web/{n}-l.webp {wl}w' if wl>w else '')
    return f'<img{c} src="img/web/{n}-m.webp" srcset="{ss}" sizes="{sizes}" width="{w}" height="{h}" alt="{alt}"{ld}{st}>'

# ---------------- HOME ----------------
home = f'''
<section class="hero" aria-labelledby="t-hero">
  <figure class="hero-midia" id="hero-midia"><picture>
    <source media="(min-width:860px)" type="image/avif" srcset="img/web/hero-d-1100.avif 1100w, img/web/hero-d-1672.avif 1672w" sizes="(min-width:1500px) 1320px, 67vw">
    <source media="(min-width:860px)" type="image/webp" srcset="img/web/hero-d-1100.webp 1100w, img/web/hero-d-1672.webp 1672w" sizes="(min-width:1500px) 1320px, 67vw">
    <source type="image/avif" srcset="img/web/hero-m-640.avif 640w, img/web/hero-m-960.avif 960w" sizes="100vw">
    <img src="img/web/hero-m-960.webp" srcset="img/web/hero-m-640.webp 640w, img/web/hero-m-960.webp 960w" sizes="100vw" width="960" height="540" alt="Pizza de mussarela com tomate e orégano assada na hora, servida em assadeira sobre bancada de granito" fetchpriority="high" decoding="async"></picture></figure>
  <div class="cx hero-conteudo">
    <div class="hero-texto">
      <p class="eyebrow">Rodízio artesanal para eventos · São Paulo</p>
      <h1 id="t-hero"><span class="l1">Sua festa,</span> <span class="l2">nossa pizzaria.</span></h1>
      <p class="lead">Levamos toda a estrutura até você, com pizzas artesanais preparadas na hora.</p>
      <div class="acoes">
        <button class="btn btn-lg btn-seta" type="button" data-open-orc data-origem="hero">Solicitar orçamento <span aria-hidden="true">→</span></button>
        <a class="link-sec" href="eventos.html">Veja nossos eventos <span aria-hidden="true">→</span></a>
      </div>
      <p class="selo-desde" aria-label="Desde 2024"><svg viewBox="0 0 28 20" aria-hidden="true"><path pathLength="1" d="M26 18C14 17 6 11 3 2M3 2c3 1 4 4 2 6M6 8c3 0 5 2 4 5M10 13c3 0 5 1 5 4M26 18c-3-1-4-4-2-6M23 12c-3 0-5-2-4-5"/></svg><span>Desde 2024</span><svg class="esp" viewBox="0 0 28 20" aria-hidden="true"><path pathLength="1" d="M26 18C14 17 6 11 3 2M3 2c3 1 4 4 2 6M6 8c3 0 5 2 4 5M10 13c3 0 5 1 5 4M26 18c-3-1-4-4-2-6M23 12c-3 0-5-2-4-5"/></svg></p>
    </div>
  </div>
</section>
<ul class="faixa-verde" aria-label="Diferenciais">
  <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 1 9 9L12 21 3 12a9 9 0 0 1 9-9z"/><circle cx="10" cy="10" r="1.3"/><circle cx="14.5" cy="13" r="1.3"/></svg><span class="fv-t"><b>{TOTAL} sabores</b><small>{N['salgadas']} salgadas e {N['doces']} doces</small></span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg><span class="fv-t"><b>{HORAS} horas</b><small>De atendimento no local</small></span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.2 2-4.2.2 1.2.8 2 1.6 2.4C10.2 8.5 10.6 5.5 12 3z"/></svg><span class="fv-t"><b>Massas e molhos artesanais</b><small>100% artesanais</small></span></li><li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11l9-6 9 6v8H3z"/><path d="M9 19v-5h6v5"/></svg><span class="fv-t"><b>Estrutura completa</b><small>Levamos tudo até você</small></span></li>
</ul>

<section class="bloco bloco-eventos" id="eventos-home" aria-labelledby="t-ev">
  <div class="cx">
    <header class="bloco-cab vit-cab">
      <p class="eyebrow esc">Momentos que compartilhamos</p><h2 id="t-ev">Muito além de servir pizzas.</h2><p class="muted">O sabor, o cuidado e a dedicação presentes nos nossos eventos.</p>
    </header>
    <div class="vitrine" id="vitrine"><noscript><p class="vazio">Veja nossas fotos e vídeos no <a href="https://www.instagram.com/familiasiqueirapizzas/">Instagram oficial</a>.</p></noscript></div>
    <div class="pontos" id="pontos" aria-hidden="true"></div>
    <p class="vit-cta"><a class="btn btn-verde" href="eventos.html" data-track="portfolio_cta" data-origem="home">Explore nosso portfólio completo <span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="bloco bloco-verde" id="cardapio-home" aria-labelledby="t-cd">
  <div class="cx">
    <header class="bloco-cab bloco-cab-centro"><p class="eyebrow">Sabores para compartilhar</p><h2 id="t-cd">Uma pizza para cada momento.</h2><p class="cd-desc">Receitas artesanais, preparadas na hora e servidas no seu evento.</p></header>
    <div class="duas">
      <a class="cat cat-salgadas" href="cardapio.html#salgadas" data-track="acesso_cardapio" data-origem="home_salgadas"><span class="cat-foto">{pic('rucula-tomate-seco', 'Pizza de rúcula com tomate seco da Família Siqueira', sizes='(max-width:859px) 46vw, 600px')}</span><span class="cat-rot"><small>{N['salgadas']} sabores</small><strong>Sabores salgados</strong><em>{CARDAPIO[0][2]}</em></span></a>
      <a class="cat cat-doces" href="cardapio.html#doces" data-track="acesso_cardapio" data-origem="home_doces"><span class="cat-foto">{pic('chocolate', 'Pizza doce de chocolate com granulado da Família Siqueira', sizes='(max-width:859px) 46vw, 460px')}</span><span class="cat-rot"><small>{N['doces']} sabores</small><strong>Sabores doces</strong><em>{CARDAPIO[1][2]}</em></span></a>
    </div>
    <p class="cd-cta"><a href="cardapio.html" data-track="acesso_cardapio" data-origem="home_cta">Conheça nosso cardápio <span aria-hidden="true">→</span></a></p>
  </div>
</section>

<section class="bloco bloco-exp" id="experiencia" aria-labelledby="t-fam">
  <div class="cx">
    <div class="familia">
      <figure class="familia-foto"><picture><source type="image/avif" srcset="img/web/familia-m.avif 640w, img/web/familia-l.avif 1100w" sizes="(max-width:859px) 80vw, 460px"><img src="img/web/familia-m.webp" srcset="img/web/familia-m.webp 640w, img/web/familia-l.webp 1100w" sizes="(max-width:859px) 80vw, 460px" width="640" height="768" alt="Marcelo, Vick e Rita, a Família Siqueira, sorrindo de avental com a logo da marca e segurando uma pizza antes de ir ao forno" loading="lazy" decoding="async"></picture>
        </figure>
      <div class="familia-texto">
        <p class="eyebrow esc">Uma história de família</p>
        <h2 id="t-fam">Da nossa família para a sua.</h2>
        <p class="divisor esq" aria-hidden="true"><svg class="ramo" viewBox="0 0 28 20" aria-hidden="true" focusable="false"><use href="#ramo"/></svg><i></i><svg class="ramo esp" viewBox="0 0 28 20" focusable="false"><use href="#ramo"/></svg></p>
        <p>Somos <strong>Marcelo, Vick e Rita</strong>. Desde 2024, compartilhamos nossa paixão por pizzas artesanais, levando sabor e carinho para celebrações especiais.</p>
        <p>Mais do que preparar pizzas, queremos fazer parte dos seus melhores momentos.</p>
      </div>
    </div>

    <div class="como">
      <h3 class="como-t">Sua única preocupação é aproveitar.</h3>
      <ol class="passos">
        <li><span class="n">01</span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/></svg><div><strong>Planeje</strong><p>Informe a data, o local e a quantidade de convidados.</p></div></li>
        <li><span class="n">02</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><div><strong>Combine os detalhes</strong><p>Receba um orçamento personalizado e converse com nossa equipe.</p></div></li>
        <li><span class="n">03</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a9 9 0 0 1 9 9L12 21 3 12a9 9 0 0 1 9-9z"/><circle cx="10" cy="10" r="1.2"/><circle cx="14.5" cy="13" r="1.2"/></svg><div><strong>Aproveite</strong><p>Levamos nossa estrutura e preparamos as pizzas no seu evento.</p></div></li>
      </ol>
    </div>
  </div>

  <div class="depo-faixa"><div class="cx">
    <figure class="depo">
      <span class="aspas" aria-hidden="true">“</span>
      <blockquote>Pizzas perfeitas, e o atendimento de vocês é inexplicável.</blockquote>
      <figcaption>Comentário público no Instagram da Família Siqueira · agosto de 2025</figcaption>
    </figure>
  </div></div>

  <div class="cx">
    <details class="faq-mestre" id="faq">
      <summary><span>Tem alguma dúvida?</span><i aria-hidden="true"></i></summary>
      <div class="faq">
        <details><summary>Vocês levam a estrutura necessária?</summary><p>Sim. A Família Siqueira leva toda a estrutura necessária para realizar o atendimento no local do evento.</p></details>
        <details><summary>Quais sabores estão disponíveis?</summary><p>Nosso cardápio apresenta {TOTAL} sabores, sendo {N['salgadas']} pizzas salgadas e {N['doces']} doces. Consulte o <a href="cardapio.html">cardápio completo</a> e converse com nossa equipe sobre os detalhes do seu evento.</p></details>
        <details><summary>As pizzas são preparadas na hora?</summary><p>Sim. Trabalhamos com massas e molhos 100% artesanais e pizzas salgadas e doces assadas na hora.</p></details>
        <details><summary>Onde vocês atendem?</summary><p>Atendemos São Paulo (SP). Para outras regiões, pergunte pelo WhatsApp.</p></details>
        <details><summary>Quanto tempo dura o atendimento?</summary><p>O atendimento da Família Siqueira acontece no local do evento durante {HORAS} horas.</p></details>
        <details><summary>Existe um mínimo de convidados?</summary><p>A quantidade de convidados é combinada com você no orçamento.</p></details>
        <details><summary>Como funciona a contratação?</summary><p>Você pede o orçamento pelo formulário ou pelo WhatsApp, conversa com a nossa equipe e combina os detalhes do seu evento.</p></details>
        <details><summary>Enviar o formulário já reserva a data?</summary><p>Não. O formulário é um pedido de orçamento; a data só é combinada com a nossa equipe pelo WhatsApp.</p></details>
        <details><summary>O que o espaço precisa ter?</summary><p>As necessidades do local variam conforme o evento e são alinhadas com você durante o orçamento.</p></details>
      </div>
    </details>
  </div>
</section>

<section class="fecho fim" id="orcamento" aria-labelledby="t-or">
  <div class="cx fim-grade">
    <div class="fim-texto">
      <p class="eyebrow">O próximo evento pode ser o seu</p>
      <svg class="fim-orn" viewBox="0 0 160 20" aria-hidden="true"><path pathLength="1" d="M2 10H60M100 10H158M66 10c4-7 8-7 12-1M66 10c4 7 8 7 12 1M94 10c-4-7-8-7-12-1M94 10c-4 7-8 7-12 1"/></svg>
      <h2 id="t-or">Bons momentos merecem <em>boas pizzas.</em></h2>
      <p class="fim-desc">Deixe o sabor da sua festa por nossa conta.</p>
      <div class="fim-acoes"><button class="btn btn-lg btn-seta btn-ouro" type="button" data-open-orc data-origem="encerramento">Solicitar orçamento <span aria-hidden="true">→</span></button>
      <a class="fim-wa" data-origem="encerramento" data-wa="Olá! Vim pelo site da Família Siqueira Pizzas." href="https://wa.me/5511993276865" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 0 1-11.8 7L4 20l1.1-4A8 8 0 1 1 20 12z"/><path d="M9 9c0 3.3 2.7 6 6 6"/></svg><span>Falar diretamente pelo WhatsApp</span></a></div>
    </div>
    <figure class="fim-foto">
      <picture>
        <source media="(max-width:859px)" type="image/avif" srcset="img/web/fecho-m.avif" width="1080" height="1040">
        <source media="(max-width:859px)" srcset="img/web/fecho-m.webp" width="1080" height="1040">
        <source type="image/avif" srcset="img/web/fecho-d.avif">
        <img src="img/web/fecho-d.webp" width="1700" height="1040" loading="lazy" decoding="async" alt="">
      </picture>
    </figure>
  </div>
</section>
'''
page('index.html', 'Família Siqueira Pizzas | Rodízio de pizza para eventos em São Paulo',
     'Rodízio de pizza artesanal para eventos em São Paulo: __HORAS__ horas de atendimento no local, estrutura completa e cardápio com __TOTAL__ sabores. Peça seu orçamento.',
     'home', home, '<script src="data.js"></script>\n<script src="script.js"></script>\n', JSONLD)

# ---------------- EVENTOS ----------------
ev = '''
<section class="pagina-cab cab-portfolio"><div class="cx">
  <p class="eyebrow">Nosso portfólio</p>
  <h1>Cada evento, uma nova história.</h1>
  <p class="lead-esc">Conheça de perto as pizzas, os bastidores e o cuidado que levamos para cada celebração.</p>
</div></section>
<section class="bloco-lista portfolio"><div class="cx">
  <div class="filtro" id="filtro" hidden role="group" aria-label="Filtrar fotos e vídeos"></div>
  <p class="conta" id="conta" aria-live="polite"></p>
  <div class="galeria todos" id="galeria"></div>
  <noscript><p class="centro">As fotos e os vídeos precisam de JavaScript para aparecer aqui.</p></noscript>
  <p class="centro"><button class="btn btn-linha" id="mais" type="button" hidden>Carregar mais</button></p>
  <p class="centro muted insta">Mais registros no <a href="https://www.instagram.com/familiasiqueirapizzas/" target="_blank" rel="noopener">Instagram oficial</a>.</p></div></section>
<section class="fecho fecho-portfolio"><div class="cx fecho-in"><div><h2>O próximo evento pode ser o seu.</h2><p>Leve a experiência da Família Siqueira para a sua celebração.</p></div><button class="btn btn-ouro btn-seta" type="button" data-open-orc data-origem="eventos">Solicitar orçamento <span aria-hidden="true">→</span></button></div></section>
'''
page('eventos.html', 'Nossos eventos | Família Siqueira Pizzas',
     'Veja fotos reais do rodízio de pizza da Família Siqueira em eventos, com forno e equipe no local, em São Paulo.',
     'eventos', ev, '<script src="data.js"></script>\n<script src="script.js"></script>\n')

# ---------------- CARDAPIO ----------------
def foto(n, legenda, alt, cat, cls='', pos='', sizes='(max-width:859px) 45vw, 250px', lazy=True):
    return f'<figure class="cd-foto {cls}"><button class="prato-foto" type="button" data-arq="{n}" data-titulo="{legenda}" data-categoria="{cat}" aria-label="Ampliar foto: {legenda}">{pic(n, alt, sizes=sizes, pos=pos, lazy=lazy)}</button><figcaption>{legenda}</figcaption></figure>'

RAMO = '<svg class="ramo" viewBox="0 0 28 20" aria-hidden="true" focusable="false"><use href="#ramo"/></svg>'
def categoria(cid, titulo, texto, sabores, fotos, mais=''):
    itens = ''.join(f'<li>{s[0]}</li>' for s in sabores)
    return f"""<section class="cd-cat cd-{cid}" id="{cid}" data-cat aria-labelledby="t-{cid}"><div class="cx cd-grade">
  <div class="cd-fotos">{fotos}</div>
  <div class="cd-lista">
    <p class="cd-selo">{RAMO}<span>{len(sabores)} sabores</span></p>
    <h2 id="t-{cid}">{titulo}</h2>
    <p class="cd-texto">{texto}</p>
    <ul class="sabores">{itens}</ul>
  </div>{mais}
</div></section>
"""

_s, _d = CARDAPIO
fotos_s = (foto('margherita', 'Saindo do nosso forno', 'Pizza assada com rodelas de tomate, queijo derretido e folhas verdes', 'Pizzas salgadas', 'cd-grande', sizes='(max-width:859px) 92vw, 500px', lazy=False)
  + foto('portuguesa', 'Portuguesa', 'Pizza portuguesa da Família Siqueira', 'Pizzas salgadas')
  + foto('rucula-tomate-seco', 'Rúcula com tomate seco', 'Pizza de rúcula com tomate seco da Família Siqueira', 'Pizzas salgadas'))
mais_s = '<div class="cd-mais">' + (foto('pizza-abobrinha', 'Pizza de abobrinha', 'Pizza fina com abobrinha e queijo gratinado', 'Pizzas salgadas', sizes='(max-width:859px) 45vw, 360px')
  + foto('pizza-milho-creme', 'Meio a meio com milho', 'Pizza dividida entre milho com creme branco e queijo com orégano', 'Pizzas salgadas', sizes='(max-width:859px) 45vw, 360px')
  + foto('pizza-tomate-presunto', 'Meio a meio com tomate cereja', 'Pizza com tomates e manjericão de um lado e fatias de embutido com creme do outro', 'Pizzas salgadas', sizes='(max-width:859px) 92vw, 360px')) + '</div>'
fotos_d = (foto('chocolate', 'Pizza doce de chocolate', 'Pizza doce de chocolate com granulado', 'Pizzas doces', 'cd-grande', sizes='(max-width:859px) 92vw, 440px')
  + foto('banana-canela', 'Banana', 'Pizza doce de banana apresentada por um integrante da equipe Família Siqueira', 'Pizzas doces', 'cd-segunda', pos='50% 78%', sizes='(max-width:859px) 92vw, 440px'))

card = f"""
<section class="pagina-cab cab-cardapio"><div class="cx">
  <p class="eyebrow">Nosso cardápio · {TOTAL} sabores</p>
  <h1>Sabores feitos para compartilhar.</h1>
  <p class="lead-esc">Conheça as pizzas artesanais que levamos para os seus melhores momentos.</p>
</div></section>
<nav class="seletor" aria-label="Categorias do cardápio" id="seletor"><div class="cx"><a href="#salgadas" data-c="salgadas" aria-current="true" data-track="cardapio_categoria" data-origem="salgadas">Salgadas <b>{N['salgadas']}</b></a><a href="#doces" data-c="doces" data-track="cardapio_categoria" data-origem="doces">Doces <b>{N['doces']}</b></a></div></nav>
{categoria(*_s, fotos_s, mais_s)}{categoria(*_d, fotos_d)}<section class="cd-rodizio" aria-labelledby="t-rod"><div class="cx">
  <h2 id="t-rod">O rodízio vai até você</h2>
  <ul><li><b>{HORAS} horas</b><span>de atendimento no local</span></li><li><b>Estrutura</b><span>levamos tudo o que é necessário</span></li><li><b>Artesanal</b><span>massas e molhos 100% artesanais</span></li><li><b>Na hora</b><span>pizzas assadas no seu evento</span></li></ul>
  <p>Converse com a nossa equipe sobre os sabores e os detalhes do seu evento.</p>
</div></section>
<section class="fecho fecho-portfolio fecho-cardapio"><div class="cx fecho-in"><div><h2>Imagine esses sabores na sua festa.</h2><p>Leve a experiência da Família Siqueira para sua próxima celebração.</p></div><div class="fecho-acoes"><button class="btn btn-ouro btn-seta" type="button" data-open-orc data-origem="cardapio">Solicitar orçamento <span aria-hidden="true">→</span></button><a class="fecho-wa" data-origem="cardapio" data-wa="Olá! Vi o cardápio no site da Família Siqueira Pizzas e gostaria de um orçamento." href="https://wa.me/5511993276865" target="_blank" rel="noopener">ou fale direto no WhatsApp</a></div></div></section>
"""
page('cardapio.html', 'Cardápio de pizzas para eventos | Família Siqueira Pizzas',
     f"{TOTAL} sabores de pizza artesanal para o seu evento: {N['salgadas']} salgadas e {N['doces']} doces, assadas na hora. Rodízio com __HORAS__ horas de atendimento em São Paulo.",
     'cardapio', card, '<script src="data.js"></script>\n<script src="script.js"></script>\n')
print('ok')
