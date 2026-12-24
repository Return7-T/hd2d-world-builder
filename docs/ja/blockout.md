# 歩ける仮組みを生成する

[ホーム](../../README.ja.md) · [制作の流れ](guide.md) · [简体中文](../../skills/hd2d-world-builder/references/blockout.md) · [English](../en/blockout.md) · **日本語**

[地形](scene-adaptation.md) · [視線](view-checks.md) · [地表](surfaces.md)

インストールしたスキルのフォルダーで Node.js 18 以降を使います。Three.js は同梱済みです。出力先は新しいフォルダーか空のフォルダーにします。[港町](../../skills/hd2d-world-builder/examples/terraces)か[森の宿場](../../skills/hd2d-world-builder/examples/grove)をコピーして始められます。

```sh
node scripts/check-world.mjs examples/terraces/world.json
node scripts/blockout.mjs examples/terraces/world.json ../demo-port
node scripts/blockout.mjs examples/grove/world.json ../demo-forest
node scripts/blockout.mjs examples/basin/world.json ../demo-basin
node scripts/blockout.mjs examples/estuary/world.json ../demo-estuary
```

両コマンドとも world.json と同じ場所にある routes.json を読みます。別の経路ファイルを使う場合は最後の引数にパスを追加します。経路がない場合は立ち位置だけを検査します。

- index.html はオフラインで開けます。WASD または矢印キーで移動、Shift で走る、スペースで全景、ドラッグで回転、ホイールで拡大縮小、R でリセットします。タッチ操作用のスティックもあります。
- Godot 4.8 の Forward+ で project.godot を開きます。B で全景、N で次の地点、R でリセット、H で表示切り替え、1〜8 で[照明](lighting.md)、F でぼかし、V で水面の表示を切り替えます。
- blockout.glb には形状とマテリアルが入ります。移動、照明、カメラの処理はプレビュー用のスクリプトにあります。元データを修正し、新しいフォルダーに再生成してください。

## データ形式 v1

単位はメートルです。X は右、Z は南、Y は上を表します。座標の配列は **[x,z,y]** の順です。[マップのスキーマ](../../skills/hd2d-world-builder/schemas/world.schema.json)と[経路のスキーマ](../../skills/hd2d-world-builder/schemas/routes.schema.json)も参照してください。

| 項目 | 内容 |
| --- | --- |
| version, name | 1 とマップ名 |
| player | 任意。height、radius、step の初期値は順に 1.8、0.32、0.35 m |
| floors | 名前、範囲 x < X、z < Z、高さ y を持つ長方形。斜面は axis に x または z、end に座標が大きい側の高さを指定。種類は land、deck、bridge、ramp、stairs |
| solids | y から絶対高 top までの障害物。box、water、house、tower、tree から選択。box と water は outline にも対応 |
| lights | 任意。灯りの中心を x、z、y で指定。支柱は通行を妨げる |
| spots | [名前,x,z,y] を 1 件以上。先頭が出発点。同じ位置を上下に通る道は高さを分ける |
| routes.json | 2 点以上の折れ線の配列。最後の点の第 4 要素だけに false を指定でき、最後の区間が通れないことを確認する |

## 小さなテスト

**world.json**

```json
{"version":1,"name":"Gate","floors":[{"name":"Court","x":-6,"z":-4,"X":6,"Z":4,"y":0}],"solids":[{"kind":"house","x":1,"z":-2,"X":4,"Z":2,"y":0,"top":3}],"spots":[["Entry",-4,0,0]]}
```

**routes.json**

```json
[[[-4,0,0],[0,0,0],[0,3,0],[5,3,0]],[[-4,0,0],[2,0,0,false]]]
```

2 ファイルを同じ場所に保存します。2 本目の経路から false を外すと、建物に阻まれて検査が失敗することを確認できます。承認した 2 ファイルは[モデル検査](guide.md)用に保存します。指定した経路と立ち位置の周囲もゲームで歩いて確かめてください。
