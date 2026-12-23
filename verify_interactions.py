#!/usr/bin/env python3
"""Focused regression checks for visible language controls and auto-advance."""
from pathlib import Path
import json
import re
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"
OUT = Path("verification/interactions")
OUT.mkdir(parents=True, exist_ok=True)
results = {}


def wait_game(page):
    page.wait_for_function("()=>window.editor&&window.d&&d.l&&d.l.H&&window.R&&R.n&&d.l.H.q(R.n.Pe)", timeout=35000)


def settle_game(page):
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


def switch(page, language):
    page.locator(f'.ice-language-switch button[data-language="{language}"]').click()
    page.wait_for_load_state("domcontentloaded")
    wait_game(page)
    page.wait_for_function('(language)=>window.language===language', arg=language)


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
    context = browser.new_context(viewport={"width": 1366, "height": 768})
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(error.stack))
    page.goto(BASE + "/lv-1.html?interaction=language")
    wait_game(page)
    page.locator(".ice-language-switch").wait_for(state="visible")
    results["language_buttons_visible"] = page.locator(".ice-language-switch button").count() == 2
    switch(page, "c_cpp")
    results["python_to_cpp"] = page.evaluate('()=>localStorage.language==="c_cpp"&&window.language==="c_cpp"')
    switch(page, "python")
    results["cpp_to_python"] = page.evaluate('()=>localStorage.language==="python"&&window.language==="python"')
    page.screenshot(path=str(OUT / "language-switch.png"))

    # Drive only the victory UI state to test the new navigation feature itself.
    page.goto(BASE + "/lv-2.html?interaction=auto-next")
    wait_game(page)
    page.evaluate('()=>d.l.H.q(R.n.Pe).vf="victory"')
    page.locator(".ice-auto-next").wait_for(state="visible")
    results["countdown_text"] = page.locator(".ice-auto-next strong").inner_text()
    page.screenshot(path=str(OUT / "auto-next.png"))
    page.wait_for_url(re.compile(r"/lv-3\.html(?:\?|$)"), timeout=7000)
    results["auto_next_2_to_3"] = "/lv-3.html" in page.url

    wait_game(page)
    page.evaluate('()=>d.l.H.q(R.n.Pe).vf="victory"')
    page.locator('[data-action="stay"]').click()
    page.wait_for_timeout(3800)
    results["stay_cancels_auto_next"] = "/lv-3.html" in page.url and page.locator(".ice-auto-next").count() == 0

    page.goto(BASE + "/lv-4.html?interaction=immediate")
    wait_game(page)
    page.evaluate('()=>d.l.H.q(R.n.Pe).vf="victory"')
    page.locator('[data-action="next"]').click()
    page.wait_for_url(re.compile(r"/lv-5\.html(?:\?|$)"), timeout=5000)
    results["immediate_next_4_to_5"] = "/lv-5.html" in page.url

    page.goto(BASE + "/lv-12.html?interaction=finish")
    settle_game(page)
    page.evaluate('()=>{const m=d.l.H.q(R.n.Pe);Object.defineProperty(m,"vf",{configurable:true,get:()=>"victory"});}')
    page.wait_for_url(re.compile(r"/index\.html(?:\?|$)"), timeout=7000)
    results["level_12_returns_to_map"] = "/index.html" in page.url

    # The original canvas back button requests /play/... with parameters.
    page.goto(BASE + "/lv-6.html?v=ice-20261223-3&interaction=back")
    wait_game(page)
    page.evaluate('aha_exec("jump_url","/play/?to_bigmap=1&lv_id=lab_depot_006")')
    page.wait_for_url("**/index.html*", timeout=7000)
    results["back_button_returns_to_map"] = page.url.startswith(BASE + "/index.html")
    results["page_errors"] = errors
    results["passed"] = all(value is True for key, value in results.items() if key not in {"countdown_text", "page_errors", "passed"}) and not errors
    browser.close()

(OUT / "results.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
print(json.dumps(results, ensure_ascii=False, indent=2))
if not results["passed"]:
    raise SystemExit(1)
