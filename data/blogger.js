window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.blogger = {
  "updated": "2026-12-08",
  "counts": {
    "bloggers": 51,
    "records": 42,
    "changelog": 50,
    "byTrack": {
      "unclassified": 6,
      "digital-goods": 4,
      "knowledge": 7,
      "dev-product": 19,
      "short-video": 12,
      "virtual-human": 2,
      "ai-local-biz": 1
    }
  },
  "recent": [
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
    },
    {
      "timestamp": "2026-12-03 13:10",
      "target": "第 1 批 24 条记录（23 个视频）",
      "action": "update_records",
      "description": "全量下载原视频并用 whisper 转写，23 份报告从「章节摘要级」升级为「逐字稿级」；同步修正看板 keyPoints/insights 与证据出处。2 条无口播作品（暗线情报、约在北方吧）如实标注，不做内容推断。"
    },
    {
      "timestamp": "2026-12-02 23:59",
      "target": "面壁者·思维实战 / 20261130_打赢了也算败仗",
      "action": "重新调研面壁者·思维实战（短链解析成功，H5分享页取到全文）",
      "description": ""
    },
    {
      "timestamp": "2026-12-02 23:59",
      "target": "rec_jiaowomiren_001 / rec_aimaidong_001 / rec_yexiaoshu_001",
      "action": "抽样核验：报告内容 vs 原视频内容",
      "description": ""
    }
  ],
  "dbPath": "blogger.html"
};
