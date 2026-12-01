# Christmas Tree Simulator

Jogo de navegador em pixel art: escolha a sala, a árvore, os enfeites, o topo, o pisca-pisca e os extras, acenda as luzes e descubra o estilo do seu Natal.

Site estático, publicado pelo GitHub Pages (branch `main`, pasta raiz):

- `index.html`: a estrutura da página (tela inicial, cenário, card de opções)
- `style.css`: toda a estilização; as cores e fontes ficam nas variáveis do `:root` (`--color-…`, `--font-…`)
- `script.js`: o código do jogo (etapas, cálculo do estilo, desenho da cena, luzes, sons e resultado)
- `scene-data.js`: dados gerados pelas ferramentas de arte (ganchos dos enfeites, pisca-pisca, festão e lista de imagens); não edite à mão
- `assets/`: as artes em PNG (cenários, extensões de parede e piso, árvores, enfeites, extras e tela inicial)
- `.nojekyll`: diz ao GitHub Pages para publicar os arquivos como estão, sem passar pelo Jekyll

O uso é contado com o [GoatCounter](https://www.goatcounter.com/) (sem cookies e sem dados pessoais): visitas à página e eventos do jogo, como `started`, `lit-tree` e `style/…`.
