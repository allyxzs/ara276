#!/usr/bin/env node
// CLI do ARA 276 — Freelancers Unidos.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";
import { analisar, ErroRede, PORTA, VERSAO } from "./nucleo.ts";
import { demo } from "./demo.ts";
import { graficoSvg } from "./grafico.ts";
import { servir } from "./servidor.ts";

const AJUDA = `ARA 276 Freelancers Unidos — indicações, preços e apoio entre autônomos.

Uso: ara276 <comando> [opções]

Comandos:
  demo                        demonstração offline (preços fictícios)
  rede ARQUIVO.json           faixas, indicações e apoio da sua lista
  grafico [ARQUIVO]           gera assets/grafico.svg (ou o caminho dado)
  serve [--porta N]           interface web em 127.0.0.1:2760
  --version / --help

Tudo local: nenhum contato externo é feito pela ferramenta.
`;

export function executar(args: string[]): number {
  if (args.length === 0 || ["help", "-h", "--help"].includes(args[0])) {
    process.stdout.write(AJUDA);
    return 0;
  }
  if (["--version", "version"].includes(args[0])) {
    console.log(`ara276 ${VERSAO}`);
    return 0;
  }
  try {
    switch (args[0]) {
      case "demo":
        console.log(JSON.stringify(demo(), null, 2));
        return 0;
      case "rede": {
        if (!args[1]) throw new ErroRede("uso: ara276 rede ARQUIVO.json");
        const dados = JSON.parse(readFileSync(args[1], "utf-8"));
        console.log(JSON.stringify(analisar(dados), null, 2));
        return 0;
      }
      case "grafico": {
        const destino = args[1] ?? "assets/grafico.svg";
        mkdirSync(dirname(destino), { recursive: true });
        writeFileSync(destino, graficoSvg());
        console.log(`gráfico em ${destino}`);
        return 0;
      }
      case "serve": {
        let porta = PORTA;
        for (let i = 1; i < args.length; i++) {
          if (args[i] === "--porta" && args[i + 1]) {
            porta = Number(args[++i]);
            if (!Number.isInteger(porta)) throw new ErroRede("--porta precisa de um número");
          } else {
            throw new ErroRede(`opção desconhecida: ${args[i]}`);
          }
        }
        servir(porta);
        return 0;
      }
      default:
        console.error(`comando desconhecido: ${args[0]}\n\n${AJUDA}`);
        return 2;
    }
  } catch (e) {
    console.error(`erro: ${e instanceof Error ? e.message : e}`);
    return 1;
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const codigo = executar(process.argv.slice(2));
  if (process.argv[2] !== "serve") process.exit(codigo);
}
