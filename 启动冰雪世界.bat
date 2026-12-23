@echo off
chcp 65001 >nul
cd /d "%~dp0"
title 冰雪世界 - 学校演示版
where py >nul 2>nul
if %errorlevel%==0 (
  set "PYTHON=py -3"
) else (
  set "PYTHON=python"
)
start "" "http://127.0.0.1:8765/index.html?v=ice-20261223-3"
echo 冰雪世界演示版已启动，地址：http://127.0.0.1:8765/index.html?v=ice-20261223-3
echo 关闭此窗口即可停止服务。
%PYTHON% serve_demo.py
pause
