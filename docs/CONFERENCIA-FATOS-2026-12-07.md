---
tags: [mxc, seo, caroline-keffer, ficha-1.47, conferencia-de-fatos]
---

# Conferência fato a fato do texto do site · 07/12/2026

Ficha SEO 1.47 ("texto feito com IA conferido fato a fato antes de publicar"). Nada no código foi alterado e nada foi publicado: este documento só lista o que confere, o que diverge e o que ficou sem fonte.

**Resumo:** 250 afirmações conferidas · 182 CONFERE · 36 DIVERGE · 32 SEM FONTE (contagem por linha das tabelas; uma linha pode juntar a mesma frase repetida em vários lugares do site).

## Como foi feito

- **O que entrou:** todo fato que **não é da clínica** em `site/content/*.ts`: medicina veterinária, vacinas, idades, percentuais, leis, regras das operadoras de plano e fatos de bairro (ruas, distâncias, pontos de referência, ônibus). O que depende da clínica (horário, equipe, serviços, estacionamento, anos) está no fim, em "Depende da clínica".
- **Fontes aceitas:** sites oficiais das operadoras e as lojas de apps; WSAVA (2024 e América Latina 2020); AAHA, AAHA/AAFP, AVMA, AVDC, ACVIM, ACVS, ICADA; Merck Veterinary Manual; Cornell; Ministério da Saúde; planalto.gov.br; CFMV; Grande Recife (RUMO); OpenStreetMap; ViaCEP; Receita Federal (via BrasilAPI). Toda URL foi lida em **07/12/2026**. Os blocos que já tinham `fontes` foram abertos de novo, e o texto foi comparado com a fonte.
- **Rotas:** medidas de novo, por conta própria, em 07/12/2026.
  - Carro: OSRM (`router.project-osrm.org`).
  - A pé e bicicleta: `routing.openstreetmap.de`.
  - Origens: centro do limite do bairro no OSM (`out center`) ou as coordenadas do lugar citado no OSM.
  - Destino: a Rua Araguatins (way 131280420).
  - O roteador a pé ainda usa a travessia de barco "Jaqueira - Torre". Para a Jaqueira e o ParCão, a rota foi forçada pela ponte da José Bonifácio (Ponte do Vintém, way 129894886).
  - Dados brutos: `/private/tmp/claude-501/s/964717626113/scratchpad/rotas/rotas-conf.json`. É uma pasta temporária, que pode ser apagada.
- **Regra:** número ou regra que não deu para confirmar ficou como **SEM FONTE**, mesmo quando parece certo. Quando a fonte só confirma parte da frase, a nota diz qual parte.
- **AAHA:** os sites aaha.org deram 403 para acesso automático. As duas páginas citadas foram lidas pela cópia do Wayback Machine (04/07/2025 e 16/07/2024), e a nota da linha diz isso.

---

## paginas-planos.ts

| arquivo:linha | afirmação | resultado | fonte / URL (lida 07/12/2026) | nota |
|---|---|---|---|---|
| paginas-planos.ts:60,80,110,120 | PetHealth: carteirinha digital no app "Plano Pet Health" | CONFERE | https://apps.apple.com/br/app/plano-pet-health/id6757392006 | Diz "Baixe a carteirinha do seu peludinho e apresente em qualquer atendimento da rede". |
| paginas-planos.ts:60,83,120 | PetHealth: procedimento autorizado por token no app | CONFERE | mesma URL | Diz "Autorização via token de segurança". "Na hora do atendimento" é dedução nossa, não está escrito. |
| paginas-planos.ts:94 | Planos do PetHealth em Recife (dez/2026): Puppy, Comfort, Exclusive, Cat, Family, Business, Style | DIVERGE | https://planopethealth.com.br/planos (lista de Recife, `aj_listar_planos.php?id=9`) | **Falta o Pet Slim**: a lista de Recife tem 8 planos. O Pet Style é de estética (banho e tosa). O comentário da :91 confere: Pet Max e Pet Basic saíram da lista. **Correção:** "em dezembro de 2026 eram Pet Slim, Pet Puppy, Pet Comfort, Pet Exclusive, Pet Cat, Pet Family, Pet Business e Pet Style (este de banho e tosa)". |
| paginas-planos.ts:101 | Pet Cat: plano só para gatos | CONFERE | https://planopethealth.com.br/recife-pernambuco/plano/plano-pet-cat | Diz "criado exclusivamente para os gatinhos". |
| paginas-planos.ts:102 | Pet Family: vários pets da mesma família | CONFERE | https://planopethealth.com.br/recife-pernambuco/plano/plano-pet-family | O nome oficial é "Pet Family de 3 até 5 peludinhos". Pode ficar mais exato: "Um plano só para 3 a 5 pets do mesmo tutor." |
| paginas-planos.ts:34 (PetHealth) | Carência muda conforme o plano e o procedimento | CONFERE | página do Pet Cat (acima) | Há tabela por procedimento, que vai de "sem carência" a 300 dias. |
| paginas-planos.ts:34 (PetHealth) | Os prazos de carência aparecem no app | SEM FONTE | App Store e planopethealth.com.br | Nem a descrição do app nem o site falam de carência no app. **Correção:** "Os prazos aparecem na tabela de cobertura do seu plano, no site do PetHealth…" |
| paginas-planos.ts:145 | CARE é "daqui de Recife" | CONFERE | https://caresaudeanimal.com.br/ ; CNPJ 34.730.714/0001-77 (Receita, via brasilapi.com.br) | A matriz fica em Recife/PE (Boa Viagem). |
| paginas-planos.ts:145,165 | CARE: cartão virtual no app | CONFERE | https://apps.apple.com/br/app/id6746734717 | Diz "Acessar o cartão virtual do seu pet". |
| paginas-planos.ts:168 | CARE: carência e prontuário no app | CONFERE | mesma URL | Lista "Consultar os prazos de carência" e "Ver o prontuário completo". |
| paginas-planos.ts:177 | CARE: cada nível inclui o anterior | CONFERE | https://caresaudeanimal.com.br/ | Os cards dizem "Cobertura do FAST +", "Cobertura do CLÁSSICO +" e assim por diante. |
| paginas-planos.ts:180-184 | CARE: Fast, Clássico, Plus, Premium e Max, com o que cada um soma | CONFERE | https://caresaudeanimal.com.br/ | Resumo correto. O Plus também soma especialistas, imagem e castração. "Plano Care+" é desconto família, não é nível. |
| paginas-planos.ts:192,201 | Planos CARE sem coparticipação | CONFERE | https://caresaudeanimal.com.br/ e /institucional/ | Diz "não existe coparticipação". |
| paginas-planos.ts:34 (CARE) | Carência por nível e procedimento; prazos no app | CONFERE | App Store CARE ; https://caresaudeanimal.com.br/produto/plano-plus/ | A página do plano mostra carência por procedimento. Não comparei os prazos entre os níveis. |
| paginas-planos.ts:228,251 | Petlove: carência, limite e coparticipação no app | CONFERE | https://petlovesaude.zendesk.com/hc/pt-br/articles/29735799896987 | Ficam no Espaço do Cliente (site ou app). |
| paginas-planos.ts:251 | Petlove: o pet é identificado pelo microchip ou pelo CPF do tutor | CONFERE | ajuda da Petlove, artigos 13377217192475 e 12681951143323 | — |
| paginas-planos.ts:255,279,289 | Petlove: uso só liberado depois da microchipagem, que é obrigatória | CONFERE | ajuda da Petlove, artigo 7518519784731 ; https://saude.petlove.com.br/plano-de-saude-pet/coberturas/pe/recife/petlove-leve | Diz "a liberação do uso do plano ocorrerá somente após a microchipagem". A carência conta desde a contratação, e o texto do site não contradiz isso. |
| paginas-planos.ts:265,270 | Petlove: a parte de consultas e cirurgias é paga na clínica | CONFERE | https://petlovesaude.zendesk.com/hc/pt-br/articles/7511643321115 | A Petlove diz "**podem** ser pagos diretamente na clínica". Sugestão: "pode ser paga aqui na clínica". |
| paginas-planos.ts:265,271 | Petlove: a parte de exames e anestesias é paga pelo app | CONFERE | mesma URL | Diz "sempre pelo nosso aplicativo". |
| paginas-planos.ts:34 (Petlove) | Carência por plano e procedimento; prazos no app | CONFERE | artigo 29735799896987 | — |
| paginas-planos.ts:316 | Pet Top é "daqui de Recife" | CONFERE | https://pettopsaude.com.br/privacidade/ ; CNPJ 28.439.856/0001-87 (Receita) | Sede na Ilha do Leite, Recife. |
| paginas-planos.ts:316,342,358,363 | Pet Top: quatro planos em PE (Prata, Ouro, Diamante, Premium) | CONFERE | https://pettopsaude.com.br/planos/ | — |
| paginas-planos.ts:316,334 | Pet Top: carteirinha digital, carências e rede na área do cliente | CONFERE | https://pettopsaude.com.br/ (lido por curl; o WebFetch deu 404) | — |
| paginas-planos.ts:34 (Pet Top) | "Os prazos aparecem no app do Pet Top"; carência muda conforme o nível | DIVERGE | https://pettopsaude.com.br/ e /planos/ | Não existe app do Pet Top: os prazos ficam na **área do cliente**. A tabela é por procedimento (de 30 dias a 1 ano) e é igual nos quatro planos. **Correção:** dar ao Pet Top uma resposta própria: "Tem, e ela muda conforme o procedimento, de 30 dias a 1 ano. Os prazos aparecem na área do cliente do Pet Top…" |
| paginas-planos.ts:393,415,448 | Plamev: ID Pet ativado no app Plamev Appet, com o CPF do titular, no primeiro acesso | CONFERE | https://www.plamev.com.br/duvidas-sugestoes | Diz "utilize o CPF do titular como login e senha". |
| paginas-planos.ts:415,439,448 | Plamev: a carência só conta depois de ativar o ID Pet | CONFERE | https://lp.plamev.com.br/ativacardadvance/ | Diz "a contagem de carência só começa após a ativação do ID PET". Ressalva: isso está na página do Gift Card; o FAQ principal não fala disso. |
| paginas-planos.ts:418,446 | Plamev: o ID Pet é a identificação digital apresentada no dia | SEM FONTE | /duvidas-sugestoes ; https://apps.apple.com/br/app/plamev-appet/id1459384293 | As fontes só dizem que o ID Pet é ativado "para poder utilizar os benefícios". **Correção:** "No dia, venha com o ID Pet já ativado no app Plamev Appet: é a ativação que libera o uso do plano." |
| paginas-planos.ts:426 | Plamev: do Slim ao Platinum, mais o Platinum Cat Comfort só para gatos | CONFERE | https://www.plamev.com.br/nossos-planos | O nome completo do primeiro é "Slim Essencial". |
| paginas-planos.ts:429-431 | Plamev: o que o Slim, o Advance e o Platinum cobrem | CONFERE | mesma URL | — |
| paginas-planos.ts:452 | "Depende do plano: a Plamev tem planos sem coparticipação" | DIVERGE | https://www.plamev.com.br/nossos-planos ; /duvidas-sugestoes | A Plamev diz "**Todos** os planos da Plamev PET são sem coparticipação". **Correção:** "Não. Segundo a Plamev, todos os planos são sem coparticipação: você paga só a mensalidade. O que o seu cobre, a gente confirma antes da consulta." |
| paginas-planos.ts:34 (Plamev) | Carência por plano e procedimento | CONFERE | lp.plamev.com.br/ativacardadvance/ | Diz "Os prazos variam conforme o procedimento e o plano". |
| paginas-planos.ts:34 (Plamev) | Os prazos de carência aparecem no app | SEM FONTE | App Store Plamev Appet ; /nossos-planos | A Plamev manda ver em "Ver Cobertura", no site. **Correção:** "…aparecem na cobertura do seu plano, no site da Plamev…" |

## paginas.ts

| arquivo:linha | afirmação | resultado | fonte / URL (lida 07/12/2026) | nota |
|---|---|---|---|---|
| paginas.ts:355 | Tosse à noite, principalmente ao deitar ou acordar, como sinal do coração | DIVERGE | https://www.merckvetmanual.com/dog-owners/heart-and-blood-vessel-disorders-of-dogs/heart-failure-in-dogs | A tosse é sinal comum em cão. A hora de deitar não tem fonte, e o Merck diz que **gato raramente tosse** por insuficiência cardíaca. **Correção:** "Tosse no cão, às vezes pior em repouso ou à noite. No gato, o sinal costuma ser respiração rápida, não tosse." |
| paginas.ts:356-360 | Cansaço, respiração rápida em repouso, desmaio, língua roxa, barriga com líquido, sopro antes do sintoma | CONFERE | Merck (acima) ; ACVIM MMVD 2019 (PMC6524084) | — |
| paginas.ts:371-372 | Doença da mitral: a cardiopatia mais comum no cão, em cão pequeno de meia-idade, com sopro como primeiro sinal | CONFERE | ACVIM MMVD 2019 (PMC6524084) | Cerca de 75% das cardiopatias do cão. |
| paginas.ts:373 | Raças: Poodle, Yorkshire, Cavalier, Pinscher | CONFERE | ACVIM 2019 ; https://www.tierkardiologie.lmu.de/en/diseases/mitral-valve-disease.html ; https://www.scielo.br/j/abmvz/a/ydrL3HzyFRqNJVGgFvXMJwJ/ | O Pinscher miniatura tem fonte brasileira: 12,3% dos casos. |
| paginas.ts:373 | Raça: Shih-tzu (válvula mitral) | SEM FONTE | — | Nenhuma fonte lida cita o Shih-tzu como predisposto. **Correção:** trocar por "Dachshund" (ACVIM) ou "Chihuahua". |
| paginas.ts:378-381 | Cardiomiopatia dilatada em cão grande (Dobermann, Boxer, Dogue alemão), que passa despercebida | CONFERE | https://www.merckvetmanual.com/circulatory-system/cardiomyopathy-in-dogs-and-cats/dilated-cardiomyopathy-in-dogs-and-cats | O Merck também cita morte súbita no Dobermann. |
| paginas.ts:391-394 | Cardiomiopatia hipertrófica é a mais frequente no gato, muitas vezes sem sinal; Maine Coon, Ragdoll, sem raça definida | CONFERE | ACVIM felino 2020 (PMC7255676) | Diz "Most cats with HCM are nonpedigree". |
| paginas.ts:411-412 | O eletro registra ritmo e frequência; o raio-x de tórax mostra o tamanho do coração e líquido no pulmão | CONFERE | Merck, Diagnosis of heart disease ; ACVIM 2019 | — |
| paginas.ts:421-424 | Emergência: gengiva roxa, gato de boca aberta, desmaio, falta de ar em repouso | CONFERE | https://www.aaha.org/wp-content/uploads/2024/05/Respiratory-distress-in-pets.pdf | — |
| paginas.ts:436 | Sopro é turbulência do sangue; a gravidade depende da causa e do estágio | CONFERE | https://www.merckvetmanual.com/dog-owners/heart-and-blood-vessel-disorders-of-dogs/introduction-to-heart-and-blood-vessel-disorders-in-dogs | — |
| paginas.ts:441 | A maioria dos cães cardiopatas pode passear, com intensidade ajustada | SEM FONTE | — | Nem o ACVIM nem o Merck falam de exercício. **Correção:** "O cardiologista diz quanto e como ele pode passear, conforme o estágio." |
| paginas.ts:467 | Problema de pele é dos motivos mais comuns de consulta | CONFERE | O'Neill et al. 2014, PLoS One (PMC3942437) | Em cães, foi o sistema mais afetado (36,3%). |
| paginas.ts:467 | O calor e a umidade de Recife como causa | SEM FONTE | Merck (pulga em clima quente) | **Correção:** "Com o calor de Recife, a pulga fica o ano todo, e problema de pele está entre os motivos mais comuns de consulta." |
| paginas.ts:487 | Pele escura e grossa nas axilas, na virilha e na barriga | CONFERE | https://www.merckvetmanual.com/integumentary-system/atopic-dermatitis-in-animals/atopic-dermatitis-in-dogs | Liquenificação e hiperpigmentação. |
| paginas.ts:495,498 | A picada de pulga como causa "Mais comum" de coceira | CONFERE | https://www.merckvetmanual.com/integumentary-system/fleas-and-flea-allergy-dermatitis/flea-allergy-dermatitis-in-dogs-and-cats | Confere em parte: o Merck diz "most common dermatological disease of domestic dogs" (sul dos EUA); em gatos, é uma das principais. |
| paginas.ts:498 | "Uma picada basta para a alergia coçar por dias" | SEM FONTE | — | Só aparece em fonte comercial (VCA). **Correção:** "Mesmo poucas picadas mantêm a coceira de quem tem alergia." |
| paginas.ts:499-502 | Dermatite atópica (ácaro, pólen), alergia alimentar, fungo e bactéria junto da alergia, sarna por ácaro | CONFERE | ICADA, Olivry 2015 (PMC4537558) ; Merck AD in dogs | — |
| paginas.ts:531 | Otite que volta quase sempre tem causa de fundo, em geral alergia | CONFERE | https://www.merckvetmanual.com/ear-disorders/otitis-externa/otitis-externa-in-animals ; Vet Dermatol 2026 (PMID 42321140) | — |
| paginas.ts:557 | Doença renal crônica é comum no gato idoso e só dá sinal depois de perder boa parte do rim | CONFERE | https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/chronic-kidney-disease ; Merck | Até 40% dos gatos com mais de 10 anos; sinais com cerca de 2/3 dos néfrons perdidos. |
| paginas.ts:573-576,578 | Sinais: bebe e urina muito, emagrece, vomita, creatinina ou ureia alta | CONFERE | Cornell CKD ; Merck renal dysfunction | — |
| paginas.ts:577 | Hálito forte com feridinhas na boca | CONFERE | Merck renal dysfunction | Confere a parte das **feridas** (úlceras orais nos estágios 3 e 4). O **hálito** fica SEM FONTE. **Correção:** "Feridas na boca nos casos avançados." |
| paginas.ts:584 | Gato macho tem mais risco de obstrução da uretra, que é emergência | CONFERE | Cornell, FLUTD | — |
| paginas.ts:598 | A urinálise mostra a concentração da urina e a perda de proteína | CONFERE | Cornell CKD ; Merck | — |
| paginas.ts:607,617 | Exame dos rins a cada 6 meses a partir dos 7 anos | DIVERGE | AAHA/AAFP Feline Life Stage 2021 | Gato de 7 a 10 anos: no mínimo anual. A cada 6 meses só acima de 10 anos. **Correção:** "No adulto, uma vez por ano. A partir dos 7 anos, no mínimo uma vez por ano; acima dos 10, a cada seis meses." |
| paginas.ts:617 | A doença renal aparece mais a partir dessa fase | CONFERE | AAHA/AAFP 2021 ; Merck CKD in cats | — |
| paginas.ts:612 | A crônica não tem cura mas tem tratamento, e muitos vivem anos; a aguda tratada cedo pode reverter | CONFERE | Cornell CKD ; Merck | Sugestão: "pode ser revertida total ou parcialmente". |
| paginas.ts:622 | O gato bebe pouca água por natureza | SEM FONTE | Cornell (hidratação) não diz isso | **Correção:** "Aumento de sede no gato é sinal para investigar…" (tirar o "por natureza"). |
| paginas.ts:622 | Muita sede: investigar rim, diabetes e tireoide | CONFERE | https://www.merckvetmanual.com/endocrine-system/the-pituitary-gland/diabetes-insipidus-in-animals | — |
| paginas.ts:643,723,728 | A tosse pode vir da traqueia, do coração, do pulmão ou da garganta | CONFERE | ACVIM 2019 ; Merck ; AAHA Respiratory distress | — |
| paginas.ts:665,689 | Colapso de traqueia: tosse de ganso em Yorkshire, Lulu e Poodle, que piora com agitação | CONFERE | https://www.acvs.org/small-animal/tracheal-collapse/ ; Frontiers 2024 (PMC11349713) | — |
| paginas.ts:689 | Pinscher na lista do colapso de traqueia | SEM FONTE | Frontiers 2024 (1 caso em 110) | **Correção:** trocar por "Chihuahua" (ACVS). |
| paginas.ts:689 | Piora com coleira no pescoço | CONFERE | ACVS (acima) | Confere em parte: a ACVS fala da tosse ao puxar a coleira e recomenda peitoral. |
| paginas.ts:666,681-682,733 | Braquicefálicos (Pug, Buldogue francês e inglês, Shih-tzu): ronco comum mas não normal, piora com calor, peso e idade | CONFERE | https://www.acvs.org/small-animal/brachycephalic-syndrome/ ; https://www.vet.cam.ac.uk/boas | — |
| paginas.ts:669,697,738 | Gato respirando de boca aberta é urgência | CONFERE | AAHA Respiratory distress (PDF acima) | — |
| paginas.ts:697 | Asma felina: tosse e chiado, com tratamento e controle | CONFERE | Cornell, Feline asthma | Não tem cura, mas tem controle. |
| paginas.ts:780 | Vômito mais de uma vez por semana não é normal, nem em gato | CONFERE | https://www.vet.cornell.edu/departments-centers-and-institutes/cornell-feline-health-center/health-information/feline-health-topics/vomiting | — |
| paginas.ts:824,827-829 | Vômito **uma vez** por semana não é normal, mesmo com bola de pelo | DIVERGE | Cornell, Vomiting (acima) | A Cornell considera normal bola de pelo "once every week or two". **Correção:** "Bola de pelo de vez em quando pode ser normal. Vômito mais de uma vez por semana, ou com apatia, sangue ou diarreia, merece investigação." |
| paginas.ts:792 | A dieta ajuda a controlar doença renal, cardíaca, alergia alimentar e intestino sensível | CONFERE | Merck renal dysfunction ; ACVIM 2019 ; ICADA 2015 | — |
| paginas.ts:792 | Às vezes a dieta faz mais diferença que o remédio | SEM FONTE | — | **Correção:** "às vezes a dieta faz tanta diferença quanto o remédio". |
| paginas.ts:798 | A dieta de exclusão mostra se a alergia vem da comida | CONFERE | ICADA 2015 (PMC4537558) | — |
| paginas.ts:834 | Receita caseira genérica costuma faltar cálcio, vitaminas e minerais | CONFERE | https://www.ucdavis.edu/news/homemade-dog-food-recipes-can-be-risky-business-study-finds ; Pedrinelli 2019 (PMID 31506479) | Em 95% de 200 receitas faltava algum nutriente. "O problema aparece meses depois" ficou sem fonte. |
| paginas.ts:839 | Sentir as costelas sem apertar e ver a cintura de cima | CONFERE | Escala WSAVA de condição corporal (vmc.vet.osu.edu, wsava-bcs-chart) | — |
| paginas.ts:925 | A limpeza de tártaro precisa de anestesia porque a doença fica embaixo da gengiva | CONFERE | AAHA Dental 2019 ; AVDC "Dental Scaling Without Anesthesia" | — |
| paginas.ts:925 | Com anestesia, "sem risco de engolir o tártaro" | DIVERGE | AAHA Dental 2019 ; AVDC | O risco que as fontes citam é **aspirar** (ir para as vias aéreas), não engolir. **Correção:** "sem dor e com as vias aéreas protegidas, sem risco de aspirar o tártaro e a água da limpeza". |
| paginas.ts:926 | A maioria dos cães e gatos tem algum grau de doença periodontal aos 3 anos (AAHA) | CONFERE | https://www.aaha.org/aaha-dental-guidelines-press-release/ (403; lido no Wayback 16/07/2024) | Diz "By three years of age, most dogs and cats have some level of periodontal disease". |
| paginas.ts:993 | "Idade não é doença" (anestesia) | CONFERE | AAHA Anesthesia & Monitoring Guidelines 2020 | Diz "Although age is not a disease…". |
| paginas.ts:1041,1049,1057 | O que mostram o raio-x, o ultrassom e o eletro | CONFERE | https://www.merckvetmanual.com/clinical-pathology-and-procedures/diagnostic-imaging/radiography-of-animals ; BMUS ; Merck | — |
| paginas.ts:1076,1112 | Ultrassom de abdome: jejum de algumas horas | CONFERE | BMUS Small Animal Ultrasound Guidelines | O BMUS fala em 8 horas ou mais, com água liberada. |
| paginas.ts:1076 | Ultrassom de abdome: bexiga cheia | SEM FONTE | — | Só aparece em fonte de clínica. **Correção:** tirar, ou "a equipe diz se ele deve vir de bexiga cheia". |
| paginas.ts:1080,1117 | Raio-x normalmente sem preparo | SEM FONTE | — | O Merck não fala de preparo. |
| paginas.ts:1080,1117 | Sedação só se houver dor ou agitação; "na maioria das vezes, não" | DIVERGE | Merck, Radiography of animals | O Merck diz "Sedation… is often necessary and usually desirable". **Correção:** "Muitos fazem sem sedação; com dor, agitação ou posição difícil, a sedação leve deixa o exame mais seguro. A veterinária avalia." |
| paginas.ts:1147,1208,1213 | Adulto: consulta pelo menos uma vez por ano | CONFERE | https://www.aaha.org/resources/preventive-healthcare-for-pets/ (403; Wayback 04/07/2025) ; AAHA/AAFP 2021 | — |
| paginas.ts:1147,1208,1213 | "A partir dos 7 anos, a cada seis meses" (cão e gato) | DIVERGE | AAHA Canine Life Stage 2019 ; AAHA/AAFP Feline Life Stage 2021 | Gato idoso = mais de 10 anos (de 7 a 10, no mínimo anual). Cão idoso = últimos 25% da vida, conforme o porte. A página AAHA/AVMA fala em 6 meses para o "senior", sem dar idade. **Correção:** "Gato a partir dos 10 anos e cão idoso (a idade muda com o porte): a cada seis meses. De 7 a 10 anos, no mínimo uma vez por ano." |
| paginas.ts:1161 | Orientação "com base nas diretrizes da AAHA e da AVMA" | CONFERE | mesma página AAHA/AVMA (Wayback) | A página confirma anual e semestral no idoso, mas **não** traz a idade de 7 anos (ver a linha acima). |
| paginas.ts:1176 | O bioquímico vê os órgãos que "adoecem calados" (rim, fígado, glicose) | CONFERE | AAHA/AVMA ("good at hiding pain and disease") ; Cornell CKD | Confere para o rim. Fígado e glicose não foram conferidos à parte. |
| paginas.ts:1192 | Cão e gato escondem dor e doença | CONFERE | página AAHA/AVMA (Wayback) | — |
| paginas.ts:1229 | Muitos planos cobrem consulta e exames de rotina | CONFERE | páginas de plano de CARE, Pet Top, Petlove Leve, PetHealth Pet Cat e Plamev | O Slim da Plamev só cobre consulta emergencial. |
| paginas.ts:1353 | Muitos planos cobrem cirurgia e imagem, alguns com coparticipação | CONFERE | CARE Plus ; Pet Top /planos ; ajuda da Petlove | — |
| paginas.ts:1501 | Cão de pelo curto: banho "a cada 15 a 30 dias" | SEM FONTE | https://vth.vetmed.vt.edu/animal-care-tips/bathing-tips.html ; https://hospital.vetmed.wsu.edu/2021/11/10/bathing-your-dog/ | As fontes discordam entre si (4 a 12 semanas; até 1 vez por semana com shampoo veterinário). Nenhuma cita 15 a 30 dias. **Correção:** "depende do pelo e da rotina; em geral, a cada poucas semanas". |
| paginas.ts:1501 | Banho demais resseca a pele | CONFERE | WSU (acima) | — |
| paginas.ts:1503 | Gato raramente precisa de banho | CONFERE | Virginia-Maryland (acima) | — |

## paginas-servicos.ts

| arquivo:linha | afirmação | resultado | fonte / URL (lida 07/12/2026) | nota |
|---|---|---|---|---|
| paginas-servicos.ts:54 | A polivalente protege contra várias doenças graves e é a base do calendário | CONFERE | WSAVA 2024 (tradução oficial ES, wsava.org) | — |
| paginas-servicos.ts:59 | A raiva é fatal e passa para pessoas | CONFERE | Ministério da Saúde, gov.br/saude (raiva) | Letalidade de aproximadamente 100%. |
| paginas-servicos.ts:65 | "Gripe canina" é a vacina contra a tosse dos canis | SEM FONTE | bula BronchiGuard (Zoetis) ; WSAVA 2024 | As fontes chamam de vacina da **tosse dos canis** (Bordetella). A WSAVA trata a influenza canina (a "gripe" de verdade) como outra vacina. **Correção:** "Tosse dos canis (conhecida como 'gripe canina')". |
| paginas-servicos.ts:65 | Indicada para quem convive com outros cães (creche, hotel, banho e tosa, parque) | CONFERE | WSAVA 2024 | — |
| paginas-servicos.ts:71 | A vacina de giárdia ajuda a prevenir a giardíase | DIVERGE | WSAVA 2024 (ES, p. 18) ; WSAVA América Latina 2020 (PMC7228315) | A WSAVA **não recomenda**: "no previenen la infección". **Correção:** tirar o card, ou "Disponível no Brasil, mas a WSAVA não recomenda: não há prova de que previna a infecção." (A clínica aplica, então decidir com a Dra. Carol.) |
| paginas-servicos.ts:76,136 | ProHeart não é vacina: é injeção que previne o verme do coração, transmitido por mosquito | CONFERE | https://www.zoetispetcare.com/products/proheart | A página da Zoetis Brasil não carregou; foi conferido pela Zoetis dos EUA. |
| paginas-servicos.ts:87 | Pet doente ou com febre espera melhorar para vacinar | CONFERE | WSAVA América Latina (Q34) | — |
| paginas-servicos.ts:107 | Série do filhote "até por volta dos 4 meses", antirrábica a partir dos 3 meses, sem proteção até terminar | CONFERE | WSAVA 2024 | Na WSAVA, a última dose é com **16 semanas ou mais**, e depois vem um reforço com 26 semanas ou mais. Sugestão: "até pelo menos os 4 meses, com um reforço por volta dos 6 meses". |
| paginas-servicos.ts:108 | Adulto mantém a proteção com reforço "em geral anual" | DIVERGE | WSAVA 2024 ; WSAVA América Latina | Anual vale para antirrábica, leptospirose e não essenciais. Os componentes virais essenciais podem ir até a cada 3 anos. **Correção:** "o reforço da antirrábica e da leptospirose é anual; o das outras doenças pode ser mais espaçado, conforme a vacina e a avaliação". |
| paginas-servicos.ts:121,126 | A série da polivalente começa entre 6 e 8 semanas | CONFERE | WSAVA 2024 | — |
| paginas-servicos.ts:121,131 | O reforço da antirrábica é, em geral, anual | CONFERE | Ministério da Saúde ; WSAVA América Latina | — |
| paginas-servicos.ts:141 | Reforço atrasado nem sempre recomeça | CONFERE | WSAVA 2024 (FAQ) | — |
| paginas-servicos.ts:146,732 | Gato que não sai de casa precisa de vacina; o vírus chega pela roupa e pelo sapato | CONFERE | https://www.merckvetmanual.com (Feline Panleukopenia) ; WSAVA 2024 | A fonte cita roupa; sapato não aparece. |
| paginas-servicos.ts:146 | "A antirrábica é obrigatória para cães e gatos" | SEM FONTE | Decreto 24.548/1934 ; Lei PE 16.321/2018 | Não há lei federal nem do Recife que obrigue. Em PE, a exigência é só para o pet andar em transporte público na RMR. **Correção:** "e a antirrábica é essencial: o Ministério da Saúde orienta vacinar cães e gatos todo ano". |
| paginas-servicos.ts:192 | Castrar a fêmea acaba com o risco de piometra e reduz o de tumor de mama, sobretudo se feito cedo | CONFERE | AVMA, Spaying and neutering ; Merck, Mammary tumors | — |
| paginas-servicos.ts:197 | Castrar o macho elimina o câncer de testículo e diminui problemas de próstata | CONFERE | AVMA | É a hiperplasia benigna da próstata. |
| paginas-servicos.ts:202 | Menos fuga, marcação e briga, sobretudo antes do hábito se firmar | DIVERGE | AVMA ; Neilson et al., JAVMA 1997 (PMID 9227747) | Fuga e marcação conferem. Briga só melhora em menos de 1/3 dos cães, e a idade **não** prevê o efeito. **Correção:** "Menos fuga e menos marcação de território; em parte dos cães, menos briga." |
| paginas-servicos.ts:240 | Lamber ou coçar os pontos é o que **mais** complica a recuperação | SEM FONTE | — | **Correção:** "Lamber ou coçar os pontos pode abrir o corte ou infeccionar, por isso…" |
| paginas-servicos.ts:273 | O gasto de energia muda depois da castração | CONFERE | AVMA | — |
| paginas-servicos.ts:288,618 | Alguns planos cobrem castração com carência ou coparticipação; muitos cobrem exames de rotina | CONFERE | PetHealth Pet Cat (castração com 300 dias de carência) ; ajuda da Petlove | — |
| paginas-servicos.ts:310,337,349-350,385 | Limpeza com anestesia acima e abaixo da gengiva; sem anestesia só raspa o visível e é estética | CONFERE | AVDC ; AAHA Dental 2019 | — |
| paginas-servicos.ts:351,385 | Sem anestesia o pet "pode engolir o tártaro solto" | DIVERGE | AAHA Dental 2019 ; AVDC | O risco é **aspirar**. **Correção:** "Arriscada: o pet se mexe e pode se machucar, e o tártaro e a água podem ir para as vias aéreas." |
| paginas-servicos.ts:326 | Mau hálito forte e constante é bactéria acumulada | CONFERE | AVMA, Pet Dental Care (Wayback) | — |
| paginas-servicos.ts:390 | "Idade não é doença" | CONFERE | AAHA Anesthesia 2020 | — |
| paginas-servicos.ts:400 | Pasta de dente humana faz mal ao pet | CONFERE | Merck, Dental disorders of dogs ; FDA "Paws Off Xylitol" | — |
| paginas-servicos.ts:451,699,719 | A partir dos 7 anos, consulta a cada seis meses (cão e gato) | DIVERGE | AAHA 2019 ; AAHA/AAFP 2021 | Mesma correção da paginas.ts:1147. Na :719, o gato: "a partir dos 10 anos, a cada seis meses". |
| paginas-servicos.ts:586 | O exame de sangue é pedido "sempre antes de anestesia" | SEM FONTE | AAHA Anesthesia 2020 | A AAHA diz que os exames "**may** include" hemograma e bioquímico: é decisão caso a caso. Se for regra da clínica, vai para "Depende da clínica". **Correção:** "e antes de anestesia, conforme a idade e a saúde do pet". |
| paginas-servicos.ts:640,698 | O gato disfarça doença por instinto | CONFERE | página AAHA/AVMA (Wayback) | — |
| paginas-servicos.ts:658,663 | Macho que não urina é emergência; doença renal é comum no gato idoso | CONFERE | Cornell FLUTD ; Cornell CKD | — |
| paginas-servicos.ts:680-684 | Caixa aberta em casa com petisco; toalha com o cheiro dele; caixa coberta acalma | CONFERE | https://catvets.com/wp-content/uploads/2024/12/FelineVMA_VisitingYourVet_Web.4.pdf | A AAFP recomenda deixar a caixa **sempre** em casa, não só uns dias antes. |
| paginas-servicos.ts:685 | Caixa "firme no banco do carro" | DIVERGE | https://catvets.com/resource/2025-transportation-of-cats-in-motor-vehicles-position-statement/ | A AAFP diz que a caixa vai presa **no assoalho**, atrás do banco da frente. **Correção:** "No assoalho do carro, atrás do banco da frente, e coberta com um pano." |
| paginas-servicos.ts:770 | Emergência: respiração difícil (boca aberta, gengiva roxa) | CONFERE | AAHA Respiratory distress | — |
| paginas-servicos.ts:771 | Convulsão, "mesmo que passe em poucos minutos", é emergência | DIVERGE | https://www.vet.cornell.edu/departments/riney-canine-health-center/canine-health-information/managing-seizures | Emergência é convulsão de mais de 5 minutos ou mais de uma em 24 h. Se passou rápido, é consulta o quanto antes. **Correção:** "Convulsão de mais de 5 minutos, ou mais de uma no dia. Se passou rápido, procure a veterinária o quanto antes." |
| paginas-servicos.ts:772 | Atropelamento ou queda: a lesão pode ser interna | SEM FONTE | — | É senso clínico comum, mas nenhuma fonte foi lida. |
| paginas-servicos.ts:773-775 | Envenenamento (remédio de gente, chocolate, planta); barriga inchada com ânsia sem vomitar; gato sem fazer xixi | CONFERE | Cornell, First aid poisonous substances ; Merck GDV ; Cornell FLUTD | — |
| paginas-servicos.ts:794,836 | Não dar remédio de gente nem provocar vômito sem orientação | CONFERE | Cornell, First aid poisonous substances | — |
| paginas-servicos.ts:887,932 | Luxação de patela: comum em cão pequeno, com pulinhos, tem graus, nem todo caso é operado | CONFERE | https://www.vet.cornell.edu/departments/riney-canine-health-center/canine-health-information/patellar-luxation | — |
| paginas-servicos.ts:889 | Ligamento cruzado: "manca de repente, sem apoiar a pata de trás" | DIVERGE | https://www.merckvetmanual.com (Joint trauma in dogs and cats) | A forma mais comum, a degenerativa, dá manqueira crônica com apoio; a ruptura aguda é a traumática. **Correção:** "Manca da pata de trás: às vezes de repente e sem apoiar, muitas vezes aos poucos." |
| paginas-servicos.ts:890 | Displasia e artrose são mais comuns em raças grandes e em idosos | CONFERE | Merck, Hip dysplasia ; Merck, Osteoarthritis | — |
| paginas-servicos.ts:937 | Nem toda fratura precisa de cirurgia | CONFERE | Merck, Bone trauma in dogs and cats | — |
| paginas-servicos.ts:942 | Artrose: controle de peso, remédio para dor e atividade na medida | CONFERE | Merck, Osteoarthritis | — |
| paginas-servicos.ts:978,993,1047 | A acupuntura alivia a dor e ajuda em problema ortopédico e neurológico | CONFERE | Veterinary Evidence 2024 (PMC13011108) ; Merck, Osteoarthritis | A evidência é moderada e o efeito leve: hérnia de disco e artrose. |
| paginas-servicos.ts:978,993,1000-1001,1047 | A acupuntura ajuda na ansiedade, no estresse e no pós-cirúrgico | SEM FONTE | Frontiers 2024 (PMC11747123) ; Habacher, JVIM 2006 (PMID 16734078) | Não há estudo em cão ou gato para ansiedade. No pós-castração, não houve diferença contra acupuntura falsa. Como o texto veio da clínica, decidir com a Dra. Adriana. **Correção:** tirar "ansiedade e estresse" e "pós-cirúrgico", ou escrever "pode ser usada como apoio". |
| paginas-servicos.ts:1008 | Ela "ajuda a ativar os mecanismos naturais de recuperação do organismo" | SEM FONTE | — | **Correção:** "estimula pontos específicos do corpo e é usada junto do tratamento para aliviar a dor". |

## paginas-exames.ts

| arquivo:linha | afirmação | resultado | fonte / URL (lida 07/12/2026) | nota |
|---|---|---|---|---|
| paginas-exames.ts:30,133 | O ultrassom mostra os órgãos do abdome sem dor e sem radiação; o raio-x, osso, tórax e objeto engolido | CONFERE | BMUS ; Merck Radiography | — |
| paginas-exames.ts:30,57,61,95 | Ultrassom de abdome: jejum de algumas horas | CONFERE | BMUS | O BMUS diz 8 horas ou mais, com água liberada. Sugestão: escrever "em geral 8 horas, com água liberada" se a clínica confirmar. |
| paginas-exames.ts:30,57,65 | Ultrassom: bexiga cheia, evitar xixi antes | SEM FONTE | — | Mesma correção da paginas.ts:1076. |
| paginas-exames.ts:50 | Piometra é a infecção do útero da fêmea não castrada | CONFERE | Merck, Pregnancy determination | — |
| paginas-exames.ts:69 | Pode ser preciso tosar uma faixa da barriga | CONFERE | BMUS | — |
| paginas-exames.ts:99 | Ultrassom "em geral" não precisa de sedação | SEM FONTE | BMUS | O BMUS só diz que dá para fazer com o animal acordado e seda quando precisa. |
| paginas-exames.ts:104 | Gestação no ultrassom a partir de cerca de 25 dias (cadela) | CONFERE | https://www.merckvetmanual.com (Pregnancy determination in dogs and cats) | O melhor momento é de 25 a 35 dias. |
| paginas-exames.ts:104 | O mesmo prazo de cerca de 25 dias para a gata | DIVERGE | Zambelli et al., Theriogenology 2006 (PMID 16716385) ; JFMS 2002 (PMC10822652) | Na gata a gestação aparece antes: a bolsa por volta do 10º dia e o embrião por volta do 14º. **Correção:** "Na cadela, a partir de cerca de 25 dias depois do cruzamento; na gata, a partir de cerca de 15 a 20 dias." |
| paginas-exames.ts:155 | Raio-x no fim da gestação conta os filhotes | CONFERE | Merck (Pregnancy) | Com mais de 55 dias. |
| paginas-exames.ts:163,192 | Raio-x sem jejum na maioria dos casos | SEM FONTE | — | — |
| paginas-exames.ts:166 | Raio-x em duas posições ou mais | CONFERE | Merck Radiography | — |
| paginas-exames.ts:170,197 | Sedação leve só com dor ou agitação; "na maioria das vezes, não" | DIVERGE | Merck Radiography | Mesma correção da paginas.ts:1080. |
| paginas-exames.ts:179,188,202 | O raio-x vê bem osso, metal e pedra, e mal pano, plástico e órgão mole | CONFERE | Merck Radiography | — |
| paginas-exames.ts:231,260-262,284,288 | Eletro: sem preparo, deitado de lado, prendedores nas patas sem agulha, poucos minutos | CONFERE | https://www.cliniciansbrief.com/article/obtaining-diagnostic-electrocardiogram | Sugestão: "sem agulha e quase sem incômodo" (o prendedor pode beliscar). |
| paginas-exames.ts:271 | O eletro mostra o ritmo; o ecocardiograma, a estrutura | CONFERE | Merck, Diagnosis of heart disease | — |
| paginas-exames.ts:297 | Eletro antes da anestesia em idoso, com sopro ou de raça predisposta | CONFERE | AAHA Anesthesia 2020 | Confere em parte: a AAHA cita idoso e raça predisposta; o sopro não aparece como critério explícito. |

## paginas-local.ts

Rotas refeitas em 07/12/2026 (OSRM e routing.openstreetmap.de, ver "Como foi feito"). O OSRM mede o tempo de carro **sem trânsito**, por isso as faixas "5 a 10 min" e outras não têm fonte.

| arquivo:linha | afirmação | resultado | fonte / URL (lida 07/12/2026) | nota |
|---|---|---|---|---|
| paginas-local.ts:62,68,80,113,685 | Madalena: 1,9 km de carro do centro do bairro | CONFERE | OSRM: 1,89 km | — |
| paginas-local.ts:62,68,76,77,685 | Madalena: o caminho de carro é "pela Rua Real da Torre", que "segue por ela até a Visconde de Albuquerque" | DIVERGE | OSRM: Bartolomeu de Gusmão 33 m → **Real da Torre 81 m** → Lopes de Carvalho 225 m → Visconde de Albuquerque 611 m → José Bonifácio 921 m | A rota só passa 81 m pela Real da Torre e não vai por ela até a Visconde. **Correção:** "1,9 km de carro, pela Av. Visconde de Albuquerque e pela Rua José Bonifácio". Na :77: "o caminho pega a Real da Torre e a Lopes de Carvalho até a Visconde de Albuquerque". |
| paginas-local.ts:85-88 | Madalena: ruas do trajeto de carro | CONFERE | OSRM (acima) | — |
| paginas-local.ts:87 | Av. Visconde de Albuquerque: "O trecho mais longo, uns 600 m" | DIVERGE | OSRM: Visconde 611 m; José Bonifácio 921 m | Os 600 m conferem, mas o trecho mais longo é a José Bonifácio. **Correção:** "Uns 600 m." |
| paginas-local.ts:81 | Madalena: de carro, "5 a 10 min" | SEM FONTE | OSRM: 2,6 min sem trânsito | A faixa com trânsito não foi medida. **Correção:** "uns 3 min sem trânsito", ou medir no Google Maps no horário de pico. |
| paginas-local.ts:82 | Madalena: cerca de 8 min de bicicleta | CONFERE | routed-bike: 8,3 min | — |
| paginas-local.ts:62,95,113 | Da Praça Eça de Queiroz: 1,3 km e cerca de 17 min a pé, pela Desembargador Luiz Salazar, Pessoa de Melo e José Bonifácio | CONFERE | routed-foot: 1,24 km, 16,7 min, mesmas ruas | Hoje dá 1,2 km. |
| paginas-local.ts:96 | Do meio da Madalena a pé: 2,1 km, cerca de 27 min, pela Rua Pio IX | CONFERE | routed-foot: 2,07 km, 27,7 min | — |
| paginas-local.ts:97 | Ciclovia Entre Pontes, ao lado do Capibaribe, passa pela Madalena e pela Torre | CONFERE | OSM way 681293313 | — |
| paginas-local.ts:77,118 | A Rua Real da Torre passa pela Madalena e pela Torre | CONFERE | OSM (ruas × polígonos dos bairros) | — |
| paginas-local.ts:118 | A Madalena faz divisa com a Torre | CONFERE | OSM, relações 4275086 e 4275087 | — |
| paginas-local.ts:121 | "Vocês são hospital 24h, como **os** da Madalena?" | SEM FONTE | https://vita24h.com.br/ | O VITA24h (Real da Torre, 868) é 24h e fica na Madalena. O Harmonia fica na Estrada do Encanamento (Casa Forte/Parnamirim). **Correção:** "Vocês são hospital 24h, como o VITA24h da Madalena?" (o singular tem fonte). |
| paginas-local.ts:147,153,165,205 | Graças: 1,5 km e cerca de 20 min a pé; 1,9 km de carro; cerca de 7 min de bicicleta | CONFERE | routed-foot 1,45 km / 19,4 min ; OSRM 1,86 km ; routed-bike 7,1 min | — |
| paginas-local.ts:162,210 | As Graças fazem divisa com a Torre pelo rio | CONFERE | OSM, relação 4263967 | — |
| paginas-local.ts:162,215 | A Ponte da Torre tem passagem para pedestre e faixa para bicicleta | CONFERE | OSM ways 1107446160 e 251680266 | A calçada fica de um lado só. |
| paginas-local.ts:170-174 | Graças a pé: Amélia, Ponte da Torre, Beira Rio, Benjamin Constant, 24 de Fevereiro, Operários e José Bonifácio (uns 300 m) | CONFERE | routed-foot (José Bonifácio 326 m) | — |
| paginas-local.ts:171 | No mapa, a Ponte da Torre é a "Ponte Engenheiro Cândido Pinto de Melo" | CONFERE | OSM ways 479256923 e 479256925 | É o `alt_name`; o nome principal no OSM é "Ponte da Torre". |
| paginas-local.ts:184,220 | Graças de carro: Alberto Paiva, Ponte da Torre, Conde de Irajá e José Bonifácio | CONFERE | OSRM | — |
| paginas-local.ts:220 | Graças de carro: "de 5 a 10 minutos conforme o trânsito" | SEM FONTE | OSRM: 2,7 min sem trânsito | Mesma correção da :81. |
| paginas-local.ts:189 | Do Parque das Graças, ao lado da Ponte da Torre: 1,1 km e cerca de 15 min a pé | CONFERE | routed-foot: 1,08 km, 14,4 min ; OSM way 1308480931 | — |
| paginas-local.ts:238,246,259,300,686,712 | Do Parnamirim: 1 km e cerca de 14 min a pé | CONFERE | routed-foot: 1,03 km, 13,8 min | — |
| paginas-local.ts:260 | Do Parnamirim: 1,9 km de carro | CONFERE | OSRM: 1,93 km | — |
| paginas-local.ts:263-266 | Parnamirim a pé: 17 de Agosto (perto da Praça do Parnamirim), Virgínia Loreto, Dr. José de Góes, José Bonifácio e Marcos André | CONFERE | routed-foot ; OSM way 678538579 (Praça do Parnamirim, cerca de 100 m do centro do bairro) | — |
| paginas-local.ts:255 | O Grande Recife chama a ponte da José Bonifácio de "Viaduto Cordeiro de Farias" | CONFERE | https://virtual.granderecife.pe.gov.br/rumo/itinerarios/?codigo-linha=2434 | O nome lá é "Ponte / Viaduto Cordeiro de Farias (Torre / Parnamirim)". |
| paginas-local.ts:255,531,577 | Parnamirim e Iputinga não fazem divisa com a Torre | CONFERE | OSM, limites de bairro | — |
| paginas-local.ts:273 | Jaqueira: "a travessia a pé é pela ponte da José Bonifácio" | DIVERGE | OSM: Ponte da Torre com calçada ; travessia de barco "Jaqueira - Torre" | A Ponte da Torre também tem passagem a pé; a José Bonifácio é só o caminho mais curto. **Correção:** "o caminho a pé mais curto cruza pela ponte da José Bonifácio". |
| paginas-local.ts:273,300,686 | Do centro da Jaqueira: 1,8 km e cerca de 25 min a pé | CONFERE | routed-foot passando pela ponte: 1,82 km, 24,3 min | — |
| paginas-local.ts:273 | Ruas: do Futuro, Praça Professor Fleming, Av. Parnamirim e João Tude de Melo | CONFERE | routed-foot: o caminho pela Av. Parnamirim tem o mesmo comprimento | — |
| paginas-local.ts:240,274,315 | Do ParCão da Souto Filho: 1,6 km e cerca de 22 min a pé, pela Av. Parnamirim | CONFERE | routed-foot passando pela ponte: 1,61 km, 21,5 min | — |
| paginas-local.ts:274,300 | Da Jaqueira de carro: 2,2 km pela Ponte da Torre | CONFERE | OSRM: 2,19 km | — |
| paginas-local.ts:34,274 | ParCão da Praça Souto Filho, em frente ao Parque da Jaqueira, inaugurado em 2017 | CONFERE | https://www.panrotas.com.br/noticia-turismo/destinos/2018/01/recife-inicia-obras-para-parcao-no-parque-dona-lindu_152421.html ; OSM node 5734249792 | — |
| paginas-local.ts:32,284,310 | A linha 2434 passa pela Praça de Parnamirim, pela Av. Parnamirim e pela Rua José Bonifácio | CONFERE | https://www.folhape.com.br/noticias/nova-linha-getulio-vargas-tamarineira/397562/ ; RUMO Grande Recife (acima) | O itinerário atual é igual ao da estreia. Tem parada a 30–44 m da Rua Araguatins. |
| paginas-local.ts:310,456 | A linha começou em março de 2025 | CONFERE | Folha de Pernambuco, 14/03/2025 | Começou em 15/03/2025. |
| paginas-local.ts:421,427,482 | O TI Getúlio Vargas fica na Av. Caxangá | CONFERE | OSM way 629222279 ; https://www.buser.com.br/destinos/pontos-turisticos/pe/recife/terminal-integrado-getulio-vargas | — |
| paginas-local.ts:455 | A 2434 "cruza o Cordeiro pela Rua Gregório Júnior e pela Rua Souza Bandeira" | DIVERGE | RUMO Grande Recife ; OSM, relações 4275084 e 4275088 | No OSM, a Gregório Júnior fica no **Zumbi** e a Souza Bandeira no Zumbi e na Torre. **Correção:** "sai do terminal da Av. Caxangá, no Cordeiro, segue pela Av. General San Martin e passa pelo Zumbi pela Rua Gregório Júnior e pela Rua Souza Bandeira. Depois passa pela Praça da Torre e chega à Rua José Bonifácio." |
| paginas-local.ts:334,338,340,387,687 | Da Praça das Acácias: 2,2 km de carro | CONFERE | OSRM: 2,20 km | — |
| paginas-local.ts:332,334,338,687 | Os 2,2 km são "pela Caxangá" (título, H1, descrição) | DIVERGE | OSRM: Caxangá 37 m → Conselheiro Teodoro 522 m → Dom Manoel da Costa 655 m → Padre Anchieta 276 m → José Bonifácio 681 m | Só se **sai** pela Caxangá; o caminho é a Conselheiro Teodoro. **Correção:** "2,2 km saindo pela Caxangá" ou "pela Rua Conselheiro Teodoro". O bloco da :359 já diz "saindo pela Caxangá". |
| paginas-local.ts:368-371 | Zumbi de carro: Caxangá, Conselheiro Teodoro, Dom Manoel da Costa e Padre Anchieta, José Bonifácio | CONFERE | OSRM | — |
| paginas-local.ts:334,340,349,387 | Da Praça das Acácias a pé: 2,0 km e cerca de 26 min, pela Praça da Torre | CONFERE | routed-foot: 1,97 km, 26,3 min | — |
| paginas-local.ts:351-354 | Zumbi a pé: Conselheiro Teodoro, Praça da Torre, José de Holanda, Pio IX e Visconde de Itaparica, Marcos André | CONFERE | routed-foot | — |
| paginas-local.ts:334,349 | A Praça das Acácias fica ao lado da Estação Zumbi do BRT, na Caxangá | CONFERE | OSM way 701926024 e estação 595268258 | — |
| paginas-local.ts:352 | A Praça da Torre é a Praça Professor Barreto Campelo | CONFERE | OSM ways 666271920 e 666271921 ; RUMO Grande Recife | — |
| paginas-local.ts:351,392 | A Rua Conselheiro Teodoro liga o Zumbi à Torre; os dois fazem divisa | CONFERE | OSM | — |
| paginas-local.ts:364 | Zumbi de carro: "5 a 10 min" | SEM FONTE | OSRM: 2,9 min sem trânsito | Mesma correção da :81. |
| paginas-local.ts:397 | Do centro do Zumbi: 2,4 km e cerca de 32 min a pé; 3,4 km de carro contornando pela Madalena | CONFERE | routed-foot 2,39 km / 32,0 min ; OSRM 3,37 km (Benfica, Estrada dos Remédios, Visconde de Albuquerque) | — |
| paginas-local.ts:402 | "De carro, do Zumbi, são uns 10 minutos" | SEM FONTE | OSRM: 2,9 a 3,8 min sem trânsito | **Correção:** "de carro, do Zumbi, são poucos minutos". |
| paginas-local.ts:421,427,439,482,688 | Do centro do Cordeiro: 4,2 km de carro pela Av. do Forte | CONFERE | OSRM: 4,19 km | — |
| paginas-local.ts:436,444-448 | Cordeiro de carro: Eurico de Souza Leão, Av. do Forte, Gomes Taborda e Gregório Júnior (quase 1,5 km juntas), Souza Bandeira e Tomaz Gonzaga, Dom Manoel da Costa e Padre Anchieta, José Bonifácio | CONFERE | OSRM: Gomes Taborda 883 m + Gregório Júnior 556 m = 1.439 m | — |
| paginas-local.ts:440,482 | Cordeiro de carro: "10 a 20 min" | SEM FONTE | OSRM: 5,5 min sem trânsito | — |
| paginas-local.ts:441 | Cordeiro: cerca de 16 min de bicicleta | CONFERE | routed-bike: 16,1 min | — |
| paginas-local.ts:427,482 | Do TI Getúlio Vargas: 3,3 km | CONFERE | OSRM: 3,24 km | Hoje dá 3,2 km; a diferença é de 0,06 km. |
| paginas-local.ts:487 | O Cordeiro faz divisa com a Torre | CONFERE | OSM, relação 4275084 | — |
| paginas-local.ts:490,492 | Parque de Exposições do Cordeiro: 3,2 km de carro (João Lacerda, Dez de Novembro, Tomaz Gonzaga) e cerca de 36 min a pé | CONFERE | OSRM 3,18 km ; routed-foot 35,9 min ; OSM way 666320843 | — |
| paginas-local.ts:516,520,522,534,574,689 | Da Iputinga: 4,7 km de carro, atravessando o Cordeiro | CONFERE | OSRM: 4,72 km ; OSM (Odete Monteiro, João Lacerda e Dez de Novembro ficam no Cordeiro) | — |
| paginas-local.ts:539-544 | Iputinga: ruas do trajeto, "Esse trecho já é no Cordeiro" | CONFERE | OSRM ; Overpass is_in | — |
| paginas-local.ts:535,574,579 | Iputinga de carro: "15 a 25 min" | SEM FONTE | OSRM: 6,1 min sem trânsito | — |
| paginas-local.ts:536,565 | Iputinga de bicicleta: 3,8 km, cerca de 17 min | CONFERE | routed-bike: 3,78 km, 16,7 min | — |
| paginas-local.ts:522,540,583 | Parque do Caiara na Av. Maurício de Nassau: 3,9 km de carro, cerca de 39 min a pé | CONFERE | OSM way 525727297 ; OSRM 3,90 km ; routed-foot 39,7 min | — |
| paginas-local.ts:305 | Parnamirim (RN) é outra cidade, perto de Natal | CONFERE | https://pt.wikipedia.org/wiki/Parnamirim_(Rio_Grande_do_Norte) | — |
| paginas-local.ts:466,592,607,613,663 | O Carrefour da José Bonifácio, com estacionamento, fica a uns 200 m | CONFERE | OSM, relações 12144175 e 12144173 | Vale em linha reta (entradas a 146–201 m). **A pé são cerca de 310–345 m**. Se a ideia é o caminho a pé, escrever "uns 300 m". |
| paginas-local.ts:627,633,668,701 | A clínica fica "ao lado da Praça Batista da Silva" | DIVERGE | OSM way 666266056 | A praça fica a cerca de 120 m, do outro lado da José Bonifácio. **Correção:** "perto da Praça Batista da Silva", ou "a uns 120 m da Praça Batista da Silva". |
| paginas-local.ts:627,633,701 | A clínica fica a uma esquina da Rua José Bonifácio | CONFERE | OSM: a Araguatins sai direto da José Bonifácio | — |
| paginas-local.ts:668 | Fica a uns 300 m do Hospital Evangélico de Pernambuco | CONFERE | OSM way 645974107 | Em linha reta: cerca de 314 m. A pé são cerca de 530 m. |
| paginas-local.ts:652,701 | CEP 50710-060 | CONFERE | https://viacep.com.br/ws/50710060/json/ ; Receita (CNPJ da clínica) | — |
| paginas-local.ts:266,354 | A Rua Marcos André é a última esquina antes da clínica | CONFERE | OSM | A pé, confere. De carro não dá para entrar na Araguatins pela Marcos André (mão única desde a José Bonifácio). A :266 está num trajeto a pé, então não precisa mudar. |
| paginas-local.ts:712 | Graças, Madalena, Jaqueira, Zumbi e Cordeiro fazem divisa com a Torre | CONFERE | OSM, relação 4275087 | A frase não diz que são só esses: **Santana** também faz divisa e ficou de fora (também na nota das :28-30). |
| paginas-local.ts:681 | "Distâncias medidas no OpenStreetMap em 07/12/2026" | CONFERE | refeitas hoje (ver acima) | — |

## site.ts

| arquivo:linha | afirmação | resultado | fonte / URL (lida 07/12/2026) | nota |
|---|---|---|---|---|
| site.ts:712,756 | Filhote "até 4 meses" (cão e gato) | DIVERGE | WSAVA 2024 ; AAHA/AAFP 2021 | A série vai até 16 semanas ou mais, e há um reforço com 26 semanas ou mais. **Correção:** "até 6 meses (série até 16 semanas e reforço por volta dos 6 meses)". |
| site.ts:715-716 | Cão: múltipla em 3 doses a partir de 6 semanas, com 21 a 30 dias entre elas | DIVERGE | WSAVA 2024 ; WSAVA América Latina 2020 (PMC7228315) | Assim, a última dose cai em 12–14 semanas. A WSAVA quer a última com **16 semanas ou mais**, e depois um reforço com 26 semanas. **Correção:** "a partir de 6 a 8 semanas, a cada 3 a 4 semanas, até 16 semanas ou mais (em geral 3 a 4 doses), com um reforço por volta dos 6 meses". |
| site.ts:718,762 | Antirrábica: dose única a partir dos 3 meses | CONFERE | WSAVA América Latina ("one dose from 12 weeks") | — |
| site.ts:720-721 | Tosse dos canis: opcional, para hotel, creche ou parque | CONFERE | WSAVA 2024 | "Parque" não aparece literalmente na fonte. |
| site.ts:728,767 | Adulto a partir de 1 ano | CONFERE | AAHA/AAFP 2021 ; WSAVA 2024 | — |
| site.ts:730,770 | Múltipla (cão e gato): "reforço anual" | DIVERGE | WSAVA 2024 ; WSAVA América Latina | O essencial viral vai até a cada 3 anos; a leptospirose (da V8/V10) é anual. Gato só de casa: a cada 3 anos ou mais. **Correção (cão):** "reforço anual da leptospirose; o das outras doenças da múltipla é definido na consulta". **Correção (gato):** "reforço conforme o risco: anual para quem sai ou convive com outros gatos; mais espaçado para o gato só de casa". |
| site.ts:731,771 | Antirrábica: reforço anual | CONFERE | Ministério da Saúde ; WSAVA América Latina | — |
| site.ts:732 | Tosse dos canis: reforço anual, quando indicada | CONFERE | bula BronchiGuard (Zoetis) | — |
| site.ts:737,776 | Idoso "a partir de 7 anos" | DIVERGE | AAHA 2019 ; AAHA/AAFP 2021 | Gato idoso a partir de 10 anos; cão, conforme o porte. **Correção:** "Idoso: gato a partir de 10 anos; cão conforme o porte". |
| site.ts:740,779 | Idoso: múltipla e antirrábica anual, "como no adulto" | DIVERGE | WSAVA 2024 | Antirrábica anual confere; a múltipla pode ser espaçada. **Correção:** "Antirrábica anual; múltipla no intervalo que a veterinária definir". |
| site.ts:759-760 | Gato: múltipla felina em 2 a 3 doses a partir de 8 semanas, com 21 a 30 dias entre elas | DIVERGE | WSAVA 2024 ; WSAVA América Latina | Começa com 6 a 8 semanas e vai até 16 semanas ou mais, com reforço com 26 semanas. **Correção:** "a partir de 6 a 8 semanas, a cada 3 a 4 semanas, até 16 semanas ou mais (em geral 3 doses), com um reforço por volta dos 6 meses". |
| site.ts:782 | Gato idoso: avaliação de rim e tireoide entra nessa idade | CONFERE | AAHA/AAFP 2021 | — |
| site.ts:982 | Orientação "com base nas diretrizes da AAHA e da AVMA" | CONFERE | https://www.aaha.org/resources/preventive-healthcare-for-pets/ (403; Wayback 04/07/2025) | — |
| site.ts:990 | Verminose é muito comum no filhote | CONFERE | AAHA Canine Life Stage 2019 | — |
| site.ts:1000 | Adulto: consulta de rotina uma vez por ano, no mínimo | CONFERE | página AAHA/AVMA (Wayback) | — |
| site.ts:1001 | De 70% a 80% dos cães e gatos têm sinal de doença dentária aos 3 anos | CONFERE | página AAHA/AVMA (Wayback) | Diz "70%–80% of dogs and cats have signs of dental disease". |
| site.ts:1002 | Hemograma e bioquímico "geralmente uma vez por ano" no adulto de 1 a 6 anos | DIVERGE | AAHA Canine Life Stage 2019, Tabela 4 | No adulto jovem, é exame de linha de base; anual a partir do adulto maduro. **Correção:** "No adulto jovem, um primeiro hemograma e bioquímico servem de linha de base; a partir da meia-idade, o exame passa a ser anual." |
| site.ts:1003 | Escovação começada cedo: filhote aceita, adulto resiste | SEM FONTE | — | Não foi conferida à parte. |
| site.ts:1007-1011 | "A partir de 7 anos, a cada 6 meses": consulta semestral | DIVERGE | AAHA 2019 ; AAHA/AAFP 2021 | Mesma correção da paginas.ts:1147. |
| site.ts:1011 | Nessa fase "a doença avança rápido entre uma visita e outra" | SEM FONTE | página AAHA/AVMA | A fonte diz que o tempo "seems to speed up" no idoso, não que a doença avança rápido. **Correção:** "Nessa fase o corpo envelhece mais depressa, e um ano faz mais diferença." |
| site.ts:1012 | 7 anos ou mais: hemograma, bioquímico e urinálise duas vezes por ano | DIVERGE | AAHA 2019, Tabela 4 | Para o idoso, a AAHA diz a cada 6 a 12 meses. **Correção:** "Hemograma, bioquímico e urinálise a cada 6 a 12 meses no idoso." |
| site.ts:1013 | Gato a partir dos **8** anos: dosagem de T4 | DIVERGE | AAHA/AAFP 2021 ; Merck, Hyperthyroidism ("over the age of 7") | **Correção:** "Gato a partir dos 7 anos ganha também a dosagem de T4…" (o comentário de 15/09, que passou de 7 para 8, deve ser desfeito). |
| site.ts:1022-1025 | Sinais de alerta (sede, peso, cansaço, tosse, mau hálito) | CONFERE | Cornell CKD ; Merck heart failure ; AVMA dental | — |
| site.ts:875 | Datas de feriado nacional: 02/11, 15/11, 20/11, 25/12/2026 e 01/01/2027 | CONFERE | https://brasilapi.com.br/api/feriados/v1/2026 ; Lei 14.759/2023 (https://www12.senado.leg.br/noticias/materias/2023/12/22/dia-da-consciencia-negra-se-torna-feriado-nacional) | A lista acaba em 01/01/2027; o Carnaval de 2027 (08 e 09/02) ainda não está nela. É manutenção, não erro. |

## documentos.ts

| arquivo:linha | afirmação | resultado | fonte / URL (lida 07/12/2026) | nota |
|---|---|---|---|---|
| documentos.ts:65 | A clínica é a controladora, nos termos da LGPD (Lei 13.709/2018) | CONFERE | https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm (art. 5º, VI) | — |
| documentos.ts:72 | "O Google guarda os números por até 14 meses" | DIVERGE | https://support.google.com/analytics/answer/7667196?hl=pt-BR | 14 meses é o **máximo configurável** para dado de usuário e de evento; o **padrão é 2 meses**. Os relatórios somados não seguem esse prazo. **Correção:** "o Google guarda os dados detalhados por até 14 meses (prazo configurado na conta da clínica)". Antes, conferir na propriedade do GA4 se está em 14 meses. |
| documentos.ts:110 | Prontuário guardado por pelo menos 5 anos depois do último atendimento (Res. CFMV 1.321/2020, art. 9º) | CONFERE | https://www.legisweb.com.br/legislacao/?id=480427 | Art. 9º §3º: "O prontuário deve ser arquivado por pelo menos 5 anos após a data do último atendimento". Os §§1º e 2º foram alterados pela Res. 1.653/2025; o §3º, não. |
| documentos.ts:123 | Os direitos da LGPD, "a qualquer momento" | CONFERE | Lei 13.709/2018, art. 18 (caput e incisos I a IX) | — |
| documentos.ts:129 | Resposta em até 15 dias | CONFERE | Lei 13.709/2018, art. 19, II | O prazo legal de 15 dias é para confirmar e dar acesso. Para os outros pedidos é compromisso da clínica, o que é aceitável. |
| documentos.ts:130 | Dá para procurar a ANPD | CONFERE | Lei 13.709/2018, art. 18, §1º | — |

**medicao.ts:** só tem o texto do aviso de cookies, que descreve como o próprio site funciona. Não há fato externo.

---

## Depende da clínica

Fora do escopo desta conferência: é fato da operação da clínica e precisa do OK dela. Onde deu para conferir de fora, a nota diz o que foi achado.

| arquivo:linha | afirmação | observação |
|---|---|---|
| site.ts:78,203,226-230,484,535,905 ; paginas.ts:1367,1373,1388,1391,1425 | "Mais de 20 anos na Torre" | ⚠️ O CNPJ 15.786.546/0001-97 abriu em **22/06/2012** (Receita, via BrasilAPI), o que dá 14 anos. Se os 20 anos são da Dra. Carol no endereço, ou antes do CNPJ atual, a clínica precisa confirmar por escrito. |
| site.ts:66-67 | Razão social Caroline Pet Shop Ltda e CNPJ | Confere na Receita: ATIVA, Rua Araguatins 63, Torre, CEP 50710-060. |
| site.ts:213-217 | Nota 4,8 com mais de 140 avaliações | Conferir no Perfil do Google antes de publicar. |
| site.ts:858-868,1034-1038 ; paginas-local.ts:123,673,696,707 ; paginas-servicos.ts:426,484,493 | Horário: seg a sex 9h–19h, sáb 8h–16h, domingo fechado | Confirmado pela clínica em 01/10/2026. |
| site.ts:875 | A clínica fecha nos feriados nacionais | Confirmado em 28/10/2026 (as datas conferem). |
| paginas-servicos.ts:754,800,821-831 ; paginas-local.ts:104 ; site.ts:825 ; documentos.ts:174 ; paginas.ts:1669-1690 | Urgência até 18h (sábado até 16h), estabiliza e encaminha a hospital 24h | Confirmado em 29/09/2026. |
| paginas.ts:946-973 ; paginas-servicos.ts:231,268,846 ; site.ts:920 | Internação só de dia, sem UTI | Confirmado em 29/09/2026. |
| paginas.ts:1373,1388,1409,1414 ; site.ts:488,535-578 ; paginas-servicos.ts:978,1008 | Equipe e CRMVs (Dra. Carol 3053, Dra. Isa 6871, Dra. Adriana 7763), Camila e Lucas | Confirmados pela clínica. Os CRMVs não foram conferidos no cadastro do CRMV-PE. |
| paginas.ts:212-214,300,317,1414 ; site.ts:242-246,317 | Cinco especialidades atendendo na clínica (especialistas volantes) | Confirmado em 29/09/2026. |
| paginas.ts:1018,1102,1107 ; paginas-exames.ts:30,133,161,231,258 | Raio-x, ultrassom e eletro feitos na clínica, com hora marcada | Confirmado em 29/09/2026. Os aparelhos vêm com os médicos volantes. |
| paginas-servicos.ts:528,574 ; site.ts:382 | Coleta laboratorial na clínica | — |
| paginas-servicos.ts:34,48 | Vacinas aplicadas: polivalente, antirrábica, gripe, giárdia e ProHeart | Lista de 01/10/2026. Sobre a giárdia, ver a DIVERGE da :71. |
| paginas.ts:857-895 ; site.ts:290 ; paginas-servicos.ts:173,868 | Cirurgia geral, castração, odontológica e ortopédica | O catálogo é de 11/09/2026, mas os itens de cada área continuam com VALIDAR no código. |
| paginas.ts:1249,1264 ; site.ts:605,844 ; paginas-local.ts:516,558,588 ; paginas-servicos.ts:506 | Credenciada a cinco planos | A rede pública das operadoras mostra a clínica em **PetHealth, Petlove, CARE e Pet Top** (Rua Araguatins 63). A rede da **Plamev não foi conferida**. |
| site.ts:836 ; paginas-local.ts:184,371,466,613,663 | Estacionamento em frente, reservado para clientes | — |
| paginas.ts:1456,1485 ; paginas-local.ts:128,289 | Banho e tosa com o Lucas; a veterinária vê no mesmo dia | — |
| paginas.ts:1093 ; paginas-servicos.ts:613 | Exame com pedido de outro veterinário | Continua com VALIDAR no código. |
| paginas-servicos.ts:586 | Exame de sangue "sempre" antes de anestesia | Se for regra da clínica, pode ficar como regra dela (a AAHA deixa caso a caso). |
| documentos.ts:72-73,79-80,111 | Cookies do GA4 só com aceite, contagem sem cookie, conversas apagadas em 12 meses | É o funcionamento do site e a política da clínica. Conferir se o prazo de retenção do GA4 está em 14 meses. |
| site.ts:19,38-47 | WhatsApp, telefone fixo, e-mail, Instagram, endereço | — |
| site.ts:197 | Lema da parede | Tirado da foto da parede. |
| site.ts:428-456,622-634 | Depoimentos do Google transcritos | Falta o OK de quem aparece com nome e foto (pendência já anotada no código). |
