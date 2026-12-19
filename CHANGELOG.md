# CHANGELOG · solcat1007.github.io

本文件记录门户可验证的变更；更早历史见 git log。

## 2026-12-19 · 数据一致性修复（每周自主开发）

- 修正 `js/projects.js` 中 `nutrition-expert` 规则数：`21` → `26`（与仓库 kb.json v2.2 的 26 条产生式规则一致，修复门户展示过期数据）。
- 收录本周新增且已上线（Pages HTTP 200、推理带置信度、零 pageerror）的 3 个专家应用：`pc-build-expert`、`watch-expert`（tech）、`perfume-expert`（food）。
- `README.md` 专家矩阵计数同步：`34` → `38`（含规则抽奖 expert-lottery）。
- 门禁：`node --check js/projects.js` PASS；本地静态断言 77 个唯一仓库、零重复、无私有仓库收录；`tests/smoke_portal.py` 逻辑兼容性保持。
- 回滚：revert 合并提交即可；静态站无状态、无数据迁移。
