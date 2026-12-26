// CONTEÚDO DO CLIENTE: trocar só aqui.
// Contato: preencher o que existir. O primeiro preenchido vira o botão principal (WhatsApp no Brasil, Instagram ou email fora).
const CONTATO = {
  whatsapp: '',   // só números, com código do país: 5548999999999
  mensagem: 'Olá! Vi o site e queria conversar sobre um projeto.',
  instagram: '',  // sem @
  email: '',
  cidade: '',
};
// Depoimentos: só reais e autorizados. Vazio = a seção não aparece. Formato: { texto: '', nome: '', projeto: '' }
const DEPOIMENTOS = [];
// Serviços. "projeto" é a posição na lista de js/projetos.js usada como fundo; "foto" (horizontal) substitui o desenho.
const SERVICOS = [
  { nome: 'Projeto arquitetônico', texto: 'Casas, prédios e espaços comerciais, do estudo do terreno aos desenhos da obra.', projeto: 0 },
  { nome: 'Interiores', texto: 'Layout, marcenaria, luz e materiais pensados para a rotina de quem usa.', projeto: 1 },
  { nome: 'Reforma', texto: 'O que manter, o que mudar e em que ordem, antes de quebrar a primeira parede.', projeto: 3 },
  { nome: 'Paisagismo', texto: 'Jardins, varandas e áreas externas que continuam a casa.', projeto: 7 },
  { nome: 'Acompanhamento de obra', texto: 'Visitas para conferir se o que está no desenho é o que está sendo feito.', projeto: 5 },
];
