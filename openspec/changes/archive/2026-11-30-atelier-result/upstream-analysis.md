# 上游参考分析

> 本文件记录 Ant Design 6 Result 的 API、语义 DOM 与几何参考。Atelier 只对齐核心反馈能力与视觉层级，不复制其 CSS-in-JS、ConfigProvider、语义 DOM 定制 API 或 403/404/500 插画资源。

## 参考来源

| 项目 | 仓库 | 固定版本与 commit | 许可证 | 参考文件 |
| --- | --- | --- | --- | --- |
| Ant Design | https://github.com/ant-design/ant-design.git | `antd@6.7.2`，commit `abffdbe42a6d713fe1374bccdb5e75eb32f6ee96` | MIT（`LICENSE`） | `components/result/index.tsx`、`components/result/style/index.ts`、文档 `components/result/index.en-US.md` |

上游源码只作为 Result 的字段、语义分区与几何参考。Atelier 不复制其 class 命名、主题算法、插画 SVG 或完整实现。

## 提取的 Result 行为

### API

- `status`：`success` | `error` | `info` | `warning` | `404` | `403` | `500`，默认 `info`。
- `title` / `subTitle`：主副文案。
- `icon`：自定义图标，覆盖 status 默认图标。
- `extra`：操作区。
- `children`：额外内容区（body）。
- Ant Design 6 另有 `classNames` / `styles` 语义 DOM API；Atelier 本次不引入。
- Atelier 仅采纳 `success` / `error` / `info` / `warning`，不提供 HTTP 状态枚举。

### 语义 DOM

Ant Design 6 语义节点：

- `root`
- `icon`
- `title`
- `subTitle`
- `extra`
- `body`

Atelier 采用同名职责的固定子 class，但不提供运行时 `classNames` / `styles` 映射。

### 几何与颜色（Design Token）

- `iconFontSize`：72
- `titleFontSize`：24
- `subtitleFontSize`：14
- `extraMargin`：`24px 0 0 0`
- 状态色使用 `colorSuccess` / `colorError` / `colorInfo` / `colorWarning`
- 标题色 `colorTextHeading`，说明色 `colorTextDescription`

### 403 / 404 / 500

Ant Design 对这三类 status 使用专用插画。Atelier 不提供对应 `status`；页面级异常由应用用 `error` / `info` 加自定义文案与 `icon` 表达。

## Atelier 的取舍

### 1. 不引入 classNames / styles API

与 Button、MenuItem 保持一致，仅根级 `className` / `style` + 固定子 class。

### 2. 默认图标复用 `@omnific/icons`

状态图标走 Lucide 图稿的公开 icons 导出，Result 不维护私有 SVG 几何。

### 3. 无卡片外壳

对齐 Ant Design Result 的平坦内容态，明确排除红顶边、阴影卡片等告警盒样式。

### 4. 不耦合路由

Result 只负责反馈展示；ErrorBoundary / 403 / 404 页面由应用层组合。
