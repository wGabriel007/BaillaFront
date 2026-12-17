# BAILLA FESTIVAL — Frontend + Painel ADM

Projeto React + TypeScript + Tailwind CSS criado seguindo o protótipo da Landing Page **BAILLA FESTIVAL**, com Painel Administrativo integrado (`/admin`).

## Como rodar localmente

```bash
npm install
npm run dev
```

## Acessando o Painel ADM
- Clique em **Painel ADM** no rodapé da página ou acesse `http://localhost:5173/admin`.
- **Chave de acesso padrão (demo):** `bailla2026`
- Todas as alterações (paleta de cores, textos, fotos via URL ou upload, eventos e coleções de registros) são salvas em `localStorage` e podem ser exportadas/importadas em JSON.

## Integração com API Backend
O arquivo `src/services/siteConfigService.ts` concentra toda a leitura e gravação de dados, pronto para ser conectado a uma API REST (ASP.NET Core / Node.js).
