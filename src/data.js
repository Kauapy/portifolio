// ============================================================
// EDITE ESTE ARQUIVO para atualizar as informações do site.
// Nenhum outro arquivo precisa ser alterado para mudar textos,
// skills ou projetos.
// ============================================================

export const profile = {
  name: 'Kauã Miranda',
  handle: '@Kauapy',
  roles: [
    'Desenvolvedor Front-end',
    'Estudante de React & TypeScript',
    'Explorando o Back-end',
    'Apaixonado por interfaces',
  ],
  bio: [
    'Sou estudante de desenvolvimento web com foco em React e TypeScript. Tenho uma base sólida em HTML, CSS e JavaScript e estou expandindo meus conhecimentos para o back-end com Node.js, MySQL e MongoDB.',
    'Gosto de transformar ideias em interfaces funcionais e bem construídas. Cada projeto no meu GitHub é um passo da minha evolução — de páginas estáticas a aplicações completas com banco de dados.',
  ],
  facts: [
    { label: 'Repositórios públicos', value: '87+' },
    { label: 'Foco atual', value: 'React + TS' },
    { label: 'Próximo passo', value: 'Node.js' },
    { label: 'Disponível para', value: 'Estágio / Jr' },
  ],
  email: 'kauadecarvalho20@gmail.com',
  github: 'https://github.com/Kauapy',
  linkedin: '', // adicione a URL do seu LinkedIn aqui quando quiser exibir
};

export const skills = [
  { name: 'JavaScript', icon: 'JS', level: 85, since: 'Base sólida', color: 'var(--yellow)' },
  { name: 'TypeScript', icon: 'TS', level: 70, since: 'Foco atual', color: 'var(--blue)' },
  { name: 'React', icon: '⚛', level: 75, since: 'Foco atual', color: 'var(--blue)' },
  { name: 'HTML5', icon: '<>', level: 90, since: 'Base sólida', color: 'var(--pink)' },
  { name: 'CSS3', icon: '#', level: 85, since: 'Base sólida', color: 'var(--green)' },
  { name: 'Vue.js', icon: 'V', level: 55, since: 'Explorando', color: 'var(--green)' },
  { name: 'Node.js', icon: '⬢', level: 50, since: 'Aprendendo', color: 'var(--green)' },
  { name: 'MySQL', icon: '▤', level: 50, since: 'Aprendendo', color: 'var(--blue)' },
  { name: 'MongoDB', icon: '◈', level: 45, since: 'Aprendendo', color: 'var(--green)' },
  { name: 'Git & GitHub', icon: '⎇', level: 80, since: 'Uso diário', color: 'var(--pink)' },
];

export const projects = [
  // Projetos comerciais (sem link público): url: null mostra o selo
  // "COMERCIAL" e "código privado". AJUSTE as descrições e tags abaixo
  // com o que cada projeto realmente faz/usa.
  {
    title: 'Chaveamento de Torneios',
    description:
      'Sistema de chaveamento de torneios com geração de confrontos e acompanhamento das fases. Projeto em desenvolvimento para comercialização.',
    tags: [],
    url: null,
    accent: 'var(--yellow)',
  },
  {
    title: 'MPTEAM',
    description:
      'Projeto em desenvolvimento para comercialização. (Edite esta descrição em src/data.js contando o que ele faz!)',
    tags: [],
    url: null,
    accent: 'var(--pink)',
  },
  {
    title: 'TaskFlow',
    description:
      'Gerenciador de tarefas construído em TypeScript, com organização de fluxos de trabalho e interface interativa.',
    tags: ['TypeScript', 'React'],
    url: 'https://github.com/Kauapy/taskflow',
    accent: 'var(--yellow)',
  },
  {
    title: 'SAPE',
    description:
      'Sistema completo em React + TypeScript com Vite e Tailwind CSS, aplicando componentização, tipagem forte e boas práticas.',
    tags: ['React', 'TypeScript'],
    url: 'https://github.com/Kauapy/SAPE',
    accent: 'var(--blue)',
  },
  {
    title: 'Venda de Livros',
    description:
      'Aplicação full-stack de livraria: front-end em React com styled-components consumindo uma API própria em Express via axios.',
    tags: ['React', 'Node.js', 'JavaScript'],
    url: 'https://github.com/Kauapy/venda-livros',
    accent: 'var(--pink)',
  },
  {
    title: 'Eventify',
    description:
      'Aplicação de eventos em React com navegação entre páginas via React Router e consumo de API com axios.',
    tags: ['React', 'JavaScript'],
    url: 'https://github.com/Kauapy/eventify',
    accent: 'var(--green)',
  },
  {
    title: 'EventHub',
    description:
      'API REST de eventos construída em Node.js com Express, Sequelize e SQLite, incluindo autenticação com JWT.',
    tags: ['Node.js', 'JavaScript'],
    url: 'https://github.com/Kauapy/eventHub',
    accent: 'var(--blue)',
  },
  {
    title: 'Café com Design',
    description:
      'Projeto full-stack com front-end em React e servidor em Express, unindo design de interface e integração com back-end.',
    tags: ['React', 'Node.js'],
    url: 'https://github.com/Kauapy/cafe-com-design',
    accent: 'var(--yellow)',
  },
  {
    title: 'Biblioteca Vue',
    description:
      'Aplicação de gerenciamento de biblioteca construída com Vue.js, com cadastro e controle de livros.',
    tags: ['Vue'],
    url: 'https://github.com/Kauapy/biblioteca-vue',
    accent: 'var(--green)',
  },
];

export const projectFilters = ['Todos', 'React', 'TypeScript', 'JavaScript', 'Node.js', 'Vue'];
