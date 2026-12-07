# Varredura externa — Clínica Veterinária Caroline Keffer (07/12/2026)

> Refaz a varredura de 29/10/2026 (`varredura-externa-2026-10-29.md`) e vai além.
> Itens da lista mestre: **4.10** (nome, endereço e telefone iguais em todo lugar), **4.33** (links de
> parceiros reais) e **1.82** (foto do material do cliente, nunca foto emprestada).
> Feita só com WebSearch e WebFetch (sem navegador, sem login, sem formulário, sem criar conta, sem contato
> com ninguém), mais leitura dos arquivos do projeto. Todo achado traz o link e "lido em 07/12/2026".
> "Resumo de busca" = o texto veio do resultado da busca, não da página aberta (a página bloqueou o robô).

**Dado certo (referência desta varredura)**
- Nome no Perfil do Google: **Clínica Veterinária Caroline Keffer** (o site usa "Clínica Pet Caroline Keffer" como `name` e
  a do Perfil como `alternateName` no schema; o nome do letreiro segue sem confirmação, pendência 1.51)
- Empresa: Caroline Pet Shop Ltda, CNPJ 15.786.546/0001-97
- Endereço: Rua Araguatins, 63, Torre, Recife/PE, CEP 50710-060
- Telefones (`site/content/site.ts`): WhatsApp **(81) 99303-7584** · fixo **(81) 3082-0083**
- Horário (`site.ts`): seg a sex 9h–19h · sáb 8h–16h · dom fechado
- Site: https://clinicacarolinekeffer.com.br · Instagram @clinicapet_carolinekeffer

Conferido no ar em 07/12/2026 (curl da home): o schema `VeterinaryCare` traz nome "Clínica Pet Caroline Keffer",
`alternateName` "Clínica Veterinária Caroline Keffer", `legalName` "Caroline Pet Shop Ltda", telefone +5581993037584,
Rua Araguatins, 63, 50710-060, `url` https://clinicacarolinekeffer.com.br.

---

## Resumo

**O que mudou desde 29/10**
- **Nada foi corrigido fora.** Receita, Pet Top, PetHealth, CARE, Solutudo, Pet Shop Perto de Mim e BenditoGuia
  mostram o mesmo dado errado de 29/10.
- **Novo e bom:** o Instagram atual (@clinicapet_carolinekeffer) já tem o site na bio.
- **Novo:** a VetClinicasBR tem ficha própria com **horário errado** (8h–18h) e sem site. Apareceu a Todos Negócios
  (dados copiados do Google, horário 8h–17h). O TutorCanino mostra **"Credenciado Dog Life"**, plano que não está entre os 5.
- **Saíram do ar:** OndePet (HTTP 410 nas páginas de Recife e da Torre) e Diário Cidade (domínio não resolve).
  A AcheiPerto bloqueia o robô (403).
- **Plamev continua sem confirmação.** A busca de credenciados da Plamev é montada por JavaScript e não abre
  pelo WebFetch. Nenhuma fonte pública liga a clínica à Plamev.
- **Nenhum dos 4 planos que listam a clínica tem campo de site na ficha.** Link do plano pro site é improvável;
  o que se pede ao plano é a correção dos dados.

**Diferenças de NAP (4.10), em uma linha cada**
1. Telefone velho **(81) 3268-5979**: Receita Federal (fonte), Solutudo, Pet Shop Perto de Mim, cnpj.biz/Descubra Online.
2. Nome **"Caroline Keffer Pet Shop"** (nome fantasia do CNPJ): Receita, Solutudo, Pet Shop Perto de Mim, CARE (em maiúsculas).
3. Nome com bairro e cidade, **"… Torre Recife PE"**: BenditoGuia, Guia Mania. Nome **"… | Recife PE"**: 2ª página do Facebook.
4. Nome curto **"Caroline Keffer"**: Pet Top, Instagram antigo.
5. Número **"63 A"** e sem CEP: CARE.
6. **Sem o fixo**: Pet Top, CARE, VetClinicasBR, TutorCanino (número escondido). **Sem o WhatsApp**: BenditoGuia.
7. Categoria **"Casas de Ração"**: Solutudo. **"Urgência e Emergência"**: CARE (a clínica não é 24h).
8. **Horário errado**: Pet Top (9h–13h/14h30–17h30, sáb 9h30–12h30), PetHealth (8h30–17h30, sáb 8h–17h30),
   VetClinicasBR (8h–18h), Todos Negócios (8h–17h, resumo de busca), Petlove ("abre às 08h30", resumo de busca).
9. **Sem site**: todos os diretórios e os 4 planos. Só o Instagram atual linka o site.
10. **Endereço**: igual em todo lugar (Rua Araguatins, 63, Torre, 50710-060), menos o "63 A" e o CEP ausente da CARE.

---

## A) 4.10 — Nome, endereço, telefone e site em cada lugar

Legenda: ✅ igual ao certo · ❌ diferente · — não mostra · ? não deu pra ler

### A.1 Planos de saúde (rede credenciada)

| Onde | Nome como aparece | Endereço | Telefone | Site | Horário / outros | Lido em |
|---|---|---|---|---|---|---|
| **PetHealth** — consulta pública https://planopethealth.com.br/aj_listar_clinicas.php?tipo=1&cidade=9 e https://planopethealth.com.br/servico/consultas-de-urgencia/recife-pernambuco | "CLÍNICA VETERINÁRIA CAROLINE KEFFER" ✅ (caixa alta) | ✅ Rua Araguatins, Nº63, Torre, 50710-060 | ✅ (81) 3082-0083 / (81) 9 9303-7584 | ❌ não tem (a ficha não tem campo de site, para nenhuma clínica) | ❌ "Segunda á Sexta das 08:30 ás 17:30 / Sábado das 08:00 ás 17:30". Serviços: consultas de rotina, emergência e urgência, vacinas, exames laboratoriais (terceirizado) | 07/12/2026 |
| **Petlove Saúde** — https://saude.petlove.com.br/rede-credenciada/pe/recife/clinica-veterinaria-caroline-keffer | "Clínica Veterinária Caroline Keffer" ✅ (resumo de busca) | ✅ "Rua Araguatins 63, - - Torre, Recife - PE" (resumo de busca) | ✅ (81) 3082-0083 e (81) 99303-7584 (resumo de busca) | ? (página dá 403) | ⚠️ "Fechado - abre Ter às 08h30" (resumo de busca): abertura 8h30, o certo é 9h. Nota 5,0 · 162 avaliações | 07/12/2026 (página: 403) |
| **Petlove / Porto Seguro** — PDF "Listagem de clínicas - Out25" (criado em 16/10/2025) https://www.portoseguro.com.br/content/dam/petlove/rede-credenciada-pet-love.pdf | "Clínica Veterinária Caroline Keffer" ✅ | ✅ Torre, 50710060 | — | — | tipo "Clínica" | 07/12/2026 |
| **CARE Saúde Animal** — https://caresaudeanimal.com.br/rede-credenciada/caroline-keffer-pet-shop/ | ❌ "CAROLINE KEFFER PET SHOP" | ❌ "Rua Araguatins - Torre, **63 A**", **sem CEP** | ❌ só (81) 99303-7584 (sem fixo). O botão "Saiba Mais" leva ao SAC da CARE (0800 007 3600), não à clínica | ❌ não tem (nenhuma ficha da CARE tem site da clínica; conferido também em /rede-credenciada/casa-vet/) | ❌ sem horário. ⚠️ lista "Urgência e Emergência", "Cirurgia Oftálmica", "Oftalmologia" e "Urologia": conferir com a clínica | 07/12/2026 |
| **Pet Top** — https://pettopsaude.com.br/rede/clinica-pet-caroline-keffer/ | ❌ "Caroline Keffer" | ✅ R. Araguatins, 63 – Torre, Recife – PE, 50710-060 | ❌ só (81) 99303-7584 (sem fixo) | ❌ não tem (nenhuma ficha do Pet Top tem site; conferido também em /rede/arionaldo-de-sa/) | ❌ "SEG – SEX: 9h às 13h e 14h30 às 17h30 / SAB: 9h30 às 12h30" (o mesmo erro de 01/10 e 29/10: **não corrigido**) | 07/12/2026 |
| **Plamev Pet** — https://www.plamev.com.br/rede | ? | ? | ? | ? | A página só devolve o título ("Plano de saúde para pets \| Plamev"): a lista é montada por JavaScript. Busca na web por "Keffer" + Plamev: nada. **Não confirmado.** | 07/12/2026 |
| **Pet Life** (fora dos 5) — https://rede.petlife.com.br/clinica-pet-caroline-keffer/recife-pe/62a09ff9d344d13c71d5d581 | "Clínica Pet Caroline Keffer" (título da página) | ? (carrega por JavaScript) | ? | ? | A Pet Life tem ficha da clínica. A clínica não diz que é credenciada | 07/12/2026 |
| **Dog Life** (fora dos 5) | — | — | — | — | Não há ficha pública achada. Só o TutorCanino mostra "Credenciado Dog Life" na ficha da clínica (abaixo) | 07/12/2026 |

### A.2 Receita Federal e sites que copiam o CNPJ

| Onde | Nome | Endereço | Telefone | Site | Lido em |
|---|---|---|---|---|---|
| **Receita Federal** via BrasilAPI https://brasilapi.com.br/api/cnpj/v1/15786546000197 | razão social CAROLINE PET SHOP LTDA ✅; fantasia ❌ "CAROLINE KEFFER PET SHOP" | ✅ Araguatins, 63, Torre, 50710060 | ❌ **8132685979** (3268-5979), **não corrigido desde 29/10** | — (sem e-mail também) | 07/12/2026 |
| **Solutudo** https://www.solutudo.com.br/empresas/pe/recife/casas-de-racao/caroline-keffer-pet-shop-3883749 | ❌ "Caroline Keffer Pet Shop" | ✅ Rua Araguatins, 63 - Torre, 50710-060 | ❌ (81) 3268-5979 | ❌ não tem | 07/12/2026. Categoria ❌ "Casas de Ração". Correção: "Corrigir dados" / "Reportar erro nos dados" na página |
| **Pet Shop Perto de Mim** https://petshoppertodemim.com/e/caroline-keffer-pet-shop-bbruni/ | ❌ "Caroline Keffer Pet Shop" | ✅ | ❌ (81) 3268-5979 | ❌ não tem | 07/12/2026. Link de alteração: https://petshoppertodemim.com/alterar/Y2Fyb2xpbmUta2VmZmVyLXBldC1zaG9wLWJicnVuaQ== |
| **cnpj.biz** https://cnpj.biz/15786546000197 | ? | ? | ? | ? | 07/12/2026: HTTP 402 (pago). Em 29/10 mostrava 3268-5979 |
| **Descubra Online** https://www.descubraonline.com/guia/pe/recife/caroline-keffer-pet-shop-15786546000197/ | ? (busca: "Caroline Keffer Pet Shop") | ? | ? | ? | 07/12/2026: conexão recusada |
| **Diário Cidade** https://www.diariocidade.com/pe/recife/guia/caroline-keffer-pet-shop-15786546000197/ | — | — | — | — | 07/12/2026: domínio não resolve (fora do ar), **mas ainda aparece na busca** com o título "Caroline Keffer Pet Shop em Recife, PE" |

### A.3 Diretórios e guias

| Onde | Nome | Endereço | Telefone | Site | Horário | Lido em |
|---|---|---|---|---|---|---|
| **TutorCanino** https://www.tutorcanino.com.br/veterinarios/pe/recife/clinica-pet-caroline-keffer | "Clínica Pet Caroline Keffer" | ✅ R. Araguatins, 63 - Torre, 50710-060 | ? (escondido atrás de "Mostrar") · WhatsApp ❌ "não informado" | ❌ não tem (só links de Google Maps e Waze) | ✅ seg–sex 9h–19h, sáb 8h–16h | 07/12/2026. 4,8 · 130 avaliações. Comodidade: **"Credenciado Dog Life"**. Botões "Reivindicar perfil", "Sugerir Correção", "Solicitar remoção" |
| **VetClinicasBR** https://vetclinicasbr.com/clinica-pet-caroline-keffer-recife-pe/ | "Clínica Pet Caroline Keffer" | ✅ R. Araguatins, 63 - Torre, 50710-060 | ✅ +558199303-7584 (sem o fixo) | ❌ não tem | ❌ seg–sex **8h–18h**, sáb 8h–16h | 07/12/2026. Correção: "Reporte um erro nesta ficha" → /contato/?ficha=clinica-pet-caroline-keffer-recife-pe |
| **BenditoGuia** https://www.benditoguia.com.br/empresa/clinica-veterinaria-caroline-keffer-torre-recife-pe | ❌ "Clínica Veterinária Caroline Keffer Torre Recife PE" | ✅ R. Araguatins, 63 - Torre, 50710-060 | ✅ (81) 3082-0083 · ❌ sem WhatsApp | ❌ não tem | ❌ "Não informado" | 07/12/2026. Correção: https://www.benditoguia.com.br/contato?assunto=correcao&empresa=https%3A%2F%2Fwww.benditoguia.com.br%2Fempresa%2Fclinica-veterinaria-caroline-keffer-torre-recife-pe |
| **Guia Mania** https://guiamania.com.br/pe/empresa/clinica-veterinaria-caroline-keffer-torre-recife-pe/ | ❌ "Clínica Veterinária Caroline Keffer Torre Recife PE" (título na busca) | ? | (81) 3082-0083 (resumo de busca) | ? | ? | 07/12/2026: 403 pro robô |
| **Todos Negócios** https://br.todosnegocios.com/pt/cl%C3%ADnica-veterin%C3%A1ria-caroline-keffer-81-99303-7584 | "Clínica Veterinária Caroline Keffer" (título) | ? | (81) 99303-7584 (no próprio endereço da página) | ? | ❌ 8h–17h nos dias úteis (resumo de busca) | 07/12/2026: 403 pro robô. **Novo** desde 29/10 |
| **OndePet** https://ondepet.com/clinicas-veterinarias/recife/ e /recife/torre/ | — | — | — | — | — | 07/12/2026: **HTTP 410** (página removida). Em 29/10 listava a clínica sem site |
| **AcheiPerto** https://acheiperto.com/clinicas-veterinarias/recife/torre/ | ? | ? | ? | ? | ? | 07/12/2026: 403 pro robô |
| **Apontador** https://www.apontador.com.br/em/torre-recife-pe/animais/clinicas-e-hospitais-veterinarios | **não está** (lista Arionaldo de Sá, Animania, Lider Pet, N. Sra. de Fátima) | — | — | — | — | 07/12/2026 |
| **GuiaMais** https://www.guiamais.com.br/busca/keffer-recife-pe | **não está** | — | — | — | — | 07/12/2026 |
| **TeleListas** https://www.telelistas.net/busca/pe/recife/keffer | ? | — | — | — | — | 07/12/2026: domínio não resolveu |
| **OpenStreetMap** (Nominatim) https://nominatim.openstreetmap.org/search?q=Keffer%2C+Recife&format=jsonv2 | **não está** (resposta vazia; a busca pelo endereço só acha a rua) | — | — | — | — | 07/12/2026 |
| **Waze, Apple Maps, Bing Places** | ? | ? | ? | ? | ? | Não leem sem navegador (mesma limitação de 29/10). Pendente pelo navegador |
| **iFood** | não achado (a clínica não vende por delivery, pelo que se vê) | — | — | — | — | 07/12/2026 (busca na web) |
| **Doctoralia** | não se aplica (não lista veterinário) | — | — | — | — | 29/10/2026 |

### A.4 Redes sociais e reputação

| Onde | Nome | Telefone / endereço | Site | Outros | Lido em |
|---|---|---|---|---|---|
| **Instagram atual** https://www.instagram.com/clinicapet_carolinekeffer/ | "Clínica Pet Caroline Keffer" | não aparecem sem login | ✅ **www.clinicacarolinekeffer.com.br na bio** | bio: "Clínica Veterinária • Banho & Tosa • Cirurgia + de 20 anos … Seg a Sex - 9:00 às 19h /Sáb…" · 5.066 seguidores | 07/12/2026 |
| **Instagram antigo** https://www.instagram.com/clinicacaroline_keffer/ | ❌ "Caroline Keffer" | não aparecem | ❌ não tem | bio com "Pet Shop" e "Banho e tosa"; 845 seguidores; último post visível **11/11/2021** (parado) | 07/12/2026 |
| **Facebook 1** https://www.facebook.com/clinicaveterinariacarolinekeffer/ | "Clínica Caroline Keffer" | ? (login) | ? | — | 07/12/2026 |
| **Facebook 2** https://www.facebook.com/clinicavetkeffer/ | ❌ "Clínica Veterinária Caroline Keffer \| Recife PE" | ? (login) | ? | página duplicada; é a que aparece primeiro na busca pelo nome | 07/12/2026 |
| **Reclame Aqui** | sem página própria da clínica (busca "Caroline Keffer" no domínio) | — | — | A reclamação de 07/06/2025 contra a PetSaúde/Petlove que cita a clínica segue na lista https://www.reclameaqui.com.br/empresa/petsaude/lista-reclamacoes/ (resumo de busca; a página dá 403). Status atual não lido | 07/12/2026 |
| **CRMV-PE / CFMV** https://siscad.cfmv.gov.br/paginas/busca (link do site https://www.crmvpe.org.br/) | ? | — | — | A busca pede marcar uma caixa de verificação contra robô ("múltiplas buscas detectadas"): **não foi feita** (não se contorna verificação). O resultado público só traz nome, nº CRMV, situação, UF, área e data: **sem endereço, telefone ou site**. Não é ponto de NAP nem de link | 07/12/2026 |

---

## B) 4.33 — Links de parceiros reais

### B.1 Os 5 planos

| Plano | A clínica aparece? | Mostra/linka o site? | Dá pra pôr o link? | O que pedir e a quem | Quem |
|---|---|---|---|---|---|
| **PetHealth** | **Sim** (consulta pública, lida em 07/12/2026) | Não | **Improvável**: a ficha não tem campo de site (nenhuma clínica tem; conferido no JSON público) | Pedir correção do horário (seg–sex 9h–19h, sáb 8h–16h) e, de passagem, se podem incluir o site. Canal: e-mail de credenciamento no rodapé de https://planopethealth.com.br/clinicas ("credenciamento @ planopethealth.com.br", protegido pelo Cloudflare na página), telefone (11) 5283-4700 | **Clínica** (é ela a credenciada) |
| **Petlove Saúde** | **Sim** (resumo de busca + PDF Out/2025) | ? (403) | Desconhecido | Pedir correção da abertura (8h30 → 9h) pelo canal de credenciado da Petlove. Aproveitar para resolver a questão do banho (reclamação no Reclame Aqui, ver 29/10) | **Clínica** |
| **CARE** | **Sim** (página lida em 07/12/2026) | Não | **Improvável**: nenhuma ficha da CARE tem site da clínica | Pedir: nome "Clínica Veterinária Caroline Keffer", número "63" (sem "A"), CEP 50710-060, fixo, horário, revisão das especialidades (tirar "Urgência e Emergência" se não for o caso) e o site. Canal: care@caresaudeanimal.com.br · SAC 0800 007 3600 (seg–sex 9h–18h) · área do prestador https://acessocare.com.br | **Clínica** |
| **Pet Top** | **Sim** (página lida em 07/12/2026) | Não | **Improvável**: nenhuma ficha do Pet Top tem site | Pedir: nome completo, fixo, horário certo (o erro está lá desde pelo menos 01/10). Canal: administrativo@pettopsaude.com.br · (81) 3227-7822 (WhatsApp) · https://pettopsaude.com.br/contato/ | **Clínica** |
| **Plamev** | **Não confirmado** (lista por JavaScript; nada na busca) | — | — | Perguntar à clínica se o credenciamento Plamev vale hoje. Se sim, a recepção busca a clínica no app Plamev Appet e manda print. Se não, a página `/planos-de-saude-pet/plamev-pet/` do site precisa sair ou mudar | **Clínica** responde; **MXC** pode olhar pelo navegador |

**Leitura:** os planos são parceiros reais, mas nenhum dos 4 que listam a clínica põe site de clínica na ficha.
O ganho com eles é **dado certo** (4.09/4.10), não link. O pedido do site vai junto, sem expectativa.

### B.2 Outros parceiros e entidades

| Onde | Situação (lido em 07/12/2026) | Ação |
|---|---|---|
| **Médicos volantes de imagem e especialistas** (raio-x, ultrassom, eletro e as 5 especialidades vêm com profissionais de fora, `site/content/paginas-exames.ts` e `paginas.ts`) | Nomes e empresas não estão no projeto | **Melhor chance real de link de parceiro.** Empresa de diagnóstico volante costuma ter página "onde atendemos" / "clínicas parceiras". Perguntar à clínica o nome de cada empresa/profissional, achar o site dela e pedir que a clínica entre na lista com link pro site (âncora = nome da clínica). Em troca, o site já cita o serviço |
| **Laboratório terceirizado** (o PetHealth diz "Exames laboratoriais (Terceirizado)") | Nome não está no projeto | Mesma ação: perguntar qual laboratório; se ele tiver lista de clínicas parceiras/postos de coleta, pedir a inclusão com link |
| **Pet Life** https://rede.petlife.com.br/clinica-pet-caroline-keffer/recife-pe/62a09ff9d344d13c71d5d581 | Ficha da clínica existe | Perguntar à clínica se é credenciada Pet Life. Se sim: entra no site e pede correção/site; se não: pedir para sair |
| **Dog Life** | Só o TutorCanino diz "Credenciado Dog Life" | Perguntar à clínica. Se não for, corrigir no TutorCanino |
| **CRMV-PE** | Registro público sem endereço, telefone ou site | **Não é oportunidade de link.** Nada a fazer além de manter o CRMV-PE 3053 da Dra. Carol no site |
| **Associação local** (ANCLIVEPA-PE ou outra) | Nenhum site de associação de clínicos de Pernambuco achado (busca na web, 07/12/2026) | Perguntar à Dra. Carol se é associada a alguma entidade (ANCLIVEPA, sociedade de especialidade). Só vira link se a entidade tiver lista pública de associados |

### B.3 Lista priorizada de oportunidades (ação exata e dono)

| # | Oportunidade | Ação exata | Dono |
|---|---|---|---|
| 1 | **Empresas dos médicos volantes e laboratório** (parceiro real, link possível) | Perguntar à Dra. Carol os nomes; MXC acha o site de cada um e redige o pedido; a clínica manda ("somos parceiros, podem nos incluir na lista de clínicas com o link do site?") | **Clínica** (pedido) + **MXC** (pesquisa e texto) |
| 2 | **Instagram antigo e Facebook** (perfis da própria clínica) | Instagram antigo: bio "Nos mudamos para @clinicapet_carolinekeffer" + link do site, ou arquivar. Facebook: pôr o site na página principal e apagar/mesclar a duplicada "\| Recife PE" | **Clínica** (só quem tem a senha) |
| 3 | **TutorCanino** (diretório com site no critério do ranking "melhores veterinários Recife") | "Reivindicar perfil" e preencher site, WhatsApp e fixo; corrigir "Credenciado Dog Life" se não valer | **JM cria a conta** (com OK da Dra. Carol, já pedido em `mensagem-dra-carol-2026-12-07.md`) |
| 4 | **BenditoGuia** | Formulário de correção (sem conta): nome sem "Torre Recife PE", WhatsApp, horário e site | **MXC pode fazer**, com OK do JM pra enviar o formulário |
| 5 | **VetClinicasBR** | "Reporte um erro nesta ficha": horário (9h–19h) e site | **MXC pode fazer**, com OK do JM pra enviar o formulário |
| 6 | **Pet Shop Perto de Mim** | Link "alterar" (acima): nome, telefone 3082-0083, site | **MXC pode fazer**, com OK do JM (ver se pede conta) |
| 7 | **Solutudo** | "Essa empresa é minha": nome, telefone, categoria veterinária, site | **JM cria a conta** (com OK da clínica) |
| 8 | **Receita Federal** (fonte do 3268-5979) | Trocar o telefone do CNPJ para 3082-0083 pela Redesim/JUCEPE; corrige com o tempo Solutudo, Pet Shop Perto de Mim e os sites de CNPJ | **Clínica** (contador) |
| 9 | **4 planos** (dado certo; link improvável) | E-mails da tabela B.1, pedindo correção + site | **Clínica** |
| 10 | **OpenStreetMap** (a clínica não está no mapa) | Criar o ponto com nome, endereço, telefone, horário e `website` | **JM cria a conta** OSM; prioridade baixa |
| 11 | **Diário Cidade** (fora do ar e ainda na busca) | Ferramenta "Remover conteúdo desatualizado" do Google para o endereço da página | **MXC** (qualquer conta Google) |

Fora da lista: Apontador e GuiaMais (não aparecem na busca do nicho, regra 4.09), OndePet (saiu do ar),
CRMV-PE (sem link possível).

---

## C) 1.82 — `veterinary_ultrasound_room.webp`

### Onde está
- `_fontes/png-originais/veterinary_ultrasound_room.png` (o original, 2304×1536, 5,0 MB)
- `_fontes/nao-usadas/publico-retirado-2026-12-07/veterinary_ultrasound_room.webp` (2000×1333, 98 KB)
- **Não está mais em `site/public/`.** Saiu hoje, no commit `145115d` (07/12/2026, "Tira do público 15 imagens sem uso…").
- No ar: https://clinicacarolinekeffer.com.br/images/veterinary_ultrasound_room.webp e `.png` → **HTTP 404** (curl, 07/12/2026).

### Metadados (sem exiftool instalado; lido com `mdls`, `xattr`, leitura dos blocos do PNG e `strings`)
- **PNG:** só os blocos `IHDR`, `IDAT` e `IEND`. **Nenhum** EXIF, XMP, texto, perfil de cor nem C2PA (`caBX`).
  Nenhuma das palavras de origem (OpenAI, DALL·E, Midjourney, Firefly, Google, Shutterstock, Freepik, Unsplash, C2PA…) aparece no arquivo.
- **WebP:** formato VP8 simples (sem bloco `VP8X`), ou seja, sem EXIF/XMP. Foi convertido no Preview do Mac.
- **Origem no Mac:** marca de quarentena `Chrome`, baixado em **10/08/2026 19:11** (horário local); sem "onde veio" (`kMDItemWhereFroms` vazio).

### Histórico no git
- `592caca` 10/08/2026: entra como `site/public/images/veterinary_ultrasound_room.png`, foto do cartão "Exames de imagem"
  na home, alt "Aparelho de ultrassom veterinário ao lado da mesa de atendimento".
- `23dc91d` 10/08/2026: vira `.webp`.
- Saiu da página em 14–15/09/2026: o comentário em `site/content/site.ts` (cartão "Exames de imagem") diz que a foto
  "era STOCK, não era a clínica" e foi trocada por `servico_imagem.webp` (consultório real).
- `145115d` 07/12/2026: arquivo tirado de `public/`.
- `docs/PROCEDENCIA-IMAGENS.md` registra "de banco, procedência nunca registrada".

### O que a imagem é
- **Não é da clínica.** Nenhuma foto enviada pela clínica mostra aparelho de imagem, e os aparelhos de ultrassom vêm
  com o médico volante (não ficam na clínica, `PROCEDENCIA-IMAGENS.md` e `paginas-exames.ts`).
- **Provavelmente gerada por IA, não de banco:** mesmo tamanho (2304×1536), mesmo PNG sem nenhum metadado e mesmo
  caminho (download pelo Chrome) dos 4 `*_alargado.png` de 09/08/2026, que o projeto registra como feitos/expandidos
  por IA. Foto de banco costuma vir em JPEG com EXIF/IPTC. O nome em inglês descritivo parece prompt. O aparelho não
  tem marca nem modelo. **Não dá pra provar** (sem C2PA). Seja banco sem licença registrada, seja IA, a regra é a mesma.

### Onde é usada hoje
- **Em nenhuma página.** Busca no código (`site/content`, componentes) só acha o comentário em `site.ts`.
- As páginas de imagem hoje (lido no ar em 07/12/2026):
  - `/exames-de-imagem/`: `clinica/raio-x-preparo.webp` (foto real da clínica, 02/10) ✅
  - `/exames-de-imagem/raio-x-veterinario/`: `clinica/raio-x-posicionando.webp` (real) ✅
  - `/exames-de-imagem/ultrassom-veterinario/`: `consultorio_lema.webp` (consultório real, **mas não é ultrassom**) ⚠️
  - `/exames-de-imagem/eletrocardiograma-veterinario/`: `maltes-na-mesa-de-exame.webp` (**não é eletro**) ⚠️

### Veredito
**Não volta. Arquivo fica só em `_fontes/` como registro.** O 1.82 fecha quando as páginas de ultrassom e de eletro
tiverem foto real do exame **na clínica**. Pedir à clínica, no próximo dia de volante:
- **Ultrassom:** o ultrassonografista com o aparelho portátil na mesa de inox da clínica, pet deitado (de lado ou de
  barriga pra cima), gel e transdutor na barriga, tela com imagem visível; foto na horizontal, de cima ou de lado,
  luz da sala acesa. Se der, uma segunda só do aparelho montado na sala.
- **Eletro:** o pet deitado de lado com os eletrodos (garrinhas) nas patas e o monitor/traçado aparecendo.
- Pedir autorização do tutor para usar a foto do pet e do volante para aparecer (ou rosto fora do quadro).
- Até chegar, as fotos atuais (consultório e maltês) ficam: são da clínica e o alt não diz que é o exame.
