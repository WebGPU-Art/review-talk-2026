# 生成式艺术与编程：题叶公开视频历程原始资料

> 资料用途：作为经验分享文章的原始参考，不是最终成稿。
>
> 整理范围：以 B 站账号「题叶」（UID 14227306）的公开视频为主，优先选择与生成式艺术、图形学、编程语言、交互工具、WebGPU、Shader、VR 和 AI 编程有关的节点。
>
> 核验规则：视频标题、发布时间、简介和视频页中出现的代码链接优先采用；没有明确仓库链接的项目，标记为“待核对”，不把相似项目当作作者仓库。
>
> **2026-08-14 更新**：使用登录态（WBI 签名 + 账号 cookie）重新抓取账号全部 454 条公开投稿，归档于 `bilibili-upload-full.json`；图形学相关视频索引见 `graphics-video-raw.json/.md`，全量筛选表见 `chronology-screening-list.json/.md`。此前标注“BV 待补”的条目已补齐 BV 号，简介中的 GitHub 仓库/在线 demo 链接已首次提取。

## 一、历程主线概览

可以把这段经历概括成四条逐渐交汇的线：

1. **语言与工具**：从 ClojureScript、Respo、Calcit Editor 出发，尝试让代码结构、编辑器和运行时更贴近创作者的思考过程。
2. **数学与视觉**：通过 Mandelbrot、四元数分形、Mandelbox、Ray Marching、奇异吸引子等，把数学迭代直接变成可观看的图像。
3. **GPU 与浏览器**：从 WebGL/GLSL 逐步转向 WebGPU/WGSL，制作 ShaderToy 风格的实时实验和浏览器工具。
4. **交互与生成式系统**：将 Shader、VR、A2UI/Generative UI、AI agent 和结构化数据结合起来，探索“代码既是作品，也是工具”的工作方式。

## 二、按时间整理的节点

### 2017-04：ClojureScript、前端与 Respo

- 视频：[2017年函数式编程分享会](https://www.bilibili.com/video/BV1qx411m7F6/)
- 发布时间：2017-05-07（分享会发生于 2017-04-30）
- 视频内容概要：以 ClojureScript、前端开发和 Respo 为主题，属于后续 Calcit/结构化编程工具之前的语言与 UI 实践阶段。
- 代码/项目线索：Respo；Calcit 的早期前身和相关编辑器工具。
- 可提炼经验：函数式语言并不只是语法偏好，还会影响状态管理、UI 组件抽象和开发工具的形态。
- 代码仓库：**待从视频或个人历史仓库进一步核对**。

### 2020-08：Calcit Editor 集成 REPL

- 视频：[Calcit Editor 集成 REPL 执行 ClojureScript 的演示](https://www.bilibili.com/video/BV13a4y1J7Xv/)
- 发布时间：2020-08-08 19:19
- 视频内容概要：演示在 Calcit Editor 中集成 REPL，直接执行 ClojureScript。
- 代码/项目概要：编辑器负责结构化编辑，REPL 负责即时运行，两者形成“编辑—执行—反馈”的短循环。
- 可提炼经验：生成式艺术的创作效率，很大程度取决于反馈循环，而不只是渲染算法本身。
- 代码仓库：相关项目可追溯到 [Cirru/calcit-editor](https://github.com/Cirru/calcit-editor)，但需要以视频发布时的版本为准。

### 2021：Calcit 与不可变数据结构的可视化

- 相关视频线索：[Calcit Vector 结构增长演示](https://www.bilibili.com/video/BV1?search=Calcit%20Vector%20%E7%BB%93%E6%9E%84%E5%A2%9E%E9%95%BF%E6%BC%94%E7%A4%BA)（B 站搜索结果可见，具体 BV 号待补）
- 代码参考：[calcit-lang/explain-ternary-tree](https://github.com/calcit-lang/explain-ternary-tree)
- 内容概要：用动态演示解释向量、三叉树和结构共享；这类内容处在“编程语言实现”和“可视化解释工具”的交叉点。
- 可提炼经验：把抽象数据结构做成可交互的图形，比单纯讲实现细节更容易建立直觉；这也是生成式艺术中“用程序展示程序”的早期形态。
- 备注：视频页面和仓库的对应关系需要再用作者历史发布记录确认。

### 2021-06：Bret Victor 与可编程媒介

- 视频：[Bret Victor - Stop Drawing Dead Fish](https://www.bilibili.com/video/BV1fM4y1T73v/)
- 发布时间：2021-06-30
- 内容概要：转发并介绍 Bret Victor 关于交互、创作工具和媒介的演讲。
- 可提炼经验：这条线索解释了为什么后续作品反复强调即时反馈、可探索参数和工具本身的可塑性。
- 代码仓库：无明确仓库链接。

### 2021-09：用程序观察游戏规则

- 视频：[2048 游戏重复“上右下左”会怎样？](https://www.bilibili.com/video/BV12w411f7Zv/)
- 发布时间：2021-09-03
- 内容概要：观察一个简单游戏在固定输入序列下的状态变化。
- 可提炼经验：把规则、状态和时间步暴露出来，往往会产生介于实验、动画和游戏之间的视觉结果；生成式艺术不一定从复杂模型开始，简单规则也可以形成有趣的系统。
- 代码仓库：未提供。

### 2021-11：Rust 性能工具与工程化

- 视频：[bytehound 做 memory profiling 的一个记录](https://www.bilibili.com/video/BV1ur4y1y7Mu/)
- 发布时间：2021-11-09
- 视频中给出的代码：作者的 [gist](https://gist.github.com/jiyinyiyong/ba5f8ce538060218b1ad3eec797403c3)，以及工具 [koute/bytehound](https://github.com/koute/bytehound)。
- 内容概要：记录使用 memory profiler 分析 Rust 程序内存行为。
- 可提炼经验：生成式视觉项目很容易把注意力集中在画面上，但性能、内存和可诊断性决定了实验能不能变成可持续的工具。

### 2022：Calcit 语言、Rust 运行时与 JavaScript 输出

- 核心项目：[calcit-lang/calcit](https://github.com/calcit-lang/calcit)
- 项目概要：Calcit 是一种基于缩进的 ClojureScript 方言，在 Rust 中运行，并编译为 JavaScript ES Modules；代码以 Cirru/结构化快照形式组织。
- 公开资料：项目 README 说明了 `compact.cirru`、`deps.cirru`、模块加载和 JavaScript 输出方式；相关 Rust 包曾名为 `calcit_runner`。
- 可提炼经验：
  - 代码可以被当成结构化数据，而不只是文本文件。
  - 语言、编辑器、依赖管理和 REPL 是一个整体。
  - 结构化表示对后来的 AI agent 也有帮助，因为它减少了纯文本排版和局部修改的成本。
- 文章可用表述：**“我一直在尝试把编程环境改造成一种更适合探索的媒介。”**

### 2023-03：WGSL Shadertoy 小工具

- 视频：[WGSL Shadertoy 小工具展示](https://www.bilibili.com/video/BV14s4y1p7Ts/)
- 发布时间：2023-03-19 17:45
- 视频时长：约 14 分 57 秒
- 工具页面：[Triadica/wgsl-shadertoy](https://r.tiye.me/Triadica/wgsl-shadertoy/)
- 参考资料：[Raw WebGPU](https://alain.xyz/blog/raw-webgpu)
- 内容概要：在浏览器中运行 WGSL Shader，提供接近 Shadertoy 的实时实验环境；视频页明确提到需要使用支持 WebGPU 的 Chrome Canary 配置。
- 代码概要：
  - 用 WebGPU 创建渲染设备和画布上下文。
  - 将 WGSL 片段着色器作为主要创作单元。
  - 以时间、分辨率等 uniform 驱动动画。
  - 通过浏览器直接预览和分享结果。
- 可提炼经验：从 GLSL/Shadertoy 迁移到 WGSL，不只是换一门 Shader 语言，而是把 GPU 编程带入浏览器原生 API 的新阶段。

### 2023-05：元胞自动机与代码实现说明

- 视频：[“元胞菌子机”代码实现的说明](https://www.bilibili.com/video/BV1sd1uYxEXe/)
- 发布时间：2024-10-27（视频页显示；相关作品/推荐链中另有 2023-05-21 的 Four Wing 视频，时间线需留意）
- 内容概要：解释一个以元胞/规则演化为基础的视觉程序如何实现。
- 代码概要：应重点关注网格状态、邻域规则、迭代更新、随机性和绘制之间的关系。
- 可提炼经验：元胞自动机是生成式艺术非常典型的入口：规则极少，结果复杂；程序员的工作不是逐帧画图，而是设计会产生图像的系统。
- 代码仓库：简介给出 [WebGPU-Art/fungi/tree/expriment](https://github.com/WebGPU-Art/fungi/tree/expriment)（2026-08-14 抓取确认）。

### 2023-06：四元数分形与 4K 重制

- 视频：[四元数分形，空中楼阁图案，4K重制](https://www.bilibili.com/video/BV1Ug4y1P7Dy/)
- 发布时间：2023-06-24 04:11
- 内容概要：通过四元数分形生成复杂的三维结构，并进行高分辨率重制。
- 代码概要：围绕分形迭代、空间变换、距离估计和 Ray Marching 展开；最终图像是数学函数与 Shader 迭代共同产生的结果。
- 可提炼经验：分形创作的关键不是“找到一个漂亮公式”，而是理解迭代次数、空间变换、着色、相机和采样之间的耦合。
- 代码仓库：简介未给链接（**待核对**）；相关工具链见 [Triadica/play-quaternion-fractal](https://github.com/Triadica/play-quaternion-fractal)、[Quatrefoil-GL/play-quaternion-multiply](https://github.com/Quatrefoil-GL/play-quaternion-multiply)。

### 2024-02：Cumulo 项目与方案比较

- 视频：[Calcit 开发记录：Cumulo 项目介绍以及一些方案对比](https://www.bilibili.com/video/BV1p6421u7S7/)
- BV 号：BV1p6421u7S7（2026-08-14 抓取确认）
- 发布时间：2024-02-09
- 内容概要：介绍 Cumulo 项目，并比较不同实现方案。
- 可提炼经验：生成式艺术项目常常需要同时处理状态同步、实时更新、浏览器端运行和开发体验；框架选择是创作系统的一部分。
- 代码仓库：**待从 Cumulo 项目历史仓库核对**。

### 2024-05：Calcit 插件的 AnyRef 结构

- 视频：[Calcit 开发记录：插件的 AnyRef 结构](https://www.bilibili.com/video/BV18w4m1D73q/)
- BV 号：BV18w4m1D73q（2026-08-14 抓取确认）
- 发布时间：2024-05-19
- 内容概要：讨论插件系统中 AnyRef 结构的设计。
- 可提炼经验：当语言、编辑器、插件和运行时需要互操作时，类型边界和动态引用机制会直接影响扩展能力；这部分是“创作工具工程化”的重要节点。
- 代码仓库：**待核对**。

### 2025-03：WGSL / Shader 片段的可复用实验

- 公开代码：[spherical-pole.wgsl gist](https://gist.github.com/tiye)
- 内容概要：将 Shader 片段作为独立、可复制、可在 WebGPU ShaderToy 页面运行的实验单元。
- 可提炼经验：把作品拆成小型 Shader 片段，有利于快速试验、复用参数和形成个人视觉词汇。

### 2026-03—04：VR、Shader 和 3D 贪食蛇

- 视频：[3D贪食蛇](https://www.bilibili.com/video/BV1SaXVBpEz4/)、[3D 贪食蛇(改进)](https://www.bilibili.com/video/BV1D1XkBTEa9/)、[3D 贪食蛇(改进二)](https://www.bilibili.com/video/BV1BA9wBqEmY/)
- 发布时间：2026-03-28 至 2026-04-03
- 代码线索：[Triadica/vr-dive 的 PR](https://github.com/Triadica/vr-dive/pull/3/changes)
- 内容概要：在 3D 场景和 Shader/交互约束下实现贪食蛇，并连续迭代改进。
- 可提炼经验：同一个小项目连续做三个版本，能清楚展示“先做出可运行原型，再补几何、视角、控制和表现”的真实工作流。

### 2026-04：多面体镜面反射图案

- 视频：[多面体镜面反射图案](https://www.bilibili.com/video/BV1MrdfBRECk/)、[多面体镜面反射图案二](https://www.bilibili.com/video/BV1hCovBFEjR/)
- 发布时间：2026-04-19、2026-04-26
- 代码仓库：[WebGPU-Art/soluble](https://github.com/WebGPU-Art/soluble/)
- 内容概要：以多面体、镜面反射和空间重复构造程序化图案。
- 代码概要：典型技术包括 Signed Distance Function、空间折叠/重复、法线估计、反射模型和 Ray Marching。
- 可提炼经验：视觉结果不是单个 Shader 函数的产物，而是几何、光照、相机、采样和参数控制共同形成的系统。

### 2026-05：VR Ray Marching

- 视频：[VR RayMarching 更多图案](https://www.bilibili.com/video/BV1htGH62EiV/)
- 发布时间：2026-05-24 22:07
- 视频页明确给出的代码：`https://github.com/ShapeShading/vr-dive/tree/greddysnake`
- 参考：[ShaderToy](https://www.shadertoy.com/)
- 内容概要：将 Ray Marching 图案带入 VR/空间计算语境，使用 GLSL/ShaderToy 风格的图形实验。
- 可提炼经验：同一套隐式几何和着色技术，在平面屏幕、VR 双眼视图和空间交互中会面对不同的性能、尺度和交互问题。

### 2026-05：A2UI、Generative UI 与结构化渲染

- 视频：[A2UI 思路的 edn-renderer 小工具](https://www.bilibili.com/video/BV1DFVV6oEQP/)
- 发布时间：2026-05-30 22:45
- 视频页明确给出的代码：
  - [Erigeron/edn-renderer](https://github.com/Erigeron/edn-renderer/tree/renderers)
  - [worktools/cirru-edn-relay](https://github.com/worktools/cirru-edn-relay/tree/multi-channel)
  - [A2UI](https://a2ui.org/)
- 内容概要：探索用 EDN/结构化数据描述界面，再由 renderer 将其转成实际 UI；视频标签包括 A2UI、GenerativeUI 和 AI agent。
- 代码概要：
  - 用结构化数据表达 UI，而不是直接生成 HTML/组件源码。
  - 通过 relay 在不同通道传递事件和状态。
  - renderer 负责把数据解释成界面。
- 可提炼经验：这与生成式艺术有直接联系：生成器输出的可以不是像素，而是“场景描述、组件树、参数和行为”。

### 2026-05：Calcit 结构化编辑器回顾

- 视频：[Calcit 结构化编辑器回顾](https://www.bilibili.com/video/BV1Vs7wzdEaX/)
- BV 号：BV1Vs7wzdEaX（2026-08-14 抓取确认）
- 发布时间：2025-06-05
- 内容概要：回顾结构化编辑器的设计、历史和使用方式。
- 可提炼经验：从早期结构化编辑到今天的 AI/Generative UI，这条线始终围绕一个问题：如何让创作者直接操作更接近程序语义的结构，而不是在文本格式上消耗精力。
- 代码仓库：参考 [Cirru/calcit-editor](https://github.com/Cirru/calcit-editor) 和 [calcit-lang/calcit](https://github.com/calcit-lang/calcit)。

## 三、可以写成文章的阶段性结论

### 1. 从“写程序”到“设计会产生结果的规则”

早期的语言和编辑器实践关注的是如何表达程序；进入分形、元胞自动机和 Shader 阶段后，关注点变成如何设计一组规则，让系统自己生成复杂结果。生成式艺术的核心转变不是换成 GPU，而是从直接制作结果转向制作结果的生成机制。

### 2. 即时反馈比复杂框架更早决定创作体验

Calcit Editor + REPL、WGSL Shadertoy、ShaderToy、VR 原型都共享同一种工作方式：修改参数或代码，尽快看到结果。对生成式艺术来说，快速反馈让“调参”从工程调试变成创作过程。

### 3. 数学公式只是材料，视觉语言来自组合

Mandelbrot、四元数分形、Mandelbox、SDF、反射和 Ray Marching 都是材料。最终的视觉风格还取决于空间变换、相机、光照、颜色、时间、采样和交互参数。值得分享的不是某一个公式，而是如何把它们组合成可探索的系统。

### 4. 工具本身也可以成为作品

WGSL Shadertoy 小工具、Calcit Editor、edn-renderer 都不是单一视觉作品，而是“用于生成更多作品的工具”。这条方向适合文章作为主叙事：从做一个效果，到做一套可以持续产生效果的系统。

### 5. 结构化代码连接了编程语言、生成式 UI 和 AI agent

Calcit 的结构化快照、EDN renderer、A2UI 思路有共同点：把程序或界面表示为可查询、可变换的数据结构。这样既方便人类进行结构化编辑，也方便 AI agent 读取、修改和生成。

## 四、原始资料状态与仍需补充项

**2026-08-14 已完成：**

- ✅ 完整导出账号 454 条投稿（标题、BV 号、发布时间、时长、播放/弹幕、简介），见 `bilibili-upload-full.json`。
- ✅ 补齐此前“BV 待补”的条目：Lorenz/Chen/Four Wing 吸引子、牛顿分形、Quatrefoil Lorenz、Calcit Cumulo/AnyRef/结构化编辑器回顾等。
- ✅ 从简介中提取仓库/在线 demo 链接（共 37 条视频带 GitHub 链接），见 `graphics-video-raw.json`。
- ✅ 按标题/简介对全部 454 条做 keep / keep_adjacent / exclude 全量筛选，见 `chronology-screening-list.json/.md`。

**仍可继续补充：**

- 对每个“简介未给链接”的视频，继续检查作者 Gist、GitHub 组织、评论/置顶评论和 ShaderToy。
- 对已确认的代码仓库记录：创建时间、README 目的、主要目录、运行方式、视频对应的 commit/branch。
- 对长视频补充章节/时间戳；如果文章引用具体操作，应回看视频而不是只依据简介。
- 将“公开视频中明确说过的经验”和“根据项目推导出的文章观点”分开标注。

## 四之二、2026-08-14 新确认的代码节点

以下仓库链接均来自视频简介原文（2026-08-14 抓取），可作为文章/演示的“相关 demo”素材：

| 主题 | 视频 | 仓库 / demo |
|---|---|---|
| Mandelbox 切片 | [BV1eAKB6jEF4](https://www.bilibili.com/video/BV1eAKB6jEF4/) | [WebGPU-Art/nav-in-cube](https://github.com/WebGPU-Art/nav-in-cube) |
| Ray Marching（分支） | [BV1KdReBLEpj](https://www.bilibili.com/video/BV1KdReBLEpj/) | [Triadica/vr-dive/tree/greddysnake](https://github.com/Triadica/vr-dive/tree/greddysnake) |
| shader 桌面背景 | [BV12hyWBsEEJ](https://www.bilibili.com/video/BV12hyWBsEEJ/)、[BV19iCtBCEaq](https://www.bilibili.com/video/BV19iCtBCEaq/) | [Triadica/shader-bg](https://github.com/Triadica/shader-bg/tree/0.0.2) |
| 元胞菌子机 | [BV1sd1uYxEXe](https://www.bilibili.com/video/BV1sd1uYxEXe/) | [WebGPU-Art/fungi/tree/expriment](https://github.com/WebGPU-Art/fungi/tree/expriment) |
| VR 俄罗斯方块 | [BV1wY2RBGEyC](https://www.bilibili.com/video/BV1wY2RBGEyC/) | [Triadica/vr-dive/tree/pagoda](https://github.com/Triadica/vr-dive/tree/pagoda) |
| VR 手柄/飞剑 | [BV1MpUvBNE8k](https://www.bilibili.com/video/BV1MpUvBNE8k/)、[BV1d6miBmERV](https://www.bilibili.com/video/BV1d6miBmERV/) | [Triadica/vr-dive](https://github.com/Triadica/vr-dive) |
| VR 手柄输入 | [BV1WiSFBaEzh](https://www.bilibili.com/video/BV1WiSFBaEzh/) | [Triadica/vr-drive](https://github.com/Triadica/vr-drive) |
| VR 中绘制 Lorenz | [BV1mi4Se1E8s](https://www.bilibili.com/video/BV1mi4Se1E8s/) | [Triadica/immersive-triangle](https://github.com/Triadica/immersive-triangle) |
| 立方阵列分形 | [BV1Ch411N7Vw](https://www.bilibili.com/video/BV1Ch411N7Vw/) | [Triadica/soluble](https://github.com/Triadica/soluble) |
| 牛顿分形染色 | [BV1fZvxeQETT](https://www.bilibili.com/video/BV1fZvxeQETT/) | [WebGPU-Art/soluble](https://github.com/WebGPU-Art/soluble) |
| 牛顿分形（demo） | [BV1ZciGe7EZw](https://www.bilibili.com/video/BV1ZciGe7EZw/) | [webgpu.art/soluble/?tab=newton](https://webgpu.art/soluble/?tab=newton) |
| Apollonian（demo） | [BV13h5m6tEGW](https://www.bilibili.com/video/BV13h5m6tEGW/) | [repo.webgpu.art/soluble/?tab=apollonian-twist](https://repo.webgpu.art/soluble/?tab=apollonian-twist) |
| 四元数乘法可视化 | [BV1if4y1t7Yq](https://www.bilibili.com/video/BV1if4y1t7Yq/) | [Quatrefoil-GL/play-quaternion-multiply](https://github.com/Quatrefoil-GL/play-quaternion-multiply) |
| Caterfoil（4D 投影） | [BV1dei6YBEkQ](https://www.bilibili.com/video/BV1dei6YBEkQ/)、[BV1C4CvYWEoU](https://www.bilibili.com/video/BV1C4CvYWEoU/) | [WebGPU-Art/caterfoil.ts](https://github.com/WebGPU-Art/caterfoil.ts)、[WebGPU-Art/caterfoil.mbt](https://github.com/WebGPU-Art/caterfoil.mbt) |
| Protea 吸引子渲染 | [BV1ah4y197k1](https://www.bilibili.com/video/BV1ah4y197k1/)、[BV1TC4y1H7Co](https://www.bilibili.com/video/BV1TC4y1H7Co/) | [Triadica/protea](https://github.com/Triadica/protea) |
| Triadica 工具链 | [BV14P411j7Dr](https://www.bilibili.com/video/BV14P411j7Dr/) 等 | [Triadica/triadica.ts](https://github.com/Triadica/triadica.ts)、[Triadica/play-quaternion-fractal](https://github.com/Triadica/play-quaternion-fractal) |
| 三仙归洞/字典序索引 | [BV1jem3B1EaR](https://www.bilibili.com/video/BV1jem3B1EaR/) | [Cumulo/lexicon-fractional-index.mbt](https://github.com/Cumulo/lexicon-fractional-index.mbt) |
| Poincaré Disc | [BV1ov4y1g7LY](https://www.bilibili.com/video/BV1ov4y1g7LY/) | [Phlox-GL/try-poincare-disc](https://github.com/Phlox-GL/try-poincare-disc) |

## 五、来源索引

- [题叶 B 站投稿页](https://space.bilibili.com/14227306/upload/video)
- 本地归档：`bilibili-upload-full.json`（454 条）、`graphics-video-raw.json/.md`、`chronology-screening-list.json/.md`
- [题叶 GitHub Gists](https://gist.github.com/tiye)
- [calcit-lang/calcit](https://github.com/calcit-lang/calcit)
- [Cirru/calcit-editor](https://github.com/Cirru/calcit-editor)
- [WebGPU-Art/soluble](https://github.com/WebGPU-Art/soluble/)
- [WebGPU-Art/nav-in-cube](https://github.com/WebGPU-Art/nav-in-cube)
- [WebGPU-Art/fungi](https://github.com/WebGPU-Art/fungi)
- [WebGPU-Art/caterfoil.ts](https://github.com/WebGPU-Art/caterfoil.ts)
- [Triadica/vr-dive](https://github.com/Triadica/vr-dive)
- [Triadica/shader-bg](https://github.com/Triadica/shader-bg)
- [Triadica/protea](https://github.com/Triadica/protea)
- [Quatrefoil-GL/play-quaternion-multiply](https://github.com/Quatrefoil-GL/play-quaternion-multiply)
- [ShapeShading/vr-dive](https://github.com/ShapeShading/vr-dive)
- [Erigeron/edn-renderer](https://github.com/Erigeron/edn-renderer)
- [worktools/cirru-edn-relay](https://github.com/worktools/cirru-edn-relay)
- [题叶关于 Calcit 与 LLM 友好 CLI 的文章](https://segmentfault.com/a/1190000047533875)
