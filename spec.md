# 開発者用仕様書
## ゴンチャのメニュー（gontya）
本システムは，ゴンチャのドリンクに関する情報を管理するWebアプリケーションである．
ドリンク名を一覧表示し，各ドリンクの詳細画面では，価格，カロリー（HOT），カロリー（ICED），カフェイン量などの詳細情報を確認でき，各ドリンクに対応する画像を表示する．
また，ドリンク情報の新規登録，編集，削除を行うことができる．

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
|image|文字列|ドリンク画像のファイル名|

画像ファイルは，あらかじめpublic/imagesフォルダに保存し，データに画像ファイル名を設定することで表示する．
新規登録時に画像ファイルをアップロードする機能は実装していない．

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
本システムは，リンゴの品種に関する情報を管理するWebアプリケーションである．
品種名を一覧表示し，各品種の詳細画面では，旬の時期，味の特徴，皮の色，誕生年などの詳細情報を確認できる．
また，リンゴの品種情報の新規登録，編集，削除を行うことができる．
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
|image|文字列|リンゴ画像のファイル名|

画像ファイルは，あらかじめpublic/imagesフォルダに保存し，データに画像ファイル名を設定することで表示する．
新規登録時に画像ファイルをアップロードする機能は実装していない．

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
本システムは，IVEのメンバーに関する情報を管理するWebアプリケーションである．
メンバー名を一覧表示し，各メンバーの詳細画面では，生年月日，出身地，身長，血液型，各メンバーのイメージ画像などの詳細情報を確認できる．
また，メンバー情報の新規登録，編集，削除を行うことができる．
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
|image|文字列|アイドル画像のファイル名|

画像ファイルは，あらかじめpublic/imagesフォルダに保存し，データに画像ファイル名を設定することで表示する．
新規登録時に画像ファイルをアップロードする機能は実装していない．

### リソースごとの機能の詳細
| | 表示・フォーム | 実際の処理 |
|-----|-----|-----|
| |method　リソース名|method　リソース名|
|一覧|GET　　　/ive| |
|新規登録|GET　　　/ive/create|POST　/ive|
|詳細表示|GET　　　/ive/:number| |
|削除|GET　　　/ive/delete/:number|DELETE　/ive/:number|
|編集・更新|GET　　　/ive/edit/:number|POST　/ive/update/:number|
