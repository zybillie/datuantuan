# 大团团真实后端接口与库表契约（v1.0）

## 1. 运行环境与部署规范
- 目录：`datuantuan_server/`
- 技术栈：Node.js 20 + TypeScript + Fastify 4 + SQLite（`sql.js` 零原生编译，原子落盘至 `var/datuantuan.sqlite`）
- 预发监听：`127.0.0.1:18331`（由 `10.0.0.12:18330` 反向代理 `/api/*`）
- 启动命令：`npm ci && npm start`（健康检查 `GET /api/health`）
- 环境变量：
  - `WX_APPID=wxe46b7dae5491c7ee`
  - `DATUANTUAN_WX_APPSECRET`：**仅通过服务端运行时环境变量注入**，严禁写入代码、仓库或日志
  - `JWT_SECRET`：服务端签名密钥
  - `ALLOW_DEV_LOGIN`：预发/验收环境可开（`true`），生产设为 `false`

## 2. 统一响应与鉴权包络
- 成功：`{ "success": true, "error_code": 0, "error_msg": "", "result": <data> }`
- 失败：`{ "success": false, "error_code": <int>, "error_msg": "<message>", "result": null }`
- 分页参数：`?page=1&pageSize=20`（兼容 `page_no` / `page_size`），返回 `{ page, pageSize, total, list }`
- 鉴权请求头：`Authorization: Bearer <jwt>`（兼收 `AccessToken` / `ktt-token`）

## 3. 统一 14 张核心库表（`src/db/schema.sql`）
- 底座与种子（`@开发` 负责）：`users`、`goods_categories`（启动自动幂等入库 `../data/goods-categories.json`）、`goods_library_categories`、`goods`、`goods_skus`、`activities`、`activity_goods`、`orders`、`order_items`、`wallet_ledgers`、`withdraw_records`
- PC/供应商扩展（`@开发1` 并行负责）：`after_sales`、`supplier_goods`、`supplier_settlements` 以及 `orders` 批量发货打单与数据统计聚合接口

## 4. 已交付核心接口清单（`feat/backend-core-base`）
| 模块 | 方法与路径 | 鉴权 | 说明 |
| --- | --- | --- | --- |
| 健康检查 | `GET /api/health` | 公开 | 返回服务状态、品类/商品计数与微信配置状态 |
| 微信登录 | `POST /api/auth/wx-login` | 公开 | 调用微信 `jscode2session` 换取 openid 并签发 JWT |
| 开发登录 | `POST /api/auth/dev-login` | 公开 | PC/QA 签发测试 JWT（生产关闭） |
| 当前用户 | `GET /api/auth/me` | JWT | 查询当前登录用户信息 |
| 商品品类（快团团同路径） | `POST /api/ktt_group/group_query/category/query_goods_first_level_category_list` | 公开 | 返回 102 个一级品类 |
| 子品类 | `POST /api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id` | 公开 | 按 `parent_id` 返回子品类 |
| 最近使用品类 | `POST /api/ktt_group/group_query/category/query_recent_goods_category` | 公开 | 返回最近使用三级路径 |
| 品类搜索 | `POST /api/ktt_group/group_query/category/query_goods_category_search` | 公开 | 关键词检索品类 |
| 属性模板 | `POST /api/ktt_group/group_query/category/query_category_property_template` | 公开 | 按类目返回属性模板 |
| 商品库分类 | `GET /api/ktt_group/goods_library/category/query` | 公开 | 返回 6 项自定义分类 |
| 供应商品类 | `POST /api/purchase/goods/library/supplier/query_cat_list` | 公开 | 返回全部 25 个供应商品类及 `goods_property_list` |
| 统一品类树 | `GET /api/categories/tree?source=pc\|supplier` | 公开 | PC/管理端树形结构 |
| 商品库 | `GET/POST /api/goods`, `GET/PUT/DELETE /api/goods/:id` | 写需 JWT | 商品列表/详情/新增/编辑/软删 |
| 团购活动 | `GET/POST /api/activities`, `GET /api/activities/:id`, `PUT /api/activities/:id/status` | 写需 JWT | 团购活动管理 |
| 订单 | `GET/POST /api/orders`, `GET /api/orders/:id`, `PUT /api/orders/:id/status` | JWT | 下单扣库存、入账流水、发货状态流转 |
| 改地址审核规则 | `GET/PUT /api/address-audit/rule` | 团长 JWT | 读取/保存本团改地址规则：0 不可改、1 发货前自动通过、2 人工审核 |
| 团员提交改地址 | `POST /api/orders/:id/address-change` | 下单团员 JWT | 提交新收件人；规则 1 时发货前自动落库改地址 |
| 改地址申请列表 | `GET /api/address-audit/requests` | 团长 JWT | 按全部/待审核/已通过/已驳回查询本团申请 |
| 改地址申请详情 | `GET /api/address-audit/requests/:id` | 团长 JWT | 仅本团申请 |
| 通过改地址 | `POST/PUT /api/address-audit/requests/:id/approve` | 团长 JWT | 通过后更新订单收件人姓名/电话/地址 |
| 驳回改地址 | `POST/PUT /api/address-audit/requests/:id/reject` | 团长 JWT | 驳回后订单地址保持不变 |
| 团员 | `GET /api/members`, `GET /api/members/:id` | JWT | 团员列表与消费汇总 |
| 资金与提现 | `GET /api/finance/summary`, `/ledgers`, `/withdraws`, `POST /api/finance/withdraw` | JWT | 余额汇总、流水明细、原子扣减提现 |

## 5. `@开发1` 并行扩展路由约定（新建 `src/routes/pc-ops.ts` 与 `src/routes/supplier.ts`）
- `POST /api/orders/batch-ship`（批量发货打单）
- `GET /api/stats/overview`（PC 数据中心/收入统计真实聚合）
- `GET/POST /api/after-sales`, `PUT /api/after-sales/:id/review`（售后退款审核与钱包扣减）
- `GET/POST /api/supplier/goods`, `PUT /api/supplier/goods/:id`（供应商商品管理）
- `GET/POST /api/supplier/settlements`（供应商结算单）
