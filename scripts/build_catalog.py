"""Genera components/README.md: el índice de todos los componentes.

Lee el README.md y el preview.html de cada carpeta de components/ y la lista
de componentes que exporta components/bundle.js. Es un archivo generado:
no se edita a mano. Para regenerarlo, desde la raíz del repo:

    python scripts/build_catalog.py
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COMP = ROOT / "components"

header = (COMP / "bundle.js").read_text(encoding="utf-8").splitlines()[0]
meta = json.loads(re.search(r"@ds-bundle: (\{.*\})", header).group(1))
exported = {c["name"] for c in meta["components"]}
namespace = meta["namespace"]


def read(path):
    return path.read_text(encoding="utf-8") if path.exists() else ""


def summary(text):
    """Primera oración del primer párrafo después del título."""
    for block in text.split("\n\n")[1:]:
        block = block.strip()
        if block and not block.startswith(("-", "<!--", "#", "|")):
            one_line = " ".join(block.split())
            match = re.match(r"(.+?[.:])(\s|$)", one_line)
            return (match.group(1) if match else one_line).rstrip(":.") + "."
    return ""


rows = {}
for folder in sorted(p for p in COMP.iterdir() if p.is_dir() and p.name != "lib"):
    text = read(folder / "README.md")
    group = re.search(r'@dsCard group="([^"]+)"', read(folder / "preview.html"))
    group = group.group(1) if group else "Sin grupo"
    kind = f"React (`{namespace}.{folder.name}`)" if folder.name in exported else "Patrón CSS/HTML"
    doc = f"[README]({folder.name}/README.md)" if text else "sin README"
    rows.setdefault(group, []).append(
        f"| **{folder.name}** | {summary(text) if text else 'Solo vista previa.'} | {kind} | {doc} · [preview]({folder.name}/preview.html) |"
    )

out = [
    "# Componentes",
    "",
    "<!-- GENERADO por scripts/build_catalog.py. No editar a mano. -->",
    "",
    f"{len(exported)} componentes React salen de `bundle.js` como `window.{namespace}.<Nombre>`; las props están en `index.d.ts`.",
    "Los marcados como patrón CSS/HTML no tienen función en el bundle: se arman con las clases de `bundle.css` que muestra su `preview.html`.",
    "Antes de usar uno, leé su README: dice qué provee quien lo usa, cuándo va y cuándo no.",
    "",
]
for group in sorted(rows):
    out += [f"## {group}", "", "| Componente | Qué es | Cómo se usa | Docs |", "|---|---|---|---|", *rows[group], ""]

(COMP / "README.md").write_text("\n".join(out), encoding="utf-8", newline="\n")
print(f"components/README.md: {sum(len(r) for r in rows.values())} componentes en {len(rows)} grupos")
