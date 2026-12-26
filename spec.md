# 開発者用仕様書

## データ構造

### ゴンチャのメニュー（gontya）
| 項目名 | 型 | 内容 |
|-----|-----|-----|
|id|数値|ドリンクを識別するためのid|
|name|文字列|ドリンク名|
|price|数値|価格（円）|
|kcal_hot|数値|カロリー（HOT，kcal）|
|kcal_iced|数値|カロリー（ICED，kcal）|
|caffeine|数値|カフェイン量（mg）|

### リンゴの品種(apple)
| 項目名 | 型 | 内容 |
|-----|-----|-----|
|id|数値|リンゴを識別するためのid|
|name|文字列|品種名|
|season|文字列|旬の時期|
|taste|文字列|味の特徴|
|color|文字列|皮の色|
|year|数値|誕生年|

### IVEのプロフィール(IVE)
| 項目名 | 型 | 内容 |
|-----|-----|-----|
|id|数値|アイドルを識別するためのid|
|name|文字列|アイドルの名前|
|birthday|文字列|生年月日|
|position|文字列|ポジション|
|instagram|文字列|インスタグラム|
|height|数値|身長(cm)|
|time|数値|練習生期間|

## ページ遷移どうやってページ遷移するか？（ページ内のリンク，駅名をクリックなど） HTTPメソッドとリソース名 追加・削除・編集後に表示する内容

### ゴンチャのメニュー（gontya）
```mermaid
stateDiagram-v2
    [*] --> ゴンチャ一覧表示
    ゴンチャ一覧表示 --> 詳細表示: ドリンク名からリンク
    詳細表示 --> 編集画面: 編集ボタン
    編集画面 --> 登録
    登録 --> ゴンチャ一覧表示
    ゴンチャ一覧表示 --> 追加画面: 追加ボタン
    追加画面 --> 登録
    詳細表示 --> 削除画面: 削除ボタン
    削除画面 -->ゴンチャ一覧表示
```

### リンゴの品種(apple)
```mermaid
stateDiagram-v2
    [*] --> リンゴ一覧表示
    リンゴ一覧表示 --> 詳細表示: 品種名からリンク
    詳細表示 --> 編集画面: 編集ボタン
    編集画面 --> 登録
    登録 --> リンゴ一覧表示
    リンゴ一覧表示 --> 追加画面: 追加ボタン
    追加画面 --> 登録
    詳細表示 --> 削除画面: 削除ボタン
    削除画面 -->リンゴ一覧表示
```

### IVEのプロフィール(IVE)
```mermaid
stateDiagram-v2
    [*] --> IVE一覧表示
    IVE一覧表示 --> 詳細表示: アイドルの名前からリンク
    詳細表示 --> 編集画面: 編集ボタン
    編集画面 --> 登録
    登録 --> IVE一覧表示
    IVE一覧表示 --> 追加画面: 追加ボタン
    追加画面 --> 登録
    詳細表示 --> 削除画面: 削除ボタン
    削除画面 --> IVE一覧表示
```

## リソースごとの機能の詳細

### ゴンチャのメニュー（gontya）
| | 表示・フォーム | 実際の処理 |
|-----|-----|-----|
| |method　リソース名|method　リソース名|
|一覧|get　　　/gontya| |
|新規登録|get　　　/gontya/create|post　/gontya|
|詳細表示|get　　　/gontya/:number| |
|削除|get　　　/gontya/delete|get　/gontya/delete/:number|
|編集・更新|get　　　/gontya/edit/:number|post　/gontya/update/:number|

### リンゴの品種(apple)
| | 表示・フォーム | 実際の処理 |
|-----|-----|-----|
| |method　リソース名|method　リソース名|
|一覧|get　　　/apple| |
|新規登録|get　　　/apple/create|post　/apple|
|詳細表示|get　　　/apple/:number| |
|削除|get　　　/apple/delete|get　/apple/delete/:number|
|編集・更新|get　　　/apple/edit/:number|post　/apple/update/:number|

### IVEのプロフィール(IVE)
| | 表示・フォーム | 実際の処理 |
|-----|-----|-----|
| |method　リソース名|method　リソース名|
|一覧|get　　　/ive| |
|新規登録|get　　　/ive/create|post　/ive|
|詳細表示|get　　　/ive/:number| |
|削除|get　　　/ive/delete|get　/ive/delete/:number|
|編集・更新|get　　　/ive/edit/:number|post　/ive/update/:number|
