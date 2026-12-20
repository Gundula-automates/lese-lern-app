"""Baut index.html aus der Vorlage, der Wortliste und der Schrift.

Aufruf:  python3 build.py "1.0 (2026-12-20)"
"""
import base64, json, pathlib, sys

basis = pathlib.Path(__file__).parent
version = sys.argv[1] if len(sys.argv) > 1 else "dev"
vorlage = (basis / "src/index.template.html").read_text(encoding="utf-8")
daten = json.loads((basis / "src/daten/wortliste.json").read_text(encoding="utf-8"))
schrift = base64.b64encode((basis / "src/schrift/PlaywriteDEGrund-Regular-subset.woff2").read_bytes()).decode()

html = (vorlage.replace("__FONT__", schrift)
               .replace("__DATA__", json.dumps(daten, ensure_ascii=False, separators=(",", ":")))
               .replace("__VERSION__", version))
(basis / "index.html").write_text(html, encoding="utf-8")
print("index.html gebaut, Version", version)
