#!/usr/bin/env python3
"""
Gera o conjunto PROVISÓRIO de ícones/splash/gráficos da OLVE a partir dos tokens do tema
(src/theme/tokens.ts): "O" em Fraunces SemiBold, gelo #F2F8FF sobre azul-marinho #0A2F57, com um ponto de acento água-marinha #3FE0D0.

ISTO NÃO É A MARCA DEFINITIVA. É um substituto digno dos ícones padrão do template do Expo, para que o primeiro APK/preview
não saia com o ícone genérico. Quando houver logotipo aprovado, substitua os arquivos (mesmos nomes e tamanhos; ver
docs/PUBLICACAO_CHECKLIST.md) — ou ajuste as constantes abaixo e rode de novo.

Uso (na raiz do repositório; precisa de Pillow e de `npm install` feito, por causa da fonte):
    python3 scripts/brand/generate-provisional-assets.py
"""
import math
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[2]
FONT = ROOT / "node_modules/@expo-google-fonts/fraunces/600SemiBold/Fraunces_600SemiBold.ttf"
INTER = ROOT / "node_modules/@expo-google-fonts/inter/600SemiBold/Inter_600SemiBold.ttf"
IMG = ROOT / "assets/images"
STORE = ROOT / "docs/store/assets"

NAVY = (0x0A, 0x2F, 0x57, 255)     # theme (claro): hero — azul-marinho
ICE = (0xF2, 0xF8, 0xFF, 255)      # theme: onHero
AQUA = (0x3F, 0xE0, 0xD0, 255)     # theme (escuro): accent — água-marinha


def glyph_layer(size: int, glyph_height_ratio: float, color=ICE, dot=True) -> Image.Image:
    """Camada transparente `size`² com o "O" centralizado (altura do glifo = ratio × size) e o ponto de acento."""
    # fonte grande o bastante para medir o "O" real (as métricas da fonte incluem espaço vertical)
    probe = ImageFont.truetype(str(FONT), 1000)
    l, t, r, b = probe.getbbox("O")
    scale = (size * glyph_height_ratio) / (b - t)
    font = ImageFont.truetype(str(FONT), max(1, round(1000 * scale)))
    l, t, r, b = font.getbbox("O")
    layer = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    x = (size - (r - l)) / 2 - l
    y = (size - (b - t)) / 2 - t
    d.text((x, y), "O", font=font, fill=color)
    if dot:
        # ponto de acento no "olho" do O (centro da contraforma)
        radius = (b - t) * 0.105
        cx, cy = size / 2, size / 2
        d.ellipse((cx - radius, cy - radius, cx + radius, cy + radius), fill=AQUA if color == ICE else color)
    return layer


def assert_in_safe_zone(layer: Image.Image, name: str) -> None:
    """Falha se algum pixel opaco ficar fora do círculo de segurança do ícone adaptativo (diâmetro 66/108 do lado)."""
    alpha = layer.split()[-1]
    w, h = layer.size
    px = alpha.load()
    limit = w * 66 / 108 / 2
    far = max(math.hypot(x - w / 2, y - h / 2) for y in range(0, h, 2) for x in range(0, w, 2) if px[x, y] > 128)
    print(f"  zona segura de {name}: pixel mais distante {far:.0f}px, limite {limit:.0f}px")
    assert far <= limit, f"{name}: desenho fora da zona segura ({far:.0f}px > {limit:.0f}px)"


def solid(size: int, color) -> Image.Image:
    return Image.new("RGBA", (size, size), color)


def save(im: Image.Image, path: Path, flatten=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    if flatten:
        base = Image.new("RGB", im.size, NAVY[:3])
        base.paste(im, mask=im.split()[-1])
        im = base
    im.save(path, optimize=True)
    print(f"  {path.relative_to(ROOT)}  {im.size[0]}x{im.size[1]}  {im.mode}")


def main():
    if not FONT.exists():
        raise SystemExit(f"Fonte não encontrada: {FONT}\nRode `npm install` antes.")
    print("Ícones do app (assets/images):")

    # ícone principal 1024² (iOS não aceita transparência; o Android usa as camadas adaptativas abaixo)
    icon = Image.alpha_composite(solid(1024, NAVY), glyph_layer(1024, 0.56))
    save(icon, IMG / "icon.png", flatten=True)

    # Android adaptativo: 1024², zona segura = círculo central de 66/108 ≈ 61% → glifo com 50% da altura (pixel mais distante ≈ 260 px < 313 px de raio seguro, em 1024²)
    save(solid(1024, NAVY), IMG / "android-icon-background.png")
    foreground = glyph_layer(1024, 0.50)
    assert_in_safe_zone(foreground, "android-icon-foreground")
    save(foreground, IMG / "android-icon-foreground.png")
    # monocromático (Android 13 "ícones temáticos"): só a silhueta, sem o ponto de acento; o sistema pinta a cor
    mono = glyph_layer(1024, 0.50, color=(255, 255, 255, 255), dot=False)
    assert_in_safe_zone(mono, "android-icon-monochrome")
    save(mono, IMG / "android-icon-monochrome.png")

    # splash: glifo gelo sobre transparente (o plugin aplica o fundo #04101D, o mesmo do tema escuro); quadrado para escalar sem distorcer
    save(glyph_layer(1024, 0.62), IMG / "splash-icon.png")

    # favicon web 48²: fundo verde sólido para ler em aba clara e escura
    fav = Image.alpha_composite(solid(192, NAVY), glyph_layer(192, 0.62)).resize((48, 48), Image.LANCZOS)
    save(fav, IMG / "favicon.png", flatten=True)

    print("Recursos das lojas (docs/store/assets) — RASCUNHOS:")
    # Play: ícone 512×512 PNG 32 bits (a loja aplica o arredondamento; mandar o quadrado cheio)
    play = Image.alpha_composite(solid(1024, NAVY), glyph_layer(1024, 0.56)).resize((512, 512), Image.LANCZOS)
    save(play, STORE / "play-icon-512.png")

    # Play: imagem de destaque 1024×500, SEM transparência. O Google recomenda NÃO repetir a marca do ícone aqui
    # (aparecem lado a lado) e manter o foco no centro, longe das zonas de corte: por isso só texto centralizado.
    W, H = 1024, 500
    fg = Image.new("RGB", (W, H), NAVY[:3])
    d = ImageDraw.Draw(fg)
    title = ImageFont.truetype(str(FONT), 66)
    sub = ImageFont.truetype(str(INTER), 30)

    def centered(y, text, font, fill):
        l, t, r, b = d.textbbox((0, 0), text, font=font)
        assert r - l <= W * 0.8, f"texto largo demais para a zona central: {text!r} ({r - l}px)"
        d.text(((W - (r - l)) / 2 - l, y), text, font=font, fill=fill)

    centered(165, "Estude. Evolua. Planeje.", title, ICE[:3])
    d.rounded_rectangle((W / 2 - 48, 277, W / 2 + 48, 285), radius=4, fill=AQUA[:3])
    centered(312, "Cursos, concursos e carreira, em português", sub, AQUA[:3])
    save(fg, STORE / "play-feature-graphic-1024x500.png")


if __name__ == "__main__":
    main()
