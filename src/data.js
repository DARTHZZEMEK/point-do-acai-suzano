export const BUSINESS = {
  slug: 'point-do-acai-suzano',
  storageKey: 'point_do_acai_cart_v1',
  name: 'Point Do Açaí',
  shortName: 'Point Do Açaí',
  neighborhood: 'Miguel Badra · Suzano - SP',
  tagline: 'Nota 4,8 no Google: açaí cremoso montado do seu jeito, lanches na chapa, pastéis quentinhos, batata frita e salgados todos os dias.',
  heroImage: '/images/hero-acai.webp',
  heroAlt: 'Açaí cremoso na tigela com banana, granola e acompanhamentos do Point Do Açaí em Suzano',
  heroOverlay:
    'linear-gradient(100deg,rgba(20,12,26,0.93)_0%,rgba(20,12,26,0.74)_52%,rgba(20,12,26,0.44)_100%)',
  address: 'Av. Miguel Badra — Badra, Suzano - SP (CEP 08690-010)',
  mapsUrl:
    'https://www.google.com/maps/place/Point+Do+A%C3%A7a%C3%AD/@-23.5250696,-46.3095469,14z/data=!4m10!1m2!2m1!1sa%C3%A7a%C3%AD+lanchonete+Suzano+SP!3m6!1s0x94ce7ba28568e609:0x8fe45f7adfa46dd2!8m2!3d-23.4953256!4d-46.3163784',
  hoursText: 'Todos os dias · 11h às 23h',
  openLabel: 'Aberto agora',
  closedLabel: 'Abre às 11h',
  rating: '4,8',
  ratingLabel: '4,8 no Google (50 avaliações) · Miguel Badra',
  // WhatsApp de demonstração (substituir por 5511958901557 na ativação oficial do Point Do Açaí)
  whatsapp: '5511977044976',
  primaryCta: { label: 'Monte seu Açaí', categoryId: 'acai' },
  secondaryCta: { label: 'Lanches, Pastéis & Salgados', categoryId: 'lanches' },
  searchPlaceholder: 'Buscar açaí, leite ninho, nutella, x-bacon, pastel, coxinha, batata...',
  emptySearchHint: 'Tente buscar por açaí, tigela, x-bacon, pastel, coxinha ou batata.',
  footerSubtext: 'Aberto todos os dias das 11h às 23h na Av. Miguel Badra — balcão, retirada e entrega.',
  paymentSummary: 'Pix, Crédito, Débito e Dinheiro',
  orderTypes: [
    { id: 'delivery', label: 'Entrega' },
    { id: 'retirada', label: 'Retirada' },
    { id: 'mesa', label: 'No balcão' },
  ],
  payments: ['Pix', 'Crédito', 'Débito', 'Dinheiro'],
  highlights: [
    'Monte seu Açaí no copo (300ml, 500ml ou 700ml) com adicionais que somam sozinhos',
    'Lanches na chapa, pastéis fritos na hora, batata frita e coxinhas',
    'Atendimento diário das 11h às 23h com pedido organizado no WhatsApp',
  ],
  upgradeOffer: null,
  tutorialTitle: 'Como este cardápio faz o Point Do Açaí vender mais',
  tutorialSteps: [
    {
      id: 'maps',
      iconName: 'smartphone',
      badge: '1 · Link oficial no Google Maps (4,8 ★)',
      title: 'Cliente escolhe o tamanho e os adicionais sem precisar perguntar',
      desc: 'Quem busca açaí ou lanche no Miguel Badra vê seu perfil 4,8 ★, mas ainda não tem cardápio interativo. Agora o cliente monta o copo de açaí com os adicionais pagos e já envia pronto pro WhatsApp.',
      tip: 'Funciona no Google Maps, Instagram, WhatsApp e QR Code no balcão.',
    },
    {
      id: 'ticket',
      iconName: 'trending',
      badge: '2 · Adicionais de Açaí + salgados que aumentam o ticket',
      title: 'Leite Ninho, Nutella, Morango e Coxinha vendem sozinhos',
      desc: 'Cada adicional marcado (Leite Ninho, Nutella, Paçoca, Morango) soma na hora no valor do copo — aumentando muito o ticket médio sem depender da atendente ficar listando opções.',
      tip: 'Mais faturamento por copo de açaí e menos tempo no chat.',
    },
    {
      id: 'whatsapp',
      iconName: 'message',
      badge: '3 · Pedido mastigado direto no WhatsApp',
      title: 'Zero erro de montagem nos adicionais',
      desc: 'O pedido chega separado item por item com tamanho do copo, frutas, coberturas, lanche, entrega/retirada e pagamento.',
      sample: [
        '*NOVO PEDIDO - POINT DO AÇAÍ*',
        '*Cliente:* Larissa · *Modalidade:* Entrega',
        '- 1x Copo de Açaí Tradicional 500ml (R$ 22,00)',
        '   > Banana + Granola + Leite Condensado',
        '   > + Creme de Avelã / Nutella (+R$ 5,00)',
        '- 1x Combo 2 Coxinhas de Frango c/ Catupiry (R$ 16,00)',
        '*Total:* R$ 43,00 · *Pagamento:* Pix',
      ].join('\n'),
    },
    {
      id: 'lucro',
      iconName: 'zap',
      badge: '4 · Zero comissão + manutenção mensal',
      title: '100% do lucro fica com o Point Do Açaí',
      desc: 'Sem pagar comissão para apps de entrega. Na ativação, colocamos seus preços exatos e mantemos tudo atualizado todo mês pelo WhatsApp.',
      tip: 'Teste agora montar um Açaí com adicionais!',
    },
  ],
}

export const CATEGORIES = [
  { id: 'acai', name: 'Açaí do Seu Jeito', subtitle: 'Copo ou tigela bem servido com frutas e acompanhamentos' },
  { id: 'lanches', name: 'Lanches, Pastéis & Salgados', subtitle: 'Lanches na chapa, pastéis fritos na hora, batata frita e coxinhas' },
  { id: 'bebidas', name: 'Bebidas', subtitle: 'Refrigerantes, sucos e água bem gelada' },
]

export const FEATURED_IDS = ['acai-500', 'acai-tigela', 'coxinha-catupiry', 'pastel-point']
export const CROSS_SELL_DRINK_IDS = ['refri-lata', 'agua-mineral']

const ACAI_GRATIS = {
  id: 'acai-gratis',
  label: 'Acompanhamentos inclusos',
  hint: 'Grátis · Até 3',
  type: 'multi',
  defaults: [0, 1, 2],
  choices: ['Banana fatiada', 'Granola crocante', 'Leite condensado', 'Paçoca'],
}

const ACAI_PAGOS = {
  id: 'acai-pagos',
  label: 'Adicionais especiais',
  hint: 'Opcional · Pago',
  type: 'multi',
  defaults: [],
  choices: [
    { label: 'Leite Ninho em pó', delta: 3 },
    { label: 'Morango fresco', delta: 4 },
    { label: 'Creme de Avelã (Nutella)', delta: 5 },
    { label: 'Ovomaltine / Bis', delta: 3.5 },
  ],
}

export const ITEMS = [
  {
    id: 'acai-500',
    category: 'acai',
    name: 'Copo de Açaí Montado',
    price: 17.0,
    tag: 'Mais pedido',
    image: '/images/acai-copo.webp',
    desc: 'Açaí cremoso no ponto certo — escolha o tamanho (300ml, 500ml ou 700ml) e seus acompanhamentos.',
    options: [
      {
        id: 'tam-acai',
        label: 'Tamanho do copo',
        hint: 'Escolha 1',
        type: 'single',
        defaults: [1],
        choices: [
          { label: 'Copo 300ml', delta: 0 },
          { label: 'Copo 500ml', delta: 5 },
          { label: 'Copo 700ml', delta: 11 },
        ],
      },
      ACAI_GRATIS,
      ACAI_PAGOS,
    ],
  },
  {
    id: 'acai-tigela',
    category: 'acai',
    name: 'Açaí na Tigela Especial c/ Frutas',
    price: 24.0,
    tag: 'Caprichado',
    image: '/images/acai-tigela.webp',
    desc: 'Tigela generosa de açaí puro batido com banana, granola, coco ralado e leite condensado.',
    options: [ACAI_GRATIS, ACAI_PAGOS],
  },
  {
    id: 'acai-premium',
    category: 'acai',
    name: 'Açaí Tradicional c/ Granola',
    price: 20.0,
    image: '/images/acai-banana.webp',
    desc: 'Açaí cremoso servido com granola crocante à parte e fruta da estação.',
    options: [ACAI_PAGOS],
  },
  {
    id: 'coxinha-catupiry',
    category: 'lanches',
    name: 'Coxinha de Frango c/ Catupiry',
    price: 8.0,
    tag: 'Quentinha',
    image: '/images/coxinha.webp',
    desc: 'Massa macia e crocante por fora recheada com frango temperado e catupiry cremoso.',
  },
  {
    id: 'pastel-point',
    category: 'lanches',
    name: 'Pastel Frito na Hora',
    price: 10.0,
    image: '/images/pastel.webp',
    desc: 'Pastel crocante nos sabores Carne, Queijo, Pizza ou Frango c/ Catupiry.',
    options: [
      { id: 'sabor-p', label: 'Escolha o sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Carne', 'Queijo', 'Pizza', 'Frango c/ Catupiry'] },
    ],
  },
  {
    id: 'batata-point',
    category: 'lanches',
    name: 'Batata Frita (Tradicional ou Cheddar/Bacon)',
    price: 16.0,
    image: '/images/fritas-cheddar.webp',
    desc: 'Porção sequinha e crocante para dividir.',
    options: [
      { id: 'ver-batata', label: 'Opção', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'Tradicional', delta: 0 }, { label: 'Com Cheddar e Bacon', delta: 8 }] },
    ],
  },
  {
    id: 'x-bacon-point',
    category: 'lanches',
    name: 'X-Bacon / X-Salada na Chapa',
    price: 22.0,
    image: '/images/x-bacon.webp',
    desc: 'Hambúrguer na chapa com queijo derretido, salada e bacon opcional.',
    options: [
      { id: 'ver-l', label: 'Opção', hint: 'Escolha 1', type: 'single', defaults: [0], choices: [{ label: 'X-Salada', delta: -3 }, { label: 'X-Bacon', delta: 0 }, { label: 'X-Tudo', delta: 6 }] },
    ],
  },
  {
    id: 'refri-lata',
    category: 'bebidas',
    name: 'Refrigerante Lata 350ml',
    price: 7.0,
    image: '/images/refri-lata.webp',
    desc: 'Refrigerante bem gelado.',
    options: [{ id: 'sabor', label: 'Sabor', hint: 'Escolha 1', type: 'single', defaults: [0], choices: ['Coca-Cola', 'Guaraná Antarctica', 'Fanta Laranja', 'Sprite'] }],
  },
  {
    id: 'agua-mineral',
    category: 'bebidas',
    name: 'Água Mineral 500ml',
    price: 4.0,
    image: '/images/agua.webp',
    desc: 'Com ou sem gás.',
  },
]

export function formatBRL(value) {
  return Number(value).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function isOpenNow() {
  const h = new Date().getHours()
  return h >= 11 && h < 23
}
