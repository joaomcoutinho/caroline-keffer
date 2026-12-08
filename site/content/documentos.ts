/**
 * DOCUMENTOS DO SITE: política de privacidade e termos de uso (01/10/2026).
 *
 * Régua: módulo 06 da checklist-final (LGPD).
 * - O site NÃO carrega rastreador nem cookie (conferido no código e no
 *   navegador em 01/10/2026): sem banner, porque não há o que consentir
 *   (T-04/GL-02). A política existe porque a clínica TRATA dado pessoal no
 *   atendimento pelo WhatsApp e pelo telefone (0.3).
 * - As sete informações do art. 9º (L-08), com prazo NUMÉRICO (L-12 proíbe
 *   "pelo tempo necessário"): o prontuário segue a Resolução CFMV nº
 *   1.321/2020, art. 9º §3º (pelo menos 5 anos após o último atendimento,
 *   conferido no texto consolidado com a Res. 1.653/2025).
 * - Canal do titular identificado na página (L-01, o que a ANPD autua) e
 *   prazo de resposta do art. 19 da LGPD (15 dias).
 * - CNPJ e endereço em destaque (L-10): vêm de `empresa` em content/site.ts.
 *
 * - 28/10/2026: entrou o GA4, só depois do Aceitar (content/medicao.ts). A
 *   seção "Cookies" e "O que o site registra" passaram a dizer isso, e o aviso
 *   com Aceitar e Recusar entrou no mesmo deploy.
 *
 * - 19/11/2026: entrou a contagem de visitas sem cookie (components/ui/ContagemVisitas.tsx), com ou sem aceite;
 *   "O que o site registra" passou a dizer isso, no mesmo deploy.
 *
 * ⚠️ Se entrar pixel, formulário ou mapa embutido, a política muda ANTES do
 * deploy.
 */

import { contato, empresa } from "@/content/site";

export type Documento = {
  caminho: string;
  sobretitulo: string;
  titulo: string;
  seo: { titulo: string; descricao: string };
  atualizadaEm: string;
  intro: string;
  secoes: readonly { titulo: string; paragrafos: readonly string[]; lista?: readonly string[] }[];
  contato: { titulo: string; mensagem: string };
};

const identificacao = [
  empresa.razaoSocial ? `Clínica Veterinária Caroline Keffer (${empresa.razaoSocial})` : "Clínica Veterinária Caroline Keffer",
  empresa.cnpj ? `CNPJ ${empresa.cnpj}` : null,
  `${contato.endereco}, ${contato.bairro}, CEP ${contato.cep}`,
]
  .filter(Boolean)
  .join(", ");

export const politica: Documento = {
  caminho: "/politica-de-privacidade",
  sobretitulo: "Institucional",
  titulo: "Política de privacidade",
  seo: {
    titulo: "Política de privacidade | Clínica Veterinária Caroline Keffer",
    descricao:
      "Como a Clínica Veterinária Caroline Keffer trata os dados de quem visita o site e fala com a clínica pelo WhatsApp: cookies de análise só com o seu aceite, conforme a LGPD.",
  },
  atualizadaEm: "2026-11-20",
  intro:
    "Este site não tem formulário e só usa cookies de análise se você aceitar. Os seus dados pessoais só chegam até a clínica quando você escolhe falar com a gente pelo WhatsApp ou pelo telefone. Abaixo, o que acontece com eles, em linguagem simples.",
  secoes: [
    {
      titulo: "Quem cuida dos seus dados",
      paragrafos: [
        `${identificacao}. A clínica é a responsável (controladora, nos termos da Lei Geral de Proteção de Dados, a Lei 13.709/2018) pelos dados pessoais tratados no atendimento.`,
      ],
    },
    {
      titulo: "Cookies",
      paragrafos: [
        "O site usa um tipo de cookie só, o de análise, e só se você tocar em Aceitar no aviso que aparece na primeira visita. Ele é do Google Analytics e serve para a clínica saber quantas pessoas visitam o site, quais páginas leem e quantas tocam em WhatsApp, Ligar ou Como chegar. Não usamos cookie de anúncio nem de redes sociais.",
        "Esses dados chegam à clínica somados, sem o seu nome nem o seu telefone, e o Google guarda os dados detalhados pelo prazo configurado na conta da clínica (no máximo 14 meses). O Google é a empresa que presta esse serviço e pode tratar esses dados nos Estados Unidos, com as garantias da própria política dele.",
        "Se você recusar, nada muda no site e nenhum cookie de análise é gravado. A sua escolha fica guardada no seu navegador por 12 meses, num cookie que só diz se você aceitou ou recusou. Para mudar de ideia a qualquer momento, toque em Preferências de cookies, no rodapé de qualquer página.",
      ],
    },
    {
      titulo: "O que o site registra",
      paragrafos: [
        "Com ou sem o seu aceite, o site conta as visitas de forma anônima, só em números somados por dia: a cada página aberta ele soma 1 ao total, junto com qual página foi (por exemplo, Banho e tosa), se o aviso de cookies foi aceito, recusado ou ainda não respondido, e se houve toque em WhatsApp, Ligar ou Como chegar. Essa contagem não usa cookie, não grava nada no seu aparelho e não guarda o seu endereço IP nem nada que identifique você ou o seu aparelho. Como a contagem não rastreia nem identifica ninguém, ela vale para todo mundo, inclusive para quem ativa no navegador o pedido para não ser rastreado (Global Privacy Control ou Do Not Track). Visitas de robôs e de servidores automáticos são descartadas. É assim que a clínica sabe quantas pessoas visitam o site no total, inclusive quem recusa os cookies.",
        "Além disso, o site é entregue por um serviço de hospedagem, que anota dados técnicos de acesso, como o endereço IP e o tipo de navegador, para manter o serviço funcionando e seguro, e mede a velocidade das páginas em números somados, também sem cookie. Esses registros ficam com o provedor de hospedagem e não são usados pela clínica para identificar ninguém. Com o aceite, entram também os números de visita do Google Analytics, descritos em Cookies.",
      ],
    },
    {
      titulo: "Quando você fala com a clínica",
      paragrafos: [
        "Ao tocar em um botão de WhatsApp ou de telefone, você sai do site e fala direto com a clínica. Nessa conversa, você pode nos passar o seu nome, o seu telefone e informações sobre o seu pet.",
        "Usamos esses dados só para isto:",
      ],
      lista: [
        "Responder, agendar e confirmar o horário",
        "Atender e acompanhar a saúde do seu pet",
        "Confirmar a cobertura do seu plano de saúde pet, quando você pedir",
        "Manter o prontuário do atendimento, como exige a medicina veterinária",
      ],
    },
    {
      titulo: "Com quem compartilhamos, e para quê",
      paragrafos: [
        "Nunca para venda ou publicidade. Os dados só saem da clínica quando o próprio atendimento exige:",
      ],
      lista: [
        "Com o seu plano de saúde pet, para autorizar e cobrar o que ele cobre",
        "Com laboratórios e profissionais que fazem exames do seu pet, para realizar o exame",
        "Com um hospital 24h, se for preciso encaminhar o seu pet",
      ],
    },
    {
      titulo: "Por quanto tempo guardamos",
      paragrafos: [
        "O prontuário do seu pet, com os dados de quem é responsável por ele, é guardado por pelo menos 5 anos depois do último atendimento, como exige o Conselho Federal de Medicina Veterinária (Resolução CFMV nº 1.321/2020, art. 9º).",
        "Conversas que não viraram atendimento, como uma dúvida ou um pedido de valor, são apagadas em até 12 meses.",
      ],
    },
    {
      titulo: "Como os dados são protegidos",
      paragrafos: [
        "Só a equipe da clínica acessa os dados, e só para as finalidades acima. A clínica responde pelo tratamento que faz e exige o mesmo cuidado de quem recebe dados no atendimento, como o plano e o laboratório.",
      ],
    },
    {
      titulo: "Os seus direitos",
      paragrafos: [
        "A LGPD garante a você, a qualquer momento: confirmar se tratamos dados seus, acessar, corrigir, pedir a anonimização ou a eliminação do que não for mais necessário, pedir a portabilidade, saber com quem compartilhamos e revogar um consentimento que tenha dado.",
      ],
    },
    {
      titulo: "Canal para falar sobre os seus dados",
      paragrafos: [
        `Quem responde pelos dados pessoais é a própria clínica. Para qualquer pedido sobre os seus dados, escreva para ${contato.email} ou fale pelo WhatsApp ${contato.whatsappExibicao}, dizendo que o assunto é dados pessoais. A resposta vem em até 15 dias.`,
        "Se não ficar satisfeito com a resposta, você também pode procurar a Autoridade Nacional de Proteção de Dados (ANPD).",
      ],
    },
    {
      titulo: "Acessibilidade",
      paragrafos: [
        `Se alguma parte deste site não funcionar para você, com leitor de tela, teclado, zoom ou em qualquer aparelho, avise a clínica pelo WhatsApp ${contato.whatsappExibicao} ou pelo e-mail ${contato.email}. A gente corrige e, enquanto isso, passa a informação que você precisa pelo próprio WhatsApp.`,
      ],
    },
    {
      titulo: "Mudanças nesta política",
      paragrafos: [
        "Se o site passar a coletar alguma informação, esta página muda antes, e a data de atualização no topo mostra quando.",
      ],
    },
  ],
  contato: {
    titulo: "Fale com a clínica sobre os seus dados",
    mensagem: "Olá! Vim pela política de privacidade do site e tenho um pedido sobre os meus dados.",
  },
};

export const termos: Documento = {
  caminho: "/termos-de-uso",
  sobretitulo: "Institucional",
  titulo: "Termos de uso",
  seo: {
    titulo: "Termos de uso | Clínica Veterinária Caroline Keffer",
    descricao:
      "As regras de uso do site da Clínica Veterinária Caroline Keffer: conteúdo informativo, agendamento, valores, planos de saúde pet e emergência.",
  },
  atualizadaEm: "2026-10-28",
  intro:
    "O site existe para você conhecer a clínica, tirar dúvidas e chegar até a gente. Estas são as regras de uso dele, curtas e sem letra miúda.",
  secoes: [
    {
      titulo: "O conteúdo informa, não substitui a consulta",
      paragrafos: [
        "Os textos sobre saúde, doenças, exames e vacinas são orientação geral, para ajudar você a reconhecer sinais e saber quando procurar atendimento. Eles não são diagnóstico nem prescrição: o que vale para o seu pet sai da consulta com a veterinária.",
      ],
    },
    {
      titulo: "Emergência",
      paragrafos: [
        "O site não é canal de emergência. A clínica atende urgência até as 18h de segunda a sexta e até as 16h no sábado. Fora disso, ou com a clínica fechada, procure um plantão veterinário 24h e não espere a resposta de uma mensagem.",
      ],
    },
    {
      titulo: "Agendamento",
      paragrafos: [
        "O agendamento é feito pelo WhatsApp ou pelo telefone, e só está confirmado quando a clínica responde com o dia e o horário.",
      ],
    },
    {
      titulo: "Valores e planos de saúde pet",
      paragrafos: [
        "O site não publica preço: o valor de cada atendimento é informado pelo WhatsApp, antes de você vir.",
        "As informações sobre os planos de saúde pet são um resumo de como cada um funciona. Cobertura, carência e coparticipação são as do contrato de cada tutor com o plano, e a clínica confirma antes do atendimento.",
      ],
    },
    {
      titulo: "Fotos, textos e marca",
      paragrafos: [
        "As fotos, os textos, o nome e o logo da Clínica Veterinária Caroline Keffer pertencem à clínica. Não podem ser copiados ou usados em outro lugar sem autorização. As marcas dos planos de saúde pet pertencem às respectivas empresas.",
      ],
    },
    {
      titulo: "Links para outros serviços",
      paragrafos: [
        "Os botões levam ao WhatsApp, ao Google Maps e ao Instagram, que são serviços de outras empresas, com regras e políticas de privacidade próprias.",
      ],
    },
    {
      titulo: "Privacidade",
      paragrafos: [
        "O site só usa cookies de análise se você aceitar, e recusar não muda nada nele. Como isso funciona, e como são tratados os dados que você passa no atendimento, está na política de privacidade.",
      ],
    },
    {
      titulo: "Mudanças nestes termos",
      paragrafos: [
        "Quando estes termos mudarem, a data de atualização no topo mostra quando. Eles seguem a lei brasileira, incluindo o Código de Defesa do Consumidor.",
      ],
    },
  ],
  contato: {
    titulo: "Ficou alguma dúvida?",
    mensagem: "Olá! Vim pelos termos de uso do site e tenho uma dúvida.",
  },
};
