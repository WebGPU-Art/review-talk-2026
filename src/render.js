import './style.css';
import { stages, videoUrl } from './demos.js';

function videoFrame(demo, number) {
  if (!demo.bvid) {
    return `<div class="demo-search-card"><div class="demo-search-orb">↗</div><div><div class="demo-label">DEMO ${String(number).padStart(2, '0')} / ARCHIVE ENTRY</div><h4>${demo.title}</h4><p>这个早期 demo 已归入时间线；目前原始资料中没有可确认的 BV 号，因此提供 B 站检索入口，不嵌入可能错误的视频。</p><a href="${demo.searchUrl}" target="_blank" rel="noreferrer">在 B 站检索此 demo →</a></div></div>`;
  }
  const code = demo.codeUrl ? ` · <a href="${demo.codeUrl}">代码变更</a>` : '';
  const live = demo.demoUrl ? ` · <a href="${demo.demoUrl}">在线 demo</a>` : '';
  const playerUrl = `https://player.bilibili.com/player.html?bvid=${demo.bvid}&page=1&high_quality=1&danmaku=0&autoplay=0&mute=1`;
  const promptHtml = demo.prompt ? `<p class="demo-prompt"><span>实现提示</span>${demo.prompt}<em> · 只说明用什么技术，不是成品提示词</em></p>` : '';
  return `<div class="video-shell"><div class="video-controls"><span>点击播放器中的播放键开始</span><a href="${videoUrl(demo.bvid)}" target="_blank" rel="noreferrer">在 B 站打开 ↗</a></div><div class="video"><iframe src="${playerUrl}" title="${demo.title}" allowfullscreen loading="lazy"></iframe></div></div><p class="video-note">Demo ${String(number).padStart(2, '0')} · ${demo.short} · ${demo.year}${code}${live}</p>${promptHtml}`;
}

function stageBlock(stage, startIndex) {
  const keywords = stage.keywords.map((keyword) => `<a class="keyword-link" href="${keyword.href}" target="_blank" rel="noreferrer">${keyword.label} <span>↗</span></a>`).join('');
  const tech = `<div class="stage-tech"><div class="stage-tech-head"><span class="lens-label">TECH / 技术实现 · 这一类方案</span><h4>${stage.techTitle}</h4></div><p class="prose">${stage.tech}</p><div class="stage-tech-grid"><div class="card stage-advance"><span class="lens-label">相比上一类 · 新增的能力</span><p>${stage.advance}</p></div><figure class="stage-figure"><img src="${stage.techImage}" alt="${stage.techCaption}" loading="lazy"><figcaption>${stage.techCaption}</figcaption></figure></div></div>`;
  const diagram = stage.diagram ? `<div class="diagram">${stage.diagram}</div>` : '';
  return `<article class="demo-block"><div class="demo-label">Stage ${stage.id} / ${stage.label}</div><h3 class="demo-title">${stage.title}</h3><p class="demo-intro">${stage.intro}</p>${tech}${diagram}<div class="stage-lenses"><div class="card"><span class="lens-label">给所有人的解释</span><p>${stage.plain}</p></div><div class="card"><span class="lens-label">关键技术原理</span><p>${stage.technical}</p></div></div><div class="keyword-bank"><span class="lens-label">延伸关键词 · 可打开 Google / Wiki</span><div class="keyword-list">${keywords}</div></div>${stage.demos.map((demo, i) => videoFrame(demo, startIndex + i)).join('')}<div class="demo-grid"><div class="card"><h3>播放时看什么</h3><p>${stage.watch}</p></div><div class="card"><h3>可以怎么讲</h3><p>${stage.speak}</p></div></div></article>`;
}

let demoCounter = 0;
const stageBlocks = stages
  .map((stage) => {
    const block = stageBlock(stage, demoCounter);
    demoCounter += stage.demos.length;
    return block;
  })
  .join('');
document.querySelector('#stage-blocks').innerHTML = stageBlocks;

function drawMandelbrot() {
  const canvas = document.querySelector('#mandelbrot-canvas');
  if (!canvas) return;
  const width = 960;
  const height = 560;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  const context = canvas.getContext('2d');
  context.scale(scale, scale);
  const pixels = context.createImageData(width, height);
  const limit = 130;
  for (let y = 0; y < height; y += 1) {
    const ci = (y / height) * 2.4 - 1.2;
    for (let x = 0; x < width; x += 1) {
      const cr = (x / width) * 3.2 - 2.25;
      let zr = 0; let zi = 0; let i = 0;
      while (zr * zr + zi * zi <= 4 && i < limit) {
        const nextR = zr * zr - zi * zi + cr;
        zi = 2 * zr * zi + ci;
        zr = nextR;
        i += 1;
      }
      const offset = (y * width + x) * 4;
      const t = i / limit;
      const brightness = i === limit ? 0 : Math.pow(t, 0.35);
      pixels.data[offset] = i === limit ? 14 : 33 + Math.floor(208 * brightness);
      pixels.data[offset + 1] = i === limit ? 14 : 38 + Math.floor(152 * (1 - brightness));
      pixels.data[offset + 2] = i === limit ? 18 : 94 + Math.floor(130 * Math.sin(brightness * Math.PI));
      pixels.data[offset + 3] = 255;
    }
  }
  context.putImageData(pixels, 0, 0);
}

drawMandelbrot();

// Space / Shift+Space：按“标题”一个个跳到每个小节页，标题对齐到顶部
(function setupPageKeys() {
  const pages = Array.from(document.querySelectorAll('h2, h3.bg-sub, .rot-block h4, .demo-title'));
  if (!pages.length) return;
  const topOf = (el) => el.getBoundingClientRect().top + window.scrollY;
  const currentIndex = () => {
    // 只在视口顶部附近（48px 内）判定“当前页”，避免短内容页把下一页标题误判进来
    const y = window.scrollY + 48;
    let index = -1;
    pages.forEach((page, i) => {
      if (topOf(page) <= y) index = i;
    });
    return index;
  };
  window.addEventListener('keydown', (event) => {
    if (event.code !== 'Space') return;
    event.preventDefault();
    const index = currentIndex();
    const target = pages[event.shiftKey ? index - 1 : index + 1];
    if (target) window.scrollTo({ top: topOf(target), behavior: 'smooth' });
  });
})();
