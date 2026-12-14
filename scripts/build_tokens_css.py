"""Genera tokens.css a partir de tokens.json.

tokens.json es la fuente (copia del kit). tokens.css es un archivo generado:
no se edita a mano. Para regenerarlo, desde la raíz del repo:

    python scripts/build_tokens_css.py
"""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
data = json.loads((ROOT / "tokens.json").read_text(encoding="utf-8"))

light, dark = [], []


def add(name, value):
    if isinstance(value, dict):
        light.append(f"  --{name}: {value.get('light', value.get('dark'))};")
        if "dark" in value and value["dark"] != value.get("light"):
            dark.append(f"  --{name}: {value['dark']};")
    else:
        light.append(f"  --{name}: {value};")


for group in ("color", "spacing", "radius", "shadow"):
    for token in data.get(group, {}).get("tokens", []):
        add(token["name"], token["value"])

for family, stack in data.get("type", {}).get("families", {}).items():
    add(f"font-{family}", stack)

out = [
    "/* GENERADO por scripts/build_tokens_css.py desde tokens.json. No editar a mano. */",
    "/* Tema claro por defecto; el oscuro se activa con data-theme=\"dark\" en un contenedor o en <html>. */",
    ":root {",
    *light,
    "}",
    "",
    '[data-theme="dark"] {',
    *dark,
    "}",
    "",
]
(ROOT / "tokens.css").write_text("\n".join(out), encoding="utf-8", newline="\n")
print(f"tokens.css: {len(light)} variables, {len(dark)} con valor oscuro")
