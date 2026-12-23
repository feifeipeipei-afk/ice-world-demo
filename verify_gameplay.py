#!/usr/bin/env python3
"""Real first-level gameplay check: original controls only, then auto-next."""
from pathlib import Path
import json
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"
OUT = Path("verification/gameplay")
OUT.mkdir(parents=True, exist_ok=True)


def wait_game(page):
    page.wait_for_function("()=>window.editor&&window.d&&d.l&&d.l.H&&window.R&&R.n&&d.l.H.q(R.n.Pe)", timeout=35000)


def settle(page):
    wait_game(page)
    for _ in range(80):
        if page.evaluate('()=>!document.getElementById("run_button").disabled'):
            break
        point = page.evaluate('''()=>{const scene=d.l.H,dialog=scene.q(R.n.wc),modal=scene.q(R.n.Pe);
          const speaking=dialog&&dialog.Ix&&dialog.ry&&!dialog.jA&&window.Pg&&Pg[dialog.Ix]&&Pg[dialog.Ix][dialog.ry];
          const showingTip=modal&&modal.vf==='tip';const showingItem=modal&&modal.vf==='item'&&modal.DV;
          if(!speaking&&!showingTip&&!showingItem)return null;
          const r=document.querySelector('canvas').getBoundingClientRect();
          return {x:r.x+r.width*(showingItem?0.69:0.5),y:r.y+r.height*(showingItem?0.78:0.8)};}''')
        if point:
            page.mouse.click(point["x"], point["y"])
        page.wait_for_timeout(400)


def close_continue(page):
    """Invoke the original visible Continue button's Cocos callback."""
    return page.evaluate('''()=>{let found=null;function walk(n,d){if(found||!n)return;let r=null;try{r=n.Kc()}catch(e){}
      if(d===3&&r&&r.width>120&&r.height>40&&typeof n.fg==='function'&&String(n.fg).indexOf('clickOK')>=0){found=n;return;}
      (n.children||[]).forEach(c=>walk(c,d+1));}walk(d.l.H.q(R.n.Pe),0);if(found)found.fg.call(d.l.H.q(R.n.Pe));return !!found;}''')


def run_language(page, language, output):
    errors = []
    page.on("pageerror", lambda error: errors.append(error.stack))
    page.goto(f"{BASE}/lv-1.html?v=ice-20261223-2&language={language}")
    settle(page)
    for _ in range(3):
        page.locator("button.spell-function-move").click()
        page.wait_for_timeout(500)
    page.wait_for_function('()=>!document.getElementById("run_button").disabled', timeout=10000)
    result = {
        "language": language,
        "editor_code": page.evaluate('()=>editor.getValue()'),
        "run_clicked": False,
        "story_confirmed": None,
        "real_victory": False,
        "auto_panel": False,
        "auto_next_url": None,
        "page_errors": errors,
    }
    page.locator("#run_button").click()
    result["run_clicked"] = True
    try:
        page.wait_for_function('''()=>['item','victory'].includes(d.l.H.q(R.n.Pe).vf)''', timeout=15000)
        modal = page.evaluate('()=>d.l.H.q(R.n.Pe).vf')
        if modal == "item":
            result["story_confirmed"] = close_continue(page)
            page.wait_for_timeout(800)
            if page.locator(".ice-auto-next").count():
                result["real_victory"] = True
            elif page.url.endswith("lv-2.html") or page.url.endswith("lv-2.html?v=ice-20261223-2"):
                result["real_victory"] = True
            else:
                # The original first level may chain a story dialogue after
                # Continue; advance it with the same real canvas interaction.
                try:
                    settle(page)
                except Exception:
                    pass
        if not result["real_victory"]:
            page.wait_for_function('''()=>location.href.includes("/lv-2.html") ||
              (window.d && d.l && d.l.H && window.R && R.n && d.l.H.q(R.n.Pe) && d.l.H.q(R.n.Pe).vf === "victory")''',
              timeout=25000)
            result["real_victory"] = True
        if page.url.endswith("lv-2.html") or page.url.endswith("lv-2.html?v=ice-20261223-2"):
            result["auto_next_url"] = page.url
        else:
            page.locator(".ice-auto-next").wait_for(state="visible", timeout=5000)
            result["auto_panel"] = True
            page.screenshot(path=str(output / f"level-01-{language}-victory.png"), full_page=True)
            page.wait_for_url("**/lv-2.html?v=*", timeout=8000)
            result["auto_next_url"] = page.url
    except Exception as error:
        result["failure"] = str(error)
        page.screenshot(path=str(output / f"level-01-{language}-blocked.png"), full_page=True)
    result["passed"] = bool(result["real_victory"] and result["auto_next_url"] and not errors)
    page.close()
    return result


def main():
    results = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        context = browser.new_context(viewport={"width": 1366, "height": 768})
        bootstrap = context.new_page()
        bootstrap.goto(BASE + "/index.html?v=ice-20261223-2")
        bootstrap.evaluate("localStorage.music='off'")
        for language in ("python", "c_cpp"):
            setup = context.new_page()
            setup.goto(BASE + "/index.html?v=ice-20261223-2")
            setup.evaluate("(language)=>localStorage.language=language", language)
            setup.close()
            page = context.new_page()
            result = run_language(page, language, OUT)
            results.append(result)
            print(f"第1关 {language}: {'真实通关并通过自动下一关' if result['passed'] else '需检查'}", flush=True)
        browser.close()
    summary = {
        "checked": len(results),
        "passed": sum(bool(item["passed"]) for item in results),
        "results": results,
        "scope": "仅使用原运行按钮、原前进按钮、原剧情确认；真实到达胜利面板后检查自动下一关。",
    }
    (OUT / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    if summary["passed"] != summary["checked"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
