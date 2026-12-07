// 论文摘要 + 标题 → 中文机翻（MyMemory，免费无需 key）。
// 输出拆成两份：translations.js（只标题，小，首屏必需）+ translations_abstract.js（只摘要，大，前端延迟加载）。
// 先翻标题（短、性价比高），再翻摘要；共享同一个每日额度池，额度用尽即停。
// 同时附带裁剪：两份都只保留当前 digest + 归档里实际引用的 key，防无限膨胀。
// 用法：node translate_abstracts.mjs   （在 collect_all.mjs 之后运行）
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = fs.existsSync(path.join(ROOT, 'data', 'digest.js')) ? path.join(ROOT, 'data') : ROOT;
const DIGEST_FILE = fs.existsSync(path.join(DATA_DIR, 'digest.js')) ? 'digest.js' : 'digest_latest.js';
const UA = 'workbench-intel/1.0';
const IS_WIN = process.platform === 'win32';
const EMAIL = process.env.MYMEMORY_EMAIL || '';
const BUDGET = Number(process.env.TRANSLATE_BUDGET || (EMAIL ? 42000 : 4500));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function curlText(url) {
  const bin = IS_WIN ? 'curl.exe' : 'curl';
  return execFileSync(bin, ['-sS', '--max-time', '30', '-H', `User-Agent: ${UA}`, '-L', url], { encoding: 'utf8', maxBuffer: 1e8, timeout: 45000 });
}
async function getText(url) {
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(25000) });
    if (!res.ok) throw new Error(String(res.status));
    return await res.text();
  } catch { return curlText(url); }
}
function loadJs(file) {
  const win = {};
  new Function('window', fs.readFileSync(path.join(DATA_DIR, file), 'utf8'))(win);
  return win.WORKBENCH || {};
}

const W = loadJs(DIGEST_FILE);
const d = W.digest || {};
const rows = [];
const seen = new Set();
for (const list of [d.papersHotYear, d.papersHot3Month, d.papersHotMonth, d.papers]) {
  for (const p of (list || [])) {
    if (!p.link || seen.has(p.link)) continue;
    seen.add(p.link);
    rows.push({
      link: p.link,
      title: String(p.title || '').replace(/\s+/g, ' ').trim(),
      summary: String(p.summary || '').replace(/\s+/g, ' ').trim(),
    });
  }
}

// 归档里也去重拿 link，translations.js 裁剪用
const ARCHIVE_FILE = fs.existsSync(path.join(DATA_DIR, 'digest_archive.js')) ? 'digest_archive.js' : null;
const allRefLinks = new Set(rows.map((r) => r.link));
if (ARCHIVE_FILE) {
  try {
    const aw = loadJs(ARCHIVE_FILE);
    const ap = ((aw.digestArchive || {}).papers) || [];
    for (const p of ap) if (p && p.link) allRefLinks.add(p.link);
  } catch {}
}

const transPath = path.join(DATA_DIR, 'translations.js');
const absPath = path.join(DATA_DIR, 'translations_abstract.js');
const zhTitle = fs.existsSync(transPath) ? (loadJs('translations.js').zh || {}) : {};
let titleMap = zhTitle.title || {};
// 摘要优先读独立文件 translations_abstract.js；旧版仍合并在 translations.js 里时回退读它，避免迁移丢数据
let absMap = fs.existsSync(absPath) ? ((loadJs('translations_abstract.js').zh || {}).abstract || {}) : (zhTitle.abstract || {});

// ---- 裁剪：只保留当前 digest + 归档引用的 key ----
const titleTrimmed = {};
const absTrimmed = {};
let trimT = 0, trimA = 0;
for (const k of Object.keys(titleMap)) {
  if (allRefLinks.has(k)) titleTrimmed[k] = titleMap[k]; else trimT++;
}
for (const k of Object.keys(absMap)) {
  if (allRefLinks.has(k)) absTrimmed[k] = absMap[k]; else trimA++;
}
titleMap = titleTrimmed; absMap = absTrimmed;
if (trimT || trimA) console.log(`translations.js 裁剪：title -${trimT} 条，abstract -${trimA} 条（只保留当前引用）`);

// ---- 翻译：先 title（短、性价比高），再 abstract，共享额度 ----
const missingTitle = rows.filter((r) => r.title && !titleMap[r.link]);
const missingAbs = rows.filter((r) => r.summary && !absMap[r.link]);
console.log(`翻译目标：标题待译 ${missingTitle.length} · 摘要待译 ${missingAbs.length} · 预算 ${BUDGET} 字符${EMAIL ? '（带邮箱）' : '（匿名）'}`);

let used = 0, doneT = 0, doneA = 0, stopped = '';
async function translateOne(q, map, key) {
  if (stopped) return false;
  if (used + q.length > BUDGET) { stopped = '预算用尽'; return false; }
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=en|zh-CN${EMAIL ? `&de=${encodeURIComponent(EMAIL)}` : ''}`;
  try {
    const j = JSON.parse(await getText(url));
    const t = (j && j.responseData && j.responseData.translatedText || '').trim();
    if (j && j.quotaFinished) { stopped = 'MyMemory 当日额度用尽（可配 MYMEMORY_EMAIL 提升）'; return false; }
    if (!t || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(t) || t === q) { stopped = `接口异常：${(j && j.responseStatus) || ''} ${t.slice(0, 40)}`; return false; }
    map[key] = t; used += q.length; return true;
  } catch (e) { stopped = `请求失败：${e.message}`; return false; }
}

for (const r of missingTitle) {
  const ok = await translateOne(r.title.slice(0, 240), titleMap, r.link);
  if (!ok) break;
  doneT++; await sleep(400);
}
if (!stopped) {
  for (const r of missingAbs) {
    const ok = await translateOne(r.summary.slice(0, 480), absMap, r.link);
    if (!ok) break;
    doneA++; await sleep(450);
  }
}

const sortObj = (o) => Object.keys(o).sort().map((k) => `    ${JSON.stringify(k)}: ${JSON.stringify(o[k])}`).join(',\n');
// 拆分：translations.js 只放标题（小，首屏必需），translations_abstract.js 放摘要（大，前端延迟加载，失败不影响首屏）。
// 两份都用「合并式」赋值（W.zh = W.zh || {}），加载顺序无关、互不覆盖。
const titleOut = `// 中文标题翻译：由 translate_abstracts.mjs 自动维护（MyMemory，带缓存与裁剪）。\n// 摘要在 translations_abstract.js（前端延迟加载）。原文始终保留，中英对照展示；机翻仅供参考。\nwindow.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.zh = window.WORKBENCH.zh || {};\nwindow.WORKBENCH.zh.title = {\n${sortObj(titleMap)}\n};\n`;
fs.writeFileSync(transPath, titleOut, 'utf8');
const absOut = `// 中文摘要翻译：由 translate_abstracts.mjs 自动维护（MyMemory，带缓存与裁剪）。\n// 前端分批次加载时最后加载，失败不影响首屏。原文始终保留，展开可见；机翻仅供参考。\nwindow.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.zh = window.WORKBENCH.zh || {};\nwindow.WORKBENCH.zh.abstract = {\n${sortObj(absMap)}\n};\n`;
fs.writeFileSync(absPath, absOut, 'utf8');
console.log(`本轮新译 标题 ${doneT} · 摘要 ${doneA} · 消耗 ${used} 字符 · 缓存累计 title ${Object.keys(titleMap).length} · abstract ${Object.keys(absMap).length}（已拆分 translations.js + translations_abstract.js）${stopped ? ' · 停止：' + stopped : ''}`);
