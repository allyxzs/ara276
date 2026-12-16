import { analisar } from "./nucleo.ts";

// Demo determinística offline: 10 freelancers fictícios, preços fictícios.
export const DADOS_DEMO = {
  freelancers: [
    { nome: "Gabi", servico: "Design", habilidades: ["identidade visual", "social media"],
      preco_hora: 90, disponivel: true,
      oferece_apoio: ["revisão de portfólio"], busca_apoio: ["contrato"] },
    { nome: "Rafa", servico: "Design", habilidades: ["identidade visual", "ilustração"],
      preco_hora: 120, disponivel: true,
      oferece_apoio: ["precificação"], busca_apoio: ["revisão de portfólio"] },
    { nome: "Tati", servico: "Design", habilidades: ["social media", "motion"],
      preco_hora: 75, disponivel: false,
      oferece_apoio: [], busca_apoio: ["precificação"] },
    { nome: "Leo", servico: "Desenvolvimento", habilidades: ["sites", "lojas virtuais"],
      preco_hora: 150, disponivel: true,
      oferece_apoio: ["contrato", "precificação"], busca_apoio: ["revisão de portfólio"] },
    { nome: "Nina", servico: "Desenvolvimento", habilidades: ["sites", "acessibilidade"],
      preco_hora: 130, disponivel: true,
      oferece_apoio: ["acessibilidade"], busca_apoio: ["contrato"] },
    { nome: "Otávio", servico: "Desenvolvimento", habilidades: ["lojas virtuais", "automação"],
      preco_hora: 180, disponivel: true,
      oferece_apoio: [], busca_apoio: ["precificação"] },
    { nome: "Paula", servico: "Redação", habilidades: ["blog", "roteiros"],
      preco_hora: 65, disponivel: true,
      oferece_apoio: ["revisão de texto"], busca_apoio: ["contrato"] },
    { nome: "Igor", servico: "Redação", habilidades: ["blog", "newsletter"],
      preco_hora: 80, disponivel: true,
      oferece_apoio: ["precificação"], busca_apoio: ["revisão de texto"] },
    { nome: "Bia", servico: "Fotografia", habilidades: ["produtos", "eventos"],
      preco_hora: 110, disponivel: true,
      oferece_apoio: ["revisão de portfólio"], busca_apoio: ["contrato"] },
    { nome: "Caio", servico: "Fotografia", habilidades: ["produtos", "retratos"],
      preco_hora: 95, disponivel: true,
      oferece_apoio: [], busca_apoio: ["revisão de portfólio"] },
  ],
  pedidos: [
    { cliente: "Padaria fictícia Pão Dourado", servico: "Design",
      habilidades: ["identidade visual", "social media"], orcamento_hora_max: 100 },
    { cliente: "Loja fictícia Vitrine", servico: "Desenvolvimento",
      habilidades: ["lojas virtuais"], orcamento_hora_max: 160 },
    { cliente: "Clínica fictícia Sorriso", servico: "Redação",
      habilidades: ["blog", "newsletter"], orcamento_hora_max: 70 },
    { cliente: "Buffet fictício Festa Boa", servico: "Fotografia",
      habilidades: ["eventos"], orcamento_hora_max: 120 },
  ],
};

export function demo() {
  return {
    ...analisar(DADOS_DEMO),
    simulacao_local: true,
    rotulo: "simulação local offline com freelancers e preços fictícios",
  };
}
