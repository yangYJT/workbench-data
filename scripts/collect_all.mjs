// 全源采集 + 30 天归档：arXiv 六分类 / GitHub / HN / Show HN / Product Hunt / HuggingFace
// 风投创业：Crunchbase News / TechCrunch Startups / HN 融资关键词
// Skill：anthropics/skills 真实目录 + GitHub 候选发现（垃圾过滤）
// 用法：node collect_all.mjs [天数，默认 7]
// 输出：../周报/YYYYMMDD_全源情报.md、../digest_latest.js、../digest_archive.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', '周报');
const LATEST_JS = path.resolve(__dirname, '..', 'digest_latest.js');
const ARCHIVE_JS = path.resolve(__dirname, '..', 'digest_archive.js');
const UA = 'workbench-intel/1.0';
const IS_WIN = process.platform === 'win32';
// 显式设置 HTTP(S)_PROXY 时全部走 curl 代理（本地）；Actions 境外 runner 不设变量，保持直连。
const PROXY = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || '';
const GH_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

function curlText(url, headers = {}) {
  const bin = IS_WIN ? 'curl.exe' : 'curl';
  const args = ['-sS', '--max-time', '30', '-H', `User-Agent: ${UA}`, '-L'];
  for (const [k, v] of Object.entries(headers)) args.push('-H', `${k}: ${v}`);
  if (PROXY) args.push('-x', PROXY);
  args.push(url);
  return execFileSync(bin, args, { encoding: 'utf8', maxBuffer: 1e8, timeout: 45000 });
}
async function getText(url, headers = {}) {
  // 有代理时跳过 fetch：Node fetch 不读环境代理，会白等 25s 超时再回退
  if (PROXY) return curlText(url, headers);
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, ...headers },
      signal: AbortSignal.timeout(25000),
    });
    if (!res.ok) throw new Error(String(res.status));
    return await res.text();
  } catch { return curlText(url, headers); }
}
async function getJSON(url, headers = {}) {
  return JSON.parse(await getText(url, headers));
}
const strip = (s = '') => s
  .replace(/<!\[CDATA\[|\]\]>/g, '')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/&#8217;/g, "'")
  .replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? strip(m[1]) : '';
};
const parseDate = (s) => { const d = new Date(s); return isNaN(d.getTime()) ? '' : d.toISOString().slice(0, 10); };
const JUNK = /(nsfw|18\+|cheat|hack|crack|usdt|vcc|coregold|free download|portable setup|patches for|wallpaper|trainer|reverse engineer)/i;

const days = Number(process.argv[2] || 7);
const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
const now = new Date();
const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
const today = now.toISOString().slice(0, 10);
const errors = [];
async function safe(name, fn, fallback = []) {
  try { return await fn(); } catch (e) {
    // 错误压缩：去掉 Command failed 前缀与 curl 命令行，只留可读原因，< 120 字符
    let msg = String(e.message || e)
      .replace(/^Command failed:\s*/i, '')
      .replace(/curl(\.exe)?\s[^\n]*/gi, '')
      .replace(/curl:\s*\(\d+\)\s*/gi, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 120);
    errors.push({ name, reason: msg });
    return fallback;
  }
}
// 多源回退 fetch：主域名失败自动换备用
async function firstAvailable(urls, parse) {
  for (const u of urls) {
    try { const j = await getJSON(u); if (j && (Array.isArray(j) ? j.length : Object.keys(j).length)) return j; } catch {}
  }
  throw new Error('所有源均不可用: ' + urls.map(url => url.split('/')[2]).join('/'));
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ============ 1. 论文：arXiv 六分类（串行，避免限流） ============
const ARXIV_CATS = ['cs.AI', 'cs.CL', 'cs.CV', 'cs.LG', 'cs.SE', 'cs.HC'];
async function fetchArxivCat(cat) {
  const url = `http://export.arxiv.org/api/query?search_query=cat:${cat}&sortBy=submittedDate&sortOrder=descending&max_results=10`;
  const xml = await getText(url);
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
    const e = m[1];
    const cats = [...e.matchAll(/<category term="([^"]+)"/g)].map((x) => x[1]);
    const comment = pick(e, 'arxiv:comment');
    const pm = comment.match(/https?:\/\/[^\s,;]+/);
    return {
      title: pick(e, 'title'),
      link: pick(e, 'id'),
      published: pick(e, 'published').slice(0, 10),
      summary: pick(e, 'summary').slice(0, 500),
      cats,
      projectUrl: pm ? pm[0] : '',
      primaryCat: cat,
    };
  }).filter((p) => p.title && p.link);
}
const papersRaw = [];
const papersByCat = {};
for (const cat of ARXIV_CATS) {
  const list = await safe(`arXiv ${cat}`, () => fetchArxivCat(cat));
  papersByCat[cat] = list.length;
  papersRaw.push(...list);
  await sleep(1300);
}
const seenPaper = new Set();
const papers = papersRaw.filter((p) => {
  const k = p.link;
  if (!k || seenPaper.has(k)) return false;
  seenPaper.add(k);
  return true;
});

// ============ 1b. 社区热议论文：HN Algolia（arxiv 链接按分数）三时间窗 ============
// 热度信号选型：S2 被限流(429)、Reddit/PapersWithCode 直连不通，HN Algolia 实测稳定直连。
// 用"社区讨论度"作热度，不编造引用数；每条再批量回填 arXiv 元数据（标题/分类/摘要/项目页）。
function hnHotArxiv(days, topN) {
  const sinceTs = Math.floor((Date.now() - days * 86400000) / 1000);
  return safe(`HN 热议 ${days}d`, async () => {
    const j = await getJSON(`https://hn.algolia.com/api/v1/search?query=arxiv.org&tags=story&numericFilters=created_at_i%3E${sinceTs},points%3E0&hitsPerPage=200`);
    const seen = new Set();
    const out = [];
    for (const h of (j.hits || [])) {
      const url = h.url || '';
      const m = url.match(/arxiv\.org\/abs\/([^\s?#]+)/);
      if (!m) continue;
      const id = m[1].replace(/v\d+$/, '');
      if (seen.has(id)) continue;
      seen.add(id);
      out.push({ arxivId: id, title: h.title || '', link: url, points: h.points || 0, comments: h.num_comments || 0, hnUrl: `https://news.ycombinator.com/item?id=${h.objectID}`, hnDate: (h.created_at || '').slice(0, 10) });
    }
    return out.sort((a, b) => b.points - a.points).slice(0, topN);
  }, []);
}
const [hotMonth, hot3Month, hotYear] = await Promise.all([
  hnHotArxiv(30, 12), hnHotArxiv(90, 15), hnHotArxiv(365, 20),
]);
const hotIds = [...new Set([...hotMonth, ...hot3Month, ...hotYear].map((p) => p.arxivId).filter(Boolean))];
async function fetchArxivMeta(ids) {
  const meta = {};
  for (let i = 0; i < ids.length; i += 40) {
    const chunk = ids.slice(i, i + 40);
    const xml = await safe(`arXiv meta ${i / 40}`, () => getText(`http://export.arxiv.org/api/query?id_list=${chunk.join(',')}&max_results=${chunk.length}`), '');
    if (!xml) continue;
    for (const m of xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
      const e = m[1];
      const idm = (pick(e, 'id') || '').match(/abs\/([^\s?#]+)/);
      const id = idm ? idm[1].replace(/v\d+$/, '') : '';
      if (!id) continue;
      const cats = [...e.matchAll(/<category term="([^"]+)"/g)].map((x) => x[1]);
      const comment = pick(e, 'arxiv:comment');
      const pm = comment.match(/https?:\/\/[^\s,;]+/);
      meta[id] = { title: pick(e, 'title'), published: pick(e, 'published').slice(0, 10), summary: pick(e, 'summary').slice(0, 400), cats, projectUrl: pm ? pm[0] : '' };
    }
    await sleep(1200);
  }
  return meta;
}
const hotMeta = hotIds.length ? await fetchArxivMeta(hotIds) : {};
const withHotMeta = (list) => list.map((p) => {
  const m = hotMeta[p.arxivId] || {};
  return { ...p, title: m.title || p.title, published: m.published || p.hnDate, cats: m.cats || [], summary: m.summary || '', projectUrl: m.projectUrl || '' };
});
const papersHotMonth = withHotMeta(hotMonth);
const papersHot3Month = withHotMeta(hot3Month);
const papersHotYear = withHotMeta(hotYear);

// ============ 2. GitHub 工具 ============
async function githubSearch(q, perPage) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=${perPage}`;
  return (await getJSON(url, GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {})).items || [];
}
const clean = (list) => list.filter((r) => r.description && !JUNK.test(r.description) && !JUNK.test(r.full_name));
const seenRepo = new Set();
const uniqRepo = (list) => clean(list).filter((r) => (seenRepo.has(r.full_name) ? false : (seenRepo.add(r.full_name), true)));
const [newRepos, aiRepos] = await Promise.all([
  safe('GitHub 新项目', () => githubSearch(`created:>${since} stars:>50`, 15)),
  safe('GitHub AI', () => githubSearch(`topic:ai created:>${since} stars:>30`, 10)),
]);
const mainList = uniqRepo(newRepos).slice(0, 10);
const extraAI = uniqRepo(aiRepos).slice(0, 6);

// ============ 3. HN 热榜 / Show HN ============
async function hnList(kind, count) {
  const ids = (await getJSON(`https://hacker-news.firebaseio.com/v0/${kind}.json`)).slice(0, count);
  return (await Promise.all(ids.map((id) => getJSON(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).catch(() => null)))).filter(Boolean);
}
const hnItems = await safe('Hacker News', () => hnList('topstories', 12));
const showItems = await safe('Show HN', () => hnList('showstories', 10));

// ============ 4. 风投创业：Crunchbase / TechCrunch / HN 融资 ============
function parseRss(xml) {
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
    const it = m[1];
    return {
      title: pick(it, 'title'),
      link: strip((it.match(/<link>([\s\S]*?)<\/link>/) || [])[1] || ''),
      date: (() => { const d = (it.match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || ''; return parseDate(d); })(),
      desc: pick(it, 'description').slice(0, 220),
    };
  }).filter((x) => x.title && x.link);
}
const crunchbaseItems = await safe('Crunchbase News', async () => parseRss(await getText('https://news.crunchbase.com/feed/')).slice(0, 8));
const techcrunchItems = await safe('TechCrunch Startups', async () => parseRss(await getText('https://techcrunch.com/category/startups/feed/')).slice(0, 8));
const hnFunding = await safe('HN 融资关键词', async () => {
  const j = await getJSON('https://hn.algolia.com/api/v1/search?query=raised%20funding%20AI&tags=story&hitsPerPage=10');
  return (j.hits || []).map((h) => ({
    title: h.title || '',
    link: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
    date: (h.created_at || '').slice(0, 10),
    desc: '',
    points: h.points || 0,
    source: 'HN',
  })).filter((x) => x.title);
});
const funding = [
  ...crunchbaseItems.map((x) => ({ ...x, source: 'Crunchbase News' })),
  ...techcrunchItems.map((x) => ({ ...x, source: 'TechCrunch Startups' })),
  ...hnFunding.map((x) => ({ ...x, source: 'Hacker News' })),
];

// ============ 5. Product Hunt ============
const phItems = await safe('Product Hunt', async () => {
  const xml = await getText('https://www.producthunt.com/feed');
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
    const e = m[1];
    const link = (e.match(/<link[^>]*href="([^"]+)"/) || [])[1] || pick(e, 'id');
    return { title: pick(e, 'title'), link, published: pick(e, 'published').slice(0, 10), desc: pick(e, 'content').slice(0, 220) };
  }).filter((p) => p.title).slice(0, 10);
});

// ============ 6. Hugging Face（直连可能超时，优雅降级） ============
const hfItems = await safe('Hugging Face', async () => {
  const j = await firstAvailable([
    'https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=8',
    'https://hf-mirror.com/api/models?sort=trendingScore&direction=-1&limit=8',
  ]);
  return j.map((m) => ({ id: m.id, url: `https://huggingface.co/${m.id}`, likes: m.likes || 0, downloads: m.downloads || 0 }));
});

// ============ 7. Skill：anthropics/skills 真实目录 ============
const skillsReal = await safe('anthropics/skills', async () => {
  const j = await getJSON('https://api.github.com/repos/anthropics/skills/contents/skills', GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {});
  return j.filter((x) => x.type === 'dir').map((x) => ({
    name: x.name,
    url: `https://github.com/anthropics/skills/tree/main/skills/${x.name}`,
  }));
});

// ============ 8. Skill 候选发现（垃圾过滤，只进候选池） ============
const seenSkill = new Set();
let skillCandidates = await safe('Skill 候选发现', async () => {
  const qs = ['topic:claude-skills', 'topic:agent-skills', 'topic:mcp-server', 'topic:claude-code-skills', 'awesome claude skills'];
  const all = [];
  for (const q of qs) {
    const items = await githubSearch(q, 10).catch(() => []);
    all.push(...items);
    await sleep(600);
  }
  return all
    .filter((r) => r.description && !JUNK.test(r.description) && !JUNK.test(r.full_name))
    .filter((r) => r.stargazers_count >= 200 && r.stargazers_count <= 80000) // 剔除刷星异常仓库
    .filter((r) => (seenSkill.has(r.full_name) ? false : (seenSkill.add(r.full_name), true)))
    .slice(0, 25)
    .map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120), updated: (r.pushed_at || '').slice(0, 10) }));
});

// ============ 8b. Skill 合集挖掘 + 分类（进一步挖深，不止列仓库名） ============
const SKILL_CATS = {
  dev: '编程开发', research: '研究分析', design: '设计创意', writing: '写作内容',
  data: '数据处理', automation: '自动化', business: '商业变现', general: '通用其他',
};
function inferSkillCategory(name, desc, repo, heading) {
  const s = `${name} ${desc} ${repo} ${heading || ''}`.toLowerCase();
  if (/design|artistic|clay|brutal|bento|figma|art direction|视觉|设计|\bui\b|\bux\b/.test(s)) return 'design';
  if (/research|paper|arxiv|academic|literature|综述|研究|论文/.test(s)) return 'research';
  if (/write|writing|content|blog|copywr|文案|写作|内容/.test(s)) return 'writing';
  if (/\bdata\b|sql|analytics|chart|excel|csv|数据|分析/.test(s)) return 'data';
  if (/test|debug|refactor|typescript|\bpython\b|\bjava\b|\brust\b|dotnet|\.net|coding|代码|编程/.test(s)) return 'dev';
  if (/deploy|\bops\b|automate|workflow|cron|运维|自动化/.test(s)) return 'automation';
  if (/market|seo|sale|money|business|变现|营销|商业/.test(s)) return 'business';
  return 'general';
}
// 行业维度（与功能分类正交）：按应用领域打标，未命中为 general（前端不显示通用行业标签）
const SKILL_INDUSTRIES = {
  ecommerce: '电商零售', finance: '金融财务', medical: '医疗健康', education: '教育培训',
  legal: '法律合规', game: '游戏娱乐', media: '媒体影音', hr: '人力资源', general: '通用',
};
function inferSkillIndustry(name, desc, repo, heading) {
  const s = `${name} ${desc} ${repo} ${heading || ''}`.toLowerCase();
  if (/e-?commerce|shopify|amazon|etsy|storefront|\bcart\b|电商|订单|商品/.test(s)) return 'ecommerce';
  if (/financ|banking|trading|\bstock\b|crypto|blockchain|payment|invoice|accounting|bookkeep|\btax\b|金融|财务|支付|发票/.test(s)) return 'finance';
  if (/medical|health ?care|clinic|patient|hipaa|pharma|dental|医疗|健康|病历/.test(s)) return 'medical';
  if (/education|\bedu\b|school|student|teacher|course|tutor|quiz|\bexam\b|课程|教学|教育/.test(s)) return 'education';
  if (/legal|\blaw\b|contract|attorney|compliance|gdpr|法律|合同|合规/.test(s)) return 'legal';
  if (/\bgame\b|gaming|unity|unreal|godot|游戏/.test(s)) return 'game';
  if (/video|audio|music|podcast|\bfilm\b|movie|streaming|视频|音频|音乐|播客/.test(s)) return 'media';
  if (/recruit|hiring|\bresume\b|interview|onboarding|payroll|\bhr\b|招聘|简历|面试/.test(s)) return 'hr';
  return 'general';
}
// 有 skills/ 子目录的合集仓库：枚举每个子目录 = 一个独立技能
const SKILL_DIR_COLLECTIONS = [
  { repo: 'anthropics/skills', path: 'skills' },
  { repo: 'bergside/awesome-design-skills', path: 'skills' },
  { repo: 'Leonxlnx/taste-skill', path: 'skills' },
];
async function fetchSkillDirs(repo, subpath) {
  return safe(`skills dir ${repo}`, async () => {
    const j = await getJSON(`https://api.github.com/repos/${repo}/contents/${subpath}`, GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {});
    return (j || []).filter((x) => x.type === 'dir' && !x.name.startsWith('.')).map((x) => ({
      name: x.name, url: `https://github.com/${repo}/tree/main/${subpath}/${x.name}`, repo, source: 'collection',
    }));
  }, []);
}
// awesome 列表仓库：README 按 ## / ### 分类，解析其中的 github 链接 = 技能条目
const AWESOME_READMES = ['VoltAgent/awesome-agent-skills', 'ComposioHQ/awesome-claude-skills', 'sickn33/agentic-awesome-skills'];
function parseAwesomeReadme(md, repo) {
  const lines = md.split(/\r?\n/);
  const out = [];
  let l2 = '', l3 = '';
  const skipSec = /sponsor|security notice|contributing|license|thanks|quality standard|table of contents/i;
  for (const line of lines) {
    const h2 = line.match(/^##\s+(.*)$/);
    if (h2) { l2 = h2[1].replace(/[#*]/g, '').trim(); l3 = ''; continue; }
    const h3 = line.match(/^###\s+(.*)$/);
    if (h3) { l3 = h3[1].replace(/[#*]/g, '').trim(); continue; }
    if (skipSec.test(l2)) continue;
    const m = line.match(/^\s*[-*]\s+\[([^\]]+)\]\((https?:\/\/[^)]+)\)/);
    if (!m) continue;
    const url = m[2].trim();
    if (!/github\.com/i.test(url)) continue;
    out.push({ name: m[1].trim(), url, repo, source: 'awesome', heading: [l2, l3].filter(Boolean).join(' / ') });
    if (out.length >= 60) break;
  }
  return out;
}
async function fetchAwesome(repo) {
  return safe(`awesome readme ${repo}`, async () => {
    const j = await getJSON(`https://api.github.com/repos/${repo}/readme`, GH_TOKEN ? { Authorization: `Bearer ${GH_TOKEN}` } : {});
    const md = Buffer.from(j.content, 'base64').toString('utf8');
    return parseAwesomeReadme(md, repo);
  }, []);
}
const [dirResults, awesomeResults] = await Promise.all([
  Promise.all(SKILL_DIR_COLLECTIONS.map((c) => fetchSkillDirs(c.repo, c.path))),
  Promise.all(AWESOME_READMES.map(fetchAwesome)),
]);
const skillsRawAll = [
  ...dirResults.flat(),
  ...awesomeResults.flat(),
  ...skillCandidates.map((c) => ({ name: c.name, url: c.url, repo: c.name, source: 'candidate', stars: c.stars, desc: c.desc })),
];
const seenSkillAll = new Set();
let skillsAll = skillsRawAll.filter((s) => {
  if (!s.name) return false;
  const k = s.name.toLowerCase();
  if (seenSkillAll.has(k)) return false;
  seenSkillAll.add(k);
  return true;
}).slice(0, 220).map((s) => {
  const cat = inferSkillCategory(s.name, s.desc || '', s.repo || '', s.heading || '');
  const ind = inferSkillIndustry(s.name, s.desc || '', s.repo || '', s.heading || '');
  return { name: s.name, url: s.url, repo: s.repo || '', category: cat, categoryName: SKILL_CATS[cat], industry: ind, industryName: SKILL_INDUSTRIES[ind], source: s.source || '', stars: s.stars, desc: (s.desc || '').slice(0, 120) };
});
// GitHub 网络抖动兜底：合集全取不到时继承上一份 digest 的技能数据（真实历史抓取，非编造），避免看板被清空
if (!skillsAll.length) {
  try {
    const prevW = {};
    new Function('window', fs.readFileSync(LATEST_JS, 'utf8'))(prevW);
    const pd = (prevW.WORKBENCH && prevW.WORKBENCH.digest) || {};
    skillsAll = (pd.skillsAll || []).map((s) => {
      if (s.industry) return s;
      const ind = inferSkillIndustry(s.name, s.desc || '', s.repo || '', '');
      return { ...s, industry: ind, industryName: SKILL_INDUSTRIES[ind] };
    });
    skillCandidates = pd.skillCandidates || [];
    if (skillsAll.length) console.log(`GitHub 合集本次未取到，沿用上一期技能数据 ${skillsAll.length} 个`);
  } catch {}
}
const skillCountsByCat = {};
for (const s of skillsAll) skillCountsByCat[s.category] = (skillCountsByCat[s.category] || 0) + 1;
const skillCountsByIndustry = {};
for (const s of skillsAll) skillCountsByIndustry[s.industry] = (skillCountsByIndustry[s.industry] || 0) + 1;

// ============ 9. 30 天归档合并 ============
function loadArchive() {
  try {
    const s = fs.readFileSync(ARCHIVE_JS, 'utf8');
    const m = s.match(/window\.WORKBENCH\.digestArchive\s*=\s*(\{[\s\S]*\});\s*$/);
    const obj = m ? JSON.parse(m[1]) : {};
    return { papers: obj.papers || [], skills: obj.skills || [], funding: obj.funding || [], hotHistory: obj.hotHistory || {}, eventHistory: obj.eventHistory || {} };
  } catch { return { papers: [], skills: [], funding: [], hotHistory: {}, eventHistory: {} }; }
}
function mergeKeep(arr, incoming, keyFn) {
  const map = new Map();
  for (const it of arr || []) map.set(keyFn(it), it);
  for (const it of incoming) {
    const k = keyFn(it);
    if (!k) continue;
    if (map.has(k)) {
      const old = map.get(k);
      old.lastSeen = today;
      if (it.stars != null) old.stars = it.stars;
      if (it.starDelta != null) old.starDelta = it.starDelta;
      if (it.category) { old.category = it.category; old.categoryName = it.categoryName; if (it.repo) old.repo = it.repo; }
      if (it.industry) { old.industry = it.industry; old.industryName = it.industryName; }
      if (it.summaryZh && !old.summaryZh) old.summaryZh = it.summaryZh;
    } else {
      map.set(k, { ...it, firstSeen: today, lastSeen: today });
    }
  }
  const cutoff = new Date(Date.now() - 30 * 86400000).toISOString().slice(0, 10);
  return [...map.values()].filter((x) => (x.lastSeen || x.firstSeen || today) >= cutoff);
}
const prev = loadArchive();
const mergedPapers = mergeKeep(prev.papers, papers.map((p) => ({
  title: p.title, link: p.link, published: p.published,
  summary: p.summary.slice(0, 400), cats: p.cats, projectUrl: p.projectUrl, primaryCat: p.primaryCat,
})), (p) => p.link);
const mergedSkills = mergeKeep(prev.skills, skillsAll.map((s) => ({ name: s.name, url: s.url, category: s.category, categoryName: s.categoryName, industry: s.industry, industryName: s.industryName, repo: s.repo })), (s) => s.name);
// 归档老条目补齐行业字段
for (const s of mergedSkills) {
  if (!s.industry) { const ind = inferSkillIndustry(s.name, s.desc || '', s.repo || '', ''); s.industry = ind; s.industryName = SKILL_INDUSTRIES[ind]; }
}
const mergedFunding = mergeKeep(prev.funding, funding.map((f) => ({
  title: f.title, link: f.link, date: f.date, desc: f.desc || '', source: f.source,
})), (f) => f.link);

// ============ 9.5 热议 HN 分数历史（供前端算「日增 +N」） ============
// 结构：{ [arxivId|link]: [{ d: 'YYYY-MM-DD', p: points }, ...] }，只保留最近 14 天
const HISTORY_DAYS = 14;
const histCutoff = new Date(Date.now() - HISTORY_DAYS * 86400000).toISOString().slice(0, 10);
const hotHistory = {};
for (const [k, arr] of Object.entries(prev.hotHistory || {})) {
  const keep = (Array.isArray(arr) ? arr : []).filter((x) => x && x.d >= histCutoff);
  if (keep.length) hotHistory[k] = keep;
}
// 当日热议去重：同一 arXiv 论文可能被多个 HN 帖子提到，取最高分
const hotNow = new Map();
for (const p of [...papersHotYear, ...papersHot3Month, ...papersHotMonth]) {
  const k = p.arxivId || p.link;
  if (!k) continue;
  const cur = hotNow.get(k);
  if (!cur || (p.points || 0) > (cur.points || 0)) hotNow.set(k, p);
}
for (const [k, p] of hotNow) {
  const arr = hotHistory[k] || [];
  const snap = arr.find((x) => x.d === today);
  const val = p.points || 0;
  if (snap) snap.p = Math.max(snap.p, val);
  else arr.push({ d: today, p: val });
  arr.sort((a, b) => (a.d < b.d ? -1 : 1));
  hotHistory[k] = arr;
}
// 给每条热议加「较上次快照」的日增
function withHotDelta(list) {
  return (list || []).map((p) => {
    const k = p.arxivId || p.link;
    const arr = hotHistory[k] || [];
    const prevSnap = arr.filter((x) => x.d < today).pop();
    return {
      ...p,
      pointsPrev: prevSnap ? prevSnap.p : null,
      pointsDelta: prevSnap ? (p.points || 0) - prevSnap.p : null,
    };
  });
}
const hotMonthOut = withHotDelta(papersHotMonth);
const hot3Out = withHotDelta(papersHot3Month);
const hotYearOut = withHotDelta(papersHotYear);

// ============ 9.6 热点事件：事件 × 独立来源数 + 24h 半衰 + 与 6h 前对比 ============
// 热度不按文章条数，而按「同一件事被多少个独立来源提到」。单条按 0.5^(小时/24) 衰减。
// 聚类用标题词重合（英文词 + 中文二元组），同一来源在同一事件里只算一次。
const SRC_WEIGHT = {
  'Hacker News': 1.2, 'Show HN': 1.1, 'TechCrunch Startups': 1.0, 'Crunchbase News': 1.0,
  'Product Hunt': 1.0, 'arXiv': 1.0, 'Hugging Face': 0.8, 'GitHub': 0.8,
};
const STOPWORDS = new Set(['the', 'and', 'for', 'with', 'from', 'that', 'this', 'you', 'your', 'are', 'was', 'were',
  'have', 'has', 'had', 'will', 'can', 'not', 'but', 'its', 'how', 'why', 'what', 'when', 'who', 'new', 'now',
  'out', 'get', 'gets', 'into', 'over', 'after', 'before', 'about', 'more', 'most', 'just', 'than', 'then',
  'they', 'their', 'them', 'our', 'all', 'any', 'one', 'two', 'use', 'using', 'via', 'app', 'apps']);
function eventTokens(s) {
  const raw = String(s || '').toLowerCase().match(/[a-z0-9]{3,}|[\u4e00-\u9fa5]{2,}/g) || [];
  const out = [];
  for (const w of raw) {
    if (/^[a-z0-9]+$/.test(w)) { if (!STOPWORDS.has(w)) out.push(w); }
    else { for (let i = 0; i < w.length - 1; i++) out.push(w.slice(i, i + 2)); }
  }
  return out;
}
const hostOf = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
const eventItems = [];
function pushEventItem(source, title, url, score, comments, ts) {
  if (!title) return;
  eventItems.push({ source, title: String(title).slice(0, 200), url: url || '', score: Number(score) || 0, comments: Number(comments) || 0, ts: ts || '', host: hostOf(url) });
}
for (const it of hnItems) pushEventItem('Hacker News', it.title, it.url || `https://news.ycombinator.com/item?id=${it.id}`, it.score, it.descendants, it.time ? new Date(it.time * 1000).toISOString() : '');
for (const it of showItems) pushEventItem('Show HN', it.title, it.url || `https://news.ycombinator.com/item?id=${it.id}`, it.score, it.descendants, it.time ? new Date(it.time * 1000).toISOString() : '');
for (const it of phItems) pushEventItem('Product Hunt', it.title, it.link, 0, 0, it.published || '');
for (const it of funding) pushEventItem(it.source || 'Funding', it.title, it.link, it.points || 0, 0, it.date || '');
for (const it of hfItems) pushEventItem('Hugging Face', it.id, it.url, it.likes, 0, '');
for (const r of [...mainList, ...extraAI]) pushEventItem('GitHub', r.full_name, r.html_url, r.stargazers_count, 0, r.created_at || '');
for (const p of papersHotMonth) pushEventItem('arXiv', p.title, p.link, p.points, p.comments, p.hnDate || p.published || '');
const evClusters = [];
for (const it of eventItems) {
  const toks = eventTokens(it.title);
  if (!toks.length) continue;
  let hit = null;
  for (const c of evClusters) {
    const shared = toks.filter((t) => c.repSet.has(t)).length;
    const minLen = Math.min(toks.length, c.rep.length);
    if (shared >= 2 && shared / Math.max(1, minLen) >= 0.5) { hit = c; break; }
    if (shared >= 1 && it.host && c.hosts.has(it.host) && minLen <= 4) { hit = c; break; }
  }
  if (hit) {
    const same = hit.items.find((x) => x.source === it.source);
    if (same) { if (it.score > same.score) Object.assign(same, it); continue; }
    hit.items.push(it);
    if (it.host) hit.hosts.add(it.host);
  } else {
    evClusters.push({ items: [it], rep: toks, repSet: new Set(toks), hosts: new Set(it.host ? [it.host] : []) });
  }
}
const decayOf = (ts) => {
  const h = ts ? (Date.now() - new Date(ts).getTime()) / 3600000 : NaN;
  return isFinite(h) ? Math.pow(0.5, Math.max(0, h) / 24) : 0.5;
};
// 互动量因子：同一来源内也要能区分 200 分和 1 分；封顶 5 倍防止 GitHub star 淹没一切
const engagementOf = (it) => Math.min(5, 1 + Math.log10(1 + Math.max(0, it.score) + 2 * Math.max(0, it.comments)));
function eventId(keys) {
  let h = 5381;
  for (const k of keys) for (let i = 0; i < k.length; i++) h = ((h << 5) + h + k.charCodeAt(i)) | 0;
  return 'ev' + Math.abs(h).toString(36);
}
const eventOut = evClusters.map((c) => {
  const freq = new Map();
  for (const it of c.items) for (const t of new Set(eventTokens(it.title))) freq.set(t, (freq.get(t) || 0) + 1);
  const keys = [...freq.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1)).slice(0, 4).map((x) => x[0]);
  let heat = 0;
  for (const it of c.items) heat += (SRC_WEIGHT[it.source] || 0.8) * decayOf(it.ts) * engagementOf(it);
  const sources = c.items
    .map((it) => ({ n: it.source, u: it.url, s: it.score, c: it.comments, t: it.ts }))
    .sort((a, b) => (SRC_WEIGHT[b.n] || 0) - (SRC_WEIGHT[a.n] || 0) || b.s - a.s);
  const lead = sources[0] || { u: '' };
  return {
    id: eventId(keys), title: c.items.slice().sort((a, b) => (SRC_WEIGHT[b.source] || 0) - (SRC_WEIGHT[a.source] || 0) || b.score - a.score)[0].title,
    heat: Math.round(heat * 10) / 10, nSources: sources.length, nItems: c.items.length,
    sources, leadUrl: lead.u,
  };
}).sort((a, b) => b.heat - a.heat);
// 事件热度历史：{ id: [{t: ISO, h: heat, n: 源数}] }，保留 7 天，用于「较 6h 前」涨跌
const EVENT_HISTORY_DAYS = 7;
const evHistCut = new Date(Date.now() - EVENT_HISTORY_DAYS * 86400000).toISOString();
const eventHistory = {};
for (const [k, arr] of Object.entries(prev.eventHistory || {})) {
  const keep = (Array.isArray(arr) ? arr : []).filter((x) => x && x.t >= evHistCut).slice(-40);
  if (keep.length) eventHistory[k] = keep;
}
const nowIso = now.toISOString();
for (const e of eventOut) {
  const arr = eventHistory[e.id] || [];
  const older = arr.filter((x) => (new Date(nowIso).getTime() - new Date(x.t).getTime()) >= 6 * 3600000);
  const last = older[older.length - 1];
  e.delta = last ? Math.round((e.heat - last.h) * 10) / 10 : null;
  e.isNew = arr.length === 0;
  arr.push({ t: nowIso, h: e.heat, n: e.nSources });
  eventHistory[e.id] = arr.slice(-40);
}
const eventsOut = eventOut.slice(0, 40);

// ============ 10. 输出周报 Markdown ============
const L = [];
L.push(`# 全源情报 · ${stamp}`, '');
L.push(`> 抓取时间：${now.toLocaleString('zh-CN')} · 范围：最近 ${days} 天 · 直连模式`, '');
L.push(`## 一、论文（arXiv 六分类：${ARXIV_CATS.join(' / ')}）`, '');
L.push(`分类命中：${Object.entries(papersByCat).map(([k, v]) => `${k}(${v})`).join(' · ')}`, '');
for (const p of papers) L.push(`- [${p.title}](${p.link}) · ${p.published} · ${p.cats.join(',')}${p.projectUrl ? ` · [项目页](${p.projectUrl})` : ''}`, `  - 摘要：${p.summary.slice(0, 240)}${p.summary.length > 240 ? '…' : ''}`);
if (!papers.length) L.push('- 本次未取到');
L.push('');
L.push('## 一补、社区热议论文（HN 讨论度 · 不编造引用数）', '');
const hotBlock = (title, list) => {
  L.push(`### ${title}（${list.length}）`);
  for (const p of list) L.push(`- [${p.title}](${p.link}) · ${p.published} · 🔥${p.points}pt ${p.comments}💬 · ${(p.cats || []).join(',')}${p.projectUrl ? ` · [项目页](${p.projectUrl})` : ''}`);
  if (!list.length) L.push('- 本次未取到');
  L.push('');
};
hotBlock('今年最火', papersHotYear);
hotBlock('近 3 个月热议', papersHot3Month);
hotBlock('近 1 个月热议', papersHotMonth);
L.push('## 二、风投 / 创业思路', '');
L.push('### Crunchbase News');
for (const f of crunchbaseItems) L.push(`- [${f.title}](${f.link}) · ${f.date}`);
if (!crunchbaseItems.length) L.push('- 本次未取到');
L.push('', '### TechCrunch Startups');
for (const f of techcrunchItems) L.push(`- [${f.title}](${f.link}) · ${f.date}`);
if (!techcrunchItems.length) L.push('- 本次未取到');
L.push('', '### HN 融资关键词');
for (const f of hnFunding) L.push(`- [${f.title}](${f.link}) · ${f.date} · ${f.points} 分`);
if (!hnFunding.length) L.push('- 本次未取到');
L.push('');
L.push('## 三、创业想法（Product Hunt / Show HN）', '');
L.push('### Product Hunt 新品');
for (const p of phItems) L.push(`- [${p.title}](${p.link}) · ${p.published}${p.desc ? ` — ${p.desc.slice(0, 120)}` : ''}`);
if (!phItems.length) L.push('- 本次未取到');
L.push('', '### Show HN');
for (const s of showItems) L.push(`- [${s.title}](${s.url || `https://news.ycombinator.com/item?id=${s.id}`}) · ${s.score} 分 · ${s.descendants || 0} 评论`);
if (!showItems.length) L.push('- 本次未取到');
L.push('');
L.push('## 四、科技新闻 / 讨论（Hacker News）', '');
for (const it of hnItems) L.push(`- [${it.title}](${it.url || `https://news.ycombinator.com/item?id=${it.id}`}) · ${it.score} 分 · ${it.descendants || 0} 评论`);
if (!hnItems.length) L.push('- 本次未取到');
L.push('');
L.push('## 五、Skill', '');
L.push(`### anthropics/skills 真实目录（${skillsReal.length}）`);
for (const s of skillsReal) L.push(`- [${s.name}](${s.url})`);
if (!skillsReal.length) L.push('- 本次未取到');
L.push('', `### GitHub 候选发现（${skillCandidates.length}，需人工确认）`);
for (const s of skillCandidates) L.push(`- [${s.name}](${s.url}) ★${s.stars} — ${s.desc}`);
L.push('', `### 全部技能（按分类 · 共 ${skillsAll.length}，去重后）`, '');
for (const cat of Object.keys(SKILL_CATS)) {
  const list = skillsAll.filter((s) => s.category === cat);
  if (!list.length) continue;
  L.push(`**${SKILL_CATS[cat]}（${list.length}）**`);
  for (const s of list.slice(0, 40)) L.push(`- [${s.name}](${s.url})${s.stars ? ` ★${s.stars}` : ''}${s.repo && s.repo !== s.name ? ` · ${s.repo}` : ''}`);
  if (list.length > 40) L.push(`  - …另有 ${list.length - 40} 个，详见看板`);
  L.push('');
}
L.push('## 六、模型（Hugging Face Trending）');
for (const m of hfItems) L.push(`- [${m.id}](${m.url}) · ${m.likes} 赞 · ${m.downloads} 下载`);
if (!hfItems.length) L.push('- 本次未取到（直连超时，需代理）');
L.push('');
L.push('## 七、工具（GitHub 新项目）');
L.push('| Star | 仓库 | 说明 |', '|---|---|---|');
for (const r of mainList) L.push(`| ${r.stargazers_count} | [${r.full_name}](${r.html_url}) | ${(r.description || '').replace(/\|/g, '/').slice(0, 110)} |`);
L.push('');
L.push('## 本次失败源');
if (errors.length) { for (const e of errors) L.push('- **' + (e.name || e) + '**：' + (e.reason || '')); } else { L.push('- 无'); }

fs.mkdirSync(OUT_DIR, { recursive: true });
const outFile = path.join(OUT_DIR, `${stamp}_全源情报.md`);
fs.writeFileSync(outFile, L.join('\n'), 'utf8');

// ============ 11. 输出 digest_latest.js ============
const payload = {
  date: stamp,
  generatedAt: now.toISOString(),
  papers,
  papersByCat,
  papersHotMonth: hotMonthOut,
  papersHot3Month: hot3Out,
  papersHotYear: hotYearOut,
  events: eventsOut,
  funding,
  ph: phItems,
  showhn: showItems.map((s) => ({ title: s.title, url: s.url || `https://news.ycombinator.com/item?id=${s.id}`, score: s.score, comments: s.descendants || 0 })),
  hn: hnItems.map((it) => ({ title: it.title, url: it.url || `https://news.ycombinator.com/item?id=${it.id}`, score: it.score, comments: it.descendants || 0 })),
  hf: hfItems,
  github: mainList.map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120) })),
  ai: extraAI.map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120) })),
  skillsReal,
  skillCandidates,
  skillsAll,
  skillCountsByCat,
  skillCountsByIndustry,
  errors,
};
fs.writeFileSync(LATEST_JS, `window.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.digest = ${JSON.stringify(payload)};\n`, 'utf8');

// ============ 12. 输出 digest_archive.js（30 天） ============
const archivePayload = { updated: today, papers: mergedPapers, skills: mergedSkills, funding: mergedFunding, hotHistory, eventHistory };
fs.writeFileSync(ARCHIVE_JS, `window.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.digestArchive = ${JSON.stringify(archivePayload)};\n`, 'utf8');
const archiveKB = (fs.statSync(ARCHIVE_JS).size / 1024).toFixed(1);

const digestKB = (fs.statSync(LATEST_JS).size / 1024).toFixed(1);
console.log(`已生成：${outFile}`);
console.log(`论文最新 ${papers.length}（分类 ${JSON.stringify(papersByCat)}）· 热议 年${papersHotYear.length}/3月${papersHot3Month.length}/月${papersHotMonth.length} · 风投 ${funding.length} · PH ${phItems.length} · ShowHN ${showItems.length} · HN ${hnItems.length} · HF ${hfItems.length} · GitHub ${mainList.length}+${extraAI.length}`);
console.log(`Skill：官方 ${skillsReal.length} · 候选 ${skillCandidates.length} · 合集挖掘+分类共 ${skillsAll.length}（${JSON.stringify(skillCountsByCat)}）`);
console.log(`Skill 行业分布：${JSON.stringify(skillCountsByIndustry)}`);
console.log(`归档：论文 ${mergedPapers.length} / skill ${mergedSkills.length} / 风投 ${mergedFunding.length} · ${archiveKB}KB · digest ${digestKB}KB`);
if (errors.length) console.log('失败源：' + errors.map(e => (e.name || e) + ': ' + (e.reason || '')).join('；'));
