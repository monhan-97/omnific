# 任务

> 变更范围仅包含 Atelier `Result`。Empty、插画体系、React Router ErrorBoundary 与 `@omnific/icons` 扩展不在本次范围内。

## 1. 基础结构与类型

- [x] 1.1 新建 `packages/atelier/result/`，添加 `Result.tsx`、`types.ts`、`constants.ts` 与 `index.ts`。
- [x] 1.2 使用 `getPrefixCls('result')`，禁止手写 `atelier-` 前缀。
- [x] 1.3 定义 `ResultStatus`、`ResultProps` 与 TSDoc；包含 `status`、`title`、`subTitle`、`icon`、`extra`、`children` 及根 `div` 透传字段。
- [x] 1.4 确认不包含 `as`、`asChild`、`component`、`classNames`、`styles`。

## 2. 渲染与 status 图标

- [x] 2.1 实现固定语义 DOM：`icon` / `title` / `subtitle` / `body` / `extra`，按 prop 有值时条件渲染。
- [x] 2.2 根节点输出 `data-status` 与可合并的 `className` / `style` / `ref`。
- [x] 2.3 在 `Result.tsx` 内映射 `@omnific/icons` 的 CircleCheck / CircleX / Info / CircleAlert。
- [x] 2.4 `icon` 覆盖默认图标区，保留 `data-status`。
- [x] 2.5 为默认图标、自定义图标、条件渲染、status 与原生属性透传添加测试。

## 3. 几何与主题样式

- [x] 3.1 在 `packages/atelier/styles/_variables.scss` 注册 `result` 组件前缀。
- [x] 3.2 新建 `result/styles/layout.scss`、`theme.scss`、`index.scss`。
- [x] 3.3 在 `packages/atelier/styles/index.scss` 聚合 Result 样式。
- [x] 3.4 实现居中布局、约 72px 图标区、24px 标题、14px 副标题、extra 间距；无边框/阴影/红顶条。
- [x] 3.5 使用既有语义 token 映射 success / error / info / warning 颜色。
- [x] 3.6 禁止硬编码与语义色重复的色值，禁止手写 `atelier-result` 选择器。

## 4. 导出与 Storybook

- [x] 4.1 在 `result/index.ts` 导出 `Result`、`ResultProps`、`ResultStatus`。
- [x] 4.2 在 `packages/atelier/main.ts` 导出相同公开符号。
- [x] 4.3 在 `packages/atelier/package.json` 增加 `./result` 子路径导出。
- [x] 4.4 在 `result/examples/` 添加 success、error、info、warning、自定义 icon、extra 示例。
- [x] 4.5 在 `packages/atelier/__stories__/result.stories.tsx` 注册 Storybook，Controls 可切换 `status`。

## 5. 文档与发布

- [x] 5.1 在 `packages/atelier/README.md` 用英文补充 Result 用法。
- [x] 5.2 添加 Changesets 发布说明，只描述新增 Result。

## 6. 验证

- [x] 6.1 运行 `pnpm typecheck`。
- [x] 6.2 运行 `pnpm lint:fix`。
- [x] 6.3 运行 `pnpm --filter @omnific/atelier test`。
- [x] 6.4 运行 `pnpm --filter @omnific/atelier build`。
- [x] 6.5 确认 `dist/styles.css` 包含 Result 规则，且 `./result` 导出可用。
