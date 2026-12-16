.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara276 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara276 demo

grafico:
	./bin/ara276 grafico assets/grafico.svg

serve:
	./bin/ara276 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara276 grafico /tmp/grafico-276.svg
	diff assets/grafico.svg /tmp/grafico-276.svg
	./bin/ara276 demo > /dev/null
	./bin/ara276 rede exemplo/rede.json > /dev/null

clean:
	rm -rf node_modules dist
