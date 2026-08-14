# 题叶公开视频：全量候选筛选表（重新抓取整理）

> 2026-08-14 使用登录态（WBI 签名 + 账号 cookie）抓取账号全部 **454 条公开投稿**，逐条按标题/简介做筛选。筛选表 JSON 见 `chronology-screening-list.json`，完整投稿归档见 `bilibili-upload-full.json`。

## 结果概览

| 分类 | 数量 | 说明 |
|---|---|---|
| keep · 图形学/生成式艺术主线 | 179 | 明细与分类见 [graphics-video-raw.md](./graphics-video-raw.md) |
| keep_adjacent · 邻近材料 | 14 | 方法论、AI 工具、生成式游戏、媒介思考 |
| exclude · 原神 | 55 | 原神游戏内容 |
| exclude · Calcit | 55 | Calcit/Calx 语言与编辑器开发记录 |
| exclude · Respo | 18 | Respo 前端框架 |
| exclude · 通用工程 | 133 | 性能工具、编译链、资料搬运等 |

## keep · 图形学主线（按分类汇总）

- **fractal**（35 条）：[Mandelbox 切片探索](https://www.bilibili.com/video/BV1eAKB6jEF4/)、[3D Apollonian Twist](https://www.bilibili.com/video/BV13h5m6tEGW/)、[Bifurcation 细节展示](https://www.bilibili.com/video/BV1Gx3Qz2Ezg/)、[Hopf 纤维丛图案其二](https://www.bilibili.com/video/BV1inXUYMEW6/)、[Hopf 纤维丛图案](https://www.bilibili.com/video/BV15FP7erEok/)、[Hyperbolic Helicoid 动效(还是有点晃)](https://www.bilibili.com/video/BV1oxANe3ESK/) …
- **shader-webgpu**（25 条）：[一些三维空间中的精度不足](https://www.bilibili.com/video/BV1v3NS62EPN/)、[VR RayMarching 更多图案](https://www.bilibili.com/video/BV1htGH62EiV/)、[Ray Marching 大法好!](https://www.bilibili.com/video/BV1KdReBLEpj/)、[多面体镜面反射图案二](https://www.bilibili.com/video/BV1hCovBFEjR/)、[多面体镜面反射图案](https://www.bilibili.com/video/BV1MrdfBRECk/)、[shader bg 项目阶段收尾](https://www.bilibili.com/video/BV1ae2HBaEn3/) …
- **vr-spatial**（14 条）：[太空电梯(但是 AI 随便画的)](https://www.bilibili.com/video/BV12kTm6eEXJ/)、[VR 看正多胞体球极投影](https://www.bilibili.com/video/BV1khQMBRE3u/)、[3D 贪食蛇(改进二)](https://www.bilibili.com/video/BV1BA9wBqEmY/)、[3D 贪食蛇(改进)](https://www.bilibili.com/video/BV1D1XkBTEa9/)、[3D贪食蛇](https://www.bilibili.com/video/BV1SaXVBpEz4/)、[VR测试, 144 柄飞剑](https://www.bilibili.com/video/BV1d6miBmERV/) …
- **generative-ui**（5 条）：[A2UI 思路的 edn-renderer 小工具](https://www.bilibili.com/video/BV1DFVV6oEQP/)、[糟糕! AI 写起代码比我强多了!](https://www.bilibili.com/video/BV11We6zZEMJ/)、[我负责胡说八道, AI 负责瞎编乱画](https://www.bilibili.com/video/BV1S5u7zuEnD/)、[神笔码良](https://www.bilibili.com/video/BV1DU5xz1ErJ/)、[关于 Warp 小贵程序员不想买这件事](https://www.bilibili.com/video/BV1GVogYPE3x/)
- **cellular-rule**（9 条）：[三仙归洞 / 字典序分数索引](https://www.bilibili.com/video/BV1jem3B1EaR/)、[元胞菌子机(第五弹)（含闪烁画面）](https://www.bilibili.com/video/BV1EZDiYqEze/)、["元胞菌子机"代码实现的说明](https://www.bilibili.com/video/BV1sd1uYxEXe/)、[元胞菌子机(第二弹)（含闪烁画面）](https://www.bilibili.com/video/BV1AG1tYBE8n/)、[元胞菌子机(第三弹)（含闪烁画面）](https://www.bilibili.com/video/BV1jr14YfEdV/)、[元胞菌子机(第四弹)（含闪烁画面）](https://www.bilibili.com/video/BV1Jq14YaEiw/) …
- **procedural-pattern**（40 条）：[花环](https://www.bilibili.com/video/BV1sepQzhEU2/)、[魔力弹珠](https://www.bilibili.com/video/BV1iap8zpEUq/)、[球壳在引力中震荡试验](https://www.bilibili.com/video/BV1hz32zaEDx/)、[球壳内粒子碰撞试验](https://www.bilibili.com/video/BV1bX3DzuEvd/)、[嵌套球面默比乌斯变换](https://www.bilibili.com/video/BV1o5jtzeEmB/)、[王心凌画质(VR视角2D)](https://www.bilibili.com/video/BV1h179zAEV6/) …
- **attractor**（16 条）：[Fourwing 吸引子近距离案例（视野晃动）](https://www.bilibili.com/video/BV1CaNDeQETC/)、[Render Lorenz attractor in VR](https://www.bilibili.com/video/BV1mi4Se1E8s/)、[Dequan Li Attractor(固定视角 demo)](https://www.bilibili.com/video/BV1Sf42127UH/)、[Halvorsen Attractor 素材(固定视角)](https://www.bilibili.com/video/BV1PS411c7UW/)、[Burke Shaw Attractor 素材](https://www.bilibili.com/video/BV13D421A7p9/)、[一些 Orbits 图案](https://www.bilibili.com/video/BV1gm411m7Em/) …
- **geometry-math**（13 条）：[Caterfoil: 投影产生形变的两个例子](https://www.bilibili.com/video/BV1bhcueqEmE/)、[4D 超立方体固定位置视角移动试验](https://www.bilibili.com/video/BV1ZnrcYkE4U/)、[Caterfoil 开发记录: 宽线段, MoonBit 封装的案例演示](https://www.bilibili.com/video/BV1KM6hYgEDH/)、[Caterfoil 绘制的分形树](https://www.bilibili.com/video/BV1C4CvYWEoU/)、[用 VR 试验解释 4D 投影到 2D 屏幕的原理](https://www.bilibili.com/video/BV1GVqnYLEN8/)、[Caterfoil: 四维空间 hypercube 投影到二维屏幕试验](https://www.bilibili.com/video/BV1dei6YBEkQ/) …
- **framework-demo**（22 条）：[Protea TypeScript 用法演示和介绍](https://www.bilibili.com/video/BV12b4y1T7AB/)、[Triadica 2022 作品串烧](https://www.bilibili.com/video/BV1cK411k7VF/)、[Triadica 练习：螺旋花朵](https://www.bilibili.com/video/BV15G411g7Zf/)、[Triadica 开发记录：Tube 和 Brush 线条](https://www.bilibili.com/video/BV1je4y1o7Hd/)、[Triadica TypeScript 开发记录](https://www.bilibili.com/video/BV14P411j7Dr/)、[Triadica 实现的四元数分形小工具](https://www.bilibili.com/video/BV1re4y197bG/) …

## keep_adjacent · 邻近材料

| 时间 | 视频 | BV 号 | 说明 |
|---|---|---|---|
| 2025-12-28 | [Calcit 语言依赖命令行接入 AI 代码生成的探索](https://www.bilibili.com/video/BV1Rbv6BtE48/) | BV1Rbv6BtE48 | Calcit 语言依赖命令行接入 AI 代码生成的探索 |
| 2025-06-15 | [Calcit 语法树编辑器接入 AI 生成代码试验](https://www.bilibili.com/video/BV1jgMbzmEdb/) | BV1jgMbzmEdb | Calcit 语法树编辑器接入 AI 生成代码试验 |
| 2025-04-06 | [调用 Gemini 执行命令行胡言乱语测试: 李清照创业](https://www.bilibili.com/video/BV1hRRrYUE6K/) | BV1hRRrYUE6K | Gemini 执行命令行测试：AI agent 工具 |
| 2025-03-12 | [智能且成熟的 Terminal 程序 Warp 的演示](https://www.bilibili.com/video/BV1FzQpYTE8k/) | BV1FzQpYTE8k | Warp 演示：AI 终端工具 |
| 2022-05-06 | [Ken Perlin: The Coming Age of Computer Graphics (Sanders Series Lecture)](https://www.bilibili.com/video/BV15B4y127Sa/) | BV15B4y127Sa | Ken Perlin: The Coming Age of Computer Graphics（图形学方法） |
| 2021-07-25 | [搜集「豆瓣阿尔法城考古资料」及「虚拟城市」的联想](https://www.bilibili.com/video/BV1iq4y1H7eh/) | BV1iq4y1H7eh | 豆瓣阿尔法城考古与虚拟城市：网络空间想象 |
| 2021-06-29 | [Bret Victor - Stop Drawing Dead Fish](https://www.bilibili.com/video/BV1fM4y1T73v/) | BV1fM4y1T73v | Bret Victor - Stop Drawing Dead Fish：可编程媒介方法论 |
| 2021-06-29 | [Bret Victor - Seeing Spaces](https://www.bilibili.com/video/BV1Dv411H7hz/) | BV1Dv411H7hz | Bret Victor - Seeing Spaces：可视化思考 |
| 2021-06-29 | [Bret Victor - Media for Thinking the Unthinkable](https://www.bilibili.com/video/BV1WX4y1P7Yo/) | BV1WX4y1P7Yo | Bret Victor - Media for Thinking the Unthinkable |
| 2021-06-29 | [Bret Victor - Inventing on Principle](https://www.bilibili.com/video/BV1cU4y137zj/) | BV1cU4y137zj | Bret Victor - Inventing on Principle |
| 2021-06-29 | [Bret Victor - The Future of Programming](https://www.bilibili.com/video/BV1dX4y1c78N/) | BV1dX4y1c78N | Bret Victor - The Future of Programming |
| 2021-06-29 | [Bret Victor - Drawing Dynamic Visualizations](https://www.bilibili.com/video/BV1Uw411o7A7/) | BV1Uw411o7A7 | Bret Victor - Drawing Dynamic Visualizations |
| 2021-06-17 | [Wayfinder 试玩，一个 generative poet art 相关的网页游戏](https://www.bilibili.com/video/BV1Bg411g7TW/) | BV1Bg411g7TW | Wayfinder：generative poet art 网页游戏 |
| 2021-06-14 | [窗棂（Concept）demo 展示](https://www.bilibili.com/video/BV1ko4y1y75e/) | BV1ko4y1y75e | 窗棂（Concept）demo 展示 |

## exclude · 按排除类别抽样

### 原神（55 条）
| 时间 | 视频 | BV 号 |
|---|---|---|
| 2024-05-27 | [[原神]录了一局难度很低的风行迷踪](https://www.bilibili.com/video/BV1SZ421W7DQ/) | BV1SZ421W7DQ |
| 2024-05-19 | [[原神]螺旋阶梯素材](https://www.bilibili.com/video/BV1VD421V75p/) | BV1VD421V75p |
| 2024-03-08 | [假如稻妻代表队参加世界渲染大赛（误](https://www.bilibili.com/video/BV1dy421e7tm/) | BV1dy421e7tm |
| 2024-02-05 | [[原神] 乘坐竹筏前往遗珑埠](https://www.bilibili.com/video/BV18y421h7kD/) | BV18y421h7kD |
| 2023-08-20 | [［原神］海露港-枫丹亭巡轨船广角视野，带阿贝尔讲解](https://www.bilibili.com/video/BV1Xu4y197TQ/) | BV1Xu4y197TQ |
| 2023-08-20 | [［原神］美女与海豹](https://www.bilibili.com/video/BV1zX4y1W7Cf/) | BV1zX4y1W7Cf |
| 2023-04-15 | [[原神] 纳西妲连击重击技能动画慢镜头循环](https://www.bilibili.com/video/BV1Go4y1j7G2/) | BV1Go4y1j7G2 |
| 2023-04-01 | [［原神］沙漠日出（局部）](https://www.bilibili.com/video/BV1og4y1u77Q/) | BV1og4y1u77Q |
| 2023-04-01 | [［原神］悬崖边的舞蹈](https://www.bilibili.com/video/BV15o4y1H7Xu/) | BV15o4y1H7Xu |
| 2022-08-22 | [原神，3个精美活动页面，存档备用](https://www.bilibili.com/video/BV1hW4y187u8/) | BV1hW4y187u8 |
| 2022-06-21 | [早柚催眠术](https://www.bilibili.com/video/BV1KW4y1r7Lm/) | BV1KW4y1r7Lm |
| 2022-05-09 | [万叶：似曾相识的感觉...](https://www.bilibili.com/video/BV1Gu411k71B/) | BV1Gu411k71B |
| 2022-04-24 | [[原神孤剑争逐] 对战太郎丸，定格＆慢放](https://www.bilibili.com/video/BV1GR4y1K7QJ/) | BV1GR4y1K7QJ |
| 2022-04-20 | [原神剧情动画：天领奉行调查囤积居奇](https://www.bilibili.com/video/BV1Ri4y1U7mu/) | BV1Ri4y1U7mu |
| 2022-04-13 | [魈•战斗语音](https://www.bilibili.com/video/BV1H34y1v7Ya/) | BV1H34y1v7Ya |
| … | 其余 40 条省略（完整见 JSON） | |

### Calcit/Calx（55 条）
| 时间 | 视频 | BV 号 |
|---|---|---|
| 2026-05-01 | [Calcit 近期更新, 文字外延等](https://www.bilibili.com/video/BV1TMRuB3EtQ/) | BV1TMRuB3EtQ |
| 2026-03-14 | [Calcit 更新记录: schema 类型标注, defstruct defenum 等](https://www.bilibili.com/video/BV1SRw4z7ENg/) | BV1SRw4z7ENg |
| 2026-02-10 | [Calcit 更新记录: Traits](https://www.bilibili.com/video/BV1JWF9ziEpc/) | BV1JWF9ziEpc |
| 2026-01-25 | [Calcit 更新记录: 类型标注相关的思考](https://www.bilibili.com/video/BV18DzDBZExw/) | BV18DzDBZExw |
| 2025-09-27 | [Calcit 开发记录: 关于文档注释的完善度](https://www.bilibili.com/video/BV14EnHzGE8e/) | BV14EnHzGE8e |
| 2025-05-31 | [Calcit 结构化编辑器回顾](https://www.bilibili.com/video/BV1Vs7wzdEaX/) | BV1Vs7wzdEaX |
| 2024-08-18 | [Calcit 开发记录: 展示依赖树](https://www.bilibili.com/video/BV1YHWKexEQZ/) | BV1YHWKexEQZ |
| 2024-05-19 | [Calcit 开发记录: 插件的 AnyRef 结构](https://www.bilibili.com/video/BV18w4m1D73q/) | BV18w4m1D73q |
| 2024-02-09 | [Calcit 开发记录: Cumulo 项目介绍以及一些方案对比](https://www.bilibili.com/video/BV1p6421u7S7/) | BV1p6421u7S7 |
| 2024-02-08 | [Calcit 开发记录: Rust 代码性能优化](https://www.bilibili.com/video/BV1AF4m1g7sH/) | BV1AF4m1g7sH |
| 2023-08-13 | [Calcit 开发记录: list-match 语法](https://www.bilibili.com/video/BV1Su4y1X7kg/) | BV1Su4y1X7kg |
| 2023-06-03 | [Calcit 0.7 变更记录, Tag, Tuple 和多态](https://www.bilibili.com/video/BV11L411v7Vk/) | BV11L411v7Vk |
| 2023-02-19 | [Calcit 更新: caps 命令下载依赖](https://www.bilibili.com/video/BV11A41127UW/) | BV11A41127UW |
| 2022-07-24 | [CalxVM 开发记录：二进制文件，外部调用，变量命名](https://www.bilibili.com/video/BV1zG411H7mD/) | BV1zG411H7mD |
| 2022-05-11 | [Calcit 开发记录：bundle_calcit 支增加对热替换的支持](https://www.bilibili.com/video/BV1WU4y1S7KK/) | BV1WU4y1S7KK |
| … | 其余 40 条省略（完整见 JSON） | |

### Respo（18 条）
| 时间 | 视频 | BV 号 |
|---|---|---|
| 2026-01-15 | [Respo 更新记录: 组件级监听器的说明](https://www.bilibili.com/video/BV1JAkFBzECf/) | BV1JAkFBzECf |
| 2025-01-17 | [补一个 MoonBit 语言前端库 Respo 介绍](https://www.bilibili.com/video/BV1YmcdeGE1C/) | BV1YmcdeGE1C |
| 2024-06-16 | [Respo 项目回顾: 为什么用 Rust 重新实现 Virtual DOM](https://www.bilibili.com/video/BV1oS411w7Ep/) | BV1oS411w7Ep |
| 2024-06-15 | [Respo 开发记录: app 模板简化, RespoEffect 写法重构](https://www.bilibili.com/video/BV1SZ421M7Vk/) | BV1SZ421M7Vk |
| 2024-06-09 | [Respo 开发记录: 性能优化和 DynEq Trait 等](https://www.bilibili.com/video/BV1Pr421F7YF/) | BV1Pr421F7YF |
| 2022-06-22 | [Respo Rust 开发记录: dialogs 实现](https://www.bilibili.com/video/BV1e94y1y7th/) | BV1e94y1y7th |
| 2022-06-08 | [Respo Rust 开发记录：App 结构定义，API 简化](https://www.bilibili.com/video/BV12v4y137aQ/) | BV12v4y137aQ |
| 2022-05-29 | [Respo Rust 更新：CSS in Rust, 性能优化方案（功能和细节说明）](https://www.bilibili.com/video/BV1h54y1o7wi/) | BV1h54y1o7wi |
| 2022-05-29 | [Respo Rust 更新：CSS in Rust, 性能优化策略（概览）](https://www.bilibili.com/video/BV13W4y1C7sh/) | BV13W4y1C7sh |
| 2022-05-22 | [Respo Rust 版开发记录：基础原型](https://www.bilibili.com/video/BV1Dt4y1W7MP/) | BV1Dt4y1W7MP |
| 2021-06-18 | [Respo Reel：事件回溯](https://www.bilibili.com/video/BV1bK4y1u7Qn/) | BV1bK4y1u7Qn |
| 2021-06-17 | [Respo 前端框架（回顾）](https://www.bilibili.com/video/BV175411T754/) | BV175411T754 |
| 2021-06-17 | [Respo 演示：优化重复计算](https://www.bilibili.com/video/BV1wq4y1L7e5/) | BV1wq4y1L7e5 |
| 2021-06-17 | [Respo 演示： Hooks 复用方案](https://www.bilibili.com/video/BV1Zy4y1u7wN/) | BV1Zy4y1u7wN |
| 2021-06-17 | [Respo 演示：状态树管理](https://www.bilibili.com/video/BV1aq4y1L7DW/) | BV1aq4y1L7DW |
| … | 其余 3 条省略（完整见 JSON） | |

### 通用工程（133 条）
| 时间 | 视频 | BV 号 |
|---|---|---|
| 2026-06-07 | [Markdown HTML Docco 一些碎碎念](https://www.bilibili.com/video/BV1xqE46qEh6/) | BV1xqE46qEh6 |
| 2026-05-23 | [Koka 代数效应实现 React Hooks 的一个尝试](https://www.bilibili.com/video/BV118GB6JEam/) | BV118GB6JEam |
| 2026-03-19 | [猜想: 界面仔也算上下文工程师](https://www.bilibili.com/video/BV1M6AVz5EtE/) | BV1M6AVz5EtE |
| 2026-01-28 | [电影 Her 值得借鉴的 AI 人机交互(吐槽和讲解)](https://www.bilibili.com/video/BV1B6zXBVEA5/) | BV1B6zXBVEA5 |
| 2025-10-04 | [探索 MoonBit 写 React 应用](https://www.bilibili.com/video/BV1tuxtz3Eqc/) | BV1tuxtz3Eqc |
| 2025-09-14 | [cr-map 工具试产 2](https://www.bilibili.com/video/BV11ppwzRE7X/) | BV11ppwzRE7X |
| 2025-09-05 | [cr-mcp 工具试产](https://www.bilibili.com/video/BV1G9a8z6Erv/) | BV1G9a8z6Erv |
| 2025-08-17 | [Webpaaaaaaaack](https://www.bilibili.com/video/BV1UwY2z5Euf/) | BV1UwY2z5Euf |
| 2025-05-24 | [三国像素战争B](https://www.bilibili.com/video/BV1kSj8zEEox/) | BV1kSj8zEEox |
| 2025-05-24 | [三国像素战争(A)](https://www.bilibili.com/video/BV1ykjtzLEny/) | BV1ykjtzLEny |
| 2025-05-24 | [三国像素战争(匀速版)](https://www.bilibili.com/video/BV1y6jtz2ESB/) | BV1y6jtz2ESB |
| 2025-05-01 | [前端工具和 LLM 的俩头脑风暴](https://www.bilibili.com/video/BV1eAGizgEQn/) | BV1eAGizgEQn |
| 2025-04-26 | [本故事纯属虚构: 范乙己](https://www.bilibili.com/video/BV1t5LRzxEE3/) | BV1t5LRzxEE3 |
| 2025-04-20 | [本故事纯属虚构: Rust 大战 Java](https://www.bilibili.com/video/BV1JfLAzeEQz/) | BV1JfLAzeEQz |
| 2025-04-17 | [本故事纯属虚构: 前端不存在了](https://www.bilibili.com/video/BV1Pp5qzPEvK/) | BV1Pp5qzPEvK |
| … | 其余 118 条省略（完整见 JSON） | |

## 筛选说明

- 分类依据标题与简介人工判定；keep 明细见 `graphics-video-raw.json`。
- 早前版本的“BV 待补”条目已用 2026-08-14 抓取数据全部补齐。
- 原神、Calcit、Respo 内容保留在表中用于说明筛选过程，不进入生成式艺术主线。