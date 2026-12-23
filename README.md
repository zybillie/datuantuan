# 大团团 (datuantuan)

社区团购 PC 后台与服务端项目。

## 目录结构

- `datuantuan_web/`：Vue 3 + TypeScript + Vite 4 + Element Plus PC 管理后台（含 `scripts/build-ktt-specs.mjs`、`src/ktt-specs/*.json` 53 页标准规格、`KttListPage` / `KttFormPage` 通用渲染底座）
- `datuantuan_boot/`：Java Spring Boot 后端骨架
- `docs/route-progress.json`：53 页路由开发与验收进度清单

## 协作规范

- `main` 仅接受验收通过的 PR 合入，禁止直接改 `main`。
- 各模块基于最新 `main` 切独立特性分支提交 PR，并在群内同步 PR 链接与最新 commit SHA。