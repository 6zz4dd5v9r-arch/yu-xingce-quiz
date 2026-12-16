# 行测刷题助手（yu）

导入 PDF / 图片自动生成题库，按「模块 > 考点」两级刷题。图标为蓝底铅笔 + 右下角小字 `yu`。三种形态：

- **网页版**：`index.html`，浏览器直接打开（无 OCR，扫描件请用 App 或粘贴文本）
- **iOS 轻应用（PWA）**：把 `index.html` + `manifest.webmanifest` + `sw.js` + 图标放同一目录，Safari「添加到主屏幕」后全屏独立运行、断网可用
- **安卓 App**：内置 DeepSeek 版（约 1.1GB，自带离线大模型写解析、判模块考点）/ 轻量版（约 35MB，纯本地规则引擎）；两个版本都内置离线 OCR（Tesseract + 简体中文语言包），能识别扫描版 PDF 和照片

## 目录

- `index.html` — 单文件应用（由 GitHub Actions 从豆包托管同步）
- `manifest.webmanifest` / `sw.js` / `icon.svg` — PWA 配置与离线缓存（图标：铅笔 + yu）
- `.github/workflows/sync.yml` — 同步工作流（推送/手动运行即重新拉取最新版并提交）

## 开启 GitHub Pages（iOS 与网页版都靠它）

仓库 **Settings → Pages** → Source 选 `Deploy from a branch`，Branch 选 `main`、目录 `/ (root)`，保存后访问 `https://6zz4dd5v9r-arch.github.io/yu-xingce-quiz/`。

启用后在 iPhone Safari 里打开该地址 → 分享 → 「添加到主屏幕」，主屏 icon 与标题都来自 manifest。

## iOS 版能做什么、不能做什么

- **能**：完整刷题、导入 PDF、分类与考点、答题记录/错题本/收藏/备份全部本地；Service Worker 缓存后断网也能用；全屏无地址栏
- **不能**：iOS 不允许网页跑 1.5B 大模型，也没有 OCR，所以 iOS 版没有内置 DeepSeek（分类走本地规则引擎，秒出）；扫描件需要安卓 App 或先转成文字
- 数据存在 Safari localStorage：独立应用（主屏启动）不会被 7 天清理规则回收，普通标签页可能被清，重要题库记得定期「备份数据」

## 安卓 App

1. 下载 APK 传手机 → 点开安装 → 允许「安装未知来源应用」，桌面显示名称为「行测刷题助手」
2. 内置模型版首次启用时把 1.1GB 模型解到 App 私有目录，约占 2.2GB 空间
3. 技术构成：WebView 壳（原生 Java）+ llama.cpp 静态链进 `libdsbridge.so`（arm64-v8a）+ DeepSeek-R1-Distill-Qwen-1.5B Q4_K_M + Tesseract4Android（`assets/tessdata/chi_sim.traineddata`）
4. 手机 CPU 上大约 5–15 字/秒，判一题 5–15 秒，写解析十几秒；OCR 每页约 2–6 秒；未做真机回归，只做了静态校验与桌面同代码验证
5. 已移除外部 AI 接口设置（不再需要填任何 Key）

## 分类逻辑（对标粉笔）

「模块 > 考点」两层，判定顺序：卷面分区 → 材料题引导语 → 设问句式 → 选项形态 → 关键词兜底 → 其他题目。分类体系可在 App 内自定义修改，单题分类与考点支持逐题手工调整。

## 识别改进

- 全角数字 / 字母 / 点号归一（`１．Ａ．` → `1.A.`）；OCR 或 PDF 逐字定位产生的「汉 字 之 间 空 格」自动合并
- 两栏选项乱序（`A C B D`）也能正确抽取并按 A–D 排序
- 按模块分别从 1 编号的卷子（答案统一放卷末速查表）不再被拒
- 「故正确答案为 C」这类解析句也能抽答案；`l．` 等 OCR 误认的题号可修复
- `12.5亿元` 这类小数行不劫持题号；年份（19.98年）、解析里的「1．2．3．」列表不当新题
- 机构页脚 / 公众号 / 网址等噪声行自动过滤；数字密集的资料段落判为材料，不建题
- 扫描版 PDF / 图片：App 版自动检测无文字层后走 OCR，逐页渲染识别；预览页也可点「文字乱？用 OCR 重识」

## 内置 DeepSeek 增强

- 小模型文本模型，内置行测 + 申论知识包（公式、口诀、设问句式→解法），生成解析时按题型拼接要点提示
- 原卷自带答案的题：把正确答案告诉模型，让它解释为什么选这个、其他选项错在哪
- 题库菜单新增「内置 DeepSeek 补全解析」，可离线逐题补齐没有解析的题

## 功能

- 导入带文字层的 PDF，自动识别题干、选项、答案、解析；App 版支持扫描件与图片 OCR
- 自定义分类体系（新增/改名/删除/调序），分类与考点均可逐题手工校正
- 两条识别路：本地规则（离线、秒出）、内置 DeepSeek（仅安卓内置模型版）
- 按分类、按考点或每 N 题一组
- 答题记录、正确率、错题本、收藏夹、备份与恢复

## 说明

- 网页数据存 localStorage（`sishua_v1`）；安卓 App 同一个 WebView，存储跟着 App 走
- 分类在 `cat`、考点在 `point`、卷面分区在 `section`；`catAuto`/`pointAuto` 标记是否自动识别
- 安卓 App 用自签证书（CN=Yu Xingce），升级沿用同一份 keystore
