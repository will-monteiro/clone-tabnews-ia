# AGENTS.md

## Projeto

`clone-tabnews-ia` — clone do TabNews feito como projeto do curso.dev/ia.

- Repositório: https://github.com/will-monteiro/clone-tabnews-ia

## Stack

- Next.js 16.2.12 (App Router, Turbopack), versão fixada no `package.json`.
- React 19.
- JavaScript puro (sem TypeScript).
- Node exigido pelo Next.js: >= 20.9.

## Comandos

- `npm run dev` — servidor de desenvolvimento.
- `npm run build` — build de produção.
- `npm run start` — servir o build de produção.
- `npm test` — build de produção, servidor real, testes E2E (com banco real) e desligamento do servidor.

## Banco de dados

- PostgreSQL 19.0 local via Docker (`compose.yaml`), porta 5432.
- Credenciais em `.env.development`.

## Estrutura

- `app/layout.js` — layout raiz (`lang="pt-BR"`, metadados).
- `app/page.js` — página inicial.
- `package.json` / `package-lock.json` — dependências e scripts.
- `.gitignore` — `node_modules/`, `.next/`, `.env*.local`.

## Convenções

- Manter o projeto o mais simples possível, com o mínimo de código necessário.
- App Router em `app/`, componentes em JavaScript.
- Toda rota deve ter um teste E2E que acessa o servidor e o banco de verdade, sem mocks.
