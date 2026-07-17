# Sistema AG — Estúdio de Design

CRM + Agenda + Pacotes + Gerador de Contrato, na identidade visual da marca AG
(Bordô `#5D1924`, Vinho `#7E1624`, Creme `#F7EBD1`, Fraunces + Quicksand).

## Como usar AGORA (no seu computador)

**Modo mais fácil:** dê **duplo clique em `index.html`**. Abre no navegador e já funciona.
Seus dados ficam salvos no navegador (localStorage) daquele computador.

> Dica: clique com o botão direito em `index.html` → "Abrir com" → Chrome, e depois
> fixe a aba. Vira seu "app".

## Não perca seus dados
- Os dados ficam salvos **no navegador**. Se limpar o cache, some.
- Use o botão **⬇ Backup dados** (barra lateral) toda semana → salva um `.json`.
- Pra restaurar em outro navegador/computador: **⬆ Importar**.

## Colocar seu logo real
Salve seu logo como `logo-ag.png` nesta pasta. (O sistema hoje usa um selo AG
tipográfico como placeholder — quando quiser, dá pra trocar pelo arquivo real.)

## Rodar como servidor local (opcional)
Precisa do Node.js instalado:
```
node server.js
```
Abra http://localhost:3000

## Subir no Railway (quando quiser ter acesso de qualquer lugar)
1. Crie uma conta em railway.app e instale o Git.
2. Suba esta pasta num repositório no GitHub.
3. No Railway: **New Project → Deploy from GitHub repo** → escolha o repositório.
4. O Railway detecta o `package.json` e roda `npm start` (server.js) automaticamente.
5. Pronto — você recebe uma URL pública.

> ⚠ Importante: hoje os dados ficam no navegador de cada aparelho. Pra ter os MESMOS
> dados sincronizados em todos os dispositivos (o "sistema próprio" de verdade), o
> próximo passo é plugar um banco de dados. É a evolução natural — me chama quando
> chegar essa hora que eu te ajudo a montar.
