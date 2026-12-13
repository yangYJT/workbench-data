window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.blogger = {
  "updated": "2026-12-13",
  "counts": {
    "bloggers": 60,
    "records": 52,
    "changelog": 53,
    "byTrack": {
      "unclassified": 14,
      "digital-goods": 4,
      "knowledge": 7,
      "dev-product": 19,
      "short-video": 13,
      "virtual-human": 2,
      "ai-local-biz": 1
    }
  },
  "recent": [
    {
      "timestamp": "2026-12-14 10:25",
      "target": "rec_* 25 条",
      "action": "把 v1 未复核结论迁入 v2 并统一标注未核实",
      "description": ""
    },
    {
      "timestamp": "2026-12-14 10:20",
      "target": "E:\\AI-workspace\\调研报告_v2",
      "action": "确立 v2 为唯一主库，迁入 v1 新增的 9 条调研与 8 个博主",
      "description": ""
    },
    {
      "timestamp": "2026-12-08 12:10",
      "target": "数字生命卡兹克《今天，我决定开源「AI Hot」》（抖音图文文章）",
      "action": "add_blogger_and_record",
      "description": "新增博主 b_kazike 并完成文章级拆解：抖音分享码 qRIYrsWuRg53c9 无法直接解析，改用头条同源全文 + InfoQ 技术拆解 + GitHub 仓库交叉核实。核心结论：AIHOT 与我们看板同构（月活百万为自述）但全免费不商业化；开源了采集/评分/聚簇/全部Prompt，唯独未开信源——护城河是信源与行业KnowHow；可借鉴事件热度算法与双次LLM评分。"
    },
    {
      "timestamp": "2026-12-08 10:30",
      "target": "许一百《Ai地推项目流程拆解 陈昌文连麦980的项目》",
      "action": "add_blogger_and_record",
      "description": "新增博主 b_xuyibai 并完成作品级拆解：短链302解析得 aweme_id=7716579409658510010，H5分享页抓章节/互动（赞17评1藏10转1）/发布时间/粉丝438；交叉核查 AI探店报价、本地生活SaaS收费、抖音软件服务费、陈昌文体系价格。结论：L1本地门店内容托管需求被第三方验证，但纯按条代做已卷死，卖课属卖机会红线。"
    },
    {
      "timestamp": "2026-12-03 18:05",
      "target": "蜗牛学长《如何吃上AI饭 保姆级教程》",
      "action": "add_record",
      "description": "新作品入库：CDP 抓流+whisper 逐字稿（127 秒），收藏/点赞 76%，页面标注「内容由AI生成」。原始短链已存于 video.url。"
    },
    {
      "timestamp": "2026-12-03 13:40",
      "target": "同一 aweme_id 7675358206412440436 的两条重复记录",
      "action": "merge_records",
      "description": "删除 rec_claude_001（Claude+TRAE 导入），保留 rec_trae_001（TRAE）作为唯一条目。超有财作品 2026-08-18 这一条视频从此只在看板出现一次。"
    }
  ],
  "dbPath": "blogger.html"
};
