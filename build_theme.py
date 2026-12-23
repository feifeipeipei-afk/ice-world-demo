#!/usr/bin/env python3
"""Build the standalone ice-theme demo without mutating the original site."""
from __future__ import annotations

import hashlib
import json
import random
import re
import shutil
from pathlib import Path
from typing import Iterable

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT.parent / "ahacode-lan" / "site"
DEST = ROOT / "site"
THEME = ROOT / "theme"


def digest(path: Path) -> str:
    value = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            value.update(chunk)
    return value.hexdigest()


def source_manifest() -> dict[str, str]:
    return {
        path.relative_to(SOURCE).as_posix(): digest(path)
        for path in sorted(SOURCE.rglob("*"))
        if path.is_file()
    }


def ignore_original(directory: str, names: list[str]) -> set[str]:
    ignored = {"index.html", "game_web.min.js", "__pycache__"} & set(names)
    for name in names:
        match = re.fullmatch(r"lv-(\d+)\.html", name)
        if match and int(match.group(1)) > 12:
            ignored.add(name)
    return ignored


def ice_color(path: Path, strength: float = 0.90) -> None:
    with Image.open(path) as original:
        original.load()
        # Palette PNGs can store transparency in info rather than an A band.
        # Convert through RGBA before any colour work so the mask is never lost.
        rgba = original.convert("RGBA")
        alpha = rgba.getchannel("A") if path.suffix.lower() == ".png" or "A" in original.getbands() else None
        rgb = rgba.convert("RGB")
        gray = ImageOps.grayscale(rgb)
        mapped = ImageOps.colorize(
            gray,
            black="#04152f",
            mid="#5c9fbd",
            white="#effcff",
            midpoint=118,
        )
        tinted = Image.blend(rgb, mapped, strength)
        tinted = ImageEnhance.Brightness(tinted).enhance(1.07)
        tinted = ImageEnhance.Contrast(tinted).enhance(0.97)
        if alpha is not None:
            tinted = tinted.convert("RGBA")
            tinted.putalpha(alpha)
        save_image(tinted, path)


def snowflake(draw: ImageDraw.ImageDraw, x: float, y: float, radius: float, color: tuple) -> None:
    import math
    for angle in (0, 60, 120):
        radians = math.radians(angle)
        dx = math.cos(radians) * radius
        dy = math.sin(radians) * radius
        draw.line((x - dx, y - dy, x + dx, y + dy), fill=color, width=1)


def add_frost(path: Path) -> None:
    with Image.open(path) as image:
        base = image.convert("RGBA")
        width, height = base.size
        overlay = Image.new("RGBA", base.size, (0, 0, 0, 0))
        draw = ImageDraw.Draw(overlay)
        rng = random.Random(path.as_posix())
        for index in range(44):
            side = index % 4
            if side == 0:
                x, y = rng.uniform(0, width), rng.uniform(0, height * 0.09)
            elif side == 1:
                x, y = rng.uniform(0, width), rng.uniform(height * 0.91, height)
            elif side == 2:
                x, y = rng.uniform(0, width * 0.07), rng.uniform(0, height)
            else:
                x, y = rng.uniform(width * 0.93, width), rng.uniform(0, height)
            radius = rng.uniform(max(2, width / 500), max(4, width / 190))
            snowflake(draw, x, y, radius, (225, 250, 255, rng.randint(45, 115)))
        for _ in range(90):
            x = rng.randrange(max(1, width))
            y = rng.randrange(max(1, height))
            radius = rng.choice((1, 1, 1, 2)) * max(1, width // 900)
            draw.ellipse((x - radius, y - radius, x + radius, y + radius), fill=(235, 252, 255, rng.randint(25, 70)))
        # Fine ice-crystal highlights around the perimeter, never over the puzzle centre.
        draw.rectangle((1, 1, width - 2, height - 2), outline=(203, 244, 255, 65), width=max(1, width // 600))
        result = Image.alpha_composite(base, overlay)
        save_image(result, path)


def save_image(image: Image.Image, path: Path) -> None:
    suffix = path.suffix.lower()
    if suffix in (".jpg", ".jpeg"):
        image.convert("RGB").save(path, quality=94, subsampling=0, optimize=True)
    else:
        image.save(path, optimize=True)


def winter_landscape(size: tuple[int, int]) -> Image.Image:
    width, height = size
    image = Image.new("RGB", size)
    pixels = image.load()
    for y in range(height):
        ratio = y / max(1, height - 1)
        if ratio < 0.62:
            t = ratio / 0.62
            start, end = (4, 19, 46), (50, 119, 151)
        else:
            t = (ratio - 0.62) / 0.38
            start, end = (166, 214, 229), (221, 244, 248)
        color = tuple(round(start[c] * (1 - t) + end[c] * t) for c in range(3))
        for x in range(width):
            pixels[x, y] = color
    draw = ImageDraw.Draw(image, "RGBA")
    rng = random.Random(20261222)
    for _ in range(max(30, width // 18)):
        x, y = rng.randrange(width), rng.randrange(max(1, int(height * 0.52)))
        r = rng.choice((1, 1, 2, 2, 3))
        draw.ellipse((x-r, y-r, x+r, y+r), fill=(220, 250, 255, rng.randint(70, 190)))
    # Distant snowy mountain ranges.
    draw.polygon([(0, height*.66), (width*.16, height*.27), (width*.31, height*.63), (width*.47, height*.20), (width*.68, height*.65), (width*.83, height*.31), (width, height*.62), (width, height), (0, height)], fill=(79, 133, 159, 255))
    draw.polygon([(width*.08, height*.46), (width*.16, height*.27), (width*.24, height*.46), (width*.18, height*.39), (width*.15, height*.44), (width*.13, height*.37)], fill=(231, 249, 252, 255))
    draw.polygon([(width*.36, height*.43), (width*.47, height*.20), (width*.58, height*.45), (width*.49, height*.36), (width*.46, height*.40), (width*.43, height*.33)], fill=(239, 252, 254, 255))
    draw.polygon([(width*.75, height*.47), (width*.83, height*.31), (width*.93, height*.50), (width*.84, height*.42), (width*.81, height*.46)], fill=(225, 247, 251, 255))
    draw.polygon([(0, height*.68), (width*.23, height*.59), (width*.46, height*.68), (width*.72, height*.58), (width, height*.68), (width, height), (0, height)], fill=(213, 239, 245, 255))
    # Frozen lake and cracks.
    draw.polygon([(0, height*.81), (width*.31, height*.70), (width*.69, height*.72), (width, height*.79), (width, height), (0, height)], fill=(111, 176, 200, 255))
    for points in [(.08,.89,.26,.82,.39,.86,.54,.79),(.63,.88,.75,.80,.94,.85),(.40,.86,.45,.94,.60,.98)]:
        draw.line([(width*points[i], height*points[i+1]) for i in range(0, len(points), 2)], fill=(218, 247, 252, 120), width=max(1, width//700))
    # Pine silhouettes at both sides.
    for base_x, base_y, scale in [(width*.07,height*.82,height*.23),(width*.91,height*.78,height*.22),(width*.98,height*.88,height*.28)]:
        trunk = max(2, int(width*.006*scale/.23))
        draw.rectangle((base_x-trunk/2,base_y-scale*.65,base_x+trunk/2,base_y), fill=(18,64,80,255))
        for level in range(4):
            cy = base_y-scale + level*scale*.19
            half = scale*(.19+level*.065)
            draw.polygon([(base_x,cy),(base_x-half,cy+scale*.47),(base_x+half,cy+scale*.47)], fill=(18,70,87,255))
            draw.line((base_x-half*.8,cy+scale*.38,base_x,cy+scale*.31,base_x+half*.8,cy+scale*.38), fill=(227,247,250,190), width=max(1,int(scale*.015)))
    return image


def replace_landscape(path: Path) -> None:
    with Image.open(path) as old:
        size = old.size
    image = winter_landscape(size)
    save_image(image, path)


def selected_assets() -> Iterable[Path]:
    folders = [
        "res/hero", "res/grid", "res/modal", "res/bigmap", "res/instructions",
        "res/floorbuild", "res/play/prospect", "res/play/dialog", "res/play/button",
        "public/views/default/images/webapp", "public/views/default/images/play",
    ]
    folders += [f"res/play/lab_depot_{number:03d}" for number in range(1, 13)]
    seen: set[Path] = set()
    for folder in folders:
        root = DEST / folder
        if not root.exists():
            continue
        for path in sorted(root.rglob("*")):
            if path.suffix.lower() in (".png", ".jpg", ".jpeg") and path not in seen:
                seen.add(path)
                yield path
    fake = DEST / "res/fake_bg.png"
    if fake.exists():
        yield fake


def rewrite_runtime() -> None:
    config = DEST / "public/views/default/js/config.js"
    config.write_text('var AhaHostUrl = "";\nvar Is_develop = 0;\n', encoding="utf-8")
    web = DEST / "public/views/default/js/play/web_func.js"
    text = web.read_text(encoding="utf-8")
    old = 'case "jump_url":\n            window.location.href = data;\n            break;'
    new = '''case "jump_url":
            if (typeof data === "string") {
                var iceLevel = data.match(/(?:^|\\/)lv-(\\d{1,2})\\.html$/);
                if (iceLevel) {
                    data = "lv-" + iceLevel[1] + ".html";
                } else if (data === "/" || data === "/play" || data.indexOf("/play/") === 0) {
                    data = "index.html";
                }
            }
            window.location.href = data;
            break;'''
    if old not in text:
        raise RuntimeError("Cannot locate jump_url in copied web_func.js")
    text = text.replace(old, new)
    text = text.replace('window.location.href = AhaHostUrl;\n            break;\n        case "change_url":', 'window.location.href = "index.html";\n            break;\n        case "change_url":')
    text = text.replace('toolFunc.changeLocationUrl("/play/lv-" + cur_url_id + ".html");', 'toolFunc.changeLocationUrl("lv-" + cur_url_id + ".html");')
    text = text.replace("window.location.href='/play/lv-'", "window.location.href='lv-'")
    text = text.replace("var language;", "var language;\nwindow._hmt = window._hmt || [];", 1)
    text = text.replace('window.location.href="/play/lv-"', 'window.location.href="lv-"')
    unique_id_guard = '''            if (params["url"] === "/api/game/get_unique_id") {
                if (typeof callback === 'function') callback({status: 0, data: null});
                return;
            }
'''
    ajax_marker = '            jQuery.ajax({\n'
    ajax_position = text.find(ajax_marker, text.find('case "AhaGameInfo_http":'))
    if ajax_position < 0:
        raise RuntimeError("Cannot locate AhaGameInfo_http ajax call")
    text = text[:ajax_position] + unique_id_guard + text[ajax_position:]
    analytics_start = text.find("        case 'updateTongji':")
    if analytics_start < 0:
        raise RuntimeError("Cannot locate updateTongji in copied web_func.js")
    analytics_end = text.find("            break;", analytics_start)
    if analytics_end < 0:
        raise RuntimeError("Cannot locate end of updateTongji")
    analytics_end += len("            break;")
    text = text[:analytics_start] + "        case 'updateTongji':\n            break;" + text[analytics_end:]
    web.write_text(text, encoding="utf-8")
    # Cloud submission endpoints are intentionally local no-ops in this demo.
    # Editor contents and earned progress still use the original localStorage path.
    with web.open("a", encoding="utf-8") as stream:
        stream.write('''\n(function () {
    var nativeAjax = jQuery.ajax;
    jQuery.ajax = function (options) {
        if (options && typeof options.url === "string" && /\\/api\\/game\\/update_submit(?:_status)?(?:_userid)?$/.test(options.url)) {
            var deferred = jQuery.Deferred();
            var reply = {status: 1, data: {local: true}};
            setTimeout(function () {
                if (typeof options.success === "function") options.success(reply, "success", {getResponseHeader: function () { return null; }});
                deferred.resolve(reply);
            }, 0);
            return deferred.promise();
        }
        return nativeAjax.apply(this, arguments);
    };
}());\n''')

    # The original HTTP compatibility layer rewrote these URLs in responses.
    # This standalone copy performs the equivalent rewrite only in its own files.
    game = DEST / "game.min.js"
    game_text = game.read_text(encoding="utf-8")
    game_text = game_text.replace("https://www.ahacode.com/play/public/", "public/")
    game_text = game_text.replace("https://www.codeaha.com/play/public/", "public/")
    game_text = game_text.replace("public/views/default/gameType_choose.htm", "public/views/default/gameType_choose.htm?v=ice-20261223-3")
    for php in (3, 4, 9):
        old_tip = "https://www.ahacode.com/play/index.php?aha_php\\x3d" + str(php) + "\\x26lv_id\\x3d\"+ee"
        new_tip = "tips/php" + str(php) + "-\"+ee+\".html?lv_id=\"+ee"
        game_text = game_text.replace(old_tip, new_tip)
    access_marker = "var Qg={zh_CN:S"
    if access_marker not in game_text:
        raise RuntimeError("Cannot locate level configuration initialisation")
    game_text = game_text.replace(access_marker, "oe.Xia([1,2,3,4,5,6,7,8,9,10,11,12]);" + access_marker, 1)
    if "https://www.ahacode.com/play/public/" in game_text or "https://www.codeaha.com/play/public/" in game_text:
        raise RuntimeError("An absolute local UI URL remains in copied game.min.js")
    game.write_text(game_text, encoding="utf-8")


def copy_tips() -> None:
    snapshots = SOURCE.parent / "snapshots"
    tips = DEST / "tips"
    tips.mkdir(exist_ok=True)
    for php in (3, 4, 9):
        for number in range(1, 13):
            level = f"lab_depot_{number:03d}"
            source = snapshots / f"php{php}-{level}.html"
            if not source.exists():
                continue
            text = source.read_text(encoding="utf-8")
            text = text.replace("<head>", '<head>\n<base href="../">', 1)
            text = text.replace("</head>", '''<style>
body{background:#092440!important;color:#dff8ff!important}
#level-tip-container,.level-tip-content{color:#dff8ff!important}
.level-tip-content p,.level-tip-content div{color:#c4e8f4!important}
</style>\n</head>''', 1)
            (tips / source.name).write_text(text, encoding="utf-8")


def rewrite_levels() -> None:
    for number in range(1, 13):
        path = DEST / f"lv-{number}.html"
        text = path.read_text(encoding="utf-8")
        text = re.sub(r"<script>\s*var _hmt.*?</script>", "", text, flags=re.S)
        text = re.sub(r'<script src="https://qzonestyle[^>]+></script>', "", text)
        text = re.sub(r"<title>.*?</title>", f"<title>第{number}关 · 冰雪世界编程探险</title>", text, count=1)
        text = re.sub(r'<meta name="description" content="[^"]*"/>', '<meta name="description" content="冰雪世界主题的第一个星球编程闯关演示"/>', text, count=1)
        text = text.replace('src="public/views/default/js/play/web_func.js"', 'src="public/views/default/js/play/web_func.js?v=ice-20261223-3"')
        text = text.replace('src="game.min.js"', 'src="game.min.js?v=ice-20261223-3"')
        text = re.sub(r'public/views/default/js/config\.js\?v=[^"\s]+', 'public/views/default/js/config.js?v=ice-20261223-3', text)
        theme_link = '<link href="ice-theme.css?v=ice-20261223-3" type="text/css" rel="stylesheet" />'
        marker = '<link href="public/views/default/css/play_app.css" type="text/css" rel="stylesheet" />'
        if marker not in text:
            raise RuntimeError(f"Cannot locate stylesheet in {path.name}")
        text = text.replace(marker, marker + "\n" + theme_link, 1)
        progress_init = '''<script>
(function () {
    try {
        var current = parseInt(aha_lv_id.substring(10), 10);
        var saved = JSON.parse(localStorage.getItem("local_game_info") || "null");
        if (!saved || !saved.game_info || !Array.isArray(saved.chapter_labdepot)) {
            saved = {
                game_info: {},
                chapter_labdepot: [1,0,0,0,0,0,0,0,0,0,0,0],
                chapter_space: Array(12).fill(0), chapter_street: Array(12).fill(0),
                chapter_training: Array(12).fill(0), chapter_bridge: Array(12).fill(0),
                chapter_road: Array(13).fill(0), chapter_factory: Array(13).fill(0)
            };
        }
        while (saved.chapter_labdepot.length < 12) saved.chapter_labdepot.push(0);
        saved.chapter_labdepot[0] = saved.chapter_labdepot[0] || 1;
        saved.game_info.now_level = current;
        saved.game_info.open_level = 12;
        localStorage.setItem("local_game_info", JSON.stringify(saved));
    } catch (_) {}
}());
</script>'''
        text = text.replace("</head>", '    ' + progress_init + '\n    <script src="ice-theme.js?v=ice-20261223-3" defer></script>\n</head>', 1)
        path.write_text(text, encoding="utf-8")


def main() -> None:
    if not SOURCE.is_dir():
        raise SystemExit(f"Original site not found: {SOURCE}")
    before = source_manifest()
    if DEST.exists():
        shutil.rmtree(DEST)
    shutil.copytree(SOURCE, DEST, ignore=ignore_original)
    for name in ("index.html", "index.css", "ice-theme.css", "ice-theme.js"):
        shutil.copy2(THEME / name, DEST / name)
    rewrite_runtime()
    rewrite_levels()
    copy_tips()

    processed = []
    for path in selected_assets():
        ice_color(path)
        relative = path.relative_to(DEST).as_posix()
        if re.fullmatch(r"res/play/lab_depot_\d{3}/bg\d{3}\.jpg", relative):
            add_frost(path)
        processed.append(relative)

    for relative in ("res/play/loading/background.jpg", "res/bigmap/lab_depot_bg.jpg"):
        path = DEST / relative
        if path.exists():
            replace_landscape(path)
            if relative not in processed:
                processed.append(relative)

    after = source_manifest()
    if before != after:
        changed = sorted(key for key in before.keys() | after.keys() if before.get(key) != after.get(key))
        raise RuntimeError(f"Original source changed during build: {changed}")
    manifest = {
        "theme": "冰雪世界 / Ice Code Expedition",
        "source": "../ahacode-lan/site",
        "levels": list(range(1, 13)),
        "original_files_verified_unchanged": len(before),
        "original_sha256": before,
        "recolored_assets": processed,
    }
    (ROOT / "build-manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Built {DEST}")
    print(f"Verified {len(before)} original files unchanged; themed {len(processed)} image assets.")


if __name__ == "__main__":
    main()
