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
      "monetization": "流量 → 商单报价 / 收徒培训 / 私域课程 / CPS 分销"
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
      "monetization": "SaaS 订阅 / 一次性买断 / 出海赚美刀 / 接定制单"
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
      "monetization": "低价走量 / 私域复购 / CPS 分销"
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
      "monetization": "专栏 / 课程 / 社群 / 1v1 咨询"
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
      "monetization": "短剧分账 / 直播带货 / 品牌合作"
    }
  ]
};
