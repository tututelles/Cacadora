# Sistema da Empresa (Firebase + Netlify)

## 1. Firebase
1. console.firebase.google.com > criar projeto > adicionar app Web > copie a config para `assets/firebase.js`.
2. Authentication > Sign-in method > habilitar **E-mail/senha**.
3. Firestore Database > criar (modo produção) > aba Regras > cole `firestore.rules` > Publicar.
4. Authentication > Settings > Authorized domains: adicione seu dominio `*.netlify.app`.

## 2. Primeiro presidente (bootstrap)
1. Acesse `/cadastro.html` e crie sua conta.
2. No Firestore, em `users/{seu uid}`, edite: `role = "presidente"`, `status = "active"`, `department = "financeiro"` (qualquer um).
3. Repita para o vice (`role = "vice"`). Depois, pela página Equipe, você define os diretores.

## 3. Deploy Netlify
- Arraste esta pasta em app.netlify.com/drop, ou conecte um repositório Git (publish dir = `.`, sem build).

## Fluxo
Cadastro -> status pendente -> diretor/presidente/vice abre **Equipe**, escolhe função (e diretoria, se for liderança) -> Aprovar.
Diretor só enxerga pendentes e a própria diretoria, e só atribui gerente/colaborador. Presidente e vice acessam tudo.
