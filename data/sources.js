window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.sources = {
  updated: "2026-12-06",
  items: [
    { id: "arxiv", name: "arXiv（六分类）", type: "论文", intro: "AI/CL/CV/LG/SE/HC 六分类最新预印本，抓取摘要与项目页链接。", url: "https://arxiv.org", access: "直连", cadence: "每天 12:00", daily: "六分类各 6 篇/次", status: "启用", lastFetch: "2026-12-06", signals: 32, compliance: "低" },
    { id: "crunchbase", name: "Crunchbase News", type: "风投 / 融资", intro: "全球创业融资新闻与周度大额融资盘点。", url: "https://news.crunchbase.com", access: "直连（RSS）", cadence: "每天 12:00", daily: "约 8 条/次", status: "启用", lastFetch: "2026-12-06", signals: 8, compliance: "低" },
    { id: "techcrunch", name: "TechCrunch Startups", type: "风投 / 创业", intro: "创业公司动态、融资、退出。", url: "https://techcrunch.com/category/startups/", access: "直连（RSS）", cadence: "每天 12:00", daily: "约 8 条/次", status: "启用", lastFetch: "2026-12-06", signals: 8, compliance: "低" },
    { id: "hn-funding", name: "HN 融资关键词", type: "风投 / 融资", intro: "Hacker News 上关于融资的故事（Algolia 搜索）。", url: "https://hn.algolia.com", access: "直连（API）", cadence: "每天 12:00", daily: "约 10 条/次", status: "启用", lastFetch: "2026-12-06", signals: 10, compliance: "低" },
    { id: "anthropic-skills", name: "anthropics/skills", type: "Skill", intro: "Anthropic 官方 Agent Skills 仓库，抓真实 skill 目录。", url: "https://github.com/anthropics/skills", access: "直连（GitHub API）", cadence: "每天 12:00", daily: "19 个目录", status: "启用", lastFetch: "2026-12-06", signals: 19, compliance: "低" },
    { id: "github", name: "GitHub", type: "代码 / 工具", intro: "全球最大开源代码库，工具和技能的源头。", url: "https://github.com", access: "直连", cadence: "每天 12:00", daily: "相关技能约 500–900 个/天", status: "启用", lastFetch: "2026-12-06", signals: 16, compliance: "低" },
    { id: "hn", name: "Hacker News", type: "科技新闻 / 讨论", intro: "YC 的技术社区，看海外开发者在聊什么。", url: "https://news.ycombinator.com", access: "直连", cadence: "每天 12:00", daily: "热榜滚动 30–60 条/天", status: "启用", lastFetch: "2026-12-06", signals: 12, compliance: "低" },
    { id: "showhn", name: "Show HN", type: "创业想法", intro: "开发者自己发布作品，能看到最真实的反馈。", url: "https://news.ycombinator.com/show", access: "直连", cadence: "每天 12:00", daily: "约 150 条在榜", status: "启用", lastFetch: "2026-12-06", signals: 10, compliance: "低" },
    { id: "ph", name: "Product Hunt", type: "创业想法", intro: "海外新产品首发平台，创始人自己发布。", url: "https://www.producthunt.com", access: "直连（RSS）", cadence: "每天 12:00", daily: "约 30–50 个新品/天", status: "启用", lastFetch: "2026-12-06", signals: 10, compliance: "低" },
    { id: "hf", name: "Hugging Face", type: "模型 / 数据集", intro: "开源模型和数据集集散地。直连易超时，本地采需代理。", url: "https://huggingface.co/models?sort=trending", access: "代理 / 境外直连", cadence: "每天 12:00（失败降级）", daily: "模型日更数百", status: "部分可用", lastFetch: "2026-12-06", signals: 0, compliance: "低" },
    { id: "official", name: "官方博客（11 个）", type: "科技新闻", intro: "OpenAI、Anthropic、DeepMind 等厂商的一手发布。", url: "https://openai.com/news", access: "直连 / 代理", cadence: "待接入", daily: "不定期", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "cn-ai", name: "国内 AI 垂直（6 个）", type: "科技新闻", intro: "量子位、机器之心、新智元、AI 科技评论、PaperWeekly、夕小瑶科技说。", url: "https://www.qbitai.com", access: "直连", cadence: "待接入", daily: "数十篇/天", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "cn-media", name: "国内综合（7 个）", type: "科技新闻", intro: "36氪、极客公园、钛媒体、虎嗅、品玩、InfoQ、少数派（36氪 RSS 已验证可直连）。", url: "https://36kr.com", access: "直连", cadence: "待接入", daily: "数百篇/天", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "startups", name: "初创库（YC / IH / BetaList / AI 目录）", type: "创业想法", intro: "YC 公司库、Indie Hackers、BetaList、TAAFT、Futurepedia、Toolify（IH/BetaList 当前反爬 403/404）。", url: "https://www.ycombinator.com/companies", access: "代理", cadence: "待接入", daily: "不定期", status: "待接入", lastFetch: "", signals: 0, compliance: "低" },
    { id: "x", name: "X / Twitter", type: "二手解读", intro: "按你的要求，暂不采集。", url: "https://x.com", access: "代理", cadence: "暂停", daily: "无限", status: "暂停", lastFetch: "", signals: 0, compliance: "中" }
  ]
};
