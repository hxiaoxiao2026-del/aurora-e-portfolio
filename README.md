# 黄友情 Aurora · 资深品牌营销与事件策划作品集

个人品牌营销作品集单页应用（React 19 + TypeScript + Vite + Tailwind CSS v4），已完整适配 **GitHub Pages** 静态托管部署（相对路径构建、无 404 资源断链、内置 GitHub Actions 自动发布流）。

## 本地预览

```bash
npm install
npm run dev
```

生产构建（输出到 `dist/`）：

```bash
npm run build
npm run preview
```

## 一键发布到 GitHub Pages

1. 将本项目导出/推送到你的 GitHub 仓库（默认分支 `main`）。
2. 打开该 GitHub 仓库的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 中选择 **GitHub Actions**。
4. 推送代码到 `main` 分支（或在 **Actions** 页面手动点击 **Run workflow**），约 1–2 分钟即可通过 `https://<你的用户名>.github.io/<仓库名>/` 访问上线页面。
