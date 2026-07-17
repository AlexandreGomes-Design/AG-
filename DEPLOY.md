# Como colocar o Sistema AG no ar

O sistema é **100% estático** (roda tudo no navegador, sem servidor). Isso é ótimo:
dá pra publicar de graça e em segundos. Abaixo, do mais fácil ao mais robusto.

---

## ✅ Opção 1 — Netlify Drop (RECOMENDADO · ~30 segundos, sem instalar nada)

1. Abra **https://app.netlify.com/drop** no navegador.
2. Arraste o arquivo **`Sistema-AG.zip`** (está na pasta Freelance-Design) OU a pasta
   `Sistema-AG` inteira para dentro da página.
3. Pronto — a Netlify te dá uma **URL pública na hora** (ex: `estudio-ag.netlify.app`).
4. Crie uma conta grátis (Google/e-mail) pra fixar a URL e poder atualizar depois.

Para atualizar no futuro: gere o zip de novo e arraste novamente (ou conecte ao GitHub).

---

## Opção 2 — Railway (o que você tinha pensado)

O Railway é feito para apps com servidor/banco. Funciona aqui (já tem `server.js`),
mas exige mais passos. Precisa de **Git** e conta no **GitHub**.

1. Instale o Git: https://git-scm.com/download/win
2. Crie um repositório no GitHub e suba esta pasta:
   ```
   git init
   git add .
   git commit -m "Sistema AG"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/sistema-ag.git
   git push -u origin main
   ```
3. Em https://railway.app → **New Project → Deploy from GitHub repo** → escolha o repo.
4. O Railway roda `npm start` (o `server.js`) e te dá uma URL pública.

---

## ⚠️ Importante saber antes de publicar

- **A URL fica pública.** Qualquer pessoa com o link abre o sistema. Como os dados
  ficam no navegador de cada um (localStorage), *ninguém vê os seus dados* — mas a
  ferramenta em si fica visível. Se quiser privacidade real, a Netlify tem proteção
  por senha (plano pago) ou dá pra adicionar login depois.
- **Seus dados NÃO sobem junto.** O que você digitou está salvo só no navegador deste
  PC. Na versão publicada você recomeça (ou usa **⬆ Importar** com seu backup `.json`).
- **Para ter os mesmos dados em todos os aparelhos** (o "sistema próprio" de verdade),
  o próximo passo é plugar um banco de dados. Aí sim o Railway faz todo sentido.
  Me chama quando chegar essa hora.
