# ISCA ®

**ISCA** é uma ferramenta editorial conceitual desenvolvida para ajudar criativos (designers, redatores, diretores de arte) a desbloquearem novas ideias. Em vez de entregar soluções prontas, o ISCA cruza o briefing de um projeto com o repertório pessoal do usuário (seu "acervo") para gerar **perguntas provocadoras**.

A aplicação utiliza a inteligência artificial do Google (Gemini) para atuar como um motor criativo focado no pensamento lento e na intuição, forçando conexões não óbvias e inspirando um design mais profundo.

## Tecnologias Utilizadas
- **Frontend:** React, Vite e TailwindCSS (com um design editorial refinado).
- **Backend / API:** Vercel Serverless Functions para interagir de forma segura com a API do Gemini.
- **Inteligência Artificial:** `@google/genai` (Gemini 3.5 Flash)

## Como Rodar Localmente

**Pré-requisitos:** Node.js instalado.

1. Instale as dependências do projeto:
   ```bash
   npm install
   ```
2. Crie um arquivo `.env` na raiz do projeto (use o `.env.example` como base) e adicione a sua chave da API do Gemini:
   ```env
   GEMINI_API_KEY=sua_chave_aqui
   ```
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
4. Acesse o aplicativo no seu navegador em `http://localhost:3000` (ou na porta que aparecer no terminal).
