// 补全中文翻译：读取 data/digest.js 的所有英文标题，找出 data/translations.js 里还没翻的，调百度翻译补齐。
// 环境变量：BAIDU_FANYI_APPID / BAIDU_FANYI_KEY（百度翻译开放平台，免费额度够用）。
// 未配置 key 时跳过翻译，仅打印提示——看板仍可显示英文原文。
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.resolve(__dirname, '..', 'data');
const win = {};

function loadJs(file) {
  const code = fs.readFileSync(path.join(DATA, file), 'utf8');
  const sandbox = { window: win };
  // 用 Function 构造隔离执行，把 window 指向 win
  new Function('window', code)(win);
  return win.WORKBENCH;
}
function extract(W) {
  const rows = [];
  const push = (url, title) => { if (url && title) rows.push({ url, title: String(title).replace(/\s+/g, ' ').trim() }); };
  const d = W.digest || {};
  for (const p of (d.papers || [])) push(p.link, p.title);
  for (const p of (d.ph || [])) push(p.link, p.title);
  for (const s of (d.showhn || [])) push(s.url, s.title);
  for (const h of (d.hn || [])) push(h.url, h.title);
  for (const m of (d.hf || [])) push(m.url, m.id);
  for (const g of (d.github || [])) push(g.url, `${g.name} — ${g.desc}`);
  for (const a of (d.ai || [])) push(a.url, `${a.name} — ${a.desc}`);
  return rows;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function baiduTranslate(texts, appid, key) {
  const results = [];
  const batches = [];
  let buf = [], bufLen = 0;
  for (const t of texts) {
    const bytes = Buffer.byteLength(t, 'utf8') + 1;
    if (bufLen + bytes > 1800 && buf.length) { batches.push(buf); buf = []; bufLen = 0; }
    buf.push(t); bufLen += bytes;
  }
  if (buf.length) batches.push(buf);
  for (const batch of batches) {
    const q = batch.join('\n');
    const salt = String(Date.now()) + Math.random().toString(36).slice(2, 8);
    const sign = crypto.createHash('md5').update(appid + q + salt + key).digest('hex');
    const params = new URLSearchParams({ q, from: 'en', to: 'zh', appid, salt, sign });
    const res = await fetch('https://fanyi-api.baidu.com/api/trans/vip/translate?' + params.toString());
    const j = await res.json();
    if (j.error_code) throw new Error(`baidu ${j.error_code}: ${j.error_msg}`);
    for (const r of (j.trans_result || [])) results.push(r.dst);
    await sleep(1100); // 百度标准版 QPS=1
  }
  return results;
}

const W = loadJs('digest.js');
const rows = extract(W);
const existing = ((loadJs('translations.js').zh || {}).title) || {};
const missing = rows.filter((r) => !existing[r.url]);
console.log(`共 ${rows.length} 条，已译 ${rows.length - missing.length}，待译 ${missing.length}`);

if (!missing.length) { console.log('无需翻译'); process.exit(0); }

const appid = process.env.BAIDU_FANYI_APPID;
const key = process.env.BAIDU_FANYI_KEY;
if (!appid || !key) {
  console.log('未配置百度翻译 key（BAIDU_FANYI_APPID / BAIDU_FANYI_KEY），跳过翻译。新数据将仅显示英文原文。');
  process.exit(0);
}

const dst = await baiduTranslate(missing.map((r) => r.title), appid, key);
const merged = { ...existing };
missing.forEach((r, i) => { merged[r.url] = (dst[i] || r.title).trim(); });

const ordered = {};
Object.keys(merged).sort().forEach((k) => { ordered[k] = merged[k]; });
const body = Object.entries(ordered).map(([k, v]) => `    ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n');
// 保留 abstract 摘要字典（由 translate_abstracts.mjs 维护），避免标题翻译覆盖丢失
const absMap = ((loadJs('translations.js').zh || {}).abstract) || {};
const absBody = Object.keys(absMap).sort().map((k) => `    ${JSON.stringify(k)}: ${JSON.stringify(absMap[k])}`).join(',\n');
const out = `// 中文翻译：自动生成（百度翻译）+ 人工补写；abstract 为 MyMemory 机翻；原文始终保留，展开可见。\nwindow.WORKBENCH = window.WORKBENCH || {};\nwindow.WORKBENCH.zh = {\n  title: {\n${body}\n  },\n  abstract: {\n${absBody}\n  }\n};\n`;
fs.writeFileSync(path.join(DATA, 'translations.js'), out, 'utf8');
console.log(`已翻译 ${missing.length} 条，translations.js 现共 ${Object.keys(ordered).length} 条`);
