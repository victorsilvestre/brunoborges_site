@AGENTS.md

Sempre que for implementar código de interface, utilize a skill SKILL_frontend-design.

## Fluxo de publicação

1. **Local:** criar uma branch de trabalho a partir da `HML`, ajustar e validar (`npm run lint`, `npm run build` e conferência no navegador).
2. **HML:** levar a branch para `HML`. A Vercel publica em https://brunoborges-site-hml.vercel.app (exige login na Vercel).
3. **Produção:** só depois da aprovação em HML, abrir PR de `HML` para `main`. A `main` publica em https://www.traderbrunoborges.com.br.

Nunca enviar mudanças direto para a `main`. Os formulários em HML e localmente gravam nas listas reais da Brevo.

## O que está no ar

`site.config.ts` é o painel de controle: Maratona no ar ou não, situação das inscrições da Mentoria, datas das turmas e links que mudam a cada edição. Os redirecionamentos que dependem dele ficam em `next.config.ts`. Não criar chaves desse tipo dentro das páginas.

Para ver a Mentoria em cada situação sem mudar a configuração: `/mentoria/previa/aberta`, `/mentoria/previa/encerrada` e `/mentoria/previa/proxima-turma` (404 no site real).
