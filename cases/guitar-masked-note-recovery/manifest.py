"""Write checksums for the static demo, excluding the manifest itself."""
import hashlib
import json
from pathlib import Path

here = Path(__file__).resolve().parent
site = here.parents[1] / "docs" / here.name
out = site / "manifest.json"
files = []
for p in sorted(site.rglob("*")):
    if p.is_file() and p != out:
        data = p.read_bytes()
        files.append({"path": p.relative_to(site).as_posix(), "bytes": len(data),
                      "sha256": hashlib.sha256(data).hexdigest()})
out.write_text(json.dumps({"files": files}, ensure_ascii=False, indent=2) + "\n",
               encoding="utf-8", newline="\n")
