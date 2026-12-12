#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""solcat1007.github.io 门户静态完整性与本地 HTTP 冒烟校验（零外部依赖）"""
import functools
import http.server
import os
import re
import threading
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def main():
    required = [
        "index.html",
        "css/style.css",
        "js/projects.js",
        "js/workbench.js",
        "js/app.js",
        "icon.svg",
        "manifest.webmanifest",
        "sw.js",
        "PROJECT_DNA.md",
        "LICENSE",
    ]
    for rel in required:
        full = os.path.join(ROOT, rel)
        assert os.path.isfile(full), f"缺少必要文件: {rel}"

    with open(os.path.join(ROOT, "index.html"), encoding="utf-8") as f:
        html = f.read()
    assert '<html lang="zh-Hans">' in html, "根标签必须声明 lang=zh-Hans"
    assert 'id="wb-facts"' in html and 'id="projects-grid"' in html, "缺少推理演算台或项目目录挂载点"

    with open(os.path.join(ROOT, "js/projects.js"), encoding="utf-8") as f:
        proj_js = f.read()
    repos = re.findall(r'repo:\s*"([^"]+)"', proj_js)
    assert len(repos) >= 60, f"收录仓库数量异常: {len(repos)}"
    assert len(repos) == len(set(repos)), "存在重复收录的 repo 条目"
    assert "gem-music-archive" not in repos, "私有仓库不得出现在公开门户索引中"

    # 启动本地 HTTP 服务校验所有核心静态资源返回 200
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=ROOT)
    srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = f"http://127.0.0.1:{srv.server_port}"
    try:
        for rel in ("index.html", "css/style.css", "js/projects.js", "js/workbench.js", "js/app.js", "icon.svg"):
            with urllib.request.urlopen(f"{base}/{rel}", timeout=5) as resp:
                assert resp.status == 200, f"HTTP 状态异常: {rel} -> {resp.status}"
    finally:
        srv.shutdown()

    print(f"PASS: solcat1007.github.io 门户校验通过（共索引 {len(repos)} 个唯一公开仓库）")


if __name__ == "__main__":
    main()
