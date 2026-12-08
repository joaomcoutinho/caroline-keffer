/**
 * COMO CHEGAR + PÁGINAS POR BAIRRO.
 *
 * Histórico:
 * - 01/10/2026: seis páginas de bairro, decisão do JM contra a régua (página
 *   de bairro com unidade única é risco de "página-ponte").
 * - 29/10/2026: viraram seções do hub, com 301. O texto era 76-81% igual entre
 *   elas e cada uma tinha uma prova local só (o trajeto).
 * - 07/12/2026 (JM): voltam como página própria, REESCRITAS do zero. Cada uma
 *   tem uma busca dona que nenhuma outra disputa (docs/seo-local/
 *   bairros-2026-12-07.md, autocomplete do Google de 07/12), o que só vale
 *   para aquele bairro, com fonte, e blocos diferentes entre si. Os blocos e
 *   perguntas iguais nas seis (serviços, estacionamento, urgência) saíram.
 *
 * Regras que não mudam: nunca dizer que a clínica fica no bairro (fica na
 * Torre, e a página diz a que distância); nunca prometer posição no mapa;
 * nada de população, renda ou "muitos tutores" sem fonte; sem preço.
 *
 * DADOS DE ROTA (medidos de novo em 07/12/2026, OpenStreetMap):
 * - ponto de partida "centro do bairro" = centro do limite oficial do bairro
 *   no OSM (Overpass, `out center`); quando a página cita um lugar (praça,
 *   terminal, parque), a rota sai das coordenadas dele no OSM;
 * - carro: OSRM (router.project-osrm.org). O tempo é SEM trânsito: aparece
 *   como "uns N min sem trânsito", arredondado para cima (07/12/2026,
 *   conferência de fatos; as faixas antigas, tipo "5 a 10 min", não tinham fonte);
 * - a pé e de bicicleta: routing.openstreetmap.de. Da Jaqueira, o roteador a
 *   pé usava a travessia de barco do Capibaribe (marcada no OSM em 2021); a
 *   rota publicada passa pela ponte da Rua José Bonifácio;
 * - vizinhança com a Torre: limites de bairro no OSM (relações que dividem
 *   linha com a da Torre). Madalena, Cordeiro, Zumbi, Jaqueira e Graças fazem
 *   divisa; Parnamirim e Iputinga não.
 * - linha de ônibus 2434: itinerário divulgado pelo Grande Recife na estreia
 *   (Folha de Pernambuco, 14/03/2025). A página manda conferir no app.
 * - ParCão da Praça Souto Filho: inaugurado em 2017 (Panrotas, 08/01/2018) e
 *   mapeado no OSM como `leisure=dog_park`.
 * - hospital 24h na Madalena: ESTUDO-DE-DEMANDA §8 e autocomplete de 07/12.
 */

import type { Pagina, Pergunta } from "@/content/paginas";

const PENDENTE = { por: null, data: "2026-12-07" } as const;
const paiComoChegar = [{ rotulo: "Como chegar", caminho: "/como-chegar" }] as const;

/** Foto do topo das seis: a fachada (a única foto que é de "chegar"). */
const FACHADA = {
  src: "/images/clinica/fachada.webp",
  alt: "Fachada da Clínica Veterinária Caroline Keffer, na Rua Araguatins, com o letreiro e o céu aberto",
  posicao: "50% 50%",
  posicaoCelular: "30% 50%",
} as const;

/* ------------------------------------------------------------------ */
/* MADALENA · busca dona: "clínica veterinária Madalena Recife"        */
/* ------------------------------------------------------------------ */

export const madalena: Pagina = {
  caminho: "/como-chegar/madalena",
  rotulo: "Madalena",
  pais: paiComoChegar,
  seo: {
    titulo: "Clínica veterinária vizinha da Madalena, Recife | Caroline Keffer",
    descricao:
      "A Torre faz divisa com a Madalena: a clínica fica a 1,9 km de carro pela Av. Visconde de Albuquerque e a 1,3 km a pé da Praça Eça de Queiroz.",
  },
  topo: {
    sobretitulo: "Como chegar · Madalena",
    h1: "Clínica veterinária vizinha da Madalena, no Recife.",
    lead:
      "Quem mora na Madalena tem clínica veterinária vizinha, no Recife: a Clínica Veterinária Caroline Keffer, na Torre, a 1,9 km de carro do centro do bairro, pela Av. Visconde de Albuquerque e pela Rua José Bonifácio. Da Praça Eça de Queiroz, dá para vir a pé em uns 17 minutos.",
    foto: FACHADA,
    mensagemWhatsapp: "Olá! Moro na Madalena, vi a página do bairro no site e queria marcar um horário para o meu pet.",
  },
  servico: { nome: "Clínica veterinária para cães e gatos", tipo: "Clínica veterinária", area: "Madalena" },
  blocos: [
    {
      tipo: "rota",
      titulo: "Da Madalena de carro, pela Visconde de Albuquerque.",
      intro: "A Rua Real da Torre passa pela Madalena e pela Torre. De carro, saindo do meio do bairro, o caminho pega a Real da Torre e a Lopes de Carvalho até a Visconde de Albuquerque.",
      origem: "Madalena, Recife - PE",
      medidas: [
        { rotulo: "Distância", valor: "1,9 km" },
        { rotulo: "De carro", valor: "uns 3 min sem trânsito" },
        { rotulo: "De bicicleta", valor: "cerca de 8 min" },
      ],
      trajeto: [
        { via: "Rua Bartolomeu de Gusmão", nota: "Ponto de saída: o centro do bairro no mapa oficial." },
        { via: "Rua Real da Torre e Rua Lopes de Carvalho" },
        { via: "Av. Visconde de Albuquerque", nota: "Uns 600 m." },
        { via: "Rua José Bonifácio", nota: "Siga até a esquina da Rua Araguatins." },
      ],
    },
    {
      tipo: "texto",
      titulo: "A pé, saindo da Praça Eça de Queiroz.",
      paragrafos: [
        "Da Praça Eça de Queiroz até a porta da clínica são 1,3 km: Rua Desembargador Luiz Salazar, Rua Pessoa de Melo e Rua José Bonifácio. Andando, leva uns 17 minutos.",
        "Do meio da Madalena, a pé, o caminho tem 2,1 km e uns 27 minutos, e passa pela Rua Pio IX antes de voltar à Real da Torre. Para filhote, gato ou cachorro idoso, a gente sugere vir de carro.",
        "Quem prefere a beira do rio tem a Ciclovia Entre Pontes, que corre ao lado do Capibaribe e passa pela Madalena e pela Torre.",
      ],
    },
    {
      tipo: "chamada",
      titulo: "Urgência saindo da Madalena? Avise antes.",
      texto:
        "A clínica atende urgência até as 18h de segunda a sexta e até as 16h no sábado. Avise pelo WhatsApp que está saindo da Madalena e a equipe prepara a sala antes de você chegar. Com a clínica fechada, procure um plantão veterinário 24h.",
      icone: "warning",
      rotuloBotao: "Avisar que estou indo",
      mensagem: "Olá! Estou saindo da Madalena com meu pet em urgência. Posso ir agora?",
    },
  ],
  faq: {
    titulo: "Perguntas de quem mora na Madalena.",
    resposta:
      "A clínica não fica na Madalena: fica na Torre, bairro vizinho, a 1,9 km de carro do centro da Madalena e a 1,3 km a pé da Praça Eça de Queiroz.",
    itens: [
      {
        pergunta: "A Madalena faz divisa com a Torre?",
        resposta:
          "Faz. No limite oficial dos bairros (OpenStreetMap), Madalena e Torre são vizinhas, e a Rua Real da Torre passa pelas duas.",
      },
      {
        pergunta: "Vocês são hospital 24h, como o VITA24h da Madalena?",
        resposta:
          "Não. A gente é clínica: abre de segunda a sexta das 9h às 19h e no sábado das 8h às 16h. Se o pet precisar passar a noite internado, a equipe encaminha para um hospital 24h.",
      },
      {
        pergunta: "Tem banho e tosa para quem vem da Madalena?",
        resposta:
          "Tem, dentro da clínica e com hora marcada pelo WhatsApp. Se aparecer algo na pele ou no ouvido durante o banho, a veterinária olha no mesmo dia.",
      },
    ],
  },
  relacionados: ["zumbi", "gracas", "urgencia"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */
/* GRAÇAS · busca dona: "clínica veterinária Graças Recife"            */
/* ------------------------------------------------------------------ */

export const gracas: Pagina = {
  caminho: "/como-chegar/gracas",
  rotulo: "Graças",
  pais: paiComoChegar,
  seo: {
    titulo: "Clínica veterinária perto das Graças, Recife | Caroline Keffer",
    descricao:
      "Das Graças, é só atravessar a Ponte da Torre: 1,5 km a pé até a clínica, na Rua Araguatins. Consulta para cães e gatos com hora marcada pelo WhatsApp.",
  },
  topo: {
    sobretitulo: "Como chegar · Graças",
    h1: "Clínica veterinária perto das Graças, depois da Ponte da Torre.",
    lead:
      "Clínica veterinária perto das Graças, no Recife: a gente fica do outro lado da Ponte da Torre, na Rua Araguatins, a 1,5 km a pé do centro do bairro. De carro, o caminho tem 1,9 km.",
    foto: FACHADA,
    mensagemWhatsapp: "Olá! Moro nas Graças, vi a página do bairro no site e queria marcar uma consulta para o meu pet.",
  },
  servico: { nome: "Clínica veterinária para cães e gatos", tipo: "Clínica veterinária", area: "Graças" },
  blocos: [
    {
      tipo: "rota",
      titulo: "Das Graças a pé, atravessando o Capibaribe.",
      intro: "As Graças fazem divisa com a Torre pelo rio. A Ponte da Torre tem passagem para pedestre e faixa para bicicleta.",
      origem: "Graças, Recife - PE",
      medidas: [
        { rotulo: "A pé", valor: "1,5 km" },
        { rotulo: "Andando", valor: "cerca de 20 min" },
        { rotulo: "De bicicleta", valor: "cerca de 7 min" },
      ],
      trajeto: [
        { via: "Rua Amélia", nota: "Saindo do centro das Graças." },
        { via: "Ponte da Torre", nota: "No mapa, Ponte Engenheiro Cândido Pinto de Melo. Do outro lado já é a Torre." },
        { via: "Av. Beira Rio e Rua Benjamin Constant" },
        { via: "Rua 24 de Fevereiro e Rua dos Operários" },
        { via: "Rua José Bonifácio", nota: "Uns 300 m até a Rua Araguatins." },
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Outros jeitos de vir das Graças.",
      colunas: 3,
      itens: [
        {
          titulo: "De carro",
          texto: "1,9 km pela Rua Alberto Paiva, Ponte da Torre e Rua Conde de Irajá. Vaga em frente à clínica.",
          icone: "car",
        },
        {
          titulo: "Do Parque das Graças",
          texto: "Do trecho do parque ao lado da Ponte da Torre, são 1,1 km andando, uns 15 minutos.",
          icone: "tree",
        },
        {
          titulo: "Primeira consulta",
          texto: "Com a Dra. Caroline Keffer ou a Dra. Isa Lopes. Traga a carteira de vacina e os exames que tiver.",
          icone: "stethoscope",
          href: "/consulta-veterinaria",
          rotuloLink: "Ver a consulta",
        },
      ],
    },
  ],
  faq: {
    titulo: "Dúvidas de quem vem das Graças.",
    resposta:
      "Das Graças, a clínica fica do outro lado do Capibaribe, na Torre: 1,5 km a pé pela Ponte da Torre, uns 20 minutos, ou 1,9 km de carro.",
    itens: [
      {
        pergunta: "A clínica fica nas Graças?",
        resposta:
          "Não. Fica na Rua Araguatins, 63, na Torre. Os dois bairros fazem divisa pelo rio, e a Ponte da Torre liga um ao outro.",
      },
      {
        pergunta: "Dá para atravessar a ponte a pé com o cachorro?",
        resposta:
          "Dá, a Ponte da Torre tem passagem para pedestre. Com o cachorro na guia, do centro das Graças são uns 20 minutos de caminhada.",
      },
      {
        pergunta: "Qual o caminho de carro?",
        resposta:
          "Rua Alberto Paiva até a Ponte da Torre, depois Rua Conde de Irajá e Rua José Bonifácio. São 1,9 km, uns 3 minutos sem trânsito.",
      },
    ],
  },
  relacionados: ["jaqueira-e-parnamirim", "madalena", "consulta"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */
/* JAQUEIRA E PARNAMIRIM · busca dona: "clínica veterinária Parnamirim  */
/* Recife" (a Jaqueira não tem sugestão de veterinário no autocomplete) */
/* ------------------------------------------------------------------ */

export const jaqueiraParnamirim: Pagina = {
  caminho: "/como-chegar/jaqueira-e-parnamirim",
  rotulo: "Jaqueira e Parnamirim",
  pais: paiComoChegar,
  seo: {
    titulo: "Clínica veterinária a 1 km do Parnamirim, Recife | Caroline Keffer",
    descricao:
      "Do Parnamirim, 14 minutos a pé pela ponte da Rua José Bonifácio. Da Jaqueira e do ParCão da Souto Filho, uns 22 a 25 minutos. Banho e tosa na clínica.",
  },
  topo: {
    sobretitulo: "Como chegar · Jaqueira e Parnamirim",
    h1: "Clínica veterinária para o Parnamirim e a Jaqueira, no Recife.",
    lead:
      "Clínica veterinária a 1 km do Parnamirim, no Recife: a Clínica Veterinária Caroline Keffer fica na Torre, do outro lado do Capibaribe, a uns 14 minutos a pé da Av. Dezessete de Agosto. Da Jaqueira, o caminho a pé passa pelo Parnamirim e cruza o rio na mesma ponte.",
    foto: FACHADA,
    mensagemWhatsapp: "Olá! Moro no Parnamirim/Jaqueira, vi a página do bairro no site e queria marcar um horário para o meu pet.",
  },
  servico: { nome: "Clínica veterinária para cães e gatos", tipo: "Clínica veterinária", area: "Parnamirim e Jaqueira" },
  blocos: [
    {
      tipo: "rota",
      titulo: "Do Parnamirim, pela ponte da José Bonifácio.",
      intro: "O Parnamirim não faz divisa com a Torre: o Capibaribe fica entre os dois. A ponte da Rua José Bonifácio, que o Grande Recife chama de Viaduto Cordeiro de Farias, faz a travessia.",
      origem: "Parnamirim, Recife - PE",
      medidas: [
        { rotulo: "A pé", valor: "1,0 km" },
        { rotulo: "Andando", valor: "cerca de 14 min" },
        { rotulo: "De carro", valor: "1,9 km" },
      ],
      trajeto: [
        { via: "Av. Dezessete de Agosto", nota: "Saindo do centro do Parnamirim, perto da Praça do Parnamirim." },
        { via: "Rua Virgínia Loreto e Rua Doutor José de Góes" },
        { via: "Rua José Bonifácio", nota: "Cruza o rio. Do outro lado já é a Torre." },
        { via: "Rua Marcos André", nota: "A última esquina antes da clínica." },
      ],
    },
    {
      tipo: "texto",
      titulo: "Da Jaqueira e do ParCão da Souto Filho.",
      paragrafos: [
        "A Jaqueira faz divisa com a Torre, mas o rio está no meio, e o caminho a pé mais curto cruza pela ponte da José Bonifácio. Do centro da Jaqueira são 1,8 km, uns 25 minutos: Rua do Futuro, Praça Professor Fleming, Av. Parnamirim e Rua João Tude de Melo.",
        "Do ParCão da Praça Souto Filho, o espaço para cães em frente ao Parque da Jaqueira, são 1,6 km a pé, uns 22 minutos. De carro, da Jaqueira, o caminho tem 2,2 km e cruza o rio pela Ponte da Torre.",
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Ônibus e banho, para quem vem do Parnamirim.",
      colunas: 2,
      itens: [
        {
          titulo: "Linha 2434",
          texto: "A TI Getúlio Vargas/Tamarineira passa pela Praça de Parnamirim, pela Av. Parnamirim e pela Rua José Bonifácio. Confira o horário no app do Grande Recife.",
          icone: "bus",
        },
        {
          titulo: "Banho e tosa",
          texto: "Dentro da clínica, com hora marcada. Se o Lucas notar algo na pele ou no ouvido, a veterinária vê no mesmo dia.",
          icone: "bath",
          href: "/banho-e-tosa",
          rotuloLink: "Ver banho e tosa",
        },
      ],
    },
  ],
  faq: {
    titulo: "Dúvidas de quem mora no Parnamirim ou na Jaqueira.",
    resposta:
      "Do Parnamirim, a clínica fica a 1 km a pé, cruzando o Capibaribe pela Rua José Bonifácio. Da Jaqueira, são 1,8 km a pé ou 2,2 km de carro.",
    itens: [
      {
        pergunta: "Vocês ficam em Parnamirim, no Rio Grande do Norte?",
        resposta:
          "Não. A gente fica no Recife, na Torre, perto do bairro do Parnamirim. Parnamirim (RN) é outra cidade, perto de Natal.",
      },
      {
        pergunta: "Tem ônibus do Parnamirim até a clínica?",
        resposta:
          "A linha 2434 passa pela Praça de Parnamirim e pela Rua José Bonifácio, a uma esquina da clínica, pelo itinerário que o Grande Recife divulgou em março de 2025. Confira antes de sair.",
      },
      {
        pergunta: "Do ParCão dá para vir andando?",
        resposta:
          "Dá. Da Praça Souto Filho são uns 22 minutos, pela Av. Parnamirim e pela ponte da José Bonifácio. Marque o horário antes pelo WhatsApp.",
      },
    ],
  },
  relacionados: ["gracas", "cordeiro", "banho-e-tosa"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */
/* ZUMBI · busca dona: "veterinário Zumbi"                             */
/* ------------------------------------------------------------------ */

export const zumbi: Pagina = {
  caminho: "/como-chegar/zumbi",
  rotulo: "Zumbi",
  pais: paiComoChegar,
  seo: {
    titulo: "Veterinário perto do Zumbi, Recife | Caroline Keffer",
    descricao:
      "Da Praça das Acácias, ao lado da Estação Zumbi, são 2,2 km de carro saindo pela Caxangá até a clínica, na Torre, ou 26 minutos a pé pela Praça da Torre.",
  },
  topo: {
    sobretitulo: "Como chegar · Zumbi",
    h1: "Veterinário perto do Zumbi: 2,2 km saindo pela Caxangá, na Torre.",
    lead:
      "Veterinário perto do Zumbi, no Recife: a Clínica Veterinária Caroline Keffer atende na Rua Araguatins, na Torre, bairro vizinho do Zumbi, a 2,2 km de carro da Praça das Acácias. A pé, o caminho passa pela Praça da Torre e leva uns 26 minutos.",
    foto: FACHADA,
    mensagemWhatsapp: "Olá! Moro no Zumbi, vi a página do bairro no site e queria marcar um horário para o meu pet.",
  },
  servico: { nome: "Clínica veterinária para cães e gatos", tipo: "Clínica veterinária", area: "Zumbi" },
  blocos: [
    {
      tipo: "passos",
      titulo: "A pé, da Praça das Acácias até a porta.",
      intro: "A praça fica ao lado da Estação Zumbi do BRT, na Av. Caxangá. Até a clínica são 2,0 km, cerca de 26 minutos andando.",
      itens: [
        { titulo: "Rua Conselheiro Teodoro", texto: "Saia da Caxangá por ela. É a rua que liga o Zumbi à Torre." },
        { titulo: "Praça da Torre", texto: "No mapa, Praça Professor Barreto Campelo. Atravesse e pegue a Rua José de Holanda." },
        { titulo: "Rua Pio IX e Rua Visconde de Itaparica", texto: "Duas quadras até a Rua Real da Torre." },
        { titulo: "Rua Marcos André", texto: "Ela leva à Rua Araguatins. A clínica é o número 63." },
      ],
    },
    {
      tipo: "rota",
      titulo: "De carro, saindo pela Caxangá.",
      intro: "O Zumbi e a Torre fazem divisa. De carro, a saída é pela Av. Caxangá e o resto é rua de bairro.",
      origem: "Praça das Acácias, Zumbi, Recife - PE",
      medidas: [
        { rotulo: "Distância", valor: "2,2 km" },
        { rotulo: "De carro", valor: "uns 3 min sem trânsito" },
        { rotulo: "Saída", valor: "Praça das Acácias" },
      ],
      trajeto: [
        { via: "Av. Caxangá" },
        { via: "Rua Conselheiro Teodoro" },
        { via: "Rua Dom Manoel da Costa e Rua Padre Anchieta" },
        { via: "Rua José Bonifácio", nota: "Tem vaga em frente à clínica." },
      ],
    },
    {
      tipo: "chamada",
      titulo: "Vacina atrasada?",
      texto:
        "Traga a carteira de vacinação na consulta. A veterinária confere o que falta, da polivalente à antirrábica, e monta o calendário do seu pet.",
      icone: "syringe",
      rotuloBotao: "Marcar a vacina",
      mensagem: "Olá! Moro no Zumbi e queria colocar a vacina do meu pet em dia.",
    },
  ],
  faq: {
    titulo: "Perguntas de quem vem do Zumbi.",
    resposta:
      "Do Zumbi até a clínica, na Torre, são 2,2 km de carro saindo pela Caxangá ou 2,0 km a pé pela Praça da Torre, saindo da Praça das Acácias.",
    itens: [
      {
        pergunta: "O Zumbi é vizinho da Torre?",
        resposta:
          "É. No limite oficial dos bairros (OpenStreetMap), os dois fazem divisa, e a Rua Conselheiro Teodoro liga um ao outro.",
      },
      {
        pergunta: "E saindo do meio do Zumbi, a distância muda?",
        resposta:
          "Um pouco. Do centro do bairro, a pé são 2,4 km, uns 32 minutos. De carro dá 3,4 km, porque o caminho contorna pela Madalena.",
      },
      {
        pergunta: "Atendem gato também?",
        resposta:
          "Sim, cão e gato. Para o gato, venha com ele na caixa de transporte: de carro, do Zumbi, são poucos minutos.",
      },
    ],
  },
  relacionados: ["madalena", "cordeiro", "vacinacao"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */
/* CORDEIRO · busca dona: "veterinário Cordeiro Recife"                */
/* ------------------------------------------------------------------ */

export const cordeiro: Pagina = {
  caminho: "/como-chegar/cordeiro",
  rotulo: "Cordeiro",
  pais: paiComoChegar,
  seo: {
    titulo: "Veterinário para quem mora no Cordeiro, Recife | Caroline Keffer",
    descricao:
      "Do Cordeiro à clínica, na Torre: 4,2 km de carro pela Av. do Forte, ou a linha 2434 do TI Getúlio Vargas até a Rua José Bonifácio. Castração de dia.",
  },
  topo: {
    sobretitulo: "Como chegar · Cordeiro",
    h1: "Veterinário para quem mora no Cordeiro, no Recife.",
    lead:
      "Veterinário para o Cordeiro, no Recife: a gente atende na Torre, bairro vizinho do Cordeiro, a 4,2 km de carro saindo pela Av. do Forte. Do Terminal Integrado Getúlio Vargas, na Caxangá, são 3,3 km.",
    foto: FACHADA,
    mensagemWhatsapp: "Olá! Moro no Cordeiro, vi a página do bairro no site e queria marcar um horário para o meu pet.",
  },
  servico: { nome: "Clínica veterinária para cães e gatos", tipo: "Clínica veterinária", area: "Cordeiro" },
  blocos: [
    {
      tipo: "rota",
      titulo: "Do Cordeiro até a clínica, pela Av. do Forte.",
      intro: "Saindo do meio do bairro, perto da Rua Eurico de Souza Leão. O tempo varia com o trânsito.",
      origem: "Cordeiro, Recife - PE",
      medidas: [
        { rotulo: "Distância", valor: "4,2 km" },
        { rotulo: "De carro", valor: "uns 6 min sem trânsito" },
        { rotulo: "De bicicleta", valor: "cerca de 16 min" },
      ],
      trajeto: [
        { via: "Av. do Forte" },
        { via: "Rua Gomes Taborda e Rua Gregório Júnior", nota: "Juntas, quase 1,5 km." },
        { via: "Rua Souza Bandeira e Rua Tomaz Gonzaga" },
        { via: "Rua Dom Manoel da Costa e Rua Padre Anchieta", nota: "Já na Torre, depois da Praça da Torre." },
        { via: "Rua José Bonifácio" },
      ],
    },
    {
      tipo: "texto",
      titulo: "De ônibus, saindo do TI Getúlio Vargas.",
      paragrafos: [
        "A linha 2434, TI Getúlio Vargas/Tamarineira, sai do terminal da Av. Caxangá, no Cordeiro, segue pela Av. General San Martin e passa pelo Zumbi pela Rua Gregório Júnior e pela Rua Souza Bandeira. Depois passa pela Praça da Torre e chega à Rua José Bonifácio, a uma esquina da clínica.",
        "Esse é o itinerário que o Grande Recife divulgou quando a linha começou, em março de 2025. Na hora de ir, confira no app do Grande Recife se continua igual.",
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Vindo de carro do Cordeiro.",
      colunas: 2,
      itens: [
        {
          titulo: "Onde parar",
          texto: "Na calçada em frente à clínica, na Rua Araguatins. Sem vaga, o estacionamento do Carrefour da José Bonifácio fica a uns 300 m a pé.",
          icone: "car",
        },
        {
          titulo: "Castração no mesmo dia",
          texto: "Exames antes, cirurgia e recuperação na clínica durante o dia. À noite, ele já está em casa.",
          icone: "firstAid",
          href: "/castracao-de-caes-e-gatos",
          rotuloLink: "Ver castração",
        },
      ],
    },
  ],
  faq: {
    titulo: "Dúvidas de quem mora no Cordeiro.",
    resposta:
      "Do Cordeiro até a clínica, na Torre, são 4,2 km de carro pela Av. do Forte, uns 6 minutos sem trânsito, ou 3,3 km saindo do Terminal Integrado Getúlio Vargas.",
    itens: [
      {
        pergunta: "O Cordeiro faz divisa com a Torre?",
        resposta:
          "Faz, pelo limite oficial dos bairros (OpenStreetMap). Mesmo assim, do meio do Cordeiro até a clínica são uns 4 km de carro.",
      },
      {
        pergunta: "E do Parque de Exposições do Cordeiro?",
        resposta:
          "São 3,2 km de carro, pela Rua Doutor João Lacerda, Rua Dez de Novembro e Rua Tomaz Gonzaga. A pé, uns 36 minutos.",
      },
      {
        pergunta: "Moro no Cordeiro. Preciso ir e voltar duas vezes no dia da castração?",
        resposta:
          "Não. Você deixa o pet e busca no mesmo dia. A equipe combina com você, pelo WhatsApp, a hora de buscar, conforme a recuperação dele.",
      },
    ],
  },
  relacionados: ["zumbi", "iputinga", "castracao"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */
/* IPUTINGA · busca dona: "veterinário Iputinga"                       */
/* ------------------------------------------------------------------ */

export const iputinga: Pagina = {
  caminho: "/como-chegar/iputinga",
  rotulo: "Iputinga",
  pais: paiComoChegar,
  seo: {
    titulo: "Veterinário para quem vem da Iputinga, Recife | Caroline Keffer",
    descricao:
      "Da Iputinga à Torre são 4,7 km de carro, atravessando o Cordeiro pela Av. Maurício de Nassau. A clínica aceita PetHealth, CARE, Petlove, Pet Top e Plamev.",
  },
  topo: {
    sobretitulo: "Como chegar · Iputinga",
    h1: "Veterinário para quem vem da Iputinga: 4,7 km até a Torre.",
    lead:
      "Veterinário para quem vem da Iputinga, no Recife: a Clínica Veterinária Caroline Keffer fica na Torre, a 4,7 km de carro, passando pelo Cordeiro. Do Parque do Caiara, na Av. Maurício de Nassau, são 3,9 km.",
    foto: FACHADA,
    mensagemWhatsapp: "Olá! Moro na Iputinga, vi a página do bairro no site e queria marcar um horário para o meu pet.",
  },
  servico: { nome: "Clínica veterinária para cães e gatos", tipo: "Clínica veterinária", area: "Iputinga" },
  blocos: [
    {
      tipo: "rota",
      titulo: "Da Iputinga, pela Av. Maurício de Nassau.",
      intro: "A Iputinga não faz divisa com a Torre. O caminho de carro atravessa o Cordeiro de ponta a ponta.",
      origem: "Iputinga, Recife - PE",
      medidas: [
        { rotulo: "Distância", valor: "4,7 km" },
        { rotulo: "De carro", valor: "uns 7 min sem trânsito" },
        { rotulo: "De bicicleta", valor: "cerca de 17 min" },
      ],
      trajeto: [
        { via: "Rua São Mateus", nota: "Saindo do meio da Iputinga." },
        { via: "Av. Maurício de Nassau e Rua Monsenhor Fabrício", nota: "Passa pelo Parque do Caiara." },
        { via: "Rua Odete Monteiro, Rua Doutor João Lacerda e Rua Dez de Novembro", nota: "Esse trecho já é no Cordeiro." },
        { via: "Tomaz Gonzaga, Conselheiro Teodoro e Padre Anchieta" },
        { via: "Rua José Bonifácio" },
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Antes de sair da Iputinga.",
      colunas: 3,
      itens: [
        {
          titulo: "Marque antes",
          texto: "Pelo WhatsApp, com dia e hora. Assim você não atravessa o Cordeiro para esperar na recepção.",
          icone: "clock",
        },
        {
          titulo: "Use o plano",
          texto: "A clínica aceita PetHealth, CARE, Petlove Saúde, Pet Top e Plamev Pet. Confira a cobertura antes de vir.",
          icone: "shield",
          href: "/planos-de-saude-pet",
          rotuloLink: "Ver os planos",
        },
        {
          titulo: "De bicicleta",
          texto: "3,8 km, uns 17 minutos, medidos no mapa. Para o pet, só com cestinha ou caixa presa.",
          icone: "path",
        },
      ],
    },
  ],
  faq: {
    titulo: "Perguntas de quem mora na Iputinga.",
    resposta:
      "A clínica não fica na Iputinga: fica na Torre, a 4,7 km de carro do meio do bairro, uns 7 minutos sem trânsito, atravessando o Cordeiro.",
    itens: [
      {
        pergunta: "A Iputinga é perto da Torre?",
        resposta:
          "Não faz divisa: entre os dois bairros fica o Cordeiro. De carro, são uns 7 minutos sem trânsito.",
      },
      {
        pergunta: "Saindo do Parque do Caiara, quanto dá?",
        resposta: "São 3,9 km de carro pela Av. Maurício de Nassau, ou uns 39 minutos a pé.",
      },
      {
        pergunta: "O plano de saúde pet cobre a consulta aí?",
        resposta:
          "Depende do seu plano. A clínica é credenciada em cinco, e a página de planos mostra como usar cada um. Na dúvida, mande a carteirinha pelo WhatsApp.",
      },
      {
        pergunta: "Lotou a frente da clínica. E agora?",
        resposta: "Use o estacionamento do Carrefour, na Rua José Bonifácio, a uns 300 m a pé da porta.",
      },
    ],
  },
  relacionados: ["cordeiro", "zumbi", "planos"],
  revisao: PENDENTE,
};

/* ------------------------------------------------------------------ */
/* HUB                                                                  */
/* ------------------------------------------------------------------ */

/** O último trecho é o mesmo para todo mundo. */
const CHEGADA = {
  via: "Rua José Bonifácio",
  nota: "O Carrefour fica nessa rua, a uns 300 m da clínica. Vire na Rua Araguatins.",
} as const;

const perguntaEstacionamento: Pergunta = {
  pergunta: "Tem onde estacionar?",
  resposta:
    "Sim, na calçada em frente à clínica. Se estiver cheio, o estacionamento do Carrefour da Rua José Bonifácio fica a uns 300 m a pé.",
};

/*
  07/12/2026: o hub volta a ter só um resumo por bairro (uma frase e a
  distância), com link para a página do bairro. O caminho rua a rua mora na
  página de cada um, para o hub não repetir o texto delas.
*/
export const comoChegar: Pagina = {
  caminho: "/como-chegar",
  rotulo: "Como chegar",
  seo: {
    titulo: "Como chegar à clínica na Torre, Recife | Caroline Keffer",
    descricao:
      "Rua Araguatins, 63, na Torre, Recife: perto da Praça Batista da Silva e da Rua José Bonifácio. Estacionamento, horário e rota a partir dos bairros vizinhos.",
  },
  topo: {
    sobretitulo: "Como chegar",
    h1: "Como chegar à clínica, na Torre.",
    lead:
      "A clínica fica na Rua Araguatins, 63, na Torre, a uns 120 m da Praça Batista da Silva e a uma esquina da Rua José Bonifácio. Tem estacionamento em frente, e quem vem da Madalena, das Graças ou da Jaqueira chega em poucos minutos.",
    foto: {
      src: "/images/fachada_hero.webp",
      alt: "Fachada da Clínica Veterinária Caroline Keffer vista de frente, com a entrada e o estacionamento",
      posicao: "45% 45%",
      posicaoCelular: "25% 50%",
    },
    mensagemWhatsapp: "Olá! Vim pela página de como chegar do site e queria marcar um horário.",
  },
  blocos: [
    {
      tipo: "rota",
      titulo: "O último trecho é sempre o mesmo.",
      intro: "Venha de onde vier, a chegada é pela Rua José Bonifácio. O botão abre a rota a partir de onde você está.",
      origem: "",
      medidas: [
        { rotulo: "Endereço", valor: "Rua Araguatins, 63" },
        { rotulo: "Bairro", valor: "Torre" },
        // Hífen que não quebra (U+2011): o CEP nunca parte em duas linhas.
        { rotulo: "CEP", valor: "50710‑060" },
      ],
      trajeto: [CHEGADA],
    },
    {
      tipo: "cartoes",
      titulo: "Na chegada.",
      colunas: 3,
      itens: [
        {
          titulo: "Estacionamento",
          texto: "Na calçada em frente à clínica. Se estiver cheio, o do Carrefour da José Bonifácio fica a uns 300 m a pé.",
          icone: "car",
        },
        {
          titulo: "Ponto de referência",
          texto: "Perto da Praça Batista da Silva, a uns 300 m do Hospital Evangélico de Pernambuco.",
          icone: "mapPin",
        },
        {
          titulo: "Horário",
          texto: "Segunda a sexta, das 9h às 19h. Sábado, das 8h às 16h. Domingo, fechado.",
          icone: "clock",
        },
      ],
    },
    {
      tipo: "cartoes",
      titulo: "Saindo dos bairros vizinhos.",
      intro: "Distâncias medidas no OpenStreetMap em 07/12/2026. Cada bairro tem uma página com o caminho rua a rua.",
      colunas: 3,
      itens: [
        { titulo: "Graças", texto: "1,5 km a pé, atravessando a Ponte da Torre.", icone: "bridge", href: "/como-chegar/gracas", rotuloLink: "Página das Graças" },
        { titulo: "Madalena", texto: "Faz divisa com a Torre: 1,9 km de carro pela Av. Visconde de Albuquerque.", icone: "path", href: "/como-chegar/madalena", rotuloLink: "Página da Madalena" },
        { titulo: "Jaqueira e Parnamirim", texto: "Do Parnamirim, 1 km a pé pela ponte da José Bonifácio. Da Jaqueira, 1,8 km.", icone: "tree", href: "/como-chegar/jaqueira-e-parnamirim", rotuloLink: "Página da Jaqueira e do Parnamirim" },
        { titulo: "Zumbi", texto: "2,2 km de carro da Praça das Acácias, saindo pela Caxangá.", icone: "bus", href: "/como-chegar/zumbi", rotuloLink: "Página do Zumbi" },
        { titulo: "Cordeiro", texto: "4,2 km de carro pela Av. do Forte, ou de ônibus a partir do TI Getúlio Vargas.", icone: "path", href: "/como-chegar/cordeiro", rotuloLink: "Página do Cordeiro" },
        { titulo: "Iputinga", texto: "4,7 km de carro, cruzando o Cordeiro pela Av. Maurício de Nassau.", icone: "car", href: "/como-chegar/iputinga", rotuloLink: "Página da Iputinga" },
      ],
    },
  ],
  faq: {
    titulo: "Dúvidas sobre como chegar.",
    resposta:
      "A clínica fica na Rua Araguatins, 63, na Torre, em Recife, e abre de segunda a sexta das 9h às 19h e no sábado das 8h às 16h.",
    itens: [
      {
        pergunta: "Onde fica a Clínica Veterinária Caroline Keffer?",
        resposta:
          "Na Rua Araguatins, 63, na Torre, em Recife (CEP 50710-060), perto da Praça Batista da Silva e da Rua José Bonifácio.",
      },
      perguntaEstacionamento,
      {
        pergunta: "Abre no domingo?",
        resposta:
          "Não. A clínica abre de segunda a sexta, das 9h às 19h, e no sábado, das 8h às 16h. Em urgência com a clínica fechada, procure um plantão veterinário 24h.",
      },
      {
        pergunta: "Quais bairros ficam mais perto?",
        resposta:
          "Graças, Madalena, Jaqueira, Zumbi e Cordeiro fazem divisa com a Torre. O Parnamirim não faz, mas fica a 1 km a pé, do outro lado do Capibaribe.",
      },
    ],
  },
  relacionados: ["consulta", "urgencia", "planos"],
  revisao: PENDENTE,
};
