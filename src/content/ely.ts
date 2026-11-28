import type { ContentStatus } from "@/lib/site-config";

export const heroContent = {
  status: "approved" as ContentStatus,
  heading: ["Encontre um caminho para cuidar das suas emoções", "e lidar com experiências difíceis."],
  description: "Conheça o atendimento emocional online de Ely Oliveira, com a abordagem TRG, acolhimento e respeito à sua história.",
  cta: "Quero dar o primeiro passo",
};

export const aboutContent = {
  status: "approved" as ContentStatus,
  title: "Minha história começou com o amor de mãe.",
  introduction: "Sou Ely Oliveira, terapeuta emocional, e minha caminhada até a TRG nasceu de uma experiência profundamente pessoal.",
  opening: [
    "Sou mãe de duas filhas e, durante muitos anos, acompanhei de perto os desafios que elas enfrentavam. Buscávamos respostas, passávamos por acompanhamentos profissionais e tentávamos compreender o que estava acontecendo.",
    "Quando chegaram novos diagnósticos, senti como se o chão tivesse desaparecido debaixo dos meus pés.",
    "Vieram o medo, a insegurança e, principalmente, a culpa. Eu me perguntava se poderia ter feito alguma coisa diferente, se deveria ter percebido os sinais antes.",
  ],
  continuation: [
    "Mas como eu poderia saber tudo aquilo?",
    "Mesmo diante das dificuldades, continuei buscando o melhor para minhas filhas. Entre consultas, tratamentos e tantas responsabilidades, percebi que eu também precisava de cuidado.",
    "Foi um período emocionalmente muito difícil. Eu precisava encontrar forças para cuidar de mim sem deixar de estar presente para elas.",
    "Até que, em um dia comum, navegando pelas redes sociais, conheci o professor Jair Soares falando sobre a Terapia de Reprocessamento Generativo, a TRG.",
    "Seu convite para conhecer a abordagem despertou algo que eu precisava muito naquele momento: esperança.",
    "Decidi assistir às aulas, conhecer melhor o método e continuar estudando. Primeiro vieram as aulas gratuitas; depois, a formação e o desejo de me aprofundar cada vez mais.",
    "Minha fé em Deus também foi fundamental durante essa caminhada.",
    "O que começou como uma busca por ajuda para minha família se transformou em um novo propósito de vida.",
  ],
  quote: "Foi pelas minhas filhas que cheguei até aqui. E é por pessoas que também enfrentam momentos difíceis que desejo continuar.",
  closing: [
    "Hoje, como terapeuta emocional, quero oferecer um atendimento pautado pelo acolhimento, pela escuta e pelo respeito à história de cada pessoa.",
    "Se você está vivendo uma fase de medo, insegurança, sobrecarga ou sofrimento emocional, quero que saiba que não precisa enfrentar tudo sem apoio.",
  ],
  finalEmphasis: "Eu entendo o quanto pode ser difícil. Também já precisei encontrar forças para recomeçar.",
  blessing: "Seja bem-vindo(a). Que Deus abençoe sua caminhada.",
  video: {
    title: "Conheça mais sobre minha trajetória",
    description: "Neste vídeo, conto um pouco sobre mim e minha trajetória.",
    url: "https://www.instagram.com/reel/DgGYMHJvpAM/",
  },
};

export const trgContent = {
  status: "approved" as ContentStatus,
  title: "Compreender a origem pode transformar o caminho.",
  description: "A Terapia de Reprocessamento Generativo propõe trabalhar experiências emocionais e compreender como elas podem estar relacionadas ao sofrimento vivido no presente.",
  detail: "Um processo de escuta e reprocessamento emocional que considera a história, as experiências e o ritmo de cada pessoa.",
  stages: ["Experiências", "Compreensão", "Continuidade"],
  caption: "Representação artística de conexões e caminhos emocionais.",
  cta: "Quero conhecer o atendimento",
  protocols: [
    { name: "Cronológico", description: "Revê experiências da história de vida em ordem cronológica." },
    { name: "Somático", description: "Explora sensações corporais associadas a experiências emocionais." },
    { name: "Temático", description: "Trabalha temas específicos ou recorrentes na história da pessoa." },
    { name: "Futuro", description: "Aborda medos e preocupações sobre situações futuras." },
    { name: "Potencialização", description: "Propõe visualizar objetivos e reconhecer recursos pessoais para buscá-los." },
  ],
};

type ConfirmedDetail = { status: ContentStatus; text: string };
type CommercialDetails = Partial<Record<
  "sessionPrice" | "payment" | "packages" | "duration" | "scheduling" | "cancellation",
  ConfirmedDetail
>>;

export const attendanceDetails: CommercialDetails = {};
export const initialConversation: ConfirmedDetail = {
  status: "pending",
  text: "Primeira conversa de 15 minutos sem custo.",
};

export const attendanceContent = {
  status: "approved" as ContentStatus,
  title: "Como funciona o atendimento com Ely?",
  paragraphs: [
    "O atendimento de Ely Oliveira é realizado 100% online, permitindo que você participe de um lugar reservado e confortável.",
    "A abordagem utilizada é a Terapia de Reprocessamento Generativo (TRG), que propõe trabalhar experiências emocionais e suas relações com sentimentos e comportamentos atuais.",
    "Durante o processo, você recebe orientações de acordo com a abordagem e pode compartilhar suas experiências respeitando seus limites.",
    "Cada pessoa possui uma história diferente. Por isso, a quantidade de sessões e o acompanhamento são avaliados individualmente, sem promessa de resultados em um prazo determinado.",
  ],
  values: "Para conhecer os valores e as condições do atendimento, entre em contato diretamente com Ely pelo WhatsApp.",
  question: "Dê o primeiro passo com tranquilidade.",
  invitation: "Entre em contato para esclarecer suas dúvidas, entender como funciona o atendimento e conhecer as condições antes de decidir.",
  questionsCta: "Quero tirar minhas dúvidas",
  cta: "Quero falar com a Ely",
};

export const qualificationsContent = {
  status: "approved" as ContentStatus,
  title: "Estudo que acompanha o cuidado.",
  introduction: "Aprendizado contínuo e respeito à história de cada pessoa.",
  note: "Cursos de aperfeiçoamento. Não equivalem à graduação em Psicologia nem conferem o título de psicóloga.",
  courses: [
    { name: "Curso de Aperfeiçoamento em Psicologia Clínica", institution: "Instituto de Ensino e Mentorias do Brasil", date: "21/10/2026", year: "2026", hours: "180 horas", type: "Aperfeiçoamento" },
    { name: "Curso de Aperfeiçoamento em Psicologia Forense", institution: "Instituto de Ensino e Mentorias do Brasil", date: "24/10/2026", year: "2026", hours: "180 horas", type: "Aperfeiçoamento" },
  ],
};

export const faqContent = {
  status: "approved" as ContentStatus,
  title: "Perguntas frequentes",
  introduction: "Um pouco mais de clareza para dar o próximo passo.",
  items: [
    {
      question: "O que é TRG?",
      paragraphs: [
        "TRG significa Terapia de Reprocessamento Generativo.",
        "É uma abordagem desenvolvida pelo psicólogo Jair Soares, que propõe trabalhar experiências emocionais e a maneira como elas se relacionam com sentimentos, reações e padrões de comportamento.",
        "Seu método é organizado em cinco protocolos, voltados à história de vida, às sensações corporais, aos temas emocionais recorrentes, às preocupações com o futuro e ao fortalecimento de recursos pessoais.",
      ],
    },
    {
      question: "Como funciona a TRG?",
      paragraphs: [
        "A TRG utiliza um processo estruturado de reprocessamento emocional.",
        "Durante as sessões, o terapeuta orienta a pessoa a trabalhar lembranças, sensações e experiências emocionais de acordo com os protocolos do método.",
        "O objetivo é explorar como experiências vividas podem estar relacionadas às dificuldades emocionais atuais, respeitando as necessidades e o ritmo de cada pessoa.",
        "O atendimento da Ely acontece totalmente online.",
      ],
    },
    {
      question: "Preciso contar tudo o que sinto ou revelar meus traumas?",
      paragraphs: [
        "Não é necessário contar todos os detalhes íntimos de suas experiências.",
        "Na TRG, a proposta não depende exclusivamente de relatar verbalmente tudo o que aconteceu.",
        "Você poderá compartilhar suas experiências e sentimentos conforme se sentir confortável, mantendo a comunicação necessária para que o atendimento seja conduzido com segurança.",
      ],
    },
    {
      question: "Quantas sessões preciso fazer?",
      paragraphs: [
        "Não existe uma quantidade única de sessões que sirva para todas as pessoas.",
        "A duração do acompanhamento depende das necessidades individuais, da história de vida e de como o processo se desenvolve.",
        "Ao entrar em contato, você poderá conversar com Ely para entender melhor a proposta do atendimento.",
      ],
    },
    {
      question: "Você atende casais?",
      paragraphs: [
        "Sim!",
        "Ely Oliveira também oferece atendimento para casais, de forma totalmente online.",
        "Entre em contato pelo WhatsApp para conhecer a proposta e esclarecer como funciona o acompanhamento.",
      ],
    },
    {
      question: "Como posso saber os valores?",
      paragraphs: ["Você pode entrar em contato diretamente com Ely para conhecer os valores e as condições antes de decidir pelo atendimento."],
    },
    {
      question: "Posso esclarecer minhas dúvidas antes de começar?",
      paragraphs: ["Sim. Você pode conversar com Ely pelo WhatsApp para saber mais sobre o funcionamento do atendimento."],
    },
    {
      question: "O atendimento é online?",
      paragraphs: ["Sim. O atendimento de Ely Oliveira é realizado totalmente online."],
    },
  ],
  ctaTitle: "Ainda tem dúvidas?",
  ctaText: "Converse com Ely Oliveira pelo WhatsApp e conheça melhor seu atendimento.",
  cta: "Quero esclarecer minhas dúvidas",
};

export const closingContent = {
  title: "Seu próximo passo pode começar com uma conversa.",
  description: "Conheça o atendimento de Ely Oliveira, esclareça suas dúvidas e descubra se essa proposta faz sentido para você.",
  cta: "Quero dar o primeiro passo",
};

export const footerContent = {
  status: "approved" as ContentStatus,
  heading: "O cuidado pode começar com uma conversa.",
  subheading: "Conheça o atendimento de Ely Oliveira e descubra como dar o próximo passo.",
  tagline: "Acolhimento, escuta e respeito à sua história.",
  cta: "Começar uma conversa pelo WhatsApp",
};
