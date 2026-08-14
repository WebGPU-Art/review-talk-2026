# 图形学 / 生成式艺术相关视频索引（重新抓取整理）

> 本文件对应 `graphics-video-raw.json`。2026-08-14 使用登录态（WBI 签名 + 账号 cookie）重新抓取账号全部 **454 条投稿**（归档于 `bilibili-upload-full.json`），再按标题/简介人工筛出图形学与生成式艺术相关视频 **179 条**，并首次把简介里的仓库/在线 demo 链接提取出来。

补充资料：[完整投稿归档](./bilibili-upload-full.json)、[筛选表](./chronology-screening-list.md)。

## 分类总览

| 分类 | 数量 | 说明 |
|---|---|---|
| fractal | 35 | 分形与迭代几何（Mandelbrot/Julia/四元数/牛顿/Mandelbox/Apollonian/树状分形） |
| attractor | 16 | 奇异吸引子与动力系统（Lorenz/Chen/Four Wing/Aizawa 等） |
| shader-webgpu | 25 | Shader / WebGPU / WebGL / WGSL / Ray Marching |
| procedural-pattern | 40 | 程序化图案与粒子（万花筒/烟花/球面/默比乌斯/庞加莱圆盘） |
| vr-spatial | 14 | VR / 手柄 / 空间交互 / visionOS |
| cellular-rule | 9 | 元胞自动机与规则生成 |
| generative-ui | 5 | Generative UI 与创作工具 |
| geometry-math | 13 | 几何与数学可视化（四元数/4D 投影/球极投影） |
| framework-demo | 22 | 框架与创作工具 demo（Three.js/PixiJS/Triadica/Caterfoil/Protea/Quatrefoil/Phlox） |

## 分形与迭代几何（Mandelbrot/Julia/四元数/牛顿/Mandelbox/Apollonian/树状分形）

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2026-07-19 | [Mandelbox 切片探索](https://www.bilibili.com/video/BV1eAKB6jEF4/) | BV1eAKB6jEF4 | [WebGPU-Art/nav-in-cube](https://github.com/WebGPU-Art/nav-in-cube) |  |
| 2026-05-13 | [3D Apollonian Twist](https://www.bilibili.com/video/BV13h5m6tEGW/) | BV13h5m6tEGW | — | [https://repo.webgpu.art/soluble/?tab=apollonian-twist](https://repo.webgpu.art/soluble/?tab=apollonian-twist) |
| 2025-07-05 | [Bifurcation 细节展示](https://www.bilibili.com/video/BV1Gx3Qz2Ezg/) | BV1Gx3Qz2Ezg | — |  |
| 2025-02-28 | [Hopf 纤维丛图案其二](https://www.bilibili.com/video/BV1inXUYMEW6/) | BV1inXUYMEW6 | — |  |
| 2025-02-26 | [Hopf 纤维丛图案](https://www.bilibili.com/video/BV15FP7erEok/) | BV15FP7erEok | — |  |
| 2025-02-15 | [Hyperbolic Helicoid 动效(还是有点晃)](https://www.bilibili.com/video/BV1oxANe3ESK/) | BV1oxANe3ESK | — | [https://mathworld.wolfram.com/HyperbolicHelicoid.html](https://mathworld.wolfram.com/HyperbolicHelicoid.html)、[https://www.desmos.com/3d/gl6fnutnck](https://www.desmos.com/3d/gl6fnutnck) |
| 2024-08-11 | [牛顿分形 cosh(z) + cos(z) - 1 素材](https://www.bilibili.com/video/BV1apYXeyEV9/) | BV1apYXeyEV9 | — |  |
| 2024-08-02 | [牛顿分形 z^5*sin(z)-1 素材](https://www.bilibili.com/video/BV1ZciGe7EZw/) | BV1ZciGe7EZw | — | [https://en.wikipedia.org/wiki/Newton_fractal](https://en.wikipedia.org/wiki/Newton_fractal)、[https://webgpu.art/soluble/?tab=newton](https://webgpu.art/soluble/?tab=newton) |
| 2024-07-31 | [牛顿分形 cosh(z)-1 染色](https://www.bilibili.com/video/BV1fZvxeQETT/) | BV1fZvxeQETT | [WebGPU-Art/soluble](https://github.com/WebGPU-Art/soluble) | [https://codegolf.stackexchange.com/questions/249439/draw-this-fractal-generated-by-applying-newtons-method-to-coshx-1](https://codegolf.stackexchange.com/questions/249439/draw-this-fractal-generated-by-applying-newtons-method-to-coshx-1) |
| 2023-12-20 | [Julia 分形缩放](https://www.bilibili.com/video/BV1vi4y1a7kR/) | BV1vi4y1a7kR | — | [https://compute.toys/view/837](https://compute.toys/view/837) |
| 2023-12-17 | [Mandelbrot 分形缩放](https://www.bilibili.com/video/BV1hu4y1M7j9/) | BV1hu4y1M7j9 | — | [https://compute.toys/view/916](https://compute.toys/view/916)、[https://www.shadertoy.com/view/7tffDj](https://www.shadertoy.com/view/7tffDj)、[https://compute.toys/view/677](https://compute.toys/view/677) |
| 2023-07-18 | [四元数分形，星舰图案，4K重制](https://www.bilibili.com/video/BV1Xh4y117sm/) | BV1Xh4y117sm | — |  |
| 2023-06-24 | [仿Hopf纤维丛，4K重制](https://www.bilibili.com/video/BV1sV4y1y7gd/) | BV1sV4y1y7gd | — |  |
| 2023-06-24 | [操作花絮，仿Hopf纤维丛](https://www.bilibili.com/video/BV1Pz4y1p7Vs/) | BV1Pz4y1p7Vs | — |  |
| 2023-06-23 | [四元数分形，空中楼阁图案，4K重制](https://www.bilibili.com/video/BV1Ug4y1P7Dy/) | BV1Ug4y1P7Dy | — |  |
| 2023-06-23 | [四元数分形，神树图案，4K重制](https://www.bilibili.com/video/BV1dP411v75k/) | BV1dP411v75k | — |  |
| 2023-06-22 | [分形摩天轮 3D 图案](https://www.bilibili.com/video/BV1YX4y1i7wP/) | BV1YX4y1i7wP | — |  |
| 2023-06-19 | [3D 谢尔宾斯基三角形缩放](https://www.bilibili.com/video/BV1Tu411a79L/) | BV1Tu411a79L | — |  |
| 2023-06-17 | [立方阵列 3D 图案](https://www.bilibili.com/video/BV1Ch411N7Vw/) | BV1Ch411N7Vw | [Triadica/soluble](https://github.com/Triadica/soluble) |  |
| 2023-06-11 | [3D 树状分形图案四, 分支8, 仰角0.25, 缩放0.42, 迭代7](https://www.bilibili.com/video/BV16M4y1Y7kT/) | BV16M4y1Y7kT | — |  |
| 2023-06-11 | [3D 树状分形图案三, 分支4, 迭代11, 仰角0.25, 缩放0.52](https://www.bilibili.com/video/BV12u411Y72x/) | BV12u411Y72x | — |  |
| 2023-06-11 | [3D 树状分形图案二(小花伞), 分支4, 仰角0.875, 缩小0.5, 迭代11](https://www.bilibili.com/video/BV1tV4y1m7cD/) | BV1tV4y1m7cD | — |  |
| 2023-06-11 | [3D 树状分形图案一(小花伞)缩放版](https://www.bilibili.com/video/BV1Pc411g7Yv/) | BV1Pc411g7Yv | — |  |
| 2023-06-10 | [3D 树状分形图案一(小花伞)](https://www.bilibili.com/video/BV1ZP411B7oC/) | BV1ZP411B7oC | — |  |
| 2022-03-18 | [四元数树状分形，小花伞，晶格，等等...](https://www.bilibili.com/video/BV14S4y1u7vg/) | BV14S4y1u7vg | — | [https://r.tiye.me/Quatrefoil-GL/play-ruled-surface/](https://r.tiye.me/Quatrefoil-GL/play-ruled-surface/) |
| 2022-03-16 | [四元数线段分形，例7合集，冰晶](https://www.bilibili.com/video/BV1CL411P78f/) | BV1CL411P78f | — |  |
| 2022-03-16 | [四元数线段分形，例6合集，雪后](https://www.bilibili.com/video/BV1XL4y1T7tm/) | BV1XL4y1T7tm | — |  |
| 2022-03-15 | [四元数线段分形，例5，刺绣菱角](https://www.bilibili.com/video/BV1gY411n74Q/) | BV1gY411n74Q | — |  |
| 2022-03-15 | [四元数线段分形，例4，空中楼阁](https://www.bilibili.com/video/BV1uU4y1Z7AF/) | BV1uU4y1Z7AF | — |  |
| 2022-03-14 | [四元数线段分形，例3，神树](https://www.bilibili.com/video/BV1dS4y1u7hU/) | BV1dS4y1u7hU | — |  |
| 2022-03-14 | [四元数线段分形，三维空间，例2，战舰](https://www.bilibili.com/video/BV1FU4y1d7u4/) | BV1FU4y1d7u4 | — |  |
| 2022-03-14 | [四元数计算线段分形，三维空间显示，例子1](https://www.bilibili.com/video/BV1KS4y1D79t/) | BV1KS4y1D79t | — |  |
| 2021-09-25 | [仿 Hyperbolic Helicoid 的美丽图形](https://www.bilibili.com/video/BV1qq4y1o7uK/) | BV1qq4y1o7uK | — | [https://www.youtube.com/watch?v=0e5vzTsLh2s](https://www.youtube.com/watch?v=0e5vzTsLh2s)、[https://roice3-gplus.blogspot.com/2015/11/helicoid-in-h3.html](https://roice3-gplus.blogspot.com/2015/11/helicoid-in-h3.html) |
| 2021-07-02 | [仿 Hopf 纤维丛生成 3D 图形](https://www.bilibili.com/video/BV18L411p7x1/) | BV18L411p7x1 | — |  |
| 2020-12-18 | [双平衡三进制的图形演示补充](https://www.bilibili.com/video/BV1pX4y1u7j6/) | BV1pX4y1u7j6 | [dual-balanced-ternary/grids-playground](https://github.com/dual-balanced-ternary/grids-playground) | [https://segmentfault.com/a/1190000038478182](https://segmentfault.com/a/1190000038478182) |

## 奇异吸引子与动力系统（Lorenz/Chen/Four Wing/Aizawa 等）

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2025-02-09 | [Fourwing 吸引子近距离案例（视野晃动）](https://www.bilibili.com/video/BV1CaNDeQETC/) | BV1CaNDeQETC | — |  |
| 2024-09-15 | [Render Lorenz attractor in VR](https://www.bilibili.com/video/BV1mi4Se1E8s/) | BV1mi4Se1E8s | [Triadica/immersive-triangle](https://github.com/Triadica/immersive-triangle) | [https://developer.apple.com/documentation/realitykit/lowlevelmesh](https://developer.apple.com/documentation/realitykit/lowlevelmesh) |
| 2024-05-10 | [Burke Shaw Attractor 素材](https://www.bilibili.com/video/BV13D421A7p9/) | BV13D421A7p9 | — | [https://webgpu.art/protea/?tab=burke-shaw](https://webgpu.art/protea/?tab=burke-shaw)、[https://makersplace.com/chaoticatmospheres/gallery/created/strange-attractors](https://makersplace.com/chaoticatmospheres/gallery/created/strange-attractors) |
| 2024-05-10 | [Halvorsen Attractor 素材(固定视角)](https://www.bilibili.com/video/BV1PS411c7UW/) | BV1PS411c7UW | — | [https://webgpu.art/protea/?tab=halvorsen](https://webgpu.art/protea/?tab=halvorsen) |
| 2024-05-10 | [Dequan Li Attractor(固定视角 demo)](https://www.bilibili.com/video/BV1Sf42127UH/) | BV1Sf42127UH | — | [https://webgpu.art/protea/?tab=dequanli](https://webgpu.art/protea/?tab=dequanli) |
| 2024-04-26 | [一些 Orbits 图案](https://www.bilibili.com/video/BV1gm411m7Em/) | BV1gm411m7Em | — | [https://webgpu.art/protea/?tab=orbits2](https://webgpu.art/protea/?tab=orbits2) |
| 2024-03-10 | [仿 Den Tsucs 奇异吸引子图案](https://www.bilibili.com/video/BV1ki421d7Mf/) | BV1ki421d7Mf | — | [https://paulbourke.net/fractals/tsucs/](https://paulbourke.net/fractals/tsucs/) |
| 2024-01-28 | [Chen 奇异吸引子图案](https://www.bilibili.com/video/BV1he411J7aN/) | BV1he411J7aN | — | [https://webgpu.art/protea/?tab=chen](https://webgpu.art/protea/?tab=chen)、[https://www.dynamicmath.xyz/strange-attractors/](https://www.dynamicmath.xyz/strange-attractors/) |
| 2023-10-29 | [基于 Protea WebGPU 绘制吸引子代码补充说明](https://www.bilibili.com/video/BV1TC4y1H7Co/) | BV1TC4y1H7Co | — | [https://webgpu.github.io/webgpu-samples/](https://webgpu.github.io/webgpu-samples/) |
| 2023-10-22 | [Aizawa 奇异吸引子图案](https://www.bilibili.com/video/BV1Qj411v7dQ/) | BV1Qj411v7dQ | — | [https://www.youtube.com/watch?v=wFpQ0fiMGeI](https://www.youtube.com/watch?v=wFpQ0fiMGeI) |
| 2023-06-14 | [Lorenz 奇异吸引子图案](https://www.bilibili.com/video/BV1ck4y1H7NH/) | BV1ck4y1H7NH | — |  |
| 2023-06-04 | [Lorenz Attractor 演示](https://www.bilibili.com/video/BV1ah4y197k1/) | BV1ah4y197k1 | [Triadica/protea](https://github.com/Triadica/protea) | [https://pixabay.com/zh/music/reflected-light-147979/](https://pixabay.com/zh/music/reflected-light-147979/) |
| 2023-06-04 | [Four Wing Attractor 演示](https://www.bilibili.com/video/BV19k4y1H7Wd/) | BV19k4y1H7Wd | — | [https://pixabay.com/zh/music/reflected-light-147979/](https://pixabay.com/zh/music/reflected-light-147979/)、[https://www.scielo.br/j/bjp/a/PZsxkWyBdyDpS3sHTQVwKZq/?lang=en](https://www.scielo.br/j/bjp/a/PZsxkWyBdyDpS3sHTQVwKZq/?lang=en) |
| 2023-06-04 | [Four Wing 奇异吸引子线条](https://www.bilibili.com/video/BV1yV4y1U7jH/) | BV1yV4y1U7jH | — | [https://pixabay.com/zh/music/reflected-light-147979/](https://pixabay.com/zh/music/reflected-light-147979/) |
| 2023-05-21 | [Four Wing 奇异吸引子图案](https://www.bilibili.com/video/BV1Uo4y1G79X/) | BV1Uo4y1G79X | — | [https://www.dynamicmath.xyz/calculus/velfields/Wang-Sun/](https://www.dynamicmath.xyz/calculus/velfields/Wang-Sun/) |
| 2021-07-16 | [Quatrefoil 演示 Lorenz attractor (洛伦茨吸引子)](https://www.bilibili.com/video/BV1Uw411d79p/) | BV1Uw411d79p | — |  |

## Shader / WebGPU / WebGL / WGSL / Ray Marching

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2026-07-13 | [一些三维空间中的精度不足](https://www.bilibili.com/video/BV1v3NS62EPN/) | BV1v3NS62EPN | — |  |
| 2026-05-24 | [VR RayMarching 更多图案](https://www.bilibili.com/video/BV1htGH62EiV/) | BV1htGH62EiV | [ShapeShading/vr-dive/tree/greddysnake](https://github.com/ShapeShading/vr-dive/tree/greddysnake) | [https://www.shadertoy.com/](https://www.shadertoy.com/) |
| 2026-05-04 | [Ray Marching 大法好!](https://www.bilibili.com/video/BV1KdReBLEpj/) | BV1KdReBLEpj | [Triadica/vr-dive/tree/greddysnake](https://github.com/Triadica/vr-dive/tree/greddysnake) |  |
| 2026-04-26 | [多面体镜面反射图案二](https://www.bilibili.com/video/BV1hCovBFEjR/) | BV1hCovBFEjR | [WebGPU-Art/soluble](https://github.com/WebGPU-Art/soluble) | [https://repo.webgpu.art/soluble/?tab=crystal-refraction](https://repo.webgpu.art/soluble/?tab=crystal-refraction) |
| 2026-04-19 | [多面体镜面反射图案](https://www.bilibili.com/video/BV1MrdfBRECk/) | BV1MrdfBRECk | — | [https://repo.webgpu.art/soluble/?tab=tetrahedron-mirror](https://repo.webgpu.art/soluble/?tab=tetrahedron-mirror) |
| 2025-12-06 | [shader bg 项目阶段收尾](https://www.bilibili.com/video/BV1ae2HBaEn3/) | BV1ae2HBaEn3 | — | [https://shader-bg.tiye.me/](https://shader-bg.tiye.me/) |
| 2025-11-13 | [shader-bg 开发记录 11-13](https://www.bilibili.com/video/BV19iCtBCEaq/) | BV19iCtBCEaq | [Triadica/shader-bg/tree/0.0.2](https://github.com/Triadica/shader-bg/tree/0.0.2) |  |
| 2025-10-29 | [用 Shader 做桌面背景动画的尝试](https://www.bilibili.com/video/BV12hyWBsEEJ/) | BV12hyWBsEEJ | [Triadica/shader-bg/tree/0.0.1](https://github.com/Triadica/shader-bg/tree/0.0.1) |  |
| 2025-10-23 | [台风眼花纹的球](https://www.bilibili.com/video/BV1uusGzAEX2/) | BV1uusGzAEX2 | — |  |
| 2025-05-11 | [Game On(React Native Skia 更新)](https://www.bilibili.com/video/BV1Fy5FzWENG/) | BV1Fy5FzWENG | — | [https://www.youtube.com/watch?v=t9t-VXwIc4I](https://www.youtube.com/watch?v=t9t-VXwIc4I) |
| 2024-09-22 | [WebGPU Compute Shader 新手教程(机翻校对)](https://www.bilibili.com/video/BV13YtUeXEmw/) | BV13YtUeXEmw | — | [https://www.youtube.com/watch?v=47bgA5TQwmc](https://www.youtube.com/watch?v=47bgA5TQwmc) |
| 2024-09-03 | [两分钟解释 React Native WebGPU](https://www.bilibili.com/video/BV1FTHxeDEjS/) | BV1FTHxeDEjS | — | [https://www.youtube.com/watch?v=DQrO2LFnrOw](https://www.youtube.com/watch?v=DQrO2LFnrOw)、[https://x.com/kacperkapusciak/status/1830984267113087205](https://x.com/kacperkapusciak/status/1830984267113087205) |
| 2024-07-06 | [Use.GPU - Declarative_Reactive 3D Graphics by Steven Wittens(机翻校对)](https://www.bilibili.com/video/BV174421D7o4/) | BV174421D7o4 | — | [https://www.youtube.com/watch?v=TAQ7yBLRZ3U](https://www.youtube.com/watch?v=TAQ7yBLRZ3U) |
| 2024-05-26 | [(another variant)Shader Art Coding Introduction](https://www.bilibili.com/video/BV12x4y1n7s6/) | BV12x4y1n7s6 | — | [https://www.shadertoy.com/view/lXd3zS](https://www.shadertoy.com/view/lXd3zS) |
| 2023-12-17 | [关于 compute.toys 用法的记录和介绍](https://www.bilibili.com/video/BV1rQ4y1g7pT/) | BV1rQ4y1g7pT | — | [https://compute.toys/view/910](https://compute.toys/view/910) |
| 2023-05-13 | [WebGPU 新闻汇编 2023-05](https://www.bilibili.com/video/BV18s4y1Q7Bm/) | BV18s4y1Q7Bm | — | [https://twitter.com/Ta_nush/status/1656670709119328257](https://twitter.com/Ta_nush/status/1656670709119328257)、[https://twitter.com/wrightwrighter/status/1654062685107961858](https://twitter.com/wrightwrighter/status/1654062685107961858)、[https://twitter.com/Michael_Moroz_/status/1656841157702299648](https://twitter.com/Michael_Moroz_/status/1656841157702299648)、[https://twitter.com/Michael_Moroz_/statu](https://twitter.com/Michael_Moroz_/statu) |
| 2023-04-02 | [Triadica 开发记录： WGSL Shadertoy 更新，Lagopus 介绍](https://www.bilibili.com/video/BV1jX4y1k7PU/) | BV1jX4y1k7PU | [Triadica/lagopus.ts](https://github.com/Triadica/lagopus.ts) | [https://webgpufundamentals.org/webgpu/lessons/webgpu-from-webgl.html](https://webgpufundamentals.org/webgpu/lessons/webgpu-from-webgl.html)、[https://www.w3.org/TR/webgpu/](https://www.w3.org/TR/webgpu/)、[https://alain.xyz/blog/raw-webgpu](https://alain.xyz/blog/raw-webgpu)、[https://r.tiye.me/Triadica](https://r.tiye.me/Triadica) |
| 2023-03-19 | [WGSL Shadertoy 小工具展示](https://www.bilibili.com/video/BV14s4y1p7Ts/) | BV14s4y1p7Ts | — | [https://r.tiye.me/Triadica/wgsl-shadertoy/](https://r.tiye.me/Triadica/wgsl-shadertoy/)、[https://alain.xyz/blog/raw-webgpu](https://alain.xyz/blog/raw-webgpu)、[https://developer.chrome.com/docs/web-platform/webgpu/#use](https://developer.chrome.com/docs/web-platform/webgpu/#use) |
| 2023-03-12 | [由 Zed 编辑器 GPU 渲染介绍展开](https://www.bilibili.com/video/BV1t24y1g7fv/) | BV1t24y1g7fv | — | [https://zed.dev/blog/videogame](https://zed.dev/blog/videogame)、[https://www.chromium.org/developers/design-documents/gpu-accelerated-compositing-in-chrome/](https://www.chromium.org/developers/design-documents/gpu-accelerated-compositing-in-chrome/) |
| 2022-08-04 | [乞巧节 WebGL 花艺](https://www.bilibili.com/video/BV1vG4y1v7y2/) | BV1vG4y1v7y2 | — | [https://r.tiye.me/Triadica/triadica-space/?effect=off&tab=rose&hide-tabs=true](https://r.tiye.me/Triadica/triadica-space/?effect=off&tab=rose&hide-tabs=true) |
| 2022-06-30 | [shader 孔明灯（模仿 teamlab）](https://www.bilibili.com/video/BV1Rr4y1g7V8/) | BV1Rr4y1g7V8 | — |  |
| 2022-06-24 | [shader 万花筒实现原理介绍](https://www.bilibili.com/video/BV1eZ4y1i78c/) | BV1eZ4y1i78c | — |  |
| 2022-06-13 | [Shader 实现万花筒（重复多，建议拖进度条浏览](https://www.bilibili.com/video/BV1XY4y1G7yK/) | BV1XY4y1G7yK | — | [https://r.tiye.me/Phlox-GL/shader-kneading/?image=input](https://r.tiye.me/Phlox-GL/shader-kneading/?image=input) |
| 2022-05-07 | [演示一份很新手的 WebGL Shader 代码](https://www.bilibili.com/video/BV1iZ4y1h7xM/) | BV1iZ4y1h7xM | [minimal-xyz/minimal-webgl-shader](https://github.com/minimal-xyz/minimal-webgl-shader) |  |
| 2022-03-19 | [Three.js Tutorial on Shaders (beginners)](https://www.bilibili.com/video/BV1uR4y1c78o/) | BV1uR4y1c78o | — | [https://www.youtube.com/watch?v=C8Cuwq1eqDw](https://www.youtube.com/watch?v=C8Cuwq1eqDw) |

## 程序化图案与粒子（万花筒/烟花/球面/默比乌斯/庞加莱圆盘）

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2025-09-20 | [花环](https://www.bilibili.com/video/BV1sepQzhEU2/) | BV1sepQzhEU2 | — |  |
| 2025-09-17 | [魔力弹珠](https://www.bilibili.com/video/BV1iap8zpEUq/) | BV1iap8zpEUq | — |  |
| 2025-07-07 | [球壳在引力中震荡试验](https://www.bilibili.com/video/BV1hz32zaEDx/) | BV1hz32zaEDx | — |  |
| 2025-07-05 | [球壳内粒子碰撞试验](https://www.bilibili.com/video/BV1bX3DzuEvd/) | BV1bX3DzuEvd | — |  |
| 2025-05-24 | [嵌套球面默比乌斯变换](https://www.bilibili.com/video/BV1o5jtzeEmB/) | BV1o5jtzeEmB | — |  |
| 2025-05-12 | [王心凌画质(VR视角2D)](https://www.bilibili.com/video/BV1h179zAEV6/) | BV1h179zAEV6 | [Memkits/bilibili-viewer](https://github.com/Memkits/bilibili-viewer) |  |
| 2025-05-02 | [纸糊的夜景](https://www.bilibili.com/video/BV1MFV3zFEF6/) | BV1MFV3zFEF6 | — |  |
| 2025-03-29 | [赛博赏花](https://www.bilibili.com/video/BV1P1ZwYPEcm/) | BV1P1ZwYPEcm | — |  |
| 2025-03-23 | [大屋顶看樱花](https://www.bilibili.com/video/BV1m4XhYgEDc/) | BV1m4XhYgEDc | — |  |
| 2025-03-12 | [冷焰火](https://www.bilibili.com/video/BV1rnQ5YjE76/) | BV1rnQ5YjE76 | — |  |
| 2025-03-11 | [粒子小旋涡特例](https://www.bilibili.com/video/BV1C7RvYSEzC/) | BV1C7RvYSEzC | — |  |
| 2025-03-06 | [假花+默比乌斯变换](https://www.bilibili.com/video/BV1mJRTYyEHD/) | BV1mJRTYyEHD | — |  |
| 2025-03-04 | [默比乌斯变换是保角的](https://www.bilibili.com/video/BV1fi9HYKEh1/) | BV1fi9HYKEh1 | — |  |
| 2025-02-28 | [立方体坠落图案](https://www.bilibili.com/video/BV1onXUYMESX/) | BV1onXUYMESX | — |  |
| 2025-02-27 | [Mobius 变换网格](https://www.bilibili.com/video/BV1wf9PYtE5h/) | BV1wf9PYtE5h | — |  |
| 2025-02-20 | [放烟花](https://www.bilibili.com/video/BV1rhAsezEY4/) | BV1rhAsezEY4 | — |  |
| 2025-02-12 | [赛博打铁花, 带状 (视野较晃)](https://www.bilibili.com/video/BV1hAKjeBEcX/) | BV1hAKjeBEcX | — |  |
| 2025-02-12 | [赛博打铁花(视野较晃)](https://www.bilibili.com/video/BV1dXKLe5EkG/) | BV1dXKLe5EkG | — |  |
| 2024-11-17 | [塑料雪花素材](https://www.bilibili.com/video/BV1XqUjYaEUm/) | BV1XqUjYaEUm | — | [https://webgpu.art/lutra-crafts/?tab=snowing](https://webgpu.art/lutra-crafts/?tab=snowing) |
| 2024-11-10 | [菱形十二面体镜面素材](https://www.bilibili.com/video/BV1qrmzYNEts/) | BV1qrmzYNEts | — | [https://webgpu.art/soluble/?tab=rhombic-mirror](https://webgpu.art/soluble/?tab=rhombic-mirror) |
| 2024-07-27 | [糟糕, 世界变成 Low Poly 了](https://www.bilibili.com/video/BV1vZ421N7GK/) | BV1vZ421N7GK | — |  |
| 2024-06-25 | [球面反射素材(8+1)](https://www.bilibili.com/video/BV1Yi421e7RQ/) | BV1Yi421e7RQ | — | [https://webgpu.art/soluble/?tab=sphere-mirror](https://webgpu.art/soluble/?tab=sphere-mirror) |
| 2024-06-01 | [万花筒菱形反射试验](https://www.bilibili.com/video/BV1eM4m1z7BL/) | BV1eM4m1z7BL | — |  |
| 2024-05-31 | [万花筒小角度试验](https://www.bilibili.com/video/BV1fS411N71d/) | BV1fS411N71d | — | [https://www.bilibili.com/video/BV1kn4y1R7oC/?spm_id_from=333.880.my_history.page.click&vd_source=856977e0dfd83a275bdad8d030c9115d](https://www.bilibili.com/video/BV1kn4y1R7oC/?spm_id_from=333.880.my_history.page.click&vd_source=856977e0dfd83a275bdad8d030c9115d) |
| 2024-05-27 | [镜面图案(但是个 Bug)](https://www.bilibili.com/video/BV1Zb421v7JL/) | BV1Zb421v7JL | — |  |
| 2024-05-05 | [六边形万花筒涟漪](https://www.bilibili.com/video/BV17M4m1d7Er/) | BV17M4m1d7Er | — | [https://webgpu.art/soluble/?tab=ripple&hide-tabs=true&interval=0](https://webgpu.art/soluble/?tab=ripple&hide-tabs=true&interval=0) |
| 2024-05-04 | [五边形万花筒流动](https://www.bilibili.com/video/BV1aD421P7yT/) | BV1aD421P7yT | — | [https://webgpu.art/soluble/?tab=clocking&hide-tabs=true&interval=0](https://webgpu.art/soluble/?tab=clocking&hide-tabs=true&interval=0) |
| 2024-04-17 | [七边形万花筒图案](https://www.bilibili.com/video/BV1em411U71y/) | BV1em411U71y | [Triadica/soluble](https://github.com/Triadica/soluble) |  |
| 2024-04-13 | [五边形万花筒](https://www.bilibili.com/video/BV1Dm421L7M4/) | BV1Dm421L7M4 | [Triadica/soluble](https://github.com/Triadica/soluble) | [https://webgpu.art/soluble/?tab=kaleidoscope&interval=0&hide-tabs=true](https://webgpu.art/soluble/?tab=kaleidoscope&interval=0&hide-tabs=true) |
| 2023-11-20 | [粒子测试微调(FEDAY 后前)](https://www.bilibili.com/video/BV1XN411T7pi/) | BV1XN411T7pi | — |  |
| 2023-11-19 | [粒子文字图案试验微调(FEDAY)](https://www.bilibili.com/video/BV1Hj411J7NX/) | BV1Hj411J7NX | — |  |
| 2023-11-18 | [粒子效果试验](https://www.bilibili.com/video/BV18u4y1L7bo/) | BV18u4y1L7bo | — |  |
| 2023-11-14 | [粒子球壳内喷泉碰撞试验](https://www.bilibili.com/video/BV1Ew411W7Ct/) | BV1Ew411W7Ct | — |  |
| 2023-11-14 | [粒子碰撞四叶草图案](https://www.bilibili.com/video/BV1gC4y1j7k9/) | BV1gC4y1j7k9 | — | [https://webgpu.art/protea/?tab=bounce](https://webgpu.art/protea/?tab=bounce) |
| 2023-10-29 | [十万以内素数转换路径3D图形](https://www.bilibili.com/video/BV1Ze41197Ar/) | BV1Ze41197Ar | — |  |
| 2023-07-06 | [二次炸裂烟花图案试验](https://www.bilibili.com/video/BV15k4y1K7EM/) | BV15k4y1K7EM | — |  |
| 2023-06-29 | [烟花图案试验4K重制](https://www.bilibili.com/video/BV1CV4y1h7AQ/) | BV1CV4y1h7AQ | — |  |
| 2022-08-23 | [Boyd-Maxwell 2D circle packing，Poincaré Disc 堆积 3D 投影（ShaderToy 转）](https://www.bilibili.com/video/BV1ha41197v6/) | BV1ha41197v6 | — | [https://www.shadertoy.com/view/WdGBz3](https://www.shadertoy.com/view/WdGBz3) |
| 2022-08-23 | [庞加莱圆盘图案，Poincaré Disc（ShaderToy 转）](https://www.bilibili.com/video/BV1q14y1t7GG/) | BV1q14y1t7GG | — | [https://www.shadertoy.com/view/NlSyRd](https://www.shadertoy.com/view/NlSyRd)、[https://twitter.com/stevejtrettel/status/1515110952936501254](https://twitter.com/stevejtrettel/status/1515110952936501254) |
| 2022-06-20 | [关于 Poincaré Disc 画图案的一些碎碎念](https://www.bilibili.com/video/BV1ov4y1g7LY/) | BV1ov4y1g7LY | [Phlox-GL/try-poincare-disc](https://github.com/Phlox-GL/try-poincare-disc) | [https://en.wikipedia.org/wiki/Hyperbolic_geometry#Models_of_the_hyperbolic_plane](https://en.wikipedia.org/wiki/Hyperbolic_geometry#Models_of_the_hyperbolic_plane) |

## VR / 手柄 / 空间交互 / visionOS

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2026-07-05 | [太空电梯(但是 AI 随便画的)](https://www.bilibili.com/video/BV12kTm6eEXJ/) | BV12kTm6eEXJ | [ShapeShading/vr-dive/tree/greddysnake/vr-dive/Demos/LunarSurface](https://github.com/ShapeShading/vr-dive/tree/greddysnake/vr-dive/Demos/LunarSurface) |  |
| 2026-04-11 | [VR 看正多胞体球极投影](https://www.bilibili.com/video/BV1khQMBRE3u/) | BV1khQMBRE3u | — | [https://x.com/mananself/status/2042604850811408563](https://x.com/mananself/status/2042604850811408563)、[https://zh.wikipedia.org/wiki/%E6%AD%A3%E4%BA%94%E8%83%9E%E4%BD%93](https://zh.wikipedia.org/wiki/%E6%AD%A3%E4%BA%94%E8%83%9E%E4%BD%93)、[https://zh.wikipedia.org/zh-cn/%E5%9B%9B%E7%B6%AD%E8%B6%85%E6%AD%A3%E6%96%B9%E9%AB%94](https://zh.wikipedia.org/zh-cn/%E5%9B%9B%E7%B6%AD%E8%B6%85%E6%AD%A3%E6%96%B9%E9%AB%94)、[https://zh.wikipedia.org/wiki/%E6](https://zh.wikipedia.org/wiki/%E6) |
| 2026-04-02 | [3D 贪食蛇(改进二)](https://www.bilibili.com/video/BV1BA9wBqEmY/) | BV1BA9wBqEmY | — |  |
| 2026-03-31 | [3D 贪食蛇(改进)](https://www.bilibili.com/video/BV1D1XkBTEa9/) | BV1D1XkBTEa9 | — |  |
| 2026-03-28 | [3D贪食蛇](https://www.bilibili.com/video/BV1SaXVBpEz4/) | BV1SaXVBpEz4 | [Triadica/vr-dive/pull/3/changes](https://github.com/Triadica/vr-dive/pull/3/changes) |  |
| 2025-12-14 | [VR测试, 144 柄飞剑](https://www.bilibili.com/video/BV1d6miBmERV/) | BV1d6miBmERV | — | [https://www.bilibili.com/video/BV1VKwNewEuU/](https://www.bilibili.com/video/BV1VKwNewEuU/) |
| 2025-12-06 | [VR 俄罗斯方块试玩](https://www.bilibili.com/video/BV1wY2RBGEyC/) | BV1wY2RBGEyC | [Triadica/vr-dive/tree/pagoda](https://github.com/Triadica/vr-dive/tree/pagoda) |  |
| 2025-11-29 | [测试手柄, 晕车勿入](https://www.bilibili.com/video/BV1WiSFBaEzh/) | BV1WiSFBaEzh | [Triadica/vr-drive](https://github.com/Triadica/vr-drive) |  |
| 2025-11-26 | [VR PongWar 试验](https://www.bilibili.com/video/BV1MpUvBNE8k/) | BV1MpUvBNE8k | [Triadica/vr-dive](https://github.com/Triadica/vr-dive) |  |
| 2025-11-23 | [VR 测试手柄, 晕车勿入](https://www.bilibili.com/video/BV1F2UNBTEMm/) | BV1F2UNBTEMm | — |  |
| 2025-10-24 | [B站"丐版" visionOS 客户端](https://www.bilibili.com/video/BV1aWspzaEuw/) | BV1aWspzaEuw | [Memkits/bilibili-viewer](https://github.com/Memkits/bilibili-viewer) | [https://developer.apple.com/cn/videos/play/wwdc2019/404/](https://developer.apple.com/cn/videos/play/wwdc2019/404/) |
| 2025-05-09 | [VR 手搓烟花](https://www.bilibili.com/video/BV1XHVDz7EAh/) | BV1XHVDz7EAh | — |  |
| 2024-03-03 | [手柄操作 3D 视野功能演示(基于 Protea 页面)](https://www.bilibili.com/video/BV1Kz421Q7FT/) | BV1Kz421Q7FT | — | [https://webgpu.art/protea/?tabs=lamps&gamepad=true&mode=dev&threshold=0.2&interval=8](https://webgpu.art/protea/?tabs=lamps&gamepad=true&mode=dev&threshold=0.2&interval=8)、[https://samiare.github.io/Controller.js/](https://samiare.github.io/Controller.js/)、[https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API](https://developer.mozilla.org/en-US/docs/Web/API/Gamepad_API/Using_the_Gamepad_API) |
| 2022-09-22 | [Touch Control 三维视角控制组件的演示介绍](https://www.bilibili.com/video/BV1fY4y1N7gu/) | BV1fY4y1N7gu | — |  |

## 元胞自动机与规则生成

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2025-12-11 | [三仙归洞 / 字典序分数索引](https://www.bilibili.com/video/BV1jem3B1EaR/) | BV1jem3B1EaR | [Cumulo/lexicon-fractional-index.mbt](https://github.com/Cumulo/lexicon-fractional-index.mbt) | [https://r.tiye.me/Cumulo/demo-lexicon-fractional-index/](https://r.tiye.me/Cumulo/demo-lexicon-fractional-index/)、[https://observablehq.com/@dgreensp/implementing-fractional-indexing](https://observablehq.com/@dgreensp/implementing-fractional-indexing) |
| 2024-11-09 | [元胞菌子机(第五弹)（含闪烁画面）](https://www.bilibili.com/video/BV1EZDiYqEze/) | BV1EZDiYqEze | — | [https://webgpu.art/fungi-collection/](https://webgpu.art/fungi-collection/) |
| 2024-10-27 | ["元胞菌子机"代码实现的说明](https://www.bilibili.com/video/BV1sd1uYxEXe/) | BV1sd1uYxEXe | [WebGPU-Art/fungi/tree/expriment](https://github.com/WebGPU-Art/fungi/tree/expriment) | [https://webgpu.art/fungi-collection/](https://webgpu.art/fungi-collection/) |
| 2024-10-26 | [元胞菌子机(第四弹)（含闪烁画面）](https://www.bilibili.com/video/BV1Jq14YaEiw/) | BV1Jq14YaEiw | — | [https://webgpu.art/fungi-collection](https://webgpu.art/fungi-collection) |
| 2024-10-26 | [元胞菌子机(第三弹)（含闪烁画面）](https://www.bilibili.com/video/BV1jr14YfEdV/) | BV1jr14YfEdV | — | [https://webgpu.art/fungi-collection](https://webgpu.art/fungi-collection) |
| 2024-10-26 | [元胞菌子机(第二弹)（含闪烁画面）](https://www.bilibili.com/video/BV1AG1tYBE8n/) | BV1AG1tYBE8n | — | [https://webgpu.art/fungi-collection](https://webgpu.art/fungi-collection) |
| 2024-10-21 | [元胞菌子机（含闪烁画面）](https://www.bilibili.com/video/BV1cgy7YKEED/) | BV1cgy7YKEED | — | [https://webgpu.art/fungi](https://webgpu.art/fungi) |
| 2021-09-03 | [2048 游戏重复"上右下左"会怎样?](https://www.bilibili.com/video/BV12w411f7Zv/) | BV12w411f7Zv | — |  |
| 2021-03-27 | [生命游戏变种的玩法的一个工具(life-patterns)](https://www.bilibili.com/video/BV1xN411X7zh/) | BV1xN411X7zh | — |  |

## Generative UI 与创作工具

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2026-05-30 | [A2UI 思路的 edn-renderer 小工具](https://www.bilibili.com/video/BV1DFVV6oEQP/) | BV1DFVV6oEQP | [Erigeron/edn-renderer/tree/renderers](https://github.com/Erigeron/edn-renderer/tree/renderers)、[worktools/cirru-edn-relay/tree/multi-channel](https://github.com/worktools/cirru-edn-relay/tree/multi-channel) | [https://a2ui.org/](https://a2ui.org/) |
| 2025-08-23 | [糟糕! AI 写起代码比我强多了!](https://www.bilibili.com/video/BV11We6zZEMJ/) | BV11We6zZEMJ | [Respo/ruled-router.rs/tree/enum](https://github.com/Respo/ruled-router.rs/tree/enum)、[jimengio/router-code-generator](https://github.com/jimengio/router-code-generator) | [https://crates.io/crates/ruled-router](https://crates.io/crates/ruled-router)、[https://docs.rs/argh/latest/argh/](https://docs.rs/argh/latest/argh/) |
| 2025-07-12 | [我负责胡说八道, AI 负责瞎编乱画](https://www.bilibili.com/video/BV1S5u7zuEnD/) | BV1S5u7zuEnD | — |  |
| 2025-04-19 | [神笔码良](https://www.bilibili.com/video/BV1DU5xz1ErJ/) | BV1DU5xz1ErJ | — |  |
| 2025-04-16 | [关于 Warp 小贵程序员不想买这件事](https://www.bilibili.com/video/BV1GVogYPE3x/) | BV1GVogYPE3x | [Termina/macrophylla](https://github.com/Termina/macrophylla) | [https://www.warp.dev/](https://www.warp.dev/) |

## 几何与数学可视化（四元数/4D 投影/球极投影）

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2025-01-12 | [Caterfoil: 投影产生形变的两个例子](https://www.bilibili.com/video/BV1bhcueqEmE/) | BV1bhcueqEmE | — | [https://webgpu.art/caterfoil.mbt/?tab=sphere-tess](https://webgpu.art/caterfoil.mbt/?tab=sphere-tess)、[https://webgpu.art/caterfoil.mbt/?tab=cubic-array](https://webgpu.art/caterfoil.mbt/?tab=cubic-array) |
| 2025-01-01 | [4D 超立方体固定位置视角移动试验](https://www.bilibili.com/video/BV1ZnrcYkE4U/) | BV1ZnrcYkE4U | — | [https://webgpu.art/caterfoil.mbt/](https://webgpu.art/caterfoil.mbt/) |
| 2024-12-29 | [Caterfoil 开发记录: 宽线段, MoonBit 封装的案例演示](https://www.bilibili.com/video/BV1KM6hYgEDH/) | BV1KM6hYgEDH | [WebGPU-Art/caterfoil.mbt/tree/boilerplate](https://github.com/WebGPU-Art/caterfoil.mbt/tree/boilerplate) |  |
| 2024-12-25 | [Caterfoil 绘制的分形树](https://www.bilibili.com/video/BV1C4CvYWEoU/) | BV1C4CvYWEoU | [WebGPU-Art/caterfoil.mbt](https://github.com/WebGPU-Art/caterfoil.mbt) |  |
| 2024-12-08 | [用 VR 试验解释 4D 投影到 2D 屏幕的原理](https://www.bilibili.com/video/BV1GVqnYLEN8/) | BV1GVqnYLEN8 | — |  |
| 2024-12-06 | [Caterfoil: 四维空间 hypercube 投影到二维屏幕试验](https://www.bilibili.com/video/BV1dei6YBEkQ/) | BV1dei6YBEkQ | [WebGPU-Art/caterfoil.ts](https://github.com/WebGPU-Art/caterfoil.ts) | [https://webgpu.art/caterfoil.ts/](https://webgpu.art/caterfoil.ts/) |
| 2023-10-22 | [通过两次反射来理解旋转的思路的一个演示(几何代数的学习笔记)](https://www.bilibili.com/video/BV1Ey4y1P782/) | BV1Ey4y1P782 | — | [https://marctenbosch.com/quaternions/#h_5](https://marctenbosch.com/quaternions/#h_5)、[https://webgpu.art/play-rotor/](https://webgpu.art/play-rotor/)、[https://www.bilibili.com/video/BV1R54y167is/?spm_id_from=333.337.search-card.all.click&vd_source=856977e0dfd83a275bdad8d030c9115d](https://www.bilibili.com/video/BV1R54y167is/?spm_id_from=333.337.search-card.all.click&vd_source=856977e0dfd83a275bdad8d030c9115d)、[https://zhuanlan.zhihu.com/p/115276808](https://zhuanlan.zhihu.com/p/115276808) |
| 2022-06-03 | [用空间向量计算三维旋转的演示](https://www.bilibili.com/video/BV1HY411g7V8/) | BV1HY411g7V8 | — |  |
| 2022-05-08 | [尝试用空间向量计算透视投影的演示](https://www.bilibili.com/video/BV1t5411d7iU/) | BV1t5411d7iU | — | [https://r.tiye.me/Quatrefoil-GL/expain-perspective-projection/](https://r.tiye.me/Quatrefoil-GL/expain-perspective-projection/) |
| 2022-03-13 | [四元数乘法和三维绕轴旋转过程的一个截面演示](https://www.bilibili.com/video/BV14U4y1o7Au/) | BV14U4y1o7Au | — | [https://r.tiye.me/Quatrefoil-GL/play-quaternion-grid/](https://r.tiye.me/Quatrefoil-GL/play-quaternion-grid/) |
| 2021-06-25 | [a visualization of Quaternion Multiplication in Three.js](https://www.bilibili.com/video/BV1ib4y1C7GK/) | BV1ib4y1C7GK | — |  |
| 2021-06-23 | [四元数乘法可视化（Pad 操作）](https://www.bilibili.com/video/BV1if4y1t7Yq/) | BV1if4y1t7Yq | [Quatrefoil-GL/play-quaternion-multiply](https://github.com/Quatrefoil-GL/play-quaternion-multiply) |  |
| 2021-05-14 | [three.js 演示四元数乘法旋转原理（旧视频，建议看改进 Pad 演示版本）](https://www.bilibili.com/video/BV1YQ4y1o7ga/) | BV1YQ4y1o7ga | [Quamolit/quatrefoil.calcit](https://github.com/Quamolit/quatrefoil.calcit) |  |

## 框架与创作工具 demo（Three.js/PixiJS/Triadica/Caterfoil/Protea/Quatrefoil/Phlox）

| 时间 | 视频 | BV 号 | 仓库/代码 | 在线 demo / 参考 |
|---|---|---|---|---|
| 2023-11-26 | [Protea TypeScript 用法演示和介绍](https://www.bilibili.com/video/BV12b4y1T7AB/) | BV12b4y1T7AB | [Triadica/protea-ts-workflow](https://github.com/Triadica/protea-ts-workflow) |  |
| 2023-01-17 | [Triadica 2022 作品串烧](https://www.bilibili.com/video/BV1cK411k7VF/) | BV1cK411k7VF | — |  |
| 2022-09-21 | [Triadica 练习：螺旋花朵](https://www.bilibili.com/video/BV15G411g7Zf/) | BV15G411g7Zf | — |  |
| 2022-09-03 | [Triadica 开发记录：Tube 和 Brush 线条](https://www.bilibili.com/video/BV1je4y1o7Hd/) | BV1je4y1o7Hd | — |  |
| 2022-08-18 | [Triadica TypeScript 开发记录](https://www.bilibili.com/video/BV14P411j7Dr/) | BV14P411j7Dr | [Triadica/triadica.ts](https://github.com/Triadica/triadica.ts)、[Triadica/triadica-ts-workflow](https://github.com/Triadica/triadica-ts-workflow) |  |
| 2022-07-23 | [Triadica 实现的四元数分形小工具](https://www.bilibili.com/video/BV1re4y197bG/) | BV1re4y197bG | [Triadica/play-quaternion-fractal](https://github.com/Triadica/play-quaternion-fractal) | [https://r.tiye.me/Triadica/play-quaternion-fractal/](https://r.tiye.me/Triadica/play-quaternion-fractal/) |
| 2022-07-13 | [Triadica 如何绘制图形的一个演示](https://www.bilibili.com/video/BV14N4y1T7KV/) | BV14N4y1T7KV | [Triadica/triadica-workflow](https://github.com/Triadica/triadica-workflow) | [https://r.tiye.me/Triadica/guidebook/](https://r.tiye.me/Triadica/guidebook/) |
| 2022-07-09 | [Triadica 开发记录：组件性能优化，文档页](https://www.bilibili.com/video/BV19B4y1H7wi/) | BV19B4y1H7wi | — |  |
| 2022-06-24 | [Triadica 开发记录：自由旋转视角的能力和实现](https://www.bilibili.com/video/BV1T3411w7dJ/) | BV1T3411w7dJ | — |  |
| 2022-06-04 | [Triadica Space 开发记录：关于 WebGL 学习和试验（闲扯）](https://www.bilibili.com/video/BV1cB4y197rg/) | BV1cB4y197rg | — |  |
| 2022-04-30 | [Phlox 框架介绍，基于 pixi.js 的画布绘图交互组件](https://www.bilibili.com/video/BV1tY411w7p8/) | BV1tY411w7p8 | — |  |
| 2022-01-18 | [CRDTs and the Quest for Distributed Consistency](https://www.bilibili.com/video/BV1ua411m7iW/) | BV1ua411m7iW | — | [https://www.youtube.com/watch?v=B5NULPSiOGw](https://www.youtube.com/watch?v=B5NULPSiOGw) |
| 2021-07-05 | [Quatrefoil 开发记录：螺线控制 Hopf 纤维丛，等](https://www.bilibili.com/video/BV1if4y1b7cg/) | BV1if4y1b7cg | — |  |
| 2021-06-25 | [Quatrefoil 操作控制讲解](https://www.bilibili.com/video/BV1Gy4y1M7sf/) | BV1Gy4y1M7sf | — |  |
| 2021-06-22 | [Quatrefoil 开发记录：飞（改进操作）](https://www.bilibili.com/video/BV1FK4y1g7oH/) | BV1FK4y1g7oH | — |  |
| 2021-06-21 | [Quatrefoil 开发记录：飞](https://www.bilibili.com/video/BV1CM4y1u7Sc/) | BV1CM4y1u7Sc | — |  |
| 2021-05-28 | [Quatrefoil 项目阶段回顾（21-05）](https://www.bilibili.com/video/BV1kN411Z7vR/) | BV1kN411Z7vR | — |  |
| 2021-05-19 | [Quatrefoil 开发记录: 支持 rotation](https://www.bilibili.com/video/BV1Jv411L7Tw/) | BV1Jv411L7Tw | — |  |
| 2021-05-04 | [Quatrefoil 开发记录: 快捷键移动(优化后)](https://www.bilibili.com/video/BV12A41137ks/) | BV12A41137ks | — |  |
| 2021-05-03 | [Quatrefoil 开发记录: 快捷键移动](https://www.bilibili.com/video/BV1u541137ii/) | BV1u541137ii | — |  |
| 2020-09-06 | [phlox 渲染旋转线条的演示](https://www.bilibili.com/video/BV1Sh411R7ef/) | BV1Sh411R7ef | — |  |
| 2020-06-08 | [phlox 轨道绘图探索06-09](https://www.bilibili.com/video/BV1754y1B7YW/) | BV1754y1B7YW | — |  |

## 说明

- 分类是研究入口，不代表最终文章结构。
- “仓库/代码”列提取自视频简介中明确出现的链接；“—”表示简介未给链接，不代表没有代码。
- 早期视频（2020—2021）多为框架/工具 demo，代码多在简介或作者仓库中，后续可逐条核对。