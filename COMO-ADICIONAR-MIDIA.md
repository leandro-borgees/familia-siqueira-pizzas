# Como adicionar fotos e vídeos

Tudo é controlado por `data.js`. Não é preciso mexer no HTML.

## Foto
1. Coloque o original em `img/` (ex.: `img/festa-joao.jpg`).
2. Gere duas versões WebP em `img/web/`: `festa-joao-m.webp` (640 px de largura) e `festa-joao-l.webp` (1080 px).
3. Em `data.js`, acrescente:
   `{ tipo:'foto', arq:'festa-joao', titulo:'Aniversário do João', cat:'Eventos', alt:'Descrição da foto', destaque:true }`

## Vídeo
1. Exporte em MP4 (H.264, som AAC). Reels: vertical 1080x1920, no máximo ~15 MB. Horizontal: 1280x720.
2. Salve em `video/` (ex.: `video/forno.mp4`) e uma capa em `img/web/forno-m.webp`.
3. Em `data.js`:
   `{ tipo:'video', src:'video/forno.mp4', poster:'img/web/forno-m.webp', titulo:'O forno a lenha', cat:'Nossa estrutura', alt:'Descrição', dur:'0:15', formato:'vertical', destaque:true }`

Campos: `destaque` (aparece na home; use até 3 vídeos), `ordem` (número menor aparece antes), `desc` (frase curta na legenda), `pos` (enquadramento da foto, ex. '50% 30%').
O filtro Fotos/Vídeos aparece sozinho quando existirem os dois tipos. Vídeos só carregam quando alguém toca neles, nunca tocam sozinhos e não têm áudio automático.
Depois de editar, publique (git push). Arquivos grandes: prefira até ~15 MB por vídeo no GitHub Pages.
