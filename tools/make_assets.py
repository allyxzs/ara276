#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (960x540) com PIL.

Reflete a UI real: preto/lima financeiro, faixas de preço em barras
com mediana, cartões de vidro e números grandes da demo.
"""
import os

from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.join(os.path.dirname(__file__), "..")
L, A = 960, 540
FUNDO, VIDRO, BORDA = (5, 7, 5), (20, 26, 14), (90, 130, 40)
TEXTO, SUAVE, LIMA, LIMA_ESC = (242, 247, 232), (147, 164, 135), (163, 230, 53), (63, 98, 18)
FAIXAS = [("Desenvolvimento", 3, 130, 150, 180), ("Design", 3, 75, 90, 120),
          ("Fotografia", 2, 95, 102.5, 110), ("Redação", 2, 65, 72.5, 80)]
INDICACOES = [("Padaria Pão Dourado", "Design · indicar Gabi R$ 90/h", "99"),
              ("Loja Vitrine", "Desenvolvimento · indicar Leo R$ 150/h", "69"),
              ("Clínica Sorriso", "Redação · indicar Igor R$ 80/h", "74"),
              ("Buffet Festa Boa", "Fotografia · indicar Bia R$ 110/h", "69")]


def fonte(tamanho, negrito=False):
    nome = "DejaVuSans-Bold.ttf" if negrito else "DejaVuSans.ttf"
    caminho = "/usr/share/fonts/truetype/dejavu/" + nome
    return ImageFont.truetype(caminho, tamanho) if os.path.exists(caminho) \
        else ImageFont.load_default()


def cena(fase):
    img = Image.new("RGB", (L, A), FUNDO)
    dr = ImageDraw.Draw(img, "RGBA")
    dr.ellipse([560, -260, 1160, 240], fill=(34, 54, 12, 140))
    dr.ellipse([-220, 330, 320, 760], fill=(16, 26, 8, 130))
    dr.text((36, 26), "ARA 276 · Freelancers Unidos", font=fonte(30, True), fill=TEXTO)
    dr.text((36, 64), "Indicações, faixas de preço e apoio entre autônomos",
            font=fonte(16), fill=SUAVE)
    for i, rotulo in enumerate(("Preços", "Indicações", "Apoio")):
        x = 640 + i * 104
        cor = LIMA if i == 0 else VIDRO
        dr.rounded_rectangle([x, 28, x + 96, 60], 16, fill=cor, outline=BORDA)
        dr.text((x + 48, 44), rotulo, font=fonte(13, i == 0),
                fill=(22, 36, 10) if i == 0 else SUAVE, anchor="mm")
    dr.rounded_rectangle([36, 96, 610, 504], 24, fill=VIDRO + (230,), outline=BORDA, width=2)
    for i, (valor, rotulo) in enumerate((("10", "freelancers"), ("9", "disponíveis"), ("4", "pedidos"))):
        x = 66 + i * 170
        dr.text((x, 112), valor, font=fonte(42, True), fill=(TEXTO, LIMA, TEXTO)[i])
        dr.text((x + 2, 160), rotulo, font=fonte(14), fill=SUAVE)
    dr.text((66, 196), "Faixas de preço da rede (R$/hora fictícios)",
            font=fonte(17, True), fill=TEXTO)
    y = 232
    for servico, amostras, minimo, mediana, maximo in FAIXAS:
        dr.text((66, y), servico, font=fonte(15, True), fill=TEXTO)
        dr.text((580, y), f"{amostras} amostras · mediana R$ {mediana:g}/h",
                font=fonte(13), fill=SUAVE, anchor="ra")
        dr.rounded_rectangle([66, y + 26, 580, y + 40], 7, fill=(26, 32, 19))
        x1 = 66 + minimo / 200 * 514
        x2 = 66 + maximo / 200 * 514
        crescimento = min(1.0, 0.35 + fase * 0.12)
        dr.rounded_rectangle([x1, y + 26, x1 + (x2 - x1) * crescimento, y + 40], 7, fill=LIMA_ESC)
        xm = 66 + mediana / 200 * 514
        dr.rounded_rectangle([xm - 3, y + 22, xm + 3, y + 44], 3, fill=LIMA)
        dr.text((66, y + 46), f"R$ {minimo}", font=fonte(11), fill=SUAVE)
        dr.text((580, y + 46), f"R$ {maximo}", font=fonte(11), fill=SUAVE, anchor="ra")
        y += 66
    dr.rounded_rectangle([634, 96, 924, 504], 24, fill=VIDRO + (230,), outline=BORDA, width=2)
    dr.text((654, 116), "Indicações", font=fonte(18, True), fill=TEXTO)
    y = 156
    for cliente, detalhe, pontos in INDICACOES:
        dr.text((654, y), cliente, font=fonte(14, True), fill=TEXTO)
        dr.text((654, y + 22), detalhe, font=fonte(12), fill=LIMA)
        dr.text((904, y), pontos, font=fonte(20, True), fill=LIMA, anchor="ra")
        y += 72
    dr.text((654, 452), "faixa = amostra da rede,", font=fonte(12), fill=SUAVE)
    dr.text((654, 472), "não pesquisa de mercado", font=fonte(12), fill=SUAVE)
    return img


def main():
    os.makedirs(os.path.join(RAIZ, "assets"), exist_ok=True)
    cena(11).save(os.path.join(RAIZ, "assets", "print.png"))
    quadros = [cena(i) for i in range(12)]
    quadros[0].save(os.path.join(RAIZ, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=150, loop=0)
    print("print.png e demo.gif gerados (960x540, 12 quadros)")


if __name__ == "__main__":
    main()
