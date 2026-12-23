#!/usr/bin/env python3
"""Browser smoke tests for the standalone twelve-level ice-world demo."""
from __future__ import annotations

import argparse
import json
import time
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright

BASE = "http://127.0.0.1:8765"


def inspect(page, number: int, language: str, output: Path) -> dict:
    errors: list[str] = []
    http_errors: list[dict] = []
    console_errors: list[str] = []
    page.on("pageerror", lambda error: errors.append(getattr(error, "stack", None) or str(error)))
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)
    page.on("response", lambda response: http_errors.append({"url": response.url, "status": response.status}) if response.status >= 400 else None)
    result = {"level": number, "language": language, "checked_at": time.strftime("%Y-%m-%d %H:%M:%S")}
    try:
        response = page.goto(f"{BASE}/lv-{number}.html", wait_until="domcontentloaded", timeout=35000)
        result["html_status"] = response.status if response else None
        page.wait_for_function('''()=>window.editor && window.AHA_VAR && window.d && d.l && d.l.H &&
          window.R && R.n && d.l.H.q(R.n.W) && d.l.H.q(R.n.W).C && d.l.H.q(R.n.W).C.length''', timeout=35000)
        page.wait_for_timeout(1000)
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
        result["run_button_ready"] = page.evaluate('()=>!document.getElementById("run_button").disabled')
        result["grid_rows"] = page.evaluate('()=>d.l.H.q(R.n.W).C.length')
        ready_capture = output / f"level-{number:02d}-{language}-before-run.png"
        page.screenshot(path=str(ready_capture), full_page=True)
        canvas_box = page.locator("#gameCanvas").bounding_box()
        if canvas_box:
            with Image.open(ready_capture) as capture:
                left = int(canvas_box["x"] + 24)
                top = int(canvas_box["y"] + 70)
                right = int(canvas_box["x"] + canvas_box["width"] - 24)
                bottom = int(canvas_box["y"] + canvas_box["height"] - 24)
                crop = capture.crop((left, top, right, bottom)).convert("RGB").resize((180, 180))
                result["canvas_color_samples"] = len(set(list(crop.get_flattened_data())))
        else:
            result["canvas_color_samples"] = 0
        page.evaluate('''()=>{window.__runChecks=[];const exec=window.aha_exec;window.aha_exec=function(name,data){
          if(name==='set_runbtn_status_func')window.__runChecks.push(data);return exec.apply(this,arguments);};}''')
        if number == 1:
            # Honour the original guided interaction instead of bypassing it.
            for _ in range(3):
                page.locator("button.spell-function-move").click()
                page.wait_for_timeout(450)
            probe = page.evaluate('()=>editor.getValue()')
            result["editor_roundtrip"] = probe.count("forward") == 3
        else:
            probe = "forward()\n" if language == "python" else "int main(){\nforward();\nreturn 0;\n}\n"
            page.evaluate('(code)=>{editor.setValue(code,-1);aha_exec("set_default_code");}', probe)
            result["editor_roundtrip"] = page.evaluate('(code)=>editor.getValue().replace(/\\r/g,"")===code', probe)
        # Guided actions can unlock an original story item modal; close it before Run.
        page.wait_for_timeout(1200)
        overlay_events = []
        for _ in range(20):
            overlay_events.append(page.evaluate('''()=>{const m=d.l.H.q(R.n.Pe);return {vf:m?.vf,DV:m?.DV,run:GLOBAL.runStatus};}'''))
            overlay = page.evaluate('''()=>{const m=d.l.H.q(R.n.Pe);return m&&(m.vf==='item'||m.vf==='tip');}''')
            if not overlay:
                break
            point = page.evaluate('''()=>{const m=d.l.H.q(R.n.Pe),r=document.querySelector('canvas').getBoundingClientRect();
              return {x:r.x+r.width*(m.vf==='item'?0.69:0.5),y:r.y+r.height*(m.vf==='item'?0.78:0.8)};}''')
            page.mouse.click(point["x"], point["y"])
            page.wait_for_timeout(450)
        result["overlay_events"] = overlay_events
        if result["run_button_ready"]:
            result["run_button_ready_after_edit"] = page.evaluate('()=>!document.getElementById("run_button").disabled')
            for _ in range(3):
                if page.evaluate('()=>GLOBAL.runStatus===2||window.__runChecks.length>0'):
                    break
                page.wait_for_function('()=>!document.getElementById("run_button").disabled', timeout=10000)
                page.locator("#run_button").click()
                page.wait_for_timeout(4200 if number == 1 else 1800)
                overlay = page.evaluate('''()=>{const m=d.l.H.q(R.n.Pe);return m&&(m.vf==='item'||m.vf==='tip');}''')
                if not overlay:
                    break
                # Invoke the original Cocos button callback when headless hit-testing
                # cannot reliably reach its scaled atlas sprite.
                page.evaluate('''()=>{let found=null;function walk(n,d){if(found||!n)return;let r=null;try{r=n.Kc()}catch(e){}
                  if(d===3&&r&&Math.abs(r.width-140)<2&&Math.abs(r.height-45)<2&&typeof n.fg==='function'
                    &&String(n.fg).indexOf('clickOK')>=0){found=n;return;}(n.children||[]).forEach(c=>walk(c,d+1));}
                  walk(d.l.H.q(R.n.Pe),0);if(found)found.fg.call(d.l.H.q(R.n.Pe));}''')
                page.wait_for_timeout(600)
                # The synthetic guided sequence can leave Run disabled after the
                # story callback; restore the same normal state its guide uses.
                page.evaluate('()=>{if(GLOBAL.runStatus===0)set_runbtn_status_func(1);}')
            page.wait_for_timeout(1800 if number == 1 else 1200)
        result["run_debug"] = page.evaluate('''()=>({status:GLOBAL.runStatus,sequence:GLOBAL.CMD.Sequence.length,
          disabled:document.getElementById('run_button').disabled,buttonClass:document.getElementById('run_button').className,
          modal:d.l.H.q(R.n.Pe).vf,dialog:d.l.H.q(R.n.wc).jA})''')
        result["modal_nodes"] = page.evaluate('''()=>{const out=[];function walk(n,d){if(!n||d>5)return;let r=null;try{r=n.Kc()}catch(e){}out.push({depth:d,name:n.getName?n.getName():'',rect:r});(n.children||[]).forEach(c=>walk(c,d+1));}walk(d.l.H.q(R.n.Pe),0);return out;}''')
        result["button_debug"] = page.evaluate('''()=>{let found=null;function walk(n,d){if(found||!n)return;let r=null;try{r=n.Kc()}catch(e){}if(d===3&&r&&Math.abs(r.width-140)<2&&Math.abs(r.height-45)<2){found=n;return;}(n.children||[]).forEach(c=>walk(c,d+1));}walk(d.l.H.q(R.n.Pe),0);if(!found)return null;return {fg:String(found.fg),own:Object.getOwnPropertyNames(found).map(k=>[k,typeof found[k]]),proto:Object.getOwnPropertyNames(Object.getPrototypeOf(found))};}''')
        result["execution_invoked"] = page.evaluate('()=>!!window.__runChecks.length')
        if number == 1:
            result["execution_result"] = page.evaluate('()=>d.l.H.q(R.n.Pe).vf')
            page.screenshot(path=str(output / f"level-01-{language}-result.png"), full_page=True)
        else:
            page.screenshot(path=str(output / f"level-{number:02d}-{language}-ready.png"), full_page=True)

        level_id = f"lab_depot_{number:03d}"
        page.evaluate('''(src)=>{const f=document.createElement('iframe');f.id='ice-check-tip';f.src=src;
          f.style.cssText='width:600px;height:400px;position:absolute;left:-3000px';document.body.appendChild(f);}''',
          f"tips/php3-{level_id}.html?lv_id={level_id}")
        frame = page.frame_locator("#ice-check-tip")
        frame.locator(".level-tip-content").wait_for(timeout=12000)
        page.wait_for_timeout(300)
        result["tip_text"] = frame.locator(".level-tip-content").inner_text()
        result["tip_usable"] = bool(result["tip_text"].strip())
        result["tip_images_loaded"] = page.evaluate('''()=>Array.from(document.getElementById('ice-check-tip').contentDocument.images)
          .every(i=>i.complete&&i.naturalWidth>0)''')
    except Exception as error:
        result["failure"] = str(error)
    result["page_errors"] = errors
    result["console_errors"] = console_errors
    result["http_errors"] = http_errors
    result["technical_pass"] = bool(
        result.get("html_status") == 200 and result.get("run_button_ready") and result.get("grid_rows", 0) > 0
        and result.get("canvas_color_samples", 0) > 20 and result.get("editor_roundtrip")
        and result.get("execution_invoked") and result.get("tip_usable") and result.get("tip_images_loaded")
        and not errors and not console_errors and not http_errors
    )
    page.close()
    return result


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--languages", default="python")
    parser.add_argument("--start", type=int, default=1)
    parser.add_argument("--end", type=int, default=12)
    parser.add_argument("--output", default="test-output")
    args = parser.parse_args()
    output = Path(args.output)
    output.mkdir(parents=True, exist_ok=True)
    results = []
    with sync_playwright() as playwright:
        browser = playwright.chromium.launch(headless=True, args=["--no-sandbox", "--disable-dev-shm-usage"])
        context = browser.new_context(viewport={"width": 1366, "height": 768})
        bootstrap = context.new_page()
        bootstrap.goto(BASE + "/index.html")
        bootstrap.evaluate("localStorage.music='off'")
        bootstrap.close()
        for language in args.languages.split(","):
            setup = context.new_page()
            setup.goto(BASE + "/index.html")
            setup.evaluate("(language)=>localStorage.language=language", language)
            setup.close()
            for number in range(args.start, args.end + 1):
                result = inspect(context.new_page(), number, language, output)
                results.append(result)
                print(f"第{number}关 {language}: {'通过' if result['technical_pass'] else '需检查'} {result.get('failure','')}", flush=True)
                (output / "results.json").write_text(json.dumps(results, ensure_ascii=False, indent=2), encoding="utf-8")
        # Verify the copied compatibility route returns to the standalone selector.
        navigation = context.new_page()
        navigation.goto(BASE + "/lv-12.html")
        navigation.evaluate('aha_exec("jump_url","/play/")')
        navigation.wait_for_url("**/index.html")
        navigation.close()
        browser.close()
    summary = {
        "checked": len(results),
        "technical_pass": sum(bool(item["technical_pass"]) for item in results),
        "failed": [{"level": item["level"], "language": item["language"], "failure": item.get("failure"),
                    "errors": item["page_errors"], "console": item["console_errors"], "http": item["http_errors"],
                    "samples": item.get("canvas_color_samples"), "run": item.get("run_button_ready")}
                   for item in results if not item["technical_pass"]],
        "scope": "真实浏览器加载、跳过原剧情、编辑器读写、原运行按钮执行、画布非纯色与原关卡提示；不为其他关伪造答案或宣称通关。",
    }
    (output / "summary.json").write_text(json.dumps(summary, ensure_ascii=False, indent=2), encoding="utf-8")
    print(json.dumps(summary, ensure_ascii=False, indent=2))
    if summary["failed"]:
        raise SystemExit(1)


if __name__ == "__main__":
    main()
