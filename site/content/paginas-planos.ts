/**
 * UMA PÁGINA POR PLANO DE SAÚDE PET (01/10/2026, JM decidiu pelas cinco).
 *
 * Para não virar cinco cópias trocando o nome, cada página traz o que é
 * PRÓPRIO daquele plano: quem é, como o tutor se identifica na clínica
 * (app, carteirinha, token, ID), e os níveis de plano como a operadora
 * publica. Tudo lido nos sites oficiais em 01/10/2026 (fontes ao lado).
 *
 * Regra: carência e cobertura são do CONTRATO de cada tutor, então a página
 * nunca promete prazo nem procedimento coberto — manda confirmar.
 * Os prazos publicados mudam e variam por plano; por isso ficam fora da copy.
 */

import type { Pagina, Bloco, Pergunta } from "@/content/paginas";

const PENDENTE = { por: null, data: "2026-10-01" } as const;
const paiPlanos = [{ rotulo: "Planos de saúde pet", caminho: "/planos-de-saude-pet" }] as const;

/* Peças que se repetem de verdade (o fluxo da clínica é o mesmo para os
   cinco). O que muda por plano vem antes delas. */
const chamadaSemPlano: Bloco = {
  tipo: "chamada",
  titulo: "Ainda não tem plano?",
  texto:
    "A clínica atende particular também. Conte o caso no WhatsApp que a gente passa o valor antes de você vir.",
  icone: "wallet",
  rotuloBotao: "Pedir o valor",
  mensagem: "Olá! Vim pelo site. Não tenho plano de saúde pet e queria saber o valor do atendimento.",
};

/* 07/12/2026 (conferência de fatos): só a CARE e a Petlove mostram os prazos no
   app. PetHealth e Plamev mostram na cobertura do plano, no site; o Pet Top não
   tem app e a tabela dele é igual nos quatro planos (resposta própria). */
function perguntaCarencia(plano: string, ondeVer = `no app do ${plano}`, resposta?: string): Pergunta {
  return {
    pergunta: `O ${plano} tem carência?`,
    resposta:
      resposta ??
      `Tem, e ela muda conforme o nível do plano e o procedimento. Os prazos do seu contrato aparecem ${ondeVer}, e a gente confirma se o atendimento já está liberado antes de marcar.`,
  };
}

function perguntaCobertura(plano: string): Pergunta {
  return {
    pergunta: `O ${plano} cobre cirurgia e exame de imagem?`,
    resposta: `Depende do nível do plano que você contratou. Mande o nome do plano e o número da carteirinha no WhatsApp que a gente confirma o que está coberto, antes de agendar.`,
  };
}

/* ------------------------------------------------------------------ */

export const pethealth: Pagina = {
  caminho: "/planos-de-saude-pet/pethealth",
  rotulo: "PetHealth",
  pais: paiPlanos,
  seo: {
    titulo: "Clínica credenciada PetHealth na Torre, Recife | Caroline Keffer",
    descricao:
      "A Clínica Veterinária Caroline Keffer é credenciada Plano Pet Health na Torre, Recife. Veja como usar a carteirinha e o token do app e confirme a cobertura pelo WhatsApp.",
  },
  topo: {
    sobretitulo: "Planos de saúde pet · PetHealth",
    h1: "Clínica credenciada PetHealth na Torre, em Recife.",
    lead:
      "Sim, a clínica atende pelo Plano Pet Health. No dia, você apresenta a carteirinha digital do app, e o procedimento é autorizado pelo token de segurança que aparece no próprio aplicativo. A cobertura depende do plano que você contratou, e a gente confirma antes.",
    foto: {
      src: "/images/clinica/consultorio-mesa.webp",
      alt: "Consultório da clínica com a mesa de atendimento e o selo da Dra. Caroline Keffer",
      posicao: "50% 50%",
      posicaoCelular: "50% 55%",
    },
    mensagemWhatsapp: "Olá! Vim pela página do PetHealth no site. Tenho o plano e queria confirmar a cobertura.",
  },
  servico: { nome: "Atendimento veterinário pelo Plano Pet Health", tipo: "Clínica veterinária credenciada" },
  blocos: [
    {
      tipo: "passos",
      titulo: "Como usar o PetHealth aqui.",
      // Fonte: planopethealth.com.br e app "Plano Pet Health", relidos em 07/12/2026.
      fontes: [
        { rotulo: "app Plano Pet Health na App Store", url: "https://apps.apple.com/br/app/plano-pet-health/id6757392006", lida: "07/12/2026" },
      ],
      itens: [
        { titulo: "Confirme pelo WhatsApp", texto: "Nome do plano e número da carteirinha: a gente diz o que está coberto." },
        { titulo: "Carteirinha no app", texto: "No dia, apresente a carteirinha digital do app Plano Pet Health." },
        {
          titulo: "Token de segurança",
          texto: "O procedimento é autorizado pelo token que aparece no app, na hora do atendimento.",
        },
        { titulo: "Sem surpresa no caixa", texto: "O que não estiver coberto é avisado antes, com o valor." },
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Os planos PetHealth em Recife.",
      /* 07/12/2026: a PetHealth tirou o Pet Max e o Pet Basic de Recife. A lista
         muda: a página não lista todos, aponta os dois que se reconhecem pelo nome
         e manda conferir pelo WhatsApp. */
      intro: "O PetHealth vende vários planos em Recife, e a lista muda: em dezembro de 2026 eram Pet Slim, Pet Puppy, Pet Comfort, Pet Exclusive, Pet Cat, Pet Family, Pet Business e Pet Style (este de banho e tosa). Na dúvida, mande o nome do seu que a gente confere.",
      colunas: 2,
      fontes: [
        { rotulo: "planos do PetHealth (busca por Recife)", url: "https://planopethealth.com.br/planos", lida: "07/12/2026" },
        { rotulo: "plano Pet Cat em Recife", url: "https://planopethealth.com.br/recife-pernambuco/plano/plano-pet-cat", lida: "07/12/2026" },
        { rotulo: "plano Pet Family em Recife", url: "https://planopethealth.com.br/recife-pernambuco/plano/plano-pet-family", lida: "07/12/2026" },
      ],
      itens: [
        { titulo: "Pet Cat", texto: "Plano criado só para gatos.", icone: "cat" },
        { titulo: "Pet Family", texto: "Um plano só para 3 a 5 pets do mesmo tutor.", icone: "paw" },
      ],
    },
    chamadaSemPlano,
  ],
  faq: {
    titulo: "Dúvidas sobre o PetHealth.",
    resposta:
      "A clínica é credenciada Plano Pet Health, na Torre, e no dia do atendimento você leva o app com a carteirinha digital e o token.",
    itens: [
      {
        pergunta: "A Clínica Veterinária Caroline Keffer aceita PetHealth?",
        resposta:
          "Sim. A clínica é credenciada Plano Pet Health e aparece na rede de Recife, na Rua Araguatins, 63, na Torre.",
      },
      {
        pergunta: "O que levar no dia do atendimento?",
        resposta:
          "O celular com o app Plano Pet Health: é nele que estão a carteirinha digital e o token que autoriza o procedimento.",
      },
      perguntaCarencia("PetHealth", "na tabela de cobertura do seu plano, no site do PetHealth"),
      perguntaCobertura("PetHealth"),
    ],
  },
  relacionados: ["planos", "consulta", "check-up"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */

export const care: Pagina = {
  caminho: "/planos-de-saude-pet/care",
  rotulo: "CARE",
  pais: paiPlanos,
  seo: {
    titulo: "Clínica credenciada CARE Saúde Animal na Torre, Recife | Caroline Keffer", // 19/11: = H1 (1.03, 6.03)
    descricao:
      "A Clínica Veterinária Caroline Keffer é credenciada CARE Saúde Animal na Torre, Recife. Veja como usar o cartão virtual do app e confirme a cobertura pelo WhatsApp.",
  },
  topo: {
    sobretitulo: "Planos de saúde pet · CARE",
    h1: "Clínica credenciada CARE Saúde Animal na Torre, em Recife.",
    lead:
      "Sim, a clínica atende pelo CARE Saúde Animal, o plano de saúde pet daqui de Recife. No dia, você apresenta o cartão virtual do app CARE, e a cobertura depende do nível de plano que você contratou. A gente confirma antes de marcar.",
    foto: {
      src: "/images/clinica/consultorio-mesa.webp",
      alt: "Consultório da clínica com a mesa de atendimento e o selo da Dra. Caroline Keffer",
      posicao: "50% 50%",
      posicaoCelular: "50% 55%",
    },
    mensagemWhatsapp: "Olá! Vim pela página do CARE no site. Tenho o plano e queria confirmar a cobertura.",
  },
  servico: { nome: "Atendimento veterinário pelo CARE Saúde Animal", tipo: "Clínica veterinária credenciada" },
  blocos: [
    {
      tipo: "passos",
      titulo: "Como usar o CARE aqui.",
      // Fonte: caresaudeanimal.com.br e app CARE, relidos em 07/12/2026.
      fontes: [
        { rotulo: "app CARE na App Store", url: "https://apps.apple.com/br/app/id6746734717", lida: "07/12/2026" },
      ],
      itens: [
        { titulo: "Confirme pelo WhatsApp", texto: "Nome do plano e número do cartão: a gente diz o que está coberto." },
        { titulo: "Cartão virtual no app", texto: "No dia, apresente o cartão virtual do app CARE." },
        {
          titulo: "Carência no app",
          texto: "Os prazos de carência do seu plano também estão no app, junto com o prontuário do pet.",
        },
        { titulo: "Sem surpresa no caixa", texto: "O que não estiver coberto é avisado antes, com o valor." },
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Os níveis do plano CARE.",
      fontes: [{ rotulo: "níveis no site da CARE", url: "https://caresaudeanimal.com.br/", lida: "07/12/2026" }],
      intro: "Cada nível inclui tudo do anterior. Na dúvida, mande o nome do seu que a gente confere.",
      colunas: 3,
      itens: [
        { titulo: "Fast", texto: "Telemedicina 24h e vacinas básicas.", icone: "syringe" },
        { titulo: "Clássico", texto: "Soma urgência, consultas e exames de laboratório.", icone: "stethoscope" },
        { titulo: "Plus", texto: "Soma internação e cirurgias.", icone: "firstAid" },
        { titulo: "Premium", texto: "Soma exames de imagem avançados, odontologia e fisioterapia.", icone: "scan" },
        { titulo: "Max", texto: "O mais completo da CARE.", icone: "shield" },
      ],
    },
    chamadaSemPlano,
  ],
  faq: {
    titulo: "Dúvidas sobre o CARE.",
    resposta:
      "A clínica é credenciada CARE Saúde Animal, na Torre, e os planos CARE não têm coparticipação.",
    itens: [
      {
        pergunta: "A Clínica Veterinária Caroline Keffer aceita o plano CARE?",
        resposta: "Sim, a clínica é credenciada CARE Saúde Animal, na Torre.",
      },
      {
        pergunta: "O CARE tem coparticipação?",
        resposta:
          "Não. Nos planos CARE não tem coparticipação. O que o seu nível cobre, a gente confirma antes.",
      },
      perguntaCarencia("CARE"),
      perguntaCobertura("CARE"),
    ],
  },
  relacionados: ["planos", "urgencia", "cirurgia"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */

export const petloveSaude: Pagina = {
  caminho: "/planos-de-saude-pet/petlove-saude",
  rotulo: "Petlove Saúde",
  pais: paiPlanos,
  seo: {
    // 19/11/2026 (seo-mxc 6.03): título igual ao H1 (1.03), como na Pet Top ("petlove recife":
    // 12 aparições, posição 8,4, nenhum clique de 08/10 a 19/11).
    titulo: "Clínica credenciada Petlove Saúde na Torre, Recife | Caroline Keffer",
    descricao:
      "A Clínica Veterinária Caroline Keffer é credenciada Petlove Saúde na Torre, Recife. Veja como usar o plano na clínica e confirme a cobertura pelo WhatsApp.",
  },
  topo: {
    sobretitulo: "Planos de saúde pet · Petlove Saúde",
    h1: "Clínica credenciada Petlove Saúde na Torre, em Recife.",
    lead:
      "Sim, a clínica atende pelo plano Petlove Saúde e aparece na rede credenciada da Petlove em Recife. No app Petlove você vê as carências e os limites do seu plano, e a gente confirma a cobertura antes do atendimento.",
    foto: {
      src: "/images/clinica/consultorio-mesa.webp",
      alt: "Consultório da clínica com a mesa de atendimento e o selo da Dra. Caroline Keffer",
      posicao: "50% 50%",
      posicaoCelular: "50% 55%",
    },
    mensagemWhatsapp: "Olá! Vim pela página da Petlove Saúde no site. Tenho o plano e queria confirmar a cobertura.",
  },
  servico: { nome: "Atendimento veterinário pelo plano Petlove Saúde", tipo: "Clínica veterinária credenciada" },
  blocos: [
    {
      tipo: "passos",
      titulo: "Como usar a Petlove Saúde aqui.",
      // Fonte: central de ajuda e página de Recife da Petlove, relidas em 07/12/2026.
      fontes: [
        { rotulo: "carências no app (ajuda da Petlove)", url: "https://petlovesaude.zendesk.com/hc/pt-br/articles/29735799896987", lida: "07/12/2026" },
        { rotulo: "plano em Recife e microchip", url: "https://saude.petlove.com.br/plano-de-saude-pet/coberturas/pe/recife/petlove-leve", lida: "07/12/2026" },
      ],
      itens: [
        { titulo: "Confirme pelo WhatsApp", texto: "Nome do plano e número da carteirinha: a gente diz o que está coberto." },
        {
          titulo: "Tudo no app Petlove",
          texto: "Carências, limites e coparticipação do seu plano ficam no app. Na clínica, o pet é identificado pelo microchip ou pelo CPF do tutor.",
        },
        {
          titulo: "Microchip primeiro",
          texto: "Nos planos da Petlove, o uso só é liberado depois da microchipagem, que é obrigatória.",
        },
        { titulo: "Sem surpresa no caixa", texto: "O que não estiver coberto é avisado antes, com o valor." },
      ],
    },
    {
      tipo: "texto",
      titulo: "Plano com coparticipação: o que muda no dia.",
      fontes: [{ rotulo: "coparticipação (ajuda da Petlove)", url: "https://petlovesaude.zendesk.com/hc/pt-br/articles/7511643321115", lida: "07/12/2026" }],
      paragrafos: [
        "Em plano com coparticipação, uma parte de cada procedimento é paga pelo tutor. Na Petlove, a parte de consultas e cirurgias é paga aqui na clínica, e a de exames e anestesias é paga pelo app da Petlove.",
        "Como isso muda de plano para plano, a gente confirma com você, antes de marcar, o que é coberto e se existe valor a pagar.",
      ],
      lista: [
        "Antes: a gente confirma o que é coberto",
        "Na clínica: a parte de consultas e cirurgias",
        "No app da Petlove: a parte de exames e anestesias",
      ],
    },
    chamadaSemPlano,
  ],
  faq: {
    titulo: "Dúvidas sobre a Petlove Saúde.",
    resposta:
      "A clínica é credenciada Petlove Saúde, na Torre, e o plano da Petlove só libera o uso depois da microchipagem do pet.",
    itens: [
      {
        pergunta: "A Clínica Veterinária Caroline Keffer aceita Petlove?",
        resposta:
          "Sim, a clínica é credenciada Petlove Saúde e aparece na rede da Petlove em Recife, na Torre.",
      },
      {
        pergunta: "Precisa de microchip para usar a Petlove?",
        resposta:
          "Sim. Nos planos da Petlove, o uso só é liberado depois da microchipagem, que é obrigatória. Os prazos de carência de cada procedimento aparecem no app.",
      },
      perguntaCarencia("Petlove Saúde"),
      perguntaCobertura("Petlove Saúde"),
    ],
  },
  relacionados: ["planos", "vacinacao", "check-up"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */

export const petTop: Pagina = {
  caminho: "/planos-de-saude-pet/pet-top",
  rotulo: "Pet Top",
  pais: paiPlanos,
  seo: {
    // 19/11/2026 (seo-mxc 6.03): título igual ao H1 (1.03). Na busca "pet top rede
    // credenciada recife" o Google trocava o título pelo H1 no resultado.
    titulo: "Clínica credenciada Pet Top Saúde na Torre, Recife | Caroline Keffer",
    descricao:
      "A Clínica Veterinária Caroline Keffer, na Torre, faz parte da rede credenciada Pet Top Saúde em Recife. Veja como usar a carteirinha digital e confirme a cobertura pelo WhatsApp.",
  },
  topo: {
    sobretitulo: "Planos de saúde pet · Pet Top",
    h1: "Clínica credenciada Pet Top Saúde na Torre, em Recife.",
    lead:
      "Sim, a clínica atende pelo Pet Top Saúde, o plano de saúde pet daqui de Recife, e está na rede dos quatro planos Pet Top em Pernambuco. No dia, você apresenta a carteirinha digital da área do cliente, e a gente confirma a cobertura antes.",
    foto: {
      src: "/images/clinica/consultorio-mesa.webp",
      alt: "Consultório da clínica com a mesa de atendimento e o selo da Dra. Caroline Keffer",
      posicao: "50% 50%",
      posicaoCelular: "50% 55%",
    },
    mensagemWhatsapp: "Olá! Vim pela página do Pet Top no site. Tenho o plano e queria confirmar a cobertura.",
  },
  servico: { nome: "Atendimento veterinário pelo Pet Top Saúde", tipo: "Clínica veterinária credenciada" },
  blocos: [
    {
      tipo: "passos",
      titulo: "Como usar o Pet Top aqui.",
      // Fonte: pettopsaude.com.br, relido em 07/12/2026.
      fontes: [{ rotulo: "área do cliente e planos no site do Pet Top", url: "https://pettopsaude.com.br/", lida: "07/12/2026" }],
      itens: [
        { titulo: "Confirme pelo WhatsApp", texto: "Nome do plano e número da carteirinha: a gente diz o que está coberto." },
        { titulo: "Carteirinha digital", texto: "Fica na área do cliente do Pet Top, junto com as carências e a rede." },
        { titulo: "Apresente no dia", texto: "A carteirinha digital, no celular, serve." },
        { titulo: "Sem surpresa no caixa", texto: "O que não estiver coberto é avisado antes, com o valor." },
      ],
    },
    {
      tipo: "cartoes",
      titulo: "O que você faz aqui pelo Pet Top.",
      intro: "A clínica atende pelos quatro planos Pet Top: Prata, Ouro, Diamante e Premium. O que o seu cobre, a gente confirma.",
      colunas: 3,
      itens: [
        { titulo: "Clínica geral", texto: "Consulta e acompanhamento.", icone: "stethoscope", href: "/consulta-veterinaria", rotuloLink: "Ver consulta" },
        { titulo: "Especialistas", texto: "As cinco especialidades da clínica.", icone: "heartbeat", href: "/especialidades", rotuloLink: "Ver especialidades" },
        { titulo: "Cirurgia", texto: "Geral, odontológica e ortopédica.", icone: "firstAid", href: "/cirurgia-veterinaria", rotuloLink: "Ver cirurgia" },
        { titulo: "Internação", texto: "Durante o dia, na recuperação.", icone: "moon" },
        { titulo: "Exames de imagem", texto: "Raio-x, ultrassom e eletrocardiograma.", icone: "scan", href: "/exames-de-imagem", rotuloLink: "Ver exames" },
        { titulo: "Laboratório", texto: "Coleta aqui na clínica.", icone: "testTube", href: "/exames-laboratoriais", rotuloLink: "Ver laboratório" },
      ],
    },
    chamadaSemPlano,
  ],
  faq: {
    titulo: "Dúvidas sobre o Pet Top.",
    resposta:
      "A clínica está na rede credenciada do Pet Top Saúde em Pernambuco, nos planos Prata, Ouro, Diamante e Premium.",
    itens: [
      {
        pergunta: "A Clínica Veterinária Caroline Keffer aceita Pet Top?",
        resposta:
          "Sim. A clínica está na rede credenciada do Pet Top Saúde em Pernambuco, nos quatro planos: Prata, Ouro, Diamante e Premium.",
      },
      {
        pergunta: "O que posso fazer na clínica pelo Pet Top?",
        resposta:
          "Clínica geral, especialistas, cirurgia, internação, exames de imagem e laboratório. O que o seu plano cobre, a gente confirma antes.",
      },
      perguntaCarencia(
        "Pet Top",
        "",
        "Tem, e ela muda conforme o procedimento, de 30 dias a 1 ano. Os prazos aparecem na área do cliente do Pet Top, e a gente confirma se o atendimento já está liberado antes de marcar.",
      ),
      perguntaCobertura("Pet Top"),
    ],
  },
  relacionados: ["planos", "especialidades", "cirurgia"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */

export const plamevPet: Pagina = {
  caminho: "/planos-de-saude-pet/plamev-pet",
  rotulo: "Plamev Pet",
  pais: paiPlanos,
  seo: {
    titulo: "Clínica credenciada Plamev Pet na Torre, Recife | Caroline Keffer", // 19/11: = H1 (1.03, 6.03)
    descricao:
      "A Clínica Veterinária Caroline Keffer é credenciada Plamev Pet na Torre, Recife. Veja como ativar o ID Pet no app e confirme a cobertura pelo WhatsApp.",
  },
  topo: {
    sobretitulo: "Planos de saúde pet · Plamev Pet",
    h1: "Clínica credenciada Plamev Pet na Torre, em Recife.",
    lead:
      "Sim, a clínica atende pelo Plamev Pet. Antes da primeira consulta, ative o ID Pet no app Plamev Appet: é a ativação que libera o uso do plano. A cobertura depende do plano que você contratou, e a gente confirma antes.",
    foto: {
      src: "/images/galeria/colaboradora-yorkshire.webp",
      alt: "Colaboradora abraçando um yorkshire",
      posicao: "50% 35%",
      posicaoCelular: "50% 45%",
    },
    mensagemWhatsapp: "Olá! Vim pela página do Plamev no site. Tenho o plano e queria confirmar a cobertura.",
  },
  servico: { nome: "Atendimento veterinário pelo Plamev Pet", tipo: "Clínica veterinária credenciada" },
  blocos: [
    {
      tipo: "passos",
      titulo: "Como usar o Plamev aqui.",
      // Fonte: plamev.com.br (dúvidas e planos), relido em 07/12/2026.
      fontes: [
        { rotulo: "ID Pet (dúvidas da Plamev)", url: "https://www.plamev.com.br/duvidas-sugestoes", lida: "07/12/2026" },
        { rotulo: "ativação e carência", url: "https://lp.plamev.com.br/ativacardadvance/", lida: "07/12/2026" },
      ],
      itens: [
        {
          titulo: "Ative o ID Pet antes",
          texto: "No app Plamev Appet, com o CPF do titular. A carência só começa a contar depois que o ID Pet é ativado: não deixe para o dia.",
        },
        { titulo: "Confirme pelo WhatsApp", texto: "Nome do plano e número do ID: a gente diz o que está coberto." },
        { titulo: "Venha com o ID Pet ativo", texto: "No dia, venha com o ID Pet já ativado no app Plamev Appet: é a ativação que libera o uso do plano." },
        { titulo: "Sem surpresa no caixa", texto: "O que não estiver coberto é avisado antes, com o valor." },
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Os planos Plamev.",
      fontes: [{ rotulo: "planos no site da Plamev", url: "https://www.plamev.com.br/nossos-planos", lida: "07/12/2026" }],
      intro: "Do Slim ao Platinum, a cobertura vai aumentando. Tem também o Platinum Cat Comfort, só para gatos. Na dúvida, mande o nome do seu que a gente confere.",
      colunas: 3,
      itens: [
        { titulo: "Slim", texto: "Emergência, vacinas e exames de laboratório.", icone: "syringe" },
        { titulo: "Advance", texto: "Soma exames de imagem e cirurgias.", icone: "scan" },
        { titulo: "Platinum", texto: "Soma vacinas extras e especialidades.", icone: "shield" },
      ],
    },
    chamadaSemPlano,
  ],
  faq: {
    titulo: "Dúvidas sobre o Plamev.",
    resposta:
      "A clínica é credenciada Plamev Pet, na Torre, e o ID Pet é ativado no app Plamev Appet antes da consulta: a carência só conta depois disso.",
    itens: [
      {
        pergunta: "A Clínica Veterinária Caroline Keffer aceita Plamev?",
        resposta: "Sim, a clínica é credenciada Plamev Pet, na Torre.",
      },
      {
        pergunta: "O que é o ID Pet do Plamev?",
        resposta:
          "É o cadastro do seu pet no app Plamev Appet, e é a ativação dele que libera o uso do plano. Ative no primeiro acesso, com o CPF do titular, logo que contratar: a carência só começa a contar depois da ativação.",
      },
      {
        pergunta: "O Plamev tem coparticipação?",
        resposta: "Não. Segundo a Plamev, todos os planos são sem coparticipação: você paga só a mensalidade. O que o seu cobre, a gente confirma antes da consulta.",
      },
      perguntaCarencia("Plamev", "na cobertura do seu plano, no site da Plamev"),
      perguntaCobertura("Plamev"),
    ],
  },
  relacionados: ["planos", "vacinacao", "laboratorio"],
  revisao: PENDENTE,
};
