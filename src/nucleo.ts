// Núcleo do ARA 276 — Freelancers Unidos.
//
// Rede de autônomos: indicações casadas por serviço/habilidade/orçamento,
// faixas de preço por serviço calculadas da própria lista (quartis) e
// apoio mútuo (quem oferece × quem busca). Tudo local e determinístico;
// preços são os que a lista informar — a faixa é referência interna da
// rede, não pesquisa de mercado.
export const VERSAO = "1.0.0";
export const PORTA = 2760;
export const DATA_REFERENCIA = "2026-12-16";

export class ErroRede extends Error {}

export interface Freelancer {
  nome: string;
  servico: string;
  habilidades: string[];
  precoHora: number;
  disponivel: boolean;
  ofereceApoio: string[];
  buscaApoio: string[];
  nota: string;
}

export interface Pedido {
  cliente: string;
  servico: string;
  habilidades: string[];
  orcamentoHoraMax: number;
}

const RE_SEGREDO = /\b(token|senha|password|secret|api[_-]?key|bearer)\b\s*[:=]?\s*\S+/gi;

export function mascarar(texto: string): string {
  return texto.replace(RE_SEGREDO, "$1=••••");
}

function listaTextos(valor: unknown, campo: string, nome: string): string[] {
  if (valor === undefined || valor === null) return [];
  if (!Array.isArray(valor) || !valor.every((v) => typeof v === "string")) {
    throw new ErroRede(`${nome}: campo '${campo}' deve ser lista de textos`);
  }
  return valor.map((v) => v.trim().toLowerCase()).filter(Boolean);
}

function textoObrigatorio(valor: unknown, campo: string, quem: string): string {
  const t = typeof valor === "string" ? valor.trim() : "";
  if (!t) throw new ErroRede(`${quem}: campo '${campo}' é obrigatório`);
  return t;
}

export function validar(dados: any): { freelancers: Freelancer[]; pedidos: Pedido[] } {
  const lista = dados?.freelancers;
  if (!Array.isArray(lista) || lista.length === 0) {
    throw new ErroRede("informe uma lista 'freelancers' com pelo menos 1 pessoa");
  }
  const nomes = new Set<string>();
  const freelancers: Freelancer[] = lista.map((f: any, i: number) => {
    const nome = textoObrigatorio(f?.nome, "nome", `freelancer ${i + 1}`);
    const servico = textoObrigatorio(f?.servico, "servico", nome);
    if (nomes.has(nome.toLowerCase())) throw new ErroRede(`nome repetido: ${nome}`);
    nomes.add(nome.toLowerCase());
    const preco = Number(f?.preco_hora);
    if (!Number.isFinite(preco) || preco <= 0) {
      throw new ErroRede(`${nome}: 'preco_hora' deve ser um número positivo`);
    }
    return {
      nome,
      servico,
      habilidades: listaTextos(f.habilidades, "habilidades", nome),
      precoHora: preco,
      disponivel: f.disponivel !== false,
      ofereceApoio: listaTextos(f.oferece_apoio, "oferece_apoio", nome),
      buscaApoio: listaTextos(f.busca_apoio, "busca_apoio", nome),
      nota: mascarar(typeof f.nota === "string" ? f.nota : ""),
    };
  });
  const pedidosBrutos = dados?.pedidos ?? [];
  if (!Array.isArray(pedidosBrutos)) throw new ErroRede("'pedidos' deve ser uma lista");
  const pedidos: Pedido[] = pedidosBrutos.map((p: any, i: number) => {
    const cliente = textoObrigatorio(p?.cliente, "cliente", `pedido ${i + 1}`);
    const orcamento = Number(p?.orcamento_hora_max);
    if (!Number.isFinite(orcamento) || orcamento <= 0) {
      throw new ErroRede(`${cliente}: 'orcamento_hora_max' deve ser um número positivo`);
    }
    return {
      cliente,
      servico: textoObrigatorio(p.servico, "servico", cliente),
      habilidades: listaTextos(p.habilidades, "habilidades", cliente),
      orcamentoHoraMax: orcamento,
    };
  });
  return { freelancers, pedidos };
}

export function quantil(ordenados: number[], q: number): number {
  if (ordenados.length === 1) return ordenados[0];
  const pos = q * (ordenados.length - 1);
  const base = Math.floor(pos);
  const resto = pos - base;
  const proximo = ordenados[Math.min(base + 1, ordenados.length - 1)];
  return Math.round((ordenados[base] + resto * (proximo - ordenados[base])) * 100) / 100;
}

export function faixaDePrecos(freelancers: Freelancer[]) {
  const porServico = new Map<string, number[]>();
  for (const f of freelancers) {
    const lista = porServico.get(f.servico) ?? [];
    lista.push(f.precoHora);
    porServico.set(f.servico, lista);
  }
  return [...porServico.entries()]
    .sort((a, b) => a[0].localeCompare(b[0], "pt-BR"))
    .map(([servico, precos]) => {
      const ordenados = [...precos].sort((a, b) => a - b);
      return {
        servico,
        amostras: ordenados.length,
        minimo: ordenados[0],
        quartil1: quantil(ordenados, 0.25),
        mediana: quantil(ordenados, 0.5),
        quartil3: quantil(ordenados, 0.75),
        maximo: ordenados[ordenados.length - 1],
      };
    });
}

export function indicar(freelancers: Freelancer[], pedidos: Pedido[]) {
  return pedidos.map((pedido) => {
    const candidatos = freelancers
      .filter((f) => f.disponivel && f.servico.toLowerCase() === pedido.servico.toLowerCase())
      .map((f) => {
        const comuns = f.habilidades.filter((h) => pedido.habilidades.includes(h));
        const dentro = f.precoHora <= pedido.orcamentoHoraMax;
        const pontos = Math.min(
          100,
          comuns.length * 30 + (dentro ? 25 : 0) +
            Math.max(0, 15 - Math.abs(f.precoHora - pedido.orcamentoHoraMax) / 10),
        );
        return {
          nome: f.nome,
          preco_hora: f.precoHora,
          dentro_do_orcamento: dentro,
          habilidades_em_comum: comuns,
          pontos: Math.round(pontos),
        };
      })
      .sort((a, b) => b.pontos - a.pontos || a.nome.localeCompare(b.nome, "pt-BR"));
    return {
      cliente: pedido.cliente,
      servico: pedido.servico,
      orcamento_hora_max: pedido.orcamentoHoraMax,
      indicacoes: candidatos,
      sem_indicacao: candidatos.length === 0,
    };
  });
}

export function apoioMutuo(freelancers: Freelancer[]) {
  const pares: any[] = [];
  for (const quem of freelancers) {
    for (const outro of freelancers) {
      if (quem.nome === outro.nome) continue;
      const temas = quem.ofereceApoio.filter((t) => outro.buscaApoio.includes(t));
      if (temas.length > 0) {
        pares.push({ oferece: quem.nome, para: outro.nome, temas });
      }
    }
  }
  return pares.sort(
    (a, b) => b.temas.length - a.temas.length ||
      a.oferece.localeCompare(b.oferece, "pt-BR") ||
      a.para.localeCompare(b.para, "pt-BR"),
  );
}

export function analisar(dados: any) {
  const { freelancers, pedidos } = validar(dados);
  const notas: Record<string, string> = {};
  for (const f of freelancers) if (f.nota) notas[f.nome] = f.nota;
  return {
    agente: "ara276",
    data_referencia: DATA_REFERENCIA,
    total_freelancers: freelancers.length,
    disponiveis: freelancers.filter((f) => f.disponivel).length,
    faixas_de_preco: faixaDePrecos(freelancers),
    indicacoes: indicar(freelancers, pedidos),
    apoio_mutuo: apoioMutuo(freelancers),
    notas_mascaradas: notas,
    ressalva:
      "Faixas calculadas só da sua lista (amostra interna da rede), não são pesquisa de mercado nem recomendação de preço.",
    aviso: "Organização local da sua lista; nenhum contato externo foi feito.",
  };
}
