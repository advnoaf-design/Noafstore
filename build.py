from pathlib import Path
import html
import json
import re

root = Path(__file__).resolve().parent
public = root / "public"
template = (root / "source/home.html").read_text()
groups = {name: [] for name in re.findall(r"\{\{([a-z-]+)\}\}", template)}
machines = {"eco-solvent", "uv-printers", "dtf", "cutters", "laser", "cnc", "laminators"}
for item in json.loads((root / "source/catalogue.json").read_text()):
    category = item["category"]
    image = item["image"]
    asset = (public / image.lstrip("/")).resolve()
    if not image.startswith("/") or not asset.is_relative_to(public.resolve()) or not asset.is_file():
        raise ValueError(f"Missing local image for {item['name']}")
    name, description, image = (html.escape(item[key], quote=True) for key in ("name", "description", "image"))
    extra = " machine" if category in machines else ""
    groups[category].append(
        f'<button type="button" class="tile{extra} detail-card" data-description="{description}" aria-haspopup="dialog">'
        f'<img loading="lazy" decoding="async" src="{image}" alt="{name}">'
        f'<span class="item-name">{name}</span><span class="details-link">View details</span></button>'
    )
page = re.sub(r"\{\{([a-z-]+)\}\}", lambda m: "".join(groups[m[1]]), template)
(public / "index.html").write_text(page)
