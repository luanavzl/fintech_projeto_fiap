# Fintech - Tela de Extrato e movimentações

Tela do projeto **Fintech** (controle financeiro pessoal), criada com **HTML, CSS e Tailwind CSS**.

- **Aluna:** Luana Vitória Santos de Souza | **RM:** 576910 | **Turma:** 1TDSOT
- **Curso:** Análise e Desenvolvimento de Sistemas (FIAP)

## Como abrir
Basta dar duplo clique em `index.html`. Não precisa de internet, servidor nem JavaScript:
o Tailwind já está compilado em `css/output.css`.

## Estrutura
```
index.html              -> HTML da tela
css/style.css           -> arquivo de entrada do Tailwind + estilos próprios
css/output.css          -> CSS gerado pelo Tailwind (usado pelo index.html)
tailwind.config.js      -> cores e fontes da identidade visual
```

## Responsividade
- **Desktop/tablet:** menu lateral e tabela de transações.
- **Mobile:** menu inferior fixo e transações em cartões.

## Como recompilar o CSS (opcional)
```
npm install -D tailwindcss@3
npx tailwindcss -c tailwind.config.js -i css/style.css -o css/output.css --minify
```
