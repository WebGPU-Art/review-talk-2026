// 从 chronology-screening-list.json 生成 chronology-screening-list.md
import { readFileSync, writeFileSync } from 'node:fs';

const data = JSON.parse(readFileSync('chronology-screening-list.json', 'utf-8'));
const { counts, videos } = data;

const keepByCat = {};
for (const e of videos) {
  if (e.status === 'keep') (keepByCat[e.category] = keepByCat[e.category] || []).push(e);
}
const adjacent = videos.filter((e) => e.status === 'keep_adjacent');
const excludes = videos.filter((e) => e.status === 'exclude');

const link = (e) => `[${e.title}](${e.url})`;

const out = [];
out.push('# 题叶公开视频：全量候选筛选表（重新抓取整理）\n');
out.push(`> 2026-08-14 使用登录态（WBI 签名 + 账号 cookie）抓取账号全部 **${videos.length} 条公开投稿**，逐条按标题/简介做筛选。筛选表 JSON 见 \`chronology-screening-list.json\`，完整投稿归档见 \`bilibili-upload-full.json\`。\n`);
out.push('## 结果概览\n');
out.push('| 分类 | 数量 | 说明 |');
out.push('|---|---|---|');
out.push(`| keep · 图形学/生成式艺术主线 | ${videos.filter((e) => e.status === 'keep').length} | 明细与分类见 [graphics-video-raw.md](./graphics-video-raw.md) |`);
out.push(`| keep_adjacent · 邻近材料 | ${adjacent.length} | 方法论、AI 工具、生成式游戏、媒介思考 |`);
out.push(`| exclude · 原神 | ${counts['exclude:genshin'] || 0} | 原神游戏内容 |`);
out.push(`| exclude · Calcit | ${counts['exclude:calcit'] || 0} | Calcit/Calx 语言与编辑器开发记录 |`);
out.push(`| exclude · Respo | ${counts['exclude:respo'] || 0} | Respo 前端框架 |`);
out.push(`| exclude · 通用工程 | ${counts['exclude:general'] || 0} | 性能工具、编译链、资料搬运等 |`);
out.push('');

out.push('## keep · 图形学主线（按分类汇总）\n');
for (const [cat, list] of Object.entries(keepByCat)) {
  const sample = list.slice(0, 6).map(link).join('、');
  out.push(`- **${cat}**（${list.length} 条）：${sample}${list.length > 6 ? ` …` : ''}`);
}
out.push('');

out.push('## keep_adjacent · 邻近材料\n');
out.push('| 时间 | 视频 | BV 号 | 说明 |');
out.push('|---|---|---|---|');
for (const e of adjacent.sort((a, b) => (a.date < b.date ? 1 : -1))) {
  out.push(`| ${e.date} | ${link(e)} | ${e.bvid} | ${e.reason} |`);
}
out.push('');

out.push('## exclude · 按排除类别抽样\n');
for (const cat of ['genshin', 'calcit', 'respo', 'general']) {
  const list = excludes.filter((e) => e.category === cat).sort((a, b) => (a.date < b.date ? 1 : -1));
  out.push(`### ${cat === 'genshin' ? '原神' : cat === 'calcit' ? 'Calcit/Calx' : cat === 'respo' ? 'Respo' : '通用工程'}（${list.length} 条）`);
  out.push('| 时间 | 视频 | BV 号 |');
  out.push('|---|---|---|');
  for (const e of list.slice(0, 15)) out.push(`| ${e.date} | ${link(e)} | ${e.bvid} |`);
  if (list.length > 15) out.push(`| … | 其余 ${list.length - 15} 条省略（完整见 JSON） | |`);
  out.push('');
}

out.push('## 筛选说明\n');
out.push('- 分类依据标题与简介人工判定；keep 明细见 `graphics-video-raw.json`。');
out.push('- 早前版本的“BV 待补”条目已用 2026-08-14 抓取数据全部补齐。');
out.push('- 原神、Calcit、Respo 内容保留在表中用于说明筛选过程，不进入生成式艺术主线。');
writeFileSync('chronology-screening-list.md', out.join('\n'));
console.log('wrote chronology-screening-list.md');
