# 地表、水面とスプライト

[トップ](../../README.ja.md) · [作業手順](guide.md) · [中文](../../skills/hd2d-world-builder/references/surfaces.md) · [English](../en/surfaces.md)

[地形](scene-adaptation.md) · [視線](view-checks.md) · [地表](surfaces.md)

生成した GLB は岸までの距離から水面の濃淡を推定します。Godot では V で水面の表示を切り替えられます。HTML は単色表示です。細い水路は必要に応じて仕上げの段階で深度を調整してください。

地表は区画をまたいで模様が続くようにし、通行量に合わせて擦れ方を変えます。水辺に植生をまとめ、乾いた場所には余白を残します。任意の Python 検査には Pillow を使います。透明な隙間を探し、左上基準の [x,y,幅,高さ] と足元の候補を返します。絵が接する場合や空き枠は終了コード 2 になるので、手作業で見直します。元画像は変更しません。

[surface_kit.gd](../../skills/hd2d-world-builder/templates/godot/surface_kit.gd)、[pixel_ground.gdshader](../../skills/hd2d-world-builder/templates/godot/pixel_ground.gdshader)、[pixel_water.gdshader](../../skills/hd2d-world-builder/templates/godot/pixel_water.gdshader) を同じ場所にコピーします。[組み込み例](../../skills/hd2d-world-builder/references/surfaces.md) も参照してください。地面には繰り返し可能な画像と、その区画にある最大 32 本の線分を渡します。水面の U は深部 0、岸辺 1 です。平面反射を使う場合は水位ごとに追加の描画が必要です。水と床を反射用のレイヤーから外し、カメラ移動後に sync を呼びます。負荷が高い場合や水面が見えないときは無効にできます。

デスクトップ版 Godot で試しました。サンプルは仮組み用のデータです。仕上げ用のモデル、テクスチャ、キャラクターは各プロジェクトで用意します。
