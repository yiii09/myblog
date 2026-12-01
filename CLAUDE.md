# CLAUDE.md

本文件用于指导 AI 编码助手在本仓库中工作。开始前请先阅读 `PRD.md`（需求）和 `plan.md`（实现方案），两者是本项目的需求与方案来源。

## 项目概述

**阅记（ReadingNotes）** 是一个主题固定为"读书笔记"的个人博客站点，用于记录读书心得、按书籍归档笔记。系统分为两端：

- **用户端**：访客浏览，包含首页笔记列表、笔记详情、书籍分类 + 搜索、关于我；
- **博主管理后台**：管理员登录后查看仪表盘统计、管理笔记（列表/新增/编辑/删除）。

项目根目录：`D:\aiproject\myblog`

## 技术栈

| 层 | 选型 |
| --- | --- |
| 前端 | Vue 3 + Vite + TypeScript + Vue Router |
| 样式 | Tailwind CSS（用户端）+ Element Plus（管理后台） |
| 后端 | Express + TypeScript |
| 数据库 | SQLite，通过 Prisma 访问 |
| 认证 | JWT + bcrypt |
| 部署 | Docker Compose + Nginx |

## 开发命令

```bash
# 后端（在 backend/ 目录）
npm install
npm run dev              # 开发服务，默认 3000
npx prisma migrate dev   # 执行数据库迁移
npx prisma generate      # 生成 Prisma Client
npm run build            # 编译 TypeScript

# 前端（在 frontend/ 目录）
npm install
npm run dev              # 开发服务，默认 5173，/api 代理到后端
npm run build            # 产出 dist/ 静态文件

# 部署（在项目根目录）
docker compose up -d
```

## 项目结构

```
myblog/
├─ frontend/
│  ├─ src/
│  │  ├─ api/                接口封装：notes.ts / auth.ts / books.ts
│  │  ├─ router/            页面路由 + 后台登录守卫
│  │  ├─ views/front/       首页 · 详情 · 分类 · 关于
│  │  ├─ views/admin/       登录 · 仪表盘 · 笔记管理
│  │  ├─ components/        笔记卡片 · 导航 · 互动条
│  │  ├─ styles/            响应式样式与断点
│  │  └─ main.ts
│  └─ vite.config.ts        /api 开发代理
├─ backend/
│  ├─ src/modules/          auth / notes / books / stats
│  ├─ src/middlewares/      JWT 校验 · 错误处理
│  ├─ src/app.ts
│  ├─ prisma/schema.prisma
│  └─ .env
├─ docker-compose.yml
├── PRD.md
├── plan.md
└── CLAUDE.md
```

## 架构规则（必须遵守）

1. 前端只负责展示，后端只负责提供数据，双方通过 JSON 通信。
2. 后端分三层：**路由 → 服务层 → Prisma**；不要在路由处理函数里直接写数据库查询。
3. 所有接口统一返回结构：`{ code, message, data }`；错误由统一错误处理中间件输出。
4. `POST /api/notes`、`PUT /api/notes/:id`、`DELETE /api/notes/:id` 必须挂 JWT 鉴权中间件；用户端接口保持公开。
5. 密码一律用 bcrypt 存哈希，禁止明文；JWT 密钥、端口等配置放 `.env`，不要硬编码。
6. **不做封面图、图片上传或任何图片字段**。笔记只有文字信息，不要自行添加封面相关组件或字段。
7. 响应式断点：手机 `<768px` 卡片纵向堆叠、详情页上下排列；平板 `768–1024px` 保持横向但压缩；桌面 `>1024px` 卡片两栏、详情页左右分栏。

## 数据库 Schema

三张表：BOOK 一对多 NOTE；ADMIN 管理全部 NOTE。

- **NOTE**：`id`、`bookId`(FK)、`bookName`、`author`、`category`、`position`、`progress`(0–100)、`rating`(1–5)、`summary`、`content`、`likes`、`dislikes`、`views`、`createdAt`、`updatedAt`
- **BOOK**：`id`、`name`(唯一)、`author`、`category`、`intro`
- **ADMIN**：`id`、`username`(唯一)、`passwordHash`

书籍数量按 BOOK 表去重统计。不要引入图片相关字段。

## 路由约定

页面路由：`/`、`/note/:id`、`/books`、`/about`、`/admin/login`、`/admin`、`/admin/notes`、`/admin/notes/new`、`/admin/notes/:id/edit`

接口路由：

- `GET /api/notes`、`GET /api/notes/:id`（浏览时 views +1）
- `POST /api/notes/:id/like`、`POST /api/notes/:id/dislike`
- `GET /api/books?keyword=`、`GET /api/stats`
- `POST /api/auth/login`
- `POST /api/notes`、`PUT /api/notes/:id`、`DELETE /api/notes/:id`（需 JWT）

## 代码风格

- 使用 TypeScript 严格模式，公共接口和组件 props 都要声明类型；
- 文件命名：组件用 PascalCase，工具/接口封装用 camelCase；
- 优先复用 `components/` 下的笔记卡片、导航、互动条，不要重复实现；
- 修改数据库结构时必须同时更新 `prisma/schema.prisma` 并执行迁移；
- 提交前确认没有引入图片上传、封面展示或相关的表单字段。

## 实现顺序

按 `plan.md` 的五步推进：搭骨架 → 建库与接口 → 做前台 → 做后台 → 响应式适配与部署。每完成一步再进入下一步，不要跳步。
