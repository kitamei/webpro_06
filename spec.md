# 開発者用仕様書
## ゴンチャのメニュー（gontya）
### ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示 : ドリンク名からリンク
    詳細表示 --> 編集画面 : 編集ボタン
    編集画面 --> 更新処理 : POST
    更新処理 --> 詳細表示
    一覧表示 --> 追加画面 : 追加ボタン
    追加画面 --> 登録処理 : POST
    登録処理 --> 一覧表示
    詳細表示 --> 削除画面 : 削除ボタン
    削除画面 --> 削除処理 : DELETE
    削除処理 --> 一覧表示

    state "GET /gontya" as 一覧表示
    state "GET /gontya/:number" as 詳細表示
    state "GET /gontya/edit/:number" as 編集画面
    state "POST /gontya/update/:number" as 更新処理
    state "GET /gontya/create" as 追加画面
    state "POST /gontya" as 登録処理
    state "GET /gontya/delete/:number" as 削除画面
    state "DELETE /gontya/:number" as 削除処理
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
|一覧|GET　　　/gontya| |
|新規登録|GET　　　/gontya/create|POST　　　/gontya|
|詳細表示|GET　　　/gontya/:number| |
|削除|GET　　　/gontya/delete/:number|DELETE　　　/gontya/:number|
|編集・更新|GET　　　/gontya/edit/:number|POST　　　/gontya/update/:number|

## リンゴの品種(apple)
### ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示 : 品種名からリンク
    詳細表示 --> 編集画面 : 編集ボタン
    編集画面 --> 更新処理 : POST
    更新処理 --> 詳細表示
    一覧表示 --> 追加画面 : 追加ボタン
    追加画面 --> 登録処理 : POST
    登録処理 --> 一覧表示
    詳細表示 --> 削除画面 : 削除ボタン
    削除画面 --> 削除処理 : DELETE
    削除処理 --> 一覧表示

    state "GET /apple" as 一覧表示
    state "GET /apple/:number" as 詳細表示
    state "GET /apple/edit/:number" as 編集画面
    state "POST /apple/update/:number" as 更新処理
    state "GET /apple/create" as 追加画面
    state "POST /apple" as 登録処理
    state "GET /apple/delete/:number" as 削除画面
    state "DELETE /apple/:number" as 削除処理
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
|一覧|GET　　　/apple| |
|新規登録|GET　　　/apple/create|POST　/apple|
|詳細表示|GET　　　/apple/:number| |
|削除|GET　　　/apple/delete/:number|DELETE　/apple/:number|
|編集・更新|GET　　　/apple/edit/:number|POST　/apple/update/:number|


## IVEのプロフィール(IVE)
### ページ遷移図
```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示 : アイドルの名前からリンク
    詳細表示 --> 編集画面 : 編集ボタン
    編集画面 --> 更新処理 : POST
    更新処理 --> 詳細表示
    一覧表示 --> 追加画面 : 追加ボタン
    追加画面 --> 登録処理 : POST
    登録処理 --> 一覧表示
    詳細表示 --> 削除画面 : 削除ボタン
    削除画面 --> 削除処理 : DELETE
    削除処理 --> 一覧表示

    state "GET /ive" as 一覧表示
    state "GET /ive/:number" as 詳細表示
    state "GET /ive/edit/:number" as 編集画面
    state "POST /ive/update/:number" as 更新処理
    state "GET /ive/create" as 追加画面
    state "POST /ive" as 登録処理
    state "GET /ive/delete/:number" as 削除画面
    state "DELETE /ive/:number" as 削除処理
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
|一覧|GET　　　/ive| |
|新規登録|GET　　　/ive/create|POST　/ive|
|詳細表示|GET　　　/ive/:number| |
|削除|GET　　　/ive/delete/:number|DELETE　/ive/:number|
|編集・更新|GET　　　/ive/edit/:number|POST　/ive/update/:number|
