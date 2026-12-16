# ARA 276 — Freelancers Unidos

![Demonstração do ARA 276](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="Logo: barras financeiras subindo em lima sobre preto">

**Indicações, faixas de preço e apoio entre autônomos — a rede se ajuda, sem sair da máquina.**

O ARA 276 organiza uma rede de freelancers: para cada pedido de cliente,
indica quem da rede combina (serviço, habilidades e orçamento); calcula
a faixa de preço de cada serviço a partir da própria lista (mínimo,
quartis e mediana); e casa o apoio mútuo — quem oferece revisão de
portfólio, ajuda com contrato ou precificação encontra quem busca. É
TypeScript no Node 22+, zero dependências, local e determinístico:
nenhum contato externo é feito.

> **Ressalva honesta:** os preços da demo são fictícios. Na sua lista, a
> faixa é calculada só das amostras da sua rede — referência interna
> entre colegas para conversar sobre preço, **não** pesquisa de mercado
> nem recomendação do que cobrar.

## O que ele faz

- **Indicações pontuadas** — habilidade em comum vale 30, estar dentro
  do orçamento 25 e a proximidade do teto soma; quem está indisponível
  não é indicado.
- **Faixas de preço por serviço** — mínimo, quartil 1, mediana, quartil
  3 e máximo de R$/hora, com o tamanho da amostra sempre visível.
- **Apoio mútuo** — pares oferece × busca por tema (contrato,
  precificação, revisão de portfólio…).
- **Painel preto/lima** — dashboard financeiro escuro, barras de faixa
  com a mediana em lima e números grandes.
- **Segredos mascarados** — tokens/senhas em campos livres saem `••••`.

## Demonstração (valores conferidos)

A demo usa 10 freelancers fictícios (9 disponíveis) em Design,
Desenvolvimento, Redação e Fotografia, com preços fictícios, e 4
pedidos de clientes fictícios:

```console
$ ./bin/ara276 demo
```

Resultado: medianas de **R$ 150/h em Desenvolvimento** (faixa
130–180), **R$ 90/h em Design** (75–120), R$ 102,50/h em Fotografia e
R$ 72,50/h em Redação. Indicação mais forte: **Gabi para a Padaria Pão
Dourado (99 pontos)** — identidade visual e social media, R$ 90/h dentro
do teto de R$ 100/h. Para a Clínica Sorriso, o indicado é o Igor (74),
mesmo acima do orçamento — a ferramenta mostra isso explicitamente.

![Interface: preto e lima, faixas de preço em barras](assets/print.png)

![Gráfico da demo](assets/grafico.svg)

## Como rodar

Pré-requisito: Node 22.18+ (type stripping nativo). Sem dependências.

```bash
./bin/ara276 demo                  # simulação local offline
./bin/ara276 rede exemplo/rede.json
./bin/ara276 grafico               # regenera assets/grafico.svg
./bin/ara276 serve                 # http://127.0.0.1:2760
./bin/ara276 --version
```

A entrada é um JSON com `freelancers` (`nome`, `servico`, `habilidades`,
`preco_hora`, `disponivel`, `oferece_apoio`, `busca_apoio`) e `pedidos`
(`cliente`, `servico`, `habilidades`, `orcamento_hora_max`).

## Interface web

`./bin/ara276 serve` sobe o painel em **http://127.0.0.1:2760** (somente
localhost): faixas de preço em barras com mediana, indicações por pedido
e formulário para colar sua rede em JSON.

API JSON local:

| Rota | O que devolve |
|---|---|
| `GET /api/health` | `{"ok": true, "agente": "ara276", "porta": 2760}` |
| `GET /api/demo` | faixas, indicações e apoio da demo (simulação local) |
| `POST /api/rede` | corpo `{"freelancers": [...], "pedidos": [...]}` → análise completa |

## Testes

```bash
make test    # node --test: núcleo, quartis, indicações, servidor
make check   # testes + grafico byte a byte + demo + exemplo
```

## Privacidade

Local e privado por construção: a lista (inclusive preços) é lida do
seu disco ou do formulário local, a interface escuta só em `127.0.0.1`
e a ferramenta não fala com ninguém — a indicação você faz pelo seu
canal. Sem contas, sem telemetria, sem nuvem.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
