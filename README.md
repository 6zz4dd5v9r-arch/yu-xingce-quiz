# Yu行测刷题工具

导入 PDF 自动生成题库，按「模块 > 考点」两级刷题。三种形态：

- **网页版**：`index.html`，浏览器直接打开
- **iOS 轻应用（PWA）**：把 `index.html` + `manifest.webmanifest` + `sw.js` + 图标放同一目录，Safari「添加到主屏幕」后全屏独立运行、断网可用
- **安卓 App**：内置 DeepSeek 版（1.1GB，离线判题与写解析）/ 轻量版（24MB，纯规则引擎）

## 目录

- `index.html` — 单文件应用（由 GitHub Actions 从豆包托管同步）
- `manifest.webmanifest` / `sw.js` / `icon.svg` — PWA 配置与离线缓存
- `.github/workflows/sync.yml` — 同步工作流（推送/手动运行即重新拉取最新版并提交）

## 开启 GitHub Pages（iOS 与网页版都靠它）

仓库 **Settings → Pages** → Source 选 `Deploy from a branch`，Branch 选 `main`、目录 `/ (root)`，保存后访问 `https://6zz4dd5v9r-arch.github.io/yu-xingce-quiz/`。

启用后在 iPhone Safari 里打开该地址 → 分享 → 「添加到主屏幕」，主屏 icon 与标题都来自 manifest。

## iOS 版能做什么、不能做什么

- **能**：完整刷题、导入 PDF、分类与考点、答题记录/错题本/收藏/备份全部本地；Service Worker 缓存后断网也能用；全屏无地址栏
- **不能**：iOS 不允许网页跑 1.5B 大模型，所以 iOS 版没有内置 DeepSeek。分类走本地规则引擎（免 Key、秒出），语义要求高时填 AI 接口的 Key
- 数据存在 Safari localStorage：独立应用（主屏启动）不会被 7 天清理规则回收，普通标签页可能被清，重要题库记得定期「备份数据」

## 安卓 App

1. 下载 APK 传手机 → 点开安装 → 允许「安装未知来源应用」
2. 内置模型版首次启用时把 1.1GB 模型解到 App 私有目录，约占 2.2GB 空间
3. 技术构成：WebView 壳（原生 Java）+ llama.cpp 静态链进 `libdsbridge.so`（arm64-v8a）+ DeepSeek-R1-Distill-Qwen-1.5B Q4_K_M
4. 手机 CPU 上大约 5–15 字/秒，判一题 5–15 秒，写解析十几秒；未做真机回归，只做了静态校验与桌面同代码验证

## 分类逻辑（对标粉笔）

「模块 > 考点」两层，判定顺序：卷面分区 → 材料题引导语 → 设问句式 → 选项形态 → 关键词兜底 → 其他题目。

## 识别改进

- 题号独占一行、题干排到下一行时自动合并
- 题号突然跳跃时按题目形态接上，避免一处断链导致后面整片漏识别
- 「19.98年」不再被当成题号 19；解析里的「1．2．3．」不当成新题
- 数字密集的资料段落判为材料，不建成题目

## 功能

- 导入带文字层的 PDF，自动识别题干、选项、答案、解析
- 自定义分类体系（新增/改名/删除/调序），分类与考点均可逐题手工校正
- 三条识别路：本地规则（免 Key）、内置 DeepSeek（仅安卓）、AI 接口（可选）
- 按分类、按考点或每 N 题一组
- 答题记录、正确率、错题本、收藏夹、备份与恢复

## 说明

- 网页数据存 localStorage（`sishua_v1`）；安卓 App 同一个 WebView，存储跟着 App 走
- 分类在 `cat`、考点在 `point`、卷面分区在 `section`；`catAuto`/`pointAuto` 标记是否自动识别
- 安卓 App 用自签证书（CN=Yu Xingce），升级沿用同一份 keystore
