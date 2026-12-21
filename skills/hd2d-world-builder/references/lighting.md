# HD-2D 灯光与景深

[hd2d_light.gd](../templates/godot/hd2d_light.gd) 使用 Godot 4 的独立相机资源。已在 4.8 Forward+ 测试。先用 neutral 看材质，再根据场地、天气、时段选择光照。没有指定天气时保持中性。白模预览用 B 暂时关闭鸟瞰里的景深，F 可以在相同光照下单独比较虚化。

| 键 | 预设 | 取舍 |
| --- | --- | --- |
| 1 | neutral | 中性日光，适合先看墙面和角色的实际颜色 |
| 2 | snow | 雪暮，冷色天光，压低主光，突出暖灯 |
| 3 | forest | 林下，树荫偏绿，阳光偏暖，远雾更密 |
| 4 | coast | 海岸日照，空气通透，弱化路灯，检查浅色墙面高光 |

这些是调光起点。季节贴图、风雪、树冠投影、水面反光和像素角色仍需项目提供。雪暮可用于寒冷的傍晚，晴雪也可以从 neutral 起调。地牢应按火炬和可见范围另调，避免直接套用室外日光。

## 接入已有工程

先在场景副本测试。复制脚本到 res://hd2d_light.gd。给现有 Camera3D、DirectionalLight3D 和一组本地 OmniLight3D 传引用。attach 只调用一次，会为相机分配新的 Environment 和 CameraAttributesPractical，并更新传入的灯光。已有自定义后处理时，可仅移植需要的参数。它不移动相机或改变 FOV，不更改灯光方向，不创建额外太阳。

```gdscript
var rig = preload("res://hd2d_light.gd").new()

func _ready():
    rig.attach($Camera3D, $Sun, [$Lamp])
    rig.set_look("forest")
    rig.blur = 0.075

func _process(delta):
    # 在相机跟随之后，传入队员脚底的世界坐标，领队放第一位。
    rig.focus([$Hero.global_position, $Follower.global_position], 1.8, false, delta)
```

单人只传一个点。第三个参数为是否鸟瞰。切换风格只调用 set_look，灯的原始能量会保留为倍率基线。切换景深只改 depth_enabled 并继续调用 focus。只要改 blur、margin、transition 就能分别调强度、清晰区半宽和前后过渡距离。脚本按相机空间计算全队头脚深度，扩展立即生效，收窄采用平滑过渡，传送时传入 delta 为 0。Compatibility 下关闭景深。其他引擎可参考 LOOKS 内的颜色与分层思路，分别校准亮度与焦距。

保留同机位中性与目标光的对照，再单独按 F 检查远景、前景和队尾。若亮部发白，先降环境能量、曝光或泛光。若角色模糊，核实传入的坐标和身高。若前景轮廓糊成块，拉长近景过渡。用正常移动观察上下坡与回头。
