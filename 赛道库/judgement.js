// 判断层数据（L2）：信号池 → 赛道决策表 → 验证日志
// 数据源：E:\AI-workspace\调研报告_v2\_洞察\（本地 md/csv 为源，飞书三表为可编辑副本）
window.WORKBENCH = window.WORKBENCH || {};
window.WORKBENCH.judgement = {
  updated: '2026-12-14',
  week: '2026-W51',
  counts: {
    signals: 47,
    newThisWeek: 12,
    adopted: 9,
    vetoed: 4,
    tracks: 12,
    testing: 2,
    logs: 6
  },
  links: {
    base: 'https://my.feishu.cn/base/EejXbC7NyaGQZis0BzxcmAV1nBg',
    signal: 'https://my.feishu.cn/base/EejXbC7NyaGQZis0BzxcmAV1nBg?table=tblHa6vn7yti0nr0',
    track: 'https://my.feishu.cn/base/EejXbC7NyaGQZis0BzxcmAV1nBg?table=tbllFBkp6u3BBSUB',
    log: 'https://my.feishu.cn/base/EejXbC7NyaGQZis0BzxcmAV1nBg?table=tblHVmOqVBb5SPJ5',
    handbook: 'https://my.feishu.cn/docx/K5OLdDDY7oDf7VxoPO0ceZLPnFd',
    report: 'https://my.feishu.cn/docx/ONTZdzqQJo1AGnxNJMYcNxv1nV6',
    checklist: 'https://my.feishu.cn/docx/QjISdqdrMo6dsrxBMf6c7vLxnFc'
  },
  tracks: [
    { id: 'T1', name: '垂直行业小 B 内容托管', concl: '做（主线）', status: '验证中', price: '试做 1–3k 起（3 条）；月费 3–8k/店', win: '6–12 个月', ev: '章节级+逐字稿级', score: 20 },
    { id: 'T7', name: 'AIGC 合规与标识审计', concl: '做（辅线）', status: '验证中', price: '按条 50–300；月费 2–5k', win: '现在（规则已生效）', ev: '官方原文', score: 22 },
    { id: 'T3', name: 'AI 答案可见度（GEO/AEO）', concl: '做（试验）', status: '排队', price: '单次审计 3k–1 万；月费 2–8k', win: '12 个月', ev: '社区级+媒体原文', score: 21 },
    { id: 'T8', name: '小微「AI 运营外包」', concl: '试', status: '未启动', price: '3–6k/月', win: '6–12 个月', ev: '章节级', score: 19 },
    { id: 'T2', name: '产业带工厂出海「内容+合格询盘」', concl: '试', status: '未启动', price: '5k–2 万/月；合格询盘 300–1500/条', win: '12–18 个月', ev: '转载级', score: 18 },
    { id: 'T10', name: '跨境需求反选与选品情报', concl: '试', status: '未启动', price: '订阅 299–999/月；或并入 T2', win: '6–12 个月', ev: '转载级', score: 18 },
    { id: 'T4', name: '企业 Agent 验收与评测交付', concl: '只观察', status: '未启动', price: '项目 5–30 万；年框 10–50 万', win: '18–24 个月', ev: '论文摘要+媒体原文', score: 16 },
    { id: 'T6', name: '行业私有知识与证据型问答', concl: '只观察', status: '未启动', price: '项目 8–30 万 + 月费 3–8k', win: '12–24 个月', ev: '论文摘要+媒体原文', score: 16 },
    { id: 'T5', name: '代码库 AI 体检与迁移审计', concl: '只观察', status: '未启动', price: '项目 10–50 万', win: '12–18 个月', ev: '论文摘要+媒体原文', score: 13 },
    { id: 'T12', name: '具身智能/机器人/量子/国防', concl: '只观察', status: '未启动', price: '—（只跟踪，不做业务）', win: '—', ev: '论文摘要+媒体原文', score: 9 },
    { id: 'T11', name: 'AI 短剧/漫剧 CPS 分销', concl: '不做', status: '已放弃', price: 'CPS 分佣', win: '—', ev: '页面级', score: 10 },
    { id: 'T9', name: '小游戏/小工具 IAA 与买断', concl: '不做', status: '已放弃', price: '买断 6–68 元；IAA 广告', win: '随时但脆弱', ev: '逐字稿级+页面级', score: 12 }
  ],
  changes: [
    { date: '12-14', text: 'T1 卖点由「AI 生成」改为「真实素材 + AI 提效」；T7 合规标注转为 T1 默认交付（依据 S036）' },
    { date: '12-14', text: 'T9 小游戏 IAA、T11 短剧 CPS 判定不做，只留作流量实验与情报' }
  ]
};
