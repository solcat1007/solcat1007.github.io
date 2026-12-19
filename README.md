# SOLCAT · 产生式推理工坊与开源作品总览

[![CI](https://github.com/solcat1007/solcat1007.github.io/actions/workflows/ci.yml/badge.svg)](https://github.com/solcat1007/solcat1007.github.io/actions/workflows/ci.yml)
![Zero Dependencies](https://img.shields.io/badge/dependencies-zero-success)
![PWA](https://img.shields.io/badge/PWA-ready-b45309)
![License](https://img.shields.io/badge/license-MIT-green)

> **在线门户**：[https://solcat1007.github.io/](https://solcat1007.github.io/)

SOLCAT 全部公开开源项目的根域名总控台与交互式技术门户。零构建、零运行时第三方依赖，打开即用。

## 核心特性

1. **首屏实时 MYCIN 正向链推理演算台**
   - 内置三套真实迷你产生式规则库（电脑启动与网络排障 / 手冲咖啡风味诊断 / 生产接口延迟研判）。
   - 支持自由勾选观测事实、切换冲突消解策略（优先级 / 特异度），实时计算 $CF_1 + CF_2(1 - CF_1)$ 合成置信度与逐步解释轨迹（`INIT` → `FIRE` → `ASSERT` → `MERGE` → `STOP`）。
2. **全量开源仓库分类检索与页内沙盒预览**
   - 完整收录核心代表工程、38 个产生式专家系统矩阵（含规则抽奖，按五大领域细分）、纯前端离线工具集及 Python 命令行工具。
   - 点击卡片上的「预览」可在页内抽屉窗口直接体验对应的 GitHub Pages 站点，亦可一键跳转新标签页或源码仓库。
3. **工程师手稿双主题与键盘优先交互**
   - 暖纸墨色（Light）与石墨仪器面板（Dark）双主题自适应，支持 PWA 离线访问。
   - `/` 聚焦搜索、`T` 切换主题、`Esc` 关闭预览抽屉；支持经典 `solcat` 键入与 Konami 秘籍彩蛋。

## 本地运行与测试

```bash
# 启动任意静态服务器即可预览
python3 -m http.server 8080

# 运行自动化门禁校验
python3 tests/smoke_portal.py
```

## 许可协议

MIT © 2026 SOLCAT (`solcat1007`)
