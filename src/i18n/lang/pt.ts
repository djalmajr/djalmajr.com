import type { UIStrings } from "../types";

export default {
  buttons: {
    backLink: "Voltar para {{section}}",
    goBack: "Voltar",
    nextPost: "Próximo post",
    previousPost: "Post anterior",
    rss: "Feed RSS",
    sharePost: "Compartilhar:",
    shareVia: "Compartilhar via {{platform}}",
    themeToggle: "Alternar tema",
    view: "Ver",
    viewExternal: "Ver original",
  },
  footer: {
    allRights: "Todos os direitos reservados.",
    builtWith: "Feito com",
    devSite: "Visite meu site de dev",
  },
  nav: {
    cv: "CV",
    dev: "Dev",
    home: "Início",
    posts: "Blog",
    projects: "Portfólio",
    tags: "Tags",
  },
  notFound: {
    goHome: "Voltar para o início",
    message: "Página não encontrada",
    title: "404: Página não encontrada",
  },
  pages: {
    cvSubtitle: "Um pouco da minha trajetória.",
    cvTitle: "Currículo",
    education: "Formação",
    experience: "Experiência profissional",
    homeSubtitle: "",
    homeTitle: "Início",
    postsSubtitle: "Notas pessoais, ideias e coisas que me interessam.",
    postsTitle: "Blog",
    projectsSubtitle:
      "Uma seleção de coisas que construí e que valem menção — há muitas outras.",
    projectsTitle: "Portfólio",
    skills: "Habilidades",
    tagsSubtitle: "Navegue pelo conteúdo por tópico.",
    tagsTitle: "Tags",
  },
  pagination: {
    next: "Mais antigos",
    page: "Página {{current}} de {{total}}",
    prev: "Mais recentes",
  },
  sidebar: {
    socialLinks: "Redes sociais",
  },
  tags: {
    label: "Tags",
    taggedWith: 'Conteúdo com a tag "{{tag}}"',
    uniqueTopics: "{{count}} tópicos únicos",
  },
} satisfies UIStrings;
