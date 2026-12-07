# Geogrid do mês zero (3.22) · Clínica Pet Caroline Keffer · 07/12/2026

Foto do mapa em grade: em cada ponto de uma grade em volta da clínica, o Google Maps é aberto
centrado naquele ponto e se anota em que posição a Keffer aparece. O **6.10 repete exatamente
esta configuração** (mesmo script, mesmos pontos, mesmo zoom, mesmas buscas, mesmo aparelho,
de preferência numa segunda-feira à tarde com a clínica aberta), para a comparação valer.

## Como foi tirada

| Item | Valor |
|---|---|
| Dia | segunda-feira, 07/12/2026 (clínica aberta: seg–sex 9h–19h) |
| Hora | início **14:09:01**, fim **15:03:31** (horário de Recife); 1 ponto refeito às 15:12:35 (ver Problemas) |
| Centro | alfinete do Perfil **-8.04107, -34.90832** (Rua Araguatins 63, Torre), conferido em 03/11 (`../concorrentes-mapa-2026-11-03.md`) e de novo hoje pelo CID (o Maps devolve -8.0410669, -34.908317) |
| Grade | **5 × 5 = 25 pontos**, **1 km** entre eles (4 km de lado, de -8.0231 a -8.05904 e de -34.92646 a -34.89018: a Torre e os bairros vizinhos de onde vêm os clientes) |
| Zoom | **16** (ver abaixo por que não 14) |
| Aparelho | **computador**, janela 1366 × 900, Chrome (Playwright headless, `channel: 'chrome'`) **sem login**, idioma pt-BR, fuso America/Recife, localização do navegador = o ponto; contexto novo (sem cookie) a cada carga |
| Buscas | **"veterinário"**, **"clínica veterinária"**, **"pet shop"**, **"clínica de exóticos"** |
| Identificação da Keffer | nome contém "Caroline Keffer" ou link com o CID 6250309149219830390 (hex `0x56bd8f0e3f9f3a76`) |
| Contagem | posição 1–20 entre os resultados **orgânicos** da lista (os "Patrocinado" ficam fora e vão anotados à parte); **21 = ausente** do top 20 |
| Ritmo | uma carga por vez, pausa de 15–30 s entre cargas, sem captcha nem "tráfego incomum" |

URL de cada carga: `https://www.google.com/maps/search/<busca>/@<lat>,<lng>,16z?hl=pt-BR`.
Ponto [linha, coluna]: linha 0 = norte, coluna 0 = oeste, [2,2] = alfinete.

### Por que essas buscas

Tiradas de Desempenho → Pesquisas do Perfil (lidas em 20/11, `../../ESTUDO-DE-DEMANDA.md` §11)
cruzadas com o estudo de demanda (§4 e §7), sempre genéricas, nunca o nome da clínica:

- **"clínica veterinária"**: a genérica que mais aparece nas Pesquisas ("clinica veterinaria",
  "… na torre recife", "… recife", "… perto de mim"; sem o bairro, a cidade e o "perto de mim",
  porque a grade já põe a pessoa no lugar).
- **"veterinário"**: a categoria principal do Perfil e o jeito que o tutor digita (estudo §4).
- **"pet shop"**: está nas Pesquisas ("pet shop", "pet", "pets", "farmacia"); o estudo marca loja/pet shop como candidata, se a clínica confirmar que vende.
- **"clínica de exóticos"**: está nas Pesquisas; exóticos e pássaros constam no Perfil (Dr. Rivaldo Júnior), mas ainda não têm página no site (estudo §7).

### Por que zoom 16 e não 14

No Maps do computador a lista depende da área que aparece na tela. Com 1366 px de largura, o
zoom 14 mostra uns 13 × 8,5 km (quase o Recife todo) em volta de cada ponto: com pontos a 1 km
um do outro, os 25 pontos veriam praticamente o mesmo mapa e a grade mediria a cidade, não a
vizinhança. A Conex usou zoom 14 com pontos a **4 km**; aqui os pontos estão a **1 km** (4 vezes
mais perto), e cada nível de zoom divide a área por 2 de cada lado, então a mesma proporção dá
**zoom 16** (cerca de 3,2 × 2,1 km por ponto, o bairro e os vizinhos).

Teste no alfinete, busca "veterinário", antes da grade (arquivos em `testes-zoom/`):

| Zoom | Posição da Keffer no alfinete |
|---|---|
| 14 | fora do top 20 |
| 15 | fora do top 20 |
| 16 | 16ª |
| 17 | 3ª (bate com a conferência de 03/11, que foi com zoom 17 e conta logada) |

**O número muda muito com o zoom**: por isso o 6.10 tem que usar zoom 16. Não dá para comparar
esta grade com a posição de 03/11 (outra janela de mapa, conta logada, um ponto só).

## Resultado (as 3 métricas da régua)

| Busca | Keffer no top 3 | Posição média (ausente = 21) | Pontos em que aparece (top 20) |
|---|---|---|---|
| veterinário | **0%** (0/25) | **20,0** | **4/25** |
| clínica veterinária | **0%** (0/25) | **19,4** | **8/25** |
| pet shop | **0%** (0/25) | **21,0** | **0/25** |
| clínica de exóticos | **0%** (0/25) | **15,8** | **10/25** |

Leitura curta: no mapa do computador, sem login e na escala do bairro, a Keffer só aparece no
miolo da grade (o alfinete e os pontos a 1 km dele) e nunca no top 3. Onde ela vai melhor é em
"clínica de exóticos" (4ª a 8ª em volta do alfinete). Em "pet shop" ela não aparece em nenhum ponto.

## Grades por busca (5 × 5)

### Grade: "veterinário"

- Keffer no top 3: **0/25 pontos (0%)**
- Posição média em todos os pontos (ausente = 21): **20,0**
- Pontos em que ela aparece (top 20): **4/25**
- Pontos com anúncio na lista (fora da contagem): 8

```
        oeste ←       → leste
norte    ·   ·   ·   ·   ·
         ·   ·   ·  19   ·
         ·  14  16  11   ·
         ·   ·   ·   ·   ·
sul      ·   ·   ·   ·   ·
```
`·` = fora do top 20 · `x` = ponto falhou · centro [2,2] = alfinete

Quem mais aparece no top 3 (pontos de 25):

- Centro veterinário Dr. Dupet: 18
- Villa Pet: 6
- OhPet! Centro Veterinário 24h - Graças: 6
- Veterinarii Recife: 5
- Clínica Real Pet: 4
- Hospital Veterinário Harmonia - HVH - Unidade Casa Forte: 3

### Grade: "clínica veterinária"

- Keffer no top 3: **0/25 pontos (0%)**
- Posição média em todos os pontos (ausente = 21): **19,4**
- Pontos em que ela aparece (top 20): **8/25**
- Pontos com anúncio na lista (fora da contagem): 11

```
        oeste ←       → leste
norte    ·   ·   ·   ·   ·
         ·  20   ·  17   ·
         ·  11  13  10   ·
         ·  19  18  19   ·
sul      ·   ·   ·   ·   ·
```
`·` = fora do top 20 · `x` = ponto falhou · centro [2,2] = alfinete

Quem mais aparece no top 3 (pontos de 25):

- Centro veterinário Dr. Dupet: 12
- Clínica Real Pet: 6
- OhPet! Centro Veterinário 24h - Graças: 6
- Villa Pet: 5
- Veterinarii Recife: 5
- Clínica Veterinária Arionaldo de Sá: 4

### Grade: "pet shop"

- Keffer no top 3: **0/25 pontos (0%)**
- Posição média em todos os pontos (ausente = 21): **21,0**
- Pontos em que ela aparece (top 20): **0/25**
- Pontos com anúncio na lista (fora da contagem): 3

```
        oeste ←       → leste
norte    ·   ·   ·   ·   ·
         ·   ·   ·   ·   ·
         ·   ·   ·   ·   ·
         ·   ·   ·   ·   ·
sul      ·   ·   ·   ·   ·
```
`·` = fora do top 20 · `x` = ponto falhou · centro [2,2] = alfinete

Quem mais aparece no top 3 (pontos de 25):

- Petz Boa Viagem: 11
- Pet Happy Madalena: 6
- Pet Norte - Clínica veterinária: 5
- Petz Agamenon: 5
- Cia do Animal - Pet Shop e Clínica Veterinária: 4
- Entre Pêlos Pet Shop: 3

### Grade: "clínica de exóticos"

- Keffer no top 3: **0/25 pontos (0%)**
- Posição média em todos os pontos (ausente = 21): **15,8**
- Pontos em que ela aparece (top 20): **10/25**
- Pontos com anúncio na lista (fora da contagem): 0

```
        oeste ←       → leste
norte    ·   ·   ·   ·   ·
         ·   7   7   7   ·
         ·   7   7   4  20
         ·   6   8   8   ·
sul      ·   ·   ·   ·   ·
```
`·` = fora do top 20 · `x` = ponto falhou · centro [2,2] = alfinete

Quem mais aparece no top 3 (pontos de 25):

- Consultório Veterinário Ninho | Silvestres e Exóticos | Recife - PE: 13
- Chatterie - Clínica exclusiva para felinos: 11
- Consultório Veterinário Dra. Marlene Reis - Reabilitação Animal Integrativa & Especialidades: 9
- Focus Diagnóstico Veterinário Parnamirim: 8
- VetMais Hospital Veterinário 24h: 6
- EcoPet Zona Norte - Centro Veterinário: 4

## Concorrentes que mais aparecem no top 3 (as 4 buscas somadas, 100 cargas)

| Concorrente | Vezes no top 3 |
|---|---|
| Centro veterinário Dr. Dupet | 30 (18 em "veterinário", 12 em "clínica veterinária") |
| OhPet! Centro Veterinário 24h (Graças) | 14 |
| Chatterie (clínica só para gatos) | 13 (quase tudo em "clínica de exóticos") |
| Consultório Veterinário Ninho (silvestres e exóticos) | 13 (só "clínica de exóticos") |
| Villa Pet | 12 |
| Petz Boa Viagem | 11 (só "pet shop") |
| Clínica Real Pet | 10 |
| Veterinarii Recife | 10 |

Anúncios vistos na lista (fora da contagem): **Centro Veterinário Seres** (8 pontos em
"veterinário", 11 em "clínica veterinária"), **Pozzier Clínica Veterinária** (6), Hospital
Veterinário VITA24h Madalena e Caxangá (1 cada), **Tottis Pet Recife – Farmácia Veterinária** (3 em "pet shop") e
Petz Agamenon (1).

## Problemas

- **Nenhum captcha nem aviso de "tráfego incomum"** nas 100 cargas.
- **1 ponto falhou na primeira passada**: "clínica de exóticos" [4,4] (canto sudeste), às 15:03,
  porque o Mac ficou sem internet (`ERR_INTERNET_DISCONNECTED`). Foi refeito às 15:12:35 com
  `node grade.mjs --refazer` (mesma configuração, clínica aberta) e deu fora do top 20. O registro está em
  `refeitos` dentro do `grade.json`; os outros 99 pontos são da passada das 14:09–15:03.
- Em todas as cargas foram lidos 20 resultados orgânicos (a lista nunca acabou antes).

## Arquivos

- `grade.mjs`: o script (método copiado de `~/.mxc-build/conex-bpo/grade-mapa/grade.mjs`, sem
  mexer nele; usa o Playwright 1.63 instalado em `~/.mxc-build/conex-bpo/node_modules`).
  `node grade.mjs` faz a grade toda (cerca de 55 min); `--teste` mede só o alfinete;
  `--zoom N` só para teste; `--refazer` mede de novo os pontos que falharam.
  **No 6.10, rodar numa pasta nova** (`geogrid-AAAA-MM-DD/`, copiando o script) para não
  sobrescrever este `grade.json`.
- `grade.json`: cada ponto × busca, com posição, top 3, top 20 lido, anúncios e erro.
- `resumo.mjs`: gera as métricas e as grades a partir do `grade.json`.
- `run.log`: o registro da passada principal.
- `testes-zoom/`: os 4 testes de zoom no alfinete.
