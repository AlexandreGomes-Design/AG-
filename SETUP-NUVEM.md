# ☁️ Ligar o modo nuvem (login + sincronização) — passo a passo

Você faz isto UMA vez. Leva ~10 minutos. Não precisa saber programar.

## 1. Criar o projeto no Supabase (grátis)
1. Vá em **https://supabase.com** → **Start your project** → entre com o GitHub ou e-mail.
2. **New project**. Dê um nome (ex: `estudio-ag`), crie uma **senha do banco** (guarde-a)
   e escolha a região **South America (São Paulo)**.
3. Espere ~2 min enquanto ele cria.

## 2. Criar as tabelas
1. No menu lateral do Supabase, abra **SQL Editor** → **New query**.
2. Abra o arquivo **`supabase-schema.sql`** (nesta pasta), copie TUDO e cole lá.
3. Clique em **Run**. Deve aparecer "Success". (Isso cria seu estúdio, os membros e os dados.)

## 3. Ativar o login por e-mail
1. Menu lateral → **Authentication** → **Providers** → **Email**: deixe **habilitado**.
2. Para testar mais fácil no começo: **Authentication → Providers → Email** e
   **desligue "Confirm email"** (assim você entra sem precisar confirmar link).
   *(Depois, quando for pra valer, ligue de novo.)*

## 4. Pegar suas 2 chaves
1. Menu lateral → **Settings** (engrenagem) → **API**.
2. Copie o **Project URL** e a chave **anon public**.
3. Abra **`config.js`** (nesta pasta) e cole as duas nos campos indicados. Salve.

## 5. Pronto — testar
- Abra o `index.html`. Agora ele vai pedir **login / criar conta**.
- Crie sua conta, entre, e cadastre um contato.
- Abra no **celular** (ou em outro navegador) com o mesmo login → seus dados estão lá. 🎉

---

### Observações
- A chave **anon** pode ficar no frontend sem problema — a segurança real está nas
  regras (RLS) que o SQL criou: cada usuário só acessa os próprios dados.
- **Nunca** coloque no `config.js` a chave **service_role** (essa é secreta).
- Se `config.js` ficar em branco, o sistema volta ao modo local automaticamente.
- Migrar seus dados de agora: no modo local, clique **⬇ Backup**, entre no modo nuvem
  e clique **⬆ Importar** — ele sobe tudo pra sua conta.
