# KaeruTrack — site

Landing page estática de divulgação do KaeruTrack, o rastreador de encomendas
para Android. HTML, CSS e JavaScript. Sem build, sem framework, sem dependências.

## Como abrir

Dê dois cliques em `index.html` ou sirva a pasta:

```powershell
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Estrutura

```
index.html
assets/
  css/style.css
  js/main.js          # entrada do herói, copiar código, sapo ASCII, ano
  frog/frog.js        # 96 frames ASCII do sapo (112×57), inline para file://
  fonts/              # Geist + JetBrains Mono (também embutidas no CSS)
  brand/icon.png      # ícone do app
  screens/            # 5 capturas reais do app (1080×2340)
```

## Conteúdo

- **Telas**: capturas reais do app v8.0.0 (busca, rastreio e estatísticas),
  não são mockups.
- **Sapo ASCII**: 96 frames gerados a partir de um modelo STL, animados a 20 fps
  no herói, girando na horizontal. Em `prefers-reduced-motion`, fica parado no
  perfil. O modelo e as ferramentas de geração ficam em `../kaerutrack-tools/`,
  fora do site.
- **Transportadoras**: Correios, Loggi, Shopee Xpress, Cainiao, Anjun Express,
  Melhor Envio, Total Express, J&T Express e Magalog.
- **Links**: [GitHub](https://github.com/kkyago/KaeruTrack),
  [APK mais recente](https://github.com/kkyago/KaeruTrack/releases/latest/download/KaeruTrack.apk),
  [releases](https://github.com/kkyago/KaeruTrack/releases),
  [licença GPL-3.0](https://github.com/kkyago/KaeruTrack/blob/main/LICENSE),
  [GitHub Sponsors](https://github.com/sponsors/kkyago) e
  [Ko-fi](https://ko-fi.com/kkyago).

O KaeruTrack não é afiliado a nenhuma transportadora e usa APIs e dados públicos
de terceiros. O aviso completo está no README do projeto.

## Notas

- Tipografia: Geist (display e texto) e JetBrains Mono (labels, códigos e sapo),
  embutidas em base64 no CSS para funcionar também via `file://`.
- Movimento: entrada única do herói, sapo em loop e microinterações; respeita
  `prefers-reduced-motion`.
- Testado em 390, 768, 1024 e 1440 px, sem erros de console e sem overflow
  horizontal.
