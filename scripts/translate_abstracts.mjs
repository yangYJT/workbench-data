// 论文摘要 → 中文机翻（MyMemory，免费无需 key），结果写入 translations.js 的 abstract 字典。
// 与 translate.mjs（标题，百度）互补：本脚本无需任何 key，直连可用（Google gtx 实测超时不可用）。
// 持久缓存：translations.js 随仓库提交，已译摘要不重复请求；每天只翻新增。
// 额度：MyMemory 匿名约 5000 字符/天/IP，配置 MYMEMORY_EMAIL 可提升至约 50000。
// 超限/失败：停止本轮，剩余摘要前端显示英文原文 + "中文摘要待补"，绝不编造译文。
// 用法：node translate_abstracts.mjs   （在 collect_all.mjs 之后运行）
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
// 路径自适应：Actions 镜像仓库为 data/ 布局；本地 信息栏/ 为平铺布局
const DATA_DIR = fs.existsSync(path.join(ROOT, 'data', 'digest.js')) ? path.join(ROOT, 'data') : ROOT;
const DIGEST_FILE = fs.existsSync(path.join(DATA_DIR, 'digest.js')) ? 'digest.js' : 'digest_latest.js';
const UA = 'workbench-intel/1.0';
const IS_WIN = process.platform === 'win32';
const EMAIL = process.env.MYMEMORY_EMAIL || '';
// 匿名每日预算保守取 4500 字符；带邮箱 42000。可用 TRANSLATE_BUDGET 覆盖。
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
// 热议优先（用户看趋势最关心），再补最新速递；按 link 去重
const rows = [];
const seen = new Set();
for (const list of [d.papersHotYear, d.papersHot3Month, d.papersHotMonth, d.papers]) {
  for (const p of (list || [])) {
    if (!p.link || !p.summary || seen.has(p.link)) continue;
    seen.add(p.link);
    rows.push({ link: p.link, summary: String(p.summary).replace(/\s+/g, ' ').trim() });
  }
}

const transPath = path.join(DATA_DIR, 'translations.js');
const zh = fs.existsSync(transPath) ? (loadJs('translations.js').zh || {}) : {};
const titleMap = zh.title || {};
const absMap = zh.abstract || {};
const missing = rows.filter((r) => !absMap[r.link]);
console.log(`摘要共 ${rows.length} 条 · 已译 ${rows.length - missing.length} · 待译 ${missing.length} · 本轮预算 ${BUDGET} 字符${EMAIL ? '（带邮箱）' : '（匿名）'}`);

let used = 0, done = 0, stopped = '';
for (const r of missing) {
  const q = r.summary.slice(0, 480); // MyMemory 单次 q 上限 500 字符
  if (used + q.length > BUDGET) { stopped = '预算用尽'; break; }
  const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(q)}&langpair=en|zh-CN${EMAIL ? `&de=${encodeURIComponent(EMAIL)}` : ''}`;
  try {
    const j = JSON.parse(await getText(url));
    const t = (j && j.responseData && j.responseData.translatedText || '').trim();
    const status = String(j && j.responseStatus || '');
    if (j && j.quotaFinished) { stopped = 'MyMemory 当日额度用尽（可配 MYMEMORY_EMAIL 提升）'; break; }
    if (status !== '200' || !t || /MYMEMORY WARNING|QUERY LENGTH LIMIT|INVALID/i.test(t) || t === q) {
      stopped = `接口返回异常（${status || '未知'}）：${t.slice(0, 80)}`;
      break;
    }
    absMap[r.link] = t;
    used += q.length;
    done++;
  } catch (e) { stopped = `请求失败：${e.message}`; break; }
  await sleep(450);
}

if (done > 0 || !zh.abstract) {
  const sortObj = (o) => Object.keys(o).sort().map((k) => `    ${JSON.stringify(k)}: ${JSON.stringify(o[k])}`).join(',\n');
  const out = `// 中文翻译：标题为人工补写/百度翻译；abstract 为 MyMemory 机翻（translate_abstracts.mjs 自动维护，带缓存）。\n// 原文始终保留，前端中英对照展示；机翻仅供参考。\nwindow.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.zh = {\n  title: {\n${sortObj(titleMap)}\n  },\n  abstract: {\n${sortObj(absMap)}\n  }\n};\n`;
  fs.writeFileSync(transPath, out, 'utf8');
}
console.log(`本轮新译 ${done} 条（消耗 ${used} 字符）· 缓存累计 ${Object.keys(absMap).length} 条 · 剩余未译 ${missing.length - done} 条${stopped ? ' · 停止原因：' + stopped : ''}`);
