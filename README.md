# Retrospectiva do internato

Apresentação interativa: a TV mostra o "prontuário" da turma e os celulares votam ao vivo.

- `public/tv.html`: tela da TV (abrir no PC ligado na TV)
- `public/index.html`: página do celular (o QR code da TV aponta pra cá)
- `public/conteudo.js`: todos os textos, estágios, votações e nomes. É o único arquivo que precisa editar.
- `public/firebase.js`: conexão com o banco
- `public/teste.html`: página de teste do backend

Publicar: `firebase deploy --only hosting`

Na TV: setas navegam, R revela o resultado, F põe em tela cheia.
