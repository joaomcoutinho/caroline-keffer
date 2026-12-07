# Foto do mês zero nas IAs (seo-mxc 3.08) — 07/12/2026

**Para que serve:** é o ponto de partida. No dia 30 (7.03) e a cada mês, rodar as mesmas 5 perguntas do mesmo
jeito e comparar com esta foto.

## Como foi feito

- **Data:** 07/12/2026, à tarde. **Cidade:** Recife (sem VPN; IP de Recife).
- **Perguntas:** as 5 de [`perguntas.txt`](perguntas.txt), sempre com "na Torre, em Recife" escrito.
- **Rodadas:** 3 por pergunta e por IA. Cada rodada começa numa conversa nova.
- **Navegador:** o navegador do app, sem conta logada (janela "anônima"). Assim o histórico de ninguém pesa.
- **Como classificar cada rodada:**
  - **citado com link:** a clínica aparece e a resposta liga ao site ou ao Perfil. Conta o card do Perfil
    com botão "Site" no Google, e a fonte com o domínio ou o título do site no Gemini.
  - **mencionado:** aparece pelo nome, mas sem ligar ao site.
  - **ausente:** não aparece.
- **Cada rodada:** linha a linha em [`respostas.tsv`](respostas.tsv), com a posição e o trecho.

## Resultado

| IA | Rodadas | Citado com link | Mencionado | Ausente |
|---|---|---|---|---|
| ChatGPT (sem conta) | 15 | 13 | 2 | 0 |
| Google Modo IA | 15 | 12 | 3 | 0 |
| Gemini (sem conta) | 15 | 4 | 7 | 4 |
| Perplexity | 2 (parcial) | 0 | 0 | 2 |
| Copilot | não rodado | — | — | — |
| Meta AI | não rodado | — | — | — |
| Pergunte ao Maps | não rodado | — | — | — |

**Total das 3 IAs completas:** apareceu em 41 de 45 rodadas, e em 29 delas com link.

### Por pergunta

| Pergunta | ChatGPT | Google Modo IA | Gemini |
|---|---|---|---|
| 1. Clínica que indica na Torre | 3/3 | 3/3 (1º em 1, 2º em 2) | 3/3 (2º) |
| 2. Levar o gato | 3/3 | 3/3 | **0/3** |
| 3. Aceita Petlove | 3/3 | 3/3 | 3/3 |
| 4. Limpeza de tártaro | 3/3 | 3/3 (1º) | 2/3 (1º) |
| 5. Banho e tosa com veterinário | 3/3 | 3/3 (2º) | 3/3 (1º) |

## O que a foto mostra

1. **O ponto fraco é "gato" no Gemini.** Nas 3 rodadas da pergunta 2 ele lista outras clínicas e não a
   Keffer. O site já tem página de gatos; o que falta é sinal de fora (Perfil, avaliações que falem
   de gato, diretórios). Conferir de novo no dia 30.
2. **O concorrente principal nas IAs é a Pet Villa (Rua Padre Anchieta, 186).** Ela vem em 1º no
   Google Modo IA em 7 de 15 rodadas, e o site dela aparece como fonte, também no Gemini, onde a
   Keffer está em 1º. O site da Keffer quase nunca vira a fonte mostrada: a ligação vem pelo card
   do Perfil. Ser a fonte é o que as páginas de serviço e as perguntas frequentes buscam.
3. **Informação velha de diretório chega às IAs.** O Gemini mostrou "seg. a sex., 8h30 às 18h" em
   2 rodadas; o certo é 9h às 19h. Isso vem dos diretórios com horário errado da
   [varredura externa](../seo-local/varredura-externa-2026-12-07.md). Corrigir lá (4.10/4.33) é o
   que corrige aqui.
4. **Convênios aparecem.** Google e Gemini citam Petlove, Plamev e Pet Top. A Plamev ainda não foi
   confirmada pela clínica (item 9 da mensagem à Dra. Carol).
5. **O que as IAs dizem bate com o site:** odontologia com anestesia, raio-x e ultrassom (com médico
   volante, confirmado pela clínica em 29/09), "mais de 20 anos", telefones e WhatsApp certos.

## O que não deu para rodar e por quê

- **Perplexity:** a conta do JM está sem buscas grátis, e sem conta ele libera 1 pergunta e depois
  pede cadastro. Rodado só 1 de cada. Contornar esse limite não é permitido.
- **Copilot:** pede login.
- **Meta AI:** pede data de nascimento e aceite dos termos antes de responder. Só o JM aceita.
- **Pergunte ao Maps (Gemini no Maps):** só no app do celular.

No dia 30, se o JM quiser cobrir esses, ele roda logado (ou libera o aceite) e anota no mesmo formato.
