# 变更：为 Atelier 新增 Result 结果反馈组件

## Why

后台应用需要统一的操作结果 / 路由错误反馈态：图标、标题、说明与操作区居中排布，无告警卡片外壳。Ant Design 6 的 `Result` 是该场景的主流形态；Atelier 目前缺少对等组件，消费方只能手搓样式，导致如 React Admin `RouteErrorBoundary` 一类页面退化为红顶卡片。

本次在 `packages/atelier` 新增 `Result`，视觉与语义对齐 Ant Design 6 Result，API 保持 Atelier 既有约定（无 Slot / asChild、语义 token、layout/theme 拆分）。

## What Changes

- 在 `packages/atelier/result` 新增 `Result` 组件、类型、常量、样式、示例与测试。
- 支持 `status`：`success` | `error` | `info` | `warning`；默认 `info`。
- 支持 `title`、`subTitle`、`icon`、`extra` 与 `children`（body 内容区）。
- 未传入 `icon` 时，按 `status` 渲染内置图标。
- 根节点与语义子节点使用 `getPrefixCls('result')` 及固定子 class（`icon` / `title` / `subtitle` / `extra` / `body`），不提供 Ant Design 的 `classNames` / `styles` 语义 DOM API。
- 几何与颜色对齐 Ant Design 6 Result：约 72px 图标区、24px 标题、14px 副标题、操作区上边距 24px；颜色消费既有 `--color-success-*` / `--color-danger-*` / `--color-fg-info` / `--color-fg-warning` 等语义 token。
- 从 `@omnific/atelier/result` 与主入口导出 `Result`、`ResultProps`、`ResultStatus`。
- 在 `package.json` 增加 `./result` 子路径导出；样式聚合进 `styles/index.scss` → `dist/styles.css`。
- 默认状态图标复用 `@omnific/icons` 新增的 `CircleCheck` / `CircleX` / `Info` / `CircleAlert`（Lucide 图稿）；不在 Result 内维护私有 SVG 几何。

## 非目标

- 不实现 Empty、Exception、Skeleton、Spin 或其他反馈组件。
- 不实现 Ant Design Result 的 `classNames` / `styles` 语义 DOM 定制 API。
- 不提供 `403` / `404` / `500` status，也不实现对应插画。
- 不提供 `component` / `as` / `asChild` 多态。
- 不把 Result 绑定到 React Router ErrorBoundary；路由错误页由消费方自行组合 `Result` + `Button`。
- 不新增独立 Result 主题 system；颜色只消费现有语义 token。

## 影响范围

- 受影响 capability：`atelier-result`（新增）。
- 受影响 package：`packages/atelier`、`packages/icons`。
- 受影响公开 API：`Result`、`ResultProps`、`ResultStatus`；以及 icons 的 `CircleCheck`、`CircleX`、`Info`、`CircleAlert`。
- 受影响构建入口：`packages/atelier/package.json`、`packages/atelier/main.ts`、`packages/atelier/styles/_variables.scss`、`packages/atelier/styles/index.scss`。
- 用户可观察行为：可渲染无卡片外壳的居中结果态，用于成功、失败、信息与警告反馈。
- 破坏性变更：无，本次为纯新增能力。
