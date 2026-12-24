# 连续地表、水面和透明小件

## 把材质放回场地

> 读［地形、脚下材料、路网和人流］。选出占屏幕最多的一块表面，给一段正常玩家视角和一段远景。先写出主色分区、常用路径、过渡带和稀疏区。沾水、阴影、磨损或迎风方向要能解释每处变化。关掉景深检查跨地块接缝，再打开景深看路还认不认得出来。只交截图或提示词时说清哪些效果尚未接入。

- 旱地的车道可以压实，风口有起伏，靠近水才有湿痕。密林可以用踩开的落叶和裸土，车辙强度归零。岩洞改用矿脉、湿石与滴水方向，避免满地雪粒、黄沙或灯点。
- 大面积底色、走过的痕迹、局部碎片分开做。平面地表用世界 XZ 投影，避免每块地从同一个角开始重复。同一纹理取两种尺度和方向，按大块区域混合。指向明确的铺砖、木纹和门窗继续沿模型自身 UV；悬崖不能只投影到水平面。
- 水的轮廓先服从玩法。区分阻挡用深水、可走浅滩和只负责画面的倒影。轮廓和通行数据共用边界；岸边过渡只在可用宽度内展开。透明插片、小石和草丛按流速或水分聚簇，给码头、岔路、台阶口留空。
- 想把露营地换成港口，先换出入口、坡度和边界，再替换地表与活动痕迹。用同一张固定机位图逐层启用材质、光照、景深，相机改动另做一组。

## 可选 Godot 模板

把 [surface_kit.gd](../templates/godot/surface_kit.gd)、[pixel_ground.gdshader](../templates/godot/pixel_ground.gdshader)、[pixel_water.gdshader](../templates/godot/pixel_water.gdshader) 一起复制到项目同一目录。以下假设在 res:// 下。用已经导入的地面纹理和独立 MeshInstance3D。模板不会自动改动白模或提供地表图片。

```gdscript
const SurfaceKit = preload("res://surface_kit.gd")
var lake = SurfaceKit.new()

func setup(cam: Camera3D, floor_mesh: MeshInstance3D, water_mesh: MeshInstance3D, source: Texture2D):
    var path = [[-2., 4.], [-1., 1.], [1., -2.]]
    floor_mesh.material_override = SurfaceKit.ground(source,[path],{
        "tile_m":5.0, "pixels_m":24.0, "worn":Color("977453"),
        "path_width":1.3, "wear":.7, "wheel_marks":0.0})
    var water = SurfaceKit.water({"deep":Color("064559"),"mid":Color("208478")})
    water_mesh.material_override = water
    # Optional. Only mirrored scenery uses layer 2 in addition to layer 1.
    lake.attach(cam,water,water_mesh.global_position.y,2,.28,256)

func after_camera_move(cam: Camera3D, water_visible: bool):
    lake.sync(cam,water_visible)
```

地表参数按米计算。路径为折线数组，点用 [x,z] 或 [x,z,y]。模板忽略高度，只传本块地表实际经过的路，排除上方桥面和预期阻挡段。每块最多 32 段。长路可局部拆分或改用绘制好的遮罩。无路传空数组。上方代码中的函数须接到项目初始化和相机更新后；独立多材质模型应按表面设置，而非覆盖整个模型。

用新生成器搭建时，water 的 GLB 顶面已按到最近岸边的距离算出近似深浅。Godot 预览按 V 可开关水色、碎光和浅岸效果。离线 HTML 仅显示基础颜色。狭窄或长宽比很大的水道先看折角处，必要时在精模重画实际深度。自行建模时，水面 UV 的 U 值从深处 0 过渡到岸边 1。默认不需要第二台相机。需要平面反射时再调用 attach 和 sync，传真实的水平面世界高度。仅倒影物件勾选额外渲染层，水、地板和不应入镜的物件留在该层之外。没有配置额外渲染层就省略这两步。每片独立水高使用各自实例，替换时先 detach。简化倒影没有自定义裁剪平面，水下物体需要单独分层。它会多画一次低分辨率场景，在目标硬件上测开销。水波和碎光是材质效果。脚边浅滩、游泳和潮位变化另做。

## 图集先找透明间隙

```sh
python3 scripts/inspect-atlas.py plants.png 4 3 --alpha 32 > regions.json
```

需要 Python 3 和 Pillow。参数是列数、行数。脚本只读透明图，在预期分隔线附近找透明带，逐行找列界。坐标原点是左上角。bounds 为 x、y、宽、高，footHint 为原图中的参考点。belowNominalRowPx 显示超出等分格的像素数。图中物件相连、顶到边缘或空格时返回 2，检查 review 并手工处理。无效文件和缺少依赖也会在终端报错。

先看实际轮廓。歪树的树根、悬挂物的挂点、带投影的脚底未必是下端中心。半透明发丝、薄叶和外发光要检查阈值，多留透明边，避免 mipmap 混到邻格。没有 Python 环境可直接在图像软件或引擎里按真实间隙框选，别强切均分网格。
