window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.skills = {
  updated: "2026-12-03",
  note: "技能 = 写给 AI 的工作流程说明书（SKILL.md），不是软件工具。",
  items: [
    { id: "douyin-research", name: "douyin-research", type: "项目技能", status: "已装", intro: "一条抖音链接 → 抓数据 → 核查 → 报告 → 入库。", trigger: "调研抖音作品时", lastUsed: "2026-12-03", license: "自有", risk: "低" },
    { id: "ai-side-hustle-evaluation", name: "ai-side-hustle-evaluation", type: "项目技能", status: "已装", intro: "用统一框架判断一个 AI 副业方向值不值得做。", trigger: "评估副业/赛道时", lastUsed: "2026-12-03", license: "自有", risk: "低" },
    { id: "deep-research", name: "deep-research-assistant", type: "插件", status: "已装", intro: "深度检索、竞品分析、研究报告。", trigger: "需要系统性查资料时", lastUsed: "2026-12-02", license: "官方", risk: "低" },
    { id: "html-report", name: "html-report-presentation", type: "插件", status: "已装", intro: "把内容做成自包含的 HTML 报告或演示。", trigger: "产出报告/幻灯片时", lastUsed: "2026-12-02", license: "官方", risk: "低" },
    { id: "office", name: "office-plugin", type: "插件", status: "已装", intro: "处理 docx / pdf / pptx / xlsx。", trigger: "读写办公文档时", lastUsed: "2026-12-02", license: "官方", risk: "低" },
    { id: "browseruse", name: "TRAE-browseruse", type: "内置", status: "已装", intro: "浏览器自动化、页面验证、截图。", trigger: "需要操作网页时", lastUsed: "2026-12-02", license: "官方", risk: "低" },
    { id: "skill-creator", name: "skill-creator", type: "内置", status: "已装", intro: "创建、安装、维护技能。", trigger: "把重复流程固化成技能时", lastUsed: "2026-12-03", license: "官方", risk: "低" },
    { id: "schedule", name: "schedule", type: "内置", status: "已装", intro: "定时任务与自动化。", trigger: "设置周期采集时", lastUsed: "", license: "官方", risk: "低" },
    { id: "dynamic-ui", name: "dynamic-ui", type: "内置", status: "已装", intro: "对话内生成图表和可视化。", trigger: "需要图示说明时", lastUsed: "", license: "官方", risk: "低" },
    { id: "deployment", name: "deployment", type: "插件", status: "已装", intro: "部署 Web 应用并生成访问地址。", trigger: "产品要上线时", lastUsed: "", license: "官方", risk: "低" },
    { id: "code-review", name: "code-review-report", type: "插件", status: "已装", intro: "对代码改动做结构化审查。", trigger: "审查 MR/PR 时", lastUsed: "", license: "官方", risk: "低" },
    { id: "lark", name: "lark", type: "插件", status: "已装", intro: "飞书消息、文档、表格、日历。", trigger: "需要协作同步时", lastUsed: "", license: "官方", risk: "低" }
  ],
  candidates: [
    { id: "mcp-builder", name: "mcp-builder", source: "anthropics/skills", intro: "生成 MCP 服务器，把数据源接给 AI。", license: "Apache-2.0", risk: "低", status: "候选" },
    { id: "webapp-testing", name: "webapp-testing", source: "anthropics/skills", intro: "自动验证 Web 应用功能。", license: "Apache-2.0", risk: "低", status: "候选" },
    { id: "frontend-design", name: "frontend-design", source: "anthropics/skills", intro: "提升 AI 生成页面的设计质量。", license: "Apache-2.0", risk: "低", status: "候选" },
    { id: "mattpocock-skills", name: "mattpocock/skills", source: "GitHub 社区", intro: "工程师向技能集。", license: "需审查", risk: "中", status: "候选" },
    { id: "superpowers", name: "obra/superpowers", source: "GitHub 社区", intro: "工程方法论技能框架。", license: "需审查", risk: "中", status: "候选" },
    { id: "taste-skill", name: "Leonxlnx/taste-skill", source: "GitHub 社区", intro: "页面审美与视觉质检。", license: "需审查", risk: "中", status: "候选" }
  ]
};
