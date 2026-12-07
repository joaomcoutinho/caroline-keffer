# Auditoria — Clínica Pet Caroline Keffer · 2026-12-07

**URL auditada:** https://clinicacarolinekeffer.com.br · **Domínio do cliente:** o mesmo (no ar desde 06/10/2026, Cloudflare Pages)
**Perfil:** institucional local estático (Next.js export) · **Jurisdição:** BR
**Recorrência:** sim, plano mensal de R$ 200 (`[plano]`) · **Módulos rodados:** 00, 01, 02, 03 (local e citação), 04 (sem medição nova), 05, 06, 07 (observação)
**Ficha:** `SEO.md` · 353 itens · 146 feitos · 129 N/A · 78 abertos (65,2% de 224 que valem)

> A auditoria anterior (06/10/2026, na prévia do GitHub Pages) está no histórico do git.

## Resumo

O site está tecnicamente limpo: as 39 páginas do mapa do site respondem 200, não há imagem nem
link interno quebrado, o console não tem erro, a medição chega ao GA4 e a contagem sem cookie conta
quem aceita, recusa e não clica. Nenhum achado crítico no código. Hoje entraram 3 correções que
eram defeito de conteúdo (planos desatualizados), a trilha de navegação e as 6 páginas de bairro.
**O gargalo é o mapa, não o site:** no geogrid do mês zero a clínica não aparece no top 3 em nenhum
dos 100 pontos, e o que move o mapa (Perfil, avaliações, citações) depende da clínica e do JM.

## Crítico

- [ ] **Avaliação 5 estrelas da própria dona no Perfil** — "Dra. Caroline KOS" avaliou a clínica (06/12).
  **Evidência:** a avaliação no Perfil, lida em 07/12. Avaliar o próprio negócio fere a política do Google e é motivo de suspensão (4.45, 7.19).
  **Conserto:** a Dra. Carol apaga pelo Maps dela (texto pronto em `docs/mensagem-dra-carol-2026-12-07.md`, mensagem 1). **Custo:** 2 min, dela.

## Importante

- [x] **Planos com fato desatualizado** — consertado hoje. A PetHealth tirou o Pet Max e o Pet Basic de Recife; a Petlove só libera o uso depois do microchip; o prazo de 72 h da Plamev não tem fonte; "7 em cada 10" do tártaro não tinha fonte.
  **Evidência:** páginas das operadoras relidas em 07/12 (links agora visíveis embaixo de cada bloco). Commit f08c957.
- [x] **Sem trilha de navegação em 19 páginas de 2º nível** (1.43) — consertado hoje, trilha visível + `BreadcrumbList` gerados da mesma lista. Commit be554b9.
- [ ] **Mapa fraco em volta do endereço** (3.22) — top 3 em 0 de 25 pontos nas 4 buscas; posição média 20,0 em "veterinário" e 19,4 em "clínica veterinária"; ela só aparece no alfinete e a 1 km dele.
  **Evidência:** `docs/seo-local/geogrid-2026-12-07/` (segunda 07/12, 14:09-15:03, clínica aberta, zoom 16).
  **Conserto:** avaliação contínua (4.05), atributos do Perfil (4.27), Bing Places e Apple (4.06, 4.07), citações iguais (4.10), concorrente irregular denunciado (4.31). Repetir a grade no 6.10. **Custo:** contínuo; depende da clínica e do JM.
- [ ] **Páginas de bairro no ar sem a clínica confirmar que atende esses bairros** (1.84) — passam nos outros 5 critérios (provas com fonte, 5-7% de texto igual, title e H1 únicos, hub, `Service` + `areaServed`). Publicadas por decisão do JM.
  **Conserto:** um "sim" da Dra. Carol (mensagem 2, item 9).
- [ ] **Afirmações ainda marcadas `VALIDAR` no código** (1.12) — estacionamento em frente, atendimento sem hora marcada, linhas da equipe.
  **Conserto:** a clínica confirma (mensagem 2, item 4) ou o texto sai.

## Nice-to-have

- [x] **Domínio sem e-mail e sem SPF/DMARC** — feito em 07/12: `v=spf1 -all` e DMARC `p=reject` no ar (zona nova na conta Contato). — `clinicacarolinekeffer.com.br` não tem MX, SPF nem DMARC (a clínica usa Gmail). Domínio que não envia e-mail pode publicar `v=spf1 -all` e DMARC `p=reject` para ninguém mandar e-mail falso em nome dele. Não está na lista mestre (precisa entrar com fonte antes, regra 8) e é mudança de DNS: só com OK do JM. **Custo:** 10 min.
- [ ] **Clique no WhatsApp gera 2 eventos** (`clique_whatsapp` e o `click` da medição automática). Não é defeito: o painel e o relatório contam só `clique_whatsapp` (1.27).
- [ ] **Dimensões personalizadas `link_url` e `local`** registradas no GA4 — não dá para ver de fora (3.10); conferir no painel.

## Passou

- Portão 0: domínio resolve, `www` e `http` levam ao mesmo caminho profundo em 1 pulo, sem `noindex`, `robots.txt` aberto com o mapa do site, 404 de verdade.
- 39 páginas no mapa do site, todas 200; 0 imagem quebrada, 0 `og:image` quebrada, 0 link interno quebrado; `/x` faz 308 para `/x/`.
- Título, descrição, canônica, OG (4 tags), um H1 e `lang="pt-BR"` em todas as páginas; `conferir-seo` 0 falha; `conferir-build` ok.
- Medição: `page_view` na entrada e na troca de página, `clique_whatsapp` e `clique_telefone` com `local`, nada antes do aceite.
- Contagem sem cookie: conta quem não clica, quem recusa, quem aceita e quem pede para não ser rastreado (GPC/DNT); o GA4 só recebe de quem aceita.
- Console sem erro em 3 páginas (home, /como-chegar/gracas/, /planos-de-saude-pet/petlove-saude/).
- Cabeçalhos: HSTS, `X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`; sem sourcemap e sem segredo no bundle; `/.git` e `/.env` dão 404.
- Política de privacidade e termos no ar e linkados no rodapé.
- Rotina de dezembro (7.23): Safe Browsing sem alerta, Problemas de segurança e Ações manuais sem nada, 1 usuário no Search Console (o JM), 1 mapa do site (o nosso), `site:` só com páginas da clínica. Mapa do site reenviado hoje.

## Não verificado

- **Velocidade no celular hoje:** a cota diária do PageSpeed acabou e o Lighthouse local não rodou. Última medição: 19/11 (1.20 aprovado). Repetir na rotina de janeiro (7.08).
- **Configurações internas do GA4** (retenção, Sinais, filtro interno, evento principal, vínculo com o Search Console): o `conferir-painel` não tem o acesso de leitura configurado nesta máquina.
- **Linha real no banco do contador** (2ª prova da contagem): o envio passou; a linha no banco não foi lida.
- **Usuários do Perfil da Empresa** conferidos com a clínica (parte do 7.23).
- **Citação em IA:** a foto do mês zero (3.08) não foi tirada; GA4 sem visita vinda de IA ainda (3.20).

## Limites desta auditoria

- O salto do servidor do contador para o banco e o que o Google faz com o Perfil não se veem de fora.
- O geogrid é uma foto de uma tarde (segunda, 14-15h, aberto); posição no mapa muda com hora e com quem busca.
