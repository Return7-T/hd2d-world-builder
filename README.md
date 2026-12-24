# HD-2D 地图工坊

**简体中文** · [English](README.en.md) · [日本語](README.ja.md)

想做一座进门就看得见钟楼、却要穿过桥洞才能走到的小镇？把想法交给 AI 编程助手，用这个 Skill 先比较几种走法，挑一张做出能走的 3D 白模。自己走一圈，再决定哪些房子值得细做。

[下载 Skill 安装包](https://github.com/Return7-T/hd2d-world-builder/releases/latest/download/hd2d-world-builder.zip)　[阅读主流程](skills/hd2d-world-builder/SKILL.md)　[反馈问题](https://github.com/Return7-T/hd2d-world-builder/issues)

**[v0.4.0](https://github.com/Return7-T/hd2d-world-builder/releases/tag/v0.4.0)**　新增环泉市集和潮汐林两张示例地图。用[六阶段提示词](skills/hd2d-world-builder/references/prompts.md)规划路线，按[场地设计指南](skills/hd2d-world-builder/references/scene-adaptation.md)把地形和当地生活融进地图。生成白模时会同时得到米制规划图，还能沿路检查角色和地标有没有被挡住。

![白炉镇的 Godot 实机鸟瞰图，左上是钟楼，木廊桥横跨镇中央，右边的山路通往温泉](docs/images/whitehearth.jpg)

*白炉镇 · Godot 实机鸟瞰。从左下角的廊桥进镇，沿西侧石阶上山就能到钟楼。*

## 第一次用

1. 下载并解压安装包。也可以从仓库的 `skills` 目录直接复制 `hd2d-world-builder` 文件夹。
2. 将这个文件夹放到 AI 助手读取项目 Skill 的目录。检查文件夹打开后就能看到 `SKILL.md`，以及 `references`、`scripts` 和 `templates`。如果工具不支持发现 Skill，也可以直接请它阅读项目里的 `skills/hd2d-world-builder/SKILL.md`。
3. 打开自己的项目，用中文描述想做的地方。下面这段可以直接试。

从旧版升级时，请先备份自己改过的文件，再用新版完整替换 Skill 文件夹。已经生成的地图不会自动变更。要试新增灯光，请将保留的地图数据输出到新目录。

> 用 hd2d-world-builder 帮我做一个雪山小镇。进镇能看到钟楼，去钟楼要绕点路。我想从同一座桥的上面和下面分别走一次。先给我三种路线差别大的方案，我选完再搭能在浏览器里试走的白模。

如果已经有喜欢的概念图，也可以从它开始。把不能改的地标和想走的路线一起告诉助手。已有模型或白模时，从当前阶段继续就好。

## 先跑一张小地图

从 `hd2d-world-builder` 文件夹里运行，需 Node.js 18+。自带离线 Three.js 组件。输出目录要空着，已经试走过的版本可以保留。

```sh
node scripts/check-world.mjs examples/terraces/world.json
node scripts/blockout.mjs examples/terraces/world.json ../demo-port
node scripts/blockout.mjs examples/grove/world.json ../demo-forest
node scripts/blockout.mjs examples/basin/world.json ../demo-basin
node scripts/blockout.mjs examples/estuary/world.json ../demo-estuary
node scripts/check-views.mjs examples/basin/world.json --route all
```

双击生成目录里的 `index.html`，用 WASD 走路，空格切换鸟瞰。风铃港可以走上高桥再从桥底穿过去。林中驿站只有一层、一栋房子。换地图时让助手把选好的方案写进 [world.json](skills/hd2d-world-builder/examples/terraces/world.json) 和 [routes.json](skills/hd2d-world-builder/examples/terraces/routes.json)，再生成自己的版本。输出也包括可导入的 GLB 和 Godot 工程。

## 换一块地，路也跟着变

同样从入口去找地标，环泉市集让玩家绕开深水，走完一圈可以换边下坡。潮汐林没有房子，路线由潮沟和栈桥决定。两份示例都能生成米制规划图 `plan.svg`、可走白模和 Godot 预览。

| 环泉市集 · 白模 | 同一机位 · 另做精模与像素素材后 |
| --- | --- |
| ![环泉市集 · 白模](docs/images/adaptation/basin-blockout.jpg) | ![同一机位 · 另做精模与像素素材后](docs/images/adaptation/basin.jpg) |

白模生成器输出左图所用的结构。右图另用 Blender 建模、制作贴图并在 Godot 接入地表与水面材质。安装包提供方法、示例数据和模板，不含成品镇子。

[视线与路线检查](skills/hd2d-world-builder/references/view-checks.md) · [地表、反射和图集](skills/hd2d-world-builder/references/surfaces.md) · [潮汐林白模](docs/images/adaptation/estuary.jpg)

## 从规划图到能走的白炉镇

**先找路，再盖房子。** 左边是选定的方案 C 规划图，右边是能在浏览器里走的 3D 白模。试着从左下角的橙色小人出发，找到镇子中间的木廊桥。

<img src="docs/images/plan.jpg" width="45%" alt="方案 C 规划图，标出了钟楼教堂、木廊桥和山口"> <img src="docs/images/blockout.jpg" width="53%" alt="可行走的 3D 白模，橙色小人在南门外">

**再切回游戏视角。** 左图里，四个人走的是桥下那条街。右图里，队伍已经上到温泉小径，能看清墙沿的积雪和冰挂。

<img src="docs/images/under-bridge.jpg" width="49%" alt="四人队伍站在桥洞下，前景屋顶和远处雪景虚化"> <img src="docs/images/hot-spring.jpg" width="49%" alt="队伍走到温泉旁，积雪沿石墙堆起，栏杆下垂着冰挂">

## 怎么验收

- **挑方案**　看一看站在入口能看见什么，走到目标要经过哪里，回程有没有别的选择。规模和路线复杂程度可以分开定。
- **试走白模**　先让助手把斜视图换成分层平面图，标出楼梯和桥洞，再放入按比例做的小人。走上桥再走到桥下，看会不会突然跑到另一层。
- **建模、上色**　确认通行后保留一份白模数据。用同一机位看灰模、贴图和角色入镜后的效果。小件可以用像素图，桥和需要绕行的建筑保留立体结构。
- **接进游戏**　换回正式的游戏镜头，试着贴墙走、穿过门洞、带队上楼，再走一趟回头路。

## 做到精模和像素贴图

> 保留已确认的布局，把同一条街做成可编辑精模。相邻住户可以共用木梁和瓦片。先关贴图，检查屋身、入口和侧面是否好辨认。墙面按实长铺，窗景按住户用途各画一整幅。用同一台游戏相机比较灰模、基础色和开灯后的效果，列出还没替换的占位物。

[场地设计与概念图](skills/hd2d-world-builder/references/concepts.md) · [精模与复用](skills/hd2d-world-builder/references/modeling.md) · [像素画与图集](skills/hd2d-world-builder/references/pixel-art.md) · [实机返修与 GLB 复查](skills/hd2d-world-builder/references/review.md)

### 同一机位试八种光

在 Godot 4.8 Forward+ 导入生成的 `project.godot` 并运行。按 1 至 8 换光照，按 F 单独开关景深。切到鸟瞰时景深自动关闭。下面是同一张风铃港白模的实机截图，方便观察灯光对墙面和远景的影响。

| 1 · 中性日光（默认） | 2 · 雪暮 |
| --- | --- |
| ![1 · 中性日光（默认）](docs/images/light/neutral.jpg) | ![2 · 雪暮](docs/images/light/snow.jpg) |
| **3 · 林下** | **4 · 海岸日照** |
| ![3 · 林下](docs/images/light/forest.jpg) | ![4 · 海岸日照](docs/images/light/coast.jpg) |
| **5 · 阴天** | **6 · 灯夜** |
| ![5 · 阴天](docs/images/light/overcast.jpg) | ![6 · 灯夜](docs/images/light/lantern.jpg) |
| **7 · 洞穴** | **8 · 干燥日照** |
| ![7 · 洞穴](docs/images/light/cavern.jpg) | ![8 · 干燥日照](docs/images/light/dry.jpg) |

[中性光 · 关景深](docs/images/light/sharp.jpg)

## 参考指南

| 想解决的问题 | 说明和示例 |
| --- | --- |
| 从一句话到验收，分几次告诉助手 | [分阶段提示词](skills/hd2d-world-builder/references/prompts.md) |
| 怎么写地图数据，生成可走的网页和 GLB | [白模与地图格式](skills/hd2d-world-builder/references/blockout.md) |
| 如何换光照、让队尾也保持清晰 | [灯光与景深](skills/hd2d-world-builder/references/lighting.md) |
| 鸟瞰图怎么落到地面，桥上和桥下怎么走 | [空间与路线](skills/hd2d-world-builder/references/layout.md) |
| 换完房子会不会堵路，挡墙边缘怎么修 | [模型与净空](skills/hd2d-world-builder/references/clearance.md) |
| 屋顶、墙和门窗怎样减少重复 | [材质与验证](skills/hd2d-world-builder/references/materials.md) |
| 景深、像素树、遮挡轮廓和脚步声 | [实机镜头、季节与队伍](skills/hd2d-world-builder/references/exploration.md) |

编程助手根据你的要求创建项目和运行检查。两个 Node.js 脚本分别核对无贴图与带贴图的 GLB 和布局数据。另一个脚本在 Blender 中沿给定路线检查地面支撑与头顶空间。用法和数据格式见上面的说明。Godot 还附带一个可选的遮挡轮廓着色器模板。

可用 `node scripts/audit-art.mjs current.glb accepted/blockout.glb` 比较两个静态模型，定位相同几何和 UV 疑点。共用梁柱很常见，是否返工还要看游戏画面。

检查脚本可以直接用于新地图。要限制建筑数量或指定地标名称前缀，额外传入 [rules.json](skills/hd2d-world-builder/examples/terraces/rules.json)。

## 使用范围

目前主要做室外区域。白模试过浏览器和 Godot，完整场景在 Godot 桌面端跑通过。Unity 和 Unreal 的完整流程还没验证。生成图片时可以接自己的工具，或手动导入已有素材。建模和试玩需要本机有对应软件。

包内含制作流程、分阶段提示词、四套示例数据、生成器、检查脚本和模板。离线组件保留 [Three.js 授权](skills/hd2d-world-builder/templates/web/vendor/THREE-LICENSE.txt)。白炉镇游戏、成品地图和角色素材另行制作。

欢迎带上引擎版本、想走的路线、实际截图和复现步骤来提 Issue，记得去掉密钥和私人配置。

[MIT License](LICENSE)
