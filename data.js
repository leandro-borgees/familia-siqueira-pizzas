/* Acervo de fotos e vídeos. É a única lista: a Home e a página de eventos leem daqui.
   Campos:
     id      identificador único
     tipo    'foto' (arq = nome em img/web, com versões -m.webp e -l.webp) ou 'video' (src + poster)
     w, h    largura e altura reais em pixels, já considerando a rotação do vídeo (a orientação sai daqui)
     wm      largura da versão -m (só fotos, usada no srcset)
     cat     conteúdo: uma chave de CATEGORIAS. O filtro da categoria aparece quando ela tem 3 ou mais itens
     nivel   'A' destaque comercial, 'B' complementar, 'C' secundário
     ordem   posição na galeria (menor aparece antes)
     titulo, desc, alt   legenda, linha complementar e texto alternativo
     home    1 a 5: aparece na página inicial nessa posição (1 = mídia principal)
   Opcionais: dur ('0:18'), pos (object-position da miniatura), preview (vídeo mudo curto),
   publico:false (mantém o arquivo, mas não mostra na galeria; as fotos só de pizza ficam no cardápio). */
window.HERO = { desktop:'video/hero-desktop.mp4', mobile:'video/hero-mobile.mp4' }; // foto do Hero é poster e fallback
window.CATEGORIAS = { pizzas:'Pizzas', preparo:'Preparação', estrutura:'Estrutura', evento:'No evento' };
window.MIDIAS = [
  { id:'experiencia-siqueira', tipo:'video', src:'video/experiencia-siqueira.mp4', poster:'img/web/experiencia-siqueira-capa.webp', w:720, h:1280, dur:'0:15', cat:'evento', nivel:'A', ordem:0, titulo:'A experiência Siqueira', desc:'Rodízio em ação', alt:'Integrante da equipe servindo pizza no salão durante um evento', preview:'video/experiencia-preview.mp4', home:1 },
  { id:'queijo-tomate-cereja', tipo:'foto', arq:'queijo-tomate-cereja', w:720, h:1280, wm:640, cat:'preparo', nivel:'B', ordem:1, titulo:'Preparada na hora', desc:'Antes de ir ao forno', alt:'Pizza com queijo e tomate cereja antes de ir ao forno', publico:false },
  { id:'preparo-pizzas', tipo:'video', src:'video/preparo-pizzas.mp4', poster:'img/web/preparo-pizzas-capa.webp', w:720, h:1280, dur:'0:12', cat:'preparo', nivel:'A', ordem:2, titulo:'Do preparo ao corte', desc:'Montagem, forno e corte', alt:'Preparo das pizzas da Família Siqueira: montagem, forno e corte', home:3 },
  { id:'corte-mussarela-foto', tipo:'foto', arq:'corte-mussarela', w:596, h:1081, wm:596, cat:'preparo', nivel:'A', ordem:3, titulo:'O cuidado em cada fatia', desc:'Equipe em ação', alt:'Pizzaiolo de avental da Família Siqueira cortando uma pizza de mussarela', home:2 },
  { id:'da-bancada-ao-forno', tipo:'video', src:'video/da-bancada-ao-forno.mp4', poster:'img/web/da-bancada-ao-forno-capa.webp', w:576, h:1024, dur:'0:05', cat:'estrutura', nivel:'B', ordem:4, titulo:'Da bancada ao forno', desc:'Entrada da pizza no forno', alt:'Pizza com cebola, ovo e embutido sendo colocada no forno', home:5 },
  { id:'forno', tipo:'foto', arq:'forno', w:640, h:1136, wm:640, cat:'estrutura', nivel:'B', ordem:5, titulo:'O nosso forno', desc:'Detalhe do equipamento', alt:'Detalhe do forno usado pela Família Siqueira nos eventos' },
  { id:'pizza-tomate-presunto', tipo:'foto', arq:'pizza-tomate-presunto', w:960, h:1280, wm:640, cat:'pizzas', nivel:'A', ordem:6, titulo:'Meio a meio com tomate cereja', desc:'Nossas pizzas', alt:'Pizza com tomates e manjericão de um lado e fatias de embutido com creme do outro', publico:false },
  { id:'corte-presunto', tipo:'video', src:'video/corte-presunto.mp4', poster:'img/web/corte-presunto-capa.webp', w:576, h:1024, dur:'0:07', cat:'preparo', nivel:'B', ordem:7, titulo:'Finalização no corte', desc:'Corte da pizza', alt:'Pizzaiolo cortando uma pizza com fatias de embutido e creme branco' },
  { id:'pizza-abobrinha', tipo:'foto', arq:'pizza-abobrinha', w:960, h:1280, wm:640, cat:'pizzas', nivel:'A', ordem:8, titulo:'Pizza de abobrinha', desc:'Nossas pizzas', alt:'Pizza fina com abobrinha, queijo gratinado e molho de tomate', publico:false },
  { id:'corte-mussarela', tipo:'video', src:'video/corte-mussarela.mp4', poster:'img/web/corte-mussarela-capa.webp', w:576, h:1024, dur:'0:11', cat:'preparo', nivel:'B', ordem:9, titulo:'Mussarela em fatias', desc:'Corte de perto', alt:'Pizza de mussarela com orégano sendo cortada com cortador dourado' },
  { id:'fatia-rucula-evento', tipo:'foto', arq:'fatia-rucula-evento', w:720, h:1280, wm:640, cat:'evento', nivel:'A', ordem:10, titulo:'Servida no evento', desc:'Pronta para provar', alt:'Fatia de pizza de rúcula servida em um evento da Família Siqueira', home:4 },
  { id:'pizza-milho-creme', tipo:'foto', arq:'pizza-milho-creme', w:960, h:1280, wm:640, cat:'pizzas', nivel:'B', ordem:11, titulo:'Meio a meio com milho', desc:'Nossas pizzas', alt:'Pizza dividida entre milho com creme branco e queijo com orégano', publico:false },
  { id:'banana-canela', tipo:'foto', arq:'banana-canela', w:1080, h:1920, wm:640, cat:'pizzas', nivel:'B', ordem:12, titulo:'Pizza doce de banana', desc:'Nossas pizzas doces', alt:'Integrante da equipe de avental da Família Siqueira segurando pizza doce de banana', pos:'50% 60%', publico:false },
  { id:'rucula-tomate-seco', tipo:'foto', arq:'rucula-tomate-seco', w:1080, h:1920, wm:640, cat:'pizzas', nivel:'B', ordem:13, titulo:'Rúcula com tomate seco', desc:'Nossas pizzas', alt:'Pizza fina de rúcula e tomate seco', publico:false },
  { id:'portuguesa', tipo:'foto', arq:'portuguesa', w:1080, h:1693, wm:640, cat:'pizzas', nivel:'B', ordem:14, titulo:'Pizza portuguesa', desc:'Nossas pizzas', alt:'Pizza portuguesa com ovo e cebola', publico:false },
  { id:'chocolate', tipo:'foto', arq:'chocolate', w:720, h:985, wm:640, cat:'pizzas', nivel:'B', ordem:15, titulo:'Pizza doce', desc:'Nossas pizzas doces', alt:'Pizza doce com cobertura de chocolate e granulado', publico:false },
  { id:'forno-fechando', tipo:'video', src:'video/forno-fechando.mp4', poster:'img/web/forno-fechando-capa.webp', w:576, h:1024, dur:'0:04', cat:'estrutura', nivel:'C', ordem:16, titulo:'O forno em ação', desc:'Tampa fechando sobre a pizza', alt:'Tampa do forno fechando sobre uma pizza' },
  { id:'corte-tomate', tipo:'video', src:'video/corte-tomate.mp4', poster:'img/web/corte-tomate-poster.webp', w:576, h:1024, dur:'0:10', cat:'preparo', nivel:'C', ordem:17, titulo:'Corte de perto', desc:'Corte da pizza', alt:'Corte de uma pizza com tomates, manjericão, queijo e fatias de embutido', publico:false }
];
