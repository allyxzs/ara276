import assert from "node:assert/strict";
import { test } from "node:test";
import { analisar, ErroRede, quantil } from "../src/nucleo.ts";
import { demo } from "../src/demo.ts";
import { graficoSvg } from "../src/grafico.ts";
import { executar } from "../src/main.ts";

test("demo determinística e valores conferidos", () => {
  assert.deepEqual(demo(), demo());
  const d = demo();
  assert.equal(d.total_freelancers, 10);
  assert.equal(d.disponiveis, 9);
  const design = d.faixas_de_preco.find((f) => f.servico === "Design");
  assert.deepEqual(
    [design?.minimo, design?.mediana, design?.maximo],
    [75, 90, 120],
  );
  const dev = d.faixas_de_preco.find((f) => f.servico === "Desenvolvimento");
  assert.equal(dev?.mediana, 150);
});

test("indicação respeita serviço, disponibilidade e orçamento", () => {
  const d = demo();
  const padaria = d.indicacoes[0];
  assert.equal(padaria.indicacoes[0].nome, "Gabi");
  assert.equal(padaria.indicacoes[0].pontos, 99);
  assert.equal(padaria.indicacoes[0].dentro_do_orcamento, true);
  // Tati (Design) está indisponível e não pode ser indicada.
  assert.ok(!padaria.indicacoes.some((c) => c.nome === "Tati"));
  const clinica = d.indicacoes[2];
  assert.equal(clinica.indicacoes[0].nome, "Igor");
  assert.equal(clinica.indicacoes[0].dentro_do_orcamento, false);
});

test("apoio mútuo casa oferece × busca", () => {
  const d = demo();
  assert.ok(d.apoio_mutuo.length > 0);
  assert.ok(
    d.apoio_mutuo.some(
      (p) => p.oferece === "Leo" && p.para === "Gabi" && p.temas.includes("contrato"),
    ),
  );
});

test("quantil com interpolação", () => {
  assert.equal(quantil([75, 90, 120], 0.5), 90);
  assert.equal(quantil([75, 90, 120], 0.25), 82.5);
  assert.equal(quantil([70], 0.75), 70);
});

test("validação e mascaramento", () => {
  assert.throws(() => analisar({ freelancers: [] }), ErroRede);
  assert.throws(
    () => analisar({ freelancers: [{ nome: "A", servico: "Design", preco_hora: 0 }] }),
    ErroRede,
  );
  const r = analisar({
    freelancers: [
      { nome: "A", servico: "Design", preco_hora: 90, nota: "meu token=segredo123 aqui" },
    ],
  });
  const texto = JSON.stringify(r);
  assert.ok(!texto.includes("segredo123"));
  assert.ok(texto.includes("••••"));
  assert.ok(r.ressalva.includes("não são pesquisa de mercado"));
});

test("grafico determinístico e CLI", () => {
  assert.equal(graficoSvg(), graficoSvg());
  assert.ok(graficoSvg().includes("mediana R$ 150/h"));
  assert.equal(executar(["--version"]), 0);
  assert.equal(executar(["inexistente"]), 2);
});
