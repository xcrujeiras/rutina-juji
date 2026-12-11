"""Genera los iconos de «Rutina Juji» (PNG 180, 192, 512 y 512 maskable).

Uso:  python3 herramientas/generar_iconos.py [ruta/a/BarlowCondensed-Bold.ttf]

Si no se indica la fuente, la descarga de Google Fonts (licencia OFL).
Necesita Pillow (pip install pillow).
"""
import io, os, sys, urllib.request
from PIL import Image, ImageDraw, ImageFont

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, "icons")
FUENTE_URL = "https://raw.githubusercontent.com/google/fonts/main/ofl/barlowcondensed/BarlowCondensed-Bold.ttf"

BANDA = (0xF8, 0xD9, 0xD2)          # --band
CORAL = (0xEF, 0x65, 0x5B)          # --coral
TINTA = (0x28, 0x1B, 0x27)          # --ink (ciruela oscuro)
FINAL = tuple(round(.18 * c + .82 * b) for c, b in zip(CORAL, BANDA))  # como el degradado del encabezado


def fuente(ruta, tam):
    if ruta:
        return ImageFont.truetype(ruta, tam)
    datos = urllib.request.urlopen(FUENTE_URL, timeout=60).read()
    return ImageFont.truetype(io.BytesIO(datos), tam)


def fondo(n):
    """Degradado diagonal suave (125°) de --band a coral claro, igual que la banda del título."""
    g = Image.new("RGB", (n, n))
    px = g.load()
    for y in range(n):
        for x in range(n):
            t = (x * .57 + y * .82) / (n * 1.39)
            px[x, y] = tuple(round(a + (b - a) * t) for a, b in zip(BANDA, FINAL))
    return g


def icono(n, escala, ruta_fuente):
    img = fondo(n)
    d = ImageDraw.Draw(img)
    f = fuente(ruta_fuente, round(n * escala))
    texto = "RJ"
    # letras algo juntas, como el título (letter-spacing -0.035em)
    ancho_r = d.textlength("R", font=f)
    junta = -0.035 * f.size
    total = ancho_r + junta + d.textlength("J", font=f)
    x0 = (n - total) / 2
    caja = d.textbbox((0, 0), texto, font=f)
    alto = caja[3] - caja[1]
    y0 = (n - alto) / 2 - caja[1]
    d.text((x0, y0), "R", font=f, fill=TINTA)
    d.text((x0 + ancho_r + junta, y0), "J", font=f, fill=TINTA)
    return img


def main():
    ruta = sys.argv[1] if len(sys.argv) > 1 else None
    if ruta is None:
        # una sola descarga para todos los tamaños
        tmp = os.path.join(SALIDA, ".fuente-temporal.ttf")
        urllib.request.urlretrieve(FUENTE_URL, tmp)
        ruta = tmp
    os.makedirs(SALIDA, exist_ok=True)
    trabajos = [
        ("icon-180.png", 180, .62),           # apple-touch-icon (iOS redondea las esquinas)
        ("icon-192.png", 192, .62),
        ("icon-512.png", 512, .62),
        ("icon-512-maskable.png", 512, .46),  # letras dentro de la zona segura (círculo del 80 %)
    ]
    for nombre, n, esc in trabajos:
        icono(n, esc, ruta).save(os.path.join(SALIDA, nombre), optimize=True)
        print("creado", nombre)
    if ruta.endswith(".fuente-temporal.ttf"):
        os.remove(ruta)


if __name__ == "__main__":
    main()
