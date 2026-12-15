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
  { tipo:'foto', arq:'corte-mussarela', titulo:'Cortada na hora', cat:'Equipe em ação', alt:'Pizzaiolo da Família Siqueira cortando uma pizza de mussarela', destaque:true },
  { tipo:'foto', arq:'forno', titulo:'O nosso forno', cat:'Nossa estrutura', alt:'Detalhe do forno usado pela Família Siqueira nos eventos', destaque:true },
  { tipo:'foto', arq:'fatia-rucula-evento', titulo:'Servida no evento', cat:'Pizzas servidas', alt:'Fatia de pizza de rúcula servida em um evento da Família Siqueira', destaque:true },
  { tipo:'foto', arq:'queijo-tomate-cereja', titulo:'Preparada na hora', cat:'Preparação', alt:'Pizza com queijo e tomate cereja antes de ir ao forno', destaque:true },
  { tipo:'foto', arq:'banana-canela', titulo:'Pizza doce e a equipe', cat:'Nossa equipe', alt:'Integrante da equipe de avental da Família Siqueira segurando pizza doce de banana', pos:'50% 60%', destaque:true },
  { tipo:'foto', arq:'chocolate', titulo:'Pizza de chocolate', cat:'Pizzas na hora', alt:'Pizza doce de chocolate com granulado' },
  { tipo:'foto', arq:'portuguesa', titulo:'Pizza portuguesa', cat:'Pizzas na hora', alt:'Pizza portuguesa com ovo e cebola' },
  { tipo:'foto', arq:'rucula-tomate-seco', titulo:'Rúcula e tomate seco', cat:'Pizzas na hora', alt:'Pizza fina de rúcula e tomate seco' }
];
