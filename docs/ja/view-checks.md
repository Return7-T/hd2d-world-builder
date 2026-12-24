# 歩行中の視界を確かめる

[トップ](../../README.ja.md) · [作業手順](guide.md) · [中文](../../skills/hd2d-world-builder/references/view-checks.md) · [English](../en/view-checks.md)

[地形](scene-adaptation.md) · [視線](view-checks.md) · [地表](surfaces.md)

## 仮組みの設定

- [world.json](../../skills/hd2d-world-builder/schemas/world.schema.json) の box と water は、矩形の代わりに outline で 3〜512 個の [x,z] 頂点を指定できます。凹形も使えます。始点の重複、連続する一直線上の点、自己交差や穴は避けます。高さは y から top まで。同じ輪郭が描画と移動判定に使われます。高い橋は通行できます。歩いて渡れる浅瀬には床と見た目用の水面を別々に作ります。
- house と tower の roof は flat、gable、pyramid、dome、出入口の向き facing は N、E、S、W から選びます。扉は目印です。tree の crown は fan、round、conifer から選び、spread で樹冠の全幅をメートル指定します。幹の矩形が通行を制限します。床と障害物には # なしの 6 桁の色を tint で指定できます。
- plan.svg に最初の通行可能なルート、地点番号、高さが出ます。重なった階は別々にも見てください。ひさし、はしご、窓台、雨戸などの張り出しを見込んで敷地を決めます。

## 地点の間も歩いて確認する

```sh
node scripts/check-views.mjs examples/basin/world.json --route all
node scripts/check-views.mjs project/world.json --model project/scene.glb --route 1 --details
python3 scripts/inspect-atlas.py plants.png 4 3 > regions.json
```

視線検査の対象は北向きの透視投影です。まず既存ゲームのカメラを優先します。`"camera":{}` を指定すると、ブラウザと Godot の初期歩行視点が揃います。省略時はそれぞれ従来の設定を保ち、検査には Godot の値を使います。市場の例では俯角 pitch と縦画角 fov を度数で、距離 distance、足元からの高さ lift、北へのずらし幅 ahead、遠方の合焦範囲を延長する farFocus をメートルで指定します。cues は重複しない地点名 spot を中心に三次元の半径 radius で補間します。targets には spot、label、at の [x,z,y] と必要に応じて余白 margin を設定します。余白の初期値は画面の 5% です。見せたい時点で、壁の少し手前を目標にします。

壁を透過させる前に、足元・胴体・頭の 3 点のうち 2 点以上が画面内に見えるかを調べます。地点に加えて、指定ルートを最大 0.5 m 間隔で測れます。全経路は --route all、画面比の変更は --aspect 1.333333、全結果は --details です。終了コード 2 は要確認、1 は入力エラーです。仮組みの形状または非圧縮の静的な三角形 GLB を使います。透明部分、樹木のスプライト、仲間、霧、ぼかしは実機で往復して確認します。角で視界が塞がれるなら、店の主屋を下げて手前を低い陳列台にする方法もあります。
