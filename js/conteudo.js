// CONTEÚDO DO CLIENTE: trocar só aqui.
// Contato: preencher o que existir. O primeiro preenchido (WhatsApp, Instagram ou email) vira o botão principal e o rodapé se monta sozinho.
// demonstracao: true mostra exemplos no lugar do que está vazio. No site do cliente, usar false: o que estiver vazio não aparece.
const CONTATO = {
  demonstracao: true,
  whatsapp: '',   // só números, com código do país: 5548999999999
  mensagem: 'Olá! Vi o site e queria conversar sobre um projeto.',
  telefone: '',   // como deve aparecer: (48) 99999-9999
  email: '',
  instagram: '',  // sem @
  facebook: '',   // endereço completo da página, igual para os dois abaixo
  linkedin: '',
  pinterest: '',
  endereco: '',   // rua, número, bairro, cidade e estado: vira link para o mapa
  horario: '',
  registro: '',   // CAU no Brasil; número da empresa na Inglaterra
};
// Depoimentos: só reais e autorizados. Vazio = a seção não aparece. Formato: { texto: '', nome: '', projeto: '' }
const DEPOIMENTOS = [];
// Serviços. "projeto" é a posição na lista de js/projetos.js usada como fundo; "foto" (horizontal) substitui o desenho.
const SERVICOS = [
  { nome: 'Projeto arquitetônico', texto: 'Casas, prédios e espaços comerciais, do estudo do terreno aos desenhos da obra.', foto: 'assets/fotos/hero.webp', projeto: 0 },
  { nome: 'Interiores', texto: 'Layout, marcenaria, luz e materiais pensados para a rotina de quem usa.', projeto: 1 },
  { nome: 'Reforma', texto: 'O que manter, o que mudar e em que ordem, antes de quebrar a primeira parede.', projeto: 2 },
  { nome: 'Paisagismo', texto: 'Jardins, varandas e áreas externas que continuam a casa.', projeto: 4 },
  { nome: 'Acompanhamento de obra', texto: 'Visitas para conferir se o que está no desenho é o que está sendo feito.', projeto: 6 },
];
