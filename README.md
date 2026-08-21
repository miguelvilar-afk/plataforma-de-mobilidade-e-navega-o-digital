# AcessoMapa

**Plataforma de mobilidade e navegação digital inclusiva para pessoas com diferentes necessidades de acessibilidade.**

Este projeto é um protótipo front-end pronto para publicar no GitHub Pages.

## Recursos

- Mais de 50 destaques turísticos brasileiros já marcados.
- Carregamento opcional de atrações públicas do OpenStreetMap conforme o usuário aproxima o mapa.

- Mapa focado no Brasil com OpenStreetMap + Leaflet.
- Pesquisa de lugares/cidades/categorias.
- Filtros por recursos de acessibilidade.
- Lista alternativa ao mapa para navegação por teclado e leitor de tela.
- Informações detalhadas de acessibilidade por local.
- Leitura da página em voz alta.
- Comandos de voz, quando suportados pelo navegador.
- Alto contraste, modo escuro, tamanho de texto e foco.
- Redução de movimento.
- Modos de visão de cores.
- Botões/áreas clicáveis maiores.
- Formulário comunitário para reportar barreiras.
- Layout responsivo.
- HTML semântico e foco visível.

## Observação importante

Os marcadores incluídos são **dados demonstrativos/fictícios** para evitar apresentar
informações de acessibilidade não verificadas como fatos.

Para colocar o projeto em produção, conecte o front-end a:
1. banco de dados;
2. sistema de login;
3. moderação;
4. geocodificação;
5. fonte confiável de dados de acessibilidade;
6. sistema de rotas acessíveis.

## Publicar no GitHub Pages

1. Crie um repositório no GitHub.
2. Envie `index.html`, `styles.css`, `app.js` e este `README.md`.
3. Abra **Settings > Pages**.
4. Em **Build and deployment**, selecione **Deploy from a branch**.
5. Escolha a branch `main` e pasta `/root`.
6. Salve.

## Atalhos

- `Alt + A`: central de acessibilidade.
- `Alt + L`: ler página.
- `Alt + P`: parar leitura.

## Tecnologias

- HTML5
- CSS3
- JavaScript
- Leaflet 1.9.4
- OpenStreetMap

## Próximos passos recomendados

- Backend (Firebase, Supabase, Node ou outro).
- Autenticação.
- API de rotas.
- Dados reais e verificados de acessibilidade.
- Sistema de reputação/moderação.
- Upload de fotos.
- Atualizações em tempo real sobre elevadores, rampas e barreiras.


## Mapa aprimorado

- Marcadores visuais por categoria.
- Indicador de quantidade de recursos de acessibilidade por lugar.
- Destaque do local selecionado.
- Botões para enquadrar resultados e voltar ao mapa mundial.
- Modo de mapa ampliado.
- Legenda acessível.
- Distância em linha reta a partir da localização do usuário.
- Lista sincronizada visualmente com o mapa.


## Mapa do Brasil

O mapa fica limitado ao território brasileiro. Os pontos fixos são atrações conhecidas do país. Acessibilidade não confirmada aparece como **Não informado**, e o sistema tenta aproveitar tags públicas do OpenStreetMap quando o usuário aproxima uma cidade.
