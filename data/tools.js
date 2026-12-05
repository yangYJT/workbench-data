window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.tools = {
  updated: "2026-12-05",
  note: "按「干活环节」分类：剪辑 → 字幕 → 配音 → 图像 → 调研 → Agent → 自动化 → 分发 → 办公 → 素材。star 数于 2026-12-05 通过 GitHub API 核实。",

  openSource: [
    // ========== 1. 剪辑与视频 ==========
    { id: "lossless-cut", icon: "✂️", name: "LosslessCut", repo: "mifi/lossless-cut", stars: 46723, url: "https://github.com/mifi/lossless-cut", category: "剪辑与视频", status: "推荐", intro: "不重新编码的无损剪辑，剪切/拼接视频几百毫秒完成，不损失画质。", value: "批量切素材、掐头去尾、抽片段，比 PR 快得多，也不吃配置。" },
    { id: "ffmpeg", icon: "🎞️", name: "FFmpeg", repo: "FFmpeg/FFmpeg", stars: 68906, url: "https://github.com/FFmpeg/FFmpeg", category: "剪辑与视频", status: "已装", intro: "音视频处理的万能命令行工具：转码、压缩、抽帧、加水印、拼流。", value: "本机已装。批量转码、压缩体积、提取音频，一条命令搞定。" },
    { id: "moviepy", icon: "🐍", name: "MoviePy", repo: "Zulko/moviepy", stars: 15263, url: "https://github.com/Zulko/moviepy", category: "剪辑与视频", status: "常规", intro: "用 Python 剪辑视频的库，支持裁剪、拼接、加字幕、转场。", value: "要批量生成视频时用代码控制，比手剪快百倍。" },
    { id: "remotion", icon: "⚛️", name: "Remotion", repo: "remotion-dev/remotion", stars: 77681, url: "https://github.com/remotion-dev/remotion", category: "剪辑与视频", status: "推荐", intro: "用 React 代码生成视频，组件即帧，可做数据驱动的批量视频。", value: "做「一模板 × N 条数据」的批量视频（如每日播报、榜单）最合适。" },
    { id: "moneyprinterturbo", icon: "💸", name: "MoneyPrinterTurbo", repo: "harry0703/MoneyPrinterTurbo", stars: 147584, url: "https://github.com/harry0703/MoneyPrinterTurbo", category: "剪辑与视频", status: "推荐", intro: "给一个主题或关键词，自动搜素材 + 配文案 + 配音 + 加字幕，一键出高清短视频。", value: "最贴近你「批量做短视频」的现成方案，可先跑通再改流程。" },

    // ========== 2. 字幕与转写 ==========
    { id: "whisper", icon: "🎙️", name: "Whisper", repo: "openai/whisper", stars: 114189, url: "https://github.com/openai/whisper", category: "字幕与转写", status: "推荐", intro: "OpenAI 开源语音识别模型，多语言转写准确率高，支持时间轴。", value: "视频转文字、做字幕、给调研视频提取口播稿的基础件。" },
    { id: "faster-whisper", icon: "⚡", name: "faster-whisper", repo: "SYSTRAN/faster-whisper", stars: 27232, url: "https://github.com/SYSTRAN/faster-whisper", category: "字幕与转写", status: "推荐", intro: "Whisper 的 CTranslate2 加速版，速度快 4 倍、显存占用更少。", value: "本机没独显也能跑，批量转写优先用它。" },
    { id: "smart-sub", icon: "💬", name: "SmartSub", repo: "buxuku/SmartSub", stars: 6264, url: "https://github.com/buxuku/SmartSub", category: "字幕与转写", status: "推荐", intro: "一站式桌面工具：视频转字幕 + 翻译 + AI 配音 + 声音克隆 + 字幕烧录。", value: "做外语内容搬运、二次配音时几乎开箱即用，不用自己拼流水线。" },
    { id: "pyvideotrans", icon: "🌏", name: "pyVideoTrans", repo: "jianchang512/pyvideotrans", stars: 19965, url: "https://github.com/jianchang512/pyvideotrans", category: "字幕与转写", status: "推荐", intro: "把视频从一种语言翻译成另一种，并嵌入配音和字幕。", value: "搬运海外视频做中文版（或反向）时的主力工具。" },

    // ========== 3. 配音与音频 ==========
    { id: "index-tts", icon: "🗣️", name: "IndexTTS", repo: "index-tts/index-tts", stars: 25422, url: "https://github.com/index-tts/index-tts", category: "配音与音频", status: "推荐", intro: "工业级零样本 TTS，给几秒参考音就能克隆音色，中文效果好。", value: "给自己的视频配统一音色，不必每次真人录音。" },
    { id: "fish-speech", icon: "🐟", name: "Fish Speech", repo: "fishaudio/fish-speech", stars: 34017, url: "https://github.com/fishaudio/fish-speech", category: "配音与音频", status: "推荐", intro: "开源 SOTA 语音合成，多语言、音色克隆、情感控制。", value: "多语种配音备选，效果比传统 TTS 自然。" },
    { id: "coqui-tts", icon: "🐸", name: "Coqui TTS", repo: "coqui-ai/TTS", stars: 46303, url: "https://github.com/coqui-ai/TTS", category: "配音与音频", status: "常规", intro: "老牌深度学习 TTS 工具箱，模型多、文档全、可本地部署。", value: "要自己训练/微调音色时用它，生态最成熟。" },
    { id: "bark", icon: "🔊", name: "Bark", repo: "suno-ai/bark", stars: 39417, url: "https://github.com/suno-ai/bark", category: "配音与音频", status: "常规", intro: "文本生成音频模型，能出笑声、叹气、背景音等非语言声音。", value: "需要情绪化/拟真音效时补位，普通配音用不上。" },
    { id: "demucs", icon: "🎚️", name: "Demucs", repo: "facebookresearch/demucs", stars: 10434, url: "https://github.com/facebookresearch/demucs", category: "配音与音频", status: "常规", intro: "音源分离模型，把人声、鼓、贝斯、伴奏拆成独立轨道。", value: "二次剪辑要换 BGM、去人声、提取伴奏时用。" },

    // ========== 4. 图像与设计 ==========
    { id: "comfyui", icon: "🧩", name: "ComfyUI", repo: "Comfy-Org/ComfyUI", stars: 149986, url: "https://github.com/Comfy-Org/ComfyUI", category: "图像与设计", status: "推荐", intro: "节点式扩散模型工作台，可搭复杂出图流程，本地推理速度最快。", value: "批量出封面图、配图，流程搭一次可以无限复用。" },
    { id: "sd-webui", icon: "🖼️", name: "Stable Diffusion WebUI", repo: "AUTOMATIC1111/stable-diffusion-webui", stars: 165404, url: "https://github.com/AUTOMATIC1111/stable-diffusion-webui", category: "图像与设计", status: "常规", intro: "最知名的 SD 图形界面，插件生态庞大，上手门槛低。", value: "想先体验本地出图就用它，比 ComfyUI 简单。" },
    { id: "excalidraw", icon: "✏️", name: "Excalidraw", repo: "excalidraw/excalidraw", stars: 136915, url: "https://github.com/excalidraw/excalidraw", category: "图像与设计", status: "推荐", intro: "手绘风白板，画流程图/架构图/示意图快，可直接嵌入网页。", value: "给报告、文章配流程图，风格自然不土。" },
    { id: "penpot", icon: "🎨", name: "Penpot", repo: "penpot/penpot", stars: 63163, url: "https://github.com/penpot/penpot", category: "图像与设计", status: "常规", intro: "开源版 Figma，设计稿与代码同源，可自托管。", value: "做落地页/产品原型时的免费替代，不占 Figma 席位费。" },
    { id: "onlook", icon: "🖱️", name: "Onlook", repo: "onlook-dev/onlook", stars: 28170, url: "https://github.com/onlook-dev/onlook", category: "图像与设计", status: "推荐", intro: "在真实代码上直接可视化编辑的 AI 设计工具，改完即是代码。", value: "改落地页样式时所见即所得，省掉「设计稿→切图→写码」。" },
    { id: "tabler-icons", icon: "🔣", name: "Tabler Icons", repo: "tabler/tabler-icons", stars: 22939, url: "https://github.com/tabler/tabler-icons", category: "图像与设计", status: "推荐", intro: "6500+ 免费 MIT 图标，SVG 格式，风格统一。", value: "做报告/页面找图标，免版权、可直接嵌。" },
    { id: "imagemagick", icon: "🪄", name: "ImageMagick", repo: "ImageMagick/ImageMagick", stars: 18006, url: "https://github.com/ImageMagick/ImageMagick", category: "图像与设计", status: "常规", intro: "命令行图像处理套件，支持 200+ 格式，可批量裁剪/压缩/加水印。", value: "批量处理封面尺寸、加统一水印，脚本里一条命令。" },

    // ========== 5. 调研与爬取 ==========
    { id: "gpt-researcher", icon: "🔍", name: "GPT Researcher", repo: "assafelovic/gpt-researcher", stars: 31069, url: "https://github.com/assafelovic/gpt-researcher", category: "调研与爬取", status: "推荐", intro: "自动上网查资料、多源交叉、生成带引用的长报告，有 MCP 接口。", value: "和你的调研报告直接对标，可接进现有流程补深搜能力。" },
    { id: "deer-flow", icon: "🦌", name: "DeerFlow", repo: "bytedance/deer-flow", stars: 86139, url: "https://github.com/bytedance/deer-flow", category: "调研与爬取", status: "推荐", intro: "字节开源的长任务 SuperAgent 框架，会调研、写代码、出内容，带沙箱和记忆。", value: "想自建「能跑几十分钟」的调研 Agent 时的参考架构。" },
    { id: "deep-research-agent", icon: "🧠", name: "DeepResearchAgent", repo: "SkyworkAI/DeepResearchAgent", stars: 3571, url: "https://github.com/SkyworkAI/DeepResearchAgent", category: "调研与爬取", status: "常规", intro: "分层多 Agent 深度研究框架，顶层规划 + 下层执行，任务自动拆解。", value: "轻量级多 Agent 调研方案，适合改造而非直接跑。" },
    { id: "browser-use", icon: "🌐", name: "browser-use", repo: "browser-use/browser-use", stars: 122773, url: "https://github.com/browser-use/browser-use", category: "调研与爬取", status: "推荐", intro: "让 AI 直接操控浏览器：点击、填表、翻页、抓页面。", value: "抓需要登录、有动态渲染、反爬的站点时，比 curl 靠谱。" },
    { id: "firecrawl", icon: "🔥", name: "Firecrawl", repo: "firecrawl/firecrawl", stars: 216918, url: "https://github.com/firecrawl/firecrawl", category: "调研与爬取", status: "推荐", intro: "把任意网站抓成干净 Markdown/结构化数据，专为喂给 AI 设计。", value: "批量抓文章、文档站，直接变成可给模型读的文本。" },
    { id: "crawlee", icon: "🕷️", name: "Crawlee", repo: "apify/crawlee", stars: 26672, url: "https://github.com/apify/crawlee", category: "调研与爬取", status: "常规", intro: "Node.js 爬虫框架，内置代理轮换、反封锁、并发控制。", value: "要稳定抓大量页面时用它，比手写脚本省一半时间。" },
    { id: "scrapegraph-ai", icon: "🕸️", name: "ScrapeGraphAI", repo: "ScrapeGraphAI/Scrapegraph-ai", stars: 33068, url: "https://github.com/ScrapeGraphAI/Scrapegraph-ai", category: "调研与爬取", status: "常规", intro: "用自然语言描述要抓什么，AI 自动生成抓取逻辑。", value: "非固定结构的站点，改结构不用改代码。" },

    // ========== 6. Agent 与模型 ==========
    { id: "metagpt", icon: "🤖", name: "MetaGPT", repo: "FoundationAgents/MetaGPT", stars: 71570, url: "https://github.com/FoundationAgents/MetaGPT", category: "Agent 与模型", status: "常规", intro: "多 Agent 协作框架，一句话需求生成 PRD、设计、代码。", value: "看「需求→PRD→代码」的协作范式，借思路不整体跑。" },
    { id: "ollama", icon: "🦙", name: "Ollama", repo: "ollama/ollama", stars: 189154, url: "https://github.com/ollama/ollama", category: "Agent 与模型", status: "推荐", intro: "一条命令在本地跑开源大模型（Qwen、DeepSeek、Llama 等）。", value: "处理敏感数据、或想省 API 费时，本地模型兜底。" },
    { id: "ragflow", icon: "📚", name: "RAGFlow", repo: "infiniflow/ragflow", stars: 95176, url: "https://github.com/infiniflow/ragflow", category: "Agent 与模型", status: "常规", intro: "RAG 引擎，把文档切分、向量化、检索做成完整流水线。", value: "要让 AI 基于你自己的资料库回答问题时用它。" },
    { id: "mcp-servers", icon: "🔌", name: "MCP Servers", repo: "modelcontextprotocol/servers", stars: 92545, url: "https://github.com/modelcontextprotocol/servers", category: "Agent 与模型", status: "推荐", intro: "官方 MCP 服务器集合，把文件、数据库、Git、搜索接给 Agent。", value: "想让我直接读你的文件/数据库/网页时，接 MCP 最稳。" },
    { id: "forma", icon: "🧊", name: "forma", repo: "wrong-nebula/forma", stars: 8052, url: "https://github.com/wrong-nebula/forma", category: "Agent 与模型", status: "常规", intro: "纯 Rust 的 3D 建模引擎（1.2MB），供 AI Agent 通过 CLI/MCP 调用。", value: "做产品 3D 展示时，让 Agent 直接建模，不用学 Blender。" },
    { id: "truss", icon: "🧱", name: "truss", repo: "finiteloop/truss", stars: 827, url: "https://github.com/finiteloop/truss", category: "Agent 与模型", status: "观察", intro: "专为「Agent 写的软件」设计的编程语言。", value: "小众方向，观察 Agent 写代码的边界，不投入。" },

    // ========== 7. 自动化与部署 ==========
    { id: "n8n", icon: "🔀", name: "n8n", repo: "n8n-io/n8n", stars: 213128, url: "https://github.com/n8n-io/n8n", category: "自动化与部署", status: "推荐", intro: "可视化工作流自动化，400+ 集成，自带 AI 节点，可自托管。", value: "把「采集→清洗→发布」串成自动流程，不用写调度代码。" },
    { id: "dify", icon: "🧠", name: "Dify", repo: "langgenius/dify", stars: 162436, url: "https://github.com/langgenius/dify", category: "自动化与部署", status: "推荐", intro: "可视化搭 Agent 和 RAG 应用，支持多模型，能直接发布成 API/网页。", value: "想把你的调研流程做成一个可对外的小产品，它最快。" },
    { id: "dokploy", icon: "🚀", name: "Dokploy", repo: "Dokploy/dokploy", stars: 38897, url: "https://github.com/Dokploy/dokploy", category: "自动化与部署", status: "常规", intro: "开源自托管部署平台，Vercel/Netlify 的替代，一条命令上服务器。", value: "以后要自己部署服务时用，省掉手写 Docker/Nginx。" },

    // ========== 8. 内容分发 ==========
    { id: "postiz", icon: "📤", name: "Postiz", repo: "gitroomhq/postiz-app", stars: 43082, url: "https://github.com/gitroomhq/postiz-app", category: "内容分发", status: "推荐", intro: "一体化社媒排期发布工具，支持多平台定时发布、AI 生成文案。", value: "一条内容多平台分发，免去逐个平台手动发。" },
    { id: "mixpost", icon: "📅", name: "Mixpost", repo: "inovector/mixpost", stars: 3980, url: "https://github.com/inovector/mixpost", category: "内容分发", status: "常规", intro: "自托管的社媒管理工具，排期、发布、数据分析，无订阅费。", value: "Postiz 的轻量替代，想完全自控数据时用。" },

    // ========== 9. 办公与文档 ==========
    { id: "markitdown", icon: "📝", name: "MarkItDown", repo: "microsoft/markitdown", stars: 199832, url: "https://github.com/microsoft/markitdown", category: "办公与文档", status: "推荐", intro: "微软出品，把 PDF/Word/PPT/Excel/图片 一键转成 Markdown。", value: "客户给的资料先转 Markdown，模型才读得准。" },
    { id: "stirling-pdf", icon: "📄", name: "Stirling PDF", repo: "Stirling-Tools/Stirling-PDF", stars: 98146, url: "https://github.com/Stirling-Tools/Stirling-PDF", category: "办公与文档", status: "推荐", intro: "本地可部署的 PDF 工具箱：合并、拆分、压缩、OCR、转格式。", value: "处理客户 PDF、去水印、OCR 扫描件，不传第三方。" },
    { id: "pdfjs", icon: "📖", name: "PDF.js", repo: "mozilla/pdf.js", stars: 54243, url: "https://github.com/mozilla/pdf.js", category: "办公与文档", status: "常规", intro: "浏览器里渲染 PDF 的 JS 库，Firefox 内置阅读器就是它。", value: "做网页版 PDF 阅读/批注功能时的底层库。" },
    { id: "docx", icon: "📘", name: "docx (JS)", repo: "dolanmiu/docx", stars: 6024, url: "https://github.com/dolanmiu/docx", category: "办公与文档", status: "常规", intro: "用 JS/TS 生成和修改 .docx 文件，API 简洁。", value: "批量生成 Word 报告/合同时的代码方案。" },
    { id: "nocodb", icon: "🗂️", name: "NocoDB", repo: "nocodb/nocodb", stars: 65689, url: "https://github.com/nocodb/nocodb", category: "办公与文档", status: "推荐", intro: "把数据库变成 Airtable 式表格界面，可自托管、带 API。", value: "管你的选题库/博主库/客户表，比 Excel 强，还能被程序读写。" },

    // ========== 10. 网页与素材 ==========
    { id: "threejs", icon: "🌍", name: "three.js", repo: "mrdoob/three.js", stars: 120315, url: "https://github.com/mrdoob/three.js", category: "网页与素材", status: "常规", intro: "浏览器 3D 渲染标准库，做 3D 场景、产品展示、动效。", value: "落地页要 3D 效果时的基础库。" },
    { id: "glsl-studies", icon: "✨", name: "GLSL Studies", repo: "gokayfem/glsl-studies", stars: 1183, url: "https://github.com/gokayfem/glsl-studies", category: "网页与素材", status: "常规", intro: "454 个程序化图形 shader 示例：布料、毛发、地形、大气。", value: "做封面/背景动效时直接抄改。" },
    { id: "img-auto-parallax", icon: "📸", name: "img-auto-parallax", repo: "antfu/img-auto-parallax", stars: 899, url: "https://github.com/antfu/img-auto-parallax", category: "网页与素材", status: "常规", intro: "一个 <img> 替换即用的 WebComponent，让静态照片产生景深视差。", value: "给普通照片加立体感，零成本提升落地页质感。" },

    // ========== 11. 索引与规范 ==========
    { id: "anthropics-skills", icon: "📘", name: "Anthropic Skills", repo: "anthropics/skills", stars: 203877, url: "https://github.com/anthropics/skills", category: "索引与规范", status: "索引", intro: "Anthropic 官方 Agent Skills 仓库，含规范、模板、示例。", value: "写技能时对照规范，不整体安装。" },
    { id: "awesome-agent-skills", icon: "📚", name: "Awesome Agent Skills", repo: "VoltAgent/awesome-agent-skills", stars: 37742, url: "https://github.com/VoltAgent/awesome-agent-skills", category: "索引与规范", status: "索引", intro: "1000+ Agent Skills 的策展清单。", value: "找技能先查这里，避免重复造轮子。" }
  ],

  skills: [
    { id: "douyin-research", icon: "🎬", name: "douyin-research", source: "项目自有", status: "已装", intro: "一条抖音链接 → 抓数据 → 核查 → 报告 → 入库。", value: "深度拆解抖音作品的标准工作流。", trigger: "甩抖音链接让我调研时", lastUsed: "2026-12-03" },
    { id: "side-hustle-eval", icon: "💡", name: "ai-side-hustle-evaluation", source: "项目自有", status: "已装", intro: "统一框架判断 AI 副业方向值不值得做、窗口期还有多久。", value: "避免凭感觉选方向。", trigger: "评估某个 AI 副业/赛道时", lastUsed: "2026-12-03" },
    { id: "lark", icon: "🐦", name: "lark", source: "官方插件", status: "已装", intro: "飞书消息、文档、表格、日历、多维表格、妙搭。", value: "你和我协作的主通道。", trigger: "需要同步到飞书时", lastUsed: "2026-12-05" },
    { id: "html-report", icon: "📄", name: "html-report-presentation", source: "官方插件", status: "已装", intro: "把内容做成自包含的 HTML 报告或动画演示。", value: "AI 副业的核心产出——漂亮的交付物。", trigger: "要产出报告 / 幻灯片时", lastUsed: "2026-12-02" },
    { id: "office", icon: "📑", name: "office-plugin", source: "官方插件", status: "已装", intro: "读写 docx / pdf / pptx / xlsx。", value: "处理客户发来的办公文档，或把报告转成 Word/PDF。", trigger: "要读写办公文档时", lastUsed: "2026-12-02" },
    { id: "deep-research", icon: "🔎", name: "deep-research-assistant", source: "官方插件", status: "已装", intro: "系统性深搜、竞品分析、研究报告。", value: "调研的主力工具。", trigger: "需要系统性查资料时", lastUsed: "2026-12-02" },
    { id: "deployment", icon: "🚀", name: "deployment", source: "官方插件", status: "已装", intro: "部署 Web 应用并生成公网访问地址。", value: "产品要上线时用。", trigger: "要上线网页产品时", lastUsed: "" },
    { id: "code-review", icon: "🔧", name: "code-review-report", source: "官方插件", status: "已装", intro: "对代码改动做结构化审查。", value: "代码提交前扫一遍。", trigger: "审查 MR/PR 时", lastUsed: "" },
    { id: "browseruse", icon: "🕷️", name: "TRAE-browseruse", source: "内置能力", status: "已装", intro: "浏览器自动化、页面验证、截图。", value: "验证你做的产品在浏览器里长啥样。", trigger: "需要操作网页时", lastUsed: "2026-12-04" },
    { id: "skill-creator", icon: "🛠️", name: "skill-creator", source: "内置能力", status: "已装", intro: "创建、安装、维护技能。", value: "把重复做的事固化成技能。", trigger: "要新建/修改技能时", lastUsed: "2026-12-03" },
    { id: "schedule", icon: "⏰", name: "schedule", source: "内置能力", status: "已装", intro: "定时任务与自动化。", value: "设置周期提醒；数据采集已走 GitHub Actions。", trigger: "设置定时提醒时", lastUsed: "" },
    { id: "dynamic-ui", icon: "📊", name: "dynamic-ui", source: "内置能力", status: "已装", intro: "对话内生成图表和可视化。", value: "需要图示说明时省掉截图。", trigger: "要用图表辅助说明时", lastUsed: "" }
  ],

  env: [
    { icon: "🟢", name: "Node.js", version: "v24.14.0", status: "已装", use: "跑采集脚本、前端构建" },
    { icon: "🟢", name: "Git", version: "2.53.0", status: "已装", use: "版本控制 + 推 GitHub 仓库" },
    { icon: "🟢", name: "FFmpeg", version: "WinGet 安装", status: "已装", use: "视频剪辑、抽帧、格式转换" },
    { icon: "🟢", name: "Playwright CLI", version: "@playwright/cli@0.1.25", status: "已装", use: "浏览器自动化、页面截图" },
    { icon: "🟢", name: "lark-cli", version: "1.0.10 (Trae 插件自带)", status: "已装", use: "飞书妙搭、文档、表格操作" },
    { icon: "🟢", name: "Clash 代理", version: "127.0.0.1:7890", status: "已装", use: "外网访问（GitHub、HN、PH）" },
    { icon: "🟡", name: "Python", version: "Windows Store 占位，无 pip", status: "半装", use: "whisper / TTS / 调研框架都要它" },
    { icon: "⚪", name: "yt-dlp + Whisper", version: "未装", status: "待补", use: "下载视频 + 语音转文字，调研主力" },
    { icon: "⚪", name: "Ollama (本地模型)", version: "未装", status: "待补", use: "本地跑小模型处理敏感数据" }
  ],

  candidates: [
    { id: "mcp-builder", icon: "🔌", name: "mcp-builder", kind: "技能", source: "anthropics/skills", intro: "生成 MCP 服务器，把数据源接给 AI。", status: "候选" },
    { id: "webapp-testing", icon: "🧪", name: "webapp-testing", kind: "技能", source: "anthropics/skills", intro: "自动验证 Web 应用功能。", status: "候选" },
    { id: "frontend-design", icon: "🎨", name: "frontend-design", kind: "技能", source: "anthropics/skills", intro: "提升 AI 生成页面的设计质量。", status: "候选" },
    { id: "taste-skill", icon: "👅", name: "Leonxlnx/taste-skill", kind: "技能", source: "GitHub 社区", intro: "页面审美与视觉质检。", status: "候选" }
  ]
};
