# Revisão clínica e confirmações: lista pra Dra. Carol (11/12/2026)

Parte da MXC nos itens 1.45 (revisão por profissional), 1.12 (afirmações com `VALIDAR` no ar), 0.27 (mapa de páginas
aprovado) e 0.25 (quantos textos por mês ela revisa). Tirada do código em 11/12: 41 marcas `VALIDAR` em
`site/content/` (paginas.ts, paginas-servicos.ts, paginas-exames.ts, site.ts), agrupadas abaixo por página.
A mensagem que leva isto à clínica está em `~/Documents/mxc-projetos/quadro-1112/keffer-mensagem.md`.

Quando ela responder: cada resposta tira o `VALIDAR` da linha (ou o texto sai), e com a revisão feita entra
`revisao.por` em `content/paginas.ts` (liga o "Revisado por Dra. Caroline Keffer, CRMV-PE 3053, em DD/MM").

## Confirmações (viram texto do site)

| Página | O que o site diz hoje e precisa de confirmação |
|---|---|
| /consulta-veterinaria/ e home | dá para chegar sem hora marcada (site.ts:848, paginas-servicos.ts:494) |
| /especialidades/ | a veterinária da consulta encaminha ao especialista; a clínica marca direto com ele; exames pedidos antes |
| /especialidades/cardiologia/ e /exames-de-imagem/eletrocardiograma-veterinario/ | se faz ecocardiograma e mede pressão |
| /especialidades/dermatologia/ | quais exames de pele são feitos na clínica |
| /especialidades/nefrologia/ | se mede pressão e faz SDMA |
| /especialidades/nutricao-e-gastroenterologia/ | se formula alimentação natural |
| /cirurgia-veterinaria/, /castracao-de-caes-e-gatos/, /ortopedia-veterinaria/ | cirurgias além de castração e tártaro; jejum passado por escrito; tipo de anestesia e monitoramento |
| /odontologia-veterinaria/ | aparelho da limpeza (ultrassom odontológico) e se faz raio-x dos dentes |
| /exames-de-imagem/ (raio-x, ultrassom) | horas de jejum; se o raio-x pede sedação; aceita pedido de outro veterinário; prazo e jeito de entregar o laudo; quem fica na sala |
| /exames-laboratoriais/ e /check-up-veterinario/ | horas de jejum; prazo do resultado; aceita pedido de outro veterinário |
| /veterinario-para-gatos/ | gato pode ser examinado dentro da caixa, se preferir |
| /acupuntura-veterinaria/ (Dra. Adriana) | duração da sessão, quantas sessões, se atende em casa |
| /equipe/ | formação da Dra. Carol (faculdade e ano); uma linha sobre o que fazem Camila, Gerlane e Lucas; se dá para escolher a veterinária |
| /planos-de-saude-pet/ | o que o tutor leva no dia (carteirinha digital, documento) |
| /banho-e-tosa/ | a lista de serviços do banho e tosa; se atende gato; se tem leva e traz |

## Revisão das páginas de saúde (1.45)

Ler e dizer só o que estiver errado. Ordem sugerida (as mais procuradas primeiro):

1. https://clinicacarolinekeffer.com.br/vacinacao-de-caes-e-gatos/
2. https://clinicacarolinekeffer.com.br/castracao-de-caes-e-gatos/
3. https://clinicacarolinekeffer.com.br/consulta-veterinaria/
4. https://clinicacarolinekeffer.com.br/urgencia-veterinaria/
5. https://clinicacarolinekeffer.com.br/odontologia-veterinaria/
6. https://clinicacarolinekeffer.com.br/exames-de-imagem/ultrassom-veterinario/
7. https://clinicacarolinekeffer.com.br/exames-de-imagem/raio-x-veterinario/
8. https://clinicacarolinekeffer.com.br/exames-de-imagem/eletrocardiograma-veterinario/
9. https://clinicacarolinekeffer.com.br/exames-laboratoriais/
10. https://clinicacarolinekeffer.com.br/check-up-veterinario/
11. https://clinicacarolinekeffer.com.br/cirurgia-veterinaria/
12. https://clinicacarolinekeffer.com.br/ortopedia-veterinaria/
13. https://clinicacarolinekeffer.com.br/veterinario-para-gatos/
14. https://clinicacarolinekeffer.com.br/especialidades/cardiologia/
15. https://clinicacarolinekeffer.com.br/especialidades/dermatologia/
16. https://clinicacarolinekeffer.com.br/especialidades/nefrologia/
17. https://clinicacarolinekeffer.com.br/especialidades/pneumologia/
18. https://clinicacarolinekeffer.com.br/especialidades/nutricao-e-gastroenterologia/
19. https://clinicacarolinekeffer.com.br/acupuntura-veterinaria/ (Dra. Adriana)

## Menu do site (0.27)

Hoje o menu tem: Serviços · Planos · A clínica · Equipe · Dúvidas · Onde ficamos. Serviços abre consulta, vacinação,
castração, cirurgia, urgência, exames (sangue, raio-x, ultrassom, eletro), odontologia, ortopedia, check-up,
gatos, 5 especialidades, acupuntura e banho e tosa. Mapa completo (38 páginas + 6 de bairro) em `docs/MAPA-DE-PAGINAS.md`.
Pergunta: tirar ou incluir algum serviço?
