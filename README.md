# Sistema de Gestão da Fazenda | Apresentação comercial TSA

Apresentação interativa para mostrar ao proprietário de uma fazenda de criação e cuidados de cavalos como seria
administrar a propriedade numa plataforma única: animais, histórico, saúde, alimentação, rotina, equipe,
instalações, reprodução, estoque, financeiro e **o acompanhamento pelo WhatsApp**.

Desenvolvido pela **TSA, Tavares Sistemas e Automação**.

**Esta é uma demonstração conceitual, não o sistema.** Não há banco de dados, backend, login nem envio real de
WhatsApp. As telas são HTML animado com dados fictícios. Funciona sem internet.

> O produto **ainda não tem nome**. A apresentação usa a descrição provisória "Sistema de Gestão da Fazenda"
> e a assinatura da TSA. Quando o nome for definido, veja "Trocar o nome" abaixo.

## O cliente

Apresentação preparada para o dono da **Fazenda Prosperidade** (logo enviada pelo Bruno em 30/11/2026, autorizada
para uso nesta apresentação). A marca aparece:

- no topo da barra lateral de todas as telas do sistema;
- na placa da porteira do haras isométrico (tela inicial, cenas 01, 03 e 17 e os dois filmes; a abertura começa nela);
- como foto do contato "Fazenda Prosperidade" no WhatsApp simulado (cenas 03 e 12);
- na cena 16 (fazenda modelo) e no encerramento ("Preparado para Fazenda Prosperidade").

Arquivo: `assets/img/cliente/prosperidade.png` (selo redondo recortado do fundo escuro da foto original). Nome e logo
estão em `FAZENDA` no topo do `data.js`. Para outro cliente, troque o arquivo e o `FAZENDA`, e a placa em
`window.ISO_NOME` no `index.html` e nos filmes.

## Como abrir

**Opção 1 (mais simples):** dê dois cliques em `index.html`. Abre no Chrome ou no Edge.

**Opção 2 (servidor local):**

```bash
cd ~/Documents/TSA/Cavalos_TSA/apresentacao
python3 -m http.server 8080
# abrir http://localhost:8080
```

No dia: Chrome ou Edge, monitor ou TV 16:9, e clique em **Iniciar apresentação**. O clique libera a tela cheia e
o áudio, conforme as regras dos navegadores.

## Modos e navegação

- **Iniciar apresentação (automático):** toca o filme de abertura e segue as cenas sozinho, com trilha. O botão de
  relógio (ou `A`) desliga o avanço automático para quem prefere conduzir a fala.
- **Navegação manual:** cada etapa roda e espera o apresentador.
- Cada cena tem de 1 a 5 etapas. O indicador no canto inferior direito mostra as etapas e avisa
  **Tela interativa** quando a tela já responde ao clique.
- `→` durante uma animação conclui a etapa em curso, sem pular. Filme: o primeiro `→` avisa, o segundo, em até
  2,5 s, pula. `←` na primeira etapa da cena volta ao filme.
- Link direto para uma cena: `index.html#12` (abre em modo manual, sem áudio).
- No toque: deslize para os lados. A barra de progresso no rodapé é clicável.

| Tecla | Ação |
| --- | --- |
| `→` `PgDn` | Concluir a etapa ou avançar (funciona com passador de slides) |
| `←` `PgUp` | Voltar etapa |
| `Shift` + `→` `←` | Próxima cena ou cena anterior |
| `Espaço` | Pausar ou retomar |
| `F` | Tela cheia |
| `G` | Índice de cenas |
| `L` | Alternar automático e manual |
| `A` | Avanço automático |
| `M` | Ligar ou desligar o áudio |
| `Home` `End` | Primeira ou última cena |
| `?` | Lista de atalhos |

## O fio condutor

Domingo, **29/11/2026, 15h34**. O tratador **João** abre a ficha do **Imperador** (garanhão Mangalarga Marchador,
Baia 03) no celular e registra a **vacina contra influenza equina**, lote FLU-2611, com próxima dose em
**29/12/2026**. Esse único registro alimenta o histórico do animal, o calendário sanitário, o estoque (a vacina
vai de 3 para 2 doses e entra na sugestão de compra), o custo do Imperador (+ R$ 68,00), o painel (vacinas a
vencer de 4 para 3) e o **WhatsApp do proprietário**.

A fazenda demonstrativa tem 10 animais, 8 baias, 4 piquetes, 5 funcionários e 2 prestadores externos, tudo
fictício.

## As 17 cenas

| Cena | Título | O que mostra | Interativo depois da animação |
| --- | --- | --- | --- |
| 01 | Abertura | Filme do haras isométrico, assinatura, a tese e as áreas da fazenda sinalizadas | |
| 02 | O desafio | Fragmentos da rotina (caderno, quadro da cocheira, mensagens, planilha) e a mesma pergunta com três respostas | |
| 03 | A proposta | O registro da vacina sai da Baia 03 e percorre o haras: sistema, histórico, estoque, custo e WhatsApp | |
| 04 | O plantel | Lista do plantel com foto e a ficha completa, com a resenha (pelagem e marcas) | Filtros (machos, fêmeas, reprodução, em tratamento) e a ficha de qualquer cavalo |
| 05 | O histórico | Linha do tempo de cada animal com responsável, custo e anexos | Trocar de animal, filtrar por tipo, abrir anexos |
| 06 | Saúde | Calendário sanitário do plantel, tratamentos, agenda veterinária, alergias | Filtros (a vencer, vencidas) e o detalhe de qualquer dose |
| 07 | Alimentação | Dieta individual, refeições por horário, trato do dia, consumo e custo | Trocar de animal e confirmar o trato das 17:00 |
| 08 | Manejo e equipe | Quadro do dia (pendentes, atrasadas, concluídas), celular do funcionário, equipe e perfis de acesso | Filtrar por pessoa, concluir tarefas no quadro ou no celular |
| 09 | Instalações | Mapa das baias e piquetes, ocupação, transferência do Duque, manutenção | Abrir qualquer baia ou piquete e transferir animais (respeita capacidade) |
| 10 | Reprodução | Gestação da Safira com previsão de parto, coberturas, eventos e genealogia da Aurora | Cada cobertura mostra a sua linha do tempo; a árvore abre fichas |
| 11 | Estoque | Saldo, mínimo, consumo pelas dietas, dias de cobertura, sugestão de compra, movimentações | Filtro por categoria e gerar os pedidos de compra |
| 12 | WhatsApp | **Destaque:** celular do funcionário, plataforma atualizando e o WhatsApp do proprietário | Simular vacinação, alimentação, medicamento, ocorrência, alerta preventivo e resumo do dia |
| 13 | Financeiro | Custo mensal de cada animal, despesas por categoria, contas a pagar e a receber | Abas e a conta de qualquer animal |
| 14 | Gestão | Painel do proprietário com os indicadores, alertas e nove relatórios | Mês, trimestre e semestre recalculam; os relatórios abrem |
| 15 | Jornada completa | O mesmo registro segundo a segundo, das 15:34:02 às 15:34:05 | |
| 16 | Para outras fazendas | A Prosperidade como fazenda modelo e outros perfis (haras, criatório, centro de treinamento, hotel de cavalos) no mesmo sistema, cada um com seus dados | |
| 17 | Encerramento | Filme, haras, assinatura, "Preparado para Fazenda Prosperidade" e "Desenvolvido por Tavares Sistemas e Automação" | |

Capítulos (cartela entre cenas): O contexto (02), Os animais (04), A rotina (08), O proprietário informado (12),
A visão do proprietário (14), Além da porteira (16).

## Estrutura

```
index.html                 tela inicial, índice, ajuda, controles e ordem dos scripts
assets/css/base.css        identidade (único lugar com cor em hexadecimal), fontes, palco 16:9, cartela de capítulo
assets/css/hud.css         controles, tela inicial, índice, indicador de etapas
assets/css/app.css         casca do software e componentes: tabelas, selos, gráficos, janelas, celular, WhatsApp
assets/css/scenes.css      composição de cada cena, uma seção por cena
assets/js/data.js          massa de dados ilustrativa: a única fonte de verdade, com todos os cálculos
assets/js/iso.js           haras isométrico gerado por código (telas e filmes)
assets/js/kit.js           componentes (casca, gráficos, retratos, celular, WhatsApp) e utilitários de animação
assets/js/engine.js        motor de navegação (copiado do TSA DIESEL; não mexa sem motivo)
assets/js/scenes/          uma cena por arquivo, s01-abertura.js a s17-encerramento.js
assets/js/vendor/          GSAP
assets/fonts/              Inter e Font Awesome
assets/img/                logotipo e monogramas TSA, favicon, cavalos/ (foto de perfil de cada animal)
assets/video/              abertura e encerramento (WebM, MP4 e pôster)
assets/audio/              trilha de fundo e partituras dos filmes
producao/video/            filmes em HyperFrames: o haras isométrico com câmera e vida (shared/vida.js) e render-all.sh
producao/audio/            gerador da trilha (Python) e finalizar.sh
testes/                    provas: capturas, teste das cenas, teste das interações e conferência dos dados
```

## Como alterar

- **Dados, nomes e valores:** só em `assets/js/data.js`. Indicadores, custos por animal, alertas, ocupação,
  estoque, sugestão de compra, resumo do dia e mensagens do WhatsApp são **calculados** ali. Altere a origem,
  nunca a tela. Exemplos: mudar o preço de um saco de ração em `ESTOQUE` muda a dieta (cena 07), o custo de cada
  animal (13), o painel (14) e o valor em estoque (11); mudar a data de uma vacina em `APLIC` muda o calendário
  (06), os alertas (14) e o lembrete do WhatsApp (12).
- **"Hoje":** `HOJE` e `AGORA` no topo do `data.js` (domingo, 29/11/2026, 15h20). Tarefas atrasadas, idades,
  vencimentos e dias de gestação saem daí.
- **Mensagens do WhatsApp:** objeto `WA` no fim do `data.js`. A de vacinação segue o texto do briefing.
- **Textos de uma cena:** o arquivo em `assets/js/scenes/`. Título em `head(...)`, etapas em `beats([...])`.
- **Etapas e tempos:** no `anim()` da cena. Cada `step(tl, el, i, tempo)` abre uma etapa.
- **Cores:** o bloco `:root` de `assets/css/base.css`.
- **Haras isométrico:** `assets/js/iso.js` desenha cocheira, galpão, escritório, piquetes, redondel, cavalos e
  pessoas por código. Mudou ali, muda nas cenas 01, 03 e 16 e, depois de renderizar, nos filmes.
- **Fotos dos cavalos:** `assets/img/cavalos/<id>.jpg` (quadradas, 400 px). Para trocar pela foto real do animal do
  cliente, substitua o arquivo mantendo o nome. A resenha (silhueta na cor da pelagem com as marcas) fica na ficha;
  as marcas estão em `marcas` no `data.js`.
- **Filmes:** edite `producao/video/abertura/index.html` ou `encerramento/index.html` (câmera e movimento em
  `producao/video/shared/vida.js`) e rode `producao/video/render-all.sh` (ou `render-all.sh abertura`). Usa o
  HyperFrames já instalado no computador e o ffmpeg, sem internet. O filme de abertura termina no mesmo quadro da
  cena 01 e o de encerramento no da cena 17.
- **Áudio:** `python3 producao/audio/gerar_trilha.py` e depois `producao/audio/finalizar.sh`. As partituras
  seguem os tempos dos filmes: mudou um, ajuste o outro. Para uma trilha licenciada, substitua
  `assets/audio/trilha.mp3` mantendo o nome.
- **Trocar o nome (quando houver):** a assinatura está em `Kit.marca()` (`assets/js/kit.js`), no centro da cena
  03 (usa a mesma função), na tela inicial (`index.html`, título da aba e descrição), no título da aba
  (`engine.js`, `document.title`), nos filmes (`producao/video/*/index.html`, renderize de novo) e neste README.
  Procure por "Gestão da Fazenda" em todos os arquivos.

## Provas

```bash
cd ~/Documents/TSA/Cavalos_TSA/apresentacao/testes
node conferir-dados.js                                   # 24 conferências de coerência dos números
for n in $(seq 1 17); do timeout 60 python3 teste-cenas.py .. $n; done   # etapas, cliques, console
python3 teste-cenas.py .. --fluxo                        # Iniciar, filme tocando, cena 1 depois do filme
python3 teste-interacoes.py ..                           # o clique muda a tela de verdade (22 casos)
./capturas.sh .. /tmp/capturas 1 4 12@9.6 14 --w 1366 --h 768
```

Precisam do Playwright para Python. Não alteram a apresentação.

## Comportamentos de segurança

- **Vídeo indisponível:** a apresentação segue direto para a cena.
- **Áudio indisponível:** o restante funciona.
- **`prefers-reduced-motion`:** sem filmes nem avanço automático; cada etapa aparece pronta.
- **Telas interativas:** respondem só depois da animação; voltar uma etapa reconstrói a cena. Nada é gravado.

## Sobre o conteúdo

- Todos os dados são fictícios e marcados como **Dados ilustrativos**: animais, registros, pessoas, fornecedores,
  valores e a égua de terceiro. Nenhum dado real de propriedade, funcionário ou proprietário.
- A apresentação não afirma nada sobre a fazenda do cliente. Os desafios da cena 02 são comuns ao setor.
- O espaço "Sua fazenda" no software é o lugar da marca do cliente, só preenchido com autorização.
- WhatsApp é **simulado**: a tela diz que nenhuma mensagem é enviada e que a integração (API oficial do WhatsApp
  Business) depende de configuração e contratação na implantação. A consulta pelo proprietário via WhatsApp
  aparece como **possibilidade futura, fora desta proposta**.
- Texto em português do Brasil, sem travessão. A única exclamação é a da mensagem de vacinação, escrita assim
  no briefing.

## Identidade visual

- Linguagem própria desta apresentação, com o rigor das outras da TSA: Inter em todos os textos, títulos em 900,
  revelação "pixel drift", telas de software com dados que fecham. Não copia a estrutura do TSA DIESEL.
- Ilustração isométrica clara do haras (como na apresentação da JR Ramos, mas com construções e animais de fazenda
  de cavalos) e o desafio contado em fragmentos da rotina (como na Métrika).
- Paleta do briefing: branco, areia `#F2F0EC`, cinza quente `#D6D1C9`, marrom suave `#8B735E`, marrom `#65452F` e
  café `#38291F`, com caramelo `#8E5E33` para destaque. A cena do WhatsApp é a única escura, para dar destaque.
- Telas do sistema com cantos discretos (4 a 8 px).
- O nome do produto não foi definido: a assinatura usa "Sistema de Gestão da Fazenda".

## Créditos

- Motor de navegação, padrão de cenas e componentes: copiados e adaptados do TSA DIESEL (que adaptou a Métrika),
  sem alterar os originais.
- Filmes: animação original do haras isométrico em SVG e GSAP, renderizada com HyperFrames.
- Áudio: composição original sintetizada em Python (numpy e scipy), sem samples nem música de terceiros.
- Bibliotecas e fontes: GSAP (licença padrão GreenSock), Inter (SIL OFL), Font Awesome Free (fontes
  SIL OFL).
- Ilustração isométrica, resenhas e desenho do cavalo: vetores próprios desta apresentação.
- Fotos de perfil dos cavalos: Unsplash (licença Unsplash, uso comercial permitido). Ilustram animais fictícios.

| Arquivo | Código Unsplash | Fotógrafo |
| --- | --- | --- |
| imperador.jpg | fQ2n2lRV0dw | Kirsten Drew |
| relampago.jpg | BFZHJEFTXWg | |
| safira.jpg | HXy8QT3A4wE | Sergio Rodriguez |
| estrela.jpg | vyFbN52v0W8 | Weyland Swart |
| campeiro.jpg | QTboi9EXkd0 | Denise L |
| valente.jpg | -MMRAIrqgUE | Rich Dahlgren |
| princesa.jpg | XWs2KWUmx6U | |
| aurora.jpg | QQvIGIrVhHo | Robert Hoffmann |
| duque.jpg | LPh0bvQjvO8 | Roger Starnes Sr |
| trovao.jpg | A4OWo-GyOSk | Robin Edqvist |
