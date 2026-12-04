window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.tools = {
  updated: "2026-12-04",
  note: "工具箱 = 四个子分组：开源工具 / 内置技能 / 本机运行环境 / 候选。每条带 图标 + 分类 + 状态 + 一句话价值。",

  openSource: [
    // Agent 基础设施
    { id: "metagpt", icon: "🤖", name: "MetaGPT", repo: "geekan/MetaGPT", stars: 50800, url: "https://github.com/geekan/MetaGPT", category: "Agent 基础设施", status: "未试", intro: "多 Agent 协作框架，一行需求生成 PRD、架构设计、代码。", value: "观察工程化趋势，不整体跑，但值得借它的 PRD/设计/代码协作范式。", lastUsed: "" },
    { id: "truss", icon: "🧩", name: "truss", repo: "finiteloop/truss", stars: 691, url: "https://github.com/finiteloop/truss", category: "Agent 基础设施", status: "未试", intro: "一门专门为「由 Agent 编写的软件」设计的编程语言。", value: "小众方向，看 Agent 写代码的边界在哪，暂不投入。", lastUsed: "" },
    { id: "forma", icon: "🎨", name: "forma", repo: "wrong-nebula/forma", stars: 2985, url: "https://github.com/wrong-nebula/forma", category: "Agent 基础设施", status: "未试", intro: "给 AI Agent 用的纯 Rust 3D 建模引擎，带 CLI 和 MCP Server。", value: "做产品可视化、落地页时可让 Agent 直接生成 3D 素材。", lastUsed: "" },

    // 调研 & 研究自动化
    { id: "gpt-researcher", icon: "🔍", name: "GPT Researcher", repo: "assafelovic/gpt-researcher", stars: 26400, url: "https://github.com/assafelovic/gpt-researcher", category: "调研自动化", status: "未试", intro: "自动上网查资料、多源交叉验证、生成带引用的研究报告。", value: "对标你调研报告的主力，补「系统性深搜」能力，可做 MCP 接入。", lastUsed: "" },
    { id: "browser-use", icon: "🌐", name: "browser-use", repo: "browser-use/browser-use", stars: 102000, url: "https://github.com/browser-use/browser-use", category: "调研自动化", status: "未试", intro: "让 AI 直接操控浏览器：填表单、点按钮、抓页面、截图。", value: "调研动态页面、反爬网站、需要登录的后台时，用它替代 curl 爬。", lastUsed: "" },

    // 视觉 & 素材
    { id: "glsl-studies", icon: "✨", name: "GLSL Studies", repo: "gokayfem/glsl-studies", stars: 1144, url: "https://github.com/gokayfem/glsl-studies", category: "视觉素材", status: "未试", intro: "454 个程序化 GLSL 图形示例，覆盖布料、毛发、地形等。", value: "做封面、落地页、可视化时的图形参考库。", lastUsed: "" },
    { id: "img-auto-parallax", icon: "📸", name: "img-auto-parallax", repo: "antfu/img-auto-parallax", stars: 805, url: "https://github.com/antfu/img-auto-parallax", category: "视觉素材", status: "未试", intro: "一个 <img> 直接替换的 WebComponent，让普通照片产生景深和视差。", value: "做落地页、报告时零成本提升页面质感。", lastUsed: "" },

    // 自动化 & 分发
    { id: "operator-clipper", icon: "✂️", name: "operator-clipper", repo: "theoperatorlogs/operator-clipper", stars: 80, url: "https://github.com/theoperatorlogs/operator-clipper", category: "自动化分发", status: "未试", intro: "自动从直播里找高光，用 AI 判断，再发到 Shorts/Reels。", value: "做矩阵分发、内容切片时借它的「直播→短片段」流程。", lastUsed: "" },

    // 索引 & 规范（不安装，用来查）
    { id: "anthropics-skills", icon: "📘", name: "Anthropic Skills Index", repo: "anthropics/skills", stars: 203877, url: "https://github.com/anthropics/skills", category: "索引规范", status: "索引", intro: "Anthropic 官方 Agent Skills 仓库，含 SKILL.md 规范、模板和示例。", value: "写自己的技能时对照规范，不整体安装。", lastUsed: "2026-12-03" },
    { id: "awesome-agent-skills", icon: "📚", name: "Awesome Agent Skills", repo: "VoltAgent/awesome-agent-skills", stars: 37742, url: "https://github.com/VoltAgent/awesome-agent-skills", category: "索引规范", status: "索引", intro: "1000+ Agent Skills 的策展清单。", value: "找技能时先查这里，避免重复造轮子。", lastUsed: "" }
  ],

  skills: [
    // 项目技能（自有）
    { id: "douyin-research", icon: "🎬", name: "douyin-research", source: "项目自有", status: "已装", intro: "一条抖音链接 → 抓数据 → 核查 → 报告 → 入库。", value: "深度拆解抖音作品的标准工作流。", trigger: "甩抖音链接让我调研时", lastUsed: "2026-12-03" },
    { id: "side-hustle-eval", icon: "💡", name: "ai-side-hustle-evaluation", source: "项目自有", status: "已装", intro: "统一框架判断 AI 副业方向值不值得做、窗口期还有多久。", value: "避免凭感觉选方向。", trigger: "评估某个 AI 副业/赛道时", lastUsed: "2026-12-03" },

    // 官方插件
    { id: "lark", icon: "🐦", name: "lark", source: "官方插件", status: "已装", intro: "飞书消息、文档、表格、日历、多维表格、妙搭。", value: "你和我协作的主通道。", trigger: "需要同步到飞书时", lastUsed: "2026-12-04" },
    { id: "html-report", icon: "📄", name: "html-report-presentation", source: "官方插件", status: "已装", intro: "把内容做成自包含的 HTML 报告或动画演示。", value: "AI 副业的核心产出——漂亮的交付物。", trigger: "要产出报告 / 幻灯片时", lastUsed: "2026-12-02" },
    { id: "office", icon: "📑", name: "office-plugin", source: "官方插件", status: "已装", intro: "读写 docx / pdf / pptx / xlsx。", value: "处理客户发来的办公文档，或把报告转成 Word/PDF。", trigger: "要读写办公文档时", lastUsed: "2026-12-02" },
    { id: "deep-research", icon: "🔎", name: "deep-research-assistant", source: "官方插件", status: "已装", intro: "系统性深搜、竞品分析、研究报告。", value: "调研的主力工具。", trigger: "需要系统性查资料时", lastUsed: "2026-12-02" },
    { id: "deployment", icon: "🚀", name: "deployment", source: "官方插件", status: "已装", intro: "部署 Web 应用并生成公网访问地址。", value: "产品要上线时用。", trigger: "要上线网页产品时", lastUsed: "" },
    { id: "code-review", icon: "🔧", name: "code-review-report", source: "官方插件", status: "已装", intro: "对代码改动做结构化审查。", value: "代码提交前扫一遍。", trigger: "审查 MR/PR 时", lastUsed: "" },

    // 内置能力
    { id: "browseruse", icon: "🕷️", name: "TRAE-browseruse", source: "内置能力", status: "已装", intro: "浏览器自动化、页面验证、截图。", value: "验证你做的产品在浏览器里长啥样。", trigger: "需要操作网页时", lastUsed: "2026-12-02" },
    { id: "skill-creator", icon: "🛠️", name: "skill-creator", source: "内置能力", status: "已装", intro: "创建、安装、维护技能。", value: "把重复做的事固化成技能。", trigger: "要新建/修改技能时", lastUsed: "2026-12-03" },
    { id: "schedule", icon: "⏰", name: "schedule", source: "内置能力", status: "已装", intro: "定时任务与自动化。", value: "给采集脚本配周期，不过现在走 GitHub Actions 了。", trigger: "设置定时提醒时", lastUsed: "" },
    { id: "dynamic-ui", icon: "📊", name: "dynamic-ui", source: "内置能力", status: "已装", intro: "对话内生成图表和可视化。", value: "需要图示说明时省掉截图。", trigger: "要用图表辅助说明时", lastUsed: "" }
  ],

  env: [
    { icon: "🟢", name: "Node.js", version: "v24.14.0", status: "已装", use: "跑采集脚本、MCP server、前端构建" },
    { icon: "🟢", name: "Git", version: "2.53.0", status: "已装", use: "版本控制 + 推 GitHub 仓库" },
    { icon: "🟢", name: "FFmpeg", version: "WinGet 安装", status: "已装", use: "视频剪辑、抽帧、格式转换" },
    { icon: "🟢", name: "Playwright CLI", version: "@playwright/cli@0.1.25", status: "已装", use: "浏览器自动化、页面截图" },
    { icon: "🟢", name: "lark-cli", version: "1.0.10 (Trae 插件自带)", status: "已装", use: "飞书妙搭、文档、表格操作" },
    { icon: "🟢", name: "Clash 代理", version: "127.0.0.1:7890", status: "已装", use: "外网访问（GitHub、HN、PH）" },
    { icon: "🟡", name: "Python", version: "Windows Store 占位，无 pip", status: "半装", use: "后续装 yt-dlp / whisper / gpt-researcher 需要" },
    { icon: "⚪", name: "yt-dlp + Whisper", version: "未装", status: "待补", use: "下载抖音/B站视频 + 语音转文字，调研主力" },
    { icon: "⚪", name: "Ollama (本地模型)", version: "未装", status: "待补", use: "本地跑小模型处理敏感数据，不走云端 API" }
  ],

  candidates: [
    // 技能候选
    { id: "mcp-builder", icon: "🔌", name: "mcp-builder", kind: "技能", source: "anthropics/skills", intro: "生成 MCP 服务器，把数据源接给 AI。", status: "候选" },
    { id: "webapp-testing", icon: "🧪", name: "webapp-testing", kind: "技能", source: "anthropics/skills", intro: "自动验证 Web 应用功能。", status: "候选" },
    { id: "frontend-design", icon: "🎨", name: "frontend-design", kind: "技能", source: "anthropics/skills", intro: "提升 AI 生成页面的设计质量。", status: "候选" },
    { id: "taste-skill", icon: "👅", name: "Leonxlnx/taste-skill", kind: "技能", source: "GitHub 社区", intro: "页面审美与视觉质检。", status: "候选" },
    // 工具候选
    { id: "deep-research-agent", icon: "🔎", name: "SkyworkAI/DeepResearchAgent", kind: "工具", source: "GitHub 开源", stars: 3575, intro: "分层多 Agent 深度研究框架，字节 DeerFlow 的同期竞品。", status: "候选" },
    { id: "deer-flow", icon: "🦌", name: "bytedance/deer-flow", kind: "工具", source: "GitHub 开源", stars: 85529, intro: "字节深度研究 Agent 框架，多 Agent 协作写报告。", status: "候选" }
  ]
};
