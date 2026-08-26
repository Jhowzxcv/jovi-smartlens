# JOVI SmartLens — Landing Page em React

Projeto da disciplina **Web Development** (Challenge FIAP 2026 — Sprint 3), em parceria com a
**JOVI Smartphone**.

A aplicação é a migração para **React** do protótipo da nossa solução de câmera inteligente, o
**JOVI SmartLens**: uma interface que lê a cena (distância, luz e conteúdo do enquadramento) e
sugere o modo certo no rodapé do visor, a um toque do polegar — sem submenu, sem ajuste manual de
ISO ou foco.

A página traz as seções pedidas no escopo do Challenge: **A Solução**, **Público-Alvo**,
**Galeria**, **Nossa Equipe** e **Contato**, além de um **protótipo interativo** do SmartLens.

---

## Sumário

- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Como instalar as dependências](#como-instalar-as-dependências)
- [Como executar o projeto](#como-executar-o-projeto)
- [Usuários e senhas](#usuários-e-senhas)
- [Direção visual](#direção-visual)
- [Estrutura de componentes](#estrutura-de-componentes)
- [Requisitos atendidos](#requisitos-atendidos)
- [Onde e como a IA foi utilizada](#onde-e-como-a-ia-foi-utilizada)
- [Links](#links)
- [Integrantes](#integrantes)

---

## Tecnologias utilizadas

| Tecnologia | Uso no projeto |
| --- | --- |
| **React 18** | Biblioteca de interface, com componentes funcionais e comunicação pai → filho via props |
| **Vite 5** | Ferramenta de build e servidor de desenvolvimento |
| **JavaScript (ES Modules)** | Linguagem da aplicação |
| **CSS3 (CSS Grid + Media Queries)** | Layout em grid e responsividade Desktop / Tablet / Mobile |
| **HTML5 semântico** | `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`, `dl`, `footer` |
| **IntersectionObserver** | Animação de entrada dos blocos durante a rolagem |
| **localStorage** | Persistência das capturas simuladas, do contador de leituras e das mensagens de contato |
| **Web API `Math`** | Simulação da leitura de cena (randomização, arredondamento, média, potência) |
| **Google Fonts** | Figtree (com fallback local caso não haja internet) |
| **Git + Vercel** | Versionamento e deploy |

Pré-requisito: **Node.js 18 ou superior** (desenvolvido e testado no Node 24) com o **npm**
instalado.

## Como instalar as dependências

```bash
# na raiz do projeto (pasta jovi-smartlens)
npm install
```

## Como executar o projeto

**Ambiente de desenvolvimento:**

```bash
npm run dev
```

O terminal exibirá o endereço local (por padrão <http://localhost:5173>). Abra no navegador.

**Gerar a versão de produção e testá-la localmente:**

```bash
npm run build     # gera a pasta dist/
npm run preview   # serve a build de produção (por padrão em http://localhost:4173)
```

> Não existe back-end neste projeto: toda a persistência é feita no `localStorage` do navegador,
> então não há servidor adicional para subir.

## Usuários e senhas

O projeto **não possui autenticação**. Todas as seções e o protótipo interativo estão abertos,
sem necessidade de login, usuário ou senha.

## Direção visual

A página segue a linguagem visual do site da **vivo** (vivo.com/pt), marca-mãe da JOVI, para que
a solução se apresente dentro da identidade do grupo:

- **Cores da marca:** azul `#415fff` (com `#546fff` no hover), texto `#242933`, apoio `#73859f` e
  superfícies claras `#f5f7fa` / `#f0f2f5` com linhas `#e9edf5`. As faixas escuras usam `#161b26`.
- **Tipografia:** família única geométrica (Figtree, no lugar da vivoSans do site original), com
  títulos em 700 e frases em caixa normal — sem caixa alta decorativa.
- **Formas:** cantos de 24px nos cards, 18px nos blocos internos e botões em pílula, como no site
  de origem.
- **Movimento:** curva `cubic-bezier(.33, 0, .67, 1)` em todas as transições, carrossel de abertura
  com troca automática a cada 7s e entrada encadeada do conteúdo, cards que sobem no hover e blocos
  que aparecem na rolagem via IntersectionObserver. Tudo desligado sob `prefers-reduced-motion`.
- **Estrutura:** carrossel de destaques, faixa de dois cards, seções centralizadas com rótulo em
  azul, grades de cards de produto e rodapé escuro — a mesma sequência de blocos da vivo.

## Estrutura de componentes

O `App` é o componente **pai**: guarda o estado da aplicação (capturas, contador de leituras e
mensagens) e distribui dados e funções para os **filhos** por meio de *props*.

```
src/
├─ main.jsx                  # ponto de entrada, monta o App
├─ App.jsx                   # componente pai: estado + props para os filhos
├─ index.css                 # tokens da marca, CSS Grid e responsividade
├─ data/
│  └─ conteudo.js            # todo o conteúdo textual (slides, seções, personas, equipe, modos)
├─ hooks/
│  ├─ useLocalStorage.js     # espelha o estado no localStorage
│  └─ useRevelar.js          # animação de entrada na rolagem (IntersectionObserver)
├─ utils/
│  └─ camera.js              # simulação da leitura de cena usando Math
└─ components/
   ├─ Header.jsx             # barra fixa com menu e ação principal (filho: Logo)
   ├─ Carrossel.jsx          # abertura em slides automáticos (filho: VisorCamera)
   ├─ VisorCamera.jsx        # o visor do aparelho, reutilizado em três seções
   ├─ Destaques.jsx          # faixa de dois cards de destaque
   ├─ CabecalhoSecao.jsx     # cabeçalho centralizado reutilizado pelas seções
   ├─ Revelar.jsx            # embrulha blocos na animação de rolagem
   ├─ Solucao.jsx            # seção A Solução (filhos: CaminhoToques, CardRecurso)
   ├─ CaminhoToques.jsx      # comparação de toques até o disparo
   ├─ CardRecurso.jsx        # um recurso (filho: IconeRecurso)
   ├─ IconeRecurso.jsx       # traços em SVG dos recursos
   ├─ Historia.jsx           # a narrativa em três momentos (filho: CardMomento)
   ├─ CardMomento.jsx        # um momento da história
   ├─ SmartLensDemo.jsx      # protótipo interativo (filhos: VisorCamera, CapturaCard)
   ├─ CapturaCard.jsx        # uma captura simulada
   ├─ PublicoAlvo.jsx        # seção Público-Alvo (filho: PersonaCard)
   ├─ PersonaCard.jsx        # ficha de uma persona
   ├─ Galeria.jsx            # seção Galeria (filho: CardTela)
   ├─ CardTela.jsx           # uma tela da interface (filho: VisorCamera)
   ├─ Equipe.jsx             # seção Nossa Equipe (filho: MembroCard)
   ├─ MembroCard.jsx         # card de um integrante
   ├─ Contato.jsx            # formulário validado + histórico de mensagens
   ├─ Footer.jsx             # rodapé (filho: Logo)
   └─ Logo.jsx               # marca em SVG
```

### localStorage

| Chave | Conteúdo |
| --- | --- |
| `jovi:capturas` | Últimas 12 capturas simuladas (modo, cena, confiança e parâmetros) |
| `jovi:contador` | Número de leituras já feitas, usado no painel do protótipo |
| `jovi:mensagens` | Últimas 20 mensagens enviadas no formulário de contato |

As três são lidas na inicialização e regravadas a cada mudança pelo hook `useLocalStorage`.
Os botões *Limpar capturas* e *Apagar histórico* removem os dados do navegador.

### Operações com `Math`

Concentradas em `src/utils/camera.js`:

- `Math.random()` + `Math.floor()` — sorteio do modo de câmera detectado;
- `Math.pow()` + `Math.round()` — números aleatórios com casas decimais controladas;
- `Math.min()` / `Math.max()` — limites da confiança da detecção e do obturador;
- `Math.round()` — ISO, abertura, média de confiança, distância e segundos poupados;
- média, contagem e máximo — confiança média, modo mais sugerido e a captura de maior confiança,
  que é a destacada em azul na lista.

## Requisitos atendidos

- **React com componentes funcionais e imports** — 23 componentes em `src/components`, todos
  funcionais, importados e compostos a partir do `App`.
- **Estrutura pai → filho** — cabeçalho, corpo e rodapé recebem dados e callbacks do `App` por
  props (ex.: `App → Galeria → CardTela → VisorCamera`).
- **localStorage** — capturas, contador e mensagens persistidos via hook customizado.
- **Operações com `Math`** — randomização, arredondamento e estatísticas do protótipo.
- **HTML semântico** — `header`, `nav`, `main`, `section`, `article`, `aside`, `figure`/
  `figcaption`, `dl` e `footer`.
- **CSS Grid** — grid container e grid item em toda a página: barra superior, carrossel (os
  slides dividem a mesma célula), destaques, comparação, grades de cards, painel do protótipo,
  galeria, contato e rodapé.
- **Responsividade** — Desktop (≥ 1025px), Tablet (641px–1024px) e Mobile (≤ 640px), com menu
  sanduíche a partir do tablet. Testado com emulação de dispositivo em 390px, 834px e 1440px.
- **Acessibilidade** — link "pular para o conteúdo", `aria-expanded`/`aria-label` na navegação,
  `aria-invalid` nos campos com erro, `role="img"` com descrição nos mockups, foco visível e
  suporte a `prefers-reduced-motion`.

## Onde e como a IA foi utilizada

A inteligência artificial (Claude, da Anthropic) foi utilizada como apoio ao desenvolvimento do
front-end: a partir do nosso Story Canvas da Sprint 3 e do documento do Challenge, a IA ajudou a
estruturar a árvore de componentes React, a escrever a base do CSS Grid responsivo, a revisar a
lógica de `localStorage` e das funções com `Math` e, numa segunda passada, a adaptar a página à
linguagem visual do site da vivo (cores, tipografia, formato dos blocos e animações), inclusive
corrigindo problemas encontrados em capturas de tela do próprio layout. Todo o conteúdo de negócio (proposta
do SmartLens, personas, narrativa e mensagens da campanha) foi definido pela equipe, e o código
foi lido, testado (`npm run build` e testes manuais nos três breakpoints) e ajustado por nós antes
da entrega. A IA **não** é usada dentro do produto final: a "inteligência" do SmartLens exibida na
página é uma simulação local em JavaScript.

## Links

- **Repositório Git:** _(preencher com o link do repositório do grupo)_
- **Deploy na Vercel:** _(preencher com o link gerado após o deploy)_

### Como publicar na Vercel

1. Suba o projeto para um repositório no GitHub.
2. Em <https://vercel.com>, escolha **Add New → Project** e importe o repositório.
3. A Vercel detecta o Vite automaticamente. Se precisar preencher manualmente:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Clique em **Deploy** e copie a URL gerada para este README e para o documento de entrega.

## Integrantes

| Nome | RM | Responsabilidade |
| --- | --- | --- |
| João Matheus Feliciano de Bueno | 569850 | Front-end e componentização React |
| Pedro Viana | 572971 | UX/UI e desenho da interface |
| Lucas Kobayashi | 569905 | Responsividade e CSS Grid |
| Jhonathan Dourado | 569568 | Storytelling e conteúdo |
