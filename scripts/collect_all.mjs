// 全源采集：GitHub + arXiv(摘要) + HN + Show HN + Product Hunt + Hugging Face
// 用法：node collect_all.mjs [天数，默认7]
// 输出：../周报/YYYYMMDD_全源情报.md 与 ../digest_latest.js
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', '周报');
const LATEST_JS = path.resolve(__dirname, '..', 'digest_latest.js');
const PROXY = 'http://127.0.0.1:7890';
const UA = 'trae-intel/1.0';
const IS_WIN = process.platform === 'win32';

function curlText(url) {
  const bin = IS_WIN ? 'curl.exe' : 'curl';
  const args = ['-sS', '--max-time', '25', '-H', `User-Agent: ${UA}`];
  if (IS_WIN) args.unshift('-x', PROXY);
  else if (process.env.HTTP_PROXY) args.unshift('-x', process.env.HTTP_PROXY);
  return execFileSync(bin, args.concat([url]), { encoding: 'utf8' });
}
async function getText(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(20000) });
    if (!res.ok) throw new Error(String(res.status));
    return await res.text();
  } catch { return curlText(url); }
}
async function getJSON(url) { return JSON.parse(await getText(url)); }
const strip = (s = '') => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const pick = (xml, tag) => {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`));
  return m ? strip(m[1]) : '';
};

const days = Number(process.argv[2] || 7);
const since = new Date(Date.now() - days * 86400000).toISOString().slice(0, 10);
const errors = [];

async function safe(name, fn, fallback = []) {
  try { return await fn(); } catch (e) { errors.push(`${name}: ${e.message}`); return fallback; }
}

// GitHub
async function githubSearch(q, perPage) {
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=${perPage}`;
  return (await getJSON(url)).items || [];
}
const JUNK = /(nsfw|18\+|cheat|hack|crack|usdt|vcc|coregold|free download|portable setup|patches for|wallpaper|trainer)/i;
const clean = (list) => list.filter((r) => r.description && !JUNK.test(r.description) && !JUNK.test(r.full_name));
const seen = new Set();
const uniq = (list) => clean(list).filter((r) => seen.has(r.full_name) ? false : (seen.add(r.full_name), true));

const [newRepos, aiRepos] = await Promise.all([
  safe('GitHub 新项目', () => githubSearch(`created:>${since} stars:>50`, 15)),
  safe('GitHub AI', () => githubSearch(`topic:ai created:>${since} stars:>30`, 10)),
]);
const mainList = uniq(newRepos).slice(0, 10);
const extraAI = uniq(aiRepos).slice(0, 6);

// arXiv（含摘要）
const papers = await safe('arXiv', async () => {
  const q = 'http://export.arxiv.org/api/query?search_query=cat:cs.AI+OR+cat:cs.CL&sortBy=submittedDate&sortOrder=descending&max_results=12';
  const xml = await getText(q);
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
    const e = m[1];
    return {
      title: pick(e, 'title'),
      link: pick(e, 'id'),
      published: pick(e, 'published').slice(0, 10),
      summary: pick(e, 'summary').slice(0, 700),
    };
  }).filter((p) => p.title).slice(0, 10);
});

// Hacker News 热榜
async function hnList(kind, count) {
  const ids = (await getJSON(`https://hacker-news.firebaseio.com/v0/${kind}.json`)).slice(0, count);
  return (await Promise.all(ids.map((id) => getJSON(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).catch(() => null)))).filter(Boolean);
}
const hnItems = await safe('Hacker News', () => hnList('topstories', 12));
const showItems = await safe('Show HN', () => hnList('showstories', 10));

// Product Hunt RSS
const phItems = await safe('Product Hunt', async () => {
  const xml = await getText('https://www.producthunt.com/feed');
  return [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map((m) => {
    const e = m[1];
    const link = (e.match(/<link[^>]*href="([^"]+)"/) || [])[1] || pick(e, 'id');
    return { title: pick(e, 'title'), link, published: pick(e, 'published').slice(0, 10), desc: pick(e, 'content').slice(0, 220) };
  }).filter((p) => p.title).slice(0, 10);
});

// Hugging Face Trending
const hfItems = await safe('Hugging Face', async () => {
  const j = await getJSON('https://huggingface.co/api/models?sort=trendingScore&direction=-1&limit=8');
  return j.map((m) => ({ id: m.id, url: `https://huggingface.co/${m.id}`, likes: m.likes || 0, downloads: m.downloads || 0 }));
});

const now = new Date();
const stamp = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
const L = [];
L.push(`# 全源情报 · ${stamp}`, '');
L.push(`> 抓取时间：${now.toLocaleString('zh-CN')} · 范围：最近 ${days} 天`, '');

L.push('## 一、论文（arXiv · cs.AI / cs.CL）', '');
for (const p of papers) L.push(`- [${p.title}](${p.link}) · ${p.published}`, `  - 摘要：${p.summary.slice(0, 260)}${p.summary.length > 260 ? '…' : ''}`);
if (!papers.length) L.push('- 本次未取到');
L.push('');

L.push('## 二、创业想法（Product Hunt / Show HN）', '');
L.push('### Product Hunt 新品');
for (const p of phItems) L.push(`- [${p.title}](${p.link}) · ${p.published}${p.desc ? ` — ${p.desc.slice(0, 120)}` : ''}`);
if (!phItems.length) L.push('- 本次未取到');
L.push('', '### Show HN');
for (const s of showItems) L.push(`- [${s.title}](${s.url || `https://news.ycombinator.com/item?id=${s.id}`}) · ${s.score} 分 · ${s.descendants || 0} 评论`);
if (!showItems.length) L.push('- 本次未取到');
L.push('');

L.push('## 三、科技新闻 / 讨论（Hacker News）', '');
for (const it of hnItems) L.push(`- [${it.title}](${it.url || `https://news.ycombinator.com/item?id=${it.id}`}) · ${it.score} 分 · ${it.descendants || 0} 评论`);
if (!hnItems.length) L.push('- 本次未取到');
L.push('');

L.push('## 四、模型（Hugging Face Trending）', '');
for (const m of hfItems) L.push(`- [${m.id}](${m.url}) · ${m.likes} 赞 · ${m.downloads} 下载`);
if (!hfItems.length) L.push('- 本次未取到');
L.push('');

L.push('## 五、工具 / 技能（GitHub 新项目）', '');
L.push('| Star | 仓库 | 说明 |', '|---|---|---|');
for (const r of mainList) L.push(`| ${r.stargazers_count} | [${r.full_name}](${r.html_url}) | ${(r.description || '').replace(/\|/g, '/').slice(0, 110)} |`);
L.push('');
if (extraAI.length) {
  L.push('### AI 补漏', '', '| Star | 仓库 | 说明 |', '|---|---|---|');
  for (const r of extraAI) L.push(`| ${r.stargazers_count} | [${r.full_name}](${r.html_url}) | ${(r.description || '').replace(/\|/g, '/').slice(0, 110)} |`);
  L.push('');
}
L.push('## 本次失败源', '');
if (errors.length) for (const e of errors) L.push(`- ${e}`); else L.push('- 无');
L.push('', '> 官方博客、国内媒体、创投风向、YC/Indie Hackers/BetaList/AI 目录为下一批接入。');

fs.mkdirSync(OUT_DIR, { recursive: true });
const outFile = path.join(OUT_DIR, `${stamp}_全源情报.md`);
fs.writeFileSync(outFile, L.join('\n'), 'utf8');

const payload = {
  date: stamp,
  generatedAt: now.toISOString(),
  papers,
  ph: phItems,
  showhn: showItems.map((s) => ({ title: s.title, url: s.url || `https://news.ycombinator.com/item?id=${s.id}`, score: s.score, comments: s.descendants || 0 })),
  hn: hnItems.map((it) => ({ title: it.title, url: it.url || `https://news.ycombinator.com/item?id=${it.id}`, score: it.score, comments: it.descendants || 0 })),
  hf: hfItems,
  github: mainList.map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120) })),
  ai: extraAI.map((r) => ({ name: r.full_name, url: r.html_url, stars: r.stargazers_count, desc: (r.description || '').slice(0, 120) })),
  errors,
};
fs.writeFileSync(LATEST_JS, `window.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.digest = ${JSON.stringify(payload, null, 2)};\n`, 'utf8');

console.log(`已生成：${outFile}`);
console.log(`论文 ${papers.length} · PH ${phItems.length} · ShowHN ${showItems.length} · HN ${hnItems.length} · HF ${hfItems.length} · GitHub ${mainList.length}+${extraAI.length}`);
if (errors.length) console.log('失败源：' + errors.join('；'));
