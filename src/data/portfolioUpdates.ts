import type { PortfolioData, ProjectItem } from "./portfolioData";

export const personalProjects: ProjectItem[] = [
  {
    id: "portfolio-kemi", featured: true, title: "Meu portfólio",
    category: "dados-ia", categoryLabel: "Produto digital & IA", year: "2026",
    tagline: "Minha primeira experiência com vibe coding, conectando front-end, back-end, banco de dados e integrações.",
    image: "/assets/projects/portfolio-kemi.jpg", role: "Concepção do produto & construção com IA",
    clientOrContext: "Projeto pessoal",
    overview: "Este portfólio foi minha primeira experiência com vibe coding. Pensei o front-end, o back-end, o banco de dados e os conectores para reunir minha trajetória, formações e projetos em um produto que posso atualizar.",
    challenge: "Apresentar informações profissionais com clareza e permitir a atualização contínua do conteúdo.",
    solution: "Concepção das conexões entre interface, back-end e banco de dados, com construção apoiada por IA. O resultado é uma interface responsiva, com navegação por seções, modo noturno e área administrativa conectada ao Supabase.",
    results: ["Portfólio publicado na Vercel.", "Conteúdo editável por uma conta administradora.", "Navegação responsiva e modo noturno."],
    tools: ["Vibe coding", "IA generativa", "React", "Supabase", "Vercel"],
  },
  {
    id: "aliadas", title: "aliadas: conexões profissionais entre mulheres",
    category: "dados-ia", categoryLabel: "Produto digital & IA", year: "2026",
    tagline: "MVP que conecta universitárias e profissionais para conversas de carreira, com recomendação por habilidades apoiada por IA.",
    image: "/assets/projects/aliadas.webp", role: "Concepção do produto & construção com IA",
    clientOrContext: "Projeto autoral",
    overview: "A aliadas é um MVP de conexões profissionais entre mulheres universitárias e profissionais de qualquer área, incluindo mulheres cis e trans e pessoas não binárias. A proposta é facilitar uma conversa profissional útil, sem ser rede social, terapia ou mentoria formal.",
    challenge: "Ajudar quem está começando a encontrar a pessoa certa para uma conversa de carreira, protegendo dados pessoais e mantendo a decisão nas mãos das participantes.",
    solution: "Jornada curta: perfil em uma página, objetivo escrito, sugestão de habilidades pelo Gemini com confirmação humana, indicação de uma pessoa, convite revisado pela usuária e aceite mútuo antes de liberar canais externos (LinkedIn, WhatsApp, e-mail ou Meet). A IA recebe apenas objetivo e habilidades, sem nomes ou contatos; sem IA, uma regra determinística assume. Construído com React, TypeScript, Supabase (RLS e Edge Functions) e publicado na Vercel. Acesse: https://aliadas-indol.vercel.app",
    results: [
      "MVP publicado na Vercel com cadastro, perfil, convites e avaliação das conversas.",
      "Recomendação por habilidades com Gemini, plano B sem IA e limites de uso para operar sem custos.",
      "Privacidade por padrão: regras de acesso no banco e contatos liberados só após aceite mútuo.",
      "Painel administrativo com métricas, consumo da IA e exportações para validação.",
    ],
    tools: ["Vibe coding", "Gemini", "React", "TypeScript", "Supabase", "Vercel"],
  },
  {
    id: "agente-gi", title: "Agente Gi: inglês com IA",
    category: "dados-ia", categoryLabel: "IA & Aprendizagem", year: "2026",
    tagline: "Agente de IA criado no Gemini para apoiar meus estudos de inglês.",
    image: "/assets/projects/agente-gi.webp", role: "Criadora", clientOrContext: "Projeto pessoal de aprendizagem",
    overview: "Agente de IA chamado Gi, criado no Gemini para apoiar meus estudos de inglês.",
    challenge: "Usar inteligência artificial como apoio à minha rotina de estudos de inglês.",
    solution: "Criação de um agente no Gemini voltado ao estudo de inglês. Acesse: https://gemini.google.com/gem/1LbceA06YOwXQ-_ZtgwmIqwKuNAQifuko?usp=sharing",
    results: ["Agente Gi criado no Gemini para apoiar meus estudos de inglês."],
    tools: ["Gemini", "IA generativa"],
  },
];

// Upgrade the original publication without replacing custom fields or projects.
// Only seed new projects for the original revision; later admin deletions stay deleted.
export function applyPortfolioUpdates(input: PortfolioData, seedProjects = false): PortfolioData {
  const data = structuredClone(input);
  data.personal.metrics = data.personal.metrics.map(metric => metric.value === "Banco Bradesco"
    ? { value: "2 formações", label: "RH & Marketing", detail: "Pessoas, negócios e estratégia" } : metric);
  data.personal.bioParagraphs = data.personal.bioParagraphs.map(paragraph => paragraph
    .replace("ferramentas analíticas como Power BI, inteligência artificial generativa", "dashboards criados com apoio de IA, inteligência artificial generativa"));
  data.experiences = data.experiences.map(experience => ({ ...experience,
    skills: experience.skills.map(skill => skill === "Power BI" ? "Dashboards com IA" : skill),
  }));
  const removed = new Set(["Análise de Indicadores (KPIs/OKRs)", "Adobe Photoshop & Illustrator", "Miro & Facilitação de Ideação"]);
  data.skills = data.skills.map(group => ({ ...group,
    items: group.items.filter(skill => !removed.has(skill.name)).map(skill => ({ ...skill,
      name: skill.name === "Power BI & Dashboards" ? "Dashboards com apoio de IA" : skill.name,
    })),
  }));
  data.projects = data.projects.map(project => project.id === "portfolio-kemi" && project.featured === undefined ? { ...project, featured: true } : project);
  data.projects = data.projects.map(project => {
    if (project.id === "portfolio-kemi") return { ...project,
      title: project.title === "Meu portfólio: primeira experiência com vibe coding" ? "Meu portfólio" : project.title,
      image: project.image === "/assets/projects/portfolio-kemi.svg" ? "/assets/projects/portfolio-kemi.jpg" : project.image,
    };
    if (project.id === "agente-gi") return { ...project,
      year: project.year || "2026",
      image: project.image === "/assets/projects/agente-gi.svg" ? "/assets/projects/agente-gi.webp" : project.image,
    };
    return project;
  });
  data.projects = data.projects.map(project => project.id === "dados-automacao-ia" ? {
    ...project,
    tagline: project.tagline.replace("Painéis de acompanhamento em Power BI", "Dashboards criados com apoio de IA"),
    solution: project.solution.replace("Desenvolvimento de dashboards interativos no Power BI conectados a fontes de dados consolidadas", "Criação de dashboards com apoio de IA para visualizar dados consolidados"),
    tools: project.tools.filter(tool => !["Power BI", "DAX"].includes(tool)),
  } : project);
  if (seedProjects) {
    for (const project of personalProjects) {
      if (!data.projects.some(existing => existing.id === project.id)) data.projects.push(structuredClone(project));
    }
  }
  return data;
}
