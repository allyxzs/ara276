import { createServer, type Server } from "node:http";
import { analisar, ErroRede, PORTA } from "./nucleo.ts";
import { demo } from "./demo.ts";
import { PAGINA } from "./pagina.ts";

function enviar(res: any, codigo: number, corpo: string, tipo = "application/json; charset=utf-8") {
  res.writeHead(codigo, { "Content-Type": tipo, "Content-Length": Buffer.byteLength(corpo) });
  res.end(corpo);
}

export function criarServidor(): Server {
  return createServer((req, res) => {
    const caminho = req.url ?? "/";
    if (req.method === "GET" && caminho === "/") {
      enviar(res, 200, PAGINA, "text/html; charset=utf-8");
    } else if (req.method === "GET" && caminho === "/api/health") {
      enviar(res, 200, JSON.stringify({ ok: true, agente: "ara276", porta: PORTA }));
    } else if (req.method === "GET" && caminho === "/api/demo") {
      enviar(res, 200, JSON.stringify(demo()));
    } else if (req.method === "POST" && caminho === "/api/rede") {
      const partes: Buffer[] = [];
      req.on("data", (p) => partes.push(p));
      req.on("end", () => {
        try {
          const dados = JSON.parse(Buffer.concat(partes).toString("utf-8") || "{}");
          enviar(res, 200, JSON.stringify(analisar(dados)));
        } catch (e) {
          const mensagem = e instanceof ErroRede ? e.message : "JSON inválido";
          enviar(res, 400, JSON.stringify({ erro: mensagem }));
        }
      });
    } else {
      enviar(res, 404, JSON.stringify({ erro: "rota não encontrada" }));
    }
  });
}

export function servir(porta: number = PORTA): Server {
  const servidor = criarServidor();
  servidor.listen(porta, "127.0.0.1", () => {
    console.log(`ARA 276 Freelancers Unidos em http://127.0.0.1:${porta} (Ctrl+C para parar)`);
  });
  return servidor;
}
