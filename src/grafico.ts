import { demo } from "./demo.ts";

// Gráfico SVG determinístico: faixa de preços (mín–máx) e mediana por serviço.
export function graficoSvg(): string {
  const d = demo();
  const faixas = d.faixas_de_preco;
  const altura = 120 + faixas.length * 52;
  const escala = (v: number) => Math.round((v / 200) * 440);
  const linhas: string[] = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="${altura}" viewBox="0 0 760 ${altura}">`,
    `<rect width="760" height="${altura}" rx="18" fill="#070907"/>`,
    `<text x="36" y="48" font-family="sans-serif" font-size="24" font-weight="bold" fill="#f2f7e8">ARA 276 · Faixas de preço da rede</text>`,
    `<text x="36" y="76" font-family="sans-serif" font-size="14" fill="#93a487">R$/hora fictícios da demo · mediana em lima · simulação local</text>`,
  ];
  faixas.forEach((f, i) => {
    const y = 104 + i * 52;
    const x1 = 36 + escala(f.minimo);
    const x2 = 36 + escala(f.maximo);
    const xm = 36 + escala(f.mediana);
    linhas.push(`<text x="36" y="${y + 16}" font-family="sans-serif" font-size="14" fill="#dde8cf">${f.servico} (${f.amostras} amostras)</text>`);
    linhas.push(`<rect x="36" y="${y + 24}" width="440" height="14" rx="7" fill="#1a2013"/>`);
    linhas.push(`<rect x="${x1}" y="${y + 24}" width="${Math.max(8, x2 - x1)}" height="14" rx="7" fill="#3f6212"/>`);
    linhas.push(`<rect x="${xm - 3}" y="${y + 20}" width="6" height="22" rx="3" fill="#a3e635"/>`);
    linhas.push(`<text x="${x2 + 12}" y="${y + 37}" font-family="sans-serif" font-size="14" font-weight="bold" fill="#a3e635">mediana R$ ${f.mediana}/h</text>`);
  });
  linhas.push("</svg>");
  return linhas.join("\n") + "\n";
}
