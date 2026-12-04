window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.tools = {
  updated: "2026-12-03",
  note: "工具栏 = 从外面淘来的可用工具/开源项目。本机运行环境单独放在最下面，不算工具。",
  items: [
    { id: "forma", name: "wrong-nebula/forma", category: "3D / Agent", url: "https://github.com/wrong-nebula/forma", stars: 2985, status: "未试", intro: "给 AI Agent 用的纯 Rust 3D 建模引擎，带 CLI 和 MCP Server。", value: "做 3D、产品可视化时，可让 Agent 直接生成和修改模型。", lastUsed: "" },
    { id: "truss", name: "finiteloop/truss", category: "Agent 基础设施", url: "https://github.com/finiteloop/truss", stars: 691, status: "未试", intro: "一门专门为「由 Agent 编写的软件」设计的编程语言。", value: "观察 Agent 工程化趋势，暂不投入。", lastUsed: "" },
    { id: "operator-clipper", name: "theoperatorlogs/operator-clipper", category: "视频自动化", url: "https://github.com/theoperatorlogs/operator-clipper", stars: 80, status: "未试", intro: "自动从直播里找高光时刻，用 Claude 判断，再发到 Shorts / Reels。", value: "做内容切片、矩阵分发时可复用它的流程。", lastUsed: "" },
    { id: "img-auto-parallax", name: "antfu/img-auto-parallax", category: "前端组件", url: "https://github.com/antfu/img-auto-parallax", stars: 805, status: "未试", intro: "一个 <img> 直接替换的 WebComponent，让普通照片产生景深和视差。", value: "做落地页、报告、产品展示时可零成本提升质感。", lastUsed: "" },
    { id: "glsl-studies", name: "gokayfem/glsl-studies", category: "图形素材", url: "https://github.com/gokayfem/glsl-studies", stars: 1144, status: "未试", intro: "454 个程序化 GLSL 图形示例，覆盖布料、毛发、地形等。", value: "做视觉效果、生成艺术时的参考库。", lastUsed: "" },
    { id: "anthropics-skills", name: "anthropics/skills", category: "官方索引", url: "https://github.com/anthropics/skills", stars: 203877, status: "索引", intro: "Anthropic 官方 Agent Skills 仓库，含技能规范、模板和示例。", value: "写自己的技能时对照规范，不整体安装。", lastUsed: "2026-12-03" },
    { id: "awesome-agent-skills", name: "VoltAgent/awesome-agent-skills", category: "索引", url: "https://github.com/VoltAgent/awesome-agent-skills", stars: 37742, status: "索引", intro: "1000+ Agent Skills 的策展清单。", value: "找技能时先查这里，避免重复造轮子。", lastUsed: "" }
  ],
  env: [
    { name: "Node.js", version: "v24.14.0", use: "跑采集脚本" },
    { name: "Git", version: "2.53.0", use: "拉取开源项目" },
    { name: "Clash", version: "7890", use: "外网访问" },
    { name: "Python / FFmpeg / yt-dlp / Whisper", version: "未装", use: "音视频处理时再补" }
  ]
};
