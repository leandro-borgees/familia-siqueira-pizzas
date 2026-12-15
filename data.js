/* Mídias dos eventos. Para adicionar material novo, acrescente um item aqui.
   Foto:  { tipo:'foto',  arq:'nome-do-arquivo-sem-extensao', titulo:'...', cat:'...', alt:'...', pos:'50% 50%', destaque:true }
          (gere img/web/<arq>-m.webp e -l.webp)
   Vídeo: { tipo:'video', src:'video/nome.mp4', poster:'img/web/capa-m.webp', titulo:'...', cat:'...', alt:'...', destaque:true }
   Campos extras opcionais: dur:'0:18' (duração), formato:'vertical'|'horizontal' (vertical = Reels, abre imersivo), desc:'frase curta', ordem:1 (menor aparece antes; sem ordem, vale a ordem da lista).
   "destaque" = aparece no carrossel da página inicial (use até 3 vídeos + fotos). */
/* Vídeo do hero (opcional, 8–12 s, mudo, em loop):
   window.HERO = { video:'video/hero.mp4', poster:'img/web/corte-mussarela-l.webp' };
   Sem isto, o hero usa a foto. */
window.HERO = { video:'video/hero-pizza.mp4' }; // foto do Hero é poster e fallback
window.MIDIAS = [
  { id:'experiencia-siqueira', tipo:'video', src:'video/experiencia-siqueira.mp4', preview:'video/experiencia-preview.mp4', poster:'img/web/experiencia-poster-m.webp', titulo:'Veja a experiência Siqueira em movimento', cat:'Rodízio em ação', alt:'Vídeo do rodízio da Família Siqueira: preparo das pizzas, forno e atendimento no evento', dur:'0:21', formato:'vertical', destaque:true, ordem:0 },
  { id:'preparo-pizzas', tipo:'video', src:'video/preparo-pizzas.mp4', poster:'img/web/preparo-poster-m.webp', titulo:'Do preparo ao corte', cat:'Preparo das pizzas', alt:'Vídeo do preparo das pizzas da Família Siqueira: montagem, forno e corte', dur:'0:19', formato:'vertical', destaque:true, ordem:1 },
  { id:'corte-presunto', tipo:'video', src:'video/corte-presunto.mp4', poster:'img/web/corte-presunto-poster.webp', titulo:'O corte da pizza', cat:'Preparação', alt:'Pizzaiolo da Família Siqueira cortando uma pizza com fatias de embutido e creme branco', dur:'0:08', formato:'vertical', ordem:2 },
  { tipo:'foto', arq:'pizza-abobrinha', titulo:'Pizza de abobrinha', cat:'Nossas pizzas', alt:'Pizza fina com abobrinha, queijo gratinado e molho de tomate', ordem:3 },
  { id:'corte-tomate', tipo:'video', src:'video/corte-tomate.mp4', poster:'img/web/corte-tomate-poster.webp', titulo:'Corte de perto', cat:'Preparação', alt:'Corte de uma pizza com tomates, folhas de manjericão, queijo e fatias de embutido', dur:'0:10', formato:'vertical', ordem:4 },
  { tipo:'foto', arq:'pizza-milho-creme', titulo:'Pizza de duas coberturas', cat:'Nossas pizzas', alt:'Pizza dividida entre milho com creme branco e queijo com orégano', ordem:5 },
  { id:'da-bancada-ao-forno', tipo:'video', src:'video/da-bancada-ao-forno.mp4', poster:'img/web/da-bancada-ao-forno-poster.webp', titulo:'Da bancada ao forno', cat:'Preparação', alt:'Pizza com cebola, ovo e embutido sendo colocada no forno', dur:'0:05', formato:'vertical', ordem:6 },
  { tipo:'foto', arq:'pizza-tomate-presunto', titulo:'Pizza de duas coberturas', cat:'Nossas pizzas', alt:'Pizza com tomates e manjericão de um lado e fatias de embutido com creme do outro', ordem:7 },
  { id:'corte-mussarela', tipo:'video', src:'video/corte-mussarela.mp4', poster:'img/web/corte-mussarela-poster.webp', titulo:'Pizza de mussarela sendo fatiada', cat:'Preparação', alt:'Pizza de mussarela com orégano sendo cortada com cortador dourado', dur:'0:17', formato:'vertical', ordem:8 },
  { id:'forno-fechando', tipo:'video', src:'video/forno-fechando.mp4', poster:'img/web/forno-fechando-poster.webp', titulo:'O forno fechando', cat:'Nossa estrutura', alt:'Forno elétrico com a tampa abrindo e fechando sobre uma pizza', dur:'0:04', formato:'vertical', ordem:9 },
  { tipo:'foto', arq:'corte-mussarela', titulo:'Cortada na hora', cat:'Equipe em ação', alt:'Pizzaiolo da Família Siqueira cortando uma pizza de mussarela', destaque:true },
  { tipo:'foto', arq:'forno', titulo:'O nosso forno', cat:'Nossa estrutura', alt:'Detalhe do forno usado pela Família Siqueira nos eventos', destaque:true },
  { tipo:'foto', arq:'fatia-rucula-evento', titulo:'Servida no evento', cat:'Pizzas servidas', alt:'Fatia de pizza de rúcula servida em um evento da Família Siqueira', destaque:true },
  { tipo:'foto', arq:'queijo-tomate-cereja', titulo:'Preparada na hora', cat:'Preparação', alt:'Pizza com queijo e tomate cereja antes de ir ao forno', destaque:true },
  { tipo:'foto', arq:'banana-canela', titulo:'Pizza doce e a equipe', cat:'Nossa equipe', alt:'Integrante da equipe de avental da Família Siqueira segurando pizza doce de banana', pos:'50% 60%', destaque:true },
  { tipo:'foto', arq:'chocolate', titulo:'Pizza de chocolate', cat:'Pizzas na hora', alt:'Pizza doce de chocolate com granulado' },
  { tipo:'foto', arq:'portuguesa', titulo:'Pizza portuguesa', cat:'Pizzas na hora', alt:'Pizza portuguesa com ovo e cebola' },
  { tipo:'foto', arq:'rucula-tomate-seco', titulo:'Rúcula e tomate seco', cat:'Pizzas na hora', alt:'Pizza fina de rúcula e tomate seco' }
];
