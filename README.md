# Rsaaaa9 · AI 产品作品集

> 我是 Rsaaaa9，独立做 AI 产品。这里记录项目、工作方式和评估过程。
> 在线：**https://pleadly.top/**

这个仓库现在是一个纯静态作品集站点，零构建、零依赖，托管在 GitHub Pages（自定义域名 `pleadly.top`）。

## 页面

| 页面 | 地址 | 内容 |
|---|---|---|
| 作品集首页 | `/` | 青禾智服、Twins、Pleadly 与几个小工具的项目卡片 |
| 青禾智服工作台 | `/qinghe.html` | 五页完整工作台：对话 / 日志 / 评估 / 周报 / 知识库（静态数据） |
| 青禾项目介绍 | `/qinghe-about.html` | 案例说明、关键取舍、优化记录与轻量静态演示 |
| Twins | `https://rsaaaa9.github.io/twins-ai/` | 六人格 AI 助手在线展示页 |
| Pleadly 应用 | `/pleadly.html` | 原 Pleadly Web 应用，保留原有功能 |
| 源码 | `https://github.com/Rsaaaa9` | 各项目仓库 |

## 青禾智服静态演示

`qinghe.html` 是完整的五页工作台快照：对话、日志、评估、周报、知识库都能点开；数据来自仓库内的静态 JSON，聊天回复来自预置规则，不调用后端或大模型。项目介绍、取舍和截图放在 `qinghe-about.html`。

可以试：

- 「我的快递到哪了」→ 订单号 → 商品、价格、状态、物流
- 「我的东西呢」→ 订单号 → 4 个选项澄清 → 少件/空包收证转人工
- 「我要换货」→ 签收天数 → 换货政策与卡片
- 「到了吗」「在哪」→ 先澄清，连续两次不明确转人工
- 「没货了怎么办」「还差多少能满减」「看看搭配」→ 克制推荐与商品卡

完整版是本地 Python 引擎（5 个页面、200 FAQ、1300 条评估用例），源码：[douyin-ai-customer-service](https://github.com/Rsaaaa9/douyin-ai-customer-service)。

## AI 模式（密码）

青禾工作台和 Twins 都支持「AI 模式」：

- 页面上的「AI 模式」按钮输入访问密码后，聊天会调用 `https://api.pleadly.top/qinghe/chat` 或 `/twins/chat`；
- 密码只通过 Worker secret `SITE_PASSWORD` 保存，页面源码和仓库里没有密码；
- 解锁后浏览器只保存 2 小时短期 token，密码不写入浏览器存储；
- 未解锁、密码错误、限流或上游失败时，自动回退到静态规则/离线演示；
- 青禾的订单、售后、WISMO、转人工仍由规则引擎决定，大模型只按事实卡组织语言；
- 青禾的主动对话会写进当前浏览器的 `localStorage`，同步出现在「会话日志」和「效果评估」的实时会话里；在日志详情的「人工归因」里标注，评估里的状态会跟着更新。跨设备不同步。

Worker 侧每天有全局和单 IP 预算，避免公开链接被刷爆；具体见 `backend/DEPLOY.md`。

## 技术

- 纯 HTML + CSS + JavaScript，零构建、零外部字体/图标/图表库。
- 深浅色、移动端、减弱动态、键盘焦点；图片本地存放。
- GitHub Pages + CNAME `pleadly.top`。

## Pleadly 应用

`pleadly.html` 是原来的 Pleadly Web 单文件应用（简历 / JD 分析 / 模拟面试 / 报告仓库）。它仍然可以独立打开，数据保存在浏览器 localStorage；调用模型时 BYOK，Key 不出本机。

## License

[MIT License](LICENSE) © 2026 Rsaaaa9

原 Pleadly 应用的第三方提示词方法论许可与版权声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
