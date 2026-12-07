# Diário de mudanças nas contas da clínica

Uma linha por mudança vermelha ou amarela em conta da clínica (`seo-mxc/referencias/contas-do-cliente.md` §4).
O Perfil da Empresa tem o diário próprio.

## Quem tem acesso a quê

| Conta | Pessoa | Papel | Desde |
|---|---|---|---|
| Cloudflare (zona clinicacarolinekeffer.com.br e o Pages do site) | joaomcclima@gmail.com (JM) | dono da conta | 06/10/2026 |
| Search Console (propriedade de domínio) | joaomcclima@gmail.com (JM) | proprietário | 09/10/2026 |

## Mudanças

| Data e hora | Conta | Cor | O quê (antes → depois) | Quem | Cópia / caminho de volta | Conferido em |
|---|---|---|---|---|---|---|
| 07/12/2026 (a fazer) | Cloudflare, DNS | 🔴 | sem SPF e sem DMARC → TXT `@` `v=spf1 -all` e TXT `_dmarc` `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s` (o domínio não tem e-mail: a clínica usa Gmail; ninguém manda e-mail como @clinicacarolinekeffer.com.br) | JM (OK no chat em 07/12) | zona antes: só TXT `google-site-verification=8l88NBHwi0zYdBnVRjRfncgwPU8NTTgyrHNu3hL6TQ0`, sem MX, sem `_dmarc` (dig em 1.1.1.1 e 8.8.8.8, 07/12). Volta: apagar os 2 TXT novos | logo depois e em 24 h: `dig TXT` nos dois nomes |
