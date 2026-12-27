"""Actualiza la lista de componentes de index.html, la galería pública.

Lee components/README.md (se genera con build_catalog.py) y el alto de cada
preview.html. El resto de index.html se edita a mano. Para regenerarla, desde
la raíz del repo y después de build_catalog.py:

    python scripts/build_gallery.py
"""
import html
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
REPO = "https://github.com/FlorenciaAcu/floe-ecosystem/blob/main/components"

# Grupo en los preview.html -> nombre en la galería, en el orden en que se muestran.
GROUPS = {
    "Actions": "Acciones",
    "Forms": "Formularios",
    "Navigation": "Navegación",
    "Layout": "Estructura",
    "Content": "Contenido",
    "Data": "Datos",
    "Status": "Estados",
    "Ilustraciones": "Ilustraciones",
    "Movimiento": "Movimiento",
    "Productos": "Productos",
    "Ecosistema": "Ecosistema",
}
WIDE = {"Canvas", "SystemMap", "EcosystemMap"}  # diagramas: ocupan todo el ancho para verse horizontales
SKIP = {"Sin grupo"}  # Cover: la portada del kit, no es un componente


def inline(text):
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"\1", text)
    return re.sub(r"`(.+?)`", r"<code>\1</code>", text)


found, group = {}, None
for line in (ROOT / "components" / "README.md").read_text(encoding="utf-8").splitlines():
    if line.startswith("## "):
        group = line[3:]
    row = re.match(r"\| \*\*(\w+)\*\* \| (.+?) \| (React|Patrón)", line)
    if row and group not in SKIP:
        found.setdefault(group, []).append(row.groups())

unknown = set(found) - set(GROUPS)
if unknown:
    raise SystemExit(f"Grupos sin nombre en GROUPS: {', '.join(sorted(unknown))}")

out = []
for key, label in GROUPS.items():
    if key not in found:
        continue
    out.append(f'<section class="group" data-group="{label}"><h2 class="fx-h1">{label}</h2>')
    for name, what, _ in found[key]:
        preview = (ROOT / "components" / name / "preview.html").read_text(encoding="utf-8")
        height = re.search(r"@dsCard[^>]*height=(\d+)", preview)
        out.append(
            f'<article class="item{" item-wide" if name in WIDE else ""}" id="{name}"><div><h3 class="fx-h3">{name}</h3><p class="what">{inline(what)}</p>'
            f'<a class="more" href="{REPO}/{name}/README.md" aria-label="Leer la ficha de {name}">Leer la ficha</a></div>'
            f'<div><iframe class="view" src="components/vista.html#{name}" title="Vista previa de {name}" loading="lazy" '
            f'style="height:{height.group(1) if height else 240}px"></iframe></div></article>'
        )
    out.append("</section>")

index = ROOT / "index.html"
page, n = re.subn(
    r"(<!-- catalogo:inicio[^\n]*\n).*?(<!-- catalogo:fin -->)",
    lambda m: m.group(1) + "\n".join(out) + "\n" + m.group(2),
    index.read_text(encoding="utf-8"),
    flags=re.S,
)
if n != 1:
    raise SystemExit("index.html: no encontré las marcas catalogo:inicio y catalogo:fin")
index.write_text(page, encoding="utf-8", newline="\n")
print(f"index.html: {sum(map(len, found.values()))} componentes en {len(found)} grupos")
