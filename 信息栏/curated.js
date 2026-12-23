// 今日精选：由 agent 在工作区阅读 digest 后打分生成（不依赖外部 API key）。
// 更新方式：让 agent 重跑精选，覆盖本文件；采集器 Actions 不会改动它。
window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.curated = {
  date: "20261208",
  by: "agent",
  criteria: "按「对一人 AI 副业 / 工具 / 变现」的判断价值打分：能否直接用、能否复制、是不是反向信号；双维（机会价值 × 可验证性）取保守值，低置信不入榜。",
  items: [
    {
      score: 82, tier: "A", tag: "风险", source: "TechCrunch Startups",
      title: "Vibe-coding startup Anything shuts down its AI app builder a year after reaching $100M valuation",
      titleZh: "Vibe-coding 明星公司 Anything 关停 AI 建站产品，距 1 亿美元估值仅一年",
      url: "https://techcrunch.com/2026/12/06/vibe-coding-startup-anything-shuts-down-its-ai-app-builder-a-year-after-reaching-100m-valuation/",
      why: "反向信号。演示热度不等于付费留存；做 AI 建站或内容托管，要把「交付后谁维护、改一次多少钱」写进定价，而不是拼生成速度。"
    },
    {
      score: 80, tier: "A", tag: "工具", source: "Hacker News",
      title: "Cohere Transcribe 2: Open-Weight Speech Recognition",
      titleZh: "Cohere Transcribe 2：开放权重语音识别",
      url: "https://cohere.com/blog/transcribe-2",
      why: "开放权重、可本地部署。做口播转写、字幕、客服录音整理的低成本组件；先拿中文素材验识别质量，再决定是否替换现有付费 API。"
    },
    {
      score: 78, tier: "B", tag: "渠道", source: "TechCrunch Startups",
      title: "Vibe-coding startups look to advertising for growth, but spam risks loom",
      titleZh: "Vibe-coding 公司转向广告获客，垃圾内容风险抬头",
      url: "https://techcrunch.com/2026/12/03/vibe-coding-startups-look-to-advertising-for-growth-but-spam-risks-loom/",
      why: "渠道信号。AI 建站工具开始买量，说明自然增长见顶；你如果做本地小 B 站点，投流成本、平台清退风险要提前算进单店模型。"
    },
    {
      score: 76, tier: "B", tag: "方法论", source: "Crunchbase News",
      title: "If Your Startup Can't Survive Your Week Off, You Built A Job, Not A Company",
      titleZh: "如果公司离开你一周就转不动，你做的是份工作，不是公司",
      url: "https://news.crunchbase.com/workplace/startup-founder-leadership-advice-how-to-take-a-december-vacation/",
      why: "正好是「内容托管产线化」的判断标准：交付流程能不能在你不盯着时跑完，决定它是资产还是又一份兼职。"
    },
    {
      score: 74, tier: "B", tag: "安全", source: "Hacker News",
      title: "Unprivileged users can hijack TCP ports on Linux kernels since 4.11",
      titleZh: "Linux 内核 4.11 起存在端口劫持漏洞，普通用户可劫持 TCP 端口",
      url: "https://www.openwall.com/lists/oss-security/2026/12/07/3",
      why: "自托管、给客户部署服务的安全基线。涉及多租户端口分配的要跟补丁，避免在同一台机器上混跑不同客户的站点。"
    },
    {
      score: 72, tier: "B", tag: "机会", source: "Show HN",
      title: "Show HN: I found a dead Microsoft URL on a $3 shirt and registered it",
      titleZh: "在 3 美元 T 恤上发现微软的失效链接，我把它注册了",
      url: "https://defyallchallenges.com/",
      why: "零成本流量套利的小案例。可迁移到本地商家：捡失效域名或失效链接做导流，先验证有没有真实搜索量再投入。"
    },
    {
      score: 70, tier: "B", tag: "趋势", source: "Hacker News",
      title: "They are vibecoding in the field",
      titleZh: "他们正在现场 vibe coding",
      url: "https://fig.blue/posts/they-are-vibecoding-in-the-field/",
      why: "观察非技术用户怎么用 AI 把东西做出来。需求怎么描述、在哪返工、愿意为什么付费，比工具评测更有用。"
    },
    {
      score: 68, tier: "B", tag: "讨论", source: "Hacker News",
      title: "Ask HN: Is AI \"Skill\" Irrelevant?",
      titleZh: "Ask HN：AI 技能还重要吗？",
      url: "https://news.ycombinator.com/item?id=50796504",
      why: "264 条评论是真实买家的焦虑样本。卖 AI 服务时，「会用工具」不值钱，「能对结果负责」才值钱，定价话术可直接取材。"
    },
    {
      score: 66, tier: "B", tag: "产品", source: "Show HN",
      title: "Show HN: Frostbyte – A lightweight Linear alternative for you and Claude Code",
      titleZh: "Frostbyte：给 Claude Code 用的轻量 Linear 替代",
      url: "https://getfrostbyte.dev/?via=hn",
      why: "agent 工作流周边产品的形态参考：单点功能 + 绑定一个生态，是小团队能复制的切口。"
    }
  ]
};
