@AGENTS.md

Sempre que for implementar código de interface, utilize a skill SKILL_frontend-design.

## Fluxo de publicação

1. **Local:** criar uma branch de trabalho a partir da `HML`, ajustar e validar (`npm run lint`, `npm run build` e conferência no navegador).
2. **HML:** levar a branch para `HML`. A Vercel publica em https://brunoborges-site-hml.vercel.app (exige login na Vercel).
3. **Produção:** só depois da aprovação em HML, abrir PR de `HML` para `main`. A `main` publica em https://www.traderbrunoborges.com.br.

Nunca enviar mudanças direto para a `main`. Os formulários em HML e localmente gravam nas listas reais da Brevo.
