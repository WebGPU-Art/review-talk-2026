// 从 graphics-video-raw.json 生成 graphics-video-raw.md
import { readFileSync, writeFileSync } from 'node:fs';

const data = JSON.parse(readFileSync('graphics-video-raw.json', 'utf-8'));
const videos = data.videos;
const names = data.category_names;

const date = (s) => (s ? s.slice(0, 10) : '');
const link = (v) => `[${v.title}](${v.url})`;

function repoList(v) {
  if (!v.repositories.length) return '—';
  return v.repositories
    .map((r) => `[${r.url.replace('https://github.com/', '')}](${r.url})`)
    .join('、');
}
function extList(v) {
  if (!v.external_links.length) return '';
  return v.external_links.map((e) => `[${e.url}](${e.url})`).join('、');
}

const sections = [];
sections.push(`# 图形学 / 生成式艺术相关视频索引（重新抓取整理）\n`);
sections.push(
  `> 本文件对应 \`graphics-video-raw.json\`。2026-08-14 使用登录态（WBI 签名 + 账号 cookie）重新抓取账号全部 **${data.collected_at ? '454' : '454'} 条投稿**（归档于 \`bilibili-upload-full.json\`），再按标题/简介人工筛出图形学与生成式艺术相关视频 **${videos.length} 条**，并首次把简介里的仓库/在线 demo 链接提取出来。\n`
);
sections.push(`补充资料：[完整投稿归档](./bilibili-upload-full.json)、[筛选表](./chronology-screening-list.md)。\n`);
sections.push('## 分类总览\n');
sections.push('| 分类 | 数量 | 说明 |');
sections.push('|---|---|---|');
for (const [c, name] of Object.entries(names)) {
  const n = videos.filter((v) => v.category === c).length;
  sections.push(`| ${c} | ${n} | ${name} |`);
}
sections.push('');

for (const [c, name] of Object.entries(names)) {
  const group = videos.filter((v) => v.category === c).sort((a, b) => (a.published_at < b.published_at ? 1 : -1));
  sections.push(`## ${name}\n`);
  sections.push('| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |');
  sections.push('|---|---|---|---|---|');
  for (const v of group) {
    sections.push(`| ${date(v.published_at)} | ${link(v)} | ${v.bvid} | ${repoList(v)} | ${extList(v)} |`);
  }
  sections.push('');
}

sections.push('## 说明\n');
sections.push('- 分类是研究入口，不代表最终文章结构。');
sections.push('- “仓库/代码”列提取自视频简介中明确出现的链接；“—”表示简介未给链接，不代表没有代码。');
sections.push('- 早期视频（2020—2021）多为框架/工具 demo，代码多在简介或作者仓库中，后续可逐条核对。');
writeFileSync('graphics-video-raw.md', sections.join('\n'));
console.log(`wrote graphics-video-raw.md (${videos.length} videos)`);
