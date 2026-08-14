// 从完整投稿归档中生成图形学相关视频索引（graphics-video-raw.json）
// 用法: node scripts/build-graphics-index.mjs
import { readFileSync, writeFileSync } from 'node:fs';

const full = JSON.parse(readFileSync('bilibili-upload-full.json', 'utf-8'));
const byBvid = new Map(full.videos.map((v) => [v.bvid, v]));

// 手工整理：bvid -> 分类（基于全部 454 条标题人工筛选）
const CATEGORY = {
  fractal: [
    'BV1eAKB6jEF4', 'BV13h5m6tEGW', 'BV1YX4y1i7wP', 'BV1Tu411a79L', 'BV1Ch411N7Vw',
    'BV1Pc411g7Yv', 'BV1ZP411B7oC', 'BV1tV4y1m7cD', 'BV12u411Y72x', 'BV16M4y1Y7kT',
    'BV1Ug4y1P7Dy', 'BV1dP411v75k', 'BV1Xh4y117sm',
    'BV1KS4y1D79t', 'BV1FU4y1d7u4', 'BV1dS4y1u7hU', 'BV1uU4y1Z7AF', 'BV1gY411n74Q', 'BV1XL4y1T7tm', 'BV1CL411P78f',
    'BV14S4y1u7vg', 'BV1vi4y1a7kR', 'BV1hu4y1M7j9',
    'BV1fZvxeQETT', 'BV1ZciGe7EZw', 'BV1apYXeyEV9',
    'BV15FP7erEok', 'BV1inXUYMEW6', 'BV1Pz4y1p7Vs', 'BV1sV4y1y7gd', 'BV18L411p7x1',
    'BV1qq4y1o7uK', 'BV1oxANe3ESK', 'BV1Gx3Qz2Ezg', 'BV1pX4y1u7j6',
  ],
  attractor: [
    'BV1ck4y1H7NH', 'BV1ah4y197k1', 'BV1Uo4y1G79X', 'BV1yV4y1U7jH', 'BV19k4y1H7Wd',
    'BV1CaNDeQETC', 'BV1he411J7aN', 'BV1Qj411v7dQ', 'BV13D421A7p9', 'BV1PS411c7UW',
    'BV1Sf42127UH', 'BV1ki421d7Mf', 'BV1TC4y1H7Co', 'BV1mi4Se1E8s', 'BV1Uw411d79p', 'BV1gm411m7Em',
  ],
  'shader-webgpu': [
    'BV1KdReBLEpj', 'BV1htGH62EiV', 'BV14s4y1p7Ts', 'BV1jX4y1k7PU', 'BV18s4y1Q7Bm',
    'BV1rQ4y1g7pT', 'BV13YtUeXEmw', 'BV1FTHxeDEjS', 'BV1v3NS62EPN', 'BV1uusGzAEX2',
    'BV1MrdfBRECk', 'BV1hCovBFEjR', 'BV12hyWBsEEJ', 'BV19iCtBCEaq', 'BV1ae2HBaEn3',
    'BV1XY4y1G7yK', 'BV1eZ4y1i78c', 'BV1iZ4y1h7xM', 'BV1Rr4y1g7V8', 'BV1t24y1g7fv',
    'BV1uR4y1c78o', 'BV174421D7o4', 'BV12x4y1n7s6', 'BV1vG4y1v7y2', 'BV1Fy5FzWENG',
  ],
  'procedural-pattern': [
    'BV1eM4m1z7BL', 'BV1fS411N71d', 'BV17M4m1d7Er', 'BV1aD421P7yT', 'BV1em411U71y', 'BV1Dm421L7M4',
    'BV1Zb421v7JL', 'BV1Yi421e7RQ', 'BV1qrmzYNEts', 'BV1XqUjYaEUm', 'BV1sepQzhEU2', 'BV1iap8zpEUq',
    'BV1rnQ5YjE76', 'BV1rhAsezEY4', 'BV15k4y1K7EM', 'BV1CV4y1h7AQ', 'BV1dXKLe5EkG', 'BV1hAKjeBEcX',
    'BV1P1ZwYPEcm', 'BV1m4XhYgEDc', 'BV1MFV3zFEF6', 'BV1h179zAEV6',
    'BV1o5jtzeEmB', 'BV1fi9HYKEh1', 'BV1mJRTYyEHD', 'BV1wf9PYtE5h',
    'BV1C7RvYSEzC', 'BV1XN411T7pi', 'BV1Hj411J7NX', 'BV18u4y1L7bo', 'BV1Ew411W7Ct', 'BV1gC4y1j7k9',
    'BV1hz32zaEDx', 'BV1bX3DzuEvd', 'BV1onXUYMESX', 'BV1Ze41197Ar',
    'BV1ha41197v6', 'BV1q14y1t7GG', 'BV1ov4y1g7LY', 'BV1vZ421N7GK',
  ],
  'vr-spatial': [
    'BV1F2UNBTEMm', 'BV1WiSFBaEzh', 'BV1MpUvBNE8k', 'BV1wY2RBGEyC', 'BV1d6miBmERV',
    'BV1aWspzaEuw', 'BV1khQMBRE3u', 'BV1SaXVBpEz4', 'BV1D1XkBTEa9', 'BV1BA9wBqEmY',
    'BV1XHVDz7EAh', 'BV12kTm6eEXJ', 'BV1Kz421Q7FT', 'BV1fY4y1N7gu',
  ],
  'cellular-rule': [
    'BV1cgy7YKEED', 'BV1AG1tYBE8n', 'BV1jr14YfEdV', 'BV1Jq14YaEiw', 'BV1EZDiYqEze',
    'BV1sd1uYxEXe', 'BV12w411f7Zv', 'BV1xN411X7zh', 'BV1jem3B1EaR',
  ],
  'generative-ui': [
    'BV1DFVV6oEQP', 'BV1DU5xz1ErJ', 'BV1S5u7zuEnD', 'BV11We6zZEMJ', 'BV1GVogYPE3x',
  ],
  'geometry-math': [
    'BV1if4y1t7Yq', 'BV1ib4y1C7GK', 'BV1YQ4y1o7ga', 'BV14U4y1o7Au', 'BV1ZnrcYkE4U',
    'BV1dei6YBEkQ', 'BV1GVqnYLEN8', 'BV1HY411g7V8', 'BV1t5411d7iU', 'BV1Ey4y1P782',
    'BV1KM6hYgEDH', 'BV1bhcueqEmE', 'BV1C4CvYWEoU',
  ],
  'framework-demo': [
    'BV1Gy4y1M7sf', 'BV1if4y1b7cg', 'BV1FK4y1g7oH', 'BV1CM4y1u7Sc', 'BV1Jv411L7Tw',
    'BV12A41137ks', 'BV1u541137ii', 'BV1kN411Z7vR',
    'BV1tY411w7p8', 'BV1ua411m7iW', 'BV1Sh411R7ef', 'BV1754y1B7YW',
    'BV1cK411k7VF', 'BV15G411g7Zf', 'BV1je4y1o7Hd', 'BV14P411j7Dr', 'BV1re4y197bG',
    'BV14N4y1T7KV', 'BV19B4y1H7wi', 'BV1Rr4y1g7V8', 'BV1T3411w7dJ', 'BV1cB4y197rg',
    'BV12b4y1T7AB', 'BV1Kz421Q7FT', 'BV1TC4y1H7Co',
  ],
};

const CATEGORY_NAMES = {
  fractal: '分形与迭代几何（Mandelbrot/Julia/四元数/牛顿/Mandelbox/Apollonian/树状分形）',
  attractor: '奇异吸引子与动力系统（Lorenz/Chen/Four Wing/Aizawa 等）',
  'shader-webgpu': 'Shader / WebGPU / WebGL / WGSL / Ray Marching',
  'procedural-pattern': '程序化图案与粒子（万花筒/烟花/球面/默比乌斯/庞加莱圆盘）',
  'vr-spatial': 'VR / 手柄 / 空间交互 / visionOS',
  'cellular-rule': '元胞自动机与规则生成',
  'generative-ui': 'Generative UI 与创作工具',
  'geometry-math': '几何与数学可视化（四元数/4D 投影/球极投影）',
  'framework-demo': '框架与创作工具 demo（Three.js/PixiJS/Triadica/Caterfoil/Protea/Quatrefoil/Phlox）',
};

function extractLinks(desc) {
  if (!desc) return { repositories: [], external_links: [] };
  const repositories = [];
  const external_links = [];
  const ghRe = /https:\/\/github\.com\/[\w.-]+\/[\w.-]+(?:\/(?:tree|blob)\/[\w./-]+)?(?:\/pull\/\d+\/changes)?/g;
  const seen = new Set();
  for (const m of desc.matchAll(ghRe)) {
    let u = m[0];
    if (seen.has(u)) continue;
    seen.add(u);
    let kind = 'github_repo';
    if (/\/tree\//.test(u)) kind = 'github_branch';
    else if (/\/pull\//.test(u)) kind = 'github_pull_request';
    repositories.push({ url: u, kind, explicit_in_video: true });
  }
  const otherRe = /https:\/\/[^\s，。；]+/g;
  for (const m of desc.matchAll(otherRe)) {
    const u = m[0].replace(/[),.。]+$/, '');
    if (seen.has(u)) continue;
    if (/github\.com/.test(u)) continue;
    seen.add(u);
    let kind = 'reference';
    if (/shadertoy\.com/.test(u)) kind = 'shadertoy';
    else if (/r\.tiye\.me|repo\.webgpu\.art|a2ui\.org/.test(u)) kind = 'demo';
    else if (/x\.com|twitter\.com/.test(u)) kind = 'social_post';
    else if (/developer\./i.test(u) || /\.org\//.test(u) || /\.io\//.test(u)) kind = 'documentation';
    external_links.push({ url: u, kind, explicit_in_video: true });
  }
  return { repositories, external_links };
}

const videos = [];
for (const [category, bvids] of Object.entries(CATEGORY)) {
  for (const bvid of bvids) {
    const v = byBvid.get(bvid);
    if (!v) { console.error(`MISSING ${bvid} (${category})`); continue; }
    const { repositories, external_links } = extractLinks(v.description);
    videos.push({
      bvid,
      url: v.url,
      title: v.title,
      published_at: v.published_at,
      duration: v.length,
      play: v.play,
      category,
      raw_description: v.description || '',
      repositories,
      external_links,
      repository_status: repositories.length ? 'explicit' : 'not_found_in_description',
    });
  }
}
// 去重（framework-demo 里可能有重复 bvid）
const seen = new Set();
const uniq = videos.filter((v) => (seen.has(v.bvid) ? false : (seen.add(v.bvid), true)));

const payload = {
  dataset: 'tiye-bilibili-graphics-related',
  creator: { name: '题叶', mid: '14227306', profile: 'https://space.bilibili.com/14227306' },
  collected_at: full.collected_at,
  scope: '从 2026-08-14 登录态抓取的 454 条完整投稿中，按标题/简介人工筛出的图形学与生成式艺术相关视频；保留页面原文字段。',
  collection_notes: [
    `全量归档见 bilibili-upload-full.json（${full.count} 条）。`,
    '分类依据标题与简介人工整理，不代表最终文章分类。',
    'repository_status 仅表示简介是否明确出现代码仓库链接。',
  ],
  category_names: CATEGORY_NAMES,
  videos: uniq,
};
writeFileSync('graphics-video-raw.json', JSON.stringify(payload, null, 2));
console.log(`wrote graphics-video-raw.json: ${uniq.length} videos`);
for (const [c, name] of Object.entries(CATEGORY_NAMES)) {
  const n = uniq.filter((v) => v.category === c).length;
  console.log(`  ${c}: ${n}`);
}
