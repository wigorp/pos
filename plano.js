/* =========================================================
   PLANO DE ESTUDOS — área acadêmica

   O conteúdo do plano (etapas, datas, prazos e compras) fica neste arquivo.
   O progresso (etapas concluídas e livros comprados) é gravado no cofre,
   criptografado, pelo botão "Salvar progresso". Carregado depois de painel.js.
========================================================= */

const PLANO_TIPOS = {
  livro: "📘 Livro",
  leve: "📗 Leitura leve",
  curso: "🎓 Curso",
  ingles: "🗣️ Inglês",
  marco: "🚩 Marco"
};

// Preços vistos em 20/12/2026; podem mudar
const PLANO_PRECOS_EM = "20/12/2026";

// Comprar até X dias antes de começar a etapa
const PLANO_ANTECEDENCIA_COMPRA = 14;

// A ordem aqui é a ordem na tela
const PLANO_FASES = [
  {
    id: "f1", titulo: "Fase 1 · Base: Python, algoritmos e dados",
    inicio: "2026-12-21", fim: "2027-05-02",
    resumo: "Vai junto com a disciplina de Python da faculdade. Algoritmos é pré-requisito do MSAI."
  },
  {
    id: "f2", titulo: "Fase 2 · IA aplicada",
    inicio: "2027-05-03", fim: "2027-11-21",
    resumo: "Dá resultado logo no orquestrador e na central de WhatsApp."
  },
  {
    id: "f3", titulo: "Fase 3 · Estatística e Machine Learning",
    inicio: "2027-11-22", fim: "2028-06-11",
    resumo: "Base para o MSAI: fica pronta antes de a turma do outono de 2028 começar. A matemática entra no lugar do curso."
  },
  {
    id: "f4", titulo: "Fase 4 · Engenharia e arquitetura de software",
    inicio: "2028-06-12", fim: "2029-03-04",
    resumo: "Para o Wygo e o Bonfrigo. Se entrar no mestrado em agosto de 2028, o ritmo cai: tudo bem esticar os prazos desta fase."
  },
  {
    id: "paralelo", titulo: "Em paralelo · Inglês e leitura leve",
    inicio: "2026-12-21", fim: "2028-01-31",
    resumo: "Todo dia, durante as fases. Leitura leve: uns 10 minutos por noite, um livro de carreira por vez."
  },
  {
    id: "opcionais", titulo: "Opcionais · só se sobrar tempo",
    resumo: "Repetem conteúdo de outros livros do plano ou só servem para um caso específico. Não entram no total de compras."
  }
];

const PLANO_ITENS = [
  // ---------- Fase 1 ----------
  {
    id: "f1-rotina", fase: "f1", tipo: "marco",
    titulo: "Montar a rotina na agenda",
    oque: "Bloquear os horários fixos da semana (veja \"Rotina e regras\" abaixo) e escolher o horário diário do inglês.",
    inicio: "2026-12-21", fim: "2027-01-03"
  },
  {
    id: "f1-use-a-cabeca", capa: "capas/use-a-cabeca-python.jpg", fase: "f1", tipo: "livro",
    titulo: "Use a Cabeça! Python (Paul Barry)",
    oque: "Livro principal da fase. Fazer todos os exercícios no computador. Entrega: um script Python que resolva algo real num sistema seu.",
    inicio: "2026-12-21", fim: "2027-02-14"
  },
  {
    id: "f1-asimov-python", logo: "capas/logo-asimov.jpg", fase: "f1", tipo: "curso",
    titulo: "Asimov Academy: trilha de Python",
    oque: "Fazer junto com o Use a Cabeça, para praticar e tirar dúvidas.",
    inicio: "2027-01-04", fim: "2027-02-14"
  },
  {
    id: "f1-pense", capa: "capas/pense-em-python.jpg", fase: "f1", tipo: "livro",
    titulo: "Pense em Python (Allen Downey)",
    oque: "Não precisa ler inteiro: fazer os exercícios dos capítulos para fixar o que viu no Use a Cabeça.",
    inicio: "2027-02-15", fim: "2027-03-07"
  },
  {
    id: "f1-algoritmos", capa: "capas/entendendo-algoritmos.jpg", fase: "f1", tipo: "livro",
    titulo: "Entendendo Algoritmos, 2ª ed. (Aditya Bhargava)",
    oque: "Estruturas de dados, busca, ordenação, grafos e Big O, de forma ilustrada e com código em Python. Cobre o item \"Estruturas de dados e algoritmos\" da preparação do MSAI.",
    inicio: "2027-03-08", fim: "2027-04-04",
    compra: { preco: 96.00, loja: "Martins Fontes", nota: "Novatec, 2026. ISBN 978-85-7522-929-3. Confira na Amazon pelo ISBN." }
  },
  {
    id: "f1-sql", capa: "capas/sql-analise-dados.jpg", fase: "f1", tipo: "livro",
    titulo: "SQL para Análise de Dados (Cathy Tanimura)",
    oque: "Praticar no Postgres/Supabase dos seus projetos. Entrega: consultas de análise úteis para um sistema seu.",
    inicio: "2027-04-05", fim: "2027-05-02"
  },
  {
    id: "f1-asimov-dados", logo: "capas/logo-asimov.jpg", fase: "f1", tipo: "curso",
    titulo: "Asimov Academy: cursos de análise de dados",
    oque: "Prática de dados com Python para acompanhar algoritmos e SQL.",
    inicio: "2027-03-08", fim: "2027-05-02"
  },

  // ---------- Fase 2 ----------
  {
    id: "f2-ia-generativa", capa: "capas/ia-generativa-dev.jpg", fase: "f2", tipo: "livro",
    titulo: "IA Generativa para Desenvolvimento de Software (Sergio Pereira)",
    oque: "Curto e prático. Aplicar direto no seu fluxo com Claude Code, Codex e Gemini CLI.",
    inicio: "2027-05-03", fim: "2027-05-23"
  },
  {
    id: "f2-vibe-coding", capa: "capas/vibe-coding.jpg", fase: "f2", tipo: "livro",
    titulo: "Indo Além da Vibe Coding (Addy Osmani)",
    oque: "Continua o anterior: como usar código gerado por IA sem perder qualidade nem manutenção. Revisar o AGENTS.md/CLAUDE.md dos seus projetos com o que aprender.",
    inicio: "2027-05-24", fim: "2027-06-13",
    compra: { preco: 78.66, loja: "Amazon" }
  },
  {
    id: "f2-engenharia-ia", capa: "capas/engenharia-ia.jpg", fase: "f2", tipo: "livro",
    titulo: "Engenharia de IA (Chip Huyen)",
    oque: "O livro mais importante da lista: ler com calma e anotar. Entrega: avaliar (evals) e melhorar um fluxo do orquestrador.",
    inicio: "2027-06-14", fim: "2027-08-08"
  },
  {
    id: "f2-rag", capa: "capas/sistemas-rag.jpg", fase: "f2", tipo: "livro",
    titulo: "Sistemas RAG na Prática (Mendelevitch e Bao)",
    oque: "Aprofunda o RAG que o Engenharia de IA apresenta. Entrega: busca com RAG em cima dos dados do ERP no orquestrador.",
    inicio: "2027-08-09", fim: "2027-09-12",
    compra: { preco: 109.81, loja: "Amazon" }
  },
  {
    id: "f2-agentes", capa: "capas/agentes-ia.jpg", fase: "f2", tipo: "livro",
    titulo: "Construindo Aplicações com Agentes de IA (Michael Albada)",
    oque: "Aplicar no orquestrador e na central de WhatsApp. Entrega: um agente novo funcionando.",
    inicio: "2027-09-13", fim: "2027-10-17"
  },
  {
    id: "f2-guia-agentes", capa: "capas/guia-ilustrado-agentes.jpg", fase: "f2", tipo: "livro",
    titulo: "An Illustrated Guide to AI Agents (Grootendorst e Alammar)",
    oque: "Só se a tradução em português já tiver saído; se não, siga para a Fase 3 e encaixe quando sair. Mostra o que acontece por dentro do agente: memória, planejamento, quantização.",
    inicio: "2027-10-18", fim: "2027-11-21",
    compra: { aguardar: true, nota: "Aguardar a tradução em português (ainda não anunciada)." }
  },
  {
    id: "f2-asimov-ia", logo: "capas/logo-asimov.jpg", fase: "f2", tipo: "curso",
    titulo: "Asimov Academy: trilha de IA",
    oque: "Prática de IA e agentes em paralelo com os livros da fase.",
    inicio: "2027-05-03", fim: "2027-11-21"
  },
  {
    id: "f2-dio", logo: "capas/logo-dio.jpg", fase: "f2", tipo: "curso",
    titulo: "DIO: 1 bootcamp de IA com certificado",
    oque: "Escolher um bootcamp de IA e publicar o projeto final no GitHub, para o portfólio.",
    inicio: "2027-05-03", fim: "2027-11-21"
  },

  // ---------- Fase 3 ----------
  {
    id: "f3-estatistica", capa: "capas/estatistica-pratica.jpg", fase: "f3", tipo: "livro",
    titulo: "Estatística Prática para Cientistas de Dados, 2ª ed. (Bruce, Bruce e Gedeck)",
    oque: "Os conceitos de estatística que o Machine Learning usa, com exemplos em Python. Cobre parte de \"Probabilidade e estatística\" da preparação do MSAI.",
    inicio: "2027-11-22", fim: "2028-01-09",
    compra: { preco: 62.69, loja: "Amazon" }
  },
  {
    id: "f3-geron", capa: "capas/maos-a-obra.jpg", fase: "f3", tipo: "livro",
    titulo: "Mãos à Obra: Aprendizado de Máquina com Scikit-Learn, Keras & TensorFlow, 2ª ed. (Aurélien Géron)",
    oque: "O livro prático de ML. A parte 1 (scikit-learn) continua ótima. A edição em português é a antiga, com TensorFlow; em 2025 saiu uma nova, com PyTorch, só em inglês. Na parte de redes neurais, pratique também em PyTorch.",
    inicio: "2028-01-10", fim: "2028-04-16",
    compra: { preco: 106.53, loja: "Amazon" }
  },
  {
    id: "f3-ml-sistemas", capa: "capas/sistemas-ml.jpg", fase: "f3", tipo: "livro",
    titulo: "Projetando Sistemas de Machine Learning (Chip Huyen)",
    oque: "Liga o que você aprendeu de dados e ML ao ciclo de treino, deploy e monitoramento de modelos.",
    inicio: "2028-04-17", fim: "2028-06-11"
  },
  {
    id: "f3-matematica", fase: "f3", tipo: "curso",
    titulo: "Matemática para IA",
    oque: "Álgebra linear, cálculo e probabilidade: a base para treinar modelos no mestrado. Ex.: MIT 18.06 (álgebra linear, gratuito) e Khan Academy.",
    inicio: "2027-11-22", fim: "2028-04-30"
  },
  {
    id: "f3-inscricao", fase: "f3", tipo: "marco",
    titulo: "Inscrição no MSAI da UT Austin (turma do outono de 2028)",
    oque: "As inscrições abrem em dezembro. Mirar no prazo prioritário: o card do mestrado diz 15/03, mas confirme no site antes, porque a data muda de um ano para outro.",
    inicio: "2027-12-15", fim: "2028-03-15"
  },

  // ---------- Fase 4 ----------
  {
    id: "f4-fund-engenharia", capa: "capas/fundamentos-engenharia.jpg", fase: "f4", tipo: "livro",
    titulo: "Fundamentos da Engenharia de Software (Schutta e Vega)",
    oque: "De programador a engenheiro: a base que prepara para os livros de arquitetura.",
    inicio: "2028-06-12", fim: "2028-07-16",
    compra: { preco: 100.32, loja: "Amazon" }
  },
  {
    id: "f4-fund-arquitetura", capa: "capas/fundamentos-arquitetura.jpg", fase: "f4", tipo: "livro",
    titulo: "Fundamentos da Arquitetura de Software, 2ª ed. (Richards e Ford)",
    oque: "Entrega: escrever ADRs (registros de decisão de arquitetura) para o Wygo e o Bonfrigo.",
    inicio: "2028-07-17", fim: "2028-09-03",
    compra: { preco: 122.74, loja: "Amazon", nota: "Atenção à edição: a 2ª é da Novatec." }
  },
  {
    id: "f4-apis", capa: "capas/estilos-apis.jpg", fase: "f4", tipo: "livro",
    titulo: "Dominando Estilos de APIs (Dynowski e Dulak)",
    oque: "REST, GraphQL, gRPC e eventos: quando usar cada um. Aplicar nas integrações do Bonfrigo e na API do Wygo.",
    inicio: "2028-09-04", fim: "2028-10-01",
    compra: { preco: 98.00, loja: "Amazon" }
  },
  {
    id: "f4-dados", capa: "capas/dados-intensivo.jpg", fase: "f4", tipo: "livro",
    titulo: "Projetando Aplicações com Uso Intensivo de Dados, 2ª ed. (Kleppmann e Riccomini)",
    oque: "O mais denso de todos: um capítulo por semana, com resumo. Revisar o multi-tenant do Wygo com o que aprender.",
    inicio: "2028-10-02", fim: "2029-01-07",
    compra: { preco: 126.35, loja: "Amazon" }
  },
  {
    id: "f4-partes-dificeis", capa: "capas/arquitetura-partes-dificeis.jpg", fase: "f4", tipo: "livro",
    titulo: "Arquitetura de Software: As Partes Difíceis (Ford, Richards, Sadalage e Dehghani)",
    oque: "Trade-offs de arquitetura distribuída: quebrar sistemas, dividir dados, coordenar serviços. Fecha o bloco de arquitetura.",
    inicio: "2029-01-08", fim: "2029-03-04",
    compra: { preco: 70.87, loja: "Amazon" }
  },

  // ---------- Em paralelo ----------
  {
    id: "par-produto", capa: "capas/mentalidade-produto.jpg", fase: "paralelo", tipo: "leve",
    titulo: "O Engenheiro de Software com Mentalidade de Produto (Drew Hoskins)",
    oque: "Pensar como dono do produto. Combina com quem cria sistema sem time de produto por trás.",
    inicio: "2026-12-28", fim: "2027-02-28",
    compra: { preco: 75.20, loja: "Amazon" }
  },
  {
    id: "par-eficaz", capa: "capas/engenheiro-eficaz.jpg", fase: "paralelo", tipo: "leve",
    titulo: "O Engenheiro de Software Eficaz (Addy Osmani)",
    oque: "Priorizar trabalho de alto valor e aproveitar a IA no dia a dia.",
    inicio: "2027-03-01", fim: "2027-04-30",
    compra: { preco: 74.30, loja: "Amazon" }
  },
  {
    id: "par-multiplicadora", capa: "capas/mentalidade-multiplicadora.jpg", fase: "paralelo", tipo: "leve",
    titulo: "O Engenheiro de Software com Mentalidade Multiplicadora (Gregor Ojstersek)",
    oque: "A passagem de engenheiro sênior para líder técnico.",
    inicio: "2027-05-01", fim: "2027-06-30",
    compra: { preco: 87.00, loja: "Livraria da Travessa", nota: "Confira também na Amazon." }
  },
  {
    id: "par-lideranca", capa: "capas/lideranca.jpg", fase: "paralelo", tipo: "leve",
    titulo: "Liderança em Engenharia de Software: As Partes Difíceis (Buriticá e Turnbull)",
    oque: "Liderar equipes de engenharia. Fecha a sequência de carreira: produto, eficácia, liderança técnica, gestão.",
    inicio: "2027-07-01", fim: "2027-08-31",
    compra: { preco: 69.00, loja: "Amazon" }
  },
  {
    id: "ing-rotina", fase: "paralelo", tipo: "ingles",
    titulo: "Fechar 3 meses de inglês todo dia",
    oque: "30 minutos por dia: Kultivi (Listening e Conversação), aulas do Jarvis no WhatsApp e conteúdo técnico em inglês. Terminar os 2 cursos da Kultivi.",
    inicio: "2026-12-21", fim: "2027-03-31"
  },
  {
    id: "ing-leitura", fase: "paralelo", tipo: "ingles",
    titulo: "Ler conteúdo técnico em inglês sem tradutor",
    oque: "Manter os 30 minutos diários. Meta: ler documentação e assistir aulas técnicas sem tradutor nem legenda em português.",
    inicio: "2027-04-01", fim: "2027-09-30"
  },
  {
    id: "ing-simulado", fase: "paralelo", tipo: "ingles",
    titulo: "Simulado de TOEFL ou IELTS",
    oque: "Fazer um simulado completo, escolher a prova e marcar a data.",
    inicio: "2027-10-01", fim: "2027-10-31"
  },
  {
    id: "ing-prova", fase: "paralelo", tipo: "ingles",
    titulo: "Prova oficial de proficiência (TOEFL ou IELTS)",
    oque: "Fazer antes da inscrição no mestrado. Confirmar a nota mínima no site do MSAI.",
    inicio: "2027-11-01", fim: "2028-01-31"
  },

  // ---------- Opcionais (sem data) ----------
  {
    id: "opc-programacao-ia", capa: "capas/programacao-ia.jpg", fase: "opcionais", tipo: "livro",
    titulo: "Programação Utilizando IA (Tom Taulli)",
    oque: "Repete boa parte do IA Generativa para Desenvolvimento de Software e do Indo Além da Vibe Coding. Só se quiser um terceiro olhar sobre o tema.",
    compra: { preco: 61.50, loja: "Amazon" }
  },
  {
    id: "opc-ml-referencia", capa: "capas/ml-referencia.jpg", fase: "opcionais", tipo: "livro",
    titulo: "Machine Learning: Guia de Referência Rápida (Matt Harrison)",
    oque: "Livro de consulta, não de estudo: o Mãos à Obra cobre o mesmo conteúdo. Útil para ter na mesa depois da Fase 3.",
    compra: { preco: 58.78, loja: "Amazon" }
  },
  {
    id: "opc-series-temporais", capa: "capas/series-temporais.jpg", fase: "opcionais", tipo: "livro",
    titulo: "Análise Prática de Séries Temporais (Aileen Nielsen)",
    oque: "Só se for prever demanda ou volume (ex.: logística do Bonfrigo). Se for ler, encaixe depois do Mãos à Obra.",
    compra: { preco: 79.58, loja: "Amazon" }
  }
];

const PLANO_ROTINA = [
  "<strong>Segunda a sexta:</strong> 30 min de inglês + 30 a 45 min do livro da fase.",
  "<strong>Toda noite:</strong> uns 10 minutos do livro leve.",
  "<strong>Sábado:</strong> 2 h de curso (Asimov ou DIO), aplicando num projeto seu.",
  "<strong>Domingo:</strong> revisão da semana.",
  "<strong>Nunca mais que:</strong> 1 livro técnico + 1 livro leve + 1 curso + inglês ao mesmo tempo.",
  "<strong>Faculdade e pós vêm primeiro:</strong> em semana de prova ou entrega, pause o livro e empurre o prazo uma semana.",
  "<strong>Cada livro termina com uma entrega</strong> aplicada num sistema seu. É isso que fixa o conteúdo.",
  "<strong>Compras:</strong> não precisa comprar tudo agora. Cada livro tem um \"comprar até\" (duas semanas antes de começar); se achar promoção, antecipe."
];


/* ---------- estado ---------- */

// Cópia de "feitos" com mudanças ainda não salvas (null = nada pendente).
// Chaves: id da etapa (concluída) e "compra:" + id (livro comprado).
let planoRascunho = null;

const PLANO_COMPRA = "compra:";


/* ---------- datas e valores ---------- */

function planoHoje() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function planoData(iso) {
  const [a, m, d] = iso.split("-");
  return `${d}/${m}/${a}`;
}

function planoDias(de, ate) {
  const [a1, m1, d1] = de.split("-").map(Number);
  const [a2, m2, d2] = ate.split("-").map(Number);
  return Math.round((Date.UTC(a2, m2 - 1, d2) - Date.UTC(a1, m1 - 1, d1)) / 86400000);
}

function planoSomarDias(iso, n) {
  const [a, m, d] = iso.split("-").map(Number);
  const x = new Date(Date.UTC(a, m - 1, d + n));
  return x.toISOString().slice(0, 10);
}

function planoDuracao(item) {
  const dias = planoDias(item.inicio, item.fim) + 1;
  return dias < 14 ? `${dias} dias` : `${Math.round(dias / 7)} semanas`;
}

function plural(n, palavra) {
  return `${n} ${palavra}${n === 1 ? "" : "s"}`;
}

function planoReais(v) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function planoComData(item) {
  return Boolean(item.inicio && item.fim);
}

function planoComprarAte(item) {
  return planoSomarDias(item.inicio, -PLANO_ANTECEDENCIA_COMPRA);
}


/* ---------- progresso ---------- */

function planoFeitosSalvos() {
  const p = estado.dados && estado.dados.plano;
  return p && p.feitos && typeof p.feitos === "object" ? p.feitos : {};
}

function planoFeitos() {
  return planoRascunho || planoFeitosSalvos();
}

function planoMudancas() {
  if (!planoRascunho) return 0;
  const salvos = planoFeitosSalvos();
  const chaves = new Set([...Object.keys(salvos), ...Object.keys(planoRascunho)]);
  return [...chaves].filter(k => !!salvos[k] !== !!planoRascunho[k]).length;
}

function planoSituacao(item, feitos, hoje) {
  if (feitos[item.id]) {
    return { chave: "feito", rotulo: "✓ Concluído", classe: "tag-concluido" };
  }
  if (!planoComData(item)) {
    return { chave: "opcional", rotulo: "Opcional", classe: "tag-trancado" };
  }
  if (hoje > item.fim) {
    return { chave: "atrasado", rotulo: `Atrasado ${plural(planoDias(item.fim, hoje), "dia")}`, classe: "tag-atrasado" };
  }
  if (hoje >= item.inicio) {
    const n = planoDias(hoje, item.fim);
    return { chave: "agora", rotulo: n === 0 ? "● Prazo hoje" : `● Faltam ${plural(n, "dia")}`, classe: "tag-cursando" };
  }
  const n = planoDias(hoje, item.inicio);
  return {
    chave: "proximo",
    rotulo: n <= 30 ? `Começa em ${plural(n, "dia")}` : "Próximo",
    classe: "tag-trancado"
  };
}


/* ---------- capas e recolher/expandir ---------- */

const PLANO_ICONES = { curso: "🎓", ingles: "🗣️", marco: "🚩" };

const PLANO_SETA =
  `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const PLANO_CHAVE_RECOLHIDO = "plano-estudos-recolhido";

// Itens que o usuário abriu ou fechou (chave "regiao:id"). Sem escolha: os cartões
// de "O que fazer agora" abrem expandidos e as linhas do plano, recolhidas.
const planoAbertos = {};

let planoRecolhido = (() => {
  try { return localStorage.getItem(PLANO_CHAVE_RECOLHIDO) === "1"; } catch { return false; }
})();

function planoChaveAberto(regiao, id) {
  return `${regiao}:${id}`;
}

function planoEstaAberto(regiao, id) {
  const k = planoChaveAberto(regiao, id);
  return k in planoAbertos ? planoAbertos[k] : regiao === "agora";
}

function planoIniciais(titulo) {
  return titulo
    .replace(/\(.*?\)/g, "")
    .split(/[\s:,!.]+/)
    .filter(p => p.length > 2 && !/^(com|para|uso|dos|das|the|and)$/i.test(p))
    .slice(0, 3)
    .map(p => p[0].toUpperCase())
    .join("");
}

function planoCapa(item, grande) {
  const classe = `plano-capa${grande ? " plano-capa-grande" : ""}`;
  if (item.logo) {
    return `<img class="${classe} plano-logo" src="${esc(item.logo)}" alt="" loading="lazy" decoding="async">`;
  }
  if (item.capa) {
    return `<img class="${classe}" src="${esc(item.capa)}" alt="Capa: ${esc(item.titulo)}" loading="lazy" decoding="async">`;
  }
  if (item.tipo === "livro" || item.tipo === "leve") {
    return `<span class="${classe} plano-capa-vazia" role="img" aria-label="Sem foto da capa"><small>${esc(planoIniciais(item.titulo))}</small></span>`;
  }
  return `<span class="${classe} plano-capa-icone" aria-hidden="true">${PLANO_ICONES[item.tipo] || "📌"}</span>`;
}

function planoBotaoToggle(regiao, item, aberto, texto) {
  return `
    <button type="button" class="plano-toggle${texto ? " plano-toggle-texto" : ""}"
            data-plano-toggle="${esc(planoChaveAberto(regiao, item.id))}"
            data-titulo="${esc(item.titulo)}"
            aria-expanded="${aberto}" aria-label="${aberto ? "Recolher" : "Expandir"}: ${esc(item.titulo)}">
      ${texto ? `<span>${esc(texto)}</span>` : ""}${PLANO_SETA}
    </button>`;
}


/* ---------- renderização ---------- */

function planoCheck(chave, feitos, rotulo, texto, extra) {
  return `
    <label class="check plano-check${extra ? " " + extra : ""}">
      <input type="checkbox" data-plano-id="${esc(chave)}" ${feitos[chave] ? "checked" : ""}
             aria-label="${esc(rotulo)}">
      <span>${esc(texto)}</span>
    </label>`;
}

function planoCompraUrgente(item, feitos, hoje) {
  const c = item.compra;
  return Boolean(c && !c.aguardar && planoComData(item) &&
    !feitos[PLANO_COMPRA + item.id] && hoje >= planoComprarAte(item));
}

// Linha de compra que aparece dentro da etapa
function planoInfoCompra(item, feitos, hoje) {
  const c = item.compra;
  if (!c) return "";
  if (feitos[PLANO_COMPRA + item.id]) return `<span class="plano-compra plano-comprado">✓ Comprado</span>`;
  if (c.aguardar) return `<span class="plano-compra">⏳ ${esc(c.nota)}</span>`;

  const preco = `${planoReais(c.preco)} (${esc(c.loja)})`;
  if (!planoComData(item)) return `<span class="plano-compra">🛒 Opcional: ${preco}</span>`;

  const ate = planoComprarAte(item);
  const quando = hoje >= ate ? "comprar já" : `comprar até ${planoData(ate)}`;
  return `<span class="plano-compra${hoje >= ate ? " plano-compra-ja" : ""}">🛒 ${quando} · ${preco}</span>`;
}

function planoBlocoDatas(item, comDuracao) {
  if (!planoComData(item)) return "";
  return `
    <span><small>Quando</small>${planoData(item.inicio)} a ${planoData(item.fim)}${comDuracao ? ` (${planoDuracao(item)})` : ""}</span>
    <span><small>Prazo</small><strong>${planoData(item.fim)}</strong></span>`;
}

function planoCartao(item, feitos, hoje) {
  const s = planoSituacao(item, feitos, hoje);
  const aberto = planoEstaAberto("agora", item.id);
  return `
    <article class="course plano-card${s.chave === "feito" ? " prep-feito" : ""}${aberto ? " aberto" : ""}">
      <div class="plano-card-topo">
        ${planoCapa(item, true)}
        <div class="plano-card-titulo">
          <div class="course-top">
            <span class="institution">${esc(PLANO_TIPOS[item.tipo])}</span>
            <span class="tag ${s.classe}">${esc(s.rotulo)}</span>
          </div>
          <h3>${esc(item.titulo)}</h3>
          <span class="plano-prazo-curto plano-so-recolhido">Prazo: <strong>${planoData(item.fim)}</strong></span>
          ${planoCompraUrgente(item, feitos, hoje)
            ? `<span class="plano-compra plano-compra-ja plano-so-recolhido">🛒 comprar já</span>` : ""}
        </div>
      </div>
      <div class="plano-detalhes">
        <p>${esc(item.oque)}</p>
        <div class="plano-datas">${planoBlocoDatas(item, true)}</div>
        ${planoInfoCompra(item, feitos, hoje)}
      </div>
      <div class="plano-card-rodape">
        ${planoCheck(item.id, feitos, `Concluído: ${item.titulo}`, "Concluído")}
        ${planoBotaoToggle("agora", item, aberto, "Detalhes")}
      </div>
    </article>`;
}

function planoLinha(item, feitos, hoje) {
  const s = planoSituacao(item, feitos, hoje);
  const aberto = planoEstaAberto("fases", item.id);
  return `
    <li class="plano-item plano-${s.chave}${aberto ? " aberto" : ""}">
      ${planoCheck(item.id, feitos, `Concluído: ${item.titulo}`, "Concluído", "plano-item-check")}
      ${planoCapa(item)}
      <div class="plano-item-main">
        <span class="plano-tipo">${esc(PLANO_TIPOS[item.tipo])}</span>
        <strong>${esc(item.titulo)}</strong>
        ${planoCompraUrgente(item, feitos, hoje)
          ? `<span class="plano-compra plano-compra-ja plano-so-recolhido">🛒 comprar já</span>` : ""}
      </div>
      <div class="plano-datas plano-item-datas">
        ${planoBlocoDatas(item, false)}
        <span class="tag ${s.classe}">${esc(s.rotulo)}</span>
      </div>
      ${planoBotaoToggle("fases", item, aberto)}
      <div class="plano-detalhes plano-item-detalhes">
        <p>${esc(item.oque)}</p>
        ${planoInfoCompra(item, feitos, hoje)}
      </div>
    </li>`;
}

function planoLinhaCompra(item, feitos, hoje) {
  const c = item.compra;
  const chave = PLANO_COMPRA + item.id;
  const comprado = !!feitos[chave];
  let quando;
  if (c.aguardar) quando = "Aguardando tradução";
  else if (!planoComData(item)) quando = "Opcional";
  else {
    const ate = planoComprarAte(item);
    quando = hoje >= ate ? "Comprar já" : `Até ${planoData(ate)}`;
  }
  const urgente = !comprado && quando === "Comprar já";
  return `
    <li class="plano-item plano-compra-item${comprado ? " plano-feito" : ""}">
      ${planoCheck(chave, feitos, `Comprado: ${item.titulo}`, "Comprado", "plano-item-check")}
      ${planoCapa(item)}
      <div class="plano-item-main">
        <strong>${esc(item.titulo)}</strong>
        ${c.nota ? `<p>${esc(c.nota)}</p>` : ""}
      </div>
      <div class="plano-datas plano-item-datas">
        <span><small>Comprar</small>${urgente ? `<strong class="plano-urgente">${esc(quando)}</strong>` : esc(quando)}</span>
        <span><small>Preço</small>${c.preco ? `${planoReais(c.preco)} · ${esc(c.loja)}` : "–"}</span>
      </div>
    </li>`;
}

function renderizarPlano() {
  const raiz = document.getElementById("plano");
  if (!raiz || !estado.dados) return;

  const hoje = planoHoje();
  const feitos = planoFeitos();
  const mudancas = planoMudancas();

  const etapas = PLANO_ITENS.filter(planoComData);
  const total = etapas.length;
  const concluidos = etapas.filter(i => feitos[i.id]).length;
  const pct = Math.round((concluidos / total) * 100);

  const datadas = PLANO_FASES.filter(f => f.inicio && f.fim);
  const fasesPrincipais = datadas.filter(f => f.id !== "paralelo");
  const faseAtual = fasesPrincipais.find(f => hoje >= f.inicio && hoje <= f.fim);
  const inicioPlano = datadas.map(f => f.inicio).sort()[0];
  const fimPlano = datadas.map(f => f.fim).sort().slice(-1)[0];

  let situacaoGeral;
  if (concluidos === total) situacaoGeral = "Plano concluído. 🎉";
  else if (hoje < inicioPlano) situacaoGeral = `Começa em ${planoData(inicioPlano)}.`;
  else if (faseAtual) situacaoGeral = `Agora: ${faseAtual.titulo} (até ${planoData(faseAtual.fim)}).`;
  else situacaoGeral = "Fora do calendário: veja o que ficou atrasado abaixo.";

  // "Agora": o que está no prazo ou atrasado; antes de começar, os próximos passos
  const pendentes = etapas.filter(i => !feitos[i.id]);
  let destaque = pendentes
    .filter(i => hoje >= i.inicio)
    .sort((a, b) => a.fim.localeCompare(b.fim));
  let tituloDestaque = "O que fazer agora";
  if (!destaque.length) {
    destaque = pendentes
      .filter(i => hoje < i.inicio)
      .sort((a, b) => a.inicio.localeCompare(b.inicio) || a.fim.localeCompare(b.fim))
      .slice(0, 4);
    tituloDestaque = "Próximos passos";
  }

  // Lista de compras, na ordem em que cada livro vai ser usado
  const compras = PLANO_ITENS.filter(i => i.compra);
  const comprasPlano = compras
    .filter(i => planoComData(i) && !i.compra.aguardar)
    .sort((a, b) => planoComprarAte(a).localeCompare(planoComprarAte(b)));
  const comprasOutras = compras.filter(i => !planoComData(i) || i.compra.aguardar);
  const faltam = comprasPlano.filter(i => !feitos[PLANO_COMPRA + i.id]);
  const valorFalta = faltam.reduce((s, i) => s + i.compra.preco, 0);
  const comprarJa = faltam.filter(i => hoje >= planoComprarAte(i)).length;

  const blocoFases = PLANO_FASES.map(f => {
    const itens = PLANO_ITENS.filter(i => i.fase === f.id);
    const feitosFase = itens.filter(i => feitos[i.id]).length;
    const aberta = f.id === "paralelo" ||
      (faseAtual ? f.id === faseAtual.id : f.id === fasesPrincipais[0].id && hoje < inicioPlano);
    const info = f.inicio
      ? `${planoData(f.inicio)} a ${planoData(f.fim)} · ${feitosFase}/${itens.length} ✓`
      : plural(itens.length, "livro");
    return `
      <details class="plano-fase" data-fase="${esc(f.id)}" ${aberta ? "open" : ""}>
        <summary>
          <span class="plano-fase-titulo">${esc(f.titulo)}</span>
          <span class="plano-fase-info">${info}</span>
        </summary>
        <p class="plano-fase-resumo">${esc(f.resumo)}</p>
        <ul class="plano-lista">${itens.map(i => planoLinha(i, feitos, hoje)).join("")}</ul>
      </details>`;
  }).join("");

  raiz.classList.toggle("plano-recolhido", planoRecolhido);
  raiz.innerHTML = `
    <div class="projects-head">
      <h2 id="plano-title" class="group-title">📚 Plano de estudos</h2>
      <div class="plano-head-acoes">
        <span class="plano-periodo">${planoData(inicioPlano)} a ${planoData(fimPlano)}</span>
        <button type="button" class="btn btn-ghost btn-sm plano-toggle-plano" data-plano-acao="recolher-plano"
                aria-expanded="${!planoRecolhido}" aria-controls="plano-corpo">
          <span>${planoRecolhido ? "Expandir" : "Recolher"}</span>${PLANO_SETA}
        </button>
      </div>
    </div>

    <div class="plano-resumo">
      <div class="progress-label"><span>${concluidos} de ${total} etapas concluídas</span><span>${pct}%</span></div>
      <div class="progress ${pct === 100 ? "done" : ""}" role="progressbar"
           aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Progresso do plano">
        <div style="width:${pct}%"></div>
      </div>
      <p>${esc(situacaoGeral)} Ao mesmo tempo: 1 livro técnico + 1 livro leve + 1 curso + inglês todo dia.</p>
    </div>

    <div class="plano-salvar" ${mudancas ? "" : "hidden"} role="status">
      <span>${mudancas === 1 ? "1 alteração ainda não salva." : `${mudancas} alterações ainda não salvas.`}</span>
      <button type="button" class="btn btn-ghost btn-sm" data-plano-acao="descartar">Descartar</button>
      <button type="button" class="btn btn-primary btn-sm" data-plano-acao="salvar">Salvar progresso</button>
    </div>

    <div id="plano-corpo" class="plano-corpo" ${planoRecolhido ? "hidden" : ""}>
      ${destaque.length ? `
        <h3 class="plano-subtitulo">${tituloDestaque}</h3>
        <div class="grid plano-agora" data-plano-regiao="agora">
          ${destaque.map(i => planoCartao(i, feitos, hoje)).join("")}
        </div>` : ""}

      <div class="plano-subtitulo-linha">
        <h3 class="plano-subtitulo">Plano completo</h3>
        <span class="plano-tudo">
          <button type="button" class="link-button" data-plano-acao="expandir-tudo">Expandir tudo</button>
          ·
          <button type="button" class="link-button" data-plano-acao="recolher-tudo">Recolher tudo</button>
        </span>
      </div>
      <div class="plano-fases" data-plano-regiao="fases">${blocoFases}</div>

      <details class="plano-fase plano-compras" data-fase="compras" ${comprarJa ? "open" : ""}>
        <summary>
          <span class="plano-fase-titulo">🛒 Lista de compras</span>
          <span class="plano-fase-info">${faltam.length
            ? `faltam ${plural(faltam.length, "livro")} · ${planoReais(valorFalta)}${comprarJa ? ` · ${comprarJa} para comprar já` : ""}`
            : "tudo comprado ✓"}</span>
        </summary>
        <p class="plano-fase-resumo">Na ordem em que cada livro vai ser usado. Preços vistos em ${PLANO_PRECOS_EM}; podem mudar.</p>
        <ul class="plano-lista" data-plano-regiao="compras">
          ${comprasPlano.map(i => planoLinhaCompra(i, feitos, hoje)).join("")}
          ${comprasOutras.length ? `<li class="plano-lista-sep">Aguardando ou opcionais (fora do total)</li>` : ""}
          ${comprasOutras.map(i => planoLinhaCompra(i, feitos, hoje)).join("")}
        </ul>
      </details>

      <details class="plano-fase plano-rotina">
        <summary><span class="plano-fase-titulo">Rotina e regras</span></summary>
        <ul>${PLANO_ROTINA.map(r => `<li>${r}</li>`).join("")}</ul>
      </details>
    </div>`;
}


/* ---------- interação ---------- */

function planoFasesAbertas() {
  return [...document.querySelectorAll("#plano details.plano-fase[data-fase]")]
    .reduce((acc, d) => ({ ...acc, [d.dataset.fase]: d.open }), {});
}

function planoRestaurarFases(abertas) {
  document.querySelectorAll("#plano details.plano-fase[data-fase]").forEach(d => {
    if (d.dataset.fase in abertas) d.open = abertas[d.dataset.fase];
  });
}

function planoRedesenhar(focoSeletor) {
  const abertas = planoFasesAbertas();
  renderizarPlano();
  planoRestaurarFases(abertas);
  if (focoSeletor) {
    const alvo = document.querySelector(focoSeletor);
    if (alvo) alvo.focus();
  }
}

function planoDefinirAberto(container, botao, aberto) {
  container.classList.toggle("aberto", aberto);
  botao.setAttribute("aria-expanded", String(aberto));
  botao.setAttribute("aria-label", `${aberto ? "Recolher" : "Expandir"}: ${botao.dataset.titulo}`);
  planoAbertos[botao.dataset.planoToggle] = aberto;
}

function planoTodasAsLinhas(aberto) {
  document.querySelectorAll('#plano [data-plano-regiao="fases"] .plano-item').forEach(li => {
    const botao = li.querySelector("[data-plano-toggle]");
    if (botao) planoDefinirAberto(li, botao, aberto);
  });
  document.querySelectorAll('#plano [data-plano-regiao="fases"] details.plano-fase')
    .forEach(d => (d.open = aberto));
}

document.getElementById("plano").addEventListener("change", e => {
  const cb = e.target.closest("input[data-plano-id]");
  if (!cb) return;

  const id = cb.dataset.planoId;
  const novo = { ...planoFeitos() };
  if (cb.checked) novo[id] = planoHoje();
  else delete novo[id];

  planoRascunho = novo;
  if (!planoMudancas()) planoRascunho = null;

  const regiao = cb.closest("[data-plano-regiao]");
  const sel = `input[data-plano-id="${CSS.escape(id)}"]`;
  planoRedesenhar(regiao
    ? `#plano [data-plano-regiao="${regiao.dataset.planoRegiao}"] ${sel}`
    : `#plano ${sel}`);
});

document.getElementById("plano").addEventListener("click", async e => {
  const toggle = e.target.closest("[data-plano-toggle]");
  if (toggle) {
    const container = toggle.closest(".plano-item, .plano-card");
    if (container) planoDefinirAberto(container, toggle, !container.classList.contains("aberto"));
    return;
  }

  const btn = e.target.closest("[data-plano-acao]");
  if (!btn) return;
  const acao = btn.dataset.planoAcao;

  if (acao === "recolher-plano") {
    planoRecolhido = !planoRecolhido;
    try { localStorage.setItem(PLANO_CHAVE_RECOLHIDO, planoRecolhido ? "1" : "0"); } catch { /* ignora */ }
    planoRedesenhar('#plano [data-plano-acao="recolher-plano"]');
    return;
  }

  if (acao === "expandir-tudo" || acao === "recolher-tudo") {
    planoTodasAsLinhas(acao === "expandir-tudo");
    return;
  }

  if (acao === "descartar") {
    planoRascunho = null;
    planoRedesenhar();
    return;
  }

  if (acao !== "salvar") return;

  const token = await exigirToken();
  if (!token) return;

  carregando(btn, true, "Salvando...");
  const abertas = planoFasesAbertas();

  try {
    await gravar(
      token, estado.dados.cursos, [],
      "Área acadêmica: atualiza progresso do plano de estudos",
      msg => carregando(btn, true, msg),
      null, null,
      { plano: { feitos: planoFeitos(), atualizado: new Date().toISOString() } }
    );
    planoRascunho = null;
    renderizarPlano();
    planoRestaurarFases(abertas);
    toast("Progresso do plano salvo!");
  } catch (err) {
    carregando(btn, false);
    if (err && err.status === 401) Cofre.esquecerToken();
    toast(Cofre.mensagemErro(err), true);
  }
});

window.addEventListener("beforeunload", e => {
  if (planoMudancas()) {
    e.preventDefault();
    e.returnValue = "";
  }
});

// Se o cofre abriu antes deste arquivo carregar, desenha agora
if (estado.dados) renderizarPlano();
