# Pendências de conteúdo (Família Siqueira Pizzas)

O site não afirma nada que não esteja confirmado. Falta receber/confirmar:

1. **Vídeos reais** (8–12 s: montagem, forno, corte, serviço). Hoje o hero usa foto. Para adicionar: coloque o .mp4 em `video/`, a capa em `img/web/` e acrescente um item em `data.js` (instruções no topo do arquivo). O carrossel, o visualizador e o filtro Fotos/Vídeos já suportam.
2. **Fotos da equipe e do evento montado** (estrutura, convidados, mesa). As fotos atuais são de pizzas e de um integrante cortando; só a de pizza servida mostra um evento.
3. **Foto real de Marcelo, Vick e Rita**. Hoje a seção da família é só texto.
4. **Cardápio validado**: lista completa de sabores e ingredientes. "Tomate e manjericão" estava descrito com orégano; ficou "Tomate fatiado sobre mussarela". Confirmar também portuguesa e queijo com tomate cereja (descritos pela foto).
5. **Condições**: o que está incluso, duração do serviço, mínimo de convidados, exigências do espaço (energia, área do forno).
6. **Área atendida**: só "São Paulo (SP)". Confirmar bairros/regiões e se atende Grande SP.
7. **Depoimento**: a frase do Instagram (agosto/2025) está sem nome. Pedir autorização e dados (nome, tipo de evento) ou trocar por avaliações autorizadas.
8. **WhatsApp e Instagram**: mantidos (11) 99327-6865 e @familiasiqueirapizzas; confirmar.
9. **Domínio**: ao definir, adicionar canonical, URLs absolutas em og:image, sitemap.xml e robots.txt.
10. **Logo**: usamos um recorte da foto do avental (`img/web/logo-*.webp`). Enviar o arquivo original.
11. **Analytics**: os eventos (clique_orcamento, abertura_galeria, visualizacao_video, clique_whatsapp) são enviados ao `dataLayer` se existir. Nenhum rastreador está instalado; só com IDs reais e consentimento.

## Segunda rodada (15/12)
- **FAQ** na home: só tem respostas que não dependem de dado novo (o que levam em termos gerais, "São Paulo (SP)", "valor/mínimo/duração combinados no orçamento", "formulário não reserva"). Quando a família confirmar estrutura inclusa, duração, mínimo e regiões, trocar as respostas em `index.html` (e em `tools` de geração, se usar).
- **Vídeo do hero**: não existe vídeo real. O código já carrega `window.HERO` (ver `data.js`) com poster, só quando a conexão e as preferências permitem.
- **Fotos do hero/fecho** são de 640–720 px; ficam nítidas até ~640 px. Para telas grandes, enviar originais.
- **Foto de Marcelo, Vick e Rita** ainda não existe.
- **Campos obrigatórios do formulário**: hoje só o nome. Confirmar com o responsável se data/convidados devem ser obrigatórios.
- Capturas antes/depois em `docs/capturas/`.

## Sprint 03 (Hero)
- **Logo**: ainda é um recorte circular do emblema bordado no avental (foto real). Enviar o arquivo original da logo para trocar `img/web/logo-circ-*.webp`.
- **Vídeo do hero**: sem arquivo real. Quando houver, configurar `window.HERO` em `data.js` (já com botão de pausar e fallback para a foto).
- **Foto do hero**: `corte-mussarela` tem só 640 px de largura; foi ampliada com nitidez leve (`img/web/hero-d.webp`). Em telas muito grandes aparece um pouco suave; enviar o original em alta resolução.
- Medição Lighthouse mobile (localhost, sem limitação de rede): Acessibilidade, Boas práticas e SEO = 100. Trace local: LCP ~0,4 s, CLS 0,00. **Não é medição de produção.**

## Refinamento final do Hero (15/12)
- Foto nova (`img/pizza-hero-original.jpg`, 1672×941, enviada pelo cliente) em AVIF e WebP (`img/web/hero-d-*`, `hero-m-*`). Original preservado; sem filtro de cor.
- Cabeçalho flutuante (pílula) em todas as páginas; faixa verde com descrições curtas só no desktop.
- Não testado: movimento reduzido reproduzido de fato, aparelho real, rede lenta, vídeo do hero (sem arquivo).

## Aprimoramento global da vitrine (15/12)
**Informações comerciais ainda pendentes (nada foi inventado):** o que está incluso, duração do rodízio, mínimo de convidados, região exata de atendimento, exigências do espaço, valores. As respostas do FAQ dizem "combinado no orçamento".
**Depoimento:** único, vindo de comentário público no Instagram (ago/2025). Confirmar autorização da pessoa antes da publicação definitiva.
**Fotos que precisam de tratamento profissional:** todas as fotos do cardápio e dos eventos têm 640–720 px e iluminações diferentes (não padronizei cor para não alterar os produtos). `queijo-tomate-cereja`, `portuguesa` e `chocolate` são as mais escuras/fechadas. Pedir originais em alta resolução.
**Materiais reais a produzir:** vídeos curtos (montagem da estrutura, forno, equipe servindo, convidados), foto da estrutura montada em evento, foto da equipe trabalhando de dia, ingredientes. Ao chegar, basta acrescentar itens em `data.js` (filtro Vídeos aparece sozinho).
**Analytics:** eventos já são enviados ao `dataLayer` (clique_orcamento, abertura_formulario, envio_solicitacao, clique_whatsapp, acesso_cardapio, abertura_galeria, visualizacao_video), mas NÃO há ferramenta de analytics instalada nem ID configurado.
**Não testado:** aparelho real, teclado virtual, rede lenta, vídeos (não há arquivos), filtros com vídeo, reduzir movimento reproduzido de fato.

## Rodada 3: orçamento premium, fundos e vídeo (15/12)
**Feito:** modal de orçamento redesenhado (2 colunas no desktop, sheet no celular, chips de tipo, atalhos 30/50/80/100, botão WhatsApp com ícone, texto de aviso); textura do body corrigida (o `background` shorthand apagava o `background-image`); eventos de tracking com `origem` (hero, cabecalho, barra_inferior, encerramento, eventos, cardapio, rodape, orcamento_direto), `interacao_formulario`, `erro_validacao_formulario` (só contagem), `redirecionamento_whatsapp`; vídeo com `formato:'vertical'` abre imersivo, `ordem`, `desc`; guia `COMO-ADICIONAR-MIDIA.md`.
**Texto do modal e benefícios:** "Atendimento direto com a família" e "Forno, equipe e estrutura no seu evento" foram escritos por mim a partir do que o site já afirma; confirmar com a família. "Orçamento sem compromisso" também precisa de confirmação.
**Não feito / depende de material:** vídeo de fundo no encerramento e vídeo do Hero (arquitetura do Hero pronta via `window.HERO`; sem vídeo real não implementei player fictício); fotos do cardápio e do encerramento ainda são as existentes (640–1080 px), pendente tratamento profissional; analytics sem ID.
**Não testado:** teclado virtual real, aparelho físico, reprodução de vídeo real (só a interface, com item fictício removido), iOS Safari.

## Rodada 4: vídeos reais (15/12)
**Originais** (preservados, fora do git, em `originais/`): video01-hero-bruto.mp4 (5,7 MB, 18,5 s, 720x1280, tinha tela dividida nos primeiros 5 s e quadros pretos) e video02-eventos-bruto.mp4 (4,7 MB, 21 s, 720x1280, vinheta "Seu EVENTO" até ~3 s e flash branco em ~12,5 s).
**Gerados** (`video/`, H.264 yuv420p, faststart, sem áudio): hero-pizza.mp4 (5,3 s, 576x1024, 1,1 MB), experiencia-siqueira.mp4 (16,6 s, 720x1280, 3,6 MB), experiencia-preview.mp4 (2,8 s, 360x640, 142 KB); pôster `img/web/experiencia-poster*.webp`.
**Cortes do Hero** (tempo no original): 10,4–13,45 montagem (presunto, abobrinha, tomate e manjericão), 6,5–7,4 queijo derretido, 8,95–9,95 corte, 15,0–16,15 pizza com avental Siqueira; fusões de 0,2 s e fusão final para loop. Fora de propósito: tela dividida, pretos, vinheta, flash, pizza de banana. Duração 5,3 s (abaixo dos 6–9 s pedidos): o material limpo contínuo não dá mais sem cenas escuras/de marca/banana.
**Áudio:** removido dos dois (direitos da música não confirmados). Para áudio no vídeo de eventos, confirmar autorização.
**Pendente:** fotografia definitiva do encerramento (o atual é a foto do corte, provisória); URL original do Instagram dos vídeos (campo opcional não preenchido); legendas (os vídeos não têm fala).
**Não testado:** Safari/Firefox, aparelho real, conexão lenta simulada (só `saveData` simulado), movimento reduzido real do SO (a lógica checa `prefers-reduced-motion`), gravação em vídeo da navegação.

## Ajuste de vídeos (15/12, pedido do dono)
Hero agora usa o vídeo 02 (cenas sem texto: massa com salaminho, forno abrindo, pizza de presunto, montagem com tomate e manjericão, forno fechando; 5,7 s, 973 KB, sem áudio). Portfólio (Nossos eventos e página de eventos) traz os DOIS vídeos inteiros COM áudio: experiencia-siqueira.mp4 (21 s, 4,3 MB) e preparo-pizzas.mp4 (19 s, 4,5 MB). O áudio só toca depois que a pessoa aperta play no visualizador. **Atenção:** a trilha de música original pode ter direitos de terceiros; o dono pediu o áudio, confirmar o uso fora do Instagram.

## Rodada 5: 3 fotos e 5 vídeos novos (15/12)
**Achado importante:** os 5 vídeos de WhatsApp são gravados em 1024×576 mas com rotação de -90° (displaymatrix). Exibidos, são **verticais 9:16 (576×1024)**, não horizontais. Por isso não há "Hero desktop horizontal" nem cards 16:9; entram como vídeos verticais (`formato:'vertical'`). O suporte a `formato:'horizontal'` (classe `.hz`, 2 colunas, 16:9) ficou pronto no código para futuros vídeos deitados.
**Originais** (em `originais/`, fora do git): foto-1000819053/54/55 e video-1000819091…95. A ligação nome→arquivo dos vídeos é inferida pela ordem de envio do WhatsApp (10.21.50→91 … 10.22.02→95). Fotos chegaram em 960×1280 (já reduzidas): sem como recuperar resolução.
| Original | Publicado | Duração | Tratamento |
|---|---|---|---|
| vídeo 91 | video/corte-presunto.mp4 | 8 s | cópia sem recodificar (faststart) |
| vídeo 92 | video/corte-tomate.mp4 | 10 s | cópia |
| vídeo 93 | video/da-bancada-ao-forno.mp4 | 4,8 s | cortei os 2,2 s iniciais (close desfocado); recodificado CRF 22 |
| vídeo 94 | video/forno-fechando.mp4 | 4,2 s | cópia (repete o fim do 93; fica por último) |
| vídeo 95 | video/corte-mussarela.mp4 | 17,5 s | cópia (repetitivo, nitidez média) |
Posters: quadros de maior nitidez com brilho adequado, 576×1024 WebP (~40 KB). Sem exposição/cor mexida nos vídeos (brilho médio 99–127/255, naturais). Estabilização e redução de ruído NÃO feitas: o ffmpeg disponível não tem deshake/vidstab/nlmeans. Áudio mantido (pedido do dono); **não foi ouvido por mim** e a trilha pode ter música de terceiros.
Fotos tratadas (individualmente, comparação em `revisao/` (local, não publicado)): pizza-abobrinha, pizza-milho-creme, pizza-tomate-presunto. Sem dar nome comercial aos sabores.
**Fotos com enquadramento fechado (as 3):** reabrir o quadro exige nova foto; sugestão de refazer na proporção 4:5, vista de cima ou 45°, luz de janela, assadeira inteira visível. Prioridade alta para a de abobrinha.
**Não alterado:** Hero (continua vídeo 02 aprovado pelo dono), encerramento (foto antiga do Hero, escolha do dono), Home (os novos não são destaque), fotos antigas (os originais existem em img/*.jpg; tratamento proposto na Etapa 01, aguardando aprovação). Brilho das antigas já é consistente (L 47–57); fora da curva: forno (L38, nitidez baixa) e margherita (saturação alta).

## Etapa 01 fotografica (15/12): aplicada
11 fotos tratadas a partir dos originais (img/*.jpg e originais/), aprovadas pelo dono. Script e comparacoes em revisao/ (local, fora do git). Encerramento e capa do video principal nao alterados (escolha pendente). Precisam de foto nova: queijo-tomate-cereja (pizza crua), fatia-rucula-evento e forno (desfocadas).

## Fase 05: cardápio oficial (15/12)
Fonte: fotografia do cardápio impresso enviada pelo dono. 16 salgadas + 4 doces, 4 horas de atendimento, estrutura completa, massas e molhos 100% artesanais, pizzas assadas na hora. Os itens 4 e 5 antigos deste arquivo ficam resolvidos na parte de lista de sabores, duração e estrutura.
- **Sabores com foto ligada:** Portuguesa, Rúcula com tomate seco, Banana.
- **Fotos a confirmar antes de ligar ao sabor:** `margherita` (parece Marguerita), `pizza-abobrinha` (parece Abobrinha), `corte-mussarela` (parece Mussarela), `pizza-milho-creme` (metade parece Milho com Catupiry ou Milho com mussarela), `chocolate` (parece Brigadeiro).
- **Saíram do cardápio público por não constarem na lista oficial:** "Queijo e tomate cereja" e "Chocolate". As fotos continuam no portfólio.
- **Ainda sem confirmação:** ingredientes, mínimo de convidados, preço, bebidas, pagamento, deslocamento, reserva, personalização, restrições alimentares, se os 20 sabores valem para todo evento.

## Fase 06 — formulário de orçamento
- Um único formulário nas 3 páginas (gerado de `DIALOGS`), lógica em `script.js`, estilos no bloco "orçamento (Fase 06)" do `style.css`.
- Obrigatórios: nome, ocasião, cidade ou bairro, e data ou "Ainda não defini a data". Opcionais: convidados (vazio vira "a definir"), ocasião de "Outro evento", informações adicionais.
- Rascunho: `sessionStorage`, chave `siqueira:orcamento` (campos do formulário). Serve para não perder o preenchimento ao fechar ou trocar de página; dura até a aba ser fechada. Nada em cookie ou localStorage. Data que já passou não é restaurada.
- Analytics: eventos vão só para o `dataLayer` (nenhuma ferramenta está configurada), sem dados digitados.
- Não testado em aparelho real: teclado virtual e seletor de data de iPhone/Android, abertura do app do WhatsApp.

## Fase 07 — tratamento audiovisual
- Tudo gerado a partir de `originais/` por `revisao/fase07/tratar.py` (cortes, correção de cor por clipe, x264 CRF 23–25, yuv420p tv bt709, faststart). Capas em `img/web/*-capa.webp`, extraídas dos vídeos tratados.
- Hero: `hero-desktop.mp4` (576x648) e `hero-mobile.mp4` (576x412), 10 s, sem áudio. Só uma versão é baixada. Com economia de dados, 2G ou movimento reduzido nada é baixado até a pessoa tocar no play.
- Sem estabilização (tremor medido abaixo de 0,5 px) e sem redução de ruído. Sem upscaling.
- **Áudio:** `experiencia-siqueira` e `preparo-pizzas` (Reels) têm música e saíram sem som, por falta de confirmação de direitos. No commit 6a3aa10 estão as versões antigas com som (sem os cortes nem a cor nova). Pôr som nos cortes novos faria a música pular a cada corte. Os 4 gravados no celular mantêm o som ambiente (não ouvido por mim).
- `corte-tomate` segue fora do portfólio e sem tratamento; um trecho do bruto dele abre o Hero.
- Para regravar no futuro: uma tomada horizontal (todo o acervo é vertical) e uma da pizza saindo assada do forno.
- Não testado: Safari, Firefox e aparelho real.

## Fases 08 e 09 — navegação, animações e consolidação
- As páginas são geradas por `python tools/build.py` (cabeçalho, barra inferior, rodapé e diálogos ficam lá). Não edite os três HTML à mão.
- Transição entre páginas usa View Transitions entre documentos; onde o navegador não suporta, a navegação é a normal.
- Revelações ao rolar são aplicadas só pelo script, em elementos abaixo da tela. Sem JS ou com movimento reduzido, nada fica escondido.
- Não testado: Safari, Firefox e aparelho real.
