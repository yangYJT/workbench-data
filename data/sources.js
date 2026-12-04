window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.sources = {
  updated: "2026-12-03",
  items: [
    { id: "github", name: "GitHub", type: "代码 / 工具", intro: "全球最大开源代码库，工具和技能的源头。", url: "https://github.com", access: "直连", cadence: "每周一三五", daily: "相关技能约 500–900 个/天", status: "启用", lastFetch: "2026-12-03", signals: 13, compliance: "低" },
    { id: "arxiv", name: "arXiv", type: "论文", intro: "AI 论文预印本平台，看最新研究，带摘要。", url: "https://arxiv.org/list/cs.AI/recent", access: "直连 / 代理", cadence: "每周二四", daily: "cs.AI+cs.CL 约 220 篇/天", status: "启用", lastFetch: "2026-12-03", signals: 8, compliance: "低" },
    { id: "hn", name: "Hacker News", type: "科技新闻 / 讨论", intro: "YC 的技术社区，看海外开发者在聊什么。", url: "https://news.ycombinator.com", access: "直连", cadence: "每周二四 15:00", daily: "热榜滚动 30–60 条/天", status: "启用", lastFetch: "2026-12-03", signals: 12, compliance: "低" },
    { id: "showhn", name: "Show HN", type: "创业想法", intro: "开发者自己发布作品，能看到最真实的反馈。", url: "https://news.ycombinator.com/show", access: "直连", cadence: "每周二四 15:00", daily: "约 150 条在榜", status: "启用", lastFetch: "2026-12-03", signals: 10, compliance: "低" },
    { id: "ph", name: "Product Hunt", type: "创业想法", intro: "海外新产品首发平台，创始人自己发布。", url: "https://www.producthunt.com", access: "代理", cadence: "每周二四 15:00", daily: "约 30–50 个新品/天", status: "启用", lastFetch: "2026-12-03", signals: 10, compliance: "低" },
    { id: "hf", name: "Hugging Face", type: "模型 / 数据集", intro: "开源模型和数据集集散地。", url: "https://huggingface.co/models?sort=trending", access: "直连 / 代理", cadence: "每周三", daily: "模型日更数百", status: "启用", lastFetch: "2026-12-03", signals: 8, compliance: "低" },
    { id: "official", name: "官方博客（11 个）", type: "科技新闻", intro: "OpenAI、Anthropic、DeepMind 等厂商的一手发布。", url: "https://openai.com/news", access: "直连 / 代理", cadence: "每周一", daily: "不定期", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "vc", name: "创投风向（9 个）", type: "风投 / 融资", intro: "Crunchbase News、Dealroom、Tracxn、PitchBook 与 5 家 VC 官网。", url: "https://news.crunchbase.com", access: "代理", cadence: "每周一下午", daily: "不定期", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "cn-ai", name: "国内 AI 垂直（6 个）", type: "科技新闻", intro: "量子位、机器之心、新智元、AI 科技评论、PaperWeekly、夕小瑶科技说。", url: "https://www.qbitai.com", access: "直连", cadence: "每周一", daily: "数十篇/天", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "cn-media", name: "国内综合（7 个）", type: "科技新闻", intro: "36氪、极客公园、钛媒体、虎嗅、品玩、InfoQ、少数派。", url: "https://36kr.com", access: "直连", cadence: "每周一", daily: "数百篇/天", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "startups", name: "初创库（YC / IH / BetaList / AI 目录）", type: "创业想法", intro: "YC 公司库、Indie Hackers、BetaList、TAAFT、Futurepedia、Toolify。", url: "https://www.ycombinator.com/companies", access: "代理", cadence: "每周五", daily: "不定期", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "x", name: "X / Twitter", type: "二手解读", intro: "按你的要求，暂不采集。", url: "https://x.com", access: "代理", cadence: "暂停", daily: "无限", status: "暂停", lastFetch: "", signals: 0, compliance: "中" }
  ]
};
