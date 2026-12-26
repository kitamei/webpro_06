# 開発者用仕様書
## ゴンチャのメニュー（gontya）
### ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示 : ドリンク名からリンク
    詳細表示 --> 編集画面 : 編集ボタン
    編集画面 --> 更新処理
    更新処理 --> 一覧表示
    一覧表示 --> 追加画面 : 追加ボタン
    追加画面 --> 登録処理
    登録処理 --> 一覧表示
    詳細表示 --> 削除画面 : 削除ボタン
    削除画面 --> 一覧表示

    state "/gontya" as 一覧表示
    state "/gontya/:number" as 詳細表示
    state "/gontya/edit/:number" as 編集画面
    state "/gontya/update/:number" as 更新処理
    state "/gontya/create" as 追加画面
    state "/gontya" as 登録処理
    state "/gontya/delete/:number" as 削除画面
```

#### 操作後の表示内容
|操作|	処理後に表示する内容|
|-|-|
|新規登録|	登録したデータが追加された一覧画面を表示する|
|削除|	削除したデータが一覧から除かれた一覧画面を表示する|
|編集・更新	|更新したデータの詳細画面を表示する|

### データ構造
| 項目名 | 型 | 内容 |
|-----|-----|-----|
|id|数値|ドリンクを識別するためのid|
|name|文字列|ドリンク名|
|price|数値|価格（円）|
|kcal_hot|数値|カロリー（HOT，kcal）|
|kcal_iced|数値|カロリー（ICED，kcal）|
|caffeine|数値|カフェイン量（mg）|

### リソースごとの機能の詳細
| | 表示・フォーム | 実際の処理 |
|-----|-----|-----|
| |method　リソース名|method　リソース名|
|一覧|get　　　/gontya| |
|新規登録|get　　　/gontya/update/:number|get　　　/gontya/create|post　/gontya|
|/gontya/:number|get　　　/gontya/:number| |
|削除|get　　　/gontya/delete|get　/gontya/delete/:number|
|編集・更新|get　　　/gontya/edit/:number|post　/gontya/update/:number|

## リンゴの品種(apple)
### ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示 : リンゴ名からリンク
    詳細表示 --> 編集画面 : 編集ボタン
    編集画面 --> 更新処理
    更新処理 --> 一覧表示
    一覧表示 --> 追加画面 : 追加ボタン
    追加画面 --> 登録処理
    登録処理 --> 一覧表示
    詳細表示 --> 削除画面 : 削除ボタン
    削除画面 --> 一覧表示

    state "/apple" as 一覧表示
    state "/apple/:number" as 詳細表示
    state "/apple/edit/:number" as 編集画面
    state "/apple/update/:number" as 更新処理
    state "/apple/create" as 追加画面
    state "/apple" as 登録処理
    state "/apple/delete/:number" as 削除画面
```
### データ構造
| 項目名 | 型 | 内容 |
|-----|-----|-----|
|id|数値|リンゴを識別するためのid|
|name|文字列|品種名|
|season|文字列|旬の時期|
|taste|文字列|味の特徴|
|color|文字列|皮の色|
|year|数値|誕生年|

### リソースごとの機能の詳細
| | 表示・フォーム | 実際の処理 |
|-----|-----|-----|
| |method　リソース名|method　リソース名|
|一覧|get　　　/apple| |
|新規登録|get　　　/apple/update/:number|get　　　/apple/create|post　/apple|
|/gontya/:number|get　　　/apple/:number| |
|削除|get　　　/apple/delete|get　/apple/delete/:number|
|編集・更新|get　　　/apple/edit/:number|post　/apple/update/:number|


## IVEのプロフィール(IVE)
### ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示 : アイドル名からリンク
    詳細表示 --> 編集画面 : 編集ボタン
    編集画面 --> 更新処理
    更新処理 --> 一覧表示
    一覧表示 --> 追加画面 : 追加ボタン
    追加画面 --> 登録処理
    登録処理 --> 一覧表示
    詳細表示 --> 削除画面 : 削除ボタン
    削除画面 --> 一覧表示

    state "/ive" as 一覧表示
    state "/ive/:number" as 詳細表示
    state "/ive/edit/:number" as 編集画面
    state "/ive/update/:number" as 更新処理
    state "/ive/create" as 追加画面
    state "/ive" as 登録処理
    state "/ive/delete/:number" as 削除画面
```

### データ構造
| 項目名 | 型 | 内容 |
|-----|-----|-----|
|id|数値|アイドルを識別するためのid|
|name|文字列|アイドルの名前|
|birthday|文字列|生年月日|
|position|文字列|ポジション|
|instagram|文字列|インスタグラムのアカウント名|
|height|数値|身長(cm)|
|time|数値|練習生期間（年）|

### リソースごとの機能の詳細
| | 表示・フォーム | 実際の処理 |
|-----|-----|-----|
| |method　リソース名|method　リソース名|
|一覧|get　　　/ive| |
|新規登録|get　　　/ive/update/:number|get　　　/ive/create|post　/ive|
|/ive/:number|get　　　/ive/:number| |
|削除|get　　　/ive/delete|get　/ive/delete/:number|
|編集・更新|get　　　/ive/edit/:number|post　/ive/update/:number|
