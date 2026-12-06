# Atelier Result 规格增量

## Purpose

定义 `@omnific/atelier` 新增 `Result` 组件的公开 API、语义 DOM、status 默认表现、样式约束与实现边界，用于操作结果与页面状态反馈。

## ADDED Requirements

### Requirement: 提供 Result 公开导出

`@omnific/atelier/result` 与 `@omnific/atelier` 主入口 MUST 导出 `Result`、`ResultProps` 与 `ResultStatus`。`packages/atelier/package.json` MUST 提供 `./result` 子路径导出。

#### Scenario: 从子路径导入

- **WHEN** 使用方执行 `import { Result } from '@omnific/atelier/result'`
- **THEN** 可获得 `Result` 组件及其类型
- **AND** 主入口提供相同导出

#### Scenario: 检查 package exports

- **WHEN** 维护者检查 `packages/atelier/package.json`
- **THEN** 存在 `./result` 导出
- **AND** 指向构建后的 types 与 js 产物

### Requirement: Result 提供核心反馈字段

`Result` MUST 接受以下 props，并渲染对应语义节点：

- `status?: ResultStatus`，默认 `info`
- `title?: ReactNode`
- `subTitle?: ReactNode`
- `icon?: ReactNode`
- `extra?: ReactNode`
- `children?: ReactNode`
- 透传根节点 `className`、`style`、原生 `div` props 与 `ref`

`ResultStatus` MUST 为：

```ts
'success' | 'error' | 'info' | 'warning'
```

`Result` MUST NOT 提供 `as`、`asChild`、`component`、`classNames` 或 `styles` 语义 DOM API。

#### Scenario: 渲染标题、副标题与操作区

- **WHEN** 使用方传入 `title`、`subTitle` 与 `extra`
- **THEN** 页面可见标题、副标题与操作区内容
- **AND** 未传入的可选区块不渲染对应空节点

#### Scenario: 拒绝多态 API

- **WHEN** 维护者检查 `ResultProps`
- **THEN** 不存在 `as`、`asChild`、`component`
- **AND** 不存在 Ant Design 式 `classNames` / `styles` 对象 API

### Requirement: 固定语义 DOM 与 class 前缀

`Result` MUST 使用 `getPrefixCls('result')` 作为根 class，并输出以下子 class（相对前缀）：

- `icon`
- `title`
- `subtitle`
- `body`
- `extra`

根节点 MUST 设置 `data-status` 为当前 `status`。样式 MUST 通过 `component-prefixes(result)` 获取前缀，MUST NOT 手写 `atelier-result`。

#### Scenario: 检查类名与 data 属性

- **WHEN** 渲染 `<Result status="error" title="失败" />`
- **THEN** 根节点 class 包含 `atelier-result`
- **AND** 根节点存在 `data-status="error"`
- **AND** 标题节点 class 包含 `atelier-result-title`

#### Scenario: 条件渲染子区

- **WHEN** 仅传入 `title`，不传 `subTitle`、`extra`、`children`
- **THEN** 不渲染 subtitle、extra、body 节点

### Requirement: status 决定默认图标且可被 icon 覆盖

未传入 `icon` 时，`Result` MUST 按 `status` 渲染内置默认图标区：

- `success` / `error` / `info` / `warning`：圆形状态图标

传入 `icon` 时，MUST 完全替换默认图标区内容，但仍保留根 `data-status`。

默认图标 MUST 复用 `@omnific/icons` 公开导出的状态图标：`CircleCheck`、`CircleX`、`Info`、`CircleAlert`。Result MUST NOT 再维护与 Lucide 几何重复的私有状态 SVG。ResultStatus MUST NOT 包含 `403` / `404` / `500`。

#### Scenario: 默认 error 图标

- **WHEN** 渲染 `<Result status="error" title="出错了" />` 且不传 `icon`
- **THEN** 图标区可见默认错误图标
- **AND** 根节点 `data-status` 为 `error`

#### Scenario: 自定义图标覆盖

- **WHEN** 传入自定义 `icon`
- **THEN** 图标区只显示该自定义内容
- **AND** 不渲染该 status 的默认图标

### Requirement: 布局无卡片外壳并对齐 Ant Design 6 几何

`Result` 根节点 MUST 居中排布内容，MUST NOT 使用边框、阴影或顶部危险色条构成卡片外壳。样式 MUST 拆分为：

- `result/styles/layout.scss`
- `result/styles/theme.scss`
- `result/styles/index.scss`

并在 `packages/atelier/styles/index.scss` 聚合。颜色 MUST 消费既有 `--color-fg-*` / `--color-bg-*` 等语义 token，MUST NOT 硬编码与语义色重复的色值。间距与字号 MUST 使用项目 token 语言（如 `--space-*`、`--font-size-*`、`--line-height-*`），MUST NOT 在 layout 中直接写死与 token 等价的裸 `px`。

几何 SHOULD 对齐 Ant Design 6 Result（由 token 表达）：

- 图标区约 `calc(var(--space-5) * 3)`（约 72px）
- 标题约 `--font-size-xl`（24px）与 `--line-height-sm`
- 副标题约 `--font-size-md` 与 `--line-height-md`
- extra 上边距约 `--space-5`，子项间距约 `--space-2`

#### Scenario: 检查样式源码组织

- **WHEN** 维护者检查 `packages/atelier/result/styles`
- **THEN** 存在 layout、theme 与 index SCSS
- **AND** `_variables.scss` 已注册 `result` 前缀

#### Scenario: 无卡片外观

- **WHEN** 在默认主题下渲染 Result
- **THEN** 根节点无边框与盒子阴影
- **AND** 无顶部危险色装饰条

### Requirement: 示例、Storybook、文档与验证

变更 MUST 提供：

- `result/examples/` 至少覆盖 success、error、info、warning、自定义 icon、extra 操作区
- `__stories__/result.stories.tsx`
- `packages/atelier/README.md` 英文用法说明
- Changesets 发布说明（仅描述新增 Result）

验证 MUST 使用仓库已有命令覆盖 Atelier 的 typecheck、lint、test 与 build。

#### Scenario: Storybook 可切换 status

- **WHEN** 维护者打开 Result Storybook
- **THEN** 可通过 Controls 切换 `status`
- **AND** 示例自动加载构建后的 `dist/styles.css`

#### Scenario: 运行验证

- **WHEN** 维护者在仓库根目录执行验证
- **THEN** `pnpm typecheck`、`pnpm lint:fix`、Atelier `test` 与 `build` 通过
