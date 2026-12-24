# HD-2D マップ工房

[简体中文](README.md) · [English](README.en.md) · **日本語**

町の入口から鐘楼が見える。けれど、そこへ行くには橋の下をくぐって回り道をする。そんな町を作ってみませんか。AI コーディングアシスタントにこのスキルを読み込ませると、いくつかのルートを比べて、選んだ案を実際に歩ける 3D の仮組みモデルにできます。建物を作り込む前に、まずは町を歩いてみましょう。

[ダウンロード](https://github.com/Return7-T/hd2d-world-builder/releases/latest/download/hd2d-world-builder.zip) · [制作の流れ](docs/ja/guide.md) · [不具合報告](https://github.com/Return7-T/hd2d-world-builder/issues)

**[v0.4.0](https://github.com/Return7-T/hd2d-world-builder/releases/tag/v0.4.0)**　「オアシスの市場」と「潮の森」の作例を追加しました。[6 段階のプロンプト](docs/ja/prompts.md)で道筋を決め、[地形に合わせる手順](docs/ja/scene-adaptation.md)を参考に、その土地の地形や暮らしをマップに反映します。仮組みと一緒にメートル単位の平面図を出力できます。道中で主人公や目印が隠れる場所も確認できます。

![Godot で動く雪の町「白炉鎮」の全景。左上に鐘楼、中央に屋根付きの木橋、右側に温泉へ続く道が見える](docs/images/whitehearth.jpg)

*Godot 上で見た「白炉鎮」。左下の橋を渡り、西側の石段を上ると丘の上の鐘楼に着きます。*

## 使い方

1. ダウンロードした ZIP を展開します。このリポジトリの `skills` から `hd2d-world-builder` フォルダーを直接コピーしても構いません。
2. アシスタントがプロジェクト内でスキルを探す場所に、このフォルダーを置きます。フォルダーの直下に `SKILL.md`、`references`、`scripts`、`templates` があることを確認してください。自動で認識されない場合は、プロジェクト内の `skills/hd2d-world-builder/SKILL.md` を読むように頼みます。
3. 配布版の手順書は中国語です。作りたい場所と、回答は日本語でほしいことを伝えます。

更新時は自分で変更したファイルを退避し、スキルのフォルダーごと入れ替えてください。既存のマップはそのまま残ります。新しい照明を試すときは、保存済みのマップデータから別のフォルダーにプレビューを生成します。

> hd2d-world-builder で雪山の町を作ってください。回答は日本語でお願いします。入口から鐘楼が見えて、そこへ行くには少し遠回りするようにしたいです。同じ橋の上も下も歩けるようにしてください。まず、道のつながり方が違う案を 3 つ見せてください。私が選んだら、ブラウザで歩き回れる仮組みモデルを作ってください。

気に入ったコンセプトアートがあれば、画像に添えて、残したい建物や歩きたい道を伝えてください。手元に仮組みやモデルがある場合は、その続きから始められます。

## まずは 4 つのサンプルを歩いてみる

Node.js 18 以降を使い、`hd2d-world-builder` フォルダー内で実行します。Three.js は同梱されているので、オフラインで動作します。出力先には新しいフォルダーか空のフォルダーを指定してください。

```sh
node scripts/check-world.mjs examples/terraces/world.json
node scripts/blockout.mjs examples/terraces/world.json ../demo-port
node scripts/blockout.mjs examples/grove/world.json ../demo-forest
node scripts/blockout.mjs examples/basin/world.json ../demo-basin
node scripts/blockout.mjs examples/estuary/world.json ../demo-estuary
node scripts/check-views.mjs examples/basin/world.json --route all
```

出力先の `index.html` を開きます。WASD で移動し、スペースキーで全景に切り替えます。港町では橋の上と橋の下を歩けます。森の宿場は平地に家が 1 軒だけの小さな例です。自分のマップを作るときは、選んだ案をもとに [world.json](skills/hd2d-world-builder/examples/terraces/world.json) と [routes.json](skills/hd2d-world-builder/examples/terraces/routes.json) を作るようアシスタントに頼みます。GLB と Godot プロジェクトも同時に出力されます。

## 地形が変わると道も変わる

オアシスの市場では泉を回り込み、東の階段で上って西の坂から戻れます。潮の森では水路を渡る桟橋から見晴らし台へ寄り道できます。どちらの例も、縮尺付き平面図 `plan.svg`、歩ける仮組み、Godot プレビューを生成できます。

| オアシスの市場 · 仮組み | 同じ視点 · モデルとドット絵を追加 |
| --- | --- |
| ![オアシスの市場 · 仮組み](docs/images/adaptation/basin-blockout.jpg) | ![同じ視点 · モデルとドット絵を追加](docs/images/adaptation/basin.jpg) |

左は生成した仮組みです。右は Blender で作り込んだモデルにテクスチャを貼り、Godot で地表と水面を仕上げた例です。配布物には手順、配置データとテンプレートが入っています。完成した町の素材は別途制作しました。

[視線の確認](docs/ja/view-checks.md) · [地表とアトラス](docs/ja/surfaces.md) · [潮の森の全景](docs/images/adaptation/estuary.jpg)

## 「白炉鎮」ができるまで

**まずは道をたどってみる。** 左は採用した C 案の配置図、右はブラウザで歩ける 3D の仮組みです。左下のオレンジ色のキャラクターから、町の中央の木橋（木廊桥）までの道をたどってみてください。図の「钟楼教堂」は丘の上の教会、「山口」は峠を表します。

<img src="docs/images/plan.jpg" width="45%" alt="丘の上の教会、屋根付きの木橋、峠の位置を中国語で記した C 案の配置図"> <img src="docs/images/blockout.jpg" width="53%" alt="南門の外にオレンジ色のキャラクターが立つ 3D の仮組み">

**ゲームのカメラで見てみる。** 左は 4 人で橋の下の通りを歩く場面です。右は坂を上った先の温泉。石垣に沿って積もった雪や、欄干の下のつららにも注目してみてください。

<img src="docs/images/under-bridge.jpg" width="49%" alt="橋の下の 4 人にピントが合い、手前の屋根と奥の雪景色がぼけている"> <img src="docs/images/hot-spring.jpg" width="49%" alt="温泉まで来た一行。石垣には雪が積もり、欄干の下にはつららが下がっている">

## 工程ごとのチェックポイント

- **配置を選ぶ。** 入口から何が見えるか、目的地までにどこを通るか、別の道で帰れるかを比べます。町の広さと道の複雑さは別々に決められます。
- **仮組みを歩く。** 斜め上から見た絵を高さごとの平面図に起こし、階段と橋の下の通路を記します。ゲームと同じ縮尺のキャラクターで橋の上と下を歩き、急に別の高さへ移らないか確かめます。
- **形と質感を仕上げる。** 歩行テストを通った時点のデータを保存します。同じカメラで、単色のモデル、テクスチャを貼った状態、キャラクターを入れた画面を見比べます。小物にはドット絵を使い、橋や周りを歩ける建物は立体で作ります。
- **ゲームに組み込む。** 本番のカメラで壁際を歩き、門をくぐり、仲間を連れて階段を上ります。帰り道も試してください。

## 仮組みから建物の作り込みとドット絵へ

> 確定した配置を保ち、通り一帯を編集可能なモデルに仕上げてください。梁と瓦は共用して構いません。テクスチャを切っても、隣の家と入口や屋根、側面を見分けられるか確かめます。壁は実寸に合わせ、店の窓には業種に合う一枚絵を貼ります。ゲーム内の同じ視点で、形状、基本色、照明を順に比較し、仮置きのままの部分を報告してください。

[地形と構想図](docs/ja/concepts.md) · [詳細モデル](docs/ja/modeling.md) · [ドット絵と素材集](docs/ja/pixel-art.md) · [実機確認と GLB 検査](docs/ja/review.md)

### 同じ視点で 8 種類の光を比べる

生成された `project.godot` を Godot 4.8 の Forward+ で開いて実行します。1〜8 キーで照明を選び、F キーで被写界深度の効果を個別に切り替えます。全景表示ではぼかしが自動的に切れます。以下は港町の仮組みを同じ位置から撮影したものです。

| 1 · 昼の自然光（初期設定） | 2 · 雪の夕暮れ |
| --- | --- |
| ![1 · 昼の自然光（初期設定）](docs/images/light/neutral.jpg) | ![2 · 雪の夕暮れ](docs/images/light/snow.jpg) |
| **3 · 木陰** | **4 · 晴れた海辺** |
| ![3 · 木陰](docs/images/light/forest.jpg) | ![4 · 晴れた海辺](docs/images/light/coast.jpg) |
| **5 · 曇天** | **6 · 灯りの夜** |
| ![5 · 曇天](docs/images/light/overcast.jpg) | ![6 · 灯りの夜](docs/images/light/lantern.jpg) |
| **7 · 洞窟** | **8 · 乾いた日差し** |
| ![7 · 洞窟](docs/images/light/cavern.jpg) | ![8 · 乾いた日差し](docs/images/light/dry.jpg) |

[昼の自然光 · ぼかしなし](docs/images/light/sharp.jpg)

## 制作ガイド

| 知りたいこと | ガイド |
| --- | --- |
| 各工程で何を頼めばいい？ | [6 段階のプロンプト](docs/ja/prompts.md) |
| マップデータから歩けるシーンを作るには？ | [仮組みとマップ形式](docs/ja/blockout.md) |
| 照明を変えても最後尾までピントを合わせるには？ | [照明と被写界深度](docs/ja/lighting.md) |
| 斜めの絵から道を起こし、橋の上下を歩けるようにするには？ | [配置とルート](docs/ja/layout.md) |
| 建物が道をふさいでいないか調べるには？ 石垣の角を自然に見せるには？ | [モデルと通行スペース](docs/ja/clearance.md) |
| 隣り合う家の屋根や窓、扉に変化をつけるには？ | [マテリアル](docs/ja/materials.md) |
| 被写界深度、ドット絵の木、隠れた仲間の輪郭、足音はどう扱う？ | [カメラと季節、パーティー](docs/ja/exploration.md) |

アシスタントが依頼に応じてシーンを作成し、検査を実行します。Node.js のスクリプトは、テクスチャの有無に応じた 2 種類があり、配置データと GLB を検査します。Blender 用のスクリプトでは、指定した経路に床があるか、頭上に十分な空間があるかを調べられます。コマンドとデータ形式は各ガイドにまとめました。Godot 用に、隠れたキャラクターの輪郭を表示するシェーダーも同梱しています。

静的なモデルを比較するには `node scripts/audit-art.mjs current.glb accepted/blockout.glb` を実行します。同じ形状や UV の問題を探せます。梁などを意図的に共用する場合もあるので、修正が必要かどうかは実際の画面で判断してください。

モデル検査はマップごとに使えます。建物の数や目印の名前の接頭辞を指定する場合は、[rules.json](skills/hd2d-world-builder/examples/terraces/rules.json) を追加で渡します。

## 対応範囲

主な対象は屋外マップです。仮組みはブラウザと Godot で、完成シーンはデスクトップ版 Godot で動作を確認しました。Unity と Unreal Engine での全工程の検証はこれからです。画像生成には好きなツールを使えます。手持ちの素材も読み込めます。モデリングや試遊には、それぞれのソフトを用意してください。

制作手順、プロンプト、4 種類のサンプルデータ、生成・検査スクリプト、テンプレートを同梱しています。[Three.js のライセンス](skills/hd2d-world-builder/templates/web/vendor/THREE-LICENSE.txt)も含まれます。「白炉鎮」のゲーム本体、完成モデル、キャラクター素材は含まれません。

Issue にはエンジンのバージョン、通りたいルート、スクリーンショット、再現手順を添えてください。送信前に API キーや個人設定が写っていないか確認してください。

[MIT ライセンス](LICENSE)
