# 设计：Atelier Result

## 上下文

需要一个可在内容区独立使用的结果反馈组件，覆盖操作成功/失败与信息、警告反馈。视觉与信息层级对齐 Ant Design 6 Result；目录、前缀、样式拆分与导出方式遵循现有 Atelier 组件约定。

典型用法（路由错误页）：

```tsx
<Result
  status='error'
  title='页面暂时无法加载'
  subTitle='网络波动或资源更新可能导致中断。请重试，或先返回工作台。'
  extra={
    <>
      <Button color='primary' variant='solid' onClick={retry}>
        重新加载
      </Button>
      <Button onClick={goDashboard}>返回工作台</Button>
    </>
  }
/>
```

## 目标

- 提供无卡片、居中排布的 Result。
- API 对齐 Ant Design 6 的核心字段：`status`、`title`、`subTitle`、`icon`、`extra`、`children`。
- 内置常用 status 图标，允许 `icon` 完全覆盖。
- 只使用静态 SCSS、CSS 变量与既有语义颜色 token。
- 保持组件无 Context、无 store、无路由耦合。

## 非目标

- 不实现 Empty / Exception 插画体系。
- 不实现 `403` / `404` / `500` status 或对应插画。
- 不实现 `classNames` / `styles` 语义 DOM API。
- 不实现 React Router ErrorBoundary。

## 关键决策

### 1. 固定语义 DOM，不用 classNames/styles API

根节点渲染 `div`，内部固定结构：

```text
.root
  .icon
  .title
  .subtitle   （仅 subTitle 有值时）
  .body       （仅 children 有值时）
  .extra      （仅 extra 有值时）
```

原因：

- Atelier 现有组件（Button、MenuItem）不使用 Ant Design 式语义 DOM API。
- 固定 class 足够覆盖主题与 Storybook，避免对象/函数双形态复杂度。

### 2. status 决定默认图标与颜色，icon 可覆盖

`status` 默认 `info`。映射：

| status | 默认图标区 | 图标色 token 方向 |
| --- | --- | --- |
| `success` | `CircleCheck` | `--color-fg-success` |
| `error` | `CircleX` | `--color-danger-fg` |
| `info` | `Info` | `--color-fg-info` |
| `warning` | `CircleAlert` | `--color-fg-warning` |

传入 `icon` 时完全替换默认图标区，但仍保留 `status` 对应的根 `data-status`，便于主题与测试。

### 3. 默认图标复用 `@omnific/icons`

Result 默认图标映射 Lucide 图稿，并通过 `@omnific/icons` 公开导出：

- `success` → `CircleCheck`（`circle-check`）
- `error` → `CircleX`（`circle-x`）
- `info` → `Info`（`info`）
- `warning` → `CircleAlert`（`circle-alert`）

默认图标映射直接写在 `Result.tsx` 内，不再单独抽象。

### 4. 几何对齐 Ant Design 6

- 根：水平居中、`text-align: center`
- 图标区：约 72px
- 图标下边距：24px
- 标题：24px / 行高约 1.33 / `--color-fg`
- 副标题：14px / `--color-fg-muted` / 上边距 8px
- body：上边距 24px，可选浅底 `--color-bg-subtle`
- extra：上边距 24px，子项水平间距 8px，居中 flex wrap

尺寸全部走静态 SCSS + 结构 token，不进入 theme system。

### 5. extra 与 children 的职责

- `extra`：操作区，通常放 `Button`；组件只提供布局，不内置按钮。
- `children`：补充说明或错误列表等 body 内容，对应 Ant Design Result 的 content / body。

二者均可缺省。

### 6. 无卡片外壳

根背景透明，不设边框、阴影、红顶边。由页面内容区背景承载，避免「告警卡片」观感。

## 备选方案

| 方案 | 结论 |
| --- | --- |
| 直接让消费方手搓 Result 样式 | 拒绝；会重复出现红顶卡片一类偏差 |
| 依赖 Ant Design Result | 拒绝；Atelier 不引入 antd 运行时 |
| 提供 `403` / `404` / `500` status | 拒绝；页面异常态由应用用 `error` + 自定义 `icon` / 文案表达即可 |

## 风险

- 调用方若需要 HTTP 状态页，需自行组合 `error` / `info` 与自定义 `icon`、标题文案。

## 迁移

纯新增，无迁移。消费方（如 React Admin `RouteErrorBoundary`）在 Atelier 发布后另开变更替换为 `Result`。
