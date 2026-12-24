# 照明と被写界深度

[ホーム](../../README.ja.md) · [制作の流れ](guide.md) · [简体中文](../../skills/hd2d-world-builder/references/lighting.md) · [English](../en/lighting.md) · **日本語**

[地形](scene-adaptation.md) · [視線](view-checks.md) · [地表](surfaces.md)

生成されたプロジェクトを Godot 4.8 の Forward+ で開きます。ゲームのカメラを固定し、F でぼかしの有無を比べます。B で全景に切り替えるとぼかしが消えます。

| キー | プリセット | 見るポイント |
| --- | --- | --- |
| 1 | neutral | 初期設定の自然光。まず素材本来の色を見る |
| 2 | snow | 雪の夕暮れ。暖かい窓の奥が白く飛ばないか見る |
| 3 | forest | 緑の木陰と暖かい日差し。木の下の道を確認する |
| 4 | coast | 晴れた海辺。明るい壁の階調を見る |
| 5 | overcast | 弱い直射光。分岐と足元の影を残す |
| 6 | lantern | 紫がかった夜。明るい店と暗い部屋の差をつける |
| 7 | cavern | 直射光なし。曲がり角、段差、危険な場所に灯りを置く |
| 8 | dry | 暖色の直射光と涼しい空の反射光。明るい地面と人物が重ならないか確認する |

直射光、反射光、局所光の位置から出発点を選びます。雨上がりの港には overcast、晴れた雪原には neutral も使えます。洞窟には実際に灯りを配置します。地形、天候、植生は別に用意してください。

## 既存のカメラで使う

プロジェクトの複製に [hd2d_light.gd](../../skills/hd2d-world-builder/templates/godot/hd2d_light.gd) をコピーし、Camera3D、DirectionalLight3D、OmniLight3D、キャラクターの参照を置き換えます。attach は一度だけ呼びます。カメラの環境と属性を新しく割り当て、渡したライトを変更するため、既存の画面効果の設定は先に保存します。

```gdscript
var rig = preload("res://hd2d_light.gd").new()

func _ready():
    rig.attach($Camera3D, $Sun, [$Lamp])
    rig.set_look("forest")
    rig.blur = 0.075

func _process(delta):
    rig.focus([$Hero.global_position, $Follower.global_position], 1.8, false, delta)
```

カメラが追従した後で focus を呼びます。先頭から順に全員の足元のワールド座標、身長、全景表示の有無、経過時間を渡します。一人なら座標は一つ、ワープ直後は経過時間を 0 にします。ピントの範囲はすぐに広がり、ゆっくり狭まります。depth_enabled は照明とは別に設定できます。Compatibility ではぼかしが無効になります。

独自の照明は LOOKS の一行を複製し、環境光の色と強さ、太陽光の色と強さ、霧の色、灯りの色と倍率、霧の濃さを順に調整します。set_look で名前を指定します。数字キーは標準の 8 種類に対応します。最後に[実際の画面](review.md)で明るさと最後尾のピントを確かめます。
