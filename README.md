# JOVI SmartLens — Sprint 4

Evolução do mesmo projeto da Sprint 3, em entrega conjunta de Front-end Design e Web Development. A landing page foi preservada e recebeu a Central de Leituras, com simulação de contexto, preferência por modo, histórico e intercâmbio JSON com Python.

## Execução

Requisito: Node.js 20.19+ (ou 22.12+). Na pasta do projeto:

```sh
npm ci
npm run dev
```

Abra a URL exibida pelo Vite (normalmente http://localhost:5173). Para produção e testes:

```sh
npm run build
npm run preview
npm test
```

O pacote local também inclui `dist/` já compilado e `visualizar.py`. Com Python 3.10+, execute `python visualizar.py` e abra http://127.0.0.1:8000 para revisar a compilação sem instalar dependências Node.

Não há servidor de back-end obrigatório. O catálogo mockado é servido em `/api/modos.json`; o clima usa fetch para a API pública Open-Meteo, com timeout e tratamento de erro.

## Acesso de demonstração

- Usuário: `demo@smartlens.local`
- Senha: `SmartLens4!`
- A sessão fica no sessionStorage. É proteção demonstrativa de navegação, sem autenticação segura, usuários reais ou dados pessoais.

## Rotas

- `/` — landing page pública da solução.
- `/entrar` — acesso de demonstração.
- `/ajuda` — guia público.
- `/app` — Central, protegida por sessão demonstrativa; redireciona para `/entrar` sem sessão.

## O que mudou

- React: componentes funcionais, props e React Router.
- Tailwind CSS 4 no Vite: layouts e controles da Central, login e ajuda; identidade visual e CSS anterior preservados na landing page.
- Hooks nativos: useState, useEffect, useMemo, useCallback e useRef.
- Hooks próprios: useCentral (estado validado e persistência), useApi (fetch, timeout e estados) e useLocalStorage (demo pública herdada).
- Leitura contextual com aceitação ou dispensa explícita; preferências por modo e filtro.
- Persistência em localStorage, IDs monotônicos e remoção com desfazer da última leitura da sessão.
- Integração de arquivo JSON com o Python: importar, exportar e validar o contrato versão 1.
- API mockada de modos e consulta externa Open-Meteo.
- Layout com breakpoints de celular, tablet e desktop, labels e mensagens de estado.

## Integração com Python

1. No Python da Sprint 4, registre uma leitura e escolha 8 para exportar JSON.
2. Entre em `/app` e use Importar JSON do Python.
3. Use Exportar JSON para Python e, no terminal, a opção 9.

A importação adiciona leituras, com IDs locais novos. Importar o mesmo arquivo novamente adiciona outra cópia. As preferências locais são preservadas. Limites: 10 MB e 10000 registros. `test/exemplo_python.json` é um exemplo sintético; `test/retorno_react.json` é uma saída dos testes de intercâmbio.

## Testes e limites

Build de produção executado, quatro testes JavaScript e sete testes Python aprovados. Intercâmbio Python → React → Python validado. API Open-Meteo respondeu HTTP 200. O fluxo de login e aceitação da Central foi conferido no Chrome local.

O protótipo não tira fotos nem controla sensores reais. A confiança é calculada por regras, não é uma medida de precisão de IA. Imagens e recursos ópticos apresentados são conceituais. A estimativa de tempo herdada da demo pública é ilustrativa. Não foram realizados testes de usabilidade com participantes nem testes em aparelhos físicos.

## Repositório e publicação

- Repositório de origem da Sprint 3: https://github.com/Jhowzxcv/jovi-smartlens
- Sprint 4: alterações preparadas localmente na branch `sprint-4`; não publicadas.
- Deploy Vercel da Sprint 4: não publicado, conforme a escolha de manter a revisão local.
- `vercel.json` inclui fallback de navegação para rotas diretas. Quando houver publicação autorizada, usar build `npm run build` e diretório `dist`, conferir `/app`, `/ajuda` e os arquivos estáticos.

## Uso de IA e autoria

A Sprint 4 foi preparada com assistência de IA pelo Codex para evolução do código, integração JSON, testes, textos técnicos e organização da entrega, a partir dos arquivos já entregues pela equipe na Sprint 3. As fotografias ilustrativas são os mesmos arquivos da Sprint 3, cujo README identifica geração por IA; não foram criadas novas fotografias. A revisão humana da equipe ainda é necessária.

A atividade de Front-end no Teams informa que IA pode ser usada apenas para aprendizado e brainstorming e não para escrever, completar ou revisar a atividade. Este pacote é material local para revisão e estudo; não deve ser apresentado como produção sem assistência de IA. A equipe deve alinhar o uso ao critério do professor antes de qualquer envio.

## Tecnologias e fontes

React 18, React Router 7, Tailwind CSS 4, Vite 7, Framer Motion, GSAP e Three.js (recursos visuais herdados). Dependências exatas em package-lock.json. Documentação: https://tailwindcss.com/docs/installation/using-vite e https://open-meteo.com/en/docs. Dados meteorológicos Open-Meteo sob CC BY 4.0.

## Equipe

Ver INTEGRANTES.TXT: João Matheus Feliciano de Bueno, Pedro Viana, Lucas Kobayashi e Jhonathan dos Santos Dourado.
