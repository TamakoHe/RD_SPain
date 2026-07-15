# Rodri｜掌控比赛的人

一个介绍罗德里·埃尔南德斯的多页 Next.js 专题站，包含人物档案、职业轨迹、战术实验室、数据和关键时刻。

## Prerequisites

- Node.js `>=22.13.0`

## 本地开发

```bash
npm install
npm run dev
```

默认使用 Next.js 开发服务器：`http://localhost:3000`。

## Vercel 部署

项目根目录已包含 `vercel.json`，Vercel 会按 Next.js 项目运行：

```bash
npm ci
npm run build
npm run start
```

将仓库导入 Vercel 后，保持以下设置即可：

- Framework Preset：Next.js
- Install Command：`npm ci`
- Build Command：`npm run build`
- Output Directory：留空，交给 Next.js 默认处理

不要在 `vercel.json` 中配置静态 `outputDirectory`；Next.js 的页面、路由和服务端输出由 Vercel 自动处理。

## 页面结构

- `/` 首页
- `/profile` 球员档案
- `/career` 职业轨迹
- `/tactics` 战术实验室
- `/honours` 荣誉与数据
- `/moments` 关键时刻
- `/sources` 资料库

## Workspace Auth Headers

OpenAI workspace sites can read the current user's email from
`oai-authenticated-user-email`.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

## 常用命令

- `npm run dev`: 启动 Next.js 本地开发
- `npm run build`: 执行 Vercel 使用的 Next.js 生产构建
- `npm run start`: 启动生产构建
- `npm test`: 验证兼容 Sites 的渲染测试
- `npm run db:generate`: 生成 Drizzle migration

## 兼容入口

项目保留了原有的 Sites/Cloudflare 兼容文件；需要运行旧的 vinext 构建时使用：

```bash
npm run build:sites
```
