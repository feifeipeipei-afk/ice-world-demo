# 冰雪世界 · 学校演示版

这是从原项目第一个星球（`chapter_labdepot`）独立整理的主题演示版本，只提供原来的第 1 至第 12 关。原有关卡地图、代码判定、Python/C++ 编辑器和闯关操作保持不变，美术资源与选关首页改为冰雪世界主题。

## 启动

Windows 双击 `启动冰雪世界.bat`，浏览器会打开：

```text
http://127.0.0.1:8765/index.html
```

也可以在本目录运行：

```powershell
py -3 -m http.server 8765 --bind 127.0.0.1 --directory site
```

请通过上述 HTTP 地址访问，不要直接双击 `site/index.html`。关闭命令行窗口即可停止服务。

## 演示说明

- 选关首页列出 12 个关卡；为方便学校现场演示，均可直接进入。
- 第 12 关完成后的“下一关”返回冰雪世界选关首页，不进入第二个星球。
- 游戏进度保存在当前浏览器的 localStorage 中，不需要账号或外网。
- 已移除演示页面中的外部统计和分享脚本，运行时不依赖原网站服务。
- 原目录 `../ahacode-lan/site` 未修改。`build-manifest.json` 保存原文件校验值及本版本资源处理记录。

## 目录

- `site/index.html`：独立冰雪世界选关首页。
- `site/lv-1.html` 至 `site/lv-12.html`：原来的 12 个真实关卡。
- `site/ice-theme.css`、`site/ice-theme.js`：独立版本的主题表现。
- `site/res/`、`site/public/`：独立复制的运行资源和冰雪化素材。
- `build_theme.py`、`theme/`：可重复生成本演示版本的构建脚本与主题源文件。

## 使用范围

本版本用于学校演示。原游戏程序与素材的权利仍归原权利人所有，请在已有授权范围内使用。
