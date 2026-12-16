# 行测刷题助手（yu）

导入 PDF / 图片自动生成题库，按「模块 > 考点」两级刷题。图标为蓝底铅笔 + 右下角小字 `yu`。三种形态：

- **安卓 App（DeepSeek 在线版，约 13MB）**：DeepSeek 官方 API（`deepseek-flash`）在线解题、写解析、识别题型考点、AI 助教对话；内置离线 OCR（Tesseract 中文语言包），能识别扫描版 PDF 和照片
- **网页版**：`index.html`，浏览器直接打开，已接入同一套 DeepSeek 在线 AI（题型考点识别、答案解析、AI 助教）；无 OCR，扫描件请用 App 或粘贴文本
- **iOS 轻应用（PWA）**：把 `index.html` + `manifest.webmanifest` + `sw.js` + 图标放同一目录，Safari「添加到主屏幕」后全屏独立运行、断网可刷题；已接入 DeepSeek 在线 AI（需联网），无 OCR

## 目录

- `index.html` — 单文件应用（由 GitHub Actions 从豆包托管同步）
- `manifest.webmanifest` / `sw.js` / `icon.svg` — PWA 配置与离线缓存（图标：铅笔 + yu）
- `.github/workflows/sync.yml` — 同步工作流（推送/手动运行即重新拉取最新版并提交）

## 开启 GitHub Pages（iOS 与网页版都靠它）

仓库 **Settings → Pages** → Source 选 `Deploy from a branch`，Branch 选 `main`、目录 `/ (root)`，保存后访问 `https://6zz4dd5v9r-arch.github.io/yu-xingce-quiz/`。

启用后在 iPhone Safari 里打开该地址 → 分享 → 「添加到主屏幕」，主屏 icon 与标题都来自 manifest。

> 注意：网页版与 iOS 版直接调用 DeepSeek 官方接口，API Key 写在页面代码里，查看源码即可看到。建议使用低余额、可随时吊销的 Key；若仓库/页面公开，请勿存入大额余额。

## 安卓 App

1. 下载 APK 传手机 → 点开安装 → 允许「安装未知来源应用」，桌面显示名称为「行测刷题助手」
2. 体积约 13MB，无需解压模型；AI 功能需要网络，未联网时仍可刷题、OCR、用本地规则识别题型
3. 技术构成：WebView 壳（原生 Java）+ API 桥（OpenAI 兼容 `/chat/completions`）+ Tesseract4Android（`assets/tessdata/chi_sim.traineddata`）
4. 已移除 1.5B 模型与 llama.cpp 原生库；APK 仅支持 arm64-v8a，未做真机回归

## 题目识别（按题号分块）

- 分块算法：以题号（`1．` / `1、` / `第1题` / 无标点 `5 下列…`）为起点，当前块凑齐 **至少 3 个 A–E 选项**（支持小写 a–d 与冒号分隔）或已有答案标记后，遇到**下一题题号**即截止成题
- 不足 3 个选项的编号行不会切断当前题；材料引导语单独成段丢弃，不再被当成题目
- 卷末「参考答案 / 答案解析」行终止扫描；数字密集的长段落判为材料
- 申论等主观题：括号/问号短句、或 ≥40 字且含「不超过X字 / 要求 / 给定资料」的块也能成题
- 扫描版 PDF / 图片：App 版自动检测无文字层后走 OCR，预览页也可「文字乱？用 OCR 重识」

## 分类与考点（对标粉笔）

- 结合《行测三色笔记 2026》《申论三色笔记 2026》《申论讲义》整理内置知识包与粉笔式考点规则表，覆盖言语、数量、判断、资料、常识与申论
- 判定顺序：卷面分区 → 材料题引导语 → 设问句式 → 选项形态 → 关键词兜底；考点只在所属模块内匹配
- **用户校正学习库**：手工修改分类或考点后自动记录「题干签名 → 分类/考点」（上限 500 条），相同题干自动套用
- 分类体系可自定义模块名称、增删改、调序；单题分类与考点可逐题手工调整

## DeepSeek 在线 AI（网页 / iOS / 安卓通用）

- **自动解题并判分**：无标准答案的题点「AI 解答本题（在线）」，模型第一行给出答案、随后给解析，自动回填并判分
- **AI 助教对话**：顶栏气泡 / 首页「AI 助教」/ 练习页「问 AI 助教」，带当前题目上下文，对话本地保存
- **批量补全**：题库菜单「DeepSeek 补全答案与解析（在线，逐题生成）」
- **在线分类**：分类提示词带粉笔考点词表 + 最近用户校正示例；模型 `deepseek-flash`，失败时自动切 `deepseek-v4-pro`
- 浏览器直接跨域请求 DeepSeek 官方接口（已实测 CORS 可用）；安卓走原生 HttpURLConnection 桥

## 说明

- 网页数据存 localStorage（`sishua_v1`）；安卓 App 同一个 WebView，存储跟着 App 走
- 分类在 `cat`、考点在 `point`、卷面分区在 `section`；`catAuto`/`pointAuto` 标记是否自动识别；学习库在 `learn`
- 安卓 App 用自签证书（CN=Yu Xingce），升级沿用同一份 keystore
