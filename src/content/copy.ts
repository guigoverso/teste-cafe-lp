// Todo o texto da página vem daqui. Itens [CONFIRMAR: ...] dependem do cliente.

// TODO: substituir pelo número real (só dígitos, com DDD) quando o cliente confirmar.
export const WHATSAPP_NUMERO = '[CONFIRMAR: DDD+número]'

export function whatsappLink(mensagem: string): string {
  return `https://wa.me/55${encodeURIComponent(WHATSAPP_NUMERO)}?text=${encodeURIComponent(mensagem)}`
}

const MSG_RESERVA = 'Olá! Quero reservar uma mesa.'
const MSG_DUVIDA = 'Olá! Tenho uma dúvida.'

export const links = {
  formulario: '#formulario',
  whatsappReserva: whatsappLink(MSG_RESERVA),
  whatsappDuvida: whatsappLink(MSG_DUVIDA),
}

export type Cta = { label: string; href: string; externo?: boolean }

/**
 * true enquanto o href depende de dado do cliente ([CONFIRMAR: ...], inclusive codificado
 * em URL, como no número do WhatsApp). Links pendentes não são renderizados como link:
 * botões somem e links de texto viram texto simples, até o dado ser preenchido aqui.
 */
export function linkPendente(href: string): boolean {
  return /\[CONFIRMAR|%5BCONFIRMAR/i.test(href)
}

export const marca = {
  nome: '[CONFIRMAR: nome da cafeteria]',
  tagline: 'Café especial · Campinas',
}

export const header = {
  navLabel: 'Seções',
  nav: [
    { label: 'O lugar', href: '#experiencia' },
    { label: 'O café', href: '#cafe' },
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'Como reservar', href: '#como-reservar' },
    { label: 'Onde estamos', href: '#localizacao' },
  ],
  cta: { label: 'Reservar minha mesa', href: links.formulario } as Cta,
}

export const hero = {
  eyebrow: 'Cafeteria artesanal · Campinas',
  // O h1 é renderizado como headline + " " + headlineDestaque (destaque em <em>).
  headline: 'Café especial, moído na hora.',
  headlineDestaque: 'Sua mesa, garantida.',
  etiqueta: 'Reserve em menos de 1 minuto',
  subheadline:
    'Grãos selecionados, preparo artesanal e um lugar feito para ficar, em [CONFIRMAR: bairro], Campinas. Reserve em menos de um minuto.',
  selosLabel: 'Destaques',
  selos: [
    'Grãos especiais [CONFIRMAR: pontuação, ex. 84+ pontos]',
    'Métodos filtrados e espresso',
    'Reserva por formulário ou WhatsApp',
  ],
  ctaPrincipal: { label: 'Reservar minha mesa', href: links.formulario } as Cta,
  ctaSecundario: { label: 'Reservar pelo WhatsApp', href: links.whatsappReserva, externo: true } as Cta,
}

export const experiencia = {
  eyebrow: 'O lugar',
  headline: 'Um lugar para sentar, conversar e ficar mais um pouco',
  subheadline: 'Do café da manhã sem pressa ao encontro com os amigos no fim de semana.',
  ocasioes: [
    {
      titulo: 'Café da manhã e brunch',
      texto:
        'Comece o dia com calma: café coado na hora e [CONFIRMAR: itens do cardápio, ex. pão de fermentação natural, pão de queijo].',
    },
    {
      titulo: 'Encontros a dois',
      texto: 'Mesa tranquila, boa luz e um café para dividir a conversa.',
    },
    {
      titulo: 'Amigos e família',
      texto: 'Grupos de até [CONFIRMAR: capacidade máxima por reserva] pessoas, com mesas reservadas.',
    },
    {
      titulo: 'Trabalho e reuniões',
      texto: '[CONFIRMAR: Wi-Fi e tomadas disponíveis] para uma reunião informal ou uma tarde de foco.',
    },
  ],
  cta: { label: 'Escolher data e horário', href: links.formulario } as Cta,
}

export const cafe = {
  eyebrow: 'O café',
  headline: 'O que tem de especial na sua xícara',
  subheadline: 'Você não precisa entender de café. A gente explica e ajuda a escolher.',
  passos: [
    {
      titulo: 'Grãos selecionados',
      texto:
        'Cafés especiais de [CONFIRMAR: origens/regiões, ex. Sul de Minas, Mogiana] com [CONFIRMAR: pontuação] pontos na avaliação sensorial.',
    },
    {
      titulo: 'Torra fresca',
      texto:
        '[CONFIRMAR: torra própria ou torrefador parceiro], em lotes pequenos, para preservar aroma e doçura.',
    },
    {
      titulo: 'Moído na hora',
      texto: 'Cada xícara é moída e preparada no momento do pedido.',
    },
    {
      titulo: 'Do seu jeito',
      texto:
        'Espresso, cappuccino ou filtrados como [CONFIRMAR: métodos disponíveis, ex. V60, Aeropress, Chemex, prensa francesa]. Conte o que você gosta — mais encorpado, mais frutado — e o barista sugere.',
    },
  ],
  notaTitulo: 'Não toma café?',
  nota: 'Tem [CONFIRMAR: chás, chocolate quente, sucos, opções sem cafeína].',
  cta: { label: 'Reservar e provar', href: links.formulario } as Cta,
}

export type ItemCardapio = { nome: string; descricao: string; preco?: string; selos: string[] }

export const cardapio = {
  eyebrow: 'Cardápio',
  headline: 'Para acompanhar o café',
  subheadline: 'Doces, salgados e opções para quem tem restrição alimentar.',
  // TODO: substituir pelos 4 a 6 itens reais com nome, descrição, preço e selos confirmados.
  itens: [
    { nome: '[CONFIRMAR: item 1]', descricao: '[CONFIRMAR: descrição curta]', preco: '[CONFIRMAR: preço]', selos: [] },
    { nome: '[CONFIRMAR: item 2]', descricao: '[CONFIRMAR: descrição curta]', preco: '[CONFIRMAR: preço]', selos: [] },
    { nome: '[CONFIRMAR: item 3]', descricao: '[CONFIRMAR: descrição curta]', preco: '[CONFIRMAR: preço]', selos: [] },
    { nome: '[CONFIRMAR: item 4]', descricao: '[CONFIRMAR: descrição curta]', preco: '[CONFIRMAR: preço]', selos: [] },
  ] as ItemCardapio[],
  selosLegenda: '[CONFIRMAR: selos existentes — "sem glúten", "sem lactose", "vegano"]',
  ctaCardapio: { label: 'Ver cardápio completo', href: '[CONFIRMAR: URL do cardápio]', externo: true } as Cta,
  ctaReserva: { label: 'Reservar minha mesa', href: links.formulario } as Cta,
}

export const comoReservar = {
  eyebrow: 'Como reservar',
  passoLabel: 'Passo',
  headline: 'Reservar leva menos de um minuto',
  subheadline: 'Escolha o canal que preferir.',
  passos: [
    {
      titulo: 'Escolha data, horário e número de pessoas',
      texto: 'no formulário abaixo — ou mande uma mensagem no WhatsApp.',
    },
    {
      titulo: 'Receba a confirmação',
      texto: 'pelo WhatsApp ou e-mail em até [CONFIRMAR: prazo de resposta].',
    },
    {
      titulo: 'Chegue e aproveite.',
      texto: 'Sua mesa fica reservada por [CONFIRMAR: tolerância de atraso, ex. 15 minutos].',
    },
  ],
  observacao:
    '[CONFIRMAR: política de reservas — dias/horários em que aceita reserva, mínimo/máximo de pessoas, se cobra sinal].',
  ctaFormulario: { label: 'Preencher formulário', href: links.formulario } as Cta,
  ctaWhatsapp: { label: 'Reservar pelo WhatsApp', href: links.whatsappReserva, externo: true } as Cta,
}

export type Depoimento = { texto: string; autor: string; fonte: string }

export const depoimentos = {
  eyebrow: 'Avaliações',
  // Briefing: não publicar sem depoimentos reais autorizados. Mude para true só quando
  // os 3 depoimentos, a nota e o link forem confirmados pelo cliente.
  publicar: false,
  headline: 'Quem já sentou com a gente',
  subheadline: 'Avaliações de clientes [CONFIRMAR: fonte, ex. Google].',
  nota: '[CONFIRMAR: nota e total no Google]',
  itens: [
    { texto: '[CONFIRMAR: depoimento 1 — texto]', autor: '[CONFIRMAR: nome]', fonte: '[CONFIRMAR: fonte]' },
    { texto: '[CONFIRMAR: depoimento 2 — texto]', autor: '[CONFIRMAR: nome]', fonte: '[CONFIRMAR: fonte]' },
    { texto: '[CONFIRMAR: depoimento 3 — texto]', autor: '[CONFIRMAR: nome]', fonte: '[CONFIRMAR: fonte]' },
  ] as Depoimento[],
  cta: { label: 'Ver avaliações no Google', href: '[CONFIRMAR: link do perfil no Google]', externo: true } as Cta,
}

export const faq = {
  eyebrow: 'Dúvidas',
  headline: 'Perguntas frequentes',
  itens: [
    {
      pergunta: 'Preciso reservar ou posso chegar sem reserva?',
      resposta:
        'Pode chegar sem reserva, mas nos fins de semana e feriados a casa costuma encher. Com reserva, sua mesa fica garantida. [CONFIRMAR]',
    },
    {
      pergunta: 'Para quantas pessoas posso reservar?',
      resposta:
        'De [CONFIRMAR: mínimo] a [CONFIRMAR: máximo] pessoas pelo formulário. Para grupos maiores ou eventos, fale com a gente pelo WhatsApp.',
    },
    { pergunta: 'Quanto tempo a mesa fica reservada se eu atrasar?', resposta: '[CONFIRMAR: tolerância].' },
    {
      pergunta: 'Como cancelo ou altero minha reserva?',
      resposta: 'Pelo WhatsApp [CONFIRMAR: número], com pelo menos [CONFIRMAR: antecedência] de antecedência.',
    },
    { pergunta: 'Tem opções sem glúten, sem lactose ou veganas?', resposta: '[CONFIRMAR].' },
    {
      pergunta: 'Não tomo café. Tem outras opções?',
      resposta: '[CONFIRMAR: chás, chocolate quente, sucos, descafeinado].',
    },
    { pergunta: 'Tem estacionamento?', resposta: '[CONFIRMAR: estacionamento próprio, conveniado ou rua].' },
    { pergunta: 'Aceita pets?', resposta: '[CONFIRMAR].' },
    { pergunta: 'Tem Wi-Fi e tomadas para trabalhar?', resposta: '[CONFIRMAR].' },
    { pergunta: 'Vocês vendem café em grãos para levar?', resposta: '[CONFIRMAR].' },
  ],
  cta: { label: 'Ainda tem dúvida? Fale no WhatsApp', href: links.whatsappDuvida, externo: true } as Cta,
}

// Regras do formulário (o servidor repete as mesmas em server/index.js).
export const regrasReserva = {
  // TODO: [CONFIRMAR: antecedência máxima] — briefing sugere 60 dias.
  antecedenciaMaxDias: 60,
  // TODO: [CONFIRMAR: máximo de pessoas por reserva] — briefing sugere 8.
  maxPessoas: 8,
  // TODO: [CONFIRMAR: horário de funcionamento] — intervalos de 30 min; valores provisórios.
  horarioAbertura: '08:00',
  ultimoHorario: '18:00',
}

export const formulario = {
  eyebrow: 'Reserva',
  headline: 'Reserve sua mesa',
  subheadline:
    'Preencha os dados e confirmamos sua reserva pelo WhatsApp ou e-mail. Prefere conversar? Chame no WhatsApp.',
  aviso: 'Este formulário é uma solicitação de reserva: nossa equipe confirma a disponibilidade com você.',
  asideLabel: 'Informações sobre reservas',
  info: 'Reservas de [CONFIRMAR: dias e horários aceitos]. Grupos acima de [CONFIRMAR] pessoas: fale pelo WhatsApp.',
  campos: {
    nome: 'Nome',
    whatsapp: 'WhatsApp',
    whatsappDica: 'Com DDD. Ex.: (19) 91234-5678',
    email: 'E-mail (opcional)',
    data: 'Data',
    horario: 'Horário',
    horarioPlaceholder: 'Selecione',
    horarioDica: 'Horários de exemplo: [CONFIRMAR: funcionamento]',
    pessoas: 'Número de pessoas',
    pessoasPlaceholder: 'Selecione',
    pessoasMais: 'Mais de',
    ocasiao: 'Ocasião (opcional)',
    ocasiaoPlaceholder: 'Selecione',
    ocasioes: ['Café/brunch', 'Encontro', 'Aniversário', 'Trabalho/reunião', 'Outro'],
    observacoes: 'Observações (opcional)',
    observacoesDica: 'Ex.: restrição alimentar, cadeira para bebê, preferência por área externa. Até 500 caracteres.',
    consentimentoAntes: 'Concordo com o uso dos meus dados para confirmar a reserva, conforme a ',
    consentimentoLink: 'Política de privacidade',
    consentimentoDepois: '.',
    honeypot: 'Não preencha este campo',
  },
  grupoGrande: 'Para grupos maiores, fale pelo WhatsApp.',
  grupoGrandeLink: 'Falar no WhatsApp',
  erros: {
    nome: 'Informe seu nome (2 a 80 letras).',
    whatsapp: 'Informe um WhatsApp com DDD (10 ou 11 dígitos).',
    email: 'Informe um e-mail válido.',
    data: 'Escolha uma data a partir de hoje, até 60 dias à frente.',
    horario: 'Escolha um horário.',
    pessoas: 'Escolha o número de pessoas.',
    pessoasMais: 'Para grupos maiores, a reserva é pelo WhatsApp.',
    observacoes: 'Use até 500 caracteres.',
    consentimento: 'É preciso concordar para enviarmos a confirmação.',
    resumo: 'Confira os campos destacados.',
  },
  botao: 'Solicitar reserva',
  botaoEnviando: 'Enviando...',
  sucesso:
    'Pedido de reserva recebido! Vamos confirmar pelo WhatsApp em até [CONFIRMAR: prazo]. Se preferir, fale com a gente agora pelo WhatsApp.',
  erroEnvio: 'Não conseguimos enviar seu pedido agora. Tente de novo em instantes ou reserve pelo WhatsApp.',
  ctaWhatsapp: { label: 'Reservar pelo WhatsApp', href: links.whatsappReserva, externo: true } as Cta,
}

export const localizacao = {
  eyebrow: 'Visite',
  headline: 'Onde estamos',
  subheadline: '[CONFIRMAR: bairro], Campinas – SP',
  itens: [
    { rotulo: 'Endereço', valor: '[CONFIRMAR: rua, número, bairro, CEP]' },
    {
      rotulo: 'Horários',
      valor: '[CONFIRMAR: segunda a sexta], [CONFIRMAR: sábado], [CONFIRMAR: domingo e feriados]',
    },
    { rotulo: 'Estacionamento', valor: '[CONFIRMAR]' },
    { rotulo: 'Acessibilidade', valor: '[CONFIRMAR]' },
  ],
  // TODO: mapa incorporado exige liberar frame-src na CSP; por ora, só o link "Como chegar".
  ctaMapa: { label: 'Como chegar', href: '[CONFIRMAR: link do Google Maps]', externo: true } as Cta,
  mapaCartao: {
    titulo: 'Ver no Google Maps',
    endereco: '[CONFIRMAR: endereço]',
  },
  ctaReserva: { label: 'Reservar minha mesa', href: links.formulario } as Cta,
}

export const ctaFinal = {
  headline: 'O café está passando. Sua mesa está esperando.',
  subheadline: 'Reserve agora e chegue só para aproveitar.',
  ctaPrincipal: { label: 'Reservar minha mesa', href: links.formulario } as Cta,
  ctaSecundario: { label: 'Chamar no WhatsApp', href: links.whatsappReserva, externo: true } as Cta,
}

export const rodape = {
  nome: marca.nome,
  logo: '[CONFIRMAR: logo]',
  endereco: '[CONFIRMAR: endereço resumido]',
  horarios: '[CONFIRMAR: horários resumidos]',
  contatosLabel: 'Contato',
  infoLabel: 'Informações',
  contatos: [
    { label: 'Instagram [CONFIRMAR: @perfil]', href: '[CONFIRMAR: URL do Instagram]', externo: true },
    { label: 'WhatsApp', href: links.whatsappReserva, externo: true },
    { label: 'E-mail [CONFIRMAR]', href: 'mailto:[CONFIRMAR: e-mail]' },
  ] as Cta[],
  cnpj: 'CNPJ [CONFIRMAR, opcional]',
  // Página estática em public/privacidade.html. TODO: [CONFIRMAR] texto revisado/aprovado pelo cliente.
  politica: { label: 'Política de privacidade', href: `${import.meta.env.BASE_URL}privacidade.html` } as Cta,
  copyright: `© ${new Date().getFullYear()} ${marca.nome}. Todos os direitos reservados.`,
  creditosLink: 'Créditos das imagens',
  creditosResumo: 'Fotos: Pixabay (Pixabay Content License).',
  creditosTitulo: 'Créditos das imagens',
  creditosImagem: 'Imagem de',
  creditosNo: 'no',
}

export const fixos = {
  whatsappFlutuante: { label: 'Reservar pelo WhatsApp', href: links.whatsappReserva, externo: true } as Cta,
  barraMobileLabel: 'Reserva rápida',
  barraMobile: [
    { label: 'Reservar', href: links.formulario },
    { label: 'WhatsApp', href: links.whatsappReserva, externo: true },
  ] as Cta[],
}
