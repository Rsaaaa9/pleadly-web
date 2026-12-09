# Rsaaaa9 · AI 产品作品集

> 把 AI 产品做成能被解释、被验证、被演示的工作台。
> 在线：**https://pleadly.top/**

这个仓库现在是一个纯静态作品集站点，零构建、零依赖，托管在 GitHub Pages（自定义域名 `pleadly.top`）。

## 页面

| 页面 | 地址 | 内容 |
|---|---|---|
| 作品集首页 | `/` | 青禾智服、Twins、Pleadly 与几个小工具的项目卡片 |
| 青禾智服 | `/qinghe.html` | 抖音电商 AI 客服工作台：静态交互演示 + 案例说明 + 截图 |
| Twins | `https://rsaaaa9.github.io/twins-ai/` | 六人格 AI 助手在线展示页 |
| Pleadly 应用 | `/pleadly.html` | 原 Pleadly Web 应用，保留原有功能 |
| 源码 | `https://github.com/Rsaaaa9` | 各项目仓库 |

## 青禾智服静态演示

`qinghe.html` 是一个**静态交互演示**：回复来自预置规则，不调用后端或大模型，用来在手机/电脑上直接展示客服链路。

可以试：

- 「我的快递到哪了」→ 订单号 → 商品、价格、状态、物流
- 「我的东西呢」→ 订单号 → 4 个选项澄清 → 少件/空包收证转人工
- 「我要换货」→ 签收天数 → 换货政策与卡片
- 「到了吗」「在哪」→ 先澄清，连续两次不明确转人工
- 「没货了怎么办」「还差多少能满减」「看看搭配」→ 克制推荐与商品卡

完整版是本地 Python 引擎（5 个页面、200 FAQ、1200 条评估用例），源码：[douyin-ai-customer-service](https://github.com/Rsaaaa9/douyin-ai-customer-service)。

## 技术

- 纯 HTML + CSS + JavaScript，零构建、零外部字体/图标/图表库。
- 深浅色、移动端、减弱动态、键盘焦点；图片本地存放。
- GitHub Pages + CNAME `pleadly.top`。

## Pleadly 应用

`pleadly.html` 是原来的 Pleadly Web 单文件应用（简历 / JD 分析 / 模拟面试 / 报告仓库）。它仍然可以独立打开，数据保存在浏览器 localStorage；调用模型时 BYOK，Key 不出本机。

## License

[MIT License](LICENSE) © 2026 Rsaaaa9

原 Pleadly 应用的第三方提示词方法论许可与版权声明见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。
