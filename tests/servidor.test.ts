import assert from "node:assert/strict";
import { test } from "node:test";
import type { AddressInfo } from "node:net";
import { criarServidor } from "../src/servidor.ts";

test("servidor: health, demo, página e POST", async () => {
  const servidor = criarServidor();
  await new Promise<void>((resolve) => servidor.listen(0, "127.0.0.1", resolve));
  const porta = (servidor.address() as AddressInfo).port;
  const base = `http://127.0.0.1:${porta}`;
  try {
    const health = await (await fetch(`${base}/api/health`)).json();
    assert.deepEqual(health, { ok: true, agente: "ara276", porta: 2760 });

    const demo = await (await fetch(`${base}/api/demo`)).json();
    assert.equal(demo.total_freelancers, 10);

    const pagina = await (await fetch(`${base}/`)).text();
    assert.ok(pagina.includes("Freelancers"));
    assert.ok(pagina.includes("Ressalva"));

    const post = await fetch(`${base}/api/rede`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        freelancers: [
          { nome: "Ana", servico: "Design", habilidades: ["identidade visual"], preco_hora: 90 },
        ],
        pedidos: [
          { cliente: "Padaria fictícia", servico: "Design",
            habilidades: ["identidade visual"], orcamento_hora_max: 100 },
        ],
      }),
    });
    const resultado = await post.json();
    assert.equal(resultado.indicacoes[0].indicacoes[0].nome, "Ana");

    const erro = await fetch(`${base}/api/rede`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}",
    });
    assert.equal(erro.status, 400);
  } finally {
    servidor.close();
  }
});
