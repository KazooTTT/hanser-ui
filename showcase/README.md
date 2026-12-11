# Hanser UI 组件与主题展示

展示页直接引用本仓库的 Vue 2 组件入口和 `theme/var.css`。主题列表由 CSS 选择器生成，切换时会同步更新页面和挂到 `body` 的浮层。内部的 `h-standard` 和 `h-test` 标明了源码用途，旧版 `h-alert` 提供可运行的兼容调用示例。

## 本地运行

在仓库根目录执行：

```sh
npm ci --omit=dev
npm ci --prefix showcase
npm run dev --prefix showcase
```

生成静态产物：

```sh
npm run build --prefix showcase
npm run preview --prefix showcase
```

## GitHub Pages

在仓库的 **Settings → Pages → Build and deployment** 中，将 **Source** 设置为 **GitHub Actions**。`github-pages` 环境允许 `showcase-pages` 分支部署。推送到该分支时，**Hanser UI showcase** 工作流会构建并发布 `showcase/dist`。Pull request 会运行校验与构建。

同一个 `showcase/dist` 目录可上传到其他静态托管服务。
