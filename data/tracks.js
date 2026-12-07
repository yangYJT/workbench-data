window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.tracks = {
  "updated": "2026-12-05",
  "note": "赛道库：叠在通用工具箱上的「赛道专属层」。每条赛道只放该赛道独有的信息源/模板/决策框架/专属技能，工具通过 toolRefs 引用通用工具箱（不重复维护）。博主通过 match 规则自动归类，在博主库与赛道库双向打通。新增/修改赛道只改本文件。",
  "tracks": [
    {
      "id": "short-video",
      "name": "AI 短视频矩阵",
      "icon": "🎬",
      "status": "探索中",
      "priority": "P1",
      "stage": "选细分方向",
      "summary": "用 AI 批量生产短视频内容，靠平台流量拿商单 / 收徒 / 私域。核心是「选对细分 + 量产 + 复用」。",
      "nextAction": "先锁定 1 个细分内容方向（候选：AI 动物 vlog / 神话人物 / AI 漫剧），连续发 10 条看播放曲线，再决定是否加量。",
      "match": {
        "types": [
          "AIGC创作"
        ],
        "keywords": [
          "AI视频",
          "AI短视频",
          "AI猫咪",
          "AI动物",
          "AI短剧",
          "AI漫剧",
          "AI剧情",
          "AI原生",
          "神话",
          "vlog",
          "剪映",
          "产线化",
          "一致性资产",
          "收徒",
          "剪同款",
          "婚礼微电影"
        ]
      },
      "infoSources": [
        {
          "name": "新榜",
          "url": "https://www.newrank.cn",
          "note": "抖音/B站/小红书 热点与账号数据"
        },
        {
          "name": "蝉妈妈",
          "url": "https://www.chanmama.com",
          "note": "抖音带货与爆款视频分析"
        },
        {
          "name": "飞瓜数据",
          "url": "https://www.feigua.cn",
          "note": "抖音博主与商单报价参考"
        }
      ],
      "toolRefs": [
        "moneyprinterturbo",
        "remotion",
        "ffmpeg",
        "lossless-cut",
        "comfyui",
        "whisper",
        "faster-whisper",
        "smart-sub",
        "index-tts",
        "fish-speech",
        "demucs"
      ],
      "skills": [
        {
          "name": "爆款拆解",
          "desc": "把对标视频拆成 选题/钩子/节奏/变现点 四栏，找可复用的套路"
        },
        {
          "name": "量产流水线",
          "desc": "选题→脚本→生图→配音→剪辑→发布，单环节时间预算卡死"
        }
      ],
      "templates": [
        {
          "name": "爆款拆解表",
          "path": "（待补：本地表格模板）"
        },
        {
          "name": "视频选题库",
          "path": "（待补：选题记录模板）"
        }
      ],
      "checklist": [
        "这个细分方向，平台上有没有人已经跑出过 10w+ 播放？",
        "单条视频从选题到发布，AI 生产时间 ≤ 15 分钟？",
        "变现路径是 商单 / 收徒 / 私域 哪一条？前 1000 粉靠什么活？",
        "内容能否系列化（同一套人物/世界观复用 50 条以上）？"
      ],
      "monetization": "流量 → 商单报价 / 收徒培训 / 私域课程 / CPS 分销",
      "benchmark": {
        "updated": "2026-12-07",
        "source": "framework",
        "confidence": "low",
        "head": {
          "topRevenue": "矩阵靠商单/收徒，本看板无实测；相邻「AI视频接单」月入 5k–1.5万（框架基准）",
          "topScale": "10w+ 粉可稳定接商单",
          "proof": ""
        },
        "entry": {
          "firstOrderTime": "2–3 周（接单口径，框架）",
          "firstRevenue": "500–2200 元/单（框架基准）",
          "coldStart": "搜索流量 + 系列化内容，先攒 3 个作品集"
        },
        "market": {
          "saturation": "中高",
          "windowStage": "验证执行期",
          "ceiling": "单账号月入 5k–1.5万（接单口径，框架）"
        },
        "asset": { "reusable": "高", "examples": "爆款拆解套路 / 量产产线 / 一致性资产" },
        "moat": "细分选题 + 人物一致性 + 更新频率"
      }
    },
    {
      "id": "dev-product",
      "name": "技术变现·独立开发",
      "icon": "💻",
      "status": "探索中",
      "priority": "P0",
      "stage": "找第一个付费用户",
      "summary": "用 AI 编码能力做小产品（SaaS / 出海工具 / 小游戏 / Skill），卖订阅或一次性收入。适合会写代码的背景。",
      "nextAction": "用 1 周做一个能解决自己痛点的极小工具，发到 Product Hunt / 小红书 / X，看有没有人愿意付费。",
      "match": {
        "types": [
          "技术变现"
        ],
        "keywords": [
          "VibeCoding",
          "vibe coding",
          "开源",
          "SaaS",
          "出海",
          "独立开发",
          "Codex",
          "Skill开发",
          "企业AI",
          "FDE",
          "小游戏",
          "Stripe",
          "赚美刀",
          "Builder",
          "CEO Coding",
          "AI创业",
          "AI产品",
          "微信小游戏",
          "Claude Code",
          "VibeMotion",
          "独立游戏"
        ]
      },
      "infoSources": [
        {
          "name": "Product Hunt",
          "url": "https://www.producthunt.com",
          "note": "海外新品风向标"
        },
        {
          "name": "Indie Hackers",
          "url": "https://www.indiehackers.com",
          "note": "独立开发者收入透明案例"
        },
        {
          "name": "X (Twitter)",
          "url": "https://x.com",
          "note": "AI 出海/独立开发圈动向"
        }
      ],
      "toolRefs": [
        "n8n",
        "dify",
        "dokploy",
        "mcp-servers",
        "ollama",
        "metagpt",
        "ragflow",
        "forma",
        "browser-use",
        "firecrawl",
        "gpt-researcher"
      ],
      "skills": [
        {
          "name": "需求验证",
          "desc": "动手写代码前，先找到 3 个愿意付费的潜在用户"
        },
        {
          "name": "定价实验",
          "desc": "免费/订阅/一次性 三档对比，看哪档转化最高"
        }
      ],
      "templates": [
        {
          "name": "MVP 一周计划",
          "path": "（待补）"
        },
        {
          "name": "冷启动文案",
          "path": "（待补：PH / 小红书 / X 三套）"
        }
      ],
      "checklist": [
        "这个痛点是你自己每周都遇到的吗？（自己不用的产品别做）",
        "有没有 3 个陌生人在看到 demo 前就说「多少钱我买」？",
        "首版能不能在 1 周内上线？不能就砍功能。",
        "获客渠道是哪条？冷启动预算多少？"
      ],
      "monetization": "SaaS 订阅 / 一次性买断 / 出海赚美刀 / 接定制单",
      "benchmark": {
        "updated": "2026-12-07",
        "source": "framework",
        "confidence": "mid",
        "head": {
          "topRevenue": "出海工具站头部 MRR $数百–数千，复利型（框架基准）",
          "topScale": "千级付费用户",
          "proof": "Indie Hackers 公开收入案例"
        },
        "entry": {
          "firstOrderTime": "3–6 周",
          "firstRevenue": "$20–50/月 起（订阅，框架基准）",
          "coldStart": "Product Hunt / 小红书 / X 冷启动"
        },
        "market": {
          "saturation": "中（细分场景仍有机会）",
          "windowStage": "窗口发现→验证执行",
          "ceiling": "高（复利，无硬顶）"
        },
        "asset": { "reusable": "极高", "examples": "代码库 / Skill / 部署流水线 / 定价实验" },
        "moat": "需求验证 + 获客渠道；技术已不是瓶颈"
      }
    },
    {
      "id": "digital-goods",
      "name": "虚拟资料·轻电商",
      "icon": "📦",
      "status": "观察中",
      "priority": "P2",
      "stage": "选品",
      "summary": "卖虚拟资料 / 模板 / 电子素材，靠低价走量或私域复购。门槛低但竞争激烈，需要选品眼光。",
      "nextAction": "在小红书 / 闲鱼逛 3 天，找出 10 个在卖且有人买的虚拟资料品类，选 1 个做差异化。",
      "match": {
        "types": [],
        "keywords": [
          "闲鱼",
          "虚拟资料",
          "电商",
          "带货",
          "小红书",
          "低价",
          "电子贺卡",
          "MBTI",
          "0.99",
          "走量",
          "CPS分销",
          "自动发货",
          "测款"
        ]
      },
      "infoSources": [
        {
          "name": "闲鱼",
          "url": "https://www.goofish.com",
          "note": "虚拟资料销量与定价参考"
        },
        {
          "name": "小红书",
          "url": "https://www.xiaohongshu.com",
          "note": "低客单虚拟品种草阵地"
        }
      ],
      "toolRefs": [
        "postiz",
        "mixpost",
        "markitdown",
        "stirling-pdf",
        "comfyui"
      ],
      "skills": [
        {
          "name": "选品侦察",
          "desc": "只看「在卖且有人买」的品，不看自己想卖的"
        }
      ],
      "templates": [
        {
          "name": "选品记录表",
          "path": "（待补）"
        }
      ],
      "checklist": [
        "这个品在平台上有没有人已经卖出去（有真实成交）？",
        "你的差异化是什么？（更全 / 更便宜 / 更易用 / 服务更好）",
        "交付能不能自动化？（不能自动化的虚拟品别碰）"
      ],
      "monetization": "低价走量 / 私域复购 / CPS 分销",
      "benchmark": {
        "updated": "2026-12-07",
        "source": "mixed",
        "confidence": "mid",
        "head": {
          "topRevenue": "单品天花板约 10–15万（框架）；闲鱼卖家月均成交约 900 元、稳定利润 700–1000 元/月（看板实测）",
          "topScale": "走量型，低价高频",
          "proof": "闲鱼/小红书 142+120 条样本（看板实测）"
        },
        "entry": {
          "firstOrderTime": "1–2 周",
          "firstRevenue": "1.98–99 元/单（框架基准）",
          "coldStart": "闲鱼/小红书 抄爆款 + 压价起量"
        },
        "market": {
          "saturation": "高",
          "windowStage": "窗口关闭期（通用品类）",
          "ceiling": "单品 10–15万，启动器非基本盘"
        },
        "asset": { "reusable": "中", "examples": "选品眼光 / 自动发货流程" },
        "moat": "选品差异化 + 交付自动化"
      }
    },
    {
      "id": "knowledge",
      "name": "经验变现·知识付费",
      "icon": "🧠",
      "status": "观察中",
      "priority": "P2",
      "stage": "攒内容资产",
      "summary": "把方法论 / 经验 / 知识库产品化（专栏 / 课程 / 社群 / 咨询）。需要先有可验证的内容资产和信任。",
      "nextAction": "先把自己已有的经验整理成 10 篇深度内容发出去，看有没有人追问「能不能系统学」。",
      "match": {
        "types": [],
        "keywords": [
          "经验变现",
          "方法论",
          "知识库",
          "内容资产",
          "一人公司",
          "认知",
          "毛选",
          "Dan Koe",
          "供需公式",
          "个人进化",
          "创作者经济",
          "赚钱思维",
          "个人经验",
          "认知提升",
          "内容资产化"
        ]
      },
      "infoSources": [
        {
          "name": "得到",
          "url": "https://www.dedao.cn",
          "note": "知识付费产品形态参考"
        },
        {
          "name": "知识星球",
          "url": "https://www.zsxq.com",
          "note": "社群变现平台"
        }
      ],
      "toolRefs": [
        "ragflow",
        "nocodb",
        "markitdown",
        "stirling-pdf",
        "docx",
        "excalidraw"
      ],
      "skills": [
        {
          "name": "内容资产化",
          "desc": "每条经验都沉淀成可复用的文字/卡片，而不是一次性输出"
        }
      ],
      "templates": [
        {
          "name": "专栏大纲模板",
          "path": "（待补）"
        }
      ],
      "checklist": [
        "你有哪个领域的经验是别人没有、且愿意付费学的？",
        "能不能在 30 天内产出 10 篇能站住的内容？",
        "变现是 课程 / 社群 / 咨询 哪种？客单价和交付成本算过吗？"
      ],
      "monetization": "专栏 / 课程 / 社群 / 1v1 咨询",
      "benchmark": {
        "updated": "2026-12-07",
        "source": "framework",
        "confidence": "mid",
        "head": {
          "topRevenue": "卖课/教 AI 供给过剩，不建议作起点（框架结论）",
          "topScale": "靠信任与粉丝基数，个体差异极大",
          "proof": ""
        },
        "entry": {
          "firstOrderTime": "不确定，依赖既有信任",
          "firstRevenue": "—（无本看板实测）",
          "coldStart": "需先有可验证的内容资产"
        },
        "market": {
          "saturation": "高",
          "windowStage": "窗口关闭期（泛 AI 教学）",
          "ceiling": "中（靠信任复利）"
        },
        "asset": { "reusable": "中", "examples": "内容资产化 / 专栏大纲 / 私域社群" },
        "moat": "独有经验 + 信任积累"
      }
    },
    {
      "id": "virtual-human",
      "name": "虚拟人·IP",
      "icon": "🧑‍🎤",
      "status": "观望中",
      "priority": "P3",
      "stage": "技术观望",
      "summary": "AI 虚拟人 / 数字人 IP，做短剧、直播、品牌代言。技术成本和内容门槛都高，先观察。",
      "nextAction": "暂不投入，持续跟踪 Yuri尤栗 / AI演员方桃子 这类账号的变现路径，等模式清晰再进。",
      "match": {
        "types": [
          "虚拟人"
        ],
        "keywords": [
          "虚拟偶像",
          "数字居民",
          "AI演员",
          "AI原生歌手",
          "roomtour",
          "虚拟人"
        ]
      },
      "infoSources": [
        {
          "name": "TapTV",
          "url": "https://www.taptv.cn",
          "note": "AI 影视平台参考"
        }
      ],
      "toolRefs": [
        "comfyui",
        "index-tts",
        "fish-speech",
        "remotion"
      ],
      "skills": [],
      "templates": [],
      "checklist": [
        "有没有可复用的虚拟人形象资产（一致性是命脉）？",
        "变现是 短剧 / 直播带货 / 品牌代言 哪条？需要什么量级才回本？"
      ],
      "monetization": "短剧分账 / 直播带货 / 品牌合作",
      "benchmark": {
        "updated": "2026-12-07",
        "source": "framework",
        "confidence": "low",
        "head": {
          "topRevenue": "品牌代言/直播带货量级高，但个人难切入（定性判断）",
          "topScale": "需机构级投入",
          "proof": ""
        },
        "entry": {
          "firstOrderTime": "长（数月以上，定性）",
          "firstRevenue": "—（无本看板实测）",
          "coldStart": "技术与内容双高门槛"
        },
        "market": {
          "saturation": "中",
          "windowStage": "窗口发现期（技术观望）",
          "ceiling": "高但需规模化投入"
        },
        "asset": { "reusable": "中", "examples": "虚拟人形象一致性资产" },
        "moat": "形象一致性 + 内容剧本 + 资金"
      }
    },
    {
      "id": "ai-legal-doc",
      "name": "AI 法律·合同与文书",
      "icon": "⚖️",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 起草/审查合同、起诉状、律师函初稿，赋能中小律所与法务。需求真实存在但专业准确性与合规责任是硬门槛。",
      "nextAction": "调研：法律社群里是否有人已为「AI 合同审查」付钱？头部做到什么量级？",
      "match": { "types": ["技术变现"], "keywords": ["AI法律","合同审查","律师函","起诉状","法务","法律文书"] },
      "infoSources": [
        { "name": "无讼", "url": "https://www.itslaw.com", "note": "法律实务与案例" },
        { "name": "威科先行", "url": "https://law.wkinfo.com.cn", "note": "法规与文书库" }
      ],
      "toolRefs": ["ragflow", "markitdown", "docx"],
      "skills": [], "templates": [],
      "checklist": [
        "法律专业人士是否愿意为 AI 初稿付费（省时间）？",
        "出错的责任边界怎么划？（合规红线）"
      ],
      "monetization": "按份代做 / 律所订阅工具 / 文书模板库",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "律师/法务/中小律所", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "法律社群 / 律所渠道" },
        "market": { "saturation": "待调研", "windowStage": "窗口发现期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "高", "examples": "合同模板库 / 审查规则库 / 文书 Prompt 库" },
        "moat": "法律专业准确性 + 合规责任 + 获客信任"
      }
    },
    {
      "id": "ai-medical-admin",
      "name": "AI 医疗·随访与病历整理",
      "icon": "🩺",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 做诊后随访话术、病历结构化整理、报告解读辅助。需求大但强合规，个人切入需谨慎，仅作观察。",
      "nextAction": "调研：民营诊所/体检机构是否为「随访/病历整理」付费？合规边界在哪？",
      "match": { "types": ["技术变现"], "keywords": ["AI医疗","随访","病历","报告解读","诊所","导诊"] },
      "infoSources": [
        { "name": "丁香园", "url": "https://www.dxy.cn", "note": "医疗行业与从业者" },
        { "name": "医脉通", "url": "https://www.medlive.cn", "note": "临床与医疗信息化" }
      ],
      "toolRefs": ["ragflow", "markitdown"],
      "skills": [], "templates": [],
      "checklist": [
        "是否触及诊疗行为？（合规红线，超出即放弃）",
        "付费方是机构还是个人？获客靠渠道还是口碑？"
      ],
      "monetization": "机构 SaaS / 随访外包 / 病历结构化服务",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "民营诊所/体检机构", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "机构渠道（个人难直接触达）" },
        "market": { "saturation": "待调研", "windowStage": "窗口发现期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "中", "examples": "随访话术库 / 病历结构化模板" },
        "moat": "强合规 + 医疗专业性 + 机构信任"
      }
    },
    {
      "id": "ai-xborder-listing",
      "name": "AI 跨境·Listing 与客服",
      "icon": "🌏",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 批量产出跨境 Listing、多语种详情与客服话术。注：外贸类「卖效率」参与者众多（2026-11-17 已定暂不优先），此处仅观察细分缝隙。",
      "nextAction": "调研：卖家中是否有人为「AI Listing 优化」单独付费？还是已被工具免费覆盖？",
      "match": { "types": ["技术变现"], "keywords": ["跨境","Listing","亚马逊","客服话术","多语种","外贸"] },
      "infoSources": [
        { "name": "知无不言", "url": "https://www.wearesellers.com", "note": "跨境卖家社区" },
        { "name": "雨果跨境", "url": "https://www.cifnews.com", "note": "跨境资讯与数据" }
      ],
      "toolRefs": ["firecrawl", "gpt-researcher", "n8n"],
      "skills": [], "templates": [],
      "checklist": [
        "是否已被 Helium10 等成熟工具覆盖？（平台吞噬风险）",
        "差异化能否落在某个细分品类/小语种？"
      ],
      "monetization": "Listing 代做 / 卖家工具订阅 / 多语种客服外包",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "跨境中小卖家", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "卖家社群 / 服务市场" },
        "market": { "saturation": "高（卖效率参与者多）", "windowStage": "验证执行期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "高", "examples": "Listing 模板 / 多语种话术库 / 品类关键词库" },
        "moat": "细分品类 Know-how + 防平台吞噬"
      }
    },
    {
      "id": "ai-local-biz",
      "name": "AI 本地生活·探店与门店内容",
      "icon": "📍",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 帮本地门店批量产探店视频、团购文案、点评回复。本地商家付费意愿与获客是核心，交付可产品化。",
      "nextAction": "调研：本地餐饮/美业门店是否已为「代运营/内容」付费？客单价多少？",
      "match": { "types": ["AIGC创作"], "keywords": ["探店","本地生活","门店","团购","点评","代运营"] },
      "infoSources": [
        { "name": "巨量算数", "url": "https://trendinsight.oceanengine.com", "note": "本地生活内容趋势" },
        { "name": "新榜", "url": "https://www.newrank.cn", "note": "探店账号与报价" }
      ],
      "toolRefs": ["comfyui", "moneyprinterturbo", "index-tts"],
      "skills": [], "templates": [],
      "checklist": [
        "门店是否已有付费代运营（证明需求真实）？",
        "交付能否模板化，避免逐店定制变时间锁死？"
      ],
      "monetization": "门店内容代运营 / 探店视频量产 / 团购文案包",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "本地餐饮/美业/休娱门店", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "本地商家陌拜 / 同城流量" },
        "market": { "saturation": "待调研", "windowStage": "窗口发现期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "高", "examples": "探店脚本模板 / 门店内容产线 / 点评话术库" },
        "moat": "本地商家信任 + 交付产品化"
      }
    },
    {
      "id": "ai-edu-grade",
      "name": "AI 教培·作业批改与备课",
      "icon": "✏️",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 辅助作业批改、出题、备课与学情反馈。双减后学科类受限，素养/职业教育方向或可切入，需先确认合规与付费方。",
      "nextAction": "调研：机构/独立老师是否为「AI 批改/备课」付费？政策合规边界？",
      "match": { "types": ["技术变现"], "keywords": ["AI教育","作业批改","备课","出题","学情","教培"] },
      "infoSources": [
        { "name": "多知网", "url": "http://www.duozhi.com", "note": "教培行业观察" },
        { "name": "学科网", "url": "https://www.zxxk.com", "note": "题库与备课本体" }
      ],
      "toolRefs": ["markitdown", "ragflow", "docx"],
      "skills": [], "templates": [],
      "checklist": [
        "学科类是否受政策限制？素养/职教是否更安全？",
        "付费方是机构、老师还是家长？"
      ],
      "monetization": "机构工具订阅 / 批改服务 / 备课题库包",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "教培机构/独立老师", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "教师社群 / 机构渠道" },
        "market": { "saturation": "待调研", "windowStage": "窗口发现期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "高", "examples": "批改规则库 / 备课模板 / 题库结构" },
        "moat": "政策合规 + 学科准确性 + 机构信任"
      }
    },
    {
      "id": "ai-hr-resume",
      "name": "AI 人资·简历筛选与面试",
      "icon": "🧑‍💼",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 做简历初筛、面试题生成、JD 优化，赋能中小企业 HR 与猎头。B 端付费但决策链长，先观察冷启动路径。",
      "nextAction": "调研：中小公司 HR 是否为「AI 筛简历/出题」付费？还是已被北森等覆盖？",
      "match": { "types": ["技术变现"], "keywords": ["AI人资","简历筛选","面试题","JD","招聘","猎头"] },
      "infoSources": [
        { "name": "三茅人力资源网", "url": "https://www.hrloo.com", "note": "HR 从业者社区" },
        { "name": "HRoot", "url": "https://www.hroot.com", "note": "人力资源行业观察" }
      ],
      "toolRefs": ["markitdown", "ragflow"],
      "skills": [], "templates": [],
      "checklist": [
        "是否已被北森/Moka 等 HR SaaS 免费覆盖？",
        "中小公司付费决策链多长？能否直接触达老板？"
      ],
      "monetization": "HR 工具订阅 / 简历筛选外包 / 面试题库包",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "中小企业 HR / 猎头", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "HR 社群 / 直接触达中小老板" },
        "market": { "saturation": "待调研", "windowStage": "窗口发现期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "高", "examples": "岗位 JD 库 / 面试题库 / 筛选规则库" },
        "moat": "岗位 Know-how + 防 HR SaaS 吞噬"
      }
    },
    {
      "id": "ai-finance-bookkeep",
      "name": "AI 财税·记账与报税辅助",
      "icon": "🧾",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 辅助票据识别、记账分录、报税材料整理，赋能代账公司与小微企业。专业责任重，定位「辅助人工」而非替代。",
      "nextAction": "调研：代账公司是否为「AI 票据/分录」提效付费？出错责任怎么算？",
      "match": { "types": ["技术变现"], "keywords": ["AI财税","记账","报税","票据","代账","分录"] },
      "infoSources": [
        { "name": "中国会计视野", "url": "https://www.esnai.com", "note": "财会从业者社区" },
        { "name": "国家税务总局", "url": "https://www.chinatax.gov.cn", "note": "税收政策口径" }
      ],
      "toolRefs": ["markitdown", "stirling-pdf", "nocodb"],
      "skills": [], "templates": [],
      "checklist": [
        "出错是否引发税务责任？（必须保留人工复核）",
        "付费方是代账公司还是小微企业主？"
      ],
      "monetization": "代账提效工具 / 票据识别服务 / 财税模板包",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "代账公司/小微企业", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "代账公司渠道 / 财会社群" },
        "market": { "saturation": "待调研", "windowStage": "窗口发现期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "高", "examples": "分录规则库 / 票据模板 / 报税清单" },
        "moat": "财税专业责任 + 准确性 + 机构信任"
      }
    },
    {
      "id": "ai-ecom-design",
      "name": "AI 电商·详情页与主图设计",
      "icon": "🎨",
      "status": "待观察",
      "priority": "P3",
      "stage": "信息差侦察（只观察不下注）",
      "summary": "用 AI 批量产电商主图、详情页、卖点文案，服务中小卖家与白牌工厂。需求高频，但同质化和低价竞争是主要风险。",
      "nextAction": "调研：卖家是否为「AI 主图/详情页」付费？客单价与复购如何？",
      "match": { "types": ["AIGC创作"], "keywords": ["电商设计","主图","详情页","卖点文案","白牌","美工"] },
      "infoSources": [
        { "name": "站酷", "url": "https://www.zcool.com.cn", "note": "设计作品与行情" },
        { "name": "花瓣网", "url": "https://huaban.com", "note": "电商视觉参考" }
      ],
      "toolRefs": ["comfyui", "stirling-pdf"],
      "skills": [], "templates": [],
      "checklist": [
        "是否已陷入低价内卷？差异化能否落在类目 Know-how？",
        "交付能否模板化量产，而非逐单定制？"
      ],
      "monetization": "主图/详情页代做 / 卖家设计订阅 / 类目标签模板库",
      "benchmark": {
        "updated": "2026-12-07", "source": "定性判断", "confidence": "low",
        "head": { "topRevenue": "待调研（无实测，不填估算数）", "topScale": "中小卖家/白牌工厂", "proof": "" },
        "entry": { "firstOrderTime": "待调研", "firstRevenue": "待调研", "coldStart": "卖家社群 / 服务市场 / 小红书" },
        "market": { "saturation": "中高（定性）", "windowStage": "验证执行期（定性）", "ceiling": "待调研" },
        "asset": { "reusable": "高", "examples": "类目主图模板 / 卖点文案库 / 风格 Prompt 库" },
        "moat": "类目 Know-how + 量产产线 + 防低价内卷"
      }
    }
  ]
};
