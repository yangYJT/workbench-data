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
// 直连优先：仅当显式设置了 HTTP_PROXY 才走代理（当前环境代理不可用，直连反而通）
const PROXY = process.env.HTTP_PROXY || '';
const GH_TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';

function curlText(url) {
  const bin = IS_WIN ? 'curl.exe' : 'curl';
  const args = ['-sS', '--max-time', '30', '-H', `User-Agent: ${UA}`, '-L'];
  if (PROXY) args.push('-x', PROXY);
  args.push(url);
  return execFileSync(bin, args, { encoding: 'utf8', maxBuffer: 1e8, timeout: 45000 });
}
async function getText(url, headers = {}) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': UA, ...headers },
      signal: AbortSignal.timeout(25000),
    });
    if (!res.ok) throw new Error(String(res.status));
    return await res.text();
  } catch { return curlText(url); }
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
  try { return await fn(); } catch (e) { errors.push(`${name}: ${e.message}`); return fallback; }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// ============ 1. 论文：arXiv 六分类（串行，避免限流） ============
const ARXIV_CATS = ['cs.AI', 'cs.CL', 'cs.CV', 'cs.LG', 'cs.SE', 'cs.HC'];
async function fetchArxivCat(cat) {
  const url = `http://export.arxiv.org/api/query?search_query=cat:${cat}&sortBy=submittedDate&sortOrder=descending&max_results=6`;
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
      summary: pick(e, 'summary').slice(0, 700),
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
  const j = await getJSON('https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=8');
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
const skillCandidates = await safe('Skill 候选发现', async () => {
  const qs = ['topic:claude-skills', 'topic:agent-skills', 'topic:mcp-server'];
  const all = [];
  for (const q of qs) {
    const items = await githubSearch(q, 10).catch(() => []);
    all.push(...items);
    await sleep(600);
  }
  return all
    .filter((r) => r.description && !JUNK.test(r.description) && !JUNK.test(r.full_name))
    .filter((r) => r.stargazers_count >= 200 && r.stargazers_count <= 80000) // 剔除 100 名开外的刷星异常仓库
    .filter((r) => (seenSkill.has(r.full_name) ? false : (seenSkill.add(r.full_name), true)))
    .slice(0, 20)
    .map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120), updated: (r.pushed_at || '').slice(0, 10) }));
});

// ============ 9. 30 天归档合并 ============
function loadArchive() {
  try {
    const s = fs.readFileSync(ARCHIVE_JS, 'utf8');
    const m = s.match(/window\.WORKBENCH\.digestArchive\s*=\s*(\{[\s\S]*\});\s*$/);
    const obj = m ? JSON.parse(m[1]) : {};
    return { papers: obj.papers || [], skills: obj.skills || [], funding: obj.funding || [] };
  } catch { return { papers: [], skills: [], funding: [] }; }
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
const mergedSkills = mergeKeep(prev.skills, skillsReal.map((s) => ({ name: s.name, url: s.url })), (s) => s.name);
const mergedFunding = mergeKeep(prev.funding, funding.map((f) => ({
  title: f.title, link: f.link, date: f.date, desc: f.desc || '', source: f.source,
})), (f) => f.link);

// ============ 10. 输出周报 Markdown ============
const L = [];
L.push(`# 全源情报 · ${stamp}`, '');
L.push(`> 抓取时间：${now.toLocaleString('zh-CN')} · 范围：最近 ${days} 天 · 直连模式`, '');
L.push(`## 一、论文（arXiv 六分类：${ARXIV_CATS.join(' / ')}）`, '');
L.push(`分类命中：${Object.entries(papersByCat).map(([k, v]) => `${k}(${v})`).join(' · ')}`, '');
for (const p of papers) L.push(`- [${p.title}](${p.link}) · ${p.published} · ${p.cats.join(',')}${p.projectUrl ? ` · [项目页](${p.projectUrl})` : ''}`, `  - 摘要：${p.summary.slice(0, 240)}${p.summary.length > 240 ? '…' : ''}`);
if (!papers.length) L.push('- 本次未取到');
L.push('');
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
L.push('');
L.push('## 六、模型（Hugging Face Trending）');
for (const m of hfItems) L.push(`- [${m.id}](${m.url}) · ${m.likes} 赞 · ${m.downloads} 下载`);
if (!hfItems.length) L.push('- 本次未取到（直连超时，需代理）');
L.push('');
L.push('## 七、工具（GitHub 新项目）');
L.push('| Star | 仓库 | 说明 |', '|---|---|---|');
for (const r of mainList) L.push(`| ${r.stargazers_count} | [${r.full_name}](${r.html_url}) | ${(r.description || '').replace(/\|/g, '/').slice(0, 110)} |`);
L.push('');
L.push('## 本次失败源');
if (errors.length) for (const e of errors) L.push(`- ${e}`); else L.push('- 无');

fs.mkdirSync(OUT_DIR, { recursive: true });
const outFile = path.join(OUT_DIR, `${stamp}_全源情报.md`);
fs.writeFileSync(outFile, L.join('\n'), 'utf8');

// ============ 11. 输出 digest_latest.js ============
const payload = {
  date: stamp,
  generatedAt: now.toISOString(),
  papers,
  papersByCat,
  funding,
  ph: phItems,
  showhn: showItems.map((s) => ({ title: s.title, url: s.url || `https://news.ycombinator.com/item?id=${s.id}`, score: s.score, comments: s.descendants || 0 })),
  hn: hnItems.map((it) => ({ title: it.title, url: it.url || `https://news.ycombinator.com/item?id=${it.id}`, score: it.score, comments: it.descendants || 0 })),
  hf: hfItems,
  github: mainList.map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120) })),
  ai: extraAI.map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120) })),
  skillsReal,
  skillCandidates,
  errors,
};
fs.writeFileSync(LATEST_JS, `window.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.digest = ${JSON.stringify(payload, null, 2)};\n`, 'utf8');

// ============ 12. 输出 digest_archive.js（30 天） ============
const archivePayload = { updated: today, papers: mergedPapers, skills: mergedSkills, funding: mergedFunding };
fs.writeFileSync(ARCHIVE_JS, `window.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.digestArchive = ${JSON.stringify(archivePayload)};\n`, 'utf8');
const archiveKB = (fs.statSync(ARCHIVE_JS).size / 1024).toFixed(1);

console.log(`已生成：${outFile}`);
console.log(`论文 ${papers.length}（分类 ${JSON.stringify(papersByCat)}）· 风投 ${funding.length}（CB ${crunchbaseItems.length}/TC ${techcrunchItems.length}/HN ${hnFunding.length}）· PH ${phItems.length} · ShowHN ${showItems.length} · HN ${hnItems.length} · HF ${hfItems.length} · GitHub ${mainList.length}+${extraAI.length}`);
console.log(`Skill：真实 ${skillsReal.length} · 候选 ${skillCandidates.length}`);
console.log(`归档：论文 ${mergedPapers.length} / skill ${mergedSkills.length} / 风投 ${mergedFunding.length} · ${archiveKB}KB`);
if (errors.length) console.log('失败源：' + errors.join('；'));
