# Procedência das imagens do site (ficha 1.105)

Levantamento de 07/12/2026 sobre o build publicado em `site/out/` (gerado em 07/12/2026).

**Como foi feito**

- Lista: todo `/images/...` citado nos HTML, CSS, JS e TXT de `site/out/`, sem `/_v/` e sem o sufixo de largura (`-96` … `-1920`), mais o card de compartilhamento (`og.jpg`) e os ícones (`icon.png`, `apple-icon.png`, `favicon.ico`).
- Origem de cada foto: casamento por correlação de pixels (busca de recorte e escala) contra os 96 arquivos de `_fontes/`, conferido a olho nas que deram dúvida. Valor 1,000 = mesmo enquadramento e mesmos pixels; 0,97–0,99 = mesmo quadro com ajuste de tom, nitidez ou ampliação.
- Metadados: varredura de EXIF, XMP, ICC e dos bytes (C2PA/JUMBF, `trainedAlgorithmicMedia`, OpenAI, Google, SynthID, Firefly etc.) em todas as publicadas e em todas as de `_fontes/`. Não há `exiftool` nem `c2patool` nesta máquina: a leitura foi com Pillow (`python3 -I`). Os WebP publicados não guardam metadado (a conversão apaga). Por isso a marca de IA foi procurada no **original** de onde cada um saiu.
- Histórico: `git log --follow` de cada arquivo, mensagens de commit, comentários em `site/content/*.ts`, `brief.md`, `_fontes/originais/clinica-2026-09/ORIGEM.md` e `_fontes/planos/ORIGEM.md`.

**Resumo**

| | Quantas |
|---|---|
| Imagens usadas pelas páginas publicadas | **66** (62 em `/images` + `og.jpg` + 3 ícones) |
| Com procedência comprovada | **61** |
| Sem procedência comprovada | **5** (2 fotos de maltês + 3 fotos de perfil das avaliações) |
| Feitas ou alteradas por IA generativa | **5** (precisam de revisão pelo item 1.47) |
| Foto de banco de imagem | **0** |

Nenhuma página usa foto de banco nem imagem gerada do zero por IA. As antigas (`veterinary_ultrasound_room` de banco, `*_alargado`, `consultorio_expandido_*`, `vet_puppy_recorte`, `caes_escovacao_documental` geradas ou expandidas por IA) saíram das páginas em 14/09 e 01/10/2026. Os arquivos ainda vão para o ar dentro de `/images/` (ver o fim do documento).

## Tabela

Pastas de origem (a data é a do arquivo em `_fontes/`, que bate com o commit e o comentário do código):

- `originais/equipe/`: fotos da equipe recebidas da clínica pelo WhatsApp em 03–04/09/2026
- `originais/fachada-2026-09/`: fachada, 09/09/2026 (comentário "FACHADA da clínica (JM, 09/09/2026)")
- `planos/`: logos dos planos, 11/09/2026
- `originais/clinica-2026-09/`: 8 fotos da clínica, 12/09/2026, com `ORIGEM.md`
- `originais/pets-atendimento-2026-09/`: atendimentos, 14/09/2026 (comentário de `pets` em `site.ts`)
- `originais/clinica-2026-10/`: balança 01/10/2026, raio-x 02/10/2026
- `originais/dra-carol-2026-10/`: Dra. Carol, 02/10/2026 ("fotos enviadas em 02/10/2026")
- `equipe/`: Dra. Adriana, 31/10/2026 (commit 9ae57a9)

### Fotos da clínica sem alteração de conteúdo (recorte, tom e compressão)

| Imagem | Origem | Prova | Observação |
|---|---|---|---|
| `clinica/consultorio-mesa.webp` | Foto da clínica, `originais/clinica-2026-09/caroline_consultorio_2.jpeg` (12/09) | correlação 1,000; ORIGEM.md; commit 68720bc | Inteira, em pé. É a original, não a versão de IA. |
| `clinica/sala-de-espera.webp` | Foto da clínica, `clinica-2026-09/caroline_recepcao2.jpeg` (12/09) | 1,000; ORIGEM.md; 68720bc | |
| `clinica/pet-na-balanca.webp` | Foto da clínica, `clinica-2026-10/pet_na_balanca.jpeg` (01/10) | 1,000; 68720bc; comentário em `paginas.ts` | |
| `clinica/raio-x-preparo.webp` | Foto da clínica, `clinica-2026-10/radiografia1.jpeg` (02/10) | 1,000; b3aa46d | Comentário: os aparelhos vêm com médicos de fora, não ficam na clínica. |
| `clinica/raio-x-posicionando.webp` | Foto da clínica, `clinica-2026-10/radiografia2.jpeg` (02/10) | 1,000; b3aa46d | |
| `consultorio_lema.webp` | Foto da clínica, `clinica-2026-09/caroline_consultorio.jpeg` (12/09) | 0,974; ORIGEM.md; e9d4a47 | Faixa horizontal ampliada de 720 para 1400 px de largura. O método da ampliação não foi registrado, e não há marca de IA no original. |
| `internamento.webp` | Foto da clínica, `clinica-2026-09/caroline_internamento.jpeg` (12/09) | 0,996; ORIGEM.md; e9d4a47 | Faixa ampliada para 1400 px, como a de cima. |
| `servico_imagem.webp` | Foto da clínica, `clinica-2026-09/caroline_consultorio3.jpeg` (12/09) | 0,999; 3ddc24f; comentário em `site.ts` | O consultório, **não** a sala de imagem; o alt não diz que é. |
| `servico_laboratorio.webp` | Foto da clínica, `clinica-2026-09/caroline_laboratorio.jpeg` (12/09) | 0,999; 3ddc24f | |
| `servico_cirurgia.webp` | Foto da clínica, `pets-atendimento-2026-09/caroline_cirurgia.jpeg` (14/09) | 0,999; 3ddc24f | |
| `servico_clinica_geral.webp` | Foto da clínica, `pets-atendimento-2026-09/caroline_com_cachorro.jpeg` (14/09) | 0,995; 3ddc24f; comentário "14/09/2026" | |
| `servico_banho_tosa.webp` | Foto da clínica, `pets-atendimento-2026-09/carol_banho_e_tosa.jpeg` (14/09) | 0,976; 3ddc24f | Ajuste de tom. |
| `servico_especialista.webp` | Foto da clínica, `pets-atendimento-2026-09/carolinepet8.jpeg` (14/09) | 0,999; 3ddc24f | Também entra no `og.jpg`. |
| `servico_especialista_celular.webp` | O mesmo `carolinepet8.jpeg`, com **140 px de parede a mais no topo** | 0,767 (o topo novo derruba a correlação); commit 249c996 | Os 140 px são a linha de parede repetida (desvio entre linhas 0,05, contra 24,5 logo abaixo): esticada, sem conteúdo inventado e sem IA. Só no celular, em /especialidades. |
| `fachada_ceu.webp` | Foto da clínica, `fachada-2026-09/fachada_ceu.jpeg` (09/09) | 0,978; e9d4a47 | Recorte de 1280 para 1251 px de altura, com ajuste de tom. Também entra no `og.jpg`. |
| `fachada_hero.webp` | Foto da clínica, `fachada-2026-09/fachada_frontal.jpeg` (09/09) | 1,000 (cópia idêntica em `prontas-sem-uso/fachada_carol_keffer.jpeg`); e9d4a47 | |
| `dra/dra-carol-lulu.webp` | Foto da clínica, `dra-carol-2026-10/keffer1.jpeg` (02/10) | 1,000; b3aa46d | Também entra no `og.jpg`. |
| `dra/dra-carol-shih-tzus.webp` | Foto da clínica, `dra-carol-2026-10/keffer2.jpeg` (02/10) | 1,000; b3aa46d | |
| `dra/dra-carol-corgi.webp` | Foto da clínica, `dra-carol-2026-10/keffer3.jpeg` (02/10) | 1,000; b3aa46d | |
| `dra/dra-carol-golden.webp` | Foto da clínica, `dra-carol-2026-10/keffer4.jpeg` (02/10) | 1,000; b3aa46d | |
| `dra/dra-carol-persa.webp` | Foto da clínica, `pets-atendimento-2026-09/carolinepet25.jpeg` (14/09) | 1,000; 02ba851; comentário "(carolinepet25)" | Também entra no `og.jpg`. |
| `equipe-caroline-keffer.webp` | Foto da clínica (de estúdio), `originais/equipe/imagem_qualidade_dra_keffer.jpeg` (04/09) | 1,000; a165cab | Recorte 4:5. Nenhuma marca de IA no arquivo, nem a estrelinha do Gemini. |
| `equipe-isa-lopes.webp` | Foto da clínica (de estúdio), `originais/equipe/dra_isa_lopes_veterinaria.jpeg` (04/09) | 0,966 (recorte de cerca de metade da largura); a165cab | O fundo branco já vem do estúdio. |

### Galeria de atendimentos (20 fotos)

Todas são fotos da clínica de `originais/pets-atendimento-2026-09/` (14/09/2026). Entraram em 3ddc24f (15/09) como `galeria/atendimento-NN` e foram renomeadas em 0015702 (31/10, `R100`, mesmos bytes). O comentário de `pets` em `site.ts` registra o tratamento: as tarjas pretas de vídeo foram tiradas, a proporção ficou entre 0,64 e 0,80, e houve ajuste de ruído, nitidez e tom. Nenhum original tem marca de IA.

| Imagem | Original | Correlação | Nome antigo |
|---|---|---|---|
| `galeria/colaboradora-beagle.webp` | `carolinepet14.jpeg` | 0,992 | atendimento-08 |
| `galeria/colaboradora-buldogue-frances.webp` | `caroline20.jpeg` | 0,995 | atendimento-01 |
| `galeria/colaboradora-cocker-spaniel.webp` | `carolinepet1.jpeg` | 0,993 | atendimento-03 (também entra no `og.jpg`) |
| `galeria/colaboradora-dachshund.webp` | `carolinepet12.jpeg` | 0,999 | atendimento-06 |
| `galeria/colaboradora-dois-buldogues-franceses.webp` | `carolinepet23.jpeg` | 1,000 | atendimento-14 |
| `galeria/colaboradora-dois-gatos-persas.webp` | `carolinepet6.jpeg` | 0,999 | atendimento-19 |
| `galeria/colaboradora-dois-gatos.webp` | `carolinepet13.jpeg` | 0,999 | atendimento-07 |
| `galeria/colaboradora-dois-shih-tzus.webp` | `carolinepet22.jpeg` | 0,986 | atendimento-13 |
| `galeria/colaboradora-filhote-de-yorkshire.webp` | `carolinepet11.jpeg` | 0,999 | atendimento-05 |
| `galeria/colaboradora-gato-maine-coon.webp` | `carolinepet21.jpeg` | 0,993 | atendimento-12 |
| `galeria/colaboradora-lulu-da-pomerania.webp` | `carolinepet24.jpeg` | 0,992 | atendimento-15 |
| `galeria/colaboradora-pug.webp` | `carolinepet3.jpeg` | 0,988 | atendimento-16 |
| `galeria/colaboradora-shih-tzu-laco-rosa.webp` | `carolinepet4.jpeg` | 1,000 | atendimento-17 |
| `galeria/colaboradora-yorkshire.webp` | `carolinepet5.jpeg` | 0,999 | atendimento-18 |
| `galeria/colaboradoras-gatos-persas.webp` | `carolinepet19.jpeg` | 0,999 | atendimento-11 |
| `galeria/dra-carol-buldogue-e-yorkshire.webp` | `carolinepet18.jpeg` | 0,999 | atendimento-10 |
| `galeria/dra-carol-quatro-caes-pequenos.webp` | `carolinepet17.jpeg` | 1,000 | atendimento-09 |
| `galeria/veterinaria-dois-dinamarqueses.webp` | `caroline_atendimento.jpeg` | 1,000 | atendimento-02 |
| `galeria/veterinario-border-collie-na-mesa.webp` | `carolinepet10.jpeg` | 0,999 | atendimento-04 |
| `galeria/veterinario-pug-de-roupinha.webp` | `carolinepet7.jpeg` | 1,000 | atendimento-20 |

### Fotos da clínica com fundo recortado por segmentação automática (não generativa)

| Imagem | Origem | Prova | Observação |
|---|---|---|---|
| `equipe-camila-amaral.webp` | Selfie da clínica, `originais/equipe/camila_amaral_gerente.jpeg` (04/09) → `camila_amaral_fundo_branco.png` (11/09) | 0,983 contra o PNG; commits 501009f, e9d4a47 | O fundo virou branco por segmentação local (`@imgly/background-removal`), sem geração. Os pixels da pessoa são os originais: diferença média de 1,7 em 255 contra o JPEG. |
| `equipe-lucas-leal.webp` | Selfie da clínica, `originais/equipe/lucas_leal_pet_groomer.jpeg` (04/09) → `lucas_leal_fundo_branco.png` (11/09) | conferida a olho (composição em tela branca quadrada, por isso sem correlação numérica); commits 501009f, e9d4a47, 4525bbe | Mesma segmentação. Pessoa igual ao original (diferença média 4,2/255), só reposicionada (4525bbe). |

### Feitas ou alteradas por IA generativa (revisão pelo item 1.47)

| Imagem | Origem | Prova | Observação |
|---|---|---|---|
| `consultorio_card.webp` | Foto da clínica `caroline_consultorio_2.jpeg` **melhorada por IA do Google**: `originais/clinica-2026-09/consultorio_melhorado_ia.jpeg` (15/09) | 1,000 contra a versão de IA (0,971 contra a original); o original de IA traz **C2PA do Google, SynthID e `trainedAlgorithmicMedia`**; comentário em `site.ts` (`semEstresse.foto`); 3ddc24f | A IA trocou letras da frase da parede ("ceração", "afeio"). O trecho foi recolocado a partir da foto original. Ampliada 1,5x (768 → 1152 px). Aparece na home ("Consulta sem estresse") e em /planos-de-saude-pet. |
| `hero_dra_keffer.webp` | Retrato da Dra. Carol com o **fundo trocado por IA** antes de chegar à MXC: `originais/foto_keffer2.jpeg` (= `WhatsApp Image 2026-09-03 at 14.32.26 (1)` e `(3)`, 04/09) | 1,000 contra `foto_keffer2`; o original tem **a estrelinha do Gemini** no canto de baixo à direita (conferido com zoom); commit 501009f: "Cortados 90px da base, onde fica a estrelinha da ferramenta de IA que trocou o fundo" (1280 → 1190 px) | A versão de fundo verde (`foto_keffer1/3`) também tem a estrelinha. O recorte só tirou a marca visível: a imagem continua alterada por IA. Aparece na seção "Quem atende é a Dra. Carol" da home e na /equipe. |
| `equipe-adriana-lyra-v2.webp` | Foto da Dra. Adriana `equipe/adriana-lyra-original.jpg` (31/10) com o **fundo trocado no ChatGPT** (`adriana-lyra-chatgpt.png`), depois branco puro (`adriana-lyra-fundo-branco.png`) | 1,000 contra o PNG de fundo branco, 0,995 contra o do ChatGPT e só 0,84 contra a original; `adriana-lyra-chatgpt.png` traz **C2PA da OpenAI/ChatGPT e `trainedAlgorithmicMedia`**; commits 9ae57a9, b2a6768, 79f6944 | O ChatGPT redesenha a imagem inteira, não só o fundo. Rosto, gato e tatuagem precisam ser conferidos pela própria Dra. Adriana. Aparece na home, na /equipe e em /consulta-veterinaria. |
| `acupuntura/dra-adriana-gato.webp` | O mesmo `equipe/adriana-lyra-chatgpt.png` (fundo cinza do ChatGPT) | 1,000 contra o PNG do ChatGPT; **C2PA da OpenAI** no PNG; 9ae57a9 | Na /acupuntura-veterinaria. |
| `acupuntura/sessao-cao.webp` | Foto da sessão `equipe/adriana-lyra-acupuntura-original.jpg` **"melhorada" no ChatGPT**: `adriana-lyra-acupuntura-chatgpt.png` | 1,000 contra o PNG do ChatGPT (0,891 contra a original); **C2PA da OpenAI e `trainedAlgorithmicMedia`** no PNG; commit 8d566e5 ("foto da acupuntura melhorada"); ficha 1.47 | **Foto clínica.** Pela ficha 1.47 vai à Dra. Adriana para aprovar. Na /acupuntura-veterinaria. |

### Logos, marcas e imagens geradas pelo próprio projeto

| Imagem | Origem | Prova | Observação |
|---|---|---|---|
| `logo-caroline-keffer.jpg` | Selo da clínica, `_fontes/originais/logo_carol_keffer.jpg` | md5 `1d71e0c2…` igual ao do `logo_carol_keffer.jpg` na raiz do projeto antigo (08/08/2026, citado em `brief.md`); commit 592caca; é o mesmo selo da placa na fachada | Quem mandou o arquivo em 08/08 não ficou registrado. A clínica reenviou o selo em 04/09 (`originais/equipe/logo_carol_keffer.jpeg`, menor). |
| `mxc-digital.png` | Logo da MXC Digital (selo "Feito por" no rodapé) | md5 `c01ae13f…` igual ao `logo.png` da raiz do repositório; commit 38cbe07 | Marca própria da MXC. |
| `planos/pethealth.webp` | Logo enviado pela clínica, `_fontes/planos/plano_pethealth.png` (11/09) | `_fontes/planos/ORIGEM.md`; e9d4a47 | Marca de terceiro (operadora). Tratamento: fundo branco tirado, margens aparadas, até 800 px. |
| `planos/care.webp` | Logo enviado pela clínica, `planos/plano_care.png` (11/09) | ORIGEM.md; e9d4a47 | Marca de terceiro. |
| `planos/petlove.webp` | Logo enviado pela clínica, `planos/plano_petlove.webp` (11/09) | ORIGEM.md; e9d4a47 | Marca de terceiro. |
| `planos/pettop.webp` | Logo enviado pela clínica, `planos/plano_pettop.png` (11/09) | ORIGEM.md; e9d4a47; 201x205 bate com o quadrado de 240 aparado, não com o `pettop.png` horizontal | Marca de terceiro. `pettop.png` e `plamev.svg`, baixados dos sites oficiais, **não** são os usados. |
| `planos/plamev.webp` | Logo enviado pela clínica, `planos/plano_plamev.webp` (11/09) | ORIGEM.md; e9d4a47 | Marca de terceiro. |
| `og.jpg` (card de compartilhamento, `?v=3`) | Montado pelo `scripts/og.mjs` (Chrome headless) | O script lê `fachada_ceu`, `logo-caroline-keffer.jpg`, `servico_especialista`, `dra-carol-lulu`, `galeria/atendimento-03` (hoje `colaboradora-cocker-spaniel`) e `dra-carol-persa`; commits 5846e65 e 842f44b (07/10); md5 igual em `public/` e `out/` | Só fotos reais da clínica, nenhuma das alteradas por IA. O `?v=3` (49a6c82) só limpa o cache. O script ainda aponta para `galeria/atendimento-03.webp`, que foi renomeado: se rodar de novo, quebra. |
| `icon.png`, `apple-icon.png` | Gerados do selo da clínica | commit 0e18843 ("Favicon e ícone de atalho gerados do selo real da clínica"); conferido a olho | O `icon.png` (512 px) tem um fio escuro na borda esquerda, sobra do recorte. É só cosmético. |
| `favicon.ico` | Gerado do selo da clínica | commit 68720bc; conferido a olho | |

## Sem procedência comprovada

| Imagem | O que se sabe | O que falta |
|---|---|---|
| `maltes-depois-do-banho.webp` (era `cao.webp`) | No repositório desde o 1º commit (592caca, 10/08/2026), sem original em `_fontes`. O EXIF diz `Software: Picasa` e foto de **04/06/2019**. A mesma assinatura (Picasa, 2019–2022) aparece em `_fontes/nao-usadas/fachada_2.webp`, que mostra a fachada antiga ("Veterinária Caroline Keffer", nº 63), e em `produtos_vet.webp`. Tudo indica que o lote é da própria clínica, baixado de uma página pública dela (o "Picasa" é típico de foto baixada do Google). | Registro de onde e quando foi baixada, e o ok da clínica. Aparece em /banho-e-tosa e /odontologia-veterinaria. |
| `maltes-na-mesa-de-exame.webp` (era `cachorro4.webp`) | Igual à de cima: 1º commit, sem original, `Picasa`, foto de **23/08/2019**. Pela mesa de inox e pelo lote, deve ser da clínica. | O mesmo. Aparece em /exames-de-imagem/eletrocardiograma-veterinario. |
| `wedja.webp` | Foto de perfil do Google de quem avaliou a clínica (`brief.md`, rodada 4; original em `_fontes/png-originais/wedja.png`, 08/08; correlação 0,956) | O endereço e a data da captura não foram guardados. **Falta a autorização escrita** para usar nome e rosto (ficha 1.49; `docs/solicitar-clinica.md`). Está no ar na home. |
| `nathalia_magalhaes.webp` | O mesmo: perfil do Google (`png-originais/nathalia_magalhaes.png`, 08/08; 0,969) | O mesmo. |
| `jamylle.webp` | O mesmo: perfil do Google (`png-originais/jamylle.png`, 08/08; 0,958) | O mesmo. |

## Fonte AAHA (`fonteAaha` em `site/content/site.ts`)

- **Endereço:** https://www.aaha.org/resources/preventive-healthcare-for-pets/
- **Consultada em 07/12/2026.** O `curl` e o WebFetch levam 403 (desafio do Cloudflare para robô). A página abriu normalmente num navegador real, sem precisar resolver nada.
- **Título:** "10 Things You Need To Know About The AAHA/AVMA Preventive Healthcare Guidelines". Publicada em 18/06/2019.
- **Confirma o que o site afirma:**
  - **Exame anual no adulto:** confirmado. A página manda levar cão ou gato ao check-up pelo menos uma vez por ano. No site: "Consulta de rotina uma vez por ano, no mínimo."
  - **Semestral no idoso:** confirmado. A página diz que cães e gatos idosos se beneficiam de exame a cada seis meses. No site: "a cada 6 meses".
  - **70–80% com doença dental aos 3 anos:** confirmado. Pelos 3 anos, entre 70% e 80% dos cães e gatos têm sinais de doença dental, com nota de rodapé para as AAHA Dental Care Guidelines de 2019 e a literatura de periodontia. O site diz "doença dentária" no texto visível e "doença periodontal" no comentário do código. As referências são de doença periodontal, então as duas formas são fiéis.
- **O que a página NÃO sustenta (e o site já trata como outra fonte):**
  - A idade de corte do idoso. A página fala em "senior" sem idade. Os **7 anos** do site ("A partir de 7 anos") não vêm dela.
  - A frequência dos exames de sangue. A página só diz que, no pet mais velho, o vet pode pedir sangue, urina, pressão, raio-x e ultrassom. "Hemograma, bioquímico e urinálise duas vezes por ano" e "T4 em gatos a partir dos 8" estão em `site.ts` como prática clínica brasileira, não como AAHA.
- **Onde o link aparece no ar:** a home (calendário preventivo) e /check-up-veterinario ("Fonte: resumo das diretrizes na AAHA").
- **Anterior:** o código diz "Conferido por busca em 29/10/2026". Esta é a primeira conferência com a página aberta.

## Arquivos em `/images` que nenhuma página usa (mas vão para o ar)

O build copia `public/` inteiro para `out/`. Nenhuma página referencia os arquivos abaixo, mas eles continuam com endereço público:

`area_medica_alargado`, `consultorio_expandido_16x11_2400px`, `dra_caroline_alargado`, `mini_canil_alargado`, `sala_espera_alargado`, `vet_puppy_recorte`, `caes_escovacao_documental` (de IA, saíram em 01/10), `veterinary_ultrasound_room` (de banco, procedência nunca registrada, saiu em 14/09), `cachorro2`, `cachorro3` (mesmo lote sem origem das fotos de maltês), `consultorio_mesa`, `laboratorio`, `hero_dra_lulu`, `fachada_keffer`, `clinica/sala-procedimentos` e um `.DS_Store`.

`clinica/fachada.webp` (a `fachada_ceu.jpeg` inteira, commit fddcf81) só aparece no pacote JS, por causa de `content/paginas-local.ts`. As páginas de bairro viraram seções de /como-chegar com 301, e nenhum HTML usa essa imagem.

Como não aparecem em nenhuma página, ficaram fora da contagem. Tirar esses arquivos de `public/images` fecha a porta de vez. Isso não foi feito aqui.
