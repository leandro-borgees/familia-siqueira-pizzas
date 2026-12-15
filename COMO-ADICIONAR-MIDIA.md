# Como adicionar fotos e vídeos

Tudo fica em uma lista só, o arquivo `data.js`. A página inicial e a página de eventos leem dali.

## Foto
1. Gere duas versões em `img/web/`: `nome-m.webp` (menor, para o card) e `nome-l.webp` (maior, para o visualizador).
2. Acrescente uma linha em `window.MIDIAS`:

```js
{ id:'pizza-calabresa', tipo:'foto', arq:'pizza-calabresa', w:960, h:1280, wm:640, cat:'pizzas', nivel:'B', ordem:18,
  titulo:'Pizza de calabresa', desc:'Nossas pizzas', alt:'Pizza de calabresa com cebola' }
```

`w` e `h` são a largura e a altura do `-l.webp`; `wm` é a largura do `-m.webp`.

## Vídeo
1. Coloque o MP4 (com faststart) em `video/` e uma capa em `img/web/`.
2. Acrescente:

```js
{ id:'evento-jardim', tipo:'video', src:'video/evento-jardim.mp4', poster:'img/web/evento-jardim-poster.webp',
  w:576, h:1024, dur:'0:15', cat:'evento', nivel:'B', ordem:19,
  titulo:'Rodízio no jardim', desc:'Atendimento', alt:'Equipe servindo pizzas em um jardim' }
```

`w` e `h` são o tamanho em que o vídeo aparece na tela (vídeo de celular em pé: largura menor que altura).

## Campos
- `cat`: `pizzas`, `preparo`, `estrutura` ou `evento` (lista em `window.CATEGORIAS`). O filtro de uma categoria só aparece quando ela tem 3 ou mais mídias.
- `nivel`: `A` destaque, `B` complementar, `C` secundário.
- `ordem`: posição na galeria, do menor para o maior.
- `home`: de 1 a 5, coloca a mídia na página inicial (1 = a grande).
- `publico:false`: tira da galeria sem apagar o arquivo.

A grade do computador fecha sem espaços vazios com 17 mídias. Com outra quantidade, a última linha pode ficar incompleta.
