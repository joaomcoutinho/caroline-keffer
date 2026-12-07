# Diário de mudanças nas contas da clínica

Uma linha por mudança vermelha ou amarela em conta da clínica (`seo-mxc/referencias/contas-do-cliente.md` §4).
O Perfil da Empresa tem o diário próprio.

## Quem tem acesso a quê

| Conta | Pessoa | Papel | Desde |
|---|---|---|---|
| Cloudflare (zona clinicacarolinekeffer.com.br, o Pages do site e o contador) | conta Contato (contato@mxcdigital.com.br, f6b31…), paga; joaomcclima@gmail.com é membro | conta da MXC | 07/12/2026 (antes na conta do JM, fde95…) |
| Domínio no registro (Hostinger, provedor HSTDOMAINS) | titular Mateus Xavier | dono | 02/10/2026 |
| Search Console (propriedade de domínio) | joaomcclima@gmail.com (JM) | proprietário | 09/10/2026 |

## Mudanças

| Data e hora | Conta | Cor | O quê (antes → depois) | Quem | Cópia / caminho de volta | Conferido em |
|---|---|---|---|---|---|---|
| 07/12/2026 (feito na zona nova, vale quando ela ativar) | Cloudflare, DNS | 🔴 | sem SPF e sem DMARC → TXT `@` `v=spf1 -all` e TXT `_dmarc` `v=DMARC1; p=reject; sp=reject; adkim=s; aspf=s` (o domínio não tem e-mail: a clínica usa Gmail; ninguém manda e-mail como @clinicacarolinekeffer.com.br) | JM (OK no chat em 07/12) | zona antes: só TXT `google-site-verification=8l88NBHwi0zYdBnVRjRfncgwPU8NTTgyrHNu3hL6TQ0`, sem MX, sem `_dmarc` (dig em 1.1.1.1 e 8.8.8.8, 07/12). Volta: apagar os 2 TXT novos | logo depois e em 24 h: `dig TXT` nos dois nomes |
| 07/12/2026 ~15h30 | Cloudflare | 🟡 | contador: banco `keffer-visitas` copiado pra conta Contato (D1 f39043ab…, 128 linhas, soma 298, igual à da conta do JM); Worker `keffer-contagem` publicado na Contato (`~/.mxc-build/keffer-contagem/wrangler.contato.json`) com a rota na zona nova | JM (pedido no chat 07/12: "joga tudo pro contato") | o `wrangler.json` antigo (conta do JM) segue intacto; o banco antigo segue contando até a virada | contagem igual nas duas contas antes da virada |
| 07/12/2026 ~15h35 | Cloudflare, Pages | 🟡 | site publicado no projeto `clinica-caroline-keffer` da conta Contato (endereço técnico clinica-caroline-keffer-dur.pages.dev, o nome sem `-dur` é da conta do JM) | JM | o projeto antigo da conta do JM segue com o mesmo build | 200 e mesmo título no -dur |
| 07/12/2026 ~15h45 | Cloudflare, zona nova | 🟡 | zona clinicacarolinekeffer.com.br criada na conta Contato (68c0c78d…, plano Free, NS serenity/zeus). Registros: CNAME `@` → clinica-caroline-keffer-dur.pages.dev (proxy), CNAME `www` → `@` (proxy), TXT google-site-verification, TXT SPF, TXT DMARC. Configurações conferidas iguais às da zona antiga (comparação de todas pela API, 0 diferença: HTTPS sempre ligado, ofuscação de e-mail desligada, SSL full); regra www → sem www igual; bloqueio de robô de IA desligado; robots.txt sem gestão do Cloudflare | JM | zona antiga (95242615…) intacta na conta do JM até o Cloudflare tirá-la sozinho | lista de registros e configurações lida pela API |
| 07/12/2026 ~15h50 | Cloudflare, zona ANTIGA | 🔴 | **imprevisto:** ao ligar o domínio no Pages novo, o painel trocou sozinho o CNAME `@` da zona antiga de clinica-caroline-keffer.pages.dev para clinica-caroline-keffer-dur.pages.dev e passou o domínio do projeto antigo para o novo. Tentei voltar o CNAME e o domínio ficou inativo nos dois projetos; recoloquei o -dur e reativei no projeto novo (ativo, certificado ativo). Site respondeu 200 o tempo todo (curl a cada 15 s) | Claude | volta: CNAME `@` da zona antiga → clinica-caroline-keffer.pages.dev e reativar o domínio no projeto da conta do JM | domínio ativo no projeto novo; 200 em /, /banho-e-tosa/, /planos-de-saude-pet/, /como-chegar/gracas/ |
| 07/12/2026 ~15h55 | Hostinger, domínio | 🔴 | servidores de nome audrey/guy.ns.cloudflare.com → serenity/zeus.ns.cloudflare.com | JM | volta: Hostinger → DNS / Nameservers → audrey.ns.cloudflare.com e guy.ns.cloudflare.com (a zona antiga só some da conta do JM depois que a nova ativa) | registro.br e 1.1.1.1 com serenity/zeus; site 200; contador responde; SPF e DMARC no dig; de novo em 24 h |
| 07/12/2026 ~16h15 | Cloudflare | 🟢 | zona nova ATIVA na conta Contato (a antiga ficou "moved"); conferido: site 200, www e http → endereço sem www em 1 pulo, robots e sitemap 200, 404 de verdade, HSTS e cabeçalhos, contador `/saude` ok, SPF e DMARC respondendo nos servidores novos e no 8.8.8.8 (o 1.1.1.1 ainda guardava os servidores antigos). Contador: a conta do JM recebeu 1 linha depois da cópia (1 robô, nenhuma visita), somada ao banco novo | Claude | — | de novo em 24 h (08/12) |
