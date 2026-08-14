// 从完整投稿 + 图形学索引生成全量筛选表 chronology-screening-list.json
import { readFileSync, writeFileSync } from 'node:fs';

const full = JSON.parse(readFileSync('bilibili-upload-full.json', 'utf-8'));
const graphics = JSON.parse(readFileSync('graphics-video-raw.json', 'utf-8'));

const byBvid = new Map(full.videos.map((v) => [v.bvid, v]));
const keepCat = new Map(graphics.videos.map((v) => [v.bvid, v.category]));

// 邻近材料（方法论/生成式工具/交互媒介），保留但不进主线
const ADJACENT = new Map([
  ['BV1fM4y1T73v', 'Bret Victor - Stop Drawing Dead Fish：可编程媒介方法论'],
  ['BV1Dv411H7hz', 'Bret Victor - Seeing Spaces：可视化思考'],
  ['BV1WX4y1P7Yo', 'Bret Victor - Media for Thinking the Unthinkable'],
  ['BV1cU4y137zj', 'Bret Victor - Inventing on Principle'],
  ['BV1dX4y1c78N', 'Bret Victor - The Future of Programming'],
  ['BV1Uw411o7A7', 'Bret Victor - Drawing Dynamic Visualizations'],
  ['BV15B4y127Sa', 'Ken Perlin: The Coming Age of Computer Graphics（图形学方法）'],
  ['BV1iq4y1H7eh', '豆瓣阿尔法城考古与虚拟城市：网络空间想象'],
  ['BV1FzQpYTE8k', 'Warp 演示：AI 终端工具'],
  ['BV1GVogYPE3x', '关于 Warp：AI 工具消费讨论'],
  ['BV1Rbv6BtE48', 'Calcit 语言依赖命令行接入 AI 代码生成的探索'],
  ['BV1m6AVz5EtE', '猜想: 界面仔也算上下文工程师'],
  ['BV1jgMbzmEdb', 'Calcit 语法树编辑器接入 AI 生成代码试验'],
  ['BV1Bg411g7TW', 'Wayfinder：generative poet art 网页游戏'],
  ['BV1ko4y1y75e', '窗棂（Concept）demo 展示'],
  ['BV1hRRrYUE6K', 'Gemini 执行命令行测试：AI agent 工具'],
]);

const REASONS = {
  genshin: '原神内容',
  calcit: 'Calcit/Calx 语言或编辑器开发记录',
  respo: 'Respo 前端框架内容',
  general: '与图形学/生成式艺术主线关系较弱的通用工程或资料',
};

function classify(v) {
  if (keepCat.has(v.bvid)) return { status: 'keep', category: keepCat.get(v.bvid) };
  if (ADJACENT.has(v.bvid)) return { status: 'keep_adjacent', category: 'adjacent', reason: ADJACENT.get(v.bvid) };
  const t = v.title;
  if (/原神|稻妻|魈|刻晴|凝光|万叶|早柚|七七|迪奥娜|派蒙|锅巴|丘丘人|群玉阁|尘歌壶|风花节|海露港|遗珑埠|神樱|绯木村|骗骗花|太郎丸|莫娜|行云|流风秋野|天动万象|竹筏/.test(t)) {
    return { status: 'exclude', category: 'genshin', reason: REASONS.genshin };
  }
  if (/Calcit|calcit|Calx|CalxVM|Cirru/.test(t)) {
    return { status: 'exclude', category: 'calcit', reason: REASONS.calcit };
  }
  if (/Respo/.test(t)) {
    return { status: 'exclude', category: 'respo', reason: REASONS.respo };
  }
  return { status: 'exclude', category: 'general', reason: REASONS.general };
}

const entries = full.videos.map((v) => {
  const c = classify(v);
  return {
    date: v.published_at.slice(0, 10),
    bvid: v.bvid,
    title: v.title,
    url: v.url,
    status: c.status,
    category: c.category || '',
    reason: c.reason || '',
  };
});
entries.sort((a, b) => (a.date < b.date ? 1 : -1));

const counts = {};
for (const e of entries) {
  const k = e.status === 'keep' ? `keep:${e.category}` : e.status === 'keep_adjacent' ? 'keep_adjacent' : `exclude:${e.category}`;
  counts[k] = (counts[k] || 0) + 1;
}

const payload = {
  dataset: 'tiye-bilibili-chronology-screening',
  creator: { name: '题叶', mid: '14227306', profile: 'https://space.bilibili.com/14227306' },
  collected_at: full.collected_at,
  purpose: '对 2026-08-14 抓取的 454 条完整投稿做全量筛选：keep=图形学/生成式艺术主线（分类见 graphics-video-raw.json），keep_adjacent=方法论/工具/交互媒介邻近材料，exclude=原神/Calcit/Respo/通用工程。',
  counts,
  videos: entries,
};
writeFileSync('chronology-screening-list.json', JSON.stringify(payload, null, 2));
console.log('counts:', JSON.stringify(counts, null, 2));
