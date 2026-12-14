# Yu行测刷题工具

导入 PDF 自动生成题库，按模块（言语理解与表达 / 数量关系 / 判断推理 / 资料分析 / 常识判断）或题量分区刷题；答题记录、错题本、收藏与备份都保存在浏览器本机。

## 目录

- `index.html` — 单文件应用（由 GitHub Actions 从豆包托管同步，也可直接下载到本地双击打开）
- `.github/workflows/sync.yml` — 同步工作流（推送/手动运行即重新拉取最新版页面并提交）

## 开启 GitHub Pages

1. 用授权本仓库的 GitHub 账号登录
2. 进入仓库 **Settings → Pages**
3. **Build and deployment → Source: Deploy from a branch**，Branch 选 `main`、目录选 `/ (root)`，点 **Save**
4. 等 1 分钟左右，访问 `https://6zz4dd5v9r-arch.github.io/yu-xingce-quiz/`

## 功能

- 导入带文字层的 PDF 试卷，自动识别题干、选项、答案、解析；双栏排版、题号跳号自动修正
- 导入前可预览，并排除被误识别成题目的正文段落
- 按模块分区（未识别到模块时归入「其他题目」），或每 N 题一组；题库菜单可随时重新分组
- 答题记录、正确率、错题本、收藏夹、备份与恢复
- 手机浏览器可直接「添加到主屏幕」当小程序用

## 说明

- 所有数据仅保存在本机 localStorage（键名 `sishua_v1`）
