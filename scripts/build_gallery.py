"""Actualiza las partes generadas de index.html, la página pública de Floe.

Los componentes salen de components/README.md (se genera con build_catalog.py)
y del alto de cada preview.html; los colores, espacios y radios, de tokens.json. El resto de index.html se edita a mano. Para regenerarla, desde
la raíz del repo y después de build_catalog.py:

    python scripts/build_gallery.py
"""
import html
import json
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
# Colores que se muestran, por grupo; la lista completa está en tokens.json.
COLORS = {
    "Superficies y texto": ["surface", "surface-raised", "surface-sunken", "ink", "ink-secondary", "ink-muted", "line", "line-strong"],
    "Acento y marca": ["accent", "accent-fill", "accent-hover", "accent-soft", "brand-magenta", "brand-cyan"],
    "Estados": ["success", "warning", "danger"],
    "Notas y pestañas": ["note-yellow", "note-pink", "note-cyan", "flag-1", "flag-2", "flag-3", "flag-4", "flag-5"],
}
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
    out.append(f'<section class="group" data-group="{label}"><h3 class="fx-h2">{label}</h3>')
    for name, what, _ in found[key]:
        preview = (ROOT / "components" / name / "preview.html").read_text(encoding="utf-8")
        height = re.search(r"@dsCard[^>]*height=(\d+)", preview)
        out.append(
            f'<article class="item{" item-wide" if name in WIDE else ""}" id="{name}"><div><h4 class="fx-h3">{name}</h4><p class="what">{inline(what)}</p>'
            f'<a class="more" href="{REPO}/{name}/README.md" aria-label="Leer la ficha de {name}">Leer la ficha</a></div>'
            f'<div><iframe class="view" src="components/vista.html#{name}" title="Vista previa de {name}" loading="lazy" '
            f'style="height:{height.group(1) if height else 240}px"></iframe></div></article>'
        )
    out.append("</section>")

tokens = json.loads((ROOT / "tokens.json").read_text(encoding="utf-8"))
values = {t["name"]: t["value"] for t in tokens["color"]["tokens"]}
colors = []
for label, names in COLORS.items():
    colors.append(f'<h3 class="fx-h2 sub">{label}</h3><ul class="colors">')
    for name in names:
        value = values[name]
        light, dark = (value["light"], value["dark"]) if isinstance(value, dict) else (value, value)
        text = light if light == dark else f"{light} claro</span><span>{dark} oscuro"
        colors.append(
            f'<li><div class="swatch" aria-hidden="true"><i style="background:{light}"></i><i style="background:{dark}"></i></div>'
            f"<b>{name}</b><span>{text}</span></li>"
        )
    colors.append("</ul>")

shapes = ['<h3 class="fx-h2 sub">Espacio</h3><ul class="shape">']
for t in tokens["spacing"]["tokens"]:
    if t["name"].startswith("space-"):
        shapes.append(f'<li><i class="s" style="width:{t["value"]}"></i><b>{t["name"]}</b><span>{t["value"]}</span></li>')
shapes.append('</ul><h3 class="fx-h2 sub">Radios</h3><ul class="shape">')
seen = set()
for t in sorted(tokens["radius"]["tokens"], key=lambda t: float(t["value"][:-2])):
    if t["value"] not in seen:  # hay nombres distintos con el mismo valor
        seen.add(t["value"])
        shapes.append(f'<li><i class="r" style="border-radius:{t["value"]}"></i><b>{t["name"]}</b><span>{t["value"]}</span></li>')
shapes.append("</ul>")

index = ROOT / "index.html"
page = index.read_text(encoding="utf-8")
for mark, lines in (("colores", colors), ("formas", shapes), ("catalogo", out)):
    page, n = re.subn(
        rf"(<!-- {mark}:inicio[^\n]*\n).*?(<!-- {mark}:fin -->)",
        lambda m: m.group(1) + "\n".join(lines) + "\n" + m.group(2),
        page,
        flags=re.S,
    )
    if n != 1:
        raise SystemExit(f"index.html: no encontré las marcas {mark}:inicio y {mark}:fin")
index.write_text(page, encoding="utf-8", newline="\n")
print(f"index.html: {sum(map(len, found.values()))} componentes en {len(found)} grupos")
